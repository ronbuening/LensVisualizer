/**
 * Trace path planning — surface and image-plane intersection selection for exact tracing.
 *
 * Supplies bounded hit searches, nearest-surface selection, and loop guards
 * used by sequential and generalized paths.
 */

import type { FoldedPathAutoCandidateSkip } from "../../types/optics.js";
import { intersectSurfaceProfile } from "../geometry/intersect.js";
import type { SurfaceIntersectionResult } from "../geometry/intersectTypes.js";
import { intersectImageSurface } from "../geometry/imageSurface.js";
import { intersectRayPlane } from "../geometry/intersectPlane.js";
import type { RayPlaneIntersection } from "../geometry/intersectPlane.js";
import type { Ray3, Vec3 } from "../types.js";
import { evaluateAperture } from "./aperture.js";
import { incidentSideFor, resolvedNextIndex } from "./interactions.js";
import { surfaceLabel } from "./foldedDiagnostics.js";
import type { TraceGeometry } from "./types.js";

/** Candidate hit selected or skipped during generalized surface search. */
export interface SurfaceHitCandidate<C extends boolean = true> {
  surfaceIndex: number | null;
  hit: SurfaceIntersectionResult | null;
  skippedCandidates: C extends true ? FoldedPathAutoCandidateSkip[] : undefined;
}

/** Intersection of a ray with the current image plane. */
export type ImagePlaneIntersection = RayPlaneIntersection;

/**
 * Compute the bounded search length for the next sequential surface.
 *
 * @param geometry - indexed trace geometry
 * @param surfaceIndex - surface being targeted
 * @param origin - current ray origin
 * @param direction - normalized ray direction
 * @param launchBoundT - optional caller-provided bound for grazing/vector launches
 * @returns positive parametric maxT for intersection search, or 0 when unbounded search is unsafe
 */
export function sequentialSurfaceMaxT(
  geometry: TraceGeometry,
  surfaceIndex: number,
  origin: Vec3,
  direction: Vec3,
  launchBoundT?: number,
): number {
  const surface = geometry.surfaces[surfaceIndex];
  if (direction[2] > 1e-12) {
    const vertexZ = surface.z;
    const nextZ =
      surfaceIndex < geometry.surfaces.length - 1
        ? geometry.surfaces[surfaceIndex + 1].z
        : vertexZ + Math.abs(surface.d ?? 0);
    const surfaceSag = Math.abs(surface.profile.sag(surface.sd ?? 0));
    const boundZ = Math.max(vertexZ + surfaceSag + 1, nextZ, origin[2] + 1e-6);
    return Math.max(1e-6, (boundZ - origin[2]) / direction[2]);
  }
  return launchBoundT && launchBoundT > 0 ? launchBoundT : 0;
}

/**
 * Compute where the search for a ray's first-surface hit starts.
 *
 * Aspheric polynomials are fitted only over the clear aperture and diverge outside it. A steep ray launched far
 * upstream, such as a wide-field chief ray from the diagram lead, is well outside the aperture there and can meet
 * that non-physical extension before reaching the glass. The glass never lies more than its rim sag ahead of the
 * vertex, so the search starts one millimetre ahead of that plane: the launch plane the chief-ray solver uses.
 *
 * @param geometry - indexed trace geometry
 * @param surfaceIndex - surface being targeted
 * @param origin - current ray origin
 * @param direction - normalized ray direction
 * @returns non-negative parametric minT; 0 for later surfaces and for origins already past the start plane
 */
export function sequentialSurfaceMinT(
  geometry: TraceGeometry,
  surfaceIndex: number,
  origin: Vec3,
  direction: Vec3,
): number {
  if (surfaceIndex !== 0 || !(direction[2] > 1e-12)) return 0;
  const surface = geometry.surfaces[0];
  const startZ = surface.z - Math.abs(surface.profile.sag(surface.sd ?? 0)) - 1;
  return startZ > origin[2] ? (startZ - origin[2]) / direction[2] : 0;
}

