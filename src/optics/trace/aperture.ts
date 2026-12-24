/**
 * Aperture evaluation — classifies ray hits against clear apertures and annular obstructions.
 *
 * Shared by sequential and generalized tracers so clipping, holes, and inactive surfaces use the same radial rules.
 */

import { clearSemiDiameter } from "../geometry/rimCut.js";
import type { CompiledStateSurface, Vec3 } from "../types.js";
import type { TraceGeometry } from "./types.js";

/** Radial relationship between a ray hit and a surface's active aperture band. */
export type ApertureState = "inside" | "inside-hole" | "outside";

/** Aperture classification plus effective outer and inner semi-diameters in mm. */
export interface ApertureEvaluation {
  state: ApertureState;
  radius: number;
  semiDiameter: number | null;
  innerSemiDiameter: number;
}

const TRACE_CLIP_ABS_TOLERANCE = 1e-9;

/**
 * Classify a ray/surface hit against the active radial aperture.
 *
 * Outer semi-diameters clip ordinary rays; a rim cut clips them at its radius,
 * inside `sd`. `innerSd` creates an annular inactive zone for secondary
 * obstructions or mirror holes, so a hit can be geometrically on the surface but
 * optically pass through the center.
 *
 * @param geometry - indexed trace geometry; supplies the stop surface index
 * @param surface - prepared surface being hit
 * @param radius - radial hit distance from the local optical axis in mm
 * @param stopSemiDiameter - optional current physical stop radius override
 * @returns aperture classification and effective radial limits
 */
export function evaluateAperture(
  geometry: TraceGeometry,
  surface: CompiledStateSurface,
  radius: number,
  stopSemiDiameter?: number,
): ApertureEvaluation {
  const semiDiameter = activeSemiDiameter(geometry, surface, stopSemiDiameter);
  const innerSemiDiameter = surface.innerSd ?? 0;
  let apertureState: ApertureState = "inside";

  if (semiDiameter !== null && exceedsAperture(radius, semiDiameter)) {
    apertureState = "outside";
  } else if (innerSemiDiameter > 0) {
    const tolerance = Math.max(TRACE_CLIP_ABS_TOLERANCE, Math.abs(innerSemiDiameter) * 1e-12);
    apertureState = radius >= innerSemiDiameter - tolerance ? "inside" : "inside-hole";
  }

  return {
    state: apertureState,
    radius,
    semiDiameter,
    innerSemiDiameter,
  };
}

/**
 * Check whether a hit should participate in optical interaction.
 *
 * @param evaluation - result from evaluateAperture()
 * @returns true when the hit is inside the active annular aperture band
 */
export function isInsideActiveAperture(evaluation: ApertureEvaluation): boolean {
  return evaluation.state === "inside";
}

function activeSemiDiameter(
  geometry: TraceGeometry,
  surface: CompiledStateSurface,
  stopSemiDiameter: number | undefined,
): number | null {
  if (surface.physicalIndex === geometry.stopSurfaceIndex && stopSemiDiameter !== undefined) return stopSemiDiameter;
  if (typeof surface.sd !== "number" || !surface.clips) return null;
  return clearSemiDiameter(surface.clearSd ?? surface.sd, surface.rimCut);
}

/**
 * Test only the actual air segment. A concave rim can cross the aperture plane
 * even when its vertex does not. Extending a ray past the next glass hit would
 * test a fictitious crossing on the wrong side of the refraction.
 */
export function airApertureClip(
  aperture: NonNullable<CompiledStateSurface["airAperture"]>,
  currentZ: number,
  nextZ: number,
  start: Vec3,
  end: Vec3,
): Vec3 | null {
  const z = (aperture.from === "current" ? currentZ : nextZ) + aperture.offsetMm;
  if (z < start[2] - TRACE_CLIP_ABS_TOLERANCE || z > end[2] + TRACE_CLIP_ABS_TOLERANCE) return null;
  const dz = end[2] - start[2];
  const t = dz > 0 ? Math.max(0, Math.min(1, (z - start[2]) / dz)) : 0;
  const x = start[0] + (end[0] - start[0]) * t;
  const y = start[1] + (end[1] - start[1]) * t;
  return exceedsAperture(Math.hypot(x, y), aperture.sd) ? [x, y, z] : null;
}

function exceedsAperture(radius: number, semiDiameter: number): boolean {
  const tolerance = Math.max(TRACE_CLIP_ABS_TOLERANCE, Math.abs(semiDiameter) * 1e-12);
  return radius > semiDiameter + tolerance;
}
