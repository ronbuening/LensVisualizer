/** A tab's single-lens body once per lens, in one aligned row: how a tab compares before it has a layout of its own. */
import type { ReactNode } from "react";
import { AnalysisSessionContent } from "../../components/layout/lensDiagram/AnalysisDrawerContent.js";
import type { ComparisonLensColumn, ComparisonTabProps } from "./comparisonTabs.js";
import ComparisonTabFrame from "./ComparisonTabFrame.js";

interface FallbackComparisonProps extends ComparisonTabProps {
  /** Settings or a note that apply to both lenses, shown once above them. */
  controls?: ReactNode;
}

export default function FallbackComparison({
  a,
  b,
  activeTab,
  t,
  aberrationsExpanded,
  onAberrationsExpandedChange,
  controls,
}: FallbackComparisonProps) {
  const cell = (column: ComparisonLensColumn) => (
    <AnalysisSessionContent
      session={column.session}
      activeTab={activeTab}
      t={t}
      aberrationsExpanded={aberrationsExpanded}
      onAberrationsExpandedChange={onAberrationsExpandedChange}
      showHeldBadge={false}
    />
  );
  return (
    <ComparisonTabFrame t={t} a={a} b={b} controls={controls} rows={[{ id: activeTab, a: cell(a), b: cell(b) }]} />
  );
}
