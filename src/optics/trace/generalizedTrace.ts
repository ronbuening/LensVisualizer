/**
 * Generalized exact tracer — data-driven folded-path and mirror-system ray traversal.
 *
 * Uses compiled optical paths, surface interactions, and image planes to trace systems
 * that cannot be represented by simple left-to-right sequential order.
 */

import { intersectSurfaceProfile } from "../geometry/intersect.js";
import type { FoldedPathTraceTermination } from "../../types/optics.js";
import type { CompiledStateSurface, Ray3, Vec3 } from "../types.js";
import { evaluateAperture, isInsideActiveAperture } from "./aperture.js";
import { createTraceRecorder } from "./capture.js";
import {
  advanceOrigin,
  incidentSideFor,
  interactRefractiveSurface,
  isSurfaceSideActive,
  orientedRefractionNormal,
  reflectedDirection,
  rearMediumSurfaceIndex,
  resolvedNextIndex,
} from "./interactions.js";
import { DEFAULT_PHASE_WAVELENGTH_NM } from "../math/diffractivePhase.js";
import {
  findNearestGeneralizedSurfaceHit,
  generalizedHitTolerance,
  intersectImagePlane,
  intersectStateSurface,
  loopStateKey,
  targetedSurfaceMaxT,
} from "./pathPlanner.js";
import type { TraceGeometry, EngineTraceResult, TraceFailureReason, TraceCapture, TraceOptions } from "./types.js";
import { finalizeTraceResult, normalizeTraceDirection, projectCoordinateToZ } from "./utils.js";

interface GeneralizedSearch {
  reflectiveSurfaces?: ReadonlySet<number>;
  rimBounds: readonly number[];
  fallbackBounds: readonly number[];
  forwardOrder: readonly (readonly number[])[];
  reverseOrder: readonly (readonly number[])[];
  passiveInAir: readonly boolean[];
  minZ: readonly number[];
  maxZ: readonly number[];
}

const GENERALIZED_SEARCH = new WeakMap<TraceGeometry, GeneralizedSearch>();

function generalizedSearch(geometry: TraceGeometry): GeneralizedSearch {
  let search = GENERALIZED_SEARCH.get(geometry);
  if (!search) {
    const { surfaces } = geometry;
    const extent = surfaces.reduce((sum, surface) => sum + Math.abs(surface.d ?? 0), 0);
    const maxSD = surfaces.reduce((max, surface) => Math.max(max, surface.sd ?? 0), 0);
    const rimSag = surfaces.map((surface) => Math.abs(surface.profile.sag(surface.sd ?? 0)));
    // The previous vertex predicts which candidates are near. Exact hit distances and authored indices still break ties.
    const orders = (sign: number) =>
      [sign > 0 ? -Infinity : Infinity, ...surfaces.map(({ z }) => z)].map((originZ) =>
        surfaces
          .map((_, i) => i)
          .sort((a, b) => {
            const az = sign * (surfaces[a].z - originZ);
            const bz = sign * (surfaces[b].z - originZ);
            return (
              Number(bz >= 0) - Number(az >= 0) ||
              (Number.isFinite(originZ) ? Math.abs(az) - Math.abs(bz) : sign * (surfaces[a].z - surfaces[b].z))
            );
          }),
      );
    // A refracting spherical hit outside its cap is passive. Keep the whole sag sheet for a mirror or blocker.
    const sagLimits = surfaces.map((surface) => {
      if (surface.profile.kind === "flat") return 0;
      if (surface.profile.kind !== "spherical") return null;
      const full = 1 / surface.profile.curvature;
      if (surface.interaction.type !== "refract" || surface.diffractive) return full;
      const { semiDiameter } = evaluateAperture(geometry, surface, 0);
      if (semiDiameter === null) return full;
      const sag = surface.profile.sag(semiDiameter + Math.max(1e-9, semiDiameter * 1e-12));
      return Number.isFinite(sag) ? sag : full;
    });
    search = {
      reflectiveSurfaces:
        geometry.pathPlan.mode === "auto"
          ? undefined
          : new Set(surfaces.flatMap((surface, i) => (surface.interaction.type === "reflect" ? [i] : []))),
      rimBounds: rimSag.map((sag) => sag + 2),
      fallbackBounds: rimSag.map((sag) => Math.max(10, extent + 4 * maxSD + sag)),
      forwardOrder: orders(1),
      reverseOrder: orders(-1),
      passiveInAir: surfaces.map(
        (surface, i) =>
          surface.interaction.type === "refract" &&
          !surface.diffractive &&
          surface.nd === 1 &&
          (surfaces[rearMediumSurfaceIndex(i, surfaces) ?? -1]?.nd ?? 1) === 1,
      ),
      minZ: surfaces.map(({ z }, i) => (sagLimits[i] === null ? -Infinity : z + Math.min(0, sagLimits[i]))),
      maxZ: surfaces.map(({ z }, i) => (sagLimits[i] === null ? Infinity : z + Math.max(0, sagLimits[i]))),
    };
    GENERALIZED_SEARCH.set(geometry, search);
  }
  return search;
}