/**
 * Compute how far behind its origin the sequential search for a surface may meet the ray's line.
 *
 * Where the next surface of the sequence lies behind the last hit, as a stop plane set inside the sag of the surface
 * before it, or two neighbouring surfaces that cross, a sequential trace meets it by a step backwards along the line,
 * as OpticStudio does with a negative thickness. The step goes back no further than one millimetre in front of the
 * surface's rim-sag plane, the plane `sequentialSurfaceMinT` starts the first surface's search from. There is no step
 * back to the first surface, whose launch lies in front of the lens; none for a ray that no longer travels toward +z,
 * which is blocked at the next surface; and none on a folded path, whose generalized trace searches forward only.
 *
 * @param geometry - indexed trace geometry
 * @param surfaceIndex - surface being targeted
 * @param origin - current ray origin
 * @param direction - normalized ray direction
 * @returns positive parametric length behind the origin, or 0 where the trace does not step back
 */
export function sequentialSurfaceBackT(
  geometry: TraceGeometry,
  surfaceIndex: number,
  origin: Vec3,
  direction: Vec3,
): number {
  if (surfaceIndex === 0 || !(direction[2] > 1e-12) || geometry.traversal.kind !== "sequential") return 0;
  const surface = geometry.surfaces[surfaceIndex];
  const backZ = surface.z - Math.abs(surface.profile.sag(surface.sd ?? 0)) - 1;
  return backZ < origin[2] ? (origin[2] - backZ) / direction[2] : 0;
}

/**
 * How far past the crossing nearest the origin, in mm along the line, `intersectSequentialSurface` starts its search
 * for a second crossing behind the origin: far above the rounding of a hit, so that search does not meet the first
 * crossing again, and far below any distance between two crossings that are not one grazing touch.
 */
export const BACKWARD_SECOND_CROSSING_GAP = 1e-6;

/**
 * Meet a ray's line with the next surface of a sequential trace, in either direction.
 *
 * The search runs forward from the origin, between `minT` and `maxT`, as it always has. Only where it finds no root
 * (`noBracket`) is the line behind the origin searched, out to `sequentialSurfaceBackT`. Of the first two crossings
 * there, the one nearer the surface's vertex plane is the hit, as OpticStudio takes a surface's root from its vertex
 * plane: a line can cross a concave face twice behind the origin. Such a hit has negative `t`, `segmentLength` and
 * `opticalPathLength`, so the optical path charges the step with its sign. A forward hit, and a forward failure of
 * any other reason, is returned unchanged; so is a search behind that fails for a reason of its own.
 *
 * @param geometry - indexed trace geometry
 * @param surfaceIndex - surface being targeted
 * @param origin - current ray origin
 * @param direction - normalized ray direction
 * @param options - forward search bounds and current refractive index
 * @returns the forward hit; else the backward hit with signed lengths; else the backward failure when it is not
 *   `noBracket`; else the forward failure
 */
export function intersectSequentialSurface(
  geometry: TraceGeometry,
  surfaceIndex: number,
  origin: Vec3,
  direction: Vec3,
  options: { minT: number; maxT: number; refractiveIndex: number },
): SurfaceIntersectionResult {
  const forward = intersectStateSurface({ origin, direction }, geometry, surfaceIndex, options);
  if (forward.ok || forward.failureReason !== "noBracket") return forward;
  const backT = sequentialSurfaceBackT(geometry, surfaceIndex, origin, direction);
  if (!(backT > 0)) return forward;
  // Along the reversed ray the crossings behind the origin come in ray order, nearest first.
  const reversed: Vec3 = [-direction[0], -direction[1], -direction[2]];
  const behind = (minT: number): SurfaceIntersectionResult =>
    intersectStateSurface({ origin, direction: reversed }, geometry, surfaceIndex, {
      minT,
      maxT: backT,
      refractiveIndex: options.refractiveIndex,
    });
  const nearest = behind(0);
  if (!nearest.ok) return nearest.failureReason === "noBracket" ? forward : nearest;
  // A second search that finds nothing, or fails, leaves the nearest crossing.
  const vertexZ = geometry.surfaces[surfaceIndex].z;
  const secondMinT = nearest.t + BACKWARD_SECOND_CROSSING_GAP;
  const second = secondMinT < backT ? behind(secondMinT) : null;
  const hit =
    second?.ok && Math.abs(second.point[2] - vertexZ) < Math.abs(nearest.point[2] - vertexZ) ? second : nearest;
  return {
    ...hit,
    t: -hit.t,
    segmentLength: -hit.segmentLength,
    opticalPathLength: hit.opticalPathLength === null ? null : -hit.opticalPathLength,
  };
}

