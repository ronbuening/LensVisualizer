import { paraxialFiniteObjectPoint, paraxialObjectVergence } from "../../field/geometry.js";
import { rectilinearProjectionMaxTraceField } from "../../field/projection.js";
import { runtimeView } from "../../prescription/runtimeView.js";
import { wideOpenStop } from "../../state/apertureStop.js";
import { isFiniteOnlyFocus, isInfinityFocus } from "../../state/focusDistance.js";
import { prepareState } from "../../state/preparedGeometry.js";
import { halfFieldAtZoom, hasModeledFocusTravel } from "../../state/stationTables.js";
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

/** Smallest gap change in mm that moves a state off infinity; a camera-anchored state re-derives its gaps to rounding. */
const FOCUS_TRAVEL_TOLERANCE_MM = 1e-9;

/**
 * Whether the state's spacings differ from its infinity-focus ones on a lens whose focus control is offered. Without
 * focus travel the gaps stay at infinity at every slider position, and the solved conjugate is only the rounding left
 * in the printed figures. A lens can also travel at one zoom station and not at this one.
 */
function hasFocusTravel(state: PreparedGeometry): boolean {
  if (isFiniteOnlyFocus(state.lens)) return true;
  if (!hasModeledFocusTravel(runtimeView(state.lens))) return false;
  const infinity = prepareState(state.lens, 0, state.zoomT, state.aberrationT);
  return state.surfaces.some(({ d }, i) => Math.abs(d - infinity.surfaces[i].d) > FOCUS_TRAVEL_TOLERANCE_MM);
}

/** Whether the state is focused on a near object, so a collimated launch reports figures for the wrong object distance. */
export function isFocusedNear(state: PreparedGeometry): boolean {
  return !isInfinityFocus(state.lens, state.focusT) && hasFocusTravel(state);
}

/**
 * The axial position in mm of the object plane a near-focused sequential state brings into focus.
 *
 * @param state - prepared sequential geometry
 * @returns the plane's z; `"distant"` where parallel rays model the object (infinity focus, no focus travel, a conjugate
 *   past `COLLIMATED_OBJECT_DISTANCE_MM` on either side, folded paths); `"not-real"` where the spacings focus beyond
 *   infinity or behind the front rim
 */
function focusedObjectPlane(state: PreparedGeometry): number | "distant" | "not-real" {
  if (!(Math.abs(paraxialObjectVergence(state)) >= 1 / COLLIMATED_OBJECT_DISTANCE_MM)) return "distant";
  if (!isFocusedNear(state)) return "distant";
  return paraxialFiniteObjectPoint(state, 0)?.[2] ?? "not-real";
}

/** Whether a near-focused state has no real object in focus, so its fields can only launch from a distant one. */
export function lacksRealObject(state: PreparedGeometry): boolean {
  return focusedObjectPlane(state) === "not-real";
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
 *   `COLLIMATED_OBJECT_DISTANCE_MM` (`focusedObjectPlane`)
 */
export function finiteObjectFieldForChief(
  state: PreparedGeometry,
  { uField, yChief }: Pick<AimedObjectPlaneField, "uField" | "yChief">,
): AimedFiniteObjectField | null {
  const objectZ = focusedObjectPlane(state);
  if (typeof objectZ !== "number") return null;
  const firstZ = state.surfaces[0].z;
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