/** Prune impossible hits before the exact solve, preserving the diagnostic planner's distances and tie order. */
function nearestGeneralizedHit(
  geometry: TraceGeometry,
  search: GeneralizedSearch,
  origin: Vec3,
  direction: Vec3,
  launchBoundT: number | undefined,
  n: number,
  indexAtSurface: TraceOptions["indexAtSurface"],
  previous: number,
  allowed?: ReadonlySet<number>,
) {
  let surfaceIndex: number | null = null;
  let hit: Extract<ReturnType<typeof intersectStateSurface>, { ok: true }> | null = null;
  const dz = direction[2];
  const absDz = Math.abs(dz);
  const ray = { origin, direction };
  const forward = dz >= 0;
  const order = (forward ? search.forwardOrder : search.reverseOrder)[previous + 1];
  const originR2 = origin[0] * origin[0] + origin[1] * origin[1];
  const margin = 1e-7 * (1 + Math.abs(origin[2]));
  let nearZ = forward ? origin[2] - margin : -Infinity;
  let farZ = forward ? Infinity : origin[2] + margin;
  let maxR2 = Infinity;
  for (const i of order) {
    if (
      (allowed && !allowed.has(i)) ||
      (n === 1 && search.passiveInAir[i]) ||
      search.maxZ[i] < nearZ ||
      search.minZ[i] > farZ
    )
      continue;
    const surface = geometry.surfaces[i];
    const vertex = surface.z;
    // On the whole spherical sag sheet |sag| <= |curvature| * r². The endpoint radii bound
    // the intervening radii. Do this tighter rejection only once a nearer hit bounds the ray.
    if (hit && surface.profile.kind === "spherical") {
      const sag = surface.profile.curvature * maxR2;
      if (vertex + Math.max(0, sag) < nearZ || vertex + Math.min(0, sag) > farZ) continue;
    }
    const projected = (vertex - origin[2]) / dz;
    const maxT =
      surface.interaction.normal === null && absDz > 1e-12 && Number.isFinite(projected) && projected > 0
        ? Math.max(1e-6, projected + search.rimBounds[i] / absDz)
        : launchBoundT && launchBoundT > 0
          ? launchBoundT
          : search.fallbackBounds[i];
    const candidate = intersectSurfaceProfile(ray, surface.profile, surface.z, {
      minT: 1e-6,
      maxT,
      refractiveIndex: n,
      directionNormalized: true,
      clearRadius: surface.sd,
    });
    if (
      !candidate.ok ||
      candidate.t <= 0 ||
      (i === previous && candidate.t <= Math.max(1e-5, Math.abs(candidate.t) * 1e-7)) ||
      (hit && (candidate.t > hit.t || (candidate.t === hit.t && i > surfaceIndex!)))
    )
      continue;
    if (surface.interaction.type === "refract" && !surface.diffractive) {
      const aperture = evaluateAperture(geometry, surface, candidate.radius);
      if (aperture.state !== "inside") continue;
      const side = incidentSideFor(direction, candidate.normal);
      if (Math.abs(resolvedNextIndex(i, side, surface, geometry.surfaces, indexAtSurface) - n) <= 1e-12) continue;
    }
    hit = candidate;
    surfaceIndex = i;
    const [x, y, z] = candidate.point;
    maxR2 = Math.max(originR2, x * x + y * y);
    const hitMargin = margin + 1e-7 * Math.abs(z);
    if (forward) farZ = z + hitMargin;
    else nearZ = z - hitMargin;
  }
  return { surfaceIndex, hit };
}

interface AutoState {
  point: Vec3;
  direction: Vec3;
  n: number;
  previous: AutoState | undefined;
}

function sameLoopBucket(a: number, b: number, scale: number): boolean {
  const first = Math.round(a / scale);
  const second = Math.round(b / scale);
  // Match the diagnostic key, including its treatment of signed zero and NaN.
  return first === second || (Number.isNaN(first) && Number.isNaN(second));
}

