/**
 * ComparisonContent — Renders the full comparison-mode content area.
 *
 * Includes error display, ComparisonLayout (side-by-side panels),
 * SharedAnalysisDock (desktop analysis/zoom launcher for both panes),
 * and SharedSlidersBar (unified slider controls). While analysis is open on
 * desktop, ComparisonAnalysisPanel takes the diagrams' place and the sliders
 * stay pinned beneath it. On a narrow screen the diagrams stay in view and
 * ComparisonAnalysisSheet opens over the bottom of the page, sliders included.
 */

import { createContext, useContext, useState, type Dispatch } from "react";
import ComparisonLayout from "./ComparisonLayout.js";
import SharedSlidersBar from "./SharedSlidersBar.js";
import SharedAnalysisDock from "./SharedAnalysisDock.js";
import { msg } from "../i18n/viewerMsg.js";
import ComparisonAnalysisPanel from "./analysis/ComparisonAnalysisPanel.js";
import ComparisonAnalysisSheet, { COMPARISON_SHEET_HEIGHT } from "./analysis/ComparisonAnalysisSheet.js";
import { createComparisonAnalysisStore } from "./analysis/comparisonAnalysisStore.js";
import { analysisWorkspaceOpen } from "../components/layout/lensDiagram/panelModel.js";
import { usePanelCtx } from "../utils/state/LensContext.js";
import { isComparisonOk, type ComparisonLensesOk, type ComparisonLensesResult } from "./useComparisonMode.js";
import { comparisonFocusAfterZoom } from "./comparisonSliders.js";
import { SET_SHARED_ZOOM_T } from "./comparisonReducer.js";
import { SET_GROUP_MOVEMENT } from "../utils/state/lensReducer.js";
import { ErrorDisplay } from "../components/errors/ErrorBoundary.js";
import type { FocusPairResult, AperturePairResult, ZoomPairResult, MovementPairResult } from "./comparisonSliders.js";
import type { Theme } from "../types/theme.js";
import type { LensAction, SharedSlidersSlice } from "../types/state.js";
import useComparisonDisplayValues from "./useComparisonDisplayValues.js";

interface ComparisonContentProps {
  theme: Theme;
  isWide: boolean;
  lensKeyA: string;
  lensKeyB: string;
  comparisonLenses: ComparisonLensesResult;
  scaleRatios: { a: number; b: number } | null;
  maxHeaderHeight: number;
  onHeaderHeight: (panelId: string, height: number) => void;
  dispatch: Dispatch<LensAction>;
  showEffectiveFocalLength: boolean;
  showEffectiveAperture: boolean;
}

export interface ComparisonSliderControls extends SharedSlidersSlice {
  focusPair: FocusPairResult;
  aperturePair: AperturePairResult;
  zoomPair: ZoomPairResult | null;
  movementPair: MovementPairResult | null;
  onSharedFocusChange: (value: number, direct?: boolean) => void;
  onSharedStopdownChange: (value: number, direct?: boolean) => void;
  onSharedShiftChange: (value: number) => void;
  onSharedTiltChange: (value: number) => void;
  onFocusPointerDown: (value?: number) => void;
  onAperturePointerDown: (value?: number) => void;
  onSliderPointerUp: () => void;
}

export const ComparisonSliderContext = createContext<ComparisonSliderControls | null>(null);

