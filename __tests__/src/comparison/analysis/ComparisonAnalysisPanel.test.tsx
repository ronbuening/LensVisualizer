// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Dispatch } from "react";
import ComparisonAnalysisPanel from "../../../../src/comparison/analysis/ComparisonAnalysisPanel.js";
import { createComparisonAnalysisStore } from "../../../../src/comparison/analysis/comparisonAnalysisStore.js";
import type { PaneAnalysisFeed } from "../../../../src/components/layout/lensDiagram/useAnalysisSession.js";
import { analysisSectionAvailability } from "../../../../src/optics/analysis.js";
import { prepareRuntimeState } from "../../../../src/optics/optics.js";
import {
  LensDispatchContext,
  LensStateContext,
  PanelStateContext,
  type LensCtxValue,
} from "../../../../src/utils/state/LensContext.js";
import { createInitialState } from "../../../../src/utils/state/lensReducer.js";
import { CATALOG_KEYS } from "../../../../src/utils/catalog/lensCatalog.js";
import themes from "../../../../src/utils/theme/themes.js";
import { MTF_EXPORT_DISCLAIMER } from "../../../../src/components/display/analysis/mtf/mtfExportContext.js";
import { installMatchMediaMock } from "../../../testUtils.js";
import type { LensAction, PanelsSlice } from "../../../../src/types/state.js";
import type { RuntimeLens } from "../../../../src/types/optics.js";
import { build, buildSimplePositiveElementLens, finiteFocusLensFile } from "../../optics/testLensFixtures.js";

/* The frame under test is the workspace, not the tabs: each tab body names its tab and lens. */
vi.mock("../../../../src/components/layout/lensDiagram/analysisTabRenderers.js", () => ({
  ANALYSIS_TAB_RENDERERS: new Proxy(
    {},
    {
      get:
        (_target, tab) =>
        ({ L }: { L: RuntimeLens }) => <div data-testid="tab-body">{`${String(tab)}:${L.source.key}`}</div>,
    },
  ),
}));

/* The MTF comparison is checked for its layout; its workers stay out of the test. */
vi.mock("../../../../src/components/hooks/useMtfComputation.js", () => ({
  useMtfComputation: () => ({ result: null, stale: false, running: true, error: null, phase: null }),
}));
vi.mock("../../../../src/components/hooks/useMtfApertureSweep.js", () => ({
  useMtfSweep: () => ({ samples: [], running: false, index: 0, error: null, phase: null }),
}));

function feedFor(L: RuntimeLens, focusT = 0): PaneAnalysisFeed {
  return {
    systemKey: L.source.key,
    workerClient: null,
    L,
    zPos: [...prepareRuntimeState(L, focusT, 0).z],
    focusT,
    zoomT: 0,
    aberrationT: 0,
    dynamicEFL: L.EFL,
    currentEPSD: L.EFL / L.FOPEN / 2,
    currentPhysStopSD: L.EFL / L.FOPEN / 2,
    fNumber: L.FOPEN,
    perspectiveTraceContext: null,
  };
}

function renderPanel(LA: RuntimeLens, LB: RuntimeLens, panels: Partial<PanelsSlice> = {}) {
  const base = createInitialState({}, {}, true, CATALOG_KEYS);
  const state = { ...base, panels: { ...base.panels, analysisDrawerOpen: true, ...panels } };
  const dispatch = vi.fn<Dispatch<LensAction>>();
  const store = createComparisonAnalysisStore();
  const value: LensCtxValue = { state, theme: themes.dark, isWide: true, updateURLWithSliders: vi.fn() };
  render(
    <LensStateContext.Provider value={value}>
      <LensDispatchContext.Provider value={dispatch}>
        <PanelStateContext.Provider value={state.panels}>
          <ComparisonAnalysisPanel theme={themes.dark} LA={LA} LB={LB} store={store} sliderInteracting={false} />
        </PanelStateContext.Provider>
      </LensDispatchContext.Provider>
    </LensStateContext.Provider>,
  );
  return { dispatch, store };
}

afterEach(() => cleanup());

