/**
 * useDispatchAdapters — Bridges context dispatch to named callback props
 * for LensDiagramPanel's child components.
 *
 * Reads useLensDispatch() and useLensCtx() internally. Returns a stable
 * object of named dispatch adapter callbacks for sliders, ray toggles,
 * display toggles, and panel-expanded toggles.
 */

import { useMemo } from "react";
import { useLensCtx, useLensDispatch } from "../../utils/state/LensContext.js";
import {
  SET_FOCUS_T,
  SET_ZOOM_T,
  SET_ABERRATION_T,
  SET_STOPDOWN_T,
  SET_SHIFT_MM,
  SET_TILT_DEG,
  SET_PATENT_POSITIONS,
  SET_PATENT_STATION,
  SET_RAY_TOGGLE,
  SET_PANEL_EXPANDED,
  SET_ANALYSIS_TAB,
  SET_ANALYSIS_PRESENTATION,
  SET_GROUP_MOVEMENT,
  SET_IMAGE_SECTION,
} from "../../utils/state/lensReducer.js";
import type { AnalysisPresentation, AnalysisTabId, OffAxisMode, RayDensity } from "../../types/state.js";
import type { GroupMovementMode } from "../../types/groupMovement.js";
import type { ImageSurfaceSection } from "../../types/optics.js";

export interface DispatchAdapters {
  onFocusChange: (v: number) => void;
  onZoomChange: (v: number, focusT?: number) => void;
  onAberrationChange: (v: number) => void;
  onStopdownChange: (v: number) => void;
  onShiftChange: (v: number) => void;
  onTiltChange: (v: number) => void;
  onSliderPointerUp: () => void;
  onPatentPositionsChange: (enabled: boolean) => void;
  /** Step to a published station; `zoomT` / `focusT` are canonical station coordinates. */
  onPatentStationChange: (zoomT: number, focusT: number) => void;
  onShowOnAxisChange: (v: boolean) => void;
  onShowOffAxisChange: (v: OffAxisMode) => void;
  onRayDensityChange: (v: RayDensity) => void;
  onRayTracksFChange: (v: boolean) => void;
  onShowChromaticChange: (v: boolean) => void;
  onChromRChange: (v: boolean) => void;
  onChromGChange: (v: boolean) => void;
  onChromBChange: (v: boolean) => void;
  onChromVChange: (v: boolean) => void;
  onShowPupilsChange: (v: boolean) => void;
  onShowCardinalsChange: (v: boolean) => void;
  onShowCardinalFocalChange: (v: boolean) => void;
  onShowCardinalPrincipalChange: (v: boolean) => void;
  onShowCardinalNodalChange: (v: boolean) => void;
  onShowCardinalDimensionsChange: (v: boolean) => void;
  onShowCardinalEflChange: (v: boolean) => void;
  onShowCardinalBfdChange: (v: boolean) => void;
  onShowCardinalFfdChange: (v: boolean) => void;
  onShowCardinalHiatusChange: (v: boolean) => void;
  onShowCardinalTotalTrackChange: (v: boolean) => void;
  onFocusExpandedChange: (v: boolean) => void;
  onApertureExpandedChange: (v: boolean) => void;
  onHeaderControlsExpandedChange: (v: boolean) => void;
  onLegendExpandedChange: (v: boolean) => void;
  onHeaderInfoExpandedChange: (v: boolean) => void;
  onAbbeShowGlassTypeChange: (v: boolean) => void;
  onEffectiveFocalLengthChange: (v: boolean) => void;
  onEffectiveApertureChange: (v: boolean) => void;
  onAberrationsExpandedChange: (v: boolean) => void;
  onAnalysisDrawerToggle: (v: boolean) => void;
  onAnalysisTabChange: (tab: AnalysisTabId) => void;
  onAnalysisPresentationChange: (presentation: AnalysisPresentation) => void;
  onGroupMovementOpen: (mode: GroupMovementMode) => void;
  onGroupMovementClose: () => void;
  onGroupMovementModeChange: (mode: GroupMovementMode) => void;
  onZoomPanToggle: (v: boolean) => void;
  onGlassMapOpenChange: (v: boolean) => void;
  onChromaticOverlayChange: (v: boolean) => void;
  onPetzvalOverlayChange: (v: boolean) => void;
  onImageSectionChange: (section: ImageSurfaceSection) => void;
}

