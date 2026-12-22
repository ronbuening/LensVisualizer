import { paraxialFiniteObjectPoint } from "../../field/geometry.js";
import { rectilinearProjectionMaxTraceField } from "../../field/projection.js";
import { runtimeView } from "../../prescription/runtimeView.js";
import { wideOpenStop } from "../../state/apertureStop.js";
import { halfFieldAtZoom } from "../../state/stationTables.js";
import { traceEngineRay } from "../../trace/rayAdapters.js";
import type { PreparedGeometry, Ray3 } from "../../types.js";
import { resolveMtfFieldGeometry } from "../mtf/mtfFields.js";
import { mtfImagePoint } from "../mtf/mtfTracing.js";
import { prepareAimedPupilLaunchForState } from "./aimedPupil.js";

/** Aim the chief ray from the modeled object plane through the stop center. */
export function solveModeledFiniteChiefRay(state: PreparedGeometry, fieldAngleDeg: number): Ray3 | null {
  const objectPoint = paraxialFiniteObjectPoint(state, fieldAngleDeg);
  if (!objectPoint) return null;
  const first = state.surfaces[0];
  const frontZ = first.z + Math.min(0, first.profile.sag(first.sd));
  const leadZ = Math.max(frontZ - Math.max(10, state.lens.constants.rayLead), (objectPoint[2] + frontZ) / 2);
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
