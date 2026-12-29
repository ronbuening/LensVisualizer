/**
 * LensDiagramLoadedState — rendered content for a successfully built lens panel.
 *
 * LensDiagramPanel owns the state and hook wiring; this component owns the JSX
 * composition for the viewport, control panel, and Abbe overlay once the lens
 * data is ready.
 */

import { memo, useCallback } from "react";
import OverlayModal from "../OverlayModal.js";
import DiagramControlPanel from "../DiagramControlPanel.js";
import DiagramViewport from "./DiagramViewport.js";
import AbbeDiagram from "../../display/AbbeDiagram.js";
import AsphericComparisonOverlay from "../../display/overlays/AsphericComparisonOverlay.js";
import type { RuntimeLens } from "../../../types/optics.js";
import type { Theme } from "../../../types/theme.js";
import type { LensDiagramLoadedStateProps } from "./panelModel.js";
import { msg } from "../../../i18n/viewerMsg.js";

interface LensDetailOverlaysProps extends Pick<LensDiagramLoadedStateProps, "overlays" | "adapters"> {
  L: RuntimeLens;
  t: Theme;
  abbeShowGlassType: boolean;
}

export default function LensDiagramLoadedState({
  panelContainerRef,
  computed,
  rayData,
  displayFlags,
  overlays,
  adapters,
  interactions,
  analysisContent,
  groupMovementContent,
  header,
}: LensDiagramLoadedStateProps) {
  const {
    L,
    focusT,
    zoomT,
    aberrationT,
    stopdownT,
    shiftMm,
    tiltDeg,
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
    info,
    act,
    sel,
    cardinalElements,
    foldedHitOrderLabels,
  } = computed;
  const { chromaticSpreadStale, chromaticRayFanSpread, chromaticRayFanSpreads, rays, offAxisRays, chromaticRays } =
    rayData;
  const {
    theme: t,
    dark,
    isWide,
    compact,
    analysisControls,
    showControls,
    showSliders,
    maxSvgHeight,
    useSideLayout,
    fillAvailableHeight,
    minDiagramHeight,
    headerHeight,
    zoomPanActive,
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
    focusExpanded,
    apertureExpanded,
    legendExpanded,
    showEffectiveFocalLength,
    showEffectiveAperture,
    abbeShowGlassType,
    patentPositions,
  } = displayFlags;
  const { onHover, onSelect, zoomHook, onZoomPanToggle, beginInteraction, endInteraction, onChangeActivity } =
    interactions;
  const toggleEffectiveFocalLength = useCallback(
    () => adapters.onEffectiveFocalLengthChange(!showEffectiveFocalLength),
    [adapters, showEffectiveFocalLength],
  );
  const toggleEffectiveAperture = useCallback(
    () => adapters.onEffectiveApertureChange(!showEffectiveAperture),
    [adapters, showEffectiveAperture],
  );
  const rootStyle = fillAvailableHeight
    ? {
        position: "relative" as const,
        height: minDiagramHeight ? undefined : "100%",
        flex: minDiagramHeight ? "1 0 auto" : undefined,
        minHeight: minDiagramHeight ? "auto" : 0,
        display: "flex",
        flexDirection: "column" as const,
        overflow: minDiagramHeight ? "visible" : "hidden",
      }
    : { position: "relative" as const };
  const bodyStyle = fillAvailableHeight
    ? {
        display: "flex",
        flexDirection: useSideLayout ? ("row" as const) : ("column" as const),
        flex: "1 1 auto",
        minHeight: minDiagramHeight ? "auto" : 0,
        overflow: minDiagramHeight ? "visible" : "hidden",
      }
    : useSideLayout
      ? { display: "flex", minHeight: 0 }
      : undefined;

  return (
    <>
      <div ref={panelContainerRef} style={rootStyle}>
        {header}
        <div style={bodyStyle}>
          <DiagramViewport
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
            chromaticRayFanSpread={chromaticRayFanSpread ?? null}
            chromaticSpreadStale={chromaticSpreadStale}
            chromaticRayFanSpreads={chromaticRayFanSpreads}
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
            focusT={L.isFoldedOptics ? focusT : undefined}
            zoomT={zoomT}
            aberrationT={L.isFoldedOptics ? aberrationT : undefined}
            act={act}
            onHover={onHover}
            onSelect={onSelect}
            sel={sel}
            maxSvgHeight={maxSvgHeight}
            useSideLayout={useSideLayout}
            fillAvailableHeight={fillAvailableHeight}
            minDiagramHeight={minDiagramHeight}
            headerHeight={headerHeight}
            compact={compact}
            flashVisible={flashVisible}
            flashKey={flashKey}
            flashFading={flashFading}
            showChromaticOverlay={overlays.showChromaticOverlay}
            showPetzvalOverlay={overlays.showPetzvalOverlay}
            onCloseChromaticOverlay={overlays.closeChromaticOverlay}
            onClosePetzvalOverlay={overlays.closePetzvalOverlay}
            onOpenChromaticOverlay={overlays.openChromaticOverlay}
            onOpenPetzvalOverlay={overlays.openPetzvalOverlay}
            imageSection={overlays.imageSection}
            analysisDrawerOpen={analysisDrawerOpen}
            onAnalysisDrawerToggle={adapters.onAnalysisDrawerToggle}
            analysisDrawerTab={analysisDrawerTab}
            onAnalysisTabChange={adapters.onAnalysisTabChange}
            isWide={isWide}
            analysisControls={analysisControls}
            zoomPanActive={zoomPanActive}
            onZoomPanToggle={onZoomPanToggle}
            zoomLevel={zoomHook.state.zoom}
            onZoomReset={zoomHook.reset}
            onZoomIn={zoomHook.zoomIn}
            onZoomOut={zoomHook.zoomOut}
            onPanBy={zoomHook.panBy}
            viewBoxOverride={zoomPanActive ? zoomHook.viewBox : undefined}
            isPanning={zoomHook.isPanning}
            onSvgWheel={zoomHook.handleWheel}
            onSvgPointerDown={zoomHook.handlePointerDown}
            onSvgPointerMove={zoomHook.handlePointerMove}
            onSvgPointerUp={zoomHook.handlePointerUp}
            onSvgTouchStart={zoomHook.handleTouchStart}
            onSvgTouchMove={zoomHook.handleTouchMove}
            onSvgTouchEnd={zoomHook.handleTouchEnd}
            showGroupMovement={groupMovementOpen}
            onGroupMovementClose={adapters.onGroupMovementClose}
            groupMovementContent={groupMovementContent}
            analysisContent={analysisContent}
            onOpenAsphericCompare={overlays.openAsphCompare}
          />

          {showControls && !zoomPanActive && (
            <DiagramControlPanel
              L={L}
              t={t}
              compact={compact}
              isWide={isWide}
              useSideLayout={useSideLayout}
              fillAvailableHeight={fillAvailableHeight && !minDiagramHeight}
              headerHeight={headerHeight}
              showSliders={showSliders}
              zoomT={zoomT}
              aberrationT={aberrationT}
              focusT={focusT}
              shiftMm={shiftMm}
              tiltDeg={tiltDeg}
              stopdownT={stopdownT}
              fNumber={fNumber}
              currentFOPEN={currentFOPEN}
              currentPhysStopSD={currentPhysStopSD}
              baseEPSD={baseEPSD}
              dynamicEFL={dynamicEFL}
              paraxialWorkingFNum={paraxialWorkingFNum}
              showEffectiveFocalLength={showEffectiveFocalLength}
              onToggleEffectiveFocalLength={toggleEffectiveFocalLength}
              showEffectiveAperture={showEffectiveAperture}
              onToggleEffectiveAperture={toggleEffectiveAperture}
              varReadouts={varReadouts}
              aberrationReadouts={aberrationReadouts}
              focusExpanded={focusExpanded}
              apertureExpanded={apertureExpanded}
              legendExpanded={legendExpanded}
              onZoomChange={adapters.onZoomChange}
              onAberrationChange={adapters.onAberrationChange}
              onFocusChange={adapters.onFocusChange}
              onStopdownChange={adapters.onStopdownChange}
              onShiftChange={adapters.onShiftChange}
              onTiltChange={adapters.onTiltChange}
              onFocusExpandedChange={adapters.onFocusExpandedChange}
              onApertureExpandedChange={adapters.onApertureExpandedChange}
              onLegendExpandedChange={adapters.onLegendExpandedChange}
              onSliderPointerUp={adapters.onSliderPointerUp}
              beginInteraction={beginInteraction}
              endInteraction={endInteraction}
              onChangeActivity={onChangeActivity}
              onOpenGroupMovement={adapters.onGroupMovementOpen}
              patentPositions={patentPositions}
              onPatentStationChange={adapters.onPatentStationChange}
              info={info}
              showOnAxis={showOnAxis}
              showOffAxis={showOffAxis}
              showChromatic={showChromatic}
              chromR={chromR}
              chromG={chromG}
              chromB={chromB}
              chromV={chromV}
              chromaticRayFanSpread={chromaticRayFanSpread ?? null}
              chromaticSpreadStale={chromaticSpreadStale}
              chromaticRayFanSpreads={chromaticRayFanSpreads}
              rayTracksF={rayTracksF}
              onOpenAbbeDiagram={overlays.openAbbeDiagram}
              onOpenAsphericCompare={overlays.openAsphCompare}
            />
          )}
        </div>
      </div>

      <LensDetailOverlays L={L} t={t} overlays={overlays} adapters={adapters} abbeShowGlassType={abbeShowGlassType} />
    </>
  );
}

const LensDetailOverlays = memo(function LensDetailOverlays({
  L,
  t,
  overlays,
  adapters,
  abbeShowGlassType,
}: LensDetailOverlaysProps) {
  return (
    <>
      {overlays.showAbbeDiagram && (
        <OverlayModal
          onClose={() => adapters.onGlassMapOpenChange(false)}
          theme={t}
          maxWidth={580}
          ariaLabel={msg("viewer.overlay.glassMap")}
        >
          <AbbeDiagram
            L={L}
            t={t}
            showGlassType={abbeShowGlassType}
            onToggleGlassType={() => adapters.onAbbeShowGlassTypeChange(!abbeShowGlassType)}
          />
        </OverlayModal>
      )}

      {overlays.asphCompareElementId !== null &&
        (() => {
          const targetInfo = L.elements.find((e) => e.id === overlays.asphCompareElementId);
          if (!targetInfo) return null;
          return (
            <OverlayModal
              onClose={overlays.closeAsphCompare}
              theme={t}
              maxWidth={760}
              ariaLabel={msg("viewer.overlay.asphere")}
            >
              <AsphericComparisonOverlay key={targetInfo.id} L={L} info={targetInfo} theme={t} />
            </OverlayModal>
          );
        })()}
    </>
  );
});
