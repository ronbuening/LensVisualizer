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
import type { MtfResult } from "../../../../src/types/mtf.js";
import { syntheticMtfResult } from "../../components/display/analysis/mtfFixtures.js";
import { resetMtfDataWarnings } from "../../../../src/utils/state/mtfDataWarnings.js";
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
const mtfWorker = vi.hoisted(() => ({ result: null as MtfResult | null }));
vi.mock("../../../../src/components/hooks/useMtfComputation.js", () => ({
  useMtfComputation: () => ({
    result: mtfWorker.result,
    stale: false,
    running: !mtfWorker.result,
    error: null,
    phase: null,
  }),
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

afterEach(() => {
  cleanup();
  mtfWorker.result = null;
  resetMtfDataWarnings();
});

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

  it("offers Overlay only for a tab that can draw both lenses on one chart", () => {
    const LA = buildSimplePositiveElementLens("workspace-a");
    const { dispatch } = renderPanel(LA, LA, { analysisDrawerTab: "bokeh", analysisPresentation: "overlay" });
    const presentation = () => within(screen.getByRole("group", { name: "Presentation" }));
    const pressed = (name: string) => presentation().getByRole("button", { name }).getAttribute("aria-pressed");

    // The stored choice waits: a tab without an overlay is shown side by side and cannot switch.
    expect(pressed("Side by side")).toBe("true");
    expect(presentation().getByRole<HTMLButtonElement>("button", { name: "Overlay" }).disabled).toBe(true);
    cleanup();

    renderPanel(LA, LA, { analysisDrawerTab: "mtf", analysisPresentation: "overlay" });
    expect(pressed("Overlay")).toBe("true");
    cleanup();

    const mtf = renderPanel(LA, LA, { analysisDrawerTab: "mtf" });
    expect(pressed("Side by side")).toBe("true");
    fireEvent.click(presentation().getByRole("button", { name: "Overlay" }));
    expect(mtf.dispatch).toHaveBeenCalledWith({ type: "SET_ANALYSIS_PRESENTATION", presentation: "overlay" });
    expect(dispatch).not.toHaveBeenCalled();
  });

  it("replaces the two MTF charts with one overlay and keeps each lens's chart for export", () => {
    installMatchMediaMock();
    mtfWorker.result = syntheticMtfResult();
    const LA = buildSimplePositiveElementLens("workspace-a");
    const LB = buildSimplePositiveElementLens("workspace-b");
    const publish = (store: ReturnType<typeof renderPanel>["store"]) =>
      act(() => {
        store.publish("a", feedFor(LA));
        store.publish("b", feedFor(LB));
      });
    const acknowledge = () =>
      screen.queryAllByRole("button", { name: "Show chart anyway" }).forEach((button) => fireEvent.click(button));
    const lensCharts = () => screen.getAllByRole("figure", { name: "Simulated MTF versus image height", hidden: true });
    const overlay = () => screen.queryByRole("figure", { name: "Simulated MTF of both lenses versus image height" });

    publish(renderPanel(LA, LB, { analysisDrawerTab: "mtf" }).store);
    acknowledge();
    expect(lensCharts().map((chart) => chart.closest("[hidden]"))).toEqual([null, null]);
    expect(overlay()).toBeNull();
    expect(screen.getByRole("checkbox", { name: "Shared axes" })).toBeTruthy();
    cleanup();

    publish(renderPanel(LA, LB, { analysisDrawerTab: "mtf", analysisPresentation: "overlay" }).store);
    acknowledge();
    expect(lensCharts().every((chart) => chart.closest("[hidden]"))).toBe(true);
    const curves = [...overlay()!.querySelectorAll('[data-testid="mtf-overlay-curve"]')];
    expect(new Set(curves.map((curve) => curve.getAttribute("data-lens")))).toEqual(new Set(["a", "b"]));
    expect(screen.queryByRole("checkbox", { name: "Shared axes" })).toBeNull();
    expect(screen.getAllByRole("button", { name: "Copy CSV" })).toHaveLength(2);
  });

  it("shows the Summary tab as one scorecard and leaves a finite-only lens's heavier rows empty", () => {
    const LA = buildSimplePositiveElementLens("workspace-a");
    const LB = build(finiteFocusLensFile());
    const { store } = renderPanel(LA, LB, { analysisDrawerTab: "summary" });
    act(() => {
      store.publish("a", feedFor(LA));
      store.publish("b", feedFor(LB));
    });

    expect(screen.queryByTestId("tab-body")).toBeNull();
    expect(
      within(screen.getByRole("group", { name: "Presentation" })).getByRole<HTMLButtonElement>("button", {
        name: "Overlay",
      }).disabled,
    ).toBe(true);
    const scorecard = screen.getByRole("table", { name: "At the shared focus, zoom and aperture" });
    expect(
      within(scorecard)
        .getAllByRole("columnheader")
        .map((cell) => cell.textContent),
    ).toEqual(["Metric", `A · ${LA.source.name}`, `B · ${LB.source.name}`, "Δ (B − A)"]);
    const focal = within(scorecard).getByRole("row", { name: /^Focal length/ });
    expect(within(focal).getAllByRole("cell")[0].textContent).toBe(`${LA.EFL.toFixed(1)} mm`);

    // The heavier analyses are requested only once their rows are opened.
    expect(screen.queryByRole("table", { name: /^Aberrations and illumination/ })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "More metrics" }));
    const heavy = screen.getByRole("table", { name: /^Aberrations and illumination/ });
    const distortion = within(heavy).getAllByRole("cell", { name: /./ }).slice(0, 3);
    expect(distortion[0].textContent).toMatch(/%$/);
    expect(distortion[1].textContent).toBe("—");
    expect(distortion[1].getAttribute("title")).toBe(analysisSectionAvailability("distortion", null, LB).reason);
    expect(distortion[2].textContent).toBe("—");
  });

  it("overlays a line-chart tab for both lenses and keeps a guarded lens out of the chart", () => {
    const LA = buildSimplePositiveElementLens("workspace-a");
    const LB = build(finiteFocusLensFile());
    const reason = analysisSectionAvailability("distortion", null, LB).reason!;
    const open = (lensB: RuntimeLens, panels: Partial<PanelsSlice>) => {
      const { store } = renderPanel(LA, lensB, { analysisDrawerTab: "distortion", ...panels });
      act(() => {
        store.publish("a", feedFor(LA));
        store.publish("b", feedFor(lensB));
      });
    };
    const curves = () =>
      [...document.querySelectorAll('[data-testid="comparison-curve"]')].map((curve) =>
        curve.getAttribute("data-lens"),
      );

    // Side by side is each lens's own tab body; nothing is drawn together.
    open(LA, {});
    expect(screen.getAllByTestId("tab-body")).toHaveLength(2);
    expect(screen.queryByRole("figure", { name: "Distortion, both lenses" })).toBeNull();
    cleanup();

    open(LA, { analysisPresentation: "overlay" });
    expect(screen.queryByTestId("tab-body")).toBeNull();
    expect(screen.getByRole("figure", { name: "Distortion, both lenses" })).toBeTruthy();
    expect(curves()).toEqual(["a", "b"]);
    const table = screen.getByRole("table", { name: "At the shared focus, zoom and aperture" });
    const edge = within(within(table).getByRole("row", { name: /^Edge distortion/ })).getAllByRole("cell");
    expect(edge[0].textContent).toBe(edge[1].textContent);
    expect(edge[2].textContent).toBe("+0.00 pt");
    cleanup();

    open(LB, { analysisPresentation: "overlay" });
    expect(curves()).toEqual(["a"]);
    expect(screen.getByText(reason)).toBeTruthy();
    const guarded = within(screen.getByRole("row", { name: /^Edge distortion/ })).getAllByRole("cell");
    expect(guarded[1].textContent).toBe("—");
    expect(guarded[1].getAttribute("title")).toBe(reason);
  });

  it("gives coma one field choice for both lenses and no overlay", () => {
    const LA = buildSimplePositiveElementLens("workspace-a");
    const { store } = renderPanel(LA, LA, { analysisDrawerTab: "coma", analysisPresentation: "overlay" });
    act(() => {
      store.publish("a", feedFor(LA));
      store.publish("b", feedFor(LA));
    });

    const settings = screen.getByRole("group", { name: "Settings for both lenses" });
    const field = within(settings).getByRole("group", { name: "Detailed coma fan field" });
    expect(screen.getAllByRole("group", { name: "Detailed coma fan field" })).toHaveLength(1);
    expect(within(field).getByRole("button", { name: "Default" }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(within(field).getByRole("button", { name: "50%" }));
    expect(within(field).getByRole("button", { name: "50%" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getAllByTestId("tab-body")).toHaveLength(2);
    expect(
      within(screen.getByRole("group", { name: "Presentation" })).getByRole<HTMLButtonElement>("button", {
        name: "Overlay",
      }).disabled,
    ).toBe(true);
  });
});