/**
 * Compute a bounded search length for an explicitly targeted surface.
 *
 * Tilted planes and grazing vector launches cannot rely on z projection alone,
 * so the fallback bound includes total lens extent and clear aperture margins.
 *
 * @param geometry - indexed trace geometry
 * @param surfaceIndex - surface being targeted
 * @param origin - current ray origin
 * @param direction - normalized ray direction
 * @param launchBoundT - optional caller-provided vector-launch bound
 * @returns positive parametric maxT for the surface intersection search
 */
export function targetedSurfaceMaxT(
  geometry: TraceGeometry,
  surfaceIndex: number,
  origin: Vec3,
  direction: Vec3,
  launchBoundT?: number,
): number {
  const surface = geometry.surfaces[surfaceIndex];
  const vertexZ = surface.z;
  const surfaceSag = Math.abs(surface.profile.sag(surface.sd ?? 0));
  const hasTiltedPlaneNormal = surface.interaction.normal !== null;
  if (!hasTiltedPlaneNormal && Math.abs(direction[2]) > 1e-12) {
    const projectedT = (vertexZ - origin[2]) / direction[2];
    if (Number.isFinite(projectedT) && projectedT > 0) {
      return Math.max(1e-6, projectedT + (surfaceSag + 2) / Math.abs(direction[2]));
    }
  }
  if (launchBoundT && launchBoundT > 0) return launchBoundT;
  const extent = geometry.surfaces.reduce((sum, item) => sum + Math.abs(item.d ?? 0), 0);
  const maxSD = geometry.surfaces.reduce((max, item) => Math.max(max, item.sd ?? 0), 0);
  return Math.max(10, extent + 4 * maxSD + surfaceSag);
}

/**
 * Intersect the current ray with a prepared surface profile.
 *
 * @param ray - current ray origin and normalized direction
 * @param geometry - indexed trace geometry
 * @param surfaceIndex - surface index to test
 * @param options - search bounds and current refractive index
 * @returns surface intersection result with typed failure reason
 */
export function intersectStateSurface(
  ray: Ray3,
  geometry: TraceGeometry,
  surfaceIndex: number,
  options: {
    minT?: number;
    maxT?: number;
    refractiveIndex?: number;
  } = {},
): SurfaceIntersectionResult {
  const surface = geometry.surfaces[surfaceIndex];
  return intersectSurfaceProfile(ray, surface.profile, surface.z, {
    ...options,
    directionNormalized: true,
    clearRadius: surface.sd,
  });
}

/**
 * Intersect a ray with the current image plane, or with the curved image surface whose vertex it carries.
 *
 * @param origin - current ray origin
 * @param direction - normalized ray direction
 * @param geometry - indexed trace geometry carrying the image plane and surface
 * @returns image hit, or null when the ray is parallel/behind the origin or misses the surface
 */
export function intersectImagePlane(
  origin: Vec3,
  direction: Vec3,
  geometry: Pick<TraceGeometry, "imagePlane" | "imageSurface">,
): ImagePlaneIntersection | null {
  return geometry.imageSurface === null
    ? intersectRayPlane({ origin, direction }, geometry.imagePlane)
    : intersectImageSurface(geometry.imageSurface, geometry.imagePlane, { origin, direction });
}

/**
 * Find the nearest valid generalized-trace surface hit.
 *
 * Auto-mode folded tracing scans all candidate surfaces, skipping self-hits,
 * inactive annular zones, and passive same-index refractive surfaces.
 *
 * @param origin - current ray origin
 * @param direction - normalized ray direction
 * @param geometry - indexed trace geometry
 * @param launchBoundT - optional bound for grazing/vector launches
 * @param refractiveIndex - current medium index
 * @param indexAtSurface - optional chromatic index resolver
 * @param previousSurfaceIndex - last hit surface, used to suppress self-hits
 * @param allowedSurfaceIndexes - optional explicit candidate set
 * @param recordCandidates - capture policy chosen before searching; false allocates no skip diagnostics
 * @returns nearest valid candidate and diagnostics for skipped candidates
 */
