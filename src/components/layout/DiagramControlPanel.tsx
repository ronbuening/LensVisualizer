/**
 * DiagramControlPanel — Renders the control panel section of LensDiagramPanel:
 * slider controls (DiagramControls) and inspector/legend display.
 *
 * Handles responsive layout switching between side-by-side and stacked modes.
 */

import { memo } from "react";
import type { InteractionSignal } from "../hooks/useInteractionSignal.js";
import DiagramControls from "../controls/DiagramControls.js";
import ElementInspectorContent from "../display/ElementInspector.js";
import DiagramLegendContent from "../display/DiagramLegend.js";
import type {
  RuntimeLens,
  ElementData,
  ChromaticRayFanSpread,
  ChromaticRayFanSpreadByAxis,
} from "../../types/optics.js";
import type { Theme } from "../../types/theme.js";
import type { ParaxialWorkingFNumberResult } from "../../optics/optics.js";
import type { OffAxisMode } from "../../types/state.js";
import type { GroupMovementMode } from "../../types/groupMovement.js";

const ElementInspector = memo(ElementInspectorContent);
const DiagramLegend = memo(DiagramLegendContent);

interface VarReadout {
  label: string;
  val: string;
}

interface DiagramControlPanelProps extends Omit<InteractionSignal, "interacting"> {
  L: RuntimeLens;
  t: Theme;
  compact: boolean;
  isWide: boolean;
  useSideLayout: boolean;
  fillAvailableHeight?: boolean;
  headerHeight: number;
  showSliders: boolean;
  zoomT: number;
  aberrationT: number;
  focusT: number;
  shiftMm: number;
  tiltDeg: number;
  stopdownT: number;
  fNumber: number;
  currentFOPEN: number;
  currentPhysStopSD: number;
  baseEPSD: number;
  dynamicEFL: number;
  paraxialWorkingFNum: ParaxialWorkingFNumberResult;
  showEffectiveFocalLength: boolean;
  onToggleEffectiveFocalLength: () => void;
  showEffectiveAperture: boolean;
  onToggleEffectiveAperture: () => void;
  varReadouts: VarReadout[];
  aberrationReadouts: VarReadout[];
  focusExpanded: boolean;
  apertureExpanded: boolean;
  legendExpanded: boolean;
  onZoomChange: (v: number, focusT?: number) => void;
  onAberrationChange: (v: number) => void;
  onFocusChange: (v: number) => void;
  onStopdownChange: (v: number) => void;
  onShiftChange: (v: number) => void;
  onTiltChange: (v: number) => void;
  onFocusExpandedChange: (v: boolean) => void;
  onApertureExpandedChange: (v: boolean) => void;
  onLegendExpandedChange: (v: boolean) => void;
  onSliderPointerUp: () => void;
  onOpenGroupMovement?: (mode: GroupMovementMode) => void;
  patentPositions?: boolean;
  onPatentStationChange?: (zoomT: number, focusT: number) => void;
  info: ElementData | null;
  showOnAxis: boolean;
  showOffAxis: OffAxisMode;
  showChromatic: boolean;
  chromR: boolean;
  chromG: boolean;
  chromB: boolean;
  chromV: boolean;
  chromaticSpreadStale?: boolean;
  chromaticRayFanSpread: ChromaticRayFanSpread | null;
  chromaticRayFanSpreads?: ChromaticRayFanSpreadByAxis;
  rayTracksF: boolean;
  onOpenAbbeDiagram: () => void;
  onOpenAsphericCompare?: (eid: number) => void;
}

