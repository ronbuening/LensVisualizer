import { memo, useCallback, useEffect, useId, useMemo } from "react";
import type { ComponentProps, ReactNode } from "react";
import DiagramSVG from "../../diagram/DiagramSVG.js";
import ChromaticOverlayContent from "../../diagram/ChromaticOverlayContent.js";
import PetzvalOverlayContent from "../../diagram/PetzvalOverlayContent.js";
import AnalysisDrawer from "../AnalysisDrawer.js";
import AnalysisDock from "./AnalysisDock.js";
import PanelOverlay from "../PanelOverlay.js";
import { analysisTabsForLens } from "./analysisTabs.js";
import { summarizeDispersionQuality } from "../../../optics/chromatic.js";
import { lensChromaticReference } from "../../../optics/chromatic.js";
import { isMovementAxisEnabled } from "../../../optics/perspective.js";
import { elementHasAsphericSurface } from "../../display/asphericElementUtils.js";
import type { AnalysisTabId } from "../../../types/state.js";
import type { ChromaticRayFanSpreadByAxis } from "../../../types/optics.js";
import type { AnalysisControlsMode } from "./panelModel.js";
import { textRun } from "../../../utils/text.js";
import { msg } from "../../../i18n/viewerMsg.js";

interface DiagramViewportProps extends Omit<
  ComponentProps<typeof DiagramSVG>,
  "onLocaInsetClick" | "onPetzvalBadgeClick"
> {
  minDiagramHeight?: number;
  chromaticRayFanSpreads?: ChromaticRayFanSpreadByAxis;
  showChromaticOverlay: boolean;
  showPetzvalOverlay: boolean;
  onCloseChromaticOverlay: () => void;
  onClosePetzvalOverlay: () => void;
  onOpenChromaticOverlay: () => void;
  onOpenPetzvalOverlay: () => void;
  analysisDrawerOpen: boolean;
  onAnalysisDrawerToggle: (open: boolean) => void;
  analysisDrawerTab: AnalysisTabId;
  onAnalysisTabChange: (tab: AnalysisTabId) => void;
  isWide: boolean;
  /** Launcher for the analysis drawer; see AnalysisControlsMode. */
  analysisControls: AnalysisControlsMode;
  analysisContent: ReactNode;
  /** Whether zoom/pan mode is active */
  zoomPanActive: boolean;
  /** Toggle zoom/pan mode on/off */
  onZoomPanToggle: (active: boolean) => void;
  /** Current zoom level (1 = default) */
  zoomLevel: number;
  /** Reset zoom to default */
  onZoomReset: () => void;
  /** Zoom in one step (keyboard +) */
  onZoomIn: () => void;
  /** Zoom out one step (keyboard -) */
  onZoomOut: () => void;
  /** Pan by delta in SVG units (keyboard arrows) */
  onPanBy: (dx: number, dy: number) => void;
  /** Whether the group movement overlay is visible */
  showGroupMovement: boolean;
  /** Close group movement overlay */
  onGroupMovementClose: () => void;
  /** Pre-rendered group movement overlay content */
  groupMovementContent: ReactNode;
  onOpenAsphericCompare?: (eid: number) => void;
}

interface ViewportControlsProps extends Pick<
  DiagramViewportProps,
  | "t"
  | "zoomPanActive"
  | "analysisDrawerOpen"
  | "onOpenAsphericCompare"
  | "onAnalysisDrawerToggle"
  | "onAnalysisTabChange"
  | "onZoomPanToggle"
  | "zoomLevel"
  | "onZoomReset"
> {
  showPillControls: boolean;
  showZoomButton: boolean;
  selectedAsphericElementId: number | null;
}

