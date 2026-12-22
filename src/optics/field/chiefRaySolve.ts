/**
 * Chief-ray solves — object-plane and bounding-sphere launches on prepared geometry.
 *
 * Keeps the existing bracket scans and residual rules; memoization belongs to the geometry.
 */

import { prepareEngineTrace } from "../trace/rayAdapters.js";
import { traceToStopViaGeneralized } from "../trace/stopTrace.js";
import type { PreparedGeometry, Ray3, Vec3 } from "../types.js";
import { chiefRayCacheKey, getCachedChiefRaySolve, setCachedChiefRaySolve } from "./chiefRayCache.js";
import { computeBoundingSphereVectorFieldLaunch } from "./launch.js";
import type { FieldGeometryState, VectorFieldRayLaunch } from "./launch.js";
import { launchSurfaceForFieldDeg, projectionLaunchSlopeForField } from "./projection.js";
import type { LaunchSurface } from "./projection.js";
import type { ChromaticChannel } from "../../types/optics.js";
import { CHROMATIC_CHANNEL_WAVELENGTH_NM } from "../chromatic/channels.js";
import { reportChiefRayFallback } from "../diagnostics/chiefRay.js";
import type { TraceOptions } from "../trace/types.js";
import { computeFieldGeometry, prepareStateSurfacesReal } from "./geometry.js";

const CHIEF_RAY_MAX_ITERATIONS = 30;
const CHIEF_RAY_BRACKET_EPSILON = 1e-9;
/** Stop-height residual, in mm, a launch solve accepts at fields of one degree and more. */
export const CHIEF_RAY_RESIDUAL_TOLERANCE = 1e-7;
/** Field (deg) below which the stop-height tolerance shrinks in proportion to the field. */
const CHIEF_RAY_RESIDUAL_FULL_FIELD_DEG = 1;
const OBJECT_PLANE_BRACKET_SCAN_SAMPLES = 96;
const BOUNDING_SPHERE_BRACKET_SCAN_SAMPLES = 96;
/** Failed scans only: approach each clear/clipped boundary without widening across it. */
const BOUNDING_SPHERE_BOUNDARY_STEPS = 8;
const BOUNDING_SPHERE_BOUNDARY_TRACE_BUDGET = 128;

/** Times the bracket around a seeded launch height grows (×4 each) before the full solve takes over. */
const SEEDED_CHIEF_RAY_BRACKET_ATTEMPTS = 4;

/**
 * Chief-ray solve result for one signed field angle.
 *
 * `yLaunch` is kept for scalar compatibility at z=0. Vector-aware callers should
 * prefer `vectorLaunch` when present, especially for fisheye/bounding-sphere fields.
 */
export interface ChiefRaySolveResult {
  yLaunch: number;
  uField: number;
  status: "converged" | "paraxial-fallback" | "bracket-failed" | "out-of-domain";
  iterations: number;
  launchSurface: LaunchSurface;
  vectorLaunch?: VectorFieldRayLaunch;
}

interface ChiefRayBracket {
  lo: number;
  hi: number;
  yLo: number;
  yHi: number;
}

/**
 * Stop-height residual a chief-ray solve accepts at one field.
 *
 * A launch error δy moves a pupil found from the solved ray by about δy / u, so a fixed tolerance lets that error grow
 * as the field shrinks and accepts the paraxial seed outright near the axis. Below one degree the tolerance therefore
 * shrinks with the field, keeping the accuracy the solve has at one degree all the way in. It scales with the field
 * slope rather than the launch height, which is zero at every field when the stop sits on the launch plane.
 *
 * @param fieldAngleDeg - signed field angle in degrees
 * @returns accepted |stop height| in mm
 */
function chiefRayResidualTolerance(fieldAngleDeg: number): number {
  return CHIEF_RAY_RESIDUAL_TOLERANCE * Math.min(1, Math.abs(fieldAngleDeg) / CHIEF_RAY_RESIDUAL_FULL_FIELD_DEG);
}

/**
 * Refine the legacy bracket, retaining its first midpoint and selected half.
 * Illinois weighting prevents a secant endpoint from sticking. A failed secant
 * trace replays bisection from the original bracket to retain its fallback result.
 */
