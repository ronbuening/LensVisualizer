/**
 * Type definitions for state management: reducer state, actions, preferences.
 */

import type { SharedSlidersSlice, ComparisonAction } from "../comparison/comparisonTypes.js";
import type { GroupMovementMode } from "./groupMovement.js";
import type { ImageSurfaceSection } from "./optics.js";

/* Re-export comparison types for backward compatibility */
export type { SharedSlidersSlice, ComparisonAction } from "../comparison/comparisonTypes.js";

/* ── State slices ── */

export const OFF_AXIS_MODES = ["off", "trueAngle", "edge"] as const;
export const RAY_DENSITIES = ["normal", "dense", "diagnostic"] as const;
export const MOBILE_VIEWS = ["diagram", "description"] as const;
export const DESKTOP_VIEWS = ["diagram", "both", "analysis"] as const;
export const ANALYSIS_TAB_IDS = [
  "summary",
  "aberrations",
  "chromatic",
  "coma",
  "mtf",
  "bokeh",
  "distortion",
  "breathing",
  "vignetting",
  "pupils",
  "fieldMap",
] as const;

export type OffAxisMode = (typeof OFF_AXIS_MODES)[number];
export type RayDensity = (typeof RAY_DENSITIES)[number];
export type MobileView = (typeof MOBILE_VIEWS)[number];
export type DesktopView = (typeof DESKTOP_VIEWS)[number];
export type AnalysisTabId = (typeof ANALYSIS_TAB_IDS)[number];

/** How the comparison analysis workspace shows two lenses: in two columns, or drawn on one chart. */
export const ANALYSIS_PRESENTATIONS = ["side", "overlay"] as const;
export type AnalysisPresentation = (typeof ANALYSIS_PRESENTATIONS)[number];

export function isOffAxisMode(value: unknown): value is OffAxisMode {
  return typeof value === "string" && (OFF_AXIS_MODES as readonly string[]).includes(value);
}

export function isRayDensity(value: unknown): value is RayDensity {
  return typeof value === "string" && (RAY_DENSITIES as readonly string[]).includes(value);
}

export function isMobileView(value: unknown): value is MobileView {
  return typeof value === "string" && (MOBILE_VIEWS as readonly string[]).includes(value);
}

export function isDesktopView(value: unknown): value is DesktopView {
  return typeof value === "string" && (DESKTOP_VIEWS as readonly string[]).includes(value);
}

export function isAnalysisTabId(value: unknown): value is AnalysisTabId {
  return typeof value === "string" && (ANALYSIS_TAB_IDS as readonly string[]).includes(value);
}

export function isAnalysisPresentation(value: unknown): value is AnalysisPresentation {
  return typeof value === "string" && (ANALYSIS_PRESENTATIONS as readonly string[]).includes(value);
}

export interface LensSlice {
  lensKeyA: string;
  lensKeyB: string;
  /**
   * Whether pane B's lens came from the reader or the URL. Until it has, `lensKeyB` is only a placeholder, and entering
   * comparison replaces it with a lens suggested for pane A.
   */
  lensBChosen: boolean;
  selectedConfigurationKey: string;
  /** Teleconverter mounted on the single-lens view and comparison pane A; null = bare lens. */
  teleconverterKeyA: string | null;
  /** Teleconverter mounted on comparison pane B; null = bare lens. */
  teleconverterKeyB: string | null;
  /** Sensor-stack selection of the single-lens view and comparison pane A; null = source prescription. */
  sensorStackA: string | null;
  /** Sensor-stack selection of comparison pane B; null = source prescription. */
  sensorStackB: string | null;
  comparing: boolean;
  scaleMode: "independent" | "normalized";
}

export interface DisplaySlice {
  dark: boolean | null; // null = auto (follow system preference)
  highContrast: boolean;
  mobileView: MobileView;
  desktopView: DesktopView;
}

export type RayField =
  | "showOnAxis"
  | "showOffAxis"
  | "rayDensity"
  | "rayTracksF"
  | "showChromatic"
  | "chromR"
  | "chromG"
  | "chromB"
  | "chromV"
  | "showPupils"
  | "showCardinals"
  | "showCardinalFocal"
  | "showCardinalPrincipal"
  | "showCardinalNodal"
  | "showCardinalDimensions"
  | "showCardinalEfl"
  | "showCardinalBfd"
  | "showCardinalFfd"
  | "showCardinalHiatus"
  | "showCardinalTotalTrack";
export type BooleanRayField = Exclude<RayField, "showOffAxis" | "rayDensity">;

