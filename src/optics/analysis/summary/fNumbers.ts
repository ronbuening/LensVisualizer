/**
 * The working f-number of the current state, from the real marginal ray (OpticStudio's "Working F/#").
 *
 * Working f/# = 1 / (2 n′ sin θ′), θ′ the image-space angle of the real marginal ray from the axial object point
 * through the stop's rim, at the authored indices, whose line the result names as the chromatic tab does
 * (`lensChromaticReference`). The ray is the aimed pupil launch's axial zone at f = 1 under its rim rule; the object is at the current object distance (`paraxialObjectVergence`), infinite at
 * infinity focus. A ray that is vignetted, unaimed or cannot be traced reports that state, never another figure.
 */

import { isAxialImagePlane } from "../../prescription/interactions.js";
import type { AnalysisRequest } from "../request.js";
import type { AimedPupilFieldGeometry, AimedPupilSpectrum, AimedPupilUnaimedReason } from "../pupils/aimedPupil.js";
import {
  prepareAimedPupilHitTrace,
  prepareAimedPupilLaunch,
  prepareAimedPupilTrace,
  retryFoldedMarginalLaunch,
  spectralTraceOptions,
} from "../pupils/aimedPupil.js";
import type { PreparedGeometry, Vec3 } from "../../types.js";
import type { RefractiveIndexReferenceLine } from "../../../types/optics.js";
import type { TraceFailureReason } from "../../trace/types.js";
import { traceRayClassification } from "../../trace/rayClassification.js";
import { traceToStopViaGeneralized } from "../../trace/stopTrace.js";
import { foldedDesignPathForState, paraxialObjectVergence } from "../../field/geometry.js";
import { lensChromaticReference } from "../../chromatic/channels.js";

export const WORKING_F_NUMBER_AXIAL_PLANE_REASON =
  "Working f-number requires an axial image plane on a folded optical path.";

/** Real working f-number, or why the marginal ray gives none. */
export type WorkingFNumberRayResult =
  | { status: "traced"; value: number }
  /** A clear aperture stops the marginal ray: before the stop (`blocked`, the aim's outcome) or after it. */
  | { status: "vignetted"; surfaceLabel: string; beforeStop: boolean }
  | { status: "unaimed"; reason: AimedPupilUnaimedReason }
  | {
      status: "unavailable";
      reason:
        | "no-stop"
        | "object-inside-lens"
        | TraceFailureReason
        | "trace-failed"
        | typeof WORKING_F_NUMBER_AXIAL_PLANE_REASON;
    };

/** Summary readout additionally names the line of the authored indices. */
export type WorkingFNumberResult =
  | Exclude<WorkingFNumberRayResult, { status: "traced" }>
  | { status: "traced"; value: number; indexLine: RefractiveIndexReferenceLine };

const AXIAL_FIELD: AimedPupilFieldGeometry = { uField: 0, yChief: 0 };

/**
 * Trace the real marginal ray and read its working f-number.
 *
 * @param request - prepared geometry and the current stop radius
 * @returns 1 / (2 n′ sin θ′), or the marginal ray's state
 */
export function computeWorkingFNumber(request: AnalysisRequest): WorkingFNumberResult {
  const state = request.preparedGeometry;
  if (!(request.aperture.stopSemiDiameterMm > 0)) return { status: "unavailable", reason: "no-stop" };
  const field = axialObjectField(state);
  if (field === null) return { status: "unavailable", reason: "object-inside-lens" };
  const result = traceWorkingFNumber(request, field);
  return result.status === "traced" ? { ...result, indexLine: authoredIndexLine(state) } : result;
}

/**
 * Read the real stop-rim ray's image-side numerical aperture for an explicit axial object.
 * This lets MTF use its certified source instead of the Summary's paraxial conjugacy.
 *
 * @param request - prepared geometry and charted stop radius
 * @param field - axial collimated launch or finite object point
 * @param spectrum - indices used by the chart's first spectral line; authored indices when absent
 * @returns 1 / (2 n′ sin θ′), or the same ray's blocking/trace state
 */
