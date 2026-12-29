/**
 * LensDiagramPanel — Composition layer for the lens diagram.
 *
 * Orchestrates sub-components and custom hooks:
 *   useLensComputation  → lens building, layout, transforms, shapes, aperture
 *   useRayTracing       → on-axis, off-axis, chromatic ray fans
 *   useDispatchAdapters → context dispatch callback wiring
 *   useOverlayState     → Abbe/chromatic/Petzval overlay open/close state
 *   useHeaderHeight     → header ResizeObserver + height reporting
 *   useFlashOverlay     → flash animation state machine
 *   useSideLayoutDetection → overflow-based side layout switching
 *   DiagramHeader       → title, specs, theme/ray toggle controls
 *   DiagramSVG          → full SVG rendering of the optical system
 *   DiagramControlPanel → sliders, inspector, legend
 *   PanelErrorBoundary  → panel-level error boundary
 *
 * Owns only: hover state and the structural layout that
 * wires sub-components.
 */

import { memo, useState, useEffect, useMemo, useCallback, type Ref, type RefObject, type ComponentProps } from "react";
import useLensComputation from "../hooks/useLensComputation.js";
import useViewBoxZoom from "../hooks/useViewBoxZoom.js";
import useInteractionSignal from "../hooks/useInteractionSignal.js";
import useRayTracing from "../hooks/useRayTracing.js";
import useDispatchAdapters from "../hooks/useDispatchAdapters.js";
import useOverlayState from "../hooks/useOverlayState.js";
import useHeaderHeight from "../hooks/useHeaderHeight.js";
import useFlashOverlay from "../hooks/useFlashOverlay.js";
import useSideLayoutDetection from "../hooks/useSideLayoutDetection.js";
import DiagramHeader, { compactReadoutTexts } from "../controls/DiagramHeader.js";
import { lensDisplaySubtitle } from "../../utils/catalog/lensPatentMetadata.js";
import PrescriptionExportDialog from "../display/export/PrescriptionExportDialog.js";
import PanelErrorBoundary from "../errors/PanelErrorBoundary.js";
import { useLensCtx, useLensDispatch, usePanelCtx, useSliderCtx } from "../../utils/state/LensContext.js";
import useMediaQuery from "../../utils/useMediaQuery.js";
import { resolveDarkPreference } from "../../utils/theme/themePreferences.js";
import { SET_SELECTED_ELEMENT } from "../../utils/state/lensReducer.js";
import { ENABLE_CARDINAL_ELEMENTS } from "../../utils/featureFlags.js";
import { diagramViewHeight } from "../diagram/cardinalDimensionBand.js";
import { AnalysisWorkerClient } from "../hooks/analysisWorkerClient.js";
import AnalysisDrawerContent from "./lensDiagram/AnalysisDrawerContent.js";
import LensGroupMovementOverlay from "../display/overlays/LensGroupMovementOverlay.js";
import LensDiagramErrorState from "./lensDiagram/LensDiagramErrorState.js";
import LensDiagramLoadedState from "./lensDiagram/LensDiagramLoadedState.js";
import { analysisWorkspaceOpen } from "./lensDiagram/panelModel.js";
import type { PaneAnalysisFeed } from "./lensDiagram/useAnalysisSession.js";
import type { RuntimeLens } from "../../types/optics.js";
import { foldedHitOrderLabelsForDisplay } from "../../optics/diagramGeometry.js";
import { isHeavyLensForRayWork } from "../../optics/optics.js";
import { normalizePanelId, selectedElementKeyForPanel } from "../../types/state.js";
import { lensSystemKey, resolveLensSystemData } from "../../utils/catalog/teleconverterCatalog.js";
import { simulatedStackIdentity } from "../../utils/catalog/sensorStackCatalog.js";
import { buildLens } from "../../optics/buildLens.js";
import { msg } from "../../i18n/viewerMsg.js";