export default function useDispatchAdapters(): DispatchAdapters {
  const { updateURLWithSliders } = useLensCtx();
  const dispatch = useLensDispatch();

  /* dispatch and updateURLWithSliders are stable refs, so the memo never recomputes */
  return useMemo(
    () => ({
      onFocusChange: (v: number) => dispatch({ type: SET_FOCUS_T, value: v }),
      onZoomChange: (v: number, focusT?: number) =>
        dispatch({ type: SET_ZOOM_T, value: v, ...(focusT === undefined ? {} : { focusT }) }),
      onAberrationChange: (v: number) => dispatch({ type: SET_ABERRATION_T, value: v }),
      onStopdownChange: (v: number) => dispatch({ type: SET_STOPDOWN_T, value: v }),
      onShiftChange: (v: number) => dispatch({ type: SET_SHIFT_MM, value: v }),
      onTiltChange: (v: number) => dispatch({ type: SET_TILT_DEG, value: v }),
      onSliderPointerUp: updateURLWithSliders,
      onPatentPositionsChange: (enabled: boolean) => dispatch({ type: SET_PATENT_POSITIONS, enabled }),
      onPatentStationChange: (zoomT: number, focusT: number) => dispatch({ type: SET_PATENT_STATION, zoomT, focusT }),
      onShowOnAxisChange: (v: boolean) => dispatch({ type: SET_RAY_TOGGLE, field: "showOnAxis", value: v }),
      onShowOffAxisChange: (v: OffAxisMode) => dispatch({ type: SET_RAY_TOGGLE, field: "showOffAxis", value: v }),
      onRayDensityChange: (v: RayDensity) => dispatch({ type: SET_RAY_TOGGLE, field: "rayDensity", value: v }),
      onRayTracksFChange: (v: boolean) => dispatch({ type: SET_RAY_TOGGLE, field: "rayTracksF", value: v }),
      onShowChromaticChange: (v: boolean) => dispatch({ type: SET_RAY_TOGGLE, field: "showChromatic", value: v }),
      onChromRChange: (v: boolean) => dispatch({ type: SET_RAY_TOGGLE, field: "chromR", value: v }),
      onChromGChange: (v: boolean) => dispatch({ type: SET_RAY_TOGGLE, field: "chromG", value: v }),
      onChromBChange: (v: boolean) => dispatch({ type: SET_RAY_TOGGLE, field: "chromB", value: v }),
      onChromVChange: (v: boolean) => dispatch({ type: SET_RAY_TOGGLE, field: "chromV", value: v }),
      onShowPupilsChange: (v: boolean) => dispatch({ type: SET_RAY_TOGGLE, field: "showPupils", value: v }),
      onShowCardinalsChange: (v: boolean) => dispatch({ type: SET_RAY_TOGGLE, field: "showCardinals", value: v }),
      onShowCardinalFocalChange: (v: boolean) =>
        dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalFocal", value: v }),
      onShowCardinalPrincipalChange: (v: boolean) =>
        dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalPrincipal", value: v }),
      onShowCardinalNodalChange: (v: boolean) =>
        dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalNodal", value: v }),
      onShowCardinalDimensionsChange: (v: boolean) =>
        dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalDimensions", value: v }),
      onShowCardinalEflChange: (v: boolean) => dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalEfl", value: v }),
      onShowCardinalBfdChange: (v: boolean) => dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalBfd", value: v }),
      onShowCardinalFfdChange: (v: boolean) => dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalFfd", value: v }),
      onShowCardinalHiatusChange: (v: boolean) =>
        dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalHiatus", value: v }),
      onShowCardinalTotalTrackChange: (v: boolean) =>
        dispatch({ type: SET_RAY_TOGGLE, field: "showCardinalTotalTrack", value: v }),
      onFocusExpandedChange: (v: boolean) =>
        dispatch({ type: SET_PANEL_EXPANDED, panel: "focusExpanded", expanded: v }),
      onApertureExpandedChange: (v: boolean) =>
        dispatch({ type: SET_PANEL_EXPANDED, panel: "apertureExpanded", expanded: v }),
      onHeaderControlsExpandedChange: (v: boolean) =>
        dispatch({ type: SET_PANEL_EXPANDED, panel: "headerControlsExpanded", expanded: v }),
      onLegendExpandedChange: (v: boolean) =>
        dispatch({ type: SET_PANEL_EXPANDED, panel: "legendExpanded", expanded: v }),
      onHeaderInfoExpandedChange: (v: boolean) =>
        dispatch({ type: SET_PANEL_EXPANDED, panel: "headerInfoExpanded", expanded: v }),
      onAbbeShowGlassTypeChange: (v: boolean) =>
        dispatch({ type: SET_PANEL_EXPANDED, panel: "abbeShowGlassType", expanded: v }),
      onEffectiveFocalLengthChange: (v: boolean) =>
        dispatch({ type: SET_PANEL_EXPANDED, panel: "showEffectiveFocalLength", expanded: v }),
      onEffectiveApertureChange: (v: boolean) =>
        dispatch({ type: SET_PANEL_EXPANDED, panel: "showEffectiveAperture", expanded: v }),
      onAberrationsExpandedChange: (v: boolean) =>
        dispatch({ type: SET_PANEL_EXPANDED, panel: "aberrationsExpanded", expanded: v }),
      onAnalysisDrawerToggle: (v: boolean) =>
        dispatch({ type: SET_PANEL_EXPANDED, panel: "analysisDrawerOpen", expanded: v }),
      onAnalysisTabChange: (tab: AnalysisTabId) => dispatch({ type: SET_ANALYSIS_TAB, tab }),
      onAnalysisPresentationChange: (presentation: AnalysisPresentation) =>
        dispatch({ type: SET_ANALYSIS_PRESENTATION, presentation }),
      onGroupMovementOpen: (mode: GroupMovementMode) => dispatch({ type: SET_GROUP_MOVEMENT, open: true, mode }),
      onGroupMovementClose: () => dispatch({ type: SET_GROUP_MOVEMENT, open: false }),
      onGroupMovementModeChange: (mode: GroupMovementMode) => dispatch({ type: SET_GROUP_MOVEMENT, open: true, mode }),
      onZoomPanToggle: (v: boolean) => dispatch({ type: SET_PANEL_EXPANDED, panel: "zoomPanActive", expanded: v }),
      onGlassMapOpenChange: (v: boolean) => dispatch({ type: SET_PANEL_EXPANDED, panel: "glassMapOpen", expanded: v }),
      onChromaticOverlayChange: (v: boolean) =>
        dispatch({ type: SET_PANEL_EXPANDED, panel: "chromaticOverlayOpen", expanded: v }),
      onPetzvalOverlayChange: (v: boolean) =>
        dispatch({ type: SET_PANEL_EXPANDED, panel: "petzvalOverlayOpen", expanded: v }),
      onImageSectionChange: (section: ImageSurfaceSection) => dispatch({ type: SET_IMAGE_SECTION, section }),
    }),
    [dispatch, updateURLWithSliders],
  );
}