export default function DiagramViewport({
  L,
  t,
  dark,
  sx,
  sy,
  CX,
  IX,
  effectiveSC,
  movementTransform,
  lensAxis,
  zPos,
  IMG_MM,
  shapes,
  filterId,
  stopZ,
  currentPhysStopSD,
  rays,
  offAxisRays,
  chromaticRays,
  chromaticRayFanSpread,
  chromaticSpreadStale,
  chromaticRayFanSpreads,
  showOnAxis,
  showOffAxis,
  showChromatic,
  showPupils,
  showCardinals,
  showCardinalFocal,
  showCardinalPrincipal,
  showCardinalNodal,
  showCardinalDimensions,
  showCardinalEfl,
  showCardinalBfd,
  showCardinalFfd,
  showCardinalHiatus,
  showCardinalTotalTrack,
  cardinalElements,
  foldedHitOrderLabels,
  focusT,
  aberrationT,
  act,
  onHover,
  onSelect,
  sel,
  maxSvgHeight,
  useSideLayout,
  fillAvailableHeight,
  minDiagramHeight,
  headerHeight,
  compact,
  flashVisible,
  flashKey,
  flashFading,
  showChromaticOverlay,
  showPetzvalOverlay,
  onCloseChromaticOverlay,
  onClosePetzvalOverlay,
  onOpenChromaticOverlay,
  onOpenPetzvalOverlay,
  imageSection,
  analysisDrawerOpen,
  onAnalysisDrawerToggle,
  analysisDrawerTab,
  onAnalysisTabChange,
  isWide,
  analysisControls,
  analysisContent,
  zoomPanActive,
  onZoomPanToggle,
  zoomLevel,
  onZoomReset,
  onZoomIn,
  onZoomOut,
  onPanBy,
  viewBoxOverride,
  isPanning,
  onSvgWheel,
  onSvgPointerDown,
  onSvgPointerMove,
  onSvgPointerUp,
  onSvgTouchStart,
  onSvgTouchMove,
  onSvgTouchEnd,
  zoomT,
  showGroupMovement,
  onGroupMovementClose,
  groupMovementContent,
  onOpenAsphericCompare,
}: DiagramViewportProps) {
  /* Aggregate per-surface dispersion quality across the lens (worst-link tier).
     Cheap to recompute on every render — walks indexByIdx once. */
  const dispersionQuality = useMemo(() => summarizeDispersionQuality(L), [L]);
  const onAxisChromSpread = chromaticRayFanSpreads ? chromaticRayFanSpreads.onAxis : chromaticRayFanSpread;
  const drawerId = useId();
  const closeDrawer = useCallback(() => onAnalysisDrawerToggle(false), [onAnalysisDrawerToggle]);
  const showPillControls = analysisControls === "pill";
  /* Comparison analysis is shared between the panes, so a pane mounts no launcher or drawer of its own. */
  const sharedAnalysis = analysisControls === "shared" || analysisControls === "sheet";
  const selectedAsphericElementId = useMemo(() => {
    if (isWide || sel == null || !onOpenAsphericCompare) return null;
    return elementHasAsphericSurface(L, sel) ? sel : null;
  }, [L, isWide, onOpenAsphericCompare, sel]);

  /* Keyboard shortcuts when zoom mode is active */
  useEffect(() => {
    if (!zoomPanActive) return;

    const PAN_STEP = 30;
    const handler = (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape":
          onZoomPanToggle(false);
          break;
        case "0":
          onZoomReset();
          break;
        case "+":
        case "=":
          onZoomIn();
          break;
        case "-":
          onZoomOut();
          break;
        case "ArrowLeft":
          e.preventDefault();
          onPanBy(-PAN_STEP, 0);
          break;
        case "ArrowRight":
          e.preventDefault();
          onPanBy(PAN_STEP, 0);
          break;
        case "ArrowUp":
          e.preventDefault();
          onPanBy(0, -PAN_STEP);
          break;
        case "ArrowDown":
          e.preventDefault();
          onPanBy(0, PAN_STEP);
          break;
        default:
          return;
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [zoomPanActive, onZoomPanToggle, onZoomReset, onZoomIn, onZoomOut, onPanBy]);

  // The phone drawer overlays the diagram. Reserve room for its tab strip, a wrapped
  // target row and the full 245px chart. Keep the sliders still as tilt crosses zero.
  const reserveTargetRow =
    showPillControls &&
    analysisDrawerOpen &&
    !zoomPanActive &&
    analysisDrawerTab === "mtf" &&
    L.perspectiveControl &&
    isMovementAxisEnabled(L.perspectiveControl.tiltRangeDeg);
  const viewportStyle = fillAvailableHeight
    ? {
        flex: minDiagramHeight ? `1 0 ${minDiagramHeight}px` : "1 1 auto",
        minWidth: 0,
        minHeight: minDiagramHeight ?? 0,
        position: "relative" as const,
        overflow: minDiagramHeight ? "clip" : "hidden",
      }
    : useSideLayout
      ? { flex: 1, minWidth: 0, position: "relative" as const }
      : { position: "relative" as const, minHeight: reserveTargetRow ? 360 : undefined };

  const diagram = (
    <DiagramSVG
      L={L}
      t={t}
      dark={dark}
      sx={sx}
      sy={sy}
      CX={CX}
      IX={IX}
      effectiveSC={effectiveSC}
      movementTransform={movementTransform}
      lensAxis={lensAxis}
      zPos={zPos}
      IMG_MM={IMG_MM}
      shapes={shapes}
      filterId={filterId}
      stopZ={stopZ}
      currentPhysStopSD={currentPhysStopSD}
      rays={rays}
      offAxisRays={offAxisRays}
      chromaticRays={chromaticRays}
      chromaticSpreadStale={chromaticSpreadStale}
      chromaticRayFanSpread={onAxisChromSpread}
      dispersionQuality={dispersionQuality}
      showOnAxis={showOnAxis}
      showOffAxis={showOffAxis}
      showChromatic={showChromatic}
      showPupils={showPupils}
      showCardinals={showCardinals}
      showCardinalFocal={showCardinalFocal}
      showCardinalPrincipal={showCardinalPrincipal}
      showCardinalNodal={showCardinalNodal}
      showCardinalDimensions={showCardinalDimensions}
      showCardinalEfl={showCardinalEfl}
      showCardinalBfd={showCardinalBfd}
      showCardinalFfd={showCardinalFfd}
      showCardinalHiatus={showCardinalHiatus}
      showCardinalTotalTrack={showCardinalTotalTrack}
      cardinalElements={cardinalElements}
      foldedHitOrderLabels={foldedHitOrderLabels}
      focusT={focusT}
      zoomT={zoomT}
      aberrationT={aberrationT}
      act={act}
      onHover={onHover}
      onSelect={onSelect}
      sel={sel}
      maxSvgHeight={maxSvgHeight}
      useSideLayout={useSideLayout}
      fillAvailableHeight={fillAvailableHeight}
      headerHeight={headerHeight}
      compact={compact}
      flashVisible={flashVisible}
      flashKey={flashKey}
      flashFading={flashFading}
      onLocaInsetClick={onOpenChromaticOverlay}
      onPetzvalBadgeClick={onOpenPetzvalOverlay}
      imageSection={imageSection}
      viewBoxOverride={viewBoxOverride}
      zoomPanActive={zoomPanActive}
      isPanning={isPanning}
      onSvgWheel={onSvgWheel}
      onSvgPointerDown={onSvgPointerDown}
      onSvgPointerMove={onSvgPointerMove}
      onSvgPointerUp={onSvgPointerUp}
      onSvgTouchStart={onSvgTouchStart}
      onSvgTouchMove={onSvgTouchMove}
      onSvgTouchEnd={onSvgTouchEnd}
    />
  );
  const petzvalOverlay = useMemo(
    () =>
      !zoomPanActive && showPetzvalOverlay ? (
        <PanelOverlay onClose={onClosePetzvalOverlay} theme={t} ariaLabel={msg("viewer.overlay.petzval")}>
          <PetzvalOverlayContent L={L} t={t} />
        </PanelOverlay>
      ) : null,
    [zoomPanActive, showPetzvalOverlay, L, t, onClosePetzvalOverlay],
  );
  const movementOverlay = useMemo(
    () =>
      !zoomPanActive && showGroupMovement ? (
        <PanelOverlay onClose={onGroupMovementClose} theme={t} ariaLabel={msg("viewer.overlay.movement")}>
          {groupMovementContent}
        </PanelOverlay>
      ) : null,
    [zoomPanActive, showGroupMovement, onGroupMovementClose, t, groupMovementContent],
  );
  const analysisTabs = analysisTabsForLens(L);
  const stageContent = (
    <>
      {minDiagramHeight ? <div style={{ position: "absolute", inset: 0 }}>{diagram}</div> : diagram}

      {/* Overlays — hidden in zoom/pan mode */}
      {!zoomPanActive && showChromaticOverlay && showChromatic && (onAxisChromSpread || chromaticSpreadStale) ? (
        <PanelOverlay onClose={onCloseChromaticOverlay} theme={t} ariaLabel={msg("viewer.overlay.chromatic")}>
          <ChromaticOverlayContent
            chromaticSpreadStale={chromaticSpreadStale}
            chromaticRayFanSpread={onAxisChromSpread}
            chromaticRayFanSpreads={chromaticRayFanSpreads}
            effectiveSC={effectiveSC}
            IMG_MM={IMG_MM}
            t={t}
            dispersionQuality={dispersionQuality}
            isFoldedOptics={L.isFoldedOptics}
            channelReference={lensChromaticReference(L.elements)}
          />
        </PanelOverlay>
      ) : null}

      {petzvalOverlay}
      {movementOverlay}

      <ViewportControls
        t={t}
        showPillControls={showPillControls}
        showZoomButton={showPillControls || analysisControls === "sheet"}
        zoomPanActive={zoomPanActive}
        analysisDrawerOpen={analysisDrawerOpen}
        selectedAsphericElementId={selectedAsphericElementId}
        onOpenAsphericCompare={onOpenAsphericCompare}
        onAnalysisDrawerToggle={onAnalysisDrawerToggle}
        onAnalysisTabChange={onAnalysisTabChange}
        onZoomPanToggle={onZoomPanToggle}
        zoomLevel={zoomLevel}
        onZoomReset={onZoomReset}
      />

      {/* Analysis drawer — hidden in zoom/pan mode. Desktop comparison shows the shared workspace instead. */}
      {!sharedAnalysis ? (
        <AnalysisDrawer
          open={!zoomPanActive && analysisDrawerOpen}
          onClose={closeDrawer}
          activeTab={analysisDrawerTab}
          onTabChange={onAnalysisTabChange}
          tabs={analysisTabs}
          t={t}
          showTabs={showPillControls}
          id={drawerId}
        >
          {!zoomPanActive && analysisDrawerOpen ? analysisContent : null}
        </AnalysisDrawer>
      ) : null}
    </>
  );

  if (analysisControls !== "dock") return <div style={viewportStyle}>{stageContent}</div>;

  /* Desktop dock: the drawer and overlays cover only the stage, so the dock
     below stays visible as the tab switcher. Zoom mode hands the dock's space
     back to the diagram. */
  const stageStyle = fillAvailableHeight
    ? { position: "relative" as const, flex: "1 1 auto", minHeight: 0, overflow: "hidden" }
    : { position: "relative" as const };

  return (
    <div style={{ ...viewportStyle, display: "flex", flexDirection: "column" }}>
      <div style={stageStyle}>{stageContent}</div>
      {!zoomPanActive ? (
        <AnalysisDock
          tabs={analysisTabs}
          activeTab={analysisDrawerTab}
          drawerOpen={analysisDrawerOpen}
          onAnalysisTabChange={onAnalysisTabChange}
          onAnalysisDrawerToggle={onAnalysisDrawerToggle}
          onZoomPanToggle={onZoomPanToggle}
          t={t}
          drawerId={drawerId}
          variant="inline"
        />
      ) : null}
    </div>
  );
}

const ViewportControls = memo(function ViewportControls({
  t,
  showPillControls,
  showZoomButton,
  zoomPanActive,
  analysisDrawerOpen,
  selectedAsphericElementId,
  onOpenAsphericCompare,
  onAnalysisDrawerToggle,
  onAnalysisTabChange,
  onZoomPanToggle,
  zoomLevel,
  onZoomReset,
}: ViewportControlsProps) {
  return (
    <>
      {!zoomPanActive && selectedAsphericElementId !== null ? (
        <button
          aria-label={msg("viewer.tools.asphereLabel")}
          onClick={() => onOpenAsphericCompare?.(selectedAsphericElementId)}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 5,
            borderRadius: 10,
            cursor: "pointer",
            padding: "4px 10px",
            display: "flex",
            alignItems: "center",
            gap: 5,
            fontSize: 9,
            fontFamily: "inherit",
            letterSpacing: "0.08em",
            transition: "all 0.25s",
            background: t.toggleBg,
            border: `1px solid ${t.asphStroke}`,
            color: t.asphLabel,
          }}
        >
          <span>{msg("viewer.tools.asphere")}</span>
          <span style={{ fontSize: 11, lineHeight: 1 }}>{"\u2197"}</span>
        </button>
      ) : null}

      {/* Analysis, field map and zoom/pan buttons (mobile) — hidden when zoom mode active. One row, so that on a phone
          too narrow for all three the analysis button moves above the others instead of running under them. The row
          spans the diagram, so it lets touches between the buttons through. */}
      {showZoomButton && !zoomPanActive ? (
        <div
          style={{
            position: "absolute",
            bottom: 10,
            left: 10,
            right: 10,
            zIndex: 5,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            /* The full English row leaves 2 px at 360 px, a common phone width. */
            gap: "6px 2px",
            pointerEvents: "none",
          }}
        >
          {showPillControls && !analysisDrawerOpen ? (
            <button
              onClick={() => onAnalysisDrawerToggle(true)}
              style={{
                pointerEvents: "auto",
                borderRadius: 10,
                cursor: "pointer",
                padding: "4px 10px",
                display: "flex",
                alignItems: "center",
                gap: 5,
                fontSize: 9,
                fontFamily: "inherit",
                letterSpacing: "0.08em",
                transition: "all 0.25s",
                background: t.toggleBg,
                border: `1px solid ${t.toggleBorder}`,
                color: t.muted,
              }}
            >
              <span>{msg("viewer.tools.analysis")}</span>
              <span style={{ fontSize: 11, lineHeight: 1 }}>{"\u25B8"}</span>
            </button>
          ) : null}
          <div style={{ marginLeft: "auto", display: "flex", gap: 6, pointerEvents: "auto" }}>
            {showPillControls && !analysisDrawerOpen ? (
              <button
                aria-label={msg("viewer.tools.fieldMapLabel")}
                onClick={() => {
                  onAnalysisTabChange("fieldMap");
                  onAnalysisDrawerToggle(true);
                }}
                style={{
                  borderRadius: 10,
                  cursor: "pointer",
                  padding: "4px 10px",
                  fontSize: 9,
                  fontFamily: "inherit",
                  letterSpacing: "0.08em",
                  transition: "all 0.25s",
                  background: t.toggleBg,
                  border: `1px solid ${t.toggleBorder}`,
                  color: t.muted,
                }}
              >
                {msg("viewer.tools.fieldMap")}
              </button>
            ) : null}
            <button
              aria-label={msg("viewer.tools.zoomLabel")}
              onClick={() => onZoomPanToggle(true)}
              style={{
                borderRadius: 10,
                cursor: "pointer",
                padding: "4px 10px",
                display: "flex",
                alignItems: "center",
                gap: 5,
                fontSize: 9,
                fontFamily: "inherit",
                letterSpacing: "0.08em",
                transition: "all 0.25s",
                background: t.toggleBg,
                border: `1px solid ${t.toggleBorder}`,
                color: t.muted,
              }}
            >
              <span style={{ fontSize: 12, lineHeight: 1 }}>{"\uD83D\uDD0D"}</span>
              <span>{msg("viewer.tools.zoom")}</span>
            </button>
          </div>
        </div>
      ) : null}

      {/* Zoom/pan toolbar — persistent Reset + Cancel when zoom mode active */}
      {zoomPanActive ? (
        <div
          role="toolbar"
          aria-label={msg("viewer.tools.zoomControls")}
          style={{
            position: "absolute",
            bottom: 10,
            right: 10,
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: 9,
            fontFamily: "inherit",
            letterSpacing: "0.08em",
          }}
        >
          {zoomLevel > 1.01 ? (
            <span style={{ color: t.muted, fontSize: 10, marginRight: 2 }}>{textRun(zoomLevel.toFixed(1), "x")}</span>
          ) : null}
          <button
            aria-label={msg("viewer.tools.zoomReset")}
            onClick={onZoomReset}
            style={{
              borderRadius: 10,
              cursor: "pointer",
              padding: "4px 10px",
              background: t.toggleBg,
              border: `1px solid ${t.toggleBorder}`,
              color: t.muted,
              fontFamily: "inherit",
              fontSize: 9,
              letterSpacing: "0.08em",
            }}
          >
            {msg("viewer.reset")}
          </button>
          <button
            aria-label={msg("viewer.tools.zoomCancelLabel")}
            onClick={() => onZoomPanToggle(false)}
            style={{
              borderRadius: 10,
              cursor: "pointer",
              padding: "4px 10px",
              background: t.toggleBg,
              border: `1px solid ${t.toggleBorder}`,
              color: t.muted,
              fontFamily: "inherit",
              fontSize: 9,
              letterSpacing: "0.08em",
            }}
          >
            {msg("viewer.tools.zoomCancel")}
          </button>
        </div>
      ) : null}
    </>
  );
});