function refineChiefRayBracket(
  heightAtStop: (launch: number) => number | null,
  bracket: ChiefRayBracket,
  paraxialLaunch: number,
  residualTolerance: number,
): Pick<ChiefRaySolveResult, "yLaunch" | "status" | "iterations"> {
  const refine = (secant: boolean): Pick<ChiefRaySolveResult, "yLaunch" | "status" | "iterations"> => {
    let { lo, hi, yLo: fLo, yHi: fHi } = bracket;
    let side = 0;
    for (let i = 0; i < CHIEF_RAY_MAX_ITERATIONS; i++) {
      const candidate = secant && i > 0 ? hi - (fHi * (hi - lo)) / (fHi - fLo) : NaN;
      const mid = candidate > lo && candidate < hi ? candidate : (lo + hi) / 2;
      const yMid = heightAtStop(mid);
      if (yMid === null) {
        if (secant && i > 0) return refine(false);
        return { yLaunch: paraxialLaunch, status: "paraxial-fallback", iterations: i + 1 };
      }
      if (Math.abs(yMid) < residualTolerance) {
        return { yLaunch: mid, status: "converged", iterations: i + 1 };
      }
      if (yMid < 0 === fLo < 0) {
        lo = mid;
        fLo = yMid;
        if (secant && side === -1) fHi /= 2;
        side = -1;
      } else {
        hi = mid;
        fHi = yMid;
        if (secant && side === 1) fLo /= 2;
        side = 1;
      }
      if (Math.abs(hi - lo) < CHIEF_RAY_BRACKET_EPSILON) {
        return { yLaunch: (lo + hi) / 2, status: "converged", iterations: i + 1 };
      }
    }
    return { yLaunch: (lo + hi) / 2, status: "converged", iterations: CHIEF_RAY_MAX_ITERATIONS };
  };
  return refine(true);
}

/**
 * Solve the launch height that makes a chief ray pass through the stop center.
 *
 * Results are cached per prepared geometry because distortion, vignetting, and
 * off-axis analyses repeatedly ask for the same field solves.
 *
 * @param state - prepared geometry for the current controls
 * @param fieldAngleDeg - signed field angle in degrees
 * @param geometry - optional precomputed field geometry
 * @returns chief-ray solve result including fallback status and launch surface
 */
export function solveChiefRay(
  state: PreparedGeometry,
  { fieldAngleDeg, geometry, channel }: ChiefRayRequest,
): ChiefRaySolveResult {
  const cacheKey = chiefRayCacheKey(
    fieldAngleDeg,
    launchSurfaceForFieldDeg(fieldAngleDeg, state.lens.projection.config),
    channel,
  );
  const cached = getCachedChiefRaySolve(state, cacheKey);
  if (cached) return cached;

  const result = computeChiefRaySolve(state, { fieldAngleDeg, geometry, channel });
  setCachedChiefRaySolve(state, cacheKey, result);
  reportChiefRayFallback(state, fieldAngleDeg, result.status);
  return result;
}

/**
 * Solve a chief ray by sliding a vector launch across the entrance-pupil tangent.
 *
 * This handles fisheye/past-cap fields where a scalar object-plane slope would hit
 * tan(theta)'s singularity before the physical field edge.
 *
 * @param state - prepared geometry for the current controls
 * @param fieldAngleDeg - signed meridional field angle in degrees
 * @param geometry - optional current-state field geometry
 * @returns vector chief-ray solve result with projected yLaunch for legacy callers
 */