export interface RaysSlice {
  showOnAxis: boolean;
  showOffAxis: OffAxisMode;
  rayDensity: RayDensity;
  rayTracksF: boolean;
  showChromatic: boolean;
  chromR: boolean;
  chromG: boolean;
  chromB: boolean;
  chromV: boolean;
  showPupils: boolean;
  showCardinals: boolean;
  showCardinalFocal: boolean;
  showCardinalPrincipal: boolean;
  showCardinalNodal: boolean;
  showCardinalDimensions: boolean;
  showCardinalEfl: boolean;
  showCardinalBfd: boolean;
  showCardinalFfd: boolean;
  showCardinalHiatus: boolean;
  showCardinalTotalTrack: boolean;
}

export interface SlidersSlice {
  focusT: number;
  zoomT: number;
  aberrationT: number;
  stopdownT: number;
  shiftMm: number;
  tiltDeg: number;
}

export type PanelField =
  | "focusExpanded"
  | "apertureExpanded"
  | "headerControlsExpanded"
  | "legendExpanded"
  | "headerInfoExpanded"
  | "abbeShowGlassType"
  | "glassMapOpen"
  | "chromaticOverlayOpen"
  | "petzvalOverlayOpen"
  | "showEffectiveFocalLength"
  | "showEffectiveAperture"
  | "aberrationsExpanded"
  | "analysisDrawerOpen"
  | "zoomPanActive"
  | "groupMovementOpen";

export interface PanelsSlice {
  focusExpanded: boolean;
  apertureExpanded: boolean;
  headerControlsExpanded: boolean;
  legendExpanded: boolean;
  headerInfoExpanded: boolean;
  abbeShowGlassType: boolean;
  glassMapOpen: boolean;
  chromaticOverlayOpen: boolean;
  petzvalOverlayOpen: boolean;
  /** Single-lens view: the frame direction a cylindrical image surface is drawn and analysed along. */
  imageSection: ImageSurfaceSection;
  showEffectiveFocalLength: boolean;
  showEffectiveAperture: boolean;
  aberrationsExpanded: boolean;
  analysisDrawerOpen: boolean;
  analysisDrawerTab: AnalysisTabId;
  /** Comparison analysis workspace only; tabs without an overlay stay side by side. */
  analysisPresentation: AnalysisPresentation;
  zoomPanActive: boolean;
  groupMovementOpen: boolean;
  groupMovementMode: GroupMovementMode;
  /** Single-lens zoom/focus step through source-published stations instead of continuous sliders. */
  patentPositions: boolean;
  selectedElementId: number | null;
  selectedElementIdA: number | null;
  selectedElementIdB: number | null;
}

export type OverlayField = "showAbout" | "showAboutSite" | "showOpticsPrimer" | "showAberrationsPrimer";

export interface OverlaysSlice {
  showAbout: boolean;
  showAboutSite: boolean;
  showOpticsPrimer: boolean;
  showAberrationsPrimer: boolean;
}

export interface LensState {
  lens: LensSlice;
  display: DisplaySlice;
  rays: RaysSlice;
  sliders: SlidersSlice;
  sharedSliders: SharedSlidersSlice;
  panels: PanelsSlice;
  overlays: OverlaysSlice;
}

/* ── Discriminated union actions ── */

export type LensAction =
  | { type: "SET_LENS_A"; key: string }
  | { type: "SET_LENS_B"; key: string }
  /* The reducer has no catalog, so the dispatcher passes the converter that still fits the new prescription. */
  | { type: "SET_OPTICAL_CONFIGURATION"; key: string; teleconverterKey?: string | null }
  | { type: "SET_TELECONVERTER"; panel: "a" | "b"; key: string | null }
  | { type: "SET_SENSOR_STACK"; panel: "a" | "b"; token: string | null }
  | { type: "SET_DARK"; dark: boolean | null }
  | { type: "SET_HIGH_CONTRAST"; highContrast: boolean }
  | { type: "SET_MOBILE_VIEW"; mobileView: MobileView }
  | { type: "SET_DESKTOP_VIEW"; desktopView: DesktopView }
  | { type: "SET_RAY_TOGGLE"; field: "showOffAxis"; value: OffAxisMode }
  | { type: "SET_RAY_TOGGLE"; field: "rayDensity"; value: RayDensity }
  | { type: "SET_RAY_TOGGLE"; field: BooleanRayField; value: boolean }
  | { type: "SET_FOCUS_T"; value: number }
  | { type: "SET_ZOOM_T"; value: number; focusT?: number }
  | { type: "SET_ABERRATION_T"; value: number }
  | { type: "SET_STOPDOWN_T"; value: number }
  | { type: "SET_SHIFT_MM"; value: number }
  | { type: "SET_TILT_DEG"; value: number }
  | { type: "RESET_SLIDERS" }
  | { type: "SET_PATENT_POSITIONS"; enabled: boolean }
  /* Lands on a published station: zoom and focus are written together, aberration control and aperture reset. */
  | { type: "SET_PATENT_STATION"; zoomT: number; focusT: number }
  | { type: "SET_PANEL_EXPANDED"; panel: PanelField; expanded: boolean }
  | { type: "SET_ANALYSIS_TAB"; tab: AnalysisTabId }
  | { type: "SET_ANALYSIS_PRESENTATION"; presentation: AnalysisPresentation }
  | { type: "SET_GROUP_MOVEMENT"; open: boolean; mode?: GroupMovementMode }
  | { type: "SET_IMAGE_SECTION"; section: ImageSurfaceSection }
  | { type: "SET_SELECTED_ELEMENT"; panelId: "main" | "a" | "b"; elementId: number | null }
  | { type: "APPLY_URL_VIEW_STATE"; state: Partial<URLState> }
  | { type: "SET_OVERLAY"; overlay: OverlayField; visible: boolean }
  | { type: "CLOSE_ALL_OVERLAYS" }
  | { type: "SWAP_LENSES" }
  | ComparisonAction;

