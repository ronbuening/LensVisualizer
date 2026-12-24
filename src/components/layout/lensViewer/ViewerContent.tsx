/**
 * ViewerContent — main content switch for LensViewer.
 *
 * Routes between the comparison experience and the single-lens layout while
 * keeping LensViewer itself centered on orchestration rather than JSX branching.
 */

import ComparisonContent from "../../../comparison/ComparisonContent.js";
import SingleLensContent from "../SingleLensContent.js";
import type { ComparisonLensesResult } from "../../../comparison/useComparisonMode.js";
import type { Theme } from "../../../types/theme.js";
import type { DesktopView, LensAction, MobileView } from "../../../types/state.js";
import { memo, type Dispatch } from "react";

interface ViewerContentProps {
  theme: Theme;
  isWide: boolean;
  comparing: boolean;
  lensKeyA: string;
  lensKeyB: string;
  diagramLensKey: string;
  /** Converter mounted on the single-lens diagram; null = bare lens. */
  teleconverterKey: string | null;
  /** Sensor-stack selection of the single-lens diagram; null = source prescription. */
  sensorStack: string | null;
  comparisonLenses: ComparisonLensesResult;
  scaleRatios: { a: number; b: number } | null;
  maxHeaderHeight: number;
  onHeaderHeight: (panelId: string, height: number) => void;
  dispatch: Dispatch<LensAction>;
  showEffectiveFocalLength: boolean;
  showEffectiveAperture: boolean;
  effectiveDesktopView: DesktopView;
  showDesktopToggle: boolean;
  mobileView: MobileView;
  markdown: string | null | undefined;
}

function ViewerContent({
  theme: t,
  isWide,
  comparing,
  lensKeyA,
  lensKeyB,
  diagramLensKey,
  teleconverterKey,
  sensorStack,
  comparisonLenses,
  scaleRatios,
  maxHeaderHeight,
  onHeaderHeight,
  dispatch,
  showEffectiveFocalLength,
  showEffectiveAperture,
  effectiveDesktopView,
  showDesktopToggle,
  mobileView,
  markdown,
}: ViewerContentProps) {
  if (comparing) {
    return (
      <ComparisonContent
        theme={t}
        isWide={isWide}
        lensKeyA={lensKeyA}
        lensKeyB={lensKeyB}
        comparisonLenses={comparisonLenses}
        scaleRatios={scaleRatios}
        maxHeaderHeight={maxHeaderHeight}
        onHeaderHeight={onHeaderHeight}
        dispatch={dispatch}
        showEffectiveFocalLength={showEffectiveFocalLength}
        showEffectiveAperture={showEffectiveAperture}
      />
    );
  }

  return (
    <SingleLensContent
      theme={t}
      isWide={isWide}
      effectiveDesktopView={effectiveDesktopView}
      showDesktopToggle={showDesktopToggle}
      mobileView={mobileView}
      lensKey={diagramLensKey}
      teleconverterKey={teleconverterKey}
      sensorStack={sensorStack}
      markdown={markdown}
    />
  );
}

export default memo(ViewerContent);
