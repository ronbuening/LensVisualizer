/**
 * ComparisonAnalysisPanel — the desktop comparison analysis workspace.
 *
 * Replaces both diagrams while analysis is open: one tab strip, then one scroller with lens A and lens B in
 * aligned columns. Each lens's inputs come from the feed its (undrawn) pane publishes, so the lens state has a
 * single source and the pane's analysis worker stays warm.
 */

import { useEffect } from "react";
import AnalysisDock from "../../components/layout/lensDiagram/AnalysisDock.js";
import { AnalysisSessionContent } from "../../components/layout/lensDiagram/AnalysisDrawerContent.js";
import { analysisTabsForLens } from "../../components/layout/lensDiagram/analysisTabs.js";
import useAnalysisSession, { type PaneAnalysisFeed } from "../../components/layout/lensDiagram/useAnalysisSession.js";
import useDispatchAdapters from "../../components/hooks/useDispatchAdapters.js";
import { usePanelCtx } from "../../utils/state/LensContext.js";
import { headerStrip, toggleBtn, toggleGroup } from "../../utils/style/styles.js";
import type { RuntimeLens } from "../../types/optics.js";
import { ANALYSIS_PRESENTATIONS, type AnalysisPresentation, type AnalysisTabId } from "../../types/state.js";
import type { Theme } from "../../types/theme.js";
import { usePaneAnalysisFeed, type ComparisonAnalysisStore } from "./comparisonAnalysisStore.js";
import { COMPARISON_TABS, type ComparisonTabProps } from "./comparisonTabs.js";
import ComparisonTabFrame from "./ComparisonTabFrame.js";

const PRESENTATION_LABELS: Record<AnalysisPresentation, string> = { side: "Side by side", overlay: "Overlay" };

interface ComparisonAnalysisPanelProps {
  theme: Theme;
  LA: RuntimeLens;
  LB: RuntimeLens;
  store: ComparisonAnalysisStore;
  /** A shared slider is being dragged; main-thread tabs hold both lenses until it stops. */
  sliderInteracting: boolean;
}