export function solveChiefRayBoundingSphere(
  state: PreparedGeometry,
  { fieldAngleDeg, geometry, channel }: ChiefRayRequest,
): ChiefRaySolveResult {
  const launchSurface: LaunchSurface = "bounding-sphere";
  const geom = geometry ?? computeFieldGeometry(state);
  const epZ = geom.epRatio;
  const baseLaunch = computeBoundingSphereVectorFieldLaunch(state, {
    geometry: { ...geom, epRatio: epZ },
    fieldAngleXDeg: 0,
    fieldAngleYDeg: fieldAngleDeg,
  });
  if (baseLaunch === null) {
    return { yLaunch: NaN, uField: NaN, status: "out-of-domain", iterations: 0, launchSurface };
  }

  const thetaRad = (fieldAngleDeg * Math.PI) / 180;
  const sinTheta = Math.sin(thetaRad);
  const cosTheta = Math.cos(thetaRad);
  const perpY = cosTheta;
  const perpZ = sinTheta;
  const direction = baseLaunch.direction;
  const baseOrigin = baseLaunch.origin;
  const uFieldEquivalent = Math.abs(cosTheta) > 1e-9 ? -sinTheta / cosTheta : NaN;
  const stopIndex = state.lens.stop.surfaceIndex;
  const launchBoundT = baseLaunch.launchBoundT;

  /* yLaunch remains a legacy scalar at z=0. Vector callers should consume
   * vectorLaunch directly; projection keeps logs and old displays comparable. */
  const projectYLaunchToZ0 = (yEP: number): number => {
    if (Math.abs(direction[2]) < 1e-12) return NaN;
    const oy = baseOrigin[1] + yEP * perpY;
    const oz = baseOrigin[2] + yEP * perpZ;
    const t = (0 - oz) / direction[2];
    return oy + t * direction[1];
  };

  const stopOptions = { launchBoundT, checkSemiDiameter: true, ...channelTraceOptions(state, channel) };
  const traceStop = prepareEngineTrace(state, { capture: "terminal", stopAt: stopIndex, ...stopOptions });
  const heightAtStop = (yEP: number): number | null => {
    const origin: Vec3 = [baseOrigin[0], baseOrigin[1] + yEP * perpY, baseOrigin[2] + yEP * perpZ];
    const ray: Ray3 = { origin, direction };
    if (state.lens.flags.isFoldedOptics) {
      const result = traceToStopViaGeneralized(state, ray, stopIndex, stopOptions);
      if (!result.found) return null;
      return result.y;
    }
    const result = traceStop(ray);
    if (result.failureReason !== null || result.status !== "ok") return null;
    return result.y;
  };

  const launchAtYEP = (yEP: number): VectorFieldRayLaunch => ({
    ...baseLaunch,
    origin: [baseOrigin[0], baseOrigin[1] + yEP * perpY, baseOrigin[2] + yEP * perpZ],
  });

  const paraxialYEP = 0;
  /* Only the axis itself is exact by symmetry. The launch stays well-conditioned
   * as the field approaches it (direction and pupil-radial axis remain
   * orthogonal), so every other field is solved through the stop. */
  if (fieldAngleDeg === 0) {
    return {
      yLaunch: projectYLaunchToZ0(paraxialYEP),
      uField: uFieldEquivalent,
      status: "converged",
      iterations: 0,
      launchSurface,
      vectorLaunch: launchAtYEP(paraxialYEP),
    };
  }

  /* The solve variable yEP moves the launch origin along the field-radial pupil
   * axis. A sign change in stop height brackets the true chief ray. */
  const bracketHalf = Math.max(0.5 * Math.abs(geom.epRatio * sinTheta), 0.5);
  const residualTolerance = chiefRayResidualTolerance(fieldAngleDeg);
  let bracket: ChiefRayBracket | null = null;
  let nearestYEP = paraxialYEP;
  let nearestAbsHeight = Infinity;
  const boundaries: { valid: number; height: number; invalid: number }[] = [];

  for (let attempt = 0; attempt < 4 && bracket === null; attempt++) {
    const scanHalf = bracketHalf * (2 << attempt);
    const scanLo = paraxialYEP - scanHalf;
    const scanHi = paraxialYEP + scanHalf;
    let prev: { yEP: number; height: number } | null = null;
    let previousInvalid: number | null = null;

    for (let i = 0; i <= BOUNDING_SPHERE_BRACKET_SCAN_SAMPLES; i++) {
      const yEP = scanLo + ((scanHi - scanLo) * i) / BOUNDING_SPHERE_BRACKET_SCAN_SAMPLES;
      const height = heightAtStop(yEP);
      if (height === null) {
        if (prev !== null) boundaries.push({ valid: prev.yEP, height: prev.height, invalid: yEP });
        previousInvalid = yEP;
        prev = null;
        continue;
      }
      if (previousInvalid !== null) boundaries.push({ valid: yEP, height, invalid: previousInvalid });
      previousInvalid = null;

      const absHeight = Math.abs(height);
      if (absHeight < nearestAbsHeight) {
        nearestAbsHeight = absHeight;
        nearestYEP = yEP;
      }
      if (absHeight < residualTolerance) {
        return {
          yLaunch: projectYLaunchToZ0(yEP),
          uField: uFieldEquivalent,
          status: "converged",
          iterations: 0,
          launchSurface,
          vectorLaunch: launchAtYEP(yEP),
        };
      }
      if (prev !== null && prev.height * height <= 0) {
        bracket = { lo: prev.yEP, hi: yEP, yLo: prev.height, yHi: height };
        break;
      }
      prev = { yEP, height };
    }
  }

  // Preserve every successful legacy scan (including its root choice and trace count).
  // A wider retry has coarser spacing and can keep missing a root near a clear rim.
  let recoveredBoundary = false;
  if (bracket === null) {
    let budget = BOUNDING_SPHERE_BOUNDARY_TRACE_BUDGET;
    for (const boundary of boundaries) {
      let { valid, height, invalid } = boundary;
      for (let step = 0; step < BOUNDING_SPHERE_BOUNDARY_STEPS && budget > 0; step++, budget--) {
        const mid = (valid + invalid) / 2;
        const yMid = heightAtStop(mid);
        if (yMid === null) {
          invalid = mid;
          continue;
        }
        if (height * yMid <= 0 || Math.abs(yMid) < residualTolerance) {
          bracket =
            valid < mid
              ? { lo: valid, hi: mid, yLo: height, yHi: yMid }
              : { lo: mid, hi: valid, yLo: yMid, yHi: height };
          recoveredBoundary = true;
          break;
        }
        valid = mid;
        height = yMid;
      }
      if (bracket !== null || budget === 0) break;
    }
  }

  if (bracket === null) {
    return {
      yLaunch: projectYLaunchToZ0(nearestYEP),
      uField: uFieldEquivalent,
      status: "bracket-failed",
      iterations: 0,
      launchSurface,
      vectorLaunch: launchAtYEP(nearestYEP),
    };
  }

  const solved = refineChiefRayBracket(heightAtStop, bracket, paraxialYEP, residualTolerance);
  // A disconnected domain or discontinuity is not a root. Legacy interval/iteration
  // termination alone is insufficient evidence for a newly recovered bracket.
  if (recoveredBoundary) {
    const residual = solved.status === "converged" ? heightAtStop(solved.yLaunch) : null;
    if (residual === null || !Number.isFinite(residual) || Math.abs(residual) >= residualTolerance) {
      return {
        yLaunch: projectYLaunchToZ0(nearestYEP),
        uField: uFieldEquivalent,
        status: "bracket-failed",
        iterations: solved.iterations,
        launchSurface,
        vectorLaunch: launchAtYEP(nearestYEP),
      };
    }
  }
  return {
    ...solved,
    yLaunch: projectYLaunchToZ0(solved.yLaunch),
    uField: uFieldEquivalent,
    launchSurface,
    vectorLaunch: launchAtYEP(solved.yLaunch),
  };
}