function seenLoopState(previous: AutoState | undefined, point: Vec3, direction: Vec3, n: number): boolean {
  for (let seen = previous; seen; seen = seen.previous) {
    if (
      sameLoopBucket(n, seen.n, 1e-9) &&
      sameLoopBucket(point[0], seen.point[0], 1e-5) &&
      sameLoopBucket(point[1], seen.point[1], 1e-5) &&
      sameLoopBucket(point[2], seen.point[2], 1e-5) &&
      sameLoopBucket(direction[0], seen.direction[0], 1e-7) &&
      sameLoopBucket(direction[1], seen.direction[1], 1e-7) &&
      sameLoopBucket(direction[2], seen.direction[2], 1e-7)
    )
      return true;
  }
  return false;
}

/* Passive clip classification for a surface the ray does not interact with:
 * inactive-side block, block surface, or aperture clip. Returns the reason to
 * record, or null when the ray passes through unrecorded. */
function passiveClipReason(
  surface: CompiledStateSurface,
  sideActive: boolean,
  withinAperture: boolean,
  apertureOutside: boolean,
  checkSemiDiameter: boolean,
): "inactive-side-block" | "block-surface" | "semi-diameter" | null {
  if (!sideActive) {
    /* Inactive-side behavior is data-driven. Some mirror backs are blockers;
     * passive refractive surfaces simply let the ray continue through. */
    return surface.interaction.inactiveSide === "block" && withinAperture ? "inactive-side-block" : null;
  }
  if (surface.interaction.type === "block") return withinAperture ? "block-surface" : null;
  /* Central annular holes are not clips unless the caller asked for
   * semi-diameter clipping; they represent clear space through a mirror. */
  return checkSemiDiameter && apertureOutside ? "semi-diameter" : null;
}

/**
 * Trace a ray through explicit or auto-discovered generalized optical paths.
 *
 * Unlike sequential tracing, this path may repeat surfaces, reflect, skip passive
 * same-index hits, and terminate on an arbitrary image plane.
 *
 * @param geometry - indexed trace geometry
 * @param input - ray origin and direction
 * @param options - aperture, ghost, chromatic, and launch-bound controls
 * @returns engine trace result with folded diagnostics and hit history
 */
