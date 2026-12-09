/**
 * Comparison tab registry — tabs that render both lenses themselves in the shared analysis workspace.
 *
 * A tab without an entry falls back to its single-lens renderer once per lens, side by side in the aligned frame,
 * so tabs convert one at a time (`COMPARISON_ANALYSIS_PLAN.md`).
 */

import type { ComponentType } from "react";
import type { AnalysisSession, PaneAnalysisFeed } from "../../components/layout/lensDiagram/useAnalysisSession.js";
import type { AnalysisPresentation, AnalysisTabId } from "../../types/state.js";
import type { Theme } from "../../types/theme.js";
import type { ComparisonSide } from "./comparisonAnalysisStore.js";
import MtfComparison from "./MtfComparison.js";
import SummaryComparison from "./SummaryComparison.js";
import {
  AberrationsComparison,
  BreathingComparison,
  ChromaticComparison,
  ComaComparison,
  DistortionComparison,
  PupilComparison,
  VignettingComparison,
} from "./tabComparisons.js";

export interface ComparisonLensColumn {
  side: ComparisonSide;
  feed: PaneAnalysisFeed;
  session: AnalysisSession;
}

export interface ComparisonTabProps {
  a: ComparisonLensColumn;
  b: ComparisonLensColumn;
  activeTab: AnalysisTabId;
  /** Always "side" for a tab that has no overlay. */
  presentation: AnalysisPresentation;
  t: Theme;
  aberrationsExpanded: boolean;
  onAberrationsExpandedChange: (expanded: boolean) => void;
}

export interface ComparisonTabDefinition {
  Body: ComponentType<ComparisonTabProps>;
  /** The body can draw both lenses on one chart; the workspace offers the Overlay presentation for it. */
  overlay: boolean;
}

export const COMPARISON_TABS: Partial<Record<AnalysisTabId, ComparisonTabDefinition>> = {
  summary: { Body: SummaryComparison, overlay: false },
  aberrations: { Body: AberrationsComparison, overlay: true },
  chromatic: { Body: ChromaticComparison, overlay: true },
  coma: { Body: ComaComparison, overlay: false },
  mtf: { Body: MtfComparison, overlay: true },
  distortion: { Body: DistortionComparison, overlay: true },
  breathing: { Body: BreathingComparison, overlay: true },
  vignetting: { Body: VignettingComparison, overlay: true },
  pupils: { Body: PupilComparison, overlay: true },
};
