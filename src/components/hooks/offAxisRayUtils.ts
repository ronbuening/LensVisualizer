import {
  computeOffAxisFieldGeometry,
  isOffAxisVectorFieldGeometry,
  modeledFiniteHalfField,
  solveModeledFiniteChiefRay,
} from "../../optics/analysis.js";
import {
  eflAtZoomClamped as eflAtZoom,
  halfFieldAtZoom,
  isFiniteOnlyFocus,
  landImageSurfaceMeridional,
  prepareRuntimeState,
  stateWithZ,
  traceRay,
  traceRayVector,
  tracingHalfFieldAtZoom,
} from "../../optics/optics.js";
import {
  computeFieldGeometryAtState,
  closeFocusFieldAngleDegForRuntimeLens,
  type VectorFieldRayLaunch,
} from "../../optics/fieldGeometry.js";
import { isFisheyeProjection, projectionImageHeightForLensAngle } from "../../optics/projection.js";
import { ENABLE_EDGE_PROJECTION } from "../../utils/featureFlags.js";
import { fanLaunchSemiDiameter, type FanLaunchInput } from "./raySegmentUtils.js";
import type { RuntimeLens } from "../../types/optics.js";
import type { OffAxisMode } from "../../types/state.js";
import type { PreparedGeometry } from "../../optics/types.js";

export type OffAxisTraceGeometry =
  | {
      kind: "slope";
      fieldAngleDeg: number;
      uField: number;
      yChief: number;
      edgeEnd: number[];
      useEdge: boolean;
    }
  | {
      kind: "vector";
      fieldAngleDeg: number;
      vectorLaunch: VectorFieldRayLaunch;
      edgeEnd: number[];
      useEdge: boolean;
    };

/**
 * Diagram end of the off-axis fan's edge marker at an image height: on a flat plane at `IMG_MM`, or on the curved
 * image surface there.
 */
function imageEdgeEnd(L: RuntimeLens, IMG_MM: number, height: number): [number, number] {
  const sag = L.imageSurface && !L.isFoldedOptics ? L.imageSurface.sagAt(0, height) : 0;
  return [IMG_MM + (Number.isFinite(sag) ? sag : 0), height];
}

/** Lateral height at which a meridional ray reported at the last vertex reaches the image. */
function chiefEndHeight(L: RuntimeLens, IMG_MM: number, lastZ: number, y: number, u: number): number {
  if (!L.imageSurface || L.isFoldedOptics) return y + u * (IMG_MM - lastZ);
  return landImageSurfaceMeridional(L.imageSurface, y, u, lastZ, IMG_MM)?.y ?? NaN;
}

function idealOffAxisImageHeight(L: RuntimeLens, zoomT: number, fieldAngleDeg: number): number {
  const thetaRad = (fieldAngleDeg * Math.PI) / 180;
  return -projectionImageHeightForLensAngle(L, eflAtZoom(zoomT, L), thetaRad, zoomT);
}

/** The diagram and legend use the same fraction of the finite chief-ray field. */
export function finiteDiagramFieldAngle(L: RuntimeLens, state: PreparedGeometry): number | null {
  const halfField = modeledFiniteHalfField(state);
  return halfField === null ? null : halfField * L.offAxisFieldFrac;
}

/**
 * Offset semi-height about the chief for an off-axis diagram fan.
 *
 * A slope fan offsets its rays at the first vertex, so in Tracks Focus it uses the object-point fan height
 * (`fanLaunchSemiDiameter`). A vector fan offsets at its bounding-sphere launch, away from the first vertex, so it
 * keeps the paraxial entrance pupil.
 *
 * @returns offset semi-height in mm
 */
export function offAxisFanLaunchSemiDiameter(geometry: OffAxisTraceGeometry, input: FanLaunchInput): number {
  return geometry.kind === "vector" ? input.currentEPSD : fanLaunchSemiDiameter(input);
}

/**
 * Diagram off-axis field fraction at the current focus. Near 1:1 a fixed field angle lands beyond the format and can
 * start outside the front rim, so the fan narrows to the angle whose chief ray lands on the infinity fan's image point
 * (`closeFocusFieldAngleDegForRuntimeLens`). The infinity fan's angle is the static half field the legend prints. The
 * fan never widens past the state's own field, which already shrinks where the chief ray clips. Infinity focus,
 * fisheyes and folded paths keep the fraction.
 *
 * @returns fraction of the state's half field, and the infinity fan's field angle when the fan narrowed
 */
function closeFocusField(
  L: RuntimeLens,
  { fieldFrac, focusT, zoomT, aberrationT }: { fieldFrac: number; focusT: number; zoomT: number; aberrationT: number },
): { fieldFrac: number; imageFieldAngleDeg: number | null } {
  const unchanged = { fieldFrac, imageFieldAngleDeg: null };
  const infinityFieldDeg = halfFieldAtZoom(zoomT, L) * fieldFrac;
  if (!Number.isFinite(infinityFieldDeg)) return unchanged;
  const narrowedDeg = closeFocusFieldAngleDegForRuntimeLens(infinityFieldDeg, focusT, zoomT, L, aberrationT);
  if (narrowedDeg === infinityFieldDeg) return unchanged;
  const halfFieldDeg = computeFieldGeometryAtState(focusT, zoomT, L, aberrationT).halfFieldDeg;
  if (!Number.isFinite(halfFieldDeg) || halfFieldDeg <= 0 || narrowedDeg >= halfFieldDeg * fieldFrac) return unchanged;
  return { fieldFrac: narrowedDeg / halfFieldDeg, imageFieldAngleDeg: infinityFieldDeg };
}