export default function ComparisonAnalysisPanel({
  theme: t,
  LA,
  LB,
  store,
  sliderInteracting,
}: ComparisonAnalysisPanelProps) {
  const { analysisDrawerTab, analysisPresentation, aberrationsExpanded } = usePanelCtx();
  const {
    onAnalysisTabChange,
    onAnalysisPresentationChange,
    onAnalysisDrawerToggle,
    onZoomPanToggle,
    onAberrationsExpandedChange,
  } = useDispatchAdapters();
  const overlayOffered = COMPARISON_TABS[analysisDrawerTab]?.overlay ?? false;
  /* The choice is kept while a tab without an overlay is open, so returning to MTF restores it. */
  const presentation: AnalysisPresentation = overlayOffered ? analysisPresentation : "side";
  const feedA = usePaneAnalysisFeed(store, "a");
  const feedB = usePaneAnalysisFeed(store, "b");
  const tabs = analysisTabsForLens(LA, LB);
  const activeLabel = tabs.find((tab) => tab.id === analysisDrawerTab)?.label ?? analysisDrawerTab;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      // A chart or menu that used Escape for itself (its crosshair, its popup) keeps the workspace open.
      if (event.key === "Escape" && !event.defaultPrevented) onAnalysisDrawerToggle(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onAnalysisDrawerToggle]);

  return (
    <section
      aria-label={`${activeLabel} comparison analysis`}
      style={{
        flex: "1 1 0",
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        background: t.panelBg,
        color: t.body,
      }}
    >
      <div
        style={{
          ...headerStrip(t, { padding: "8px 12px" }),
          flex: "0 0 auto",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <AnalysisDock
          tabs={tabs}
          activeTab={analysisDrawerTab}
          drawerOpen={true}
          onAnalysisTabChange={onAnalysisTabChange}
          onAnalysisDrawerToggle={onAnalysisDrawerToggle}
          onZoomPanToggle={onZoomPanToggle}
          t={t}
          variant="strip"
        />
        <div
          role="group"
          aria-label="Presentation"
          title={overlayOffered ? undefined : "This tab compares side by side only."}
          style={{ ...toggleGroup(t), flex: "0 0 auto", opacity: overlayOffered ? 1 : 0.5 }}
        >
          {ANALYSIS_PRESENTATIONS.map((option, index) => (
            <button
              key={option}
              type="button"
              aria-pressed={presentation === option}
              disabled={!overlayOffered}
              onClick={() => onAnalysisPresentationChange(option)}
              style={{
                ...toggleBtn(t, presentation === option, {
                  hasRightBorder: index < ANALYSIS_PRESENTATIONS.length - 1,
                  padding: "0 10px",
                }),
                height: 32,
                whiteSpace: "nowrap",
                cursor: overlayOffered ? "pointer" : "default",
              }}
            >
              {PRESENTATION_LABELS[option]}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="Close analysis"
          onClick={() => onAnalysisDrawerToggle(false)}
          style={{
            flex: "0 0 auto",
            width: 34,
            height: 34,
            borderRadius: 8,
            border: `1px solid ${t.toggleBorder}`,
            background: t.toggleBg,
            color: t.muted,
            cursor: "pointer",
            fontFamily: "inherit",
            fontSize: 16,
            lineHeight: 1,
          }}
        >
          ×
        </button>
      </div>
      {feedA && feedB ? (
        <ComparisonAnalysisBody
          feedA={feedA}
          feedB={feedB}
          activeTab={analysisDrawerTab}
          presentation={presentation}
          t={t}
          sliderInteracting={sliderInteracting}
          aberrationsExpanded={aberrationsExpanded}
          onAberrationsExpandedChange={onAberrationsExpandedChange}
        />
      ) : (
        /* One commit at most: the panes publish in the effect that follows the render that hid them. */
        <div aria-busy="true" style={{ flex: "1 1 0", minHeight: 0 }} />
      )}
    </section>
  );
}

/** Both sessions live here, above any per-tab presentation, so switching presentation never restarts a lens. */
export function ComparisonAnalysisBody({
  feedA,
  feedB,
  activeTab,
  presentation,
  t,
  sliderInteracting,
  aberrationsExpanded,
  onAberrationsExpandedChange,
}: {
  feedA: PaneAnalysisFeed;
  feedB: PaneAnalysisFeed;
  activeTab: AnalysisTabId;
  presentation: AnalysisPresentation;
  t: Theme;
  sliderInteracting: boolean;
  aberrationsExpanded: boolean;
  onAberrationsExpandedChange: (expanded: boolean) => void;
}) {
  const sessionA = useAnalysisSession(feedA, activeTab, sliderInteracting);
  const sessionB = useAnalysisSession(feedB, activeTab, sliderInteracting);
  const Body = COMPARISON_TABS[activeTab]?.Body ?? FallbackComparisonBody;
  return (
    <Body
      a={{ side: "a", feed: feedA, session: sessionA }}
      b={{ side: "b", feed: feedB, session: sessionB }}
      activeTab={activeTab}
      presentation={presentation}
      t={t}
      aberrationsExpanded={aberrationsExpanded}
      onAberrationsExpandedChange={onAberrationsExpandedChange}
    />
  );
}

/** A tab not yet converted for comparison: its single-lens body once per lens, in one aligned row. */
function FallbackComparisonBody({
  a,
  b,
  activeTab,
  t,
  aberrationsExpanded,
  onAberrationsExpandedChange,
}: ComparisonTabProps) {
  const cell = (column: ComparisonTabProps["a"]) => (
    <AnalysisSessionContent
      session={column.session}
      activeTab={activeTab}
      t={t}
      aberrationsExpanded={aberrationsExpanded}
      onAberrationsExpandedChange={onAberrationsExpandedChange}
      showHeldBadge={false}
    />
  );
  return <ComparisonTabFrame t={t} a={a} b={b} rows={[{ id: activeTab, a: cell(a), b: cell(b) }]} />;
}
