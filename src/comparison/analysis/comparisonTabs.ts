/**
 * Comparison tab registry — tabs that render both lenses themselves in the shared analysis workspace.
 *
 * A tab without an entry falls back to its single-lens renderer once per lens, side by side in the aligned frame,
 * so tabs convert one at a time (`COMPARISON_ANALYSIS_PLAN.md`).
 */

import type { ComponentType } from "react";
import type { AnalysisSession, PaneAnalysisFeed } from "../../components/layout/lensDiagram/useAnalysisSession.js";
import type { AnalysisTabId } from "../../types/state.js";
import type { Theme } from "../../types/theme.js";
import type { ComparisonSide } from "./comparisonAnalysisStore.js";
import MtfComparison from "./MtfComparison.js";

export interface ComparisonLensColumn {
  side: ComparisonSide;
  feed: PaneAnalysisFeed;
  session: AnalysisSession;
}

export interface ComparisonTabProps {
  a: ComparisonLensColumn;
  b: ComparisonLensColumn;
  activeTab: AnalysisTabId;
  t: Theme;
  aberrationsExpanded: boolean;
  onAberrationsExpandedChange: (expanded: boolean) => void;
}

export interface ComparisonTabDefinition {
  Body: ComponentType<ComparisonTabProps>;
}

export const COMPARISON_TABS: Partial<Record<AnalysisTabId, ComparisonTabDefinition>> = {
  mtf: { Body: MtfComparison },
};
