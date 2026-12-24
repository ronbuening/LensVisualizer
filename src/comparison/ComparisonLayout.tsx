/**
 * Comparison layout — renders two LensDiagramPanel instances side-by-side
 * (desktop) or stacked (mobile) with a divider between them.
 */

import { createContext, memo, useContext, useMemo, useState, type ComponentProps } from "react";
import useMediaQuery from "../utils/useMediaQuery.js";
import LensDiagramPanel from "../components/layout/LensDiagramPanel.js";
import type { Theme } from "../types/theme.js";
import type { FocusPairResult, AperturePairResult, ZoomPairResult, MovementPairResult } from "./comparisonSliders.js";
import type { ComparisonLensesOk } from "./useComparisonMode.js";
import { simulatedStackIdentity } from "../utils/catalog/sensorStackCatalog.js";
import { lensSystemKey } from "../utils/catalog/teleconverterCatalog.js";
import type { ComparisonAnalysisStore } from "./analysis/comparisonAnalysisStore.js";
import type { PaneAnalysisFeed } from "../components/layout/lensDiagram/useAnalysisSession.js";

interface ComparisonLayoutProps {
  theme: Theme;
  isWide: boolean;
  lensKeyA: string;
  lensKeyB: string;
  externalSliderInteracting?: boolean;
  comparisonLenses?: ComparisonLensesOk;
  scaleRatios: { a: number; b: number } | null;
  maxHeaderHeight: number;
  onHeaderHeight: (panelId: string, height: number) => void;
  /** Where each pane publishes its analysis inputs for the desktop analysis workspace. */
  analysisStore?: ComparisonAnalysisStore;
}

interface PaneSliders {
  focusT: number;
  zoomT: number;
  stopdownT: number;
  shiftMm: number;
  tiltDeg: number;
  flashOverlay: boolean;
}

export const PaneASliderContext = createContext<PaneSliders | null>(null);
export const PaneBSliderContext = createContext<PaneSliders | null>(null);

function usePaneSliders(focusT = 0, zoomT = 0, stopdownT = 0, shiftMm = 0, tiltDeg = 0, flashOverlay: boolean) {
  return useMemo(
    () => ({ focusT, zoomT, stopdownT, shiftMm, tiltDeg, flashOverlay }),
    [focusT, zoomT, stopdownT, shiftMm, tiltDeg, flashOverlay],
  );
}

/** A shared slider can keep moving after one lens reaches the end of its travel. */
export function useComparisonPaneSliders(
  focus: FocusPairResult | null,
  aperture: AperturePairResult | null,
  zoom: ZoomPairResult | null,
  movement: MovementPairResult | null,
  flashPanel: string | null,
) {
  const a = usePaneSliders(
    focus?.focusA,
    zoom?.zoomA,
    aperture?.stopdownA,
    movement?.shiftA,
    movement?.tiltA,
    flashPanel === "a",
  );
  const b = usePaneSliders(
    focus?.focusB,
    zoom?.zoomB,
    aperture?.stopdownB,
    movement?.shiftB,
    movement?.tiltB,
    flashPanel === "b",
  );
  return { a, b };
}

/** Keyed by lens-plus-converter system so only the replaced pane loses its local disclosure choice. */
const ComparisonPane = memo(function ComparisonPane({
  defaultExpanded,
  ...props
}: ComponentProps<typeof LensDiagramPanel> & { defaultExpanded: boolean }) {
  const [expanded, setExpanded] = useState<boolean | null>(null);
  const sliders = useContext(props.panelId === "a" ? PaneASliderContext : PaneBSliderContext);
  const detailsExpanded = expanded ?? defaultExpanded;
  const comparisonDetails = useMemo(
    () => (props.fillAvailableHeight ? { expanded: detailsExpanded, onChange: setExpanded } : undefined),
    [props.fillAvailableHeight, detailsExpanded],
  );
  return <LensDiagramPanel {...props} {...sliders} comparisonDetails={comparisonDetails} />;
});

