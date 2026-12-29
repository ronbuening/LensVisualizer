/**
 * Pure reducer for LensViewer state management.
 *
 * Organizes 24 formerly-independent useState values into 7 logical slices.
 * No React dependencies — all functions are pure and testable.
 *
 * Comparison-specific actions are delegated to comparisonReducer.
 */

import { ENABLE_EDGE_PROJECTION } from "../featureFlags.js";
import { DEFAULT_COLOR_TRACING, DEFAULT_RAY_TRACKS_FOCUS } from "../appConfig.js";
import { readSystemThemePreferences } from "../theme/themePreferences.js";
import {
  isAnalysisPresentation,
  isAnalysisTabId,
  isDesktopView,
  isOffAxisMode,
  isRayDensity,
  selectedElementKeyForPanel,
  type LensState,
  type LensAction,
  type Preferences,
  type URLState,
} from "../../types/state.js";
import { isGroupMovementMode } from "../../types/groupMovement.js";
import { isImageSurfaceSection } from "../../types/imageSurfaceSection.js";
import type { RuntimeLens } from "../../types/optics.js";
import { isFixedFocus } from "../../optics/optics.js";
import comparisonReducer from "../../comparison/comparisonReducer.js";
import { VIEW_STATE_FIELDS } from "./lensViewUrlState.js";

/* ── Action type constants ── */
export const SET_LENS_A = "SET_LENS_A";
export const SET_LENS_B = "SET_LENS_B";
export const SET_OPTICAL_CONFIGURATION = "SET_OPTICAL_CONFIGURATION";
export const SET_TELECONVERTER = "SET_TELECONVERTER";
export const SET_SENSOR_STACK = "SET_SENSOR_STACK";
export const SWAP_LENSES = "SWAP_LENSES";
export const SET_DARK = "SET_DARK";
export const SET_HIGH_CONTRAST = "SET_HIGH_CONTRAST";
export const SET_MOBILE_VIEW = "SET_MOBILE_VIEW";
export const SET_DESKTOP_VIEW = "SET_DESKTOP_VIEW";
export const SET_RAY_TOGGLE = "SET_RAY_TOGGLE";
export const SET_FOCUS_T = "SET_FOCUS_T";
export const SET_ZOOM_T = "SET_ZOOM_T";
export const SET_ABERRATION_T = "SET_ABERRATION_T";
export const SET_STOPDOWN_T = "SET_STOPDOWN_T";
export const SET_SHIFT_MM = "SET_SHIFT_MM";
export const SET_TILT_DEG = "SET_TILT_DEG";
export const RESET_SLIDERS = "RESET_SLIDERS";
export const SET_PATENT_POSITIONS = "SET_PATENT_POSITIONS";
export const SET_PATENT_STATION = "SET_PATENT_STATION";
export const SET_PANEL_EXPANDED = "SET_PANEL_EXPANDED";
export const SET_ANALYSIS_TAB = "SET_ANALYSIS_TAB";
export const SET_ANALYSIS_PRESENTATION = "SET_ANALYSIS_PRESENTATION";
export const SET_GROUP_MOVEMENT = "SET_GROUP_MOVEMENT";
export const SET_IMAGE_SECTION = "SET_IMAGE_SECTION";
export const SET_SELECTED_ELEMENT = "SET_SELECTED_ELEMENT";
export const APPLY_URL_VIEW_STATE = "APPLY_URL_VIEW_STATE";
export const SET_OVERLAY = "SET_OVERLAY";
export const CLOSE_ALL_OVERLAYS = "CLOSE_ALL_OVERLAYS";

/* Re-export comparison action constants for backward compatibility */
export {
  SET_SCALE_MODE,
  SET_SHARED_FOCUS_T,
  SET_SHARED_STOPDOWN_T,
  SET_SHARED_ZOOM_T,
  SET_SHARED_SHIFT_MM,
  SET_SHARED_TILT_DEG,
  ENTER_COMPARE,
  EXIT_COMPARE,
} from "../../comparison/comparisonReducer.js";