export function traceGeneralized<C extends TraceCapture = "diagnostics">(
  geometry: TraceGeometry,
  input: Ray3,
  options: TraceOptions<C> = {},
): EngineTraceResult<C> {
  const capture = createTraceRecorder(geometry, options.capture);
  const direction0 = options.directionNormalized ? input.direction : normalizeTraceDirection(input.direction);
  if (
    !direction0 ||
    !Number.isFinite(direction0[0]) ||
    !Number.isFinite(direction0[1]) ||
    !Number.isFinite(direction0[2])
  ) {
    return finalizeTraceResult<C>({
      geometry,
      input,
      capture,
      heights: null,
      terminalPoint: input.origin,
      terminalDirection: input.direction,
      terminalSurfaceIndex: -1,
      returnVertexIndex: 0,
      finalMedium: 1,
      clipped: true,
      failureReason: "invalidDirection",
      reachedImagePlane: false,
      terminationReason: "trace-failure",
      loopKey: null,
    });
  }

  const {
    recordHeights = false,
    checkSemiDiameter = false,
    stopSemiDiameter,
    ghost = false,
    stopOnClip = false,
    launchBoundT,
    indexAtSurface,
    wavelengthNm = DEFAULT_PHASE_WAVELENGTH_NM,
  } = options;

  const explicitOrder = geometry.pathPlan.surfaceOrder ?? null;
  const maxInteractions = geometry.pathPlan.maxInteractions ?? Math.max(geometry.surfaces.length + 1, 1);
  const heights: number[] | null = recordHeights ? [] : null;
  const autoStates: (AutoState | undefined)[] | null = geometry.pathPlan.mode === "auto" ? [] : null;
  const search = generalizedSearch(geometry);

  let origin: Vec3 = [input.origin[0], input.origin[1], input.origin[2]];
  let direction: Vec3 = direction0;
  let n = 1;
  let clipped = false;
  let terminalPoint: Vec3 = origin;
  let terminalSurfaceIndex = -1;
  let failureReason: TraceFailureReason | null = null;
  let reachedImagePlane = false;
  let endedInInnerHole = false;
  let skippedMirrorNormal: Vec3 | null = null;
  let explicitCursor = 0;
  let differsFromAuthoredOrder = false;
  let terminationReason: FoldedPathTraceTermination = "max-interactions";
  let loopKey: string | null = null;

  for (let interactionCount = 0; interactionCount < maxInteractions; interactionCount++) {
    /* In auto mode the image plane competes with candidate surfaces; explicit
     * paths only consider it after the requested surface sequence is exhausted. */
    let nextSurfaceIndex: number | null = null;
    let nextSurfaceHit: ReturnType<typeof intersectStateSurface> | null = null;

    const explicitTarget = explicitOrder && explicitCursor < explicitOrder.length;
    if (explicitTarget) {
      nextSurfaceIndex = explicitOrder[explicitCursor++];
      const maxT = targetedSurfaceMaxT(geometry, nextSurfaceIndex, origin, direction, launchBoundT);
      nextSurfaceHit = intersectStateSurface({ origin, direction }, geometry, nextSurfaceIndex, {
        maxT,
        refractiveIndex: n,
      });
    } else if (
      geometry.pathPlan.mode === "auto" ||
      (explicitOrder !== null && explicitCursor >= explicitOrder.length)
    ) {
      const allowed = search.reflectiveSurfaces;
      const next = capture.recordCandidates
        ? findNearestGeneralizedSurfaceHit(
            origin,
            direction,
            geometry,
            launchBoundT,
            n,
            indexAtSurface,
            terminalSurfaceIndex,
            allowed,
            true,
          )
        : nearestGeneralizedHit(
            geometry,
            search,
            origin,
            direction,
            launchBoundT,
            n,
            indexAtSurface,
            terminalSurfaceIndex,
            allowed,
          );
      if ("skippedCandidates" in next) capture.autoStep(interactionCount, next.skippedCandidates);
      nextSurfaceIndex = next.surfaceIndex;
      nextSurfaceHit = next.hit;
    }

    const plane = geometry.imagePlane;
    const imageHit =
      (!explicitOrder || !explicitTarget) &&
      (geometry.imageSurface !== null ||
        plane.normal[0] !== 0 ||
        plane.normal[1] !== 0 ||
        !nextSurfaceHit?.ok ||
        !((plane.point[2] - origin[2]) / direction[2] > nextSurfaceHit.t + generalizedHitTolerance(nextSurfaceHit.t)))
        ? intersectImagePlane(origin, direction, geometry)
        : null;

    if (
      imageHit &&
      (!nextSurfaceHit?.ok || imageHit.t <= Math.max(0, nextSurfaceHit.t - generalizedHitTolerance(nextSurfaceHit.t)))
    ) {
      terminalPoint = imageHit.point;
      reachedImagePlane = true;
      terminationReason = "image-plane";
      break;
    }

    if (nextSurfaceIndex === null || nextSurfaceHit === null) {
      if (imageHit) {
        terminalPoint = imageHit.point;
        reachedImagePlane = true;
        terminationReason = "image-plane";
      } else {
        terminationReason =
          explicitOrder && explicitCursor >= explicitOrder.length && geometry.pathPlan.mode !== "auto"
            ? "explicit-path-complete"
            : "no-next-surface";
      }
      break;
    }

    if (!nextSurfaceHit.ok) {
      // A miss is terminal even in ghost mode: prior hits still display, while
      // fabricated fallback points can create unbounded SVG paths.
      clipped = true;
      failureReason = nextSurfaceHit.failureReason;
      // Test the next authored encounter from the skipped hit itself. An axial
      // vertex comparison cannot establish reachability after a side fold.
      endedInInnerHole = false;
      if (failureReason === "noBracket" && explicitTarget && skippedMirrorNormal) {
        const reflected = reflectedDirection(direction, skippedMirrorNormal);
        if (reflected) {
          const reflectedOrigin = advanceOrigin(terminalPoint, reflected);
          const maxT = targetedSurfaceMaxT(geometry, nextSurfaceIndex, reflectedOrigin, reflected, launchBoundT);
          endedInInnerHole = intersectStateSurface(
            { origin: reflectedOrigin, direction: reflected },
            geometry,
            nextSurfaceIndex,
            { maxT, refractiveIndex: n },
          ).ok;
        }
      }
      terminationReason = "trace-failure";
      capture.clip(nextSurfaceIndex, "intersection-failure", nextSurfaceHit.failureReason);
      break;
    }

    const surface = geometry.surfaces[nextSurfaceIndex];
    const point = nextSurfaceHit.point;
    const normal = nextSurfaceHit.normal;
    const radius = nextSurfaceHit.radius;
    terminalPoint = point;
    terminalSurfaceIndex = nextSurfaceIndex;
    if (recordHeights) {
      heights!.push(projectCoordinateToZ(point[1], point[2], direction[1], direction[2], surface.z));
    }

    const side = incidentSideFor(direction, normal);
    const sideActive = isSurfaceSideActive(surface, side);
    const aperture = evaluateAperture(geometry, surface, radius, stopSemiDiameter);
    const withinAperture = isInsideActiveAperture(aperture);
    endedInInnerHole =
      checkSemiDiameter && sideActive && surface.interaction.type !== "block" && aperture.state === "inside-hole";

    skippedMirrorNormal = endedInInnerHole && surface.interaction.type === "reflect" ? normal : null;

    if (!sideActive || surface.interaction.type === "block" || !withinAperture) {
      // An inactive face can be an authored clearance check (for example the inbound
      // pass by a rear-active secondary). Missing an active face loses an interaction.
      if (explicitTarget && sideActive && surface.interaction.type !== "block") differsFromAuthoredOrder = true;
      const clipReason = passiveClipReason(
        surface,
        sideActive,
        withinAperture,
        aperture.state === "outside",
        checkSemiDiameter,
      );
      if (clipReason !== null) {
        clipped = true;
        capture.clip(nextSurfaceIndex, clipReason);
        capture.hit(nextSurfaceIndex, nextSurfaceHit, direction, true, clipReason);
        terminationReason = "clipped";
        if (stopOnClip && !ghost) break;
      }
      origin = advanceOrigin(point, direction);
      continue;
    }

    if (!explicitTarget) differsFromAuthoredOrder = true;
    capture.hit(nextSurfaceIndex, nextSurfaceHit, direction, clipped);
    if (clipped && stopOnClip && !ghost) break;

    if (surface.interaction.type === "reflect") {
      const reflected = reflectedDirection(direction, normal);
      if (reflected === null) {
        clipped = true;
        failureReason = "invalidDirection";
        terminationReason = "trace-failure";
        capture.clip(nextSurfaceIndex, "intersection-failure", failureReason);
        capture.failure(failureReason);
        if (!ghost) break;
      } else {
        direction = reflected;
      }
    } else {
      const nn = resolvedNextIndex(nextSurfaceIndex, side, surface, geometry.surfaces, indexAtSurface);
      if (nn !== n || surface.diffractive) {
        const orientedNormal = orientedRefractionNormal(normal, side);
        const interaction = interactRefractiveSurface(direction, orientedNormal, point, n, nn, surface, wavelengthNm);
        if (interaction.failure) {
          clipped = true;
          failureReason = interaction.failure.failureReason;
          terminationReason = "trace-failure";
          capture.clip(nextSurfaceIndex, interaction.failure.clipReason, failureReason);
          capture.failure(failureReason, interaction.failure.clipReason);
          if (!ghost) break;
        } else {
          direction = interaction.direction;
        }
      }
      n = nn;
    }

    capture.outgoing(direction);

    if (autoStates) {
      const previous = autoStates[nextSurfaceIndex];
      if (seenLoopState(previous, point, direction, n)) {
        clipped = true;
        failureReason = "loopDetected";
        terminationReason = "loop-detected";
        loopKey = loopStateKey(nextSurfaceIndex, point, direction, n);
        capture.clip(nextSurfaceIndex, "loop-detected");
        capture.loop();
        break;
      }
      autoStates[nextSurfaceIndex] = { point, direction, n, previous };
    }

    origin = advanceOrigin(point, direction);
  }

  if (terminationReason === "max-interactions") {
    clipped = true;
    failureReason = failureReason ?? "maxInteractions";
    capture.clip(terminalSurfaceIndex >= 0 ? terminalSurfaceIndex : null, "max-interactions");
  }

  const result = finalizeTraceResult<C>({
    geometry,
    input: { origin: input.origin, direction: direction0 },
    capture,
    heights,
    terminalPoint,
    terminalDirection: direction,
    terminalSurfaceIndex,
    returnVertexIndex: terminalSurfaceIndex >= 0 ? terminalSurfaceIndex : 0,
    finalMedium: n,
    clipped,
    failureReason,
    reachedImagePlane,
    terminationReason,
    loopKey,
  });
  // A perforation can lead to another optical leg or a stray image. Only an unfinished trace can end in the hole.
  if (endedInInnerHole && !reachedImagePlane) result.endedInInnerHole = true;
  if (
    explicitOrder &&
    geometry.pathPlan.mode !== "auto" &&
    reachedImagePlane &&
    explicitCursor === explicitOrder.length &&
    !differsFromAuthoredOrder
  ) {
    result.completedAuthoredOrder = true;
  }
  return result;
}
