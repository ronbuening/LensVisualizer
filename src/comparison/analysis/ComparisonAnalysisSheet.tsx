/**
 * ComparisonAnalysisSheet — comparison analysis on a narrow screen.
 *
 * The two diagrams stay live above one bottom sheet: a scrolling tab strip, an A | B | Both choice, one scroller for
 * the tab, and the shared sliders in a footer that folds down to a one-line readout. Both shows the overlay where
 * the tab has one and lens A's sections above lens B's where it does not.
 */

import { useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { tabScrollDelta } from "../../components/layout/AnalysisDrawer.js";
import AnalysisDock from "../../components/layout/lensDiagram/AnalysisDock.js";
import { analysisTabsForLens } from "../../components/layout/lensDiagram/analysisTabs.js";
import useDispatchAdapters from "../../components/hooks/useDispatchAdapters.js";
import { formatDist, formatFNumber } from "../../optics/optics.js";
import { usePanelCtx } from "../../utils/state/LensContext.js";
import { headerStrip, toggleBtn, toggleGroup } from "../../utils/style/styles.js";
import type { RuntimeLens } from "../../types/optics.js";
import type { AnalysisPresentation } from "../../types/state.js";
import type { Theme } from "../../types/theme.js";
import { msg } from "../../i18n/viewerMsg.js";
import { ComparisonSliderContext } from "../ComparisonContent.js";
import { ComparisonAnalysisBody } from "./ComparisonAnalysisPanel.js";
import { usePaneAnalysisFeed, type ComparisonAnalysisStore } from "./comparisonAnalysisStore.js";
import { COMPARISON_TABS } from "./comparisonTabs.js";
import { ComparisonFrameLayoutContext, type ComparisonFrameLayout } from "./ComparisonTabFrame.js";

/** Share of the viewport the sheet covers; the page behind keeps the same space free below the diagrams. */
export const COMPARISON_SHEET_HEIGHT = "62vh";

type SheetView = "a" | "b" | "both";
const VIEWS: ReadonlyArray<[SheetView, string]> = [
  ["a", "A"],
  ["b", "B"],
  ["both", msg("compare.both")],
];

interface ComparisonAnalysisSheetProps {
  theme: Theme;
  LA: RuntimeLens;
  LB: RuntimeLens;
  store: ComparisonAnalysisStore;
  sliderInteracting: boolean;
  /** The shared slider bar, shown in the footer while it is unfolded. */
  sliders: ReactNode;
}

export default function ComparisonAnalysisSheet({
  theme: t,
  LA,
  LB,
  store,
  sliderInteracting,
  sliders,
}: ComparisonAnalysisSheetProps) {
  const { analysisDrawerTab, aberrationsExpanded } = usePanelCtx();
  const { onAnalysisTabChange, onAnalysisDrawerToggle, onZoomPanToggle, onAberrationsExpandedChange } =
    useDispatchAdapters();
  const feedA = usePaneAnalysisFeed(store, "a");
  const feedB = usePaneAnalysisFeed(store, "b");
  /* Which lenses are shown, and whether the sliders are unfolded, are this visit's choices, not shared state. */
  const [view, setView] = useState<SheetView>("both");
  const [slidersOpen, setSlidersOpen] = useState(false);
  const tabStripRef = useRef<HTMLDivElement>(null);
  const sliderState = useContext(ComparisonSliderContext);
  const tabs = analysisTabsForLens(LA, LB);
  const activeLabel = tabs.find((tab) => tab.id === analysisDrawerTab)?.label ?? analysisDrawerTab;
  const presentation: AnalysisPresentation =
    view === "both" && COMPARISON_TABS[analysisDrawerTab]?.overlay ? "overlay" : "side";
  const layout: ComparisonFrameLayout = view === "both" ? "stacked" : view;
  const divider = `1px solid ${t.panelDivider}`;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) onAnalysisDrawerToggle(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onAnalysisDrawerToggle]);

  /* Keep the active tab in view: a deep link or a tap can select a tab beyond the strip's visible part. */
  useLayoutEffect(() => {
    const strip = tabStripRef.current;
    const tab = strip?.querySelector('button[aria-pressed="true"]');
    if (!strip || !tab) return;
    strip.scrollLeft += tabScrollDelta(strip.getBoundingClientRect(), tab.getBoundingClientRect());
  }, [analysisDrawerTab]);

  const readout = sliderState
    ? [
        `A ${formatDist(sliderState.focusPair.focusA, LA, sliderState.zoomPair?.zoomA)} · f/${formatFNumber(sliderState.aperturePair.fNumberA)}`,
        `B ${formatDist(sliderState.focusPair.focusB, LB, sliderState.zoomPair?.zoomB)} · f/${formatFNumber(sliderState.aperturePair.fNumberB)}`,
      ].join("   ")
    : "";

  return (
    <section
      aria-label={msg("compare.panel", { tab: activeLabel })}
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        height: COMPARISON_SHEET_HEIGHT,
        zIndex: 20,
        display: "flex",
        flexDirection: "column",
        background: t.panelBg,
        color: t.body,
        borderTop: `1px solid ${t.panelBorder}`,
        boxShadow: "0 -6px 18px rgba(0, 0, 0, 0.18)",
      }}
    >
      <div
        style={{
          ...headerStrip(t, { padding: "6px 8px" }),
          flex: "0 0 auto",
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <div ref={tabStripRef} style={{ flex: "1 1 auto", minWidth: 0, overflowX: "auto" }}>
          <AnalysisDock
            tabs={tabs}
            activeTab={analysisDrawerTab}
            drawerOpen={true}
            onAnalysisTabChange={onAnalysisTabChange}
            onAnalysisDrawerToggle={onAnalysisDrawerToggle}
            onZoomPanToggle={onZoomPanToggle}
            t={t}
            variant="strip"
            minTabWidth={96}
          />
        </div>
        <button
          type="button"
          aria-label={msg("compare.close")}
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
      <div style={{ flex: "0 0 auto", padding: "6px 8px", borderBottom: divider }}>
        <div role="group" aria-label={msg("compare.lensesShown")} style={toggleGroup(t)}>
          {VIEWS.map(([option, label], index) => (
            <button
              key={option}
              type="button"
              aria-pressed={view === option}
              onClick={() => setView(option)}
              style={{
                ...toggleBtn(t, view === option, { hasRightBorder: index < VIEWS.length - 1, padding: "0 10px" }),
                height: 30,
                fontSize: 11,
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {feedA && feedB ? (
        <ComparisonFrameLayoutContext value={layout}>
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
        </ComparisonFrameLayoutContext>
      ) : (
        <div aria-busy="true" style={{ flex: "1 1 0", minHeight: 0 }} />
      )}
      <div style={{ flex: "0 0 auto", maxHeight: "50%", overflowY: "auto", borderTop: divider }}>
        <button
          type="button"
          aria-expanded={slidersOpen}
          onClick={() => setSlidersOpen((open) => !open)}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 12px",
            border: "none",
            background: t.headerBgColor,
            color: t.value,
            cursor: "pointer",
            font: "inherit",
            fontSize: 11,
            textAlign: "left",
          }}
        >
          <span style={{ color: t.muted, letterSpacing: "0.08em" }}>{msg("viewer.positions.sliders")}</span>
          <span
            style={{ flex: "1 1 auto", minWidth: 0, whiteSpace: "pre", overflow: "hidden", textOverflow: "ellipsis" }}
          >
            {readout}
          </span>
          <span aria-hidden="true">{slidersOpen ? "▾" : "▴"}</span>
        </button>
        {slidersOpen ? sliders : null}
      </div>
    </section>
  );
}