/* ── Valid fields for generic actions (runtime guards for JS consumers) ── */
const RAY_FIELDS = new Set([
  "showOnAxis",
  "showOffAxis",
  "rayDensity",
  "rayTracksF",
  "showChromatic",
  "chromR",
  "chromG",
  "chromB",
  "chromV",
  "showPupils",
  "showCardinals",
  "showCardinalFocal",
  "showCardinalPrincipal",
  "showCardinalNodal",
  "showCardinalDimensions",
  "showCardinalEfl",
  "showCardinalBfd",
  "showCardinalFfd",
  "showCardinalHiatus",
  "showCardinalTotalTrack",
]);
const PANEL_FIELDS = new Set([
  "focusExpanded",
  "apertureExpanded",
  "headerControlsExpanded",
  "legendExpanded",
  "headerInfoExpanded",
  "abbeShowGlassType",
  "glassMapOpen",
  "chromaticOverlayOpen",
  "petzvalOverlayOpen",
  "showEffectiveFocalLength",
  "showEffectiveAperture",
  "aberrationsExpanded",
  "analysisDrawerOpen",
  "zoomPanActive",
  "groupMovementOpen",
]);
const OVERLAY_FIELDS = new Set(["showAbout", "showAboutSite", "showOpticsPrimer", "showAberrationsPrimer"]);

/**
 * Resolve the single-lens slider once its active prescription is available.
 * @param state - initialized or reduced viewer state
 * @param focusRange - active prescription's focus range, if declared
 * @returns viewer state at the sole focus coordinate for a fixed-focus lens
 */
export function normalizeFixedFocus(state: LensState, focusRange: RuntimeLens["focusRange"]): LensState {
  if (state.lens.comparing || state.sliders.focusT === 0 || !isFixedFocus({ focusRange })) return state;
  return { ...state, sliders: { ...state.sliders, focusT: 0 } };
}

/**
 * Build the initial state by merging URL > prefs > defaults.
 */