export function traceWorkingFNumber(
  request: AnalysisRequest,
  field: AimedPupilFieldGeometry,
  spectrum?: AimedPupilSpectrum,
): WorkingFNumberRayResult {
  const state = request.preparedGeometry;
  if (!(request.aperture.stopSemiDiameterMm > 0)) return { status: "unavailable", reason: "no-stop" };
  const generalized = state.traceGeometry.traversal.kind === "generalized";
  if (generalized && !isAxialImagePlane(state.imagePlane)) {
    return { status: "unavailable", reason: WORKING_F_NUMBER_AXIAL_PLANE_REASON };
  }
  let launch = prepareAimedPupilLaunch(request, [{ xFraction: 0, yFraction: 1 }], field, spectrum);
  if (launch === null) return { status: "unavailable", reason: "no-stop" };
  if (generalized && launch.rays[0].status === "unaimed") {
    launch = retryFoldedMarginalLaunch(request, field, spectrum) ?? launch;
  }
  const marginal = launch.rays[0];
  if (marginal.status === "unaimed") return { status: "unaimed", reason: marginal.reason };
  if (marginal.status === "blocked") {
    return {
      status: "vignetted",
      surfaceLabel: marginal.blockedByAperture ?? surfaceLabel(state, marginal.blockedAtSurfaceIndex),
      beforeStop: true,
    };
  }
  if (generalized) {
    const spectral = spectralTraceOptions(state, spectrum);
    const path = foldedDesignPathForState(state, spectral);
    if (!path) return { status: "unavailable", reason: "trace-failed" };
    const trace = prepareAimedPupilHitTrace(state, launch, spectrum)(marginal);
    const outcome = path.classify(trace);
    if (outcome === "obstructed" || outcome === "vignetted") {
      const index = trace.hits.find((hit) => hit.clipped)?.surfaceIndex ?? trace.terminalSurfaceIndex;
      const stop = launch.stopSurfaceIndex;
      // An auto path can omit a passive leading stop from its hit history.
      const reachedStop =
        index === stop ||
        trace.hits.some((hit) => hit.surfaceIndex === stop && !hit.clipped) ||
        traceToStopViaGeneralized(state, marginal, stop, {
          ...spectral,
          checkSemiDiameter: true,
          stopOnClip: true,
          stopSemiDiameter: launch.clipSemiDiameterMm,
          launchBoundT: launch.launchBoundT,
        }).found;
      return { status: "vignetted", surfaceLabel: surfaceLabel(state, index), beforeStop: !reachedStop };
    }
    if (outcome !== "transmitted") return { status: "unavailable", reason: trace.failureReason ?? "trace-failed" };
    return workingFNumber(trace.terminalDirection, trace.finalMedium, state.imagePlane.normal);
  }
  const trace = prepareAimedPupilTrace(state, launch, spectrum).engine({
    origin: marginal.origin,
    direction: marginal.direction,
  });
  const outcome = traceRayClassification(trace, state, launch.clipSemiDiameterMm);
  if (outcome === "blocked") {
    // A clip or total internal reflection ends on its own surface; a proven miss ends before the next one.
    const missed = trace.failureReason === "noBracket" || trace.failureReason === "noConvergedIntersection";
    const index = trace.terminalSurfaceIndex + (missed ? 1 : 0);
    return {
      status: "vignetted",
      surfaceLabel: trace.blockedByAperture ?? surfaceLabel(state, index),
      beforeStop: trace.blockedByAperture !== undefined && index < launch.stopSurfaceIndex,
    };
  }
  if (outcome === "failed") return { status: "unavailable", reason: trace.failureReason ?? "trace-failed" };
  return workingFNumber(trace.terminalDirection, trace.finalMedium, state.imagePlane.normal);
}

function workingFNumber(direction: Vec3, medium: number, normal: Vec3): WorkingFNumberRayResult {
  const sine = sineToNormal(direction, normal);
  const value = 1 / (2 * medium * sine);
  return Number.isFinite(value) && value > 0
    ? { status: "traced", value }
    : { status: "unavailable", reason: "trace-failed" };
}

/**
 * Line of the authored indices, by the chromatic tab's rule: the lens's elements, synthetic rear plates left out.
 *
 * @param state - prepared geometry
 * @returns the common d, D or e reference, or d for mixed references
 */
function authoredIndexLine(state: PreparedGeometry): RefractiveIndexReferenceLine {
  return lensChromaticReference(
    state.lens.elements.filter((element) => !element.source.synthetic).map((element) => element.source),
  );
}

/**
 * The axial object point at the current object distance, as an aimed-launch field.
 *
 * @param state - prepared geometry
 * @returns collimated axial field at infinity, the finite object point, or null when that point is not in front of
 * the first surface
 */
function axialObjectField(state: PreparedGeometry): AimedPupilFieldGeometry | null {
  const vergence = paraxialObjectVergence(state);
  if (vergence === 0) return AXIAL_FIELD;
  const first = state.surfaces[0];
  const frontZ = first.z + Math.min(0, first.profile.sag(first.sd));
  const objectZ = first.z - 1 / vergence;
  if (!(vergence > 0) || !(objectZ < frontZ)) return null;
  // The launch plane sits between the object and the first surface, as the MTF's finite launch does.
  return { kind: "finite-object", objectPoint: [0, 0, objectZ], leadZ: Math.max(frontZ - 1, (objectZ + frontZ) / 2) };
}

/** |d × n| for unit vectors: the sine of the angle between the ray and the image-plane normal. */
function sineToNormal(direction: Vec3, normal: Vec3): number {
  const [dx, dy, dz] = direction;
  const [nx, ny, nz] = normal;
  return Math.hypot(dy * nz - dz * ny, dz * nx - dx * nz, dx * ny - dy * nx);
}

function surfaceLabel(state: PreparedGeometry, index: number): string {
  return state.surfaces[index]?.label ?? `surface ${index}`;
}