describe("ComparisonAnalysisPanel", () => {
  it("renders both lenses' tab bodies in one scroller once each pane has published", () => {
    const LA = buildSimplePositiveElementLens("workspace-a");
    const LB = buildSimplePositiveElementLens("workspace-b");
    const { store } = renderPanel(LA, LB, { analysisDrawerTab: "distortion" });

    expect(screen.getByRole("region", { name: "DISTORTION comparison analysis" })).toBeTruthy();
    expect(screen.queryByTestId("tab-body")).toBeNull();

    act(() => {
      store.publish("a", feedFor(LA));
      store.publish("b", feedFor(LB));
    });

    expect(screen.getAllByTestId("tab-body").map((body) => body.textContent)).toEqual([
      "distortion:workspace-a",
      "distortion:workspace-b",
    ]);
    const headerA = screen.getByRole("group", { name: "Lens A" });
    expect(within(headerA).getByText(LA.source.name)).toBeTruthy();
    expect(within(screen.getByRole("group", { name: "Lens B" })).getByText(LB.source.name)).toBeTruthy();

    const region = screen.getByRole("region", { name: "DISTORTION comparison analysis" });
    const scrollers = Array.from(region.querySelectorAll<HTMLElement>("*")).filter(
      (element) => element.style.overflowY === "auto" || element.style.overflow === "auto",
    );
    expect(scrollers).toHaveLength(1);
    expect(scrollers[0].contains(headerA)).toBe(true);
    expect(scrollers[0].querySelectorAll('[data-testid="tab-body"]')).toHaveLength(2);
  });

  it("switches tabs from one strip without a zoom button and closes from the button, the lit tab or Escape", () => {
    const LA = buildSimplePositiveElementLens("workspace-a");
    const { dispatch } = renderPanel(LA, LA, { analysisDrawerTab: "mtf" });
    const close = { type: "SET_PANEL_EXPANDED", panel: "analysisDrawerOpen", expanded: false };

    expect(screen.queryByRole("button", { name: "Enter zoom and pan mode" })).toBeNull();
    expect(screen.getByRole("button", { name: "MTF" }).getAttribute("aria-pressed")).toBe("true");

    fireEvent.click(screen.getByRole("button", { name: "COMA" }));
    expect(dispatch).toHaveBeenCalledWith({ type: "SET_ANALYSIS_TAB", tab: "coma" });
    expect(dispatch).not.toHaveBeenCalledWith(close);

    fireEvent.click(screen.getByRole("button", { name: "MTF" }));
    expect(dispatch).toHaveBeenCalledWith(close);
    dispatch.mockClear();
    fireEvent.click(screen.getByRole("button", { name: "Close analysis" }));
    expect(dispatch).toHaveBeenCalledWith(close);
    dispatch.mockClear();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(dispatch).toHaveBeenCalledWith(close);
  });

  it("shows a guard in the guarded lens's column while the other lens keeps its tab", () => {
    const LA = buildSimplePositiveElementLens("workspace-a");
    const LB = build(finiteFocusLensFile());
    const guarded = (["distortion", "vignetting", "pupils", "coma", "bokeh"] as const).find(
      (tab) => !analysisSectionAvailability(tab, null, LB).available,
    );
    expect(guarded).toBeDefined();
    const reason = analysisSectionAvailability(guarded!, null, LB).reason!;
    const { store } = renderPanel(LA, LB, { analysisDrawerTab: guarded });

    act(() => {
      store.publish("a", feedFor(LA));
      store.publish("b", feedFor(LB));
    });

    expect(screen.getAllByTestId("tab-body").map((body) => body.textContent)).toEqual([`${guarded}:workspace-a`]);
    expect(screen.getByText(reason)).toBeTruthy();
  });

  it("shows the MTF settings once for both lenses, above each lens's own state", () => {
    installMatchMediaMock();
    const LA = buildSimplePositiveElementLens("workspace-a");
    const LB = buildSimplePositiveElementLens("workspace-b");
    const { store } = renderPanel(LA, LB, { analysisDrawerTab: "mtf" });
    act(() => {
      store.publish("a", feedFor(LA));
      store.publish("b", feedFor(LB));
    });

    const region = screen.getByRole("region", { name: "MTF comparison analysis" });
    const settings = within(region).getByRole("group", { name: "Settings for both lenses" });
    expect(within(region).getAllByDisplayValue("Diffraction-corrected")).toHaveLength(1);
    expect(within(settings).getByDisplayValue("Diffraction-corrected")).toBeTruthy();
    expect(within(settings).getByRole<HTMLInputElement>("checkbox", { name: "Shared axes" }).checked).toBe(true);

    // The settings stay put while the lenses scroll beneath them.
    const scroller = screen.getByRole("group", { name: "Lens A" }).parentElement!.parentElement!;
    expect(scroller.style.overflowY).toBe("auto");
    expect(scroller.contains(settings)).toBe(false);
    expect(within(scroller).getAllByText(/ · Diffraction-corrected · /)).toHaveLength(2);
    expect(within(scroller).getAllByText(MTF_EXPORT_DISCLAIMER)).toHaveLength(1);
    expect(screen.queryByTestId("tab-body")).toBeNull();
  });
});