export default function ComparisonContent({
  theme: t,
  isWide,
  lensKeyA,
  lensKeyB,
  comparisonLenses,
  scaleRatios,
  maxHeaderHeight,
  onHeaderHeight,
  dispatch,
  showEffectiveFocalLength,
  showEffectiveAperture,
}: ComparisonContentProps) {
  const [sliderInteracting, setSliderInteracting] = useState(false);
  const [analysisStore] = useState(createComparisonAnalysisStore);
  const panels = usePanelCtx();
  const comparisonOk = isComparisonOk(comparisonLenses);
  /* The workspace replaces the diagrams; the panes stay mounted (undrawn) so their lens state and workers survive. */
  const workspaceOpen = isWide && comparisonOk && analysisWorkspaceOpen(panels);
  /* Zoom mode needs the whole diagram, so the sheet steps aside for it and returns when it ends. */
  const sheetOpen = !isWide && comparisonOk && panels.analysisDrawerOpen && !panels.zoomPanActive;
  const sliders = isComparisonOk(comparisonLenses) ? (
    <ComparisonSliders
      comparisonLenses={comparisonLenses}
      theme={t}
      isWide={isWide}
      dispatch={dispatch}
      showEffectiveFocalLength={showEffectiveFocalLength}
      showEffectiveAperture={showEffectiveAperture}
      onInteractionChange={setSliderInteracting}
    />
  ) : null;
  return (
    <div
      style={
        isWide
          ? { height: "100%", minHeight: 0, overflowY: workspaceOpen ? "hidden" : "auto" }
          : /* Leaves the page room to scroll both diagrams clear of the sheet. */
            sheetOpen
            ? { paddingBottom: COMPARISON_SHEET_HEIGHT }
            : undefined
      }
    >
      <div
        style={
          isWide
            ? { [workspaceOpen ? "height" : "minHeight"]: "100%", display: "flex", flexDirection: "column" }
            : undefined
        }
      >
        {comparisonLenses?.error ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              padding: 32,
              ...(isWide ? { flex: "1 1 auto", minHeight: 0, overflowY: "auto" } : {}),
            }}
          >
            <ErrorDisplay
              error={
                comparisonLenses.error instanceof Error
                  ? comparisonLenses.error
                  : new Error(String(comparisonLenses.error))
              }
              context={{ component: "Comparison Mode", lensKey: comparisonLenses.failedKeys ?? "" }}
              title={msg("compare.errorTitle")}
            />
          </div>
        ) : (
          isComparisonOk(comparisonLenses) && (
            <div
              style={isWide ? (workspaceOpen ? { display: "none" } : { flex: "1 0 auto", display: "flex" }) : undefined}
            >
              <ComparisonLayout
                theme={t}
                isWide={isWide}
                lensKeyA={lensKeyA}
                lensKeyB={lensKeyB}
                externalSliderInteracting={sliderInteracting}
                comparisonLenses={comparisonLenses}
                scaleRatios={scaleRatios}
                maxHeaderHeight={maxHeaderHeight}
                onHeaderHeight={onHeaderHeight}
                analysisStore={analysisStore}
              />
            </div>
          )
        )}
        {isWide && isComparisonOk(comparisonLenses) ? (
          workspaceOpen ? (
            <ComparisonAnalysisPanel
              theme={t}
              LA={comparisonLenses.LA}
              LB={comparisonLenses.LB}
              store={analysisStore}
              sliderInteracting={sliderInteracting}
            />
          ) : (
            <SharedAnalysisDock theme={t} LA={comparisonLenses.LA} LB={comparisonLenses.LB} />
          )
        ) : null}
        {!isWide && isComparisonOk(comparisonLenses) && !panels.analysisDrawerOpen && !panels.zoomPanActive ? (
          <button
            type="button"
            onClick={() => dispatch({ type: "SET_PANEL_EXPANDED", panel: "analysisDrawerOpen", expanded: true })}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              width: "100%",
              padding: "10px 12px",
              border: "none",
              borderTop: `1px solid ${t.panelDivider}`,
              borderBottom: `1px solid ${t.panelDivider}`,
              background: t.toggleBg,
              color: t.muted,
              cursor: "pointer",
              fontFamily: "inherit",
              fontSize: 10,
              letterSpacing: "0.08em",
            }}
          >
            <span>{msg("compare.openAnalysis")}</span>
            <span aria-hidden="true" style={{ fontSize: 12, lineHeight: 1 }}>
              {"\u25B8"}
            </span>
          </button>
        ) : null}
        {sheetOpen && isComparisonOk(comparisonLenses) ? (
          <ComparisonAnalysisSheet
            theme={t}
            LA={comparisonLenses.LA}
            LB={comparisonLenses.LB}
            store={analysisStore}
            sliderInteracting={sliderInteracting}
            sliders={sliders}
          />
        ) : sliders ? (
          <div style={isWide ? { flex: "0 0 auto" } : undefined}>{sliders}</div>
        ) : null}
      </div>
    </div>
  );
}

function ComparisonSliders({
  comparisonLenses,
  theme: t,
  isWide,
  dispatch,
  showEffectiveFocalLength,
  showEffectiveAperture,
  onInteractionChange,
}: Pick<
  ComparisonContentProps,
  "theme" | "isWide" | "dispatch" | "showEffectiveFocalLength" | "showEffectiveAperture"
> & {
  comparisonLenses: ComparisonLensesOk;
  onInteractionChange: (interacting: boolean) => void;
}) {
  const controls = useContext(ComparisonSliderContext);
  if (!controls) throw new Error("Comparison sliders require a ComparisonSliderContext.Provider");
  const { focusPair, aperturePair, zoomPair, sharedFocusT, sharedZoomT } = controls;
  const { dynamicEflA, dynamicEflB, paraxialWorkingFNumA, paraxialWorkingFNumB } = useComparisonDisplayValues({
    comparisonLenses,
    focusPair,
    aperturePair,
    zoomPair,
    showEffectiveAperture,
  });

  return (
    <SharedSlidersBar
      LA={comparisonLenses.LA}
      LB={comparisonLenses.LB}
      {...controls}
      onSharedZoomChange={(v) =>
        dispatch({
          type: SET_SHARED_ZOOM_T,
          value: v,
          focusT: comparisonFocusAfterZoom(sharedFocusT, sharedZoomT, v, comparisonLenses.LA, comparisonLenses.LB),
        })
      }
      onInteractionChange={onInteractionChange}
      dynamicEflA={dynamicEflA}
      dynamicEflB={dynamicEflB}
      paraxialWorkingFNumA={paraxialWorkingFNumA}
      paraxialWorkingFNumB={paraxialWorkingFNumB}
      showEffectiveFocalLength={showEffectiveFocalLength}
      onToggleEffectiveFocalLength={() =>
        dispatch({
          type: "SET_PANEL_EXPANDED",
          panel: "showEffectiveFocalLength",
          expanded: !showEffectiveFocalLength,
        })
      }
      showEffectiveAperture={showEffectiveAperture}
      onToggleEffectiveAperture={() =>
        dispatch({
          type: "SET_PANEL_EXPANDED",
          panel: "showEffectiveAperture",
          expanded: !showEffectiveAperture,
        })
      }
      onOpenGroupMovement={(mode) => dispatch({ type: SET_GROUP_MOVEMENT, open: true, mode })}
      theme={t}
      isWide={isWide}
    />
  );
}