export default function DiagramControlPanel({
  L,
  t,
  compact,
  isWide,
  useSideLayout,
  fillAvailableHeight = false,
  headerHeight,
  showSliders,
  zoomT,
  aberrationT,
  focusT,
  shiftMm,
  tiltDeg,
  stopdownT,
  fNumber,
  currentFOPEN,
  currentPhysStopSD,
  baseEPSD,
  dynamicEFL,
  paraxialWorkingFNum,
  showEffectiveFocalLength,
  onToggleEffectiveFocalLength,
  showEffectiveAperture,
  onToggleEffectiveAperture,
  varReadouts,
  aberrationReadouts,
  focusExpanded,
  apertureExpanded,
  legendExpanded,
  onZoomChange,
  onAberrationChange,
  onFocusChange,
  onStopdownChange,
  onShiftChange,
  onTiltChange,
  onFocusExpandedChange,
  onApertureExpandedChange,
  onLegendExpandedChange,
  onSliderPointerUp,
  beginInteraction,
  endInteraction,
  onChangeActivity,
  onOpenGroupMovement,
  patentPositions,
  onPatentStationChange,
  info,
  showOnAxis,
  showOffAxis,
  showChromatic,
  chromR,
  chromG,
  chromB,
  chromV,
  chromaticSpreadStale,
  chromaticRayFanSpread,
  chromaticRayFanSpreads,
  rayTracksF,
  onOpenAbbeDiagram,
  onOpenAsphericCompare,
}: DiagramControlPanelProps) {
  const legendVisible = isWide || legendExpanded;
  const showChromaticReadouts = legendVisible && showChromatic;
  return (
    <div
      style={
        useSideLayout
          ? {
              flex: "0 0 340px",
              borderLeft: `1px solid ${t.panelBorder}`,
              overflowY: "auto",
              height: fillAvailableHeight ? "100%" : undefined,
              minHeight: fillAvailableHeight ? 0 : undefined,
              maxHeight: fillAvailableHeight ? "none" : `calc(100vh - ${headerHeight}px - 20px)`,
              display: "flex",
              flexDirection: "column",
              background: t.panelBg,
              transition: "background 0.3s,border-color 0.3s",
            }
          : {
              display: "flex",
              flex: fillAvailableHeight ? "0 0 auto" : undefined,
              borderTop: `1px solid ${t.panelBorder}`,
              background: t.panelBg,
              flexWrap: "wrap",
              maxHeight: fillAvailableHeight ? "42%" : undefined,
              overflowY: fillAvailableHeight ? "auto" : undefined,
              transition: "background 0.3s,border-color 0.3s",
            }
      }
    >
      {showSliders && (
        <DiagramControls
          L={L}
          t={t}
          compact={compact}
          useSideLayout={useSideLayout}
          zoomT={zoomT}
          onZoomChange={onZoomChange}
          aberrationT={aberrationT}
          onAberrationChange={onAberrationChange}
          focusT={focusT}
          onFocusChange={onFocusChange}
          shiftMm={shiftMm}
          tiltDeg={tiltDeg}
          onShiftChange={onShiftChange}
          onTiltChange={onTiltChange}
          focusExpanded={focusExpanded}
          onFocusExpandedChange={onFocusExpandedChange}
          varReadouts={varReadouts}
          aberrationReadouts={aberrationReadouts}
          stopdownT={stopdownT}
          onStopdownChange={onStopdownChange}
          fNumber={fNumber}
          currentFOPEN={currentFOPEN}
          currentPhysStopSD={currentPhysStopSD}
          baseEPSD={baseEPSD}
          dynamicEFL={dynamicEFL}
          paraxialWorkingFNum={paraxialWorkingFNum}
          showEffectiveFocalLength={showEffectiveFocalLength}
          onToggleEffectiveFocalLength={onToggleEffectiveFocalLength}
          showEffectiveAperture={showEffectiveAperture}
          onToggleEffectiveAperture={onToggleEffectiveAperture}
          apertureExpanded={apertureExpanded}
          onApertureExpandedChange={onApertureExpandedChange}
          onSliderPointerUp={onSliderPointerUp}
          beginInteraction={beginInteraction}
          endInteraction={endInteraction}
          onChangeActivity={onChangeActivity}
          onOpenGroupMovement={onOpenGroupMovement}
          patentPositions={patentPositions}
          onPatentStationChange={onPatentStationChange}
        />
      )}

      <div
        style={{
          flex: useSideLayout ? 1 : "1 1 360px",
          padding: compact ? "10px 14px" : "14px 22px",
          minHeight: compact ? 100 : !isWide && !info && !legendExpanded ? 40 : 125,
          transition: "background 0.2s",
          background: info ? t.infoBgActive : t.infoBgIdle,
        }}
      >
        {info ? (
          <ElementInspector
            info={info}
            L={L}
            t={t}
            showChromatic={showChromatic}
            onOpenAsphericCompare={onOpenAsphericCompare}
          />
        ) : (
          <DiagramLegend
            L={L}
            t={t}
            isWide={isWide}
            zoomT={legendVisible && L.isZoom && showOffAxis !== "off" ? zoomT : 0}
            focusT={legendVisible && showOffAxis !== "off" ? focusT : 0}
            aberrationT={legendVisible && showOffAxis !== "off" ? aberrationT : 0}
            showOnAxis={showOnAxis}
            showOffAxis={showOffAxis}
            showChromatic={showChromatic}
            chromR={chromR}
            chromG={chromG}
            chromB={chromB}
            chromV={chromV}
            chromaticSpreadStale={chromaticSpreadStale}
            chromaticRayFanSpread={showChromaticReadouts ? chromaticRayFanSpread : null}
            chromaticRayFanSpreads={showChromaticReadouts ? chromaticRayFanSpreads : undefined}
            rayTracksF={rayTracksF}
            legendExpanded={legendExpanded}
            onLegendExpandedChange={onLegendExpandedChange}
            onOpenAbbeDiagram={onOpenAbbeDiagram}
          />
        )}
      </div>
    </div>
  );
}