/* ── Preferences (from localStorage) ── */

export interface Preferences {
  scaleMode: "independent" | "normalized";
  dark: boolean | null; // null = auto
  highContrast: boolean;
  desktopView: DesktopView;
  showOnAxis: boolean;
  showOffAxis: OffAxisMode;
  rayDensity: RayDensity;
  rayTracksF: boolean;
  showChromatic: boolean;
  chromR: boolean;
  chromG: boolean;
  chromB: boolean;
  chromV: boolean;
  showPupils: boolean;
  showCardinals: boolean;
  showCardinalFocal: boolean;
  showCardinalPrincipal: boolean;
  showCardinalNodal: boolean;
  showCardinalDimensions: boolean;
  showCardinalEfl: boolean;
  showCardinalBfd: boolean;
  showCardinalFfd: boolean;
  showCardinalHiatus: boolean;
  showCardinalTotalTrack: boolean;
  focusExpanded: boolean;
  apertureExpanded: boolean;
  headerControlsExpanded: boolean;
  legendExpanded: boolean;
  headerInfoExpanded: boolean;
  abbeShowGlassType: boolean;
  showEffectiveFocalLength: boolean;
  showEffectiveAperture: boolean;
  aberrationsExpanded: boolean;
  analysisDrawerTab: AnalysisTabId;
  patentPositions: boolean;
}

/* ── URL state (from query params) ── */

export interface URLState {
  singleLens?: string;
  lensKeyA?: string;
  lensKeyB?: string;
  comparing?: boolean;
  configurationKey?: string;
  /** Single-lens `tc` query value; null clears a mounted converter on popstate. */
  teleconverterKey?: string | null;
  /** Comparison `a_tc` / `b_tc` query values, one per pane. */
  teleconverterKeyA?: string | null;
  teleconverterKeyB?: string | null;
  /** Single-lens `ss` and comparison `a_ss` / `b_ss` query values; null is the source prescription. */
  sensorStack?: string | null;
  sensorStackA?: string | null;
  sensorStackB?: string | null;
  focus?: number;
  aberration?: number;
  aperture?: number;
  shift?: number;
  tilt?: number;
  zoomA?: number;
  zoomB?: number;
  zoom?: number;
  selectedElementId?: number | null;
  selectedElementIdA?: number | null;
  selectedElementIdB?: number | null;
  glassMapOpen?: boolean;
  chromaticOverlayOpen?: boolean;
  petzvalOverlayOpen?: boolean;
  imageSection?: ImageSurfaceSection;
  analysisDrawerOpen?: boolean;
  analysisDrawerTab?: AnalysisTabId;
  analysisPresentation?: AnalysisPresentation;
  groupMovementOpen?: boolean;
  groupMovementMode?: GroupMovementMode;
  /** Single-lens `pp` query value; absent leaves the stored preference in charge. */
  patentPositions?: boolean;
}

export type SelectedElementPanelId = "main" | "a" | "b";
export type SelectedElementPanelKey = "selectedElementId" | "selectedElementIdA" | "selectedElementIdB";

/** Maps a panel identifier (loose string or "main"/"a"/"b") to its `panels`-slice key. */
export function selectedElementKeyForPanel(panelId: string): SelectedElementPanelKey {
  if (panelId === "a") return "selectedElementIdA";
  if (panelId === "b") return "selectedElementIdB";
  return "selectedElementId";
}

/** Normalises a loose panel identifier to the strict `SelectedElementPanelId` union. */
export function normalizePanelId(panelId: string): SelectedElementPanelId {
  return panelId === "a" || panelId === "b" ? panelId : "main";
}
