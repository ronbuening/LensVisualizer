/** Public optics seam; implementations live in the focused engine subdirectories. */
export {
  imageSpaceFNumber,
  paraxialWorkingFNumber,
  paraxialWorkingFNumberForRuntimeLens,
} from "./first-order/fNumber.js";
export type { ParaxialWorkingFNumberResult, ParaxialWorkingFNumberUnavailableReason } from "./first-order/fNumber.js";
export { eflAtFocus } from "./first-order/focusBreathing.js";
export { focusAtLabelDistance, focusLabelEnds, remapFocusAcrossZoom } from "./first-order/focusRemap.js";
export {
  focusLabelDistanceM,
  formatDist,
  formatDistanceM,
  formatFNumber,
  formatPetzvalRadius,
  formatPetzvalSum,
  marketedApertureNote,
  marketedCloseFocusNote,
  showsParaxialWorkingFNumber,
} from "./first-order/format.js";
export type { MarketedEnds } from "./first-order/format.js";
export { paraxialTrace, realTraceToStop } from "./first-order/lensConstants.js";
export { computeElementFocalLength } from "./first-order/thickLens.js";
export type { ProjectionReferenceKind } from "./projection.js";
export { fNumberAtStopdown, maxFstopAtZoom, statedMaxFstopAtZoom } from "./state/aperture.js";
export {
  fNumberRuleStopSemiDiameter,
  stopSemiDiameterForFNumber,
  stopRuleGeometry,
  wideOpenStopAtZoom,
} from "./state/apertureStop.js";
export type { StopRuleGeometry } from "./state/apertureStop.js";
export { anchorLayoutToCamera } from "./state/cameraLayout.js";
export type { CameraAnchoredLayout } from "./state/cameraLayout.js";
export {
  FOCUS_INFINITY_CUTOFF,
  farFocusAtZoom,
  focusDistanceAt,
  isFiniteOnlyFocus,
  isFixedFocus,
  isInfinityFocus,
  remapFocusDistance,
} from "./state/focusDistance.js";
export { doLayout, stateSurfaces, thick } from "./state/layout.js";
export { stateWithZ } from "./state/preparedGeometry.js";
export {
  doLayoutForRuntimeLens,
  eflAtZoomClamped,
  epAtZoomClamped,
  fopenAtZoomClamped,
  prepareRuntimeState,
  thickOrZero,
} from "./state/runtimeAdapters.js";
export {
  bAtZoom,
  closeFocusAtZoom,
  eflAtZoom,
  epAtZoom,
  epZRelStopAtZoom,
  fopenAtZoom,
  halfFieldAtZoom,
  interpolateStationTable,
  tracingHalfFieldAtZoom,
  xpAtZoom,
  xpZRelLastSurfAtZoom,
  yRatioAtZoom,
} from "./state/stationTables.js";
export { landImageSurfaceMeridional } from "./geometry/imageSurface.js";
export { traceChiefRelativeSkewRay, traceChiefRelativeSkewRayChromatic } from "./trace/chiefRelative.js";
export {
  skewImagePlaneIntercept,
  traceEngineRay,
  traceRay,
  traceRayChromatic,
  traceRayVector,
  traceRayVectorChromatic,
  traceSkewRay,
  traceSkewRayChromatic,
  traceSkewRayVector,
  traceSkewRayVectorChromatic,
} from "./trace/rayAdapters.js";
export type { SkewImagePlaneIntercept, VectorRayTraceInput } from "./trace/rayAdapters.js";
export {
  isHeavyLensForRayWork,
  obstructionAwareRayFractionsForDensity,
  rayFractionsForDensity,
  raySampleCountForDensity,
} from "./trace/raySampling.js";
export type { RuntimeSkewRayTraceResult } from "./trace/runtimeRayResult.js";
export { annularStopZone, stopInnerBlockedSemiDiameter } from "./trace/stopObstruction.js";
export type { AnnularStopZone } from "./trace/stopObstruction.js";
export { traceToStopViaGeneralized } from "./trace/stopTrace.js";