export function createInitialState(
  prefs: Partial<Preferences>,
  urlState: Partial<URLState>,
  isWide: boolean,
  catalogKeys: string[],
): LensState {
  const showOffAxisRaw = isOffAxisMode(prefs.showOffAxis) ? prefs.showOffAxis : "off";
  const showOffAxis = !ENABLE_EDGE_PROJECTION && showOffAxisRaw === "edge" ? "trueAngle" : showOffAxisRaw;
  const rayDensity = isRayDensity(prefs.rayDensity) ? prefs.rayDensity : "normal";
  const systemThemePrefs = readSystemThemePreferences();
  const lensKeyA = urlState.singleLens || urlState.lensKeyA || catalogKeys[0];

  return {
    lens: {
      lensKeyA,
      lensKeyB: urlState.lensKeyB || catalogKeys[Math.min(1, catalogKeys.length - 1)],
      lensBChosen: Boolean(urlState.lensKeyB),
      selectedConfigurationKey: urlState.configurationKey ?? lensKeyA,
      teleconverterKeyA: (urlState.comparing ? urlState.teleconverterKeyA : urlState.teleconverterKey) ?? null,
      teleconverterKeyB: (urlState.comparing ? urlState.teleconverterKeyB : null) ?? null,
      sensorStackA: (urlState.comparing ? urlState.sensorStackA : urlState.sensorStack) ?? null,
      sensorStackB: (urlState.comparing ? urlState.sensorStackB : null) ?? null,
      comparing: urlState.comparing || false,
      scaleMode: prefs.scaleMode || "independent",
    },
    display: {
      /* null = "auto" (follow system preference). Only a stored boolean overrides. */
      dark: prefs.dark !== undefined ? prefs.dark : null,
      highContrast: prefs.highContrast ?? systemThemePrefs.highContrast,
      mobileView: "diagram",
      desktopView: isDesktopView(prefs.desktopView) ? prefs.desktopView : "both",
    },
    rays: {
      showOnAxis: prefs.showOnAxis ?? true,
      showOffAxis,
      rayDensity,
      rayTracksF: prefs.rayTracksF ?? DEFAULT_RAY_TRACKS_FOCUS,
      showChromatic: prefs.showChromatic ?? DEFAULT_COLOR_TRACING,
      chromR: prefs.chromR ?? true,
      chromG: prefs.chromG ?? true,
      chromB: prefs.chromB ?? true,
      chromV: prefs.chromV ?? false,
      showPupils: prefs.showPupils ?? false,
      showCardinals: prefs.showCardinals ?? false,
      showCardinalFocal: prefs.showCardinalFocal ?? true,
      showCardinalPrincipal: prefs.showCardinalPrincipal ?? true,
      showCardinalNodal: prefs.showCardinalNodal ?? true,
      showCardinalDimensions: prefs.showCardinalDimensions ?? false,
      showCardinalEfl: prefs.showCardinalEfl ?? true,
      showCardinalBfd: prefs.showCardinalBfd ?? true,
      showCardinalFfd: prefs.showCardinalFfd ?? true,
      showCardinalHiatus: prefs.showCardinalHiatus ?? true,
      showCardinalTotalTrack: prefs.showCardinalTotalTrack ?? true,
    },
    sliders: {
      focusT: urlState.focus ?? 0,
      zoomT: 0,
      aberrationT: urlState.aberration ?? 0,
      stopdownT: urlState.aperture ?? 0,
      shiftMm: urlState.shift ?? 0,
      tiltDeg: urlState.tilt ?? 0,
    },
    sharedSliders: {
      sharedFocusT: urlState.comparing ? (urlState.focus ?? 0) : 0,
      sharedStopdownT: urlState.comparing ? (urlState.aperture ?? 0) : 0,
      sharedZoomT: 0,
      sharedShiftMm: urlState.comparing ? (urlState.shift ?? 0) : 0,
      sharedTiltDeg: urlState.comparing ? (urlState.tilt ?? 0) : 0,
    },
    panels: {
      focusExpanded: prefs.focusExpanded ?? isWide,
      apertureExpanded: prefs.apertureExpanded ?? isWide,
      headerControlsExpanded: prefs.headerControlsExpanded ?? false,
      legendExpanded: prefs.legendExpanded ?? false,
      headerInfoExpanded: prefs.headerInfoExpanded ?? true,
      abbeShowGlassType: prefs.abbeShowGlassType ?? true,
      glassMapOpen: urlState.glassMapOpen ?? false,
      chromaticOverlayOpen: urlState.chromaticOverlayOpen ?? false,
      petzvalOverlayOpen: urlState.petzvalOverlayOpen ?? false,
      imageSection: urlState.imageSection ?? "long",
      showEffectiveFocalLength: prefs.showEffectiveFocalLength ?? false,
      showEffectiveAperture: prefs.showEffectiveAperture ?? false,
      aberrationsExpanded: prefs.aberrationsExpanded ?? true,
      analysisDrawerOpen: urlState.analysisDrawerOpen ?? false,
      analysisDrawerTab:
        urlState.analysisDrawerTab ??
        (isAnalysisTabId(prefs.analysisDrawerTab) ? prefs.analysisDrawerTab : "aberrations"),
      analysisPresentation: urlState.analysisPresentation ?? "side",
      zoomPanActive: false,
      groupMovementOpen: urlState.groupMovementOpen ?? false,
      groupMovementMode: urlState.groupMovementMode ?? "focus",
      patentPositions: urlState.patentPositions ?? prefs.patentPositions ?? false,
      selectedElementId: urlState.selectedElementId ?? null,
      selectedElementIdA: urlState.selectedElementIdA ?? null,
      selectedElementIdB: urlState.selectedElementIdB ?? null,
    },
    overlays: {
      showAbout: false,
      showAboutSite: false,
      showOpticsPrimer: false,
      showAberrationsPrimer: false,
    },
  };
}