export function findNearestGeneralizedSurfaceHit<C extends boolean = true>(
  origin: Vec3,
  direction: Vec3,
  geometry: TraceGeometry,
  launchBoundT: number | undefined,
  refractiveIndex: number,
  indexAtSurface: ((surfaceIndex: number, nd: number) => number) | undefined,
  previousSurfaceIndex: number,
  allowedSurfaceIndexes?: ReadonlySet<number>,
  recordCandidates: C = true as C,
): SurfaceHitCandidate<C> {
  let best: { surfaceIndex: number; hit: SurfaceIntersectionResult } | null = null;
  const skippedCandidates: FoldedPathAutoCandidateSkip[] | undefined = recordCandidates ? [] : undefined;

  for (let i = 0; i < geometry.surfaces.length; i++) {
    if (allowedSurfaceIndexes && !allowedSurfaceIndexes.has(i)) continue;
    const maxT = targetedSurfaceMaxT(geometry, i, origin, direction, launchBoundT);
    const hit = intersectStateSurface({ origin, direction }, geometry, i, {
      minT: 1e-6,
      maxT,
      refractiveIndex,
    });

    if (!hit.ok) {
      skippedCandidates?.push({
        surfaceIdx: i,
        surfaceLabel: surfaceLabel(geometry, i),
        reason: "intersection-failed",
        failureReason: hit.failureReason,
      });
      continue;
    }
    if (hit.t <= 0) {
      skippedCandidates?.push({
        surfaceIdx: i,
        surfaceLabel: surfaceLabel(geometry, i),
        reason: "non-forward-hit",
        t: hit.t,
      });
      continue;
    }
    if (i === previousSurfaceIndex && hit.t <= selfHitTolerance(hit.t)) {
      skippedCandidates?.push({ surfaceIdx: i, surfaceLabel: surfaceLabel(geometry, i), reason: "self-hit", t: hit.t });
      continue;
    }
    if (isPassiveAutoSurface(i, hit, direction, geometry, refractiveIndex, indexAtSurface)) {
      skippedCandidates?.push({
        surfaceIdx: i,
        surfaceLabel: surfaceLabel(geometry, i),
        reason: "passive-same-index",
        t: hit.t,
      });
      continue;
    }
    if (!best || hit.t < (best.hit.ok ? best.hit.t : Infinity)) best = { surfaceIndex: i, hit };
  }

  return {
    surfaceIndex: best?.surfaceIndex ?? null,
    hit: best?.hit ?? null,
    skippedCandidates,
  } as SurfaceHitCandidate<C>;
}

/**
 * Compute a tolerance for repeated-hit suppression.
 *
 * @param t - parametric hit distance
 * @returns absolute tolerance scaled to the current ray step
 */
export function generalizedHitTolerance(t: number): number {
  return Math.max(1e-7, Math.abs(t) * 1e-9);
}

/**
 * Bucket ray state for generalized-trace loop detection.
 *
 * @param surfaceIndex - current surface index
 * @param point - current hit point
 * @param direction - outgoing direction
 * @param n - current refractive index
 * @returns stable coarse key for repeated-state detection
 */
export function loopStateKey(surfaceIndex: number, point: Vec3, direction: Vec3, n: number): string {
  const bucket = (value: number, scale: number) => Math.round(value / scale);
  return [
    surfaceIndex,
    bucket(point[0], 1e-5),
    bucket(point[1], 1e-5),
    bucket(point[2], 1e-5),
    bucket(direction[0], 1e-7),
    bucket(direction[1], 1e-7),
    bucket(direction[2], 1e-7),
    bucket(n, 1e-9),
  ].join(":");
}

function isPassiveAutoSurface(
  surfaceIndex: number,
  hit: SurfaceIntersectionResult,
  direction: Vec3,
  geometry: TraceGeometry,
  refractiveIndex: number,
  indexAtSurface: ((surfaceIndex: number, nd: number) => number) | undefined,
): boolean {
  if (!hit.ok) return true;
  const surface = geometry.surfaces[surfaceIndex];
  if (surface.interaction.type !== "refract") return false;
  if (surface.diffractive) return false;
  const side = incidentSideFor(direction, hit.normal);
  const nextIndex = resolvedNextIndex(surfaceIndex, side, surface, geometry.surfaces, indexAtSurface);
  const aperture = evaluateAperture(geometry, surface, hit.radius);
  return aperture.state !== "inside" || Math.abs(nextIndex - refractiveIndex) <= 1e-12;
}

function selfHitTolerance(t: number): number {
  return Math.max(1e-5, Math.abs(t) * 1e-7);
}