export function computeOffAxisTraceGeometry({
  L,
  zPos,
  IMG_MM,
  focusT,
  zoomT,
  aberrationT = 0,
  sx,
  sy,
  showOffAxis,
}: {
  L: RuntimeLens;
  zPos: number[];
  IMG_MM: number;
  focusT: number;
  zoomT: number;
  aberrationT?: number;
  sx: (z: number) => number;
  sy: (y: number) => number;
  showOffAxis: OffAxisMode;
}): OffAxisTraceGeometry | null {
  if (isFiniteOnlyFocus(L)) {
    const prepared = prepareRuntimeState(L, focusT, zoomT, aberrationT);
    const fieldAngleDeg = finiteDiagramFieldAngle(L, prepared);
    if (fieldAngleDeg === null) return null;
    const chief = solveModeledFiniteChiefRay(stateWithZ(prepared, zPos), fieldAngleDeg);
    if (!chief) return null;
    // Both hooks offset this first-vertex launch by h and h*focusK, which keeps the chief's source point fixed.
    const uField = chief.direction[1] / chief.direction[2];
    const yChief = chief.origin[1] + (zPos[0] - chief.origin[2]) * uField;
    const useEdge = ENABLE_EDGE_PROJECTION && showOffAxis === "edge";
    let edgeEnd: number[] = [];
    if (useEdge) {
      const traced = traceRay(yChief, uField, zPos, focusT, zoomT, undefined, false, L, aberrationT);
      const height = chiefEndHeight(L, IMG_MM, zPos[L.N - 1], traced.y, traced.u);
      if (!Number.isFinite(height)) return null;
      const [edgeZ, edgeY] = imageEdgeEnd(L, IMG_MM, height);
      edgeEnd = [sx(edgeZ), sy(edgeY)];
    }
    return { kind: "slope", fieldAngleDeg, uField, yChief, edgeEnd, useEdge };
  }
  const halfDeg = halfFieldAtZoom(zoomT, L);
  const tracingDeg = tracingHalfFieldAtZoom(zoomT, L);
  const useEdge = ENABLE_EDGE_PROJECTION && showOffAxis === "edge";
  const isFisheye = isFisheyeProjection(L.projection);

  // Fisheye lenses launch at the declared field and let the optics helper
  // promote to vector geometry when the field exceeds the slope-safe cone.
  // Rectilinear lenses keep the pre-existing safe-zone clamp.
  const rectilinearTraceScale = halfDeg > 0 && Number.isFinite(tracingDeg) ? Math.min(1, tracingDeg / halfDeg) : 1;
  const fieldFrac = isFisheye ? L.offAxisFieldFrac : L.offAxisFieldFrac * rectilinearTraceScale;
  const state = stateWithZ(prepareRuntimeState(L, focusT, zoomT, aberrationT), zPos);
  const field = closeFocusField(L, { fieldFrac, focusT, zoomT, aberrationT });
  const geometry = computeOffAxisFieldGeometry(state, field.fieldFrac);
  if (geometry === null) return null;

  if (isOffAxisVectorFieldGeometry(geometry)) {
    const idealEdgeImgH = idealOffAxisImageHeight(L, zoomT, geometry.fieldAngleDeg);
    let edgeImgH = idealEdgeImgH;
    if (useEdge) {
      const chiefTrace = traceRayVector(geometry.vectorLaunch, zPos, undefined, false, L, focusT, zoomT, aberrationT);
      const chiefEndY = chiefEndHeight(L, IMG_MM, zPos[L.N - 1], chiefTrace.y, chiefTrace.u);
      if (isFinite(chiefEndY)) edgeImgH = chiefEndY;
    }
    const [edgeZ, edgeY] = imageEdgeEnd(L, IMG_MM, edgeImgH);
    return {
      kind: "vector",
      fieldAngleDeg: geometry.fieldAngleDeg,
      vectorLaunch: geometry.vectorLaunch,
      edgeEnd: [sx(edgeZ), sy(edgeY)],
      useEdge,
    };
  }

  const { uField, yChief, fieldAngleDeg } = geometry;

  // A narrowed fan targets the infinity fan's image point, so its ideal edge keeps the infinity angle.
  const idealEdgeImgH = idealOffAxisImageHeight(L, zoomT, field.imageFieldAngleDeg ?? fieldAngleDeg);
  let edgeImgH = idealEdgeImgH;
  if (useEdge) {
    const chiefTrace = traceRay(yChief, uField, zPos, focusT, zoomT, undefined, false, L, aberrationT);
    const chiefEndY = chiefEndHeight(L, IMG_MM, zPos[L.N - 1], chiefTrace.y, chiefTrace.u);
    if (isFinite(chiefEndY)) edgeImgH = chiefEndY;
  }

  const [edgeZ, edgeY] = imageEdgeEnd(L, IMG_MM, edgeImgH);
  return {
    kind: "slope",
    fieldAngleDeg,
    uField,
    yChief,
    edgeEnd: [sx(edgeZ), sy(edgeY)],
    useEdge,
  };
}