/**
 * Solve without memoization for the analysis field walk's probes.
 * @param state - prepared geometry for the current controls
 * @param request - signed field, optional pupil seed and spectral channel
 * @returns solved launch and its status
 */
export function computeChiefRaySolve(
  state: PreparedGeometry,
  { fieldAngleDeg, geometry, channel }: ChiefRayRequest,
): ChiefRaySolveResult {
  const launchSurface = launchSurfaceForFieldDeg(fieldAngleDeg, state.lens.projection.config);
  if (launchSurface === "bounding-sphere") {
    return solveChiefRayBoundingSphere(state, { fieldAngleDeg, geometry, channel });
  }
  const launch = projectionLaunchSlopeForField({ projection: state.lens.projection.config }, fieldAngleDeg);
  if (launch.status === "out-of-domain") {
    return { yLaunch: NaN, uField: NaN, status: "out-of-domain", iterations: 0, launchSurface };
  }

  const geom = geometry ?? computeFieldGeometry(state);
  const uField = launch.uField;
  const paraxialYChief = -geom.epRatio * uField;
  // The axis is the chief ray by symmetry; every other field is solved through the stop.
  if (fieldAngleDeg === 0) {
    return { yLaunch: 0, uField, status: "converged", iterations: 0, launchSurface };
  }

  const stopIndex = state.lens.stop.surfaceIndex;
  const traceStop = prepareStateSurfacesReal(state, { stopAt: stopIndex, ...channelTraceOptions(state, channel) });
  const heightAtStop = (yLaunch: number): number | null => {
    const result = traceStop(yLaunch, uField);
    return Number.isFinite(result.y) ? result.y : null;
  };

  return {
    ...solveStopCrossingLaunch(heightAtStop, paraxialYChief, chiefRayResidualTolerance(fieldAngleDeg)),
    uField,
    launchSurface,
  };
}

