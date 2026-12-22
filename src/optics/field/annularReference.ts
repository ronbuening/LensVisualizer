/**
 * Annular reference rays — the field reference of a centrally obstructed stop.
 *
 * The stop-centre chief ray of such a stop is blocked at every field. Two rays through the stop at ± the annulus
 * reference height take its place: both are real, unobstructed light, and their pair is symmetric about the blocked
 * chief ray.
 */

import type { ChromaticChannel } from "../../types/optics.js";
import type { AnnularStopZone } from "../trace/stopObstruction.js";
import type { PreparedGeometry } from "../types.js";
import type { DesignPath } from "../trace/designPath.js";
import type { EngineTraceResult, TraceOptions } from "../trace/types.js";
import { channelTraceOptions, type ChiefRaySolveResult } from "./chiefRaySolve.js";
import { CHIEF_RAY_RESIDUAL_TOLERANCE, solveStopCrossingLaunch } from "./stopCrossingSolve.js";
import {
  annularStopZoneForState,
  computeFieldGeometry,
  prepareDesignPathTrace,
  prepareStateSurfacesReal,
} from "./geometry.js";
import type { FieldGeometryState } from "./launch.js";
import { launchSurfaceForFieldDeg, projectionLaunchSlopeForField } from "./projection.js";

/** One reference ray: the object-plane launch that crosses the stop at a signed height in the open annulus. */
export interface AnnularReferenceRay {
  /** +1 for the ray above the axis at the stop, -1 for the one below. */
  side: 1 | -1;
  /** Signed stop height the ray is solved for, in mm. */
  stopHeightMm: number;
  /** First-vertex launch height in mm. */
  yLaunch: number;
  /** Launch slope shared by every ray of the field. */
  uField: number;
  status: ChiefRaySolveResult["status"];
  iterations: number;
}

/** The pair of reference rays of one field. */
export interface AnnularReferenceSolve {
  fieldAngleDeg: number;
  zone: AnnularStopZone;
  upper: AnnularReferenceRay;
  lower: AnnularReferenceRay;
}

/** Field and spectral controls of one annular reference solve. */
export interface AnnularReferenceRequest {
  fieldAngleDeg: number;
  geometry?: FieldGeometryState;
  channel?: ChromaticChannel;
  spectral?: Required<Pick<TraceOptions, "wavelengthNm" | "indexAtSurface">>;
  stopSemiDiameterMm?: number;
}

/**
 * Solve the two reference rays of a field on a centrally obstructed stop.
 *
 * Each launch height is solved through the exact stop trace, with the same bracket scans and refinement as the chief
 * ray, until the ray crosses the stop at ± the annulus reference height. The tolerance does not shrink toward the
 * axis as the chief ray's does: these rays stay a pupil radius away from it, so the axis is an ordinary solve.
 *
 * @param state - prepared geometry for the current controls
 * @param request - field angle in degrees, optional geometry, active stop radius in mm and channel or explicit spectrum
 * @returns both rays with their solve status; null when the stop's centre is clear, or the field needs a
 *   bounding-sphere launch or lies outside the launch domain
 */
export function solveAnnularReferenceRays(
  state: PreparedGeometry,
  { fieldAngleDeg, geometry, channel, spectral, stopSemiDiameterMm }: AnnularReferenceRequest,
): AnnularReferenceSolve | null {
  const zone = annularStopZoneForState(state, stopSemiDiameterMm);
  if (!zone) return null;
  if (launchSurfaceForFieldDeg(fieldAngleDeg, state.lens.projection.config) !== "object-plane") return null;
  const launch = projectionLaunchSlopeForField({ projection: state.lens.projection.config }, fieldAngleDeg);
  if (launch.status === "out-of-domain") return null;
  const geom = geometry ?? computeFieldGeometry(state);
  if (!Number.isFinite(geom.yRatio) || !(Math.abs(geom.yRatio) > 1e-9)) return null;

  const uField = launch.uField;
  const traceStop = prepareStateSurfacesReal(state, {
    stopAt: state.lens.stop.surfaceIndex,
    ...(spectral ?? channelTraceOptions(state, channel)),
  });
  const solveSide = (side: 1 | -1): AnnularReferenceRay => {
    const stopHeightMm = side * zone.referenceHeightMm;
    const missAtStop = (yLaunch: number): number | null => {
      const result = traceStop(yLaunch, uField);
      return Number.isFinite(result.y) ? result.y - stopHeightMm : null;
    };
    const seed = -geom.epRatio * uField + stopHeightMm / geom.yRatio;
    return {
      side,
      stopHeightMm,
      uField,
      ...solveStopCrossingLaunch(missAtStop, seed, CHIEF_RAY_RESIDUAL_TOLERANCE),
    };
  };
  return { fieldAngleDeg, zone, upper: solveSide(1), lower: solveSide(-1) };
}

/** A reference ray traced to the image; `trace` is null when it is clipped or leaves the designed path. */
export interface AnnularReferenceImageRay {
  ray: AnnularReferenceRay;
  trace: EngineTraceResult<"hits" | "terminal"> | null;
}

/**
 * Trace a field's reference rays to the image, keeping only those that follow the designed optical path.
 *
 * @param state - prepared geometry for the current controls
 * @param request - field angle in degrees, optional geometry, active stop radius in mm and channel or explicit spectrum
 * @param design - optional trusted sequence shared with the caller’s generalized bundle
 * @returns the upper and lower rays with their image-side traces; null without a solve or trusted design
 */
export function traceAnnularReferenceRays(
  state: PreparedGeometry,
  request: AnnularReferenceRequest,
  design?: DesignPath,
): [AnnularReferenceImageRay, AnnularReferenceImageRay] | null {
  const solve = solveAnnularReferenceRays(state, request);
  if (!solve) return null;
  const geom = request.geometry ?? computeFieldGeometry(state);
  const traceBand = prepareDesignPathTrace(
    state,
    solve.zone.referenceHeightMm,
    geom.yRatio,
    {
      ...(request.spectral ?? channelTraceOptions(state, request.channel)),
      stopSemiDiameter: request.stopSemiDiameterMm,
    },
    design,
  );
  if (!traceBand) return null;
  const toImage = (ray: AnnularReferenceRay): AnnularReferenceImageRay => ({
    ray,
    trace: ray.status === "converged" ? traceBand(ray.yLaunch, ray.uField) : null,
  });
  return [toImage(solve.upper), toImage(solve.lower)];
}