/**
 * Lens state reducer.
 *
 * Comparison-specific actions are delegated to comparisonReducer.
 */
export default function lensReducer(state: LensState, action: LensAction): LensState {
  /* Try comparison sub-reducer first */
  const comparisonResult = comparisonReducer(state, action);
  if (comparisonResult !== null) return comparisonResult;

  switch (action.type) {
    /* ── Lens selection ── */
    case SET_LENS_A: {
      const next = {
        ...state,
        lens: {
          ...state.lens,
          lensKeyA: action.key,
          selectedConfigurationKey: action.key,
          teleconverterKeyA: null,
          sensorStackA: null,
        },
      };
      /* In single mode, reset sliders and close analysis drawer when switching lenses */
      if (!state.lens.comparing) {
        next.sliders = { focusT: 0, zoomT: 0, aberrationT: 0, stopdownT: 0, shiftMm: 0, tiltDeg: 0 };
        next.panels = {
          ...state.panels,
          analysisDrawerOpen: false,
          zoomPanActive: false,
          groupMovementOpen: false,
          glassMapOpen: false,
          chromaticOverlayOpen: false,
          petzvalOverlayOpen: false,
          imageSection: "long",
          selectedElementId: null,
        };
      } else {
        next.panels = { ...state.panels, selectedElementIdA: null };
      }
      return next;
    }
    case SET_LENS_B:
      return {
        ...state,
        lens: { ...state.lens, lensKeyB: action.key, lensBChosen: true, teleconverterKeyB: null, sensorStackB: null },
        panels: { ...state.panels, selectedElementIdB: null },
      };
    case SET_OPTICAL_CONFIGURATION:
      return {
        ...state,
        lens: {
          ...state.lens,
          selectedConfigurationKey: action.key,
          teleconverterKeyA: action.teleconverterKey ?? null,
        },
        panels: { ...state.panels, selectedElementId: null },
      };
    /* Like a configuration switch, mounting a converter changes the optics but not the user's slider intent:
       sliders are kept, and only the element selection (whose ids may no longer exist) is cleared. */
    case SET_TELECONVERTER:
      return action.panel === "b"
        ? {
            ...state,
            lens: { ...state.lens, teleconverterKeyB: action.key },
            panels: { ...state.panels, selectedElementIdB: null },
          }
        : {
            ...state,
            lens: { ...state.lens, teleconverterKeyA: action.key },
            panels: { ...state.panels, selectedElementId: null, selectedElementIdA: null },
          };
    /* A camera stack stands behind the lens and changes no element, so sliders and the selection stay. */
    case SET_SENSOR_STACK: {
      const field = action.panel === "b" ? "sensorStackB" : "sensorStackA";
      if (state.lens[field] === action.token) return state;
      return { ...state, lens: { ...state.lens, [field]: action.token } };
    }
    case SWAP_LENSES:
      return {
        ...state,
        lens: {
          ...state.lens,
          lensKeyA: state.lens.lensKeyB,
          lensKeyB: state.lens.lensKeyA,
          /* Pane B now holds the lens the reader had in pane A. */
          lensBChosen: true,
          selectedConfigurationKey: state.lens.lensKeyB,
          teleconverterKeyA: state.lens.teleconverterKeyB,
          teleconverterKeyB: state.lens.teleconverterKeyA,
          sensorStackA: state.lens.sensorStackB,
          sensorStackB: state.lens.sensorStackA,
        },
      };

    /* ── Display ── */
    case SET_DARK:
      return { ...state, display: { ...state.display, dark: action.dark } };
    case SET_HIGH_CONTRAST:
      return { ...state, display: { ...state.display, highContrast: action.highContrast } };
    case SET_MOBILE_VIEW:
      return { ...state, display: { ...state.display, mobileView: action.mobileView } };
    case SET_DESKTOP_VIEW:
      return { ...state, display: { ...state.display, desktopView: action.desktopView } };

    /* ── Ray toggles (generic) ── */
    case SET_RAY_TOGGLE:
      if (!RAY_FIELDS.has(action.field)) return state;
      if (action.field === "showOffAxis" && !isOffAxisMode(action.value)) return state;
      if (action.field === "rayDensity" && !isRayDensity(action.value)) return state;
      return { ...state, rays: { ...state.rays, [action.field]: action.value } };

    /* ── Single-lens sliders ── */
    case SET_FOCUS_T:
      if (state.sliders.focusT === action.value) return state;
      return { ...state, sliders: { ...state.sliders, focusT: action.value } };
    case SET_ZOOM_T: {
      const focusT = action.focusT ?? state.sliders.focusT;
      if (state.sliders.zoomT === action.value && state.sliders.focusT === focusT) return state;
      return {
        ...state,
        sliders: { ...state.sliders, zoomT: action.value, focusT },
      };
    }
    case SET_ABERRATION_T:
      if (state.sliders.aberrationT === action.value) return state;
      return { ...state, sliders: { ...state.sliders, aberrationT: action.value } };
    case SET_STOPDOWN_T:
      if (state.sliders.stopdownT === action.value) return state;
      return { ...state, sliders: { ...state.sliders, stopdownT: action.value } };
    case SET_SHIFT_MM:
      if (state.sliders.shiftMm === action.value) return state;
      return { ...state, sliders: { ...state.sliders, shiftMm: action.value } };
    case SET_TILT_DEG:
      if (state.sliders.tiltDeg === action.value) return state;
      return { ...state, sliders: { ...state.sliders, tiltDeg: action.value } };
    case RESET_SLIDERS:
      if (Object.values(state.sliders).every((value) => value === 0)) return state;
      return { ...state, sliders: { focusT: 0, zoomT: 0, aberrationT: 0, stopdownT: 0, shiftMm: 0, tiltDeg: 0 } };

    /* ── Patent-positions mode ──
     * The flag alone never moves the sliders: the viewer resolves them to the nearest published station at render
     * time. A station step writes only `sliders`, so the `panels` reference panel consumers depend on stays stable. */
    case SET_PATENT_POSITIONS:
      if (state.panels.patentPositions === action.enabled) return state;
      return { ...state, panels: { ...state.panels, patentPositions: action.enabled } };
    case SET_PATENT_STATION:
      if (
        state.sliders.zoomT === action.zoomT &&
        state.sliders.focusT === action.focusT &&
        state.sliders.aberrationT === 0 &&
        state.sliders.stopdownT === 0
      ) {
        return state;
      }
      return {
        ...state,
        sliders: { ...state.sliders, zoomT: action.zoomT, focusT: action.focusT, aberrationT: 0, stopdownT: 0 },
      };

    /* ── Panel expand/collapse (generic) ── */
    case SET_PANEL_EXPANDED:
      if (!PANEL_FIELDS.has(action.panel)) return state;
      return { ...state, panels: { ...state.panels, [action.panel]: action.expanded } };

    /* ── Analysis drawer tab selection ── */
    case SET_ANALYSIS_TAB:
      if (!isAnalysisTabId(action.tab)) return state;
      return { ...state, panels: { ...state.panels, analysisDrawerTab: action.tab } };

    case SET_ANALYSIS_PRESENTATION:
      if (!isAnalysisPresentation(action.presentation)) return state;
      return { ...state, panels: { ...state.panels, analysisPresentation: action.presentation } };

    case SET_IMAGE_SECTION:
      if (!isImageSurfaceSection(action.section)) return state;
      return { ...state, panels: { ...state.panels, imageSection: action.section } };

    case SET_GROUP_MOVEMENT:
      if (action.mode !== undefined && !isGroupMovementMode(action.mode)) return state;
      return {
        ...state,
        panels: {
          ...state.panels,
          groupMovementOpen: action.open,
          groupMovementMode: action.mode ?? state.panels.groupMovementMode,
        },
      };

    case SET_SELECTED_ELEMENT: {
      const key = selectedElementKeyForPanel(action.panelId);
      return { ...state, panels: { ...state.panels, [key]: action.elementId } };
    }

    case APPLY_URL_VIEW_STATE: {
      const urlState = action.state;
      let lens =
        urlState.configurationKey !== undefined
          ? { ...state.lens, selectedConfigurationKey: urlState.configurationKey }
          : state.lens;
      /* `in`, not `!== undefined`: a URL without `tc` hydrates null and must unmount the converter. The
         single-lens key and the per-pane comparison keys never arrive together (the URL boundary strips
         whichever does not apply to the current mode). */
      if ("teleconverterKey" in urlState) lens = { ...lens, teleconverterKeyA: urlState.teleconverterKey ?? null };
      if ("teleconverterKeyA" in urlState) lens = { ...lens, teleconverterKeyA: urlState.teleconverterKeyA ?? null };
      if ("teleconverterKeyB" in urlState) lens = { ...lens, teleconverterKeyB: urlState.teleconverterKeyB ?? null };
      if ("sensorStack" in urlState) lens = { ...lens, sensorStackA: urlState.sensorStack ?? null };
      if ("sensorStackA" in urlState) lens = { ...lens, sensorStackA: urlState.sensorStackA ?? null };
      if ("sensorStackB" in urlState) lens = { ...lens, sensorStackB: urlState.sensorStackB ?? null };
      const panels = { ...state.panels };
      for (const { key, default: fallback } of VIEW_STATE_FIELDS) {
        if (key in urlState) {
          (panels as Record<string, unknown>)[key] = urlState[key] ?? fallback;
        }
      }
      if (urlState.analysisDrawerTab) panels.analysisDrawerTab = urlState.analysisDrawerTab;
      if (urlState.groupMovementMode && isGroupMovementMode(urlState.groupMovementMode)) {
        panels.groupMovementMode = urlState.groupMovementMode;
      }
      if (isImageSurfaceSection(urlState.imageSection)) panels.imageSection = urlState.imageSection;
      if (isAnalysisPresentation(urlState.analysisPresentation)) {
        panels.analysisPresentation = urlState.analysisPresentation;
      }
      /* Preference-backed: only an explicit `pp` value changes it, so history entries without one leave it alone. */
      if (!state.lens.comparing && typeof urlState.patentPositions === "boolean") {
        panels.patentPositions = urlState.patentPositions;
      }

      const sliders = { ...state.sliders };
      const sharedSliders = { ...state.sharedSliders };
      if ("focus" in urlState) {
        if (state.lens.comparing) sharedSliders.sharedFocusT = urlState.focus ?? 0;
        else sliders.focusT = urlState.focus ?? 0;
      }
      if ("aperture" in urlState) {
        if (state.lens.comparing) sharedSliders.sharedStopdownT = urlState.aperture ?? 0;
        else sliders.stopdownT = urlState.aperture ?? 0;
      }
      if ("aberration" in urlState && !state.lens.comparing) {
        sliders.aberrationT = urlState.aberration ?? 0;
      }
      if ("shift" in urlState) {
        if (state.lens.comparing) sharedSliders.sharedShiftMm = urlState.shift ?? 0;
        else sliders.shiftMm = urlState.shift ?? 0;
      }
      if ("tilt" in urlState) {
        if (state.lens.comparing) sharedSliders.sharedTiltDeg = urlState.tilt ?? 0;
        else sliders.tiltDeg = urlState.tilt ?? 0;
      }

      return { ...state, lens, panels, sliders, sharedSliders };
    }

    /* ── Overlays ── */
    case SET_OVERLAY:
      if (!OVERLAY_FIELDS.has(action.overlay)) return state;
      return { ...state, overlays: { ...state.overlays, [action.overlay]: action.visible } };
    case CLOSE_ALL_OVERLAYS:
      return {
        ...state,
        overlays: { showAbout: false, showAboutSite: false, showOpticsPrimer: false, showAberrationsPrimer: false },
      };

    default:
      return state;
  }
}