/**
 * Solve the object-plane launch height whose exact stop trace crosses zero.
 *
 * The seed's own interval is tried first, then the expanding scans; the bracket is refined by
 * `refineChiefRayBracket`. `heightAtStop` returns the stop height for the chief ray, or the distance from a target
 * height for a displaced reference ray.
 *
 * @param heightAtStop - signed stop residual in mm at a launch height, or null where the trace fails
 * @param seedLaunch - launch height in mm the search starts around
 * @param residualTolerance - accepted |residual| in mm
 * @returns launch height with its status; `bracket-failed` carries the nearest valid sample
 */
export function solveStopCrossingLaunch(
  heightAtStop: (launch: number) => number | null,
  seedLaunch: number,
  residualTolerance: number,
): Pick<ChiefRaySolveResult, "yLaunch" | "status" | "iterations"> {
  /* Object-plane solves vary launch height until the exact stop trace crosses
   * y=0. The paraxial chief ray is only the seed, not the final answer. */
  const bracketHalf = Math.max(Math.abs(seedLaunch) * 0.5, 0.5);
  let lo = seedLaunch - bracketHalf;
  let hi = seedLaunch + bracketHalf;
  const yLo = heightAtStop(lo);
  const yHi = heightAtStop(hi);
  let fLo: number;
  let fHi: number;
  if (yLo !== null && yHi !== null && yLo * yHi <= 0) {
    fLo = yLo;
    fHi = yHi;
  } else {
    let bracket: ChiefRayBracket | null = null;
    let nearestYLaunch = seedLaunch;
    let nearestAbsHeight = Infinity;
    for (let attempt = 0; attempt < 4 && bracket === null; attempt++) {
      const scanHalf = bracketHalf * (2 << attempt);
      const scanLo = seedLaunch - scanHalf;
      const scanHi = seedLaunch + scanHalf;
      let prev: { yLaunch: number; height: number } | null = null;
      for (let i = 0; i <= OBJECT_PLANE_BRACKET_SCAN_SAMPLES; i++) {
        const yLaunch = scanLo + ((scanHi - scanLo) * i) / OBJECT_PLANE_BRACKET_SCAN_SAMPLES;
        const height = heightAtStop(yLaunch);
        if (height === null) {
          prev = null;
          continue;
        }
        const absHeight = Math.abs(height);
        if (absHeight < nearestAbsHeight) {
          nearestAbsHeight = absHeight;
          nearestYLaunch = yLaunch;
        }
        if (absHeight < residualTolerance) {
          return { yLaunch, status: "converged", iterations: 0 };
        }
        if (prev !== null && prev.height * height <= 0) {
          bracket = { lo: prev.yLaunch, hi: yLaunch, yLo: prev.height, yHi: height };
          break;
        }
        prev = { yLaunch, height };
      }
    }
    if (bracket === null) {
      return { yLaunch: nearestYLaunch, status: "bracket-failed", iterations: 0 };
    }
    lo = bracket.lo;
    hi = bracket.hi;
    fLo = bracket.yLo;
    fHi = bracket.yHi;
  }

  return refineChiefRayBracket(heightAtStop, { lo, hi, yLo: fLo, yHi: fHi }, seedLaunch, residualTolerance);
}

/**
 * Re-solve an object-plane chief ray next to a converged neighbour.
 *
 * Launch height scales almost linearly with launch slope, so the neighbour predicts the root closely: a narrow bracket
 * around that prediction converges by Illinois regula falsi in a handful of stop traces, where the full solve scans
 * outward from the paraxial seed. The field walk probes a sequence of nearby fields, so this carries most of its cost.
 *
 * @param state - prepared geometry for the current controls
 * @param fieldAngleDeg - field angle to solve
 * @param state - prepared optical state for the current controls
 * @param seed - converged chief ray at a neighbouring field
 * @returns converged solve, or null when no bracket forms and the caller should run the full solve
 */
