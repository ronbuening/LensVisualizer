import type { InteractionSignal } from "../../hooks/useInteractionSignal.js";
import type { PointerEvent, ReactNode, Ref, TouchEvent, WheelEvent } from "react";
import type { CardinalElements } from "../../../optics/analysis.js";
import type { LensMovementTransform } from "../../../optics/perspective.js";
import type { ParaxialWorkingFNumberResult } from "../../../optics/optics.js";
import type { GroupMovementMode } from "../../../types/groupMovement.js";
import type {
  ChromaticRayFanSpread,
  ChromaticRayFanSpreadByAxis,
  ElementData,
  ElementShape,
  RuntimeLens,
} from "../../../types/optics.js";
import type { AnalysisTabId, OffAxisMode, PanelsSlice } from "../../../types/state.js";
import type { Theme } from "../../../types/theme.js";
import type { ImageSectionControl } from "../../diagram/ImageSectionBadge.js";
import type { ChromaticRaySegment } from "../../hooks/useChromaticRays.js";
import type { RaySegment } from "../../hooks/useOnAxisRays.js";

/**
 * Where the analysis drawer is launched from:
 * - "pill": mobile launcher pill + ZOOM button on the diagram; drawer has its own tab strip.
 * - "dock": desktop two-row AnalysisDock under the diagram (single-lens view).
 * - "shared": desktop comparison view; one SharedAnalysisDock under both panes opens the shared analysis workspace.
 * - "sheet": mobile comparison view; the pane keeps its ZOOM button, and one launcher opens the shared bottom sheet.
 */
export type AnalysisControlsMode = "pill" | "dock" | "shared" | "sheet";

/**
 * Whether the desktop comparison analysis workspace replaces the diagrams. Zoom mode and the overlays a pane draws
 * over its own diagram need the diagrams on screen, so they take precedence while they are open.
 * @param panels - the shared panel flags
 * @returns true when the workspace should be shown in place of both diagrams
 */
export function analysisWorkspaceOpen(
  panels: Pick<
    PanelsSlice,
    | "analysisDrawerOpen"
    | "zoomPanActive"
    | "groupMovementOpen"
    | "glassMapOpen"
    | "chromaticOverlayOpen"
    | "petzvalOverlayOpen"
  >,
): boolean {
  return (
    panels.analysisDrawerOpen &&
    !panels.zoomPanActive &&
    !panels.groupMovementOpen &&
    !panels.glassMapOpen &&
    !panels.chromaticOverlayOpen &&
    !panels.petzvalOverlayOpen
  );
}

export interface VarReadout {
  label: string;
  val: string;
}

export interface PanelComputedModel {
  L: RuntimeLens;
  focusT: number;
  zoomT: number;
  aberrationT: number;
  stopdownT: number;
  shiftMm: number;
  tiltDeg: number;
  sx: (z: number) => number;
  sy: (y: number) => number;
  CX: number;
  IX: number;
  effectiveSC: number;
  movementTransform: LensMovementTransform;
  lensAxis: [[number, number], [number, number]] | null;
  zPos: number[];
  IMG_MM: number;
  shapes: ElementShape[];
  filterId: string;
  stopZ: number;
  currentFOPEN: number;
  fNumber: number;
  currentPhysStopSD: number;
  baseEPSD: number;
  varReadouts: VarReadout[];
  aberrationReadouts: VarReadout[];
  dynamicEFL: number;
  paraxialWorkingFNum: ParaxialWorkingFNumberResult;
  info: ElementData | null;
  act: number | null;
  sel: number | null;
  cardinalElements: CardinalElements | null;
  foldedHitOrderLabels: string[];
}

export interface PanelRayDataModel {
  chromaticSpreadStale: boolean;
  chromaticRayFanSpread: ChromaticRayFanSpread | null;
  chromaticRayFanSpreads: ChromaticRayFanSpreadByAxis;
  rays: RaySegment[];
  offAxisRays: RaySegment[];
  chromaticRays: ChromaticRaySegment[];
}

