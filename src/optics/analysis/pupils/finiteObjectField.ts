import { paraxialFiniteObjectPoint } from "../../field/geometry.js";
import { rectilinearProjectionMaxTraceField } from "../../field/projection.js";
import { runtimeView } from "../../prescription/runtimeView.js";
import { wideOpenStop } from "../../state/apertureStop.js";
import { isFiniteOnlyFocus, isInfinityFocus } from "../../state/focusDistance.js";
import { prepareState } from "../../state/preparedGeometry.js";
import { halfFieldAtZoom } from "../../state/stationTables.js";
import { traceEngineRay } from "../../trace/rayAdapters.js";
import type { PreparedGeometry, Ray3 } from "../../types.js";
import { resolveMtfFieldGeometry } from "../mtf/mtfFields.js";
import { mtfImagePoint } from "../mtf/mtfTracing.js";
import { prepareAimedPupilLaunchForState } from "./aimedPupil.js";
import type { AimedFiniteObjectField, AimedObjectPlaneField } from "./aimedPupil.js";

/**
 * Object distance in mm past which a field stays collimated. Rays from one point 10 km away differ from parallel ones
 * by 1e-5 rad across a 100 mm beam, and a farther point would cost the launch direction digits the aim needs.
 */
const COLLIMATED_OBJECT_DISTANCE_MM = 1e7;

/** Smallest gap change in mm that counts as focus travel; a camera-anchored state re-derives its gaps to rounding. */
const FOCUS_TRAVEL_TOLERANCE_MM = 1e-9;

/**
 * Whether the state's spacings differ from its infinity-focus ones. A prescription without focus travel keeps its
 * infinity gaps at every slider position, and its solved conjugate is only the rounding left in the printed figures.
 */
function hasFocusTravel(state: PreparedGeometry): boolean {
  if (isFiniteOnlyFocus(state.lens)) return true;
  const infinity = prepareState(state.lens, 0, state.zoomT, state.aberrationT);
  return state.surfaces.some(({ d }, i) => Math.abs(d - infinity.surfaces[i].d) > FOCUS_TRAVEL_TOLERANCE_MM);
}

/** Whether the state is focused on a near object, so a collimated launch reports figures for the wrong object distance. */
export function isFocusedNear(state: PreparedGeometry): boolean {
  return !isInfinityFocus(state.lens, state.focusT) && hasFocusTravel(state);
}

/** Launch plane between an object at `objectZ` and the foremost point of the first surface. */
function finiteLaunchPlaneZ(state: PreparedGeometry, objectZ: number): number {
  const first = state.surfaces[0];
  const frontZ = first.z + Math.min(0, first.profile.sag(first.sd));
  return Math.max(frontZ - Math.max(10, state.lens.constants.rayLead), (objectZ + frontZ) / 2);
}

/**
 * The finite-object launch that shares a collimated field's chief ray.
 *
 * A chief ray crosses the stop centre whatever the object distance, so the field keeps its object-space angle, its
 * image height and its half-field limit. Its object point is where that ray meets the paraxial object plane conjugate
 * to the current image plane, as in the finite-focus distortion reference.
 *
 * @param state - prepared sequential geometry
 * @param chief - the field's solved chief ray on the first-vertex plane
 * @returns the object-point launch with its chief solved, or null when the state has no real object plane nearer than
 *   `COLLIMATED_OBJECT_DISTANCE_MM` (infinity focus, no focus travel, folded paths, a virtual object)
 */
export function finiteObjectFieldForChief(
  state: PreparedGeometry,
  { uField, yChief }: Pick<AimedObjectPlaneField, "uField" | "yChief">,
): AimedFiniteObjectField | null {
  const objectZ = paraxialFiniteObjectPoint(state, 0)?.[2];
  const firstZ = state.surfaces[0].z;
  if (objectZ === undefined || firstZ - objectZ > COLLIMATED_OBJECT_DISTANCE_MM || !isFocusedNear(state)) return null;
  const chiefY = (z: number) => yChief + uField * (z - firstZ);
  const leadZ = finiteLaunchPlaneZ(state, objectZ);
  return {
    kind: "finite-object",
    objectPoint: [0, chiefY(objectZ), objectZ],
    leadZ,
    chiefLaunch: [0, chiefY(leadZ)],
  };
}

/** Aim the chief ray from the modeled object plane through the stop center. */
export function solveModeledFiniteChiefRay(state: PreparedGeometry, fieldAngleDeg: number): Ray3 | null {
  const objectPoint = paraxialFiniteObjectPoint(state, fieldAngleDeg);
  if (!objectPoint) return null;
  const leadZ = finiteLaunchPlaneZ(state, objectPoint[2]);
  const stopSemiDiameterMm = wideOpenStop(state.lens, state.zoomT);
  const aim = prepareAimedPupilLaunchForState(state, { stopSemiDiameterMm, launchScaleMm: stopSemiDiameterMm }, [], {
    kind: "finite-object",
    objectPoint,
    leadZ,
  });
  return aim?.chief.status === "aimed" ? aim.chief : null;
}

/** Find the finite chief's image-circle crossing or its widest transmitted field. */
export function modeledFiniteHalfField(state: PreparedGeometry): number | null {
  const limit = rectilinearProjectionMaxTraceField(state.lens.projection.config);
  const estimate = limit ?? halfFieldAtZoom(state.zoomT, runtimeView(state.lens));
  const field = resolveMtfFieldGeometry(state, estimate, (angle) => {
    const chief = solveModeledFiniteChiefRay(state, angle);
    if (!chief) return NaN;
    const traced = traceEngineRay(state, chief, {
      checkSemiDiameter: true,
      stopOnClip: true,
      directionNormalized: true,
    });
    const point = mtfImagePoint(state, traced);
    return point ? Math.hypot(point.x, point.y) : NaN;
  });
  return field ? Math.min(field.chiefEdgeAngleDeg, limit ?? Infinity) : null;
}