export function solveChiefRayFromSeed(
  state: PreparedGeometry,
  { fieldAngleDeg, seed }: { fieldAngleDeg: number; seed: ChiefRaySolveResult },
): ChiefRaySolveResult | null {
  if (fieldAngleDeg === 0 || launchSurfaceForFieldDeg(fieldAngleDeg, state.lens.projection.config) !== "object-plane")
    return null;
  const launch = projectionLaunchSlopeForField({ projection: state.lens.projection.config }, fieldAngleDeg);
  if (launch.status === "out-of-domain" || !(Math.abs(seed.uField) > 0)) return null;
  const uField = launch.uField;
  const stopIndex = state.lens.stop.surfaceIndex;
  const traceStop = prepareStateSurfacesReal(state, { stopAt: stopIndex });
  const heightAtStop = (yLaunch: number): number | null => {
    const result = traceStop(yLaunch, uField);
    return Number.isFinite(result.y) ? result.y : null;
  };
  const converged = (yLaunch: number, iterations: number): ChiefRaySolveResult => ({
    yLaunch,
    uField,
    status: "converged",
    iterations,
    launchSurface: "object-plane",
  });

  const residualTolerance = chiefRayResidualTolerance(fieldAngleDeg);
  const guess = (seed.yLaunch * uField) / seed.uField;
  let half = Math.max(Math.abs(guess - seed.yLaunch) * 0.25, 1e-3);
  for (let attempt = 0; attempt < SEEDED_CHIEF_RAY_BRACKET_ATTEMPTS; attempt++, half *= 4) {
    let lo = guess - half;
    let hi = guess + half;
    let fLo = heightAtStop(lo);
    let fHi = heightAtStop(hi);
    if (fLo === null || fHi === null) return null;
    if (Math.abs(fLo) < residualTolerance) return converged(lo, 0);
    if (Math.abs(fHi) < residualTolerance) return converged(hi, 0);
    if (fLo < 0 === fHi < 0) continue;
    let side = 0;
    for (let i = 0; i < CHIEF_RAY_MAX_ITERATIONS; i++) {
      const mid = hi - (fHi * (hi - lo)) / (fHi - fLo);
      const fMid = heightAtStop(mid);
      if (fMid === null) return null;
      if (Math.abs(fMid) < residualTolerance) return converged(mid, i + 1);
      if (fMid < 0 === fLo < 0) {
        lo = mid;
        fLo = fMid;
        if (side === -1) fHi /= 2;
        side = -1;
      } else {
        hi = mid;
        fHi = fMid;
        if (side === 1) fLo /= 2;
        side = 1;
      }
      if (Math.abs(hi - lo) < CHIEF_RAY_BRACKET_EPSILON) return converged((lo + hi) / 2, i + 1);
    }
    return null;
  }
  return null;
}

/**
 * Whether the full chief-ray solve, the one the analyses use, converges on an object-plane launch at this field.
 *
 * @param state - prepared geometry for the current controls
 * @param fieldAngleDeg - field angle in degrees
 * @param geometry - raw field geometry for this state
 * @returns true when the solve converges without a vector launch
 */
export function solvesChiefRay(
  state: PreparedGeometry,
  { fieldAngleDeg, geometry }: { fieldAngleDeg: number; geometry: FieldGeometryState },
): boolean {
  const solve = computeChiefRaySolve(state, { fieldAngleDeg, geometry });
  return solve.status === "converged" && !solve.vectorLaunch;
}

/** Controls that vary between chief solves on one prepared geometry. */
export interface ChiefRayRequest {
  fieldAngleDeg: number;
  geometry?: FieldGeometryState;
  channel?: ChromaticChannel;
}

/**
 * Indices and wavelength a stop or image trace uses for one chromatic channel.
 * @param state - prepared geometry whose dispersion supplies the indices
 * @param channel - chromatic channel; omitted for the prescription's reference indices
 * @returns trace options, empty without a channel
 */
export function channelTraceOptions(state: PreparedGeometry, channel?: ChromaticChannel): TraceOptions {
  return channel
    ? {
        indexAtSurface: (i, nd) => state.lens.dispersion[i]?.indexAt(channel) ?? nd,
        wavelengthNm: CHROMATIC_CHANNEL_WAVELENGTH_NM[channel],
      }
    : {};
}