export default function ComparisonLayout({
  theme: t,
  isWide,
  lensKeyA,
  lensKeyB,
  externalSliderInteracting,
  comparisonLenses,
  scaleRatios,
  maxHeaderHeight,
  onHeaderHeight,
  analysisStore,
}: ComparisonLayoutProps) {
  const shortViewport = useMediaQuery("(max-height: 800px)", { ssrDefault: false, clientOnly: true });
  const maxSvgHeight = isWide ? "none" : "42vh";
  const minHeaderHeight = isWide && maxHeaderHeight > 0 ? maxHeaderHeight : undefined;
  /* Each pane's converter and camera are read from the lens they were built into, so pane identity follows the built
     system. */
  const teleconverterKeyA = comparisonLenses?.LA.attachedTeleconverter?.key ?? null;
  const teleconverterKeyB = comparisonLenses?.LB.attachedTeleconverter?.key ?? null;
  const sensorStackA = simulatedStackIdentity(comparisonLenses?.LA);
  const sensorStackB = simulatedStackIdentity(comparisonLenses?.LB);
  const publishFeeds = useMemo(
    () =>
      analysisStore && {
        a: (feed: PaneAnalysisFeed | null) => analysisStore.publish("a", feed),
        b: (feed: PaneAnalysisFeed | null) => analysisStore.publish("b", feed),
      },
    [analysisStore],
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: isWide ? "row" : "column",
        flex: isWide ? "1 1 0px" : undefined,
        minWidth: 0,
      }}
    >
      <div
        style={{
          flex: isWide ? "0 0 50%" : "none",
          boxSizing: "border-box",
          borderRight: isWide ? `1px solid ${t.panelDivider}` : "none",
          borderBottom: !isWide ? `1px solid ${t.panelDivider}` : "none",
          minWidth: 0,
          display: isWide ? "flex" : undefined,
          flexDirection: "column",
        }}
      >
        <ComparisonPane
          key={lensSystemKey(lensKeyA, teleconverterKeyA, sensorStackA)}
          defaultExpanded={!shortViewport}
          minDiagramHeight={isWide ? 280 : undefined}
          lensKey={lensKeyA}
          teleconverterKey={teleconverterKeyA}
          sensorStack={sensorStackA}
          runtimeLens={comparisonLenses?.LA}
          externalSliderInteracting={externalSliderInteracting}
          scaleRatio={scaleRatios?.a ?? null}
          panelId="a"
          compact={true}
          showControls={true}
          showSliders={false}
          maxSvgHeight={maxSvgHeight}
          onHeaderHeight={onHeaderHeight}
          minHeaderHeight={minHeaderHeight}
          fillAvailableHeight={isWide}
          sharedAnalysisControls
          onAnalysisFeed={publishFeeds?.a}
        />
      </div>
      <div
        style={{
          flex: isWide ? "0 0 50%" : "none",
          boxSizing: "border-box",
          minWidth: 0,
          display: isWide ? "flex" : undefined,
          flexDirection: "column",
        }}
      >
        <ComparisonPane
          key={lensSystemKey(lensKeyB, teleconverterKeyB, sensorStackB)}
          defaultExpanded={!shortViewport}
          minDiagramHeight={isWide ? 280 : undefined}
          lensKey={lensKeyB}
          teleconverterKey={teleconverterKeyB}
          sensorStack={sensorStackB}
          runtimeLens={comparisonLenses?.LB}
          externalSliderInteracting={externalSliderInteracting}
          scaleRatio={scaleRatios?.b ?? null}
          panelId="b"
          compact={true}
          showControls={true}
          showSliders={false}
          maxSvgHeight={maxSvgHeight}
          onHeaderHeight={onHeaderHeight}
          minHeaderHeight={minHeaderHeight}
          fillAvailableHeight={isWide}
          sharedAnalysisControls
          onAnalysisFeed={publishFeeds?.b}
        />
      </div>
    </div>
  );
}
