import type { RuntimeLens, SurfaceData } from "../../types/optics.js";

type StopObstructionLens = Pick<RuntimeLens, "isFoldedOptics" | "S" | "stopIdx">;

function finitePositive(value: number | undefined): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

function authoredCentralObstructionFromSurface(surface: SurfaceData): number {
  const innerSd = surface.innerSd ?? 0;

  if (surface.interaction?.type === "block") {
    return innerSd <= 0 && finitePositive(surface.sd) ? surface.sd : 0;
  }

  if (surface.interaction?.type === "reflect") {
    if (innerSd > 0 && Number.isFinite(innerSd)) return innerSd;
  }

  return 0;
}

function fallbackInactiveMirrorObstructionFromSurface(surface: SurfaceData): number {
  const innerSd = surface.innerSd ?? 0;
  if (surface.interaction?.type !== "reflect") return 0;
  if (surface.interaction.inactiveSide !== "block") return 0;
  return innerSd <= 0 && finitePositive(surface.sd) ? surface.sd : 0;
}

/**
 * Resolve the central blocked semi-diameter that makes a stop behave as an annulus.
 *
 * Explicit `STO.innerSd` wins. Otherwise folded systems infer the blocked core from
 * solid central blockers and annular reflective holes. Solid inactive-side mirrors
 * are only a fallback for fixtures that do not model a separate blocker surface.
 */
export function stopInnerBlockedSemiDiameter(L: StopObstructionLens): number {
  const stop = L.S[L.stopIdx];
  if (stop && finitePositive(stop.innerSd)) return stop.innerSd;
  if (!L.isFoldedOptics) return 0;

  const authoredObstruction = L.S.reduce(
    (max, surface) => Math.max(max, authoredCentralObstructionFromSurface(surface)),
    0,
  );
  if (authoredObstruction > 0) return authoredObstruction;

  return L.S.reduce((max, surface) => Math.max(max, fallbackInactiveMirrorObstructionFromSurface(surface)), 0);
}

/** Open zone of a centrally obstructed stop, and the height its reference rays cross the stop at. */
export interface AnnularStopZone {
  /** Radius of the blocked centre in mm. */
  blockedSemiDiameterMm: number;
  /** Outer stop radius in mm. */
  stopSemiDiameterMm: number;
  /** Area-weighted mean radius of the open annulus in mm; always inside it. */
  referenceHeightMm: number;
}

/**
 * Describe the open annulus of a centrally obstructed stop.
 *
 * The stop-centre chief ray of such a stop is blocked, so field solves follow a pair of reference rays through the
 * stop at ±`referenceHeightMm` instead: the mean radius of the annulus weighted by area,
 * (2/3)(r_s³ − r_b³)/(r_s² − r_b²).
 *
 * @param L - lens fields that locate the stop and its obstruction
 * @param stopSemiDiameterMm - outer stop radius in mm
 * @returns the zone, or null when the stop has no blocked centre or the centre covers the whole stop
 */
export function annularStopZone(L: StopObstructionLens, stopSemiDiameterMm: number): AnnularStopZone | null {
  if (!finitePositive(stopSemiDiameterMm)) return null;
  const blocked = stopInnerBlockedSemiDiameter(L);
  if (!finitePositive(blocked) || blocked >= stopSemiDiameterMm) return null;
  // (r_s³ − r_b³)/(r_s² − r_b²) with the common factor divided out, which stays exact as r_b nears r_s.
  const referenceHeightMm =
    (2 * (stopSemiDiameterMm ** 2 + stopSemiDiameterMm * blocked + blocked ** 2)) /
    (3 * (stopSemiDiameterMm + blocked));
  return { blockedSemiDiameterMm: blocked, stopSemiDiameterMm, referenceHeightMm };
}