interface LensDiagramPanelProps {
  lensKey: string;
  /** Converter mounted on this panel's lens; ignored when a prebuilt `runtimeLens` is supplied. */
  teleconverterKey?: string | null;
  /** Sensor-stack selection for this panel; with a prebuilt `runtimeLens` it only identifies the system. */
  sensorStack?: string | null;
  runtimeLens?: RuntimeLens;
  focusT?: number;
  zoomT?: number;
  aberrationT?: number;
  stopdownT?: number;
  shiftMm?: number;
  tiltDeg?: number;
  scaleRatio: number | null;
  panelId: string;
  compact: boolean;
  showControls?: boolean;
  showSliders?: boolean;
  externalSliderInteracting?: boolean;
  maxSvgHeight?: string;
  minHeaderHeight?: number;
  minDiagramHeight?: number;
  comparisonDetails?: ComponentProps<typeof DiagramHeader>["comparisonDetails"];
  onHeaderHeight?: (panelId: string, height: number) => void;
  flashOverlay?: boolean;
  sideLayoutEnabled?: boolean;
  fillAvailableHeight?: boolean;
  /** Desktop comparison view: the shared dock and analysis workspace replace this panel's launcher and drawer. */
  sharedAnalysisControls?: boolean;
  /** Receives this panel's analysis inputs while the shared workspace is open, and null when it closes. */
  onAnalysisFeed?: (feed: PaneAnalysisFeed | null) => void;
  /** Passed to DiagramHeader; false hides the Flickr search link. */
  showPhotoSearch?: boolean;
  /** False hides the prescription export link. */
  showExport?: boolean;
  /** Element highlighted from outside the diagram (the lens builder's hovered card); it wins over hover and selection. */
  highlightElementId?: number | null;
  /** Constant id error reports use in place of the lens key, for a private draft (the lens builder). */
  telemetryId?: string;
}

interface DiagramPanelContentProps extends LensDiagramPanelProps {
  systemKey: string;
  panelContainerRef: Ref<HTMLDivElement>;
  useSideLayout: boolean;
}

function LensDiagramPanel(props: LensDiagramPanelProps) {
  const {
    lensKey,
    teleconverterKey = null,
    sensorStack = null,
    sideLayoutEnabled = false,
    showSliders = true,
    showControls = true,
  } = props;
  const { state } = useLensCtx();
  /* Every lens-keyed reset below (overlays, header height, hover, error boundary) must also fire when a converter
     is mounted or removed or the camera behind the lens changes, so they key on the system rather than the lens. */
  const systemKey = lensSystemKey(lensKey, teleconverterKey, sensorStack);
  /* Observe layout independently of slider commits. The callback ref also reports replacements after a panel error. */
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const useSideLayout = useSideLayoutDetection({
    enabled: sideLayoutEnabled,
    containerRef: { current: container } as RefObject<HTMLDivElement>,
    deps: [systemKey, showSliders, showControls, state.rays.showChromatic],
  });
  return (
    <DiagramPanelContent
      {...props}
      systemKey={systemKey}
      panelContainerRef={sideLayoutEnabled ? setContainer : null}
      useSideLayout={useSideLayout}
    />
  );
}