export interface PanelDisplayFlagsModel {
  theme: Theme;
  dark: boolean;
  isWide: boolean;
  compact: boolean;
  analysisControls: AnalysisControlsMode;
  showControls: boolean;
  showSliders: boolean;
  headerHeight: number;
  maxSvgHeight: string;
  useSideLayout: boolean;
  fillAvailableHeight: boolean;
  minDiagramHeight?: number;
  zoomPanActive: boolean;
  showOnAxis: boolean;
  showOffAxis: OffAxisMode;
  showChromatic: boolean;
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
  chromR: boolean;
  chromG: boolean;
  chromB: boolean;
  chromV: boolean;
  rayTracksF: boolean;
  flashVisible: boolean;
  flashKey: number;
  flashFading: boolean;
  analysisDrawerOpen: boolean;
  analysisDrawerTab: AnalysisTabId;
  groupMovementOpen: boolean;
  groupMovementMode: GroupMovementMode;
  focusExpanded: boolean;
  apertureExpanded: boolean;
  legendExpanded: boolean;
  showEffectiveFocalLength: boolean;
  showEffectiveAperture: boolean;
  abbeShowGlassType: boolean;
  /** Patent-positions mode is in effect for this panel (never in comparison panes). */
  patentPositions: boolean;
}

export interface PanelOverlaysModel {
  showChromaticOverlay: boolean;
  showPetzvalOverlay: boolean;
  /** The frame direction a cylindrical image surface is viewed along, and its setter; absent in comparison panes. */
  imageSection?: ImageSectionControl;
  showAbbeDiagram: boolean;
  closeChromaticOverlay: () => void;
  closePetzvalOverlay: () => void;
  openChromaticOverlay: () => void;
  openPetzvalOverlay: () => void;
  openAbbeDiagram: () => void;
  closeAbbeDiagram: () => void;
  asphCompareElementId: number | null;
  openAsphCompare: (eid: number) => void;
  closeAsphCompare: () => void;
}

export interface PanelAdaptersModel {
  onAnalysisDrawerToggle: (open: boolean) => void;
  onAnalysisTabChange: (tab: AnalysisTabId) => void;
  onGroupMovementOpen: (mode: GroupMovementMode) => void;
  onGroupMovementClose: () => void;
  onGroupMovementModeChange: (mode: GroupMovementMode) => void;
  onAberrationsExpandedChange: (expanded: boolean) => void;
  onEffectiveFocalLengthChange: (expanded: boolean) => void;
  onEffectiveApertureChange: (expanded: boolean) => void;
  onZoomChange: (value: number, focusT?: number) => void;
  onAberrationChange: (value: number) => void;
  onFocusChange: (value: number) => void;
  onStopdownChange: (value: number) => void;
  onShiftChange: (value: number) => void;
  onTiltChange: (value: number) => void;
  onFocusExpandedChange: (expanded: boolean) => void;
  onApertureExpandedChange: (expanded: boolean) => void;
  onLegendExpandedChange: (expanded: boolean) => void;
  onSliderPointerUp: () => void;
  onPatentStationChange: (zoomT: number, focusT: number) => void;
  onAbbeShowGlassTypeChange: (value: boolean) => void;
  onGlassMapOpenChange: (value: boolean) => void;
}

export interface PanelZoomHookModel {
  state: { zoom: number };
  viewBox: string;
  isPanning: boolean;
  reset: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
  panBy: (dx: number, dy: number) => void;
  handleWheel: (e: WheelEvent<SVGSVGElement>) => void;
  handlePointerDown: (e: PointerEvent<SVGSVGElement>) => void;
  handlePointerMove: (e: PointerEvent<SVGSVGElement>) => void;
  handlePointerUp: (e: PointerEvent<SVGSVGElement>) => void;
  handleTouchStart: (e: TouchEvent<SVGSVGElement>) => void;
  handleTouchMove: (e: TouchEvent<SVGSVGElement>) => void;
  handleTouchEnd: (e: TouchEvent<SVGSVGElement>) => void;
}

export interface PanelInteractionsModel extends Omit<InteractionSignal, "interacting"> {
  onHover: (eid: number | null) => void;
  onSelect: (eid: number | null) => void;
  zoomHook: PanelZoomHookModel;
  onZoomPanToggle: (active: boolean) => void;
}

export interface LensDiagramLoadedStateProps {
  panelContainerRef: Ref<HTMLDivElement>;
  computed: PanelComputedModel;
  rayData: PanelRayDataModel;
  displayFlags: PanelDisplayFlagsModel;
  overlays: PanelOverlaysModel;
  adapters: PanelAdaptersModel;
  interactions: PanelInteractionsModel;
  analysisContent: ReactNode;
  groupMovementContent: ReactNode;
  header: ReactNode;
}