function DiagramPanelContent({
  systemKey,
  panelContainerRef,
  useSideLayout,
  lensKey,
  teleconverterKey = null,
  sensorStack = null,
  runtimeLens,
  focusT: focusTProp,
  zoomT: zoomTProp,
  aberrationT: aberrationTProp,
  stopdownT: stopdownTProp,
  shiftMm: shiftMmProp,
  tiltDeg: tiltDegProp,
  scaleRatio,
  panelId,
  compact,
  showControls = true,
  showSliders = true,
  externalSliderInteracting = false,
  maxSvgHeight = "calc(100vh - 260px)",
  minHeaderHeight,
  minDiagramHeight,
  comparisonDetails,
  onHeaderHeight,
  flashOverlay = false,
  fillAvailableHeight = false,
  sharedAnalysisControls = false,
  onAnalysisFeed,
  showPhotoSearch,
  showExport = true,
  highlightElementId = null,
  telemetryId,
}: DiagramPanelContentProps) {
  /* ── Read shared state from context ── */
  const { state, theme: t, isWide } = useLensCtx();
  const dispatch = useLensDispatch();
  const { rays: raysState, display, lens } = state;
  const sliders = useSliderCtx(state);
  const panels = usePanelCtx();
  const {
    showOnAxis,
    showOffAxis,
    rayDensity,
    showChromatic,
    chromR,
    chromG,
    chromB,
    chromV,
    rayTracksF,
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
  } = raysState;
  const systemDark = useMediaQuery("(prefers-color-scheme: dark)", { ssrDefault: true, clientOnly: true });
  const dark = resolveDarkPreference(display.dark, systemDark);
  const {
    focusExpanded,
    apertureExpanded,
    legendExpanded,
    headerInfoExpanded,
    abbeShowGlassType,
    glassMapOpen,
    chromaticOverlayOpen,
    petzvalOverlayOpen,
    imageSection,
    showEffectiveFocalLength,
    showEffectiveAperture,
    aberrationsExpanded,
    analysisDrawerOpen,
    analysisDrawerTab,
    zoomPanActive,
    groupMovementOpen,
    groupMovementMode,
  } = panels;

  /* Per-instance sliders: use props if provided (comparison mode), else context. These are the requested values;
     the ones this panel renders with come back from useLensComputation, which resolves them to a published
     station in patent-positions mode. */
  const requestedFocusT = focusTProp ?? sliders.focusT;
  const requestedZoomT = zoomTProp ?? sliders.zoomT;
  const requestedAberrationT = aberrationTProp ?? sliders.aberrationT ?? 0;
  const requestedStopdownT = stopdownTProp ?? sliders.stopdownT;
  /* Single-lens only: comparison panes take their sliders from the shared bar and never show their own. */
  const patentPositionsActive = panels.patentPositions && showSliders && !lens.comparing;
  const shiftMm = shiftMmProp ?? sliders.shiftMm;
  const tiltDeg = tiltDegProp ?? sliders.tiltDeg;
  /* The shared workspace covers both diagrams: this panel keeps its lens state and worker but draws nothing. */
  const suspended = isWide && sharedAnalysisControls && analysisWorkspaceOpen(panels);
  /* On a narrow screen the diagram stays drawn and the shared sheet opens over the page, so the pane still publishes. */
  const publishing = suspended || (!isWide && sharedAnalysisControls && analysisDrawerOpen && !zoomPanActive);

  /* ── Extracted hooks ── */
  const adapters = useDispatchAdapters();
  const { asphCompareElementId, openAsphCompare, closeAsphCompare } = useOverlayState(systemKey);
  const { headerRef, headerHeight } = useHeaderHeight({
    panelId,
    lensKey: systemKey,
    onHeaderHeight,
    enabled: !zoomPanActive && !suspended,
  });
  const { flashKey, flashVisible, flashFading } = useFlashOverlay(flashOverlay);

  /* ── Hover/selection state ── */
  const [hov, setHov] = useState<number | null>(null);
  const {
    interacting: localSliderInteracting,
    beginInteraction,
    endInteraction,
    onChangeActivity,
  } = useInteractionSignal();
  const sliderInteracting = externalSliderInteracting || localSliderInteracting;
  const selectedElementPanelId = normalizePanelId(panelId);
  const sel = panels[selectedElementKeyForPanel(selectedElementPanelId)];

  /* ── Prescription export: the header gets a stable opener, never slider values ── */
  const [exportOpen, setExportOpen] = useState(false);
  const openExport = useCallback(() => setExportOpen(true), []);
  const closeExport = useCallback(() => setExportOpen(false), []);

  useEffect(() => {
    setHov(null);
    setExportOpen(false);
  }, [systemKey]);

  /* ── Lens computation (build, layout, transforms, shapes, aperture) ── */
  const {
    L,
    buildError,
    focusT,
    zoomT,
    aberrationT,
    stopdownT,
    IMG_MM,
    zPos,
    sx,
    sy,
    clampedRayEnd,
    CX,
    IX,
    effectiveSC,
    movement,
    movementTransform,
    perspectiveTraceContext,
    lensAxis,
    shapes,
    shapeError,
    stopZ,
    currentFOPEN,
    fNumber,
    currentPhysStopSD,
    baseEPSD,
    currentEPSD,
    cardinalElements,
    varReadouts,
    aberrationReadouts,
    dynamicEFL,
    paraxialWorkingFNum,
    filterId,
  } = useLensComputation({
    lensKey,
    teleconverterKey,
    sensorStack,
    runtimeLens,
    focusT: requestedFocusT,
    zoomT: requestedZoomT,
    aberrationT: requestedAberrationT,
    stopdownT: requestedStopdownT,
    shiftMm,
    tiltDeg,
    scaleRatio,
    panelId,
    showCardinalElements: ENABLE_CARDINAL_ELEMENTS && (showCardinals || showCardinalDimensions) && !suspended,
    showWorkingFNumber: showEffectiveAperture && showControls && showSliders && !zoomPanActive,
    snapToPublishedStations: patentPositionsActive,
    imageSection: lens.comparing ? "long" : imageSection,
    skipDiagramGeometry: suspended,
  });
  /* A reader may have put a camera's sensor glass behind the lens. A file must hold what the source publishes. */
  const exportLens = useMemo(
    () =>
      exportOpen && L && simulatedStackIdentity(L) ? buildLens(resolveLensSystemData(lensKey, teleconverterKey)) : L,
    [exportOpen, L, lensKey, teleconverterKey],
  );
  /* The picture is of the lens on screen, sensor glass included, in the state the sliders hold. */
  const diagramPicture = useMemo(() => {
    if (!exportOpen || !L) return undefined;
    const source = lensDisplaySubtitle(L.source);
    const readouts = compactReadoutTexts({ L, focusT, zoomT, aberrationT, dynamicEFL, fNumber }).join(" · ");
    return {
      find: () => document.getElementById(filterId)?.closest("svg") ?? null,
      title: L.source.name,
      lines: [...(source ? [source] : []), readouts],
      fileStem: lensKey.replace(/[^a-zA-Z0-9_-]/g, "-"),
    };
  }, [exportOpen, L, focusT, zoomT, aberrationT, dynamicEFL, fNumber, filterId, lensKey]);
  const analysisClient = useMemo(
    () =>
      L && typeof Worker !== "undefined"
        ? new AnalysisWorkerClient(
            L,
            () => new Worker(new URL("../hooks/analysis.worker.ts", import.meta.url), { type: "module" }),
          )
        : null,
    [L],
  );
  useEffect(() => () => analysisClient?.dispose(), [analysisClient]);
  const resolvedMovement = movement ?? { shiftMm: 0, tiltDeg: 0, active: false };
  const foldedHitOrderLabels = useMemo(
    () =>
      foldedHitOrderLabelsForDisplay({
        L: suspended ? undefined : L,
        zPos,
        focusT,
        zoomT,
        aberrationT,
        currentPhysStopSD,
        currentEPSD,
      }),
    [L, suspended, zPos, focusT, zoomT, aberrationT, currentPhysStopSD, currentEPSD],
  );

  const analysisFeed = useMemo<PaneAnalysisFeed | null>(
    () =>
      publishing && L
        ? {
            systemKey,
            workerClient: analysisClient,
            L,
            zPos,
            focusT,
            zoomT,
            aberrationT,
            dynamicEFL,
            currentEPSD,
            currentPhysStopSD,
            fNumber,
            perspectiveTraceContext,
          }
        : null,
    [
      publishing,
      systemKey,
      analysisClient,
      L,
      zPos,
      focusT,
      zoomT,
      aberrationT,
      dynamicEFL,
      currentEPSD,
      currentPhysStopSD,
      fNumber,
      perspectiveTraceContext,
    ],
  );
  useEffect(() => onAnalysisFeed?.(analysisFeed), [onAnalysisFeed, analysisFeed]);
  /* Withdrawn only when the panel goes away: clearing between updates would unmount the workspace's tabs. */
  useEffect(() => () => onAnalysisFeed?.(null), [onAnalysisFeed]);

  useEffect(() => {
    if (!L || sel == null) return;
    if (!L.elements.some((element) => element.id === sel)) {
      dispatch({
        type: SET_SELECTED_ELEMENT,
        panelId: selectedElementPanelId,
        elementId: null,
      });
    }
  }, [L, dispatch, selectedElementPanelId, sel]);

  const { onGlassMapOpenChange, onChromaticOverlayChange, onPetzvalOverlayChange, onImageSectionChange } = adapters;
  const openAbbeDiagram = useCallback(() => onGlassMapOpenChange(true), [onGlassMapOpenChange]);
  const closeAbbeDiagram = useCallback(() => onGlassMapOpenChange(false), [onGlassMapOpenChange]);
  const openChromaticOverlay = useCallback(() => onChromaticOverlayChange(true), [onChromaticOverlayChange]);
  const closeChromaticOverlay = useCallback(() => onChromaticOverlayChange(false), [onChromaticOverlayChange]);
  const openPetzvalOverlay = useCallback(() => onPetzvalOverlayChange(true), [onPetzvalOverlayChange]);
  const closePetzvalOverlay = useCallback(() => onPetzvalOverlayChange(false), [onPetzvalOverlayChange]);
  const imageSectionControl = useMemo(
    () => ({ section: imageSection, select: onImageSectionChange }),
    [imageSection, onImageSectionChange],
  );
  const panelOverlays = useMemo(
    () => ({
      asphCompareElementId,
      openAsphCompare,
      closeAsphCompare,
      showAbbeDiagram: glassMapOpen,
      openAbbeDiagram,
      closeAbbeDiagram,
      showChromaticOverlay: chromaticOverlayOpen,
      openChromaticOverlay,
      closeChromaticOverlay,
      showPetzvalOverlay: petzvalOverlayOpen,
      openPetzvalOverlay,
      closePetzvalOverlay,
      imageSection: lens.comparing ? undefined : imageSectionControl,
    }),
    [
      asphCompareElementId,
      openAsphCompare,
      closeAsphCompare,
      glassMapOpen,
      chromaticOverlayOpen,
      petzvalOverlayOpen,
      openAbbeDiagram,
      closeAbbeDiagram,
      openChromaticOverlay,
      closeChromaticOverlay,
      openPetzvalOverlay,
      closePetzvalOverlay,
      lens.comparing,
      imageSectionControl,
    ],
  );

  /* ── Zoom/pan viewBox management ── */
  /* The cardinal dimension band extends the viewBox below the drawing; pan limits follow it. */
  const diagramHeight = L
    ? diagramViewHeight(L.svgH, cardinalElements != null, {
        showCardinalDimensions: ENABLE_CARDINAL_ELEMENTS && showCardinalDimensions,
        showCardinalEfl,
        showCardinalBfd,
        showCardinalFfd,
        showCardinalHiatus,
        showCardinalTotalTrack,
      })
    : 600;
  const zoomHook = useViewBoxZoom(L?.svgW ?? 1200, diagramHeight, zoomPanActive);

  const { reset } = zoomHook;
  const { onZoomPanToggle } = adapters;
  const handleZoomPanToggle = useCallback(
    (active: boolean) => {
      if (!active) reset();
      onZoomPanToggle(active);
    },
    [reset, onZoomPanToggle],
  );

  const handleSelect = useCallback(
    (eid: number | null) => {
      const nextElementId = sel === eid ? null : eid;
      dispatch({ type: SET_SELECTED_ELEMENT, panelId: selectedElementPanelId, elementId: nextElementId });
      if (sel === eid) {
        setHov(null);
      }
    },
    [dispatch, selectedElementPanelId, sel],
  );

  /* An outside highlight for an element the built lens lacks (a draft edit not yet rebuilt) must not mask hover. */
  const externalHighlight =
    highlightElementId != null && L?.elements.some((element) => element.id === highlightElementId)
      ? highlightElementId
      : null;
  const act = L ? (zoomPanActive ? null : (externalHighlight ?? (sel || hov))) : null;
  const info = act && L ? L.elements.find((e) => e.id === act) : null;
  const heavyRayWork = Boolean(L && isHeavyLensForRayWork(L));
  const effectiveRayDensity = sliderInteracting && heavyRayWork ? "normal" : rayDensity;

  /* ── Ray tracing (on-axis, off-axis, chromatic) ── */
  const {
    rays,
    offAxisRays,
    chromaticRays,
    chromaticRayFanSpread,
    chromaticRayFanSpreads,
    chromaticSpreadStale,
    rayError,
  } = useRayTracing({
    analysisClient,
    sliderInteracting,
    L,
    zPos,
    IMG_MM,
    focusT,
    zoomT,
    aberrationT,
    sx,
    sy,
    clampedRayEnd,
    perspectiveTraceContext: perspectiveTraceContext ?? undefined,
    currentPhysStopSD,
    currentEPSD,
    rayDensity: effectiveRayDensity,
    rayTracksF,
    showOnAxis: showOnAxis && !suspended,
    showOffAxis: suspended ? "off" : showOffAxis,
    showChromatic: showChromatic && !suspended,
    chromR,
    chromG,
    chromB,
    chromV,
    lensKey: systemKey,
  });
  const showHeaderReadouts = compact && (comparisonDetails?.expanded ?? (isWide || headerInfoExpanded));
  const compactReadouts = useMemo(
    () => (showHeaderReadouts ? { focusT, zoomT, aberrationT, fNumber } : undefined),
    [showHeaderReadouts, focusT, zoomT, aberrationT, fNumber],
  );
  const groupMovementContent = useMemo(
    () =>
      groupMovementOpen && L ? (
        <LensGroupMovementOverlay
          L={L}
          t={t}
          focusT={focusT}
          zoomT={zoomT}
          aberrationT={aberrationT}
          mode={groupMovementMode}
          onModeChange={adapters.onGroupMovementModeChange}
        />
      ) : null,
    [groupMovementOpen, L, t, focusT, zoomT, aberrationT, groupMovementMode, adapters.onGroupMovementModeChange],
  );
  /* Issue links name the lens, except for a private draft. */
  const reportKey = telemetryId ?? systemKey;
  return (
    <PanelErrorBoundary lensKey={systemKey} telemetryId={telemetryId}>
      {suspended ? null : buildError ? (
        <LensDiagramErrorState
          error={buildError}
          lensKey={reportKey}
          component="LensDiagramPanel (buildLens)"
          title={msg("viewer.error.build")}
        />
      ) : shapeError ? (
        <LensDiagramErrorState
          error={shapeError}
          lensKey={reportKey}
          component="LensDiagramPanel (element shapes)"
          title={msg("viewer.error.shapes")}
        />
      ) : rayError ? (
        <LensDiagramErrorState
          error={rayError}
          lensKey={reportKey}
          component="LensDiagramPanel (ray tracing)"
          title={msg("viewer.error.rays")}
        />
      ) : L ? (
        <LensDiagramLoadedState
          panelContainerRef={panelContainerRef}
          computed={{
            L,
            focusT,
            zoomT,
            aberrationT,
            stopdownT,
            shiftMm: resolvedMovement.shiftMm,
            tiltDeg: resolvedMovement.tiltDeg,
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
            currentFOPEN,
            fNumber,
            currentPhysStopSD,
            baseEPSD,
            varReadouts,
            aberrationReadouts,
            dynamicEFL,
            paraxialWorkingFNum,
            info: info ?? null,
            act,
            sel,
            cardinalElements,
            foldedHitOrderLabels,
          }}
          rayData={{
            chromaticRayFanSpread: chromaticRayFanSpread ?? null,
            chromaticRayFanSpreads,
            chromaticSpreadStale,
            rays,
            offAxisRays,
            chromaticRays,
          }}
          displayFlags={{
            theme: t,
            dark,
            isWide,
            compact,
            analysisControls: sharedAnalysisControls ? (isWide ? "shared" : "sheet") : isWide ? "dock" : "pill",
            showControls,
            showSliders,
            headerHeight,
            maxSvgHeight,
            useSideLayout,
            fillAvailableHeight,
            minDiagramHeight,
            zoomPanActive,
            showOnAxis,
            showOffAxis,
            showChromatic,
            showPupils,
            showCardinals: ENABLE_CARDINAL_ELEMENTS && showCardinals,
            showCardinalFocal,
            showCardinalPrincipal,
            showCardinalNodal,
            showCardinalDimensions: ENABLE_CARDINAL_ELEMENTS && showCardinalDimensions,
            showCardinalEfl,
            showCardinalBfd,
            showCardinalFfd,
            showCardinalHiatus,
            showCardinalTotalTrack,
            chromR,
            chromG,
            chromB,
            chromV,
            rayTracksF,
            flashVisible,
            flashKey,
            flashFading,
            analysisDrawerOpen,
            analysisDrawerTab,
            groupMovementOpen,
            groupMovementMode,
            focusExpanded,
            apertureExpanded,
            legendExpanded,
            showEffectiveFocalLength,
            showEffectiveAperture,
            abbeShowGlassType,
            patentPositions: patentPositionsActive,
          }}
          overlays={panelOverlays}
          adapters={adapters}
          interactions={{
            onHover: setHov,
            onSelect: handleSelect,
            zoomHook,
            onZoomPanToggle: handleZoomPanToggle,
            beginInteraction,
            endInteraction,
            onChangeActivity,
          }}
          groupMovementContent={groupMovementContent}
          analysisContent={
            analysisDrawerOpen && !sharedAnalysisControls ? (
              <AnalysisDrawerContent
                workerClient={analysisClient}
                activeTab={analysisDrawerTab}
                L={L}
                t={t}
                zPos={zPos}
                focusT={focusT}
                zoomT={zoomT}
                aberrationT={aberrationT}
                dynamicEFL={dynamicEFL}
                currentEPSD={currentEPSD}
                currentPhysStopSD={currentPhysStopSD}
                fNumber={fNumber}
                perspectiveTraceContext={perspectiveTraceContext}
                sliderInteracting={sliderInteracting}
                aberrationsExpanded={aberrationsExpanded}
                onAberrationsExpandedChange={adapters.onAberrationsExpandedChange}
              />
            ) : null
          }
          header={
            !zoomPanActive ? (
              <DiagramHeader
                ref={headerRef}
                L={L}
                t={t}
                compact={compact}
                isWide={isWide}
                compactReadouts={compactReadouts}
                showOnAxis={showOnAxis}
                onShowOnAxisChange={adapters.onShowOnAxisChange}
                showOffAxis={showOffAxis}
                onShowOffAxisChange={adapters.onShowOffAxisChange}
                rayDensity={rayDensity}
                onRayDensityChange={adapters.onRayDensityChange}
                rayTracksF={rayTracksF}
                onRayTracksFChange={adapters.onRayTracksFChange}
                showChromatic={showChromatic}
                onShowChromaticChange={adapters.onShowChromaticChange}
                chromR={chromR}
                chromG={chromG}
                chromB={chromB}
                chromV={chromV}
                onChromRChange={adapters.onChromRChange}
                onChromGChange={adapters.onChromGChange}
                onChromBChange={adapters.onChromBChange}
                onChromVChange={adapters.onChromVChange}
                showPupils={showPupils}
                onShowPupilsChange={adapters.onShowPupilsChange}
                showCardinals={showCardinals}
                onShowCardinalsChange={adapters.onShowCardinalsChange}
                showCardinalFocal={showCardinalFocal}
                onShowCardinalFocalChange={adapters.onShowCardinalFocalChange}
                showCardinalPrincipal={showCardinalPrincipal}
                onShowCardinalPrincipalChange={adapters.onShowCardinalPrincipalChange}
                showCardinalNodal={showCardinalNodal}
                onShowCardinalNodalChange={adapters.onShowCardinalNodalChange}
                showCardinalDimensions={showCardinalDimensions}
                onShowCardinalDimensionsChange={adapters.onShowCardinalDimensionsChange}
                showCardinalEfl={showCardinalEfl}
                onShowCardinalEflChange={adapters.onShowCardinalEflChange}
                showCardinalBfd={showCardinalBfd}
                onShowCardinalBfdChange={adapters.onShowCardinalBfdChange}
                showCardinalFfd={showCardinalFfd}
                onShowCardinalFfdChange={adapters.onShowCardinalFfdChange}
                showCardinalHiatus={showCardinalHiatus}
                onShowCardinalHiatusChange={adapters.onShowCardinalHiatusChange}
                showCardinalTotalTrack={showCardinalTotalTrack}
                onShowCardinalTotalTrackChange={adapters.onShowCardinalTotalTrackChange}
                headerInfoExpanded={headerInfoExpanded}
                onHeaderInfoExpandedChange={adapters.onHeaderInfoExpandedChange}
                minHeaderHeight={minHeaderHeight}
                comparisonDetails={comparisonDetails}
                showPhotoSearch={showPhotoSearch}
                onOpenExport={showExport ? openExport : undefined}
              />
            ) : null
          }
        />
      ) : null}
      {exportOpen && exportLens && !suspended ? (
        <PrescriptionExportDialog
          L={exportLens}
          sensorGlassLeftOut={exportLens !== L}
          theme={t}
          isWide={isWide}
          zoomT={zoomT}
          focusT={focusT}
          diagramPicture={diagramPicture}
          onClose={closeExport}
        />
      ) : null}
    </PanelErrorBoundary>
  );
}

export default memo(LensDiagramPanel);
