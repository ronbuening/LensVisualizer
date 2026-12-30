// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Dispatch } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ChromaticTab from "../../../../src/components/display/analysis/ChromaticTab.js";
import ComparisonAnalysisPanel from "../../../../src/comparison/analysis/ComparisonAnalysisPanel.js";
import { createComparisonAnalysisStore } from "../../../../src/comparison/analysis/comparisonAnalysisStore.js";
import type { PaneAnalysisFeed } from "../../../../src/components/layout/lensDiagram/useAnalysisSession.js";
import { analysisJobs, analysisSectionAvailability } from "../../../../src/optics/analysis.js";
import * as movementSupport from "../../../../src/optics/analysis/analysisMovementSupport.js";
import {
  eflAtFocus,
  prepareRuntimeState,
  stopSemiDiameterForFNumber,
  wideOpenStopAtZoom,
} from "../../../../src/optics/optics.js";
import {
  LensDispatchContext,
  LensStateContext,
  PanelStateContext,
  type LensCtxValue,
} from "../../../../src/utils/state/LensContext.js";
import { createInitialState } from "../../../../src/utils/state/lensReducer.js";
import { CATALOG_KEYS, LENS_CATALOG } from "../../../../src/utils/catalog/lensCatalog.js";
import themes from "../../../../src/utils/theme/themes.js";
import { MTF_DISCLAIMER } from "../../../../src/components/display/analysis/mtf/mtfExportContext.js";
import { installMatchMediaMock } from "../../../testUtils.js";
import type { LensAction, PanelsSlice } from "../../../../src/types/state.js";
import type { RuntimeLens } from "../../../../src/types/optics.js";
import type { MtfResult } from "../../../../src/types/mtf.js";
import { syntheticMtfResult } from "../../components/display/analysis/mtfFixtures.js";
import { obstructedConcentricMirror } from "../../optics/constructionFixtures.js";
import { resetMtfDataWarnings } from "../../../../src/utils/state/mtfDataWarnings.js";
import { CATALOG_CONSTRUCTION_FIXTURES } from "../../optics/constructionFixtures.js";
import MovingCassegrain from "../../../../src/lens-data/reference/ReferenceCassegrainMovingFocus.data.js";
import RingBlocker from "../../../../src/lens-data/reference/ReferenceAnnularRingBlocker.data.js";
import {
  build,
  buildFacingFlatMirrorsLens,
  buildSimplePositiveElementLens,
  finiteFocusLensFile,
} from "../../optics/testLensFixtures.js";
import { analysisReasonText } from "../../../../src/components/display/analysis/analysisReasonText.js";

const realAberrationsTab = vi.hoisted(() => ({ enabled: false }));

/* Other tab bodies only identify their lens unless the test checks their rendered plots. */
vi.mock("../../../../src/components/layout/lensDiagram/analysisTabRenderers.js", async (importOriginal) => {
  const { ANALYSIS_TAB_RENDERERS } =
    await importOriginal<typeof import("../../../../src/components/layout/lensDiagram/analysisTabRenderers.js")>();
  return {
    ANALYSIS_TAB_RENDERERS: new Proxy(
      {},
      {
        get: (_target, tab) =>
          tab === "coma" || tab === "chromatic" || (tab === "aberrations" && realAberrationsTab.enabled)
            ? ANALYSIS_TAB_RENDERERS[tab]
            : ({ L }: { L: RuntimeLens }) => <div data-testid="tab-body">{`${String(tab)}:${L.source.key}`}</div>,
      },
    ),
  };
});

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

it("uses the solved folded EFL in the compact comparison header and scorecard", () => {
  const folded = build(MovingCassegrain);
  const sequential = buildSimplePositiveElementLens();
  const { store } = renderPanel(folded, sequential, { analysisDrawerTab: "summary" });
  act(() => {
    store.publish("a", { ...feedFor(folded, 1), dynamicEFL: eflAtFocus(1, 0, folded) });
    store.publish("b", feedFor(sequential));
  });
  expect(within(screen.getByRole("group", { name: "Lens A" })).getByText("EFL 196.03 mm")).toBeTruthy();
  expect(
    within(screen.getByRole("group", { name: "Lens B" })).getByText(`EFL ${sequential.EFL.toFixed(1)}`),
  ).toBeTruthy();
  const row = screen.getByRole("row", { name: /^Focal length/ });
  expect(
    within(row)
      .getAllByRole("cell")
      .slice(0, 2)
      .map((cell) => cell.textContent),
  ).toEqual(["196.03 mm", `${sequential.EFL.toFixed(1)} mm`]);
});

afterEach(() => {
  realAberrationsTab.enabled = false;
  cleanup();
  vi.restoreAllMocks();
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
    const reason = analysisReasonText(analysisSectionAvailability(guarded!, null, LB).reason!);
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
    expect(within(scroller).getAllByText(MTF_DISCLAIMER)).toHaveLength(1);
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

  it("shows where the exit-pupil profile ends in the Pupils overlay", () => {
    installMatchMediaMock();
    const LA = build(CATALOG_CONSTRUCTION_FIXTURES["nikon-reflex-nikkor-c-500mm-f8"]);
    const LB = buildSimplePositiveElementLens("workspace-b");
    const { store } = renderPanel(LA, LB, { analysisDrawerTab: "pupils", analysisPresentation: "overlay" });

    act(() => {
      store.publish("a", feedFor(LA));
      store.publish("b", feedFor(LB));
    });

    expect(screen.getByRole("figure", { name: "Pupil shift, both lenses" })).toBeTruthy();
    expect(screen.getByText(/Exit-pupil profile ends at 2\.15° \(87\.5% of the half-field\)/).textContent).toContain(
      "The first missing sample is at 2.31° (93.75%), where the annulus ray pair is incomplete.",
    );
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
    /* What stays per lens is a menu in each column header; the link and the diagnostics toggle exist once. */
    const menus = screen.getAllByRole("button", { name: /^Lens [AB] actions$/ });
    expect(menus).toHaveLength(2);
    expect(screen.queryByRole("button", { name: "Copy CSV" })).toBeNull();
    fireEvent.click(menus[1]);
    expect(screen.getAllByRole("menuitem").map((item) => item.textContent)).toEqual([
      "Copy CSV",
      "CSV — this view",
      "CSV — all sampled values",
      "SVG",
      "PNG",
    ]);
    expect(screen.getAllByRole("button", { name: "Copy MTF link" })).toHaveLength(1);
    const diagnostics = screen.getByRole<HTMLInputElement>("checkbox", { name: /^Show diagnostic estimates/ });
    expect(diagnostics.checked).toBe(false);
    fireEvent.click(diagnostics);
    expect(diagnostics.checked).toBe(true);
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
    expect(distortion[1].getAttribute("title")).toBe(
      analysisReasonText(analysisSectionAvailability("distortion", null, LB).reason!),
    );
    expect(distortion[2].textContent).toBe("—");
  });

  it("requests spherical aberration and pupil shift when a folded scorecard expands", () => {
    const lens = buildFacingFlatMirrorsLens();
    const spherical = vi
      .spyOn(analysisJobs, "computeSphericalAberration")
      .mockReturnValue({ longitudinalSaUm: -18 } as unknown as ReturnType<
        typeof analysisJobs.computeSphericalAberration
      >);
    const pupils = vi
      .spyOn(analysisJobs, "computeBothPupilAberrationProfiles")
      .mockReturnValue({ ep: { samples: [{}, {}] }, maxAbsEpShiftMm: 0.5 } as unknown as ReturnType<
        typeof analysisJobs.computeBothPupilAberrationProfiles
      >);
    const distortion = vi.spyOn(analysisJobs, "computeDistortionCurve");
    const { store } = renderPanel(lens, lens, { analysisDrawerTab: "summary" });
    act(() => {
      store.publish("a", feedFor(lens));
      store.publish("b", feedFor(lens));
    });

    expect(spherical).not.toHaveBeenCalled();
    expect(pupils).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "More metrics" }));
    expect(spherical).toHaveBeenCalled();
    expect(pupils).toHaveBeenCalled();
    expect(distortion).toHaveBeenCalled();
    const heavy = within(screen.getByRole("table", { name: /^Aberrations and illumination/ }));
    const cell = (name: string) =>
      within(heavy.getByRole("row", { name: new RegExp(`^${name}`) })).getAllByRole("cell")[0];
    expect(cell("Longitudinal spherical aberration").textContent).toBe("-18.0 µm");
    expect(cell("Max entrance-pupil shift").textContent).toBe("0.500 mm");
    expect(cell("Edge distortion").textContent).toBe("—");
    expect(cell("Edge distortion").getAttribute("title")).toBe("No chief ray reaches the corner.");
  });

  it("explains missing spherical aberration for each scorecard optical path", () => {
    const folded = buildFacingFlatMirrorsLens();
    const refractive = buildSimplePositiveElementLens("workspace-b");
    vi.spyOn(analysisJobs, "computeSphericalAberration").mockReturnValue(null);
    const { store } = renderPanel(folded, refractive, { analysisDrawerTab: "summary" });
    act(() => {
      store.publish("a", feedFor(folded));
      store.publish("b", feedFor(refractive));
    });

    fireEvent.click(screen.getByRole("button", { name: "More metrics" }));
    const row = screen.getByRole("row", { name: /^Longitudinal spherical aberration/ });
    const [a, b] = within(row).getAllByRole("cell");
    expect(a.textContent).toBe("—");
    // A folded path gives the reason its own Aberrations tab gives.
    expect(a.title).toBe("Too few paired rays follow the design path for spherical aberration.");
    expect(b.textContent).toBe("—");
    expect(b.title).toBe("No marginal ray reaches the image.");
  });

  it.each([
    ["minolta-250mm-f56-rf", true],
    ["reference-mangin-second-surface-mirror", false],
    ["refractor", false],
  ])("compares Reflex-Nikkor 1000mm field focus with %s (overlay: %s)", (key, matching) => {
    const nikon = build(CATALOG_CONSTRUCTION_FIXTURES["nikon-reflex-nikkor-1000mm-f11"]);
    const other =
      key === "refractor"
        ? buildSimplePositiveElementLens("comparison-refractor")
        : build(CATALOG_CONSTRUCTION_FIXTURES[key]);
    realAberrationsTab.enabled = true;
    const { store } = renderPanel(nikon, other, {
      analysisDrawerTab: "aberrations",
      analysisPresentation: "overlay",
    });
    act(() => {
      store.publish("a", { ...feedFor(nikon), currentPhysStopSD: wideOpenStopAtZoom(0, nikon) });
      store.publish("b", { ...feedFor(other), currentPhysStopSD: wideOpenStopAtZoom(0, other) });
    });

    if (matching) {
      expect(
        screen.getByRole("figure", { name: "Annulus-zone field curvature and astigmatism, both lenses" }),
      ).toBeTruthy();
      expect(screen.getByRole("columnheader", { name: /B − A/ })).toBeTruthy();
      expect(screen.getByRole("row", { name: /max astigmatic difference/i })).toBeTruthy();
    } else {
      expect(screen.getByRole("note").textContent).toContain("separate scales");
      const titles = [...document.querySelectorAll("svg title")].map((title) => title.textContent);
      expect(titles.filter((title) => title.startsWith("Annulus-zone field curves"))).toHaveLength(1);
      expect(titles.filter((title) => title.startsWith("Parabasal field-curvature plot"))).toHaveLength(1);
      expect(screen.queryByRole("figure", { name: /field curvature and astigmatism/i })).toBeNull();
      expect(screen.queryByRole("columnheader", { name: /B − A/ })).toBeNull();
    }
  });

  it.each([true, false])("settles mixed vignetting metrics with the mirror first: %s", (mirrorFirst) => {
    const mirror = obstructedConcentricMirror();
    const refractive = buildSimplePositiveElementLens("vignetting-comparison");
    const [a, b] = mirrorFirst ? [mirror, refractive] : [refractive, mirror];
    const { store } = renderPanel(a, b, {
      analysisDrawerTab: "vignetting",
      analysisPresentation: "overlay",
    });
    const feed = (lens: RuntimeLens) =>
      lens === mirror ? { ...feedFor(lens), currentPhysStopSD: mirror.stopPhysSD } : feedFor(lens);
    act(() => {
      store.publish("a", feed(a));
      store.publish("b", feed(b));
    });

    const figure = screen.getByRole("figure", { name: "Vignetting and relative illumination, both lenses" });
    for (const [label, mirrorValue, refractiveValue] of [
      ["Edge unvignetted", "—", "100.0%"],
      ["Edge share of axial beam", "17.2%", "—"],
      ["Nominal obstruction", "4.0%", "—"],
      ["Axial open fraction", "96.2%", "—"],
    ]) {
      const row = screen.getByRole("row", { name: new RegExp(`^${label}`) });
      const cells = within(row)
        .getAllByRole("cell")
        .map((cell) => cell.textContent);
      expect(cells).toEqual(mirrorFirst ? [mirrorValue, refractiveValue, "—"] : [refractiveValue, mirrorValue, "—"]);
    }
    expect(within(figure).getByText("Share of axial beam")).toBeTruthy();
    expect(within(figure).getByText("Unvignetted")).toBeTruthy();
  });

  it.each(["vignetting", "summary"] as const)("notes a near-focused mirror traced from infinity in %s", (tab) => {
    const mirror = build(MovingCassegrain);
    const refractive = buildSimplePositiveElementLens("near-focus-refractive");
    const { store } = renderPanel(mirror, refractive, {
      analysisDrawerTab: tab,
      analysisPresentation: "overlay",
    });
    const publish = (focusT: number) =>
      act(() => {
        store.publish("a", { ...feedFor(mirror, focusT), currentPhysStopSD: mirror.stopPhysSD });
        store.publish("b", feedFor(refractive, focusT));
      });
    publish(0);
    if (tab === "summary") fireEvent.click(screen.getByRole("button", { name: "More metrics" }));
    const note = /Mirror and centrally obstructed lenses are still traced with an object at infinity/;
    expect(screen.getByRole("row", { name: /^Edge relative illumination/ })).toBeTruthy();
    expect(screen.queryByText(note)).toBeNull();
    publish(1);
    expect(screen.getAllByText(note)).toHaveLength(1);
  });

  it("compares a zone-mean mirror curve with a refractive chief-ray curve", () => {
    const refractive = buildSimplePositiveElementLens("workspace-a");
    const mirror = build(LENS_CATALOG["nikon-reflex-nikkor-1000mm-f11"]);
    const { store } = renderPanel(refractive, mirror, {
      analysisDrawerTab: "distortion",
      analysisPresentation: "overlay",
    });
    act(() => {
      store.publish("a", feedFor(refractive));
      store.publish("b", { ...feedFor(mirror), currentPhysStopSD: mirror.stopPhysSD });
    });
    expect(screen.getByRole("figure", { name: "Distortion, both lenses" })).toBeTruthy();
    expect(document.querySelectorAll('[data-testid="comparison-curve"]')).toHaveLength(2);
    expect(screen.getByText(/Zone-mean distortion includes coma/)).toBeTruthy();
    expect(screen.getByRole("rowheader", { name: "Edge distortion (A chief ray, B zone mean)" })).toBeTruthy();
    const edge = within(screen.getByRole("row", { name: /^Edge distortion/ })).getAllByRole("cell");
    expect(edge[1].textContent).toBe("+1.35%");
    expect(edge[2].textContent).toBe("—");
  });

  it("explains why an annular production lens has no corner distortion", () => {
    const mirror = build(LENS_CATALOG["nikon-reflex-nikkor-c-500mm-f8"]);
    const { store } = renderPanel(mirror, mirror, { analysisDrawerTab: "distortion", analysisPresentation: "overlay" });
    act(() => {
      const feed = { ...feedFor(mirror), currentPhysStopSD: mirror.stopPhysSD };
      store.publish("a", feed);
      store.publish("b", feed);
    });
    expect(screen.getByRole("rowheader", { name: "Edge distortion (zone mean for obstructed stops)" })).toBeTruthy();
    const edge = within(screen.getByRole("row", { name: /^Edge distortion/ })).getAllByRole("cell");
    expect(edge[0].textContent).toBe("—");
    expect(edge[0].getAttribute("title")).toBe("The whole annulus pair does not reach the corner.");
  });

  it.each([
    ["reference-maksutov-cassegrain-meniscus", 5.5],
    ["reference-annular-obscured-mirror", 11],
    ["reference-cassegrain-back-focus", 8],
    ["reference-gregorian-secondary", 5.6],
  ])("explains an empty annular distortion curve for %s at f/%s", (key, fNumber) => {
    const mirror = build(LENS_CATALOG[key]);
    const currentPhysStopSD = stopSemiDiameterForFNumber(fNumber, 0, mirror);
    const { store } = renderPanel(mirror, mirror, { analysisDrawerTab: "summary" });
    act(() => {
      const feed = { ...feedFor(mirror), fNumber, currentPhysStopSD, currentEPSD: currentPhysStopSD };
      store.publish("a", feed);
      store.publish("b", feed);
    });
    fireEvent.click(screen.getByRole("button", { name: "More metrics" }));
    const row = screen.getByRole("row", { name: /^Edge distortion/ });
    const [a, b] = within(row).getAllByRole("cell");
    for (const cell of [a, b]) {
      expect(cell.textContent).toBe("—");
      expect(cell.title).toBe("The whole annulus pair does not reach the corner.");
    }
  });

  it("explains why the ring blocker's transmitted rays have no axial crossing", () => {
    const folded = build(RingBlocker);
    const refractive = buildSimplePositiveElementLens("workspace-b");
    const { store } = renderPanel(folded, refractive, {
      analysisDrawerTab: "aberrations",
      analysisPresentation: "overlay",
    });
    act(() => {
      store.publish("a", feedFor(folded));
      store.publish("b", feedFor(refractive));
    });

    const row = screen.getByRole("row", { name: /^Longitudinal spherical aberration/ });
    expect(within(row).getAllByRole("cell")[0].title).toBe(
      "The transmitted rays are parallel, so there is no finite axial crossing.",
    );
  });

  it("overlays a line-chart tab for both lenses and keeps a guarded lens out of the chart", () => {
    const LA = buildSimplePositiveElementLens("workspace-a");
    const LB = build(finiteFocusLensFile());
    const reason = analysisReasonText(analysisSectionAvailability("distortion", null, LB).reason!);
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
    expect(screen.getByRole("figure", { name: `Distortion, ${LA.source.name}` })).toBeTruthy();
    expect(screen.getByText(reason)).toBeTruthy();
    const guarded = within(screen.getByRole("row", { name: /^Edge distortion/ })).getAllByRole("cell");
    expect(guarded[1].textContent).toBe("—");
    expect(guarded[1].getAttribute("title")).toBe(reason);
  });

  it("opens coma with one field choice for folded and refractive lenses", () => {
    const LA = build(CATALOG_CONSTRUCTION_FIXTURES["nikon-reflex-nikkor-500mm-f8-new"]);
    const LB = build(CATALOG_CONSTRUCTION_FIXTURES["sonnar-50f15"]);
    const { store } = renderPanel(LA, LB, { analysisDrawerTab: "coma", analysisPresentation: "overlay" });
    act(() => {
      store.publish("a", { ...feedFor(LA), currentEPSD: LA.EP.epSD, currentPhysStopSD: LA.stopPhysSD });
      store.publish("b", { ...feedFor(LB), currentEPSD: LB.EP.epSD, currentPhysStopSD: LB.stopPhysSD });
    });

    const settings = screen.getByRole("group", { name: "Settings for both lenses" });
    const field = within(settings).getByRole("group", { name: "Detailed coma fan field" });
    expect(screen.getAllByRole("group", { name: "Detailed coma fan field" })).toHaveLength(1);
    expect(within(field).getByRole("button", { name: "Default" }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(within(field).getByRole("button", { name: "50%" }));
    expect(within(field).getByRole("button", { name: "50%" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("Annulus-Referenced Spot Footprints")).toBeTruthy();
    expect(screen.getByText("Chief-Ray Spot Footprints")).toBeTruthy();
    expect(screen.getAllByText("FAN SPAN")).toHaveLength(4);
    expect(
      within(screen.getByRole("group", { name: "Presentation" })).getByRole<HTMLButtonElement>("button", {
        name: "Overlay",
      }).disabled,
    ).toBe(true);
  });
  it("keeps the refractive Chromatic tab markup byte-identical", async () => {
    const L = build(CATALOG_CONSTRUCTION_FIXTURES["sonnar-50f15"]);
    const markup = renderToStaticMarkup(
      <ChromaticTab
        L={L}
        t={themes.dark}
        focusT={0}
        zoomT={0}
        currentEPSD={L.EP.epSD}
        currentPhysStopSD={L.stopPhysSD}
      />,
    );
    await expect(markup).toMatchFileSnapshot("./fixtures/refractiveChromaticTab.txt");
  });

  it("renders visible off-axis color and an isolated design-path ray", () => {
    const renderChromatic = (key: string) => {
      const L = build(CATALOG_CONSTRUCTION_FIXTURES[key]);
      return render(
        <ChromaticTab
          L={L}
          t={themes.dark}
          focusT={0}
          zoomT={0}
          currentEPSD={L.EP.epSD}
          currentPhysStopSD={L.stopPhysSD}
        />,
      );
    };
    const nikon = renderChromatic("nikon-reflex-nikkor-1000mm-f11");
    const fan = screen.getByRole("img", { name: "Off-axis chromatic ray fan" });
    expect(within(fan).getByText("Image displacement (µm)")).toBeTruthy();
    expect(within(fan).getByText("-10", { selector: "text" })).toBeTruthy();
    expect(within(fan).getByText("10", { selector: "text" })).toBeTruthy();
    const path = (channel: string) => fan.querySelector(`path[data-chromatic-channel="${channel}"]`)?.getAttribute("d");
    expect(path("R")).toBeTruthy();
    expect(path("R")).not.toBe(path("G"));
    expect(path("G")).not.toBe(path("B"));
    nikon.unmount();

    renderChromatic("reference-maksutov-cassegrain-meniscus");
    const maksutovFan = screen.getByRole("img", { name: "Off-axis chromatic ray fan" });
    const green = maksutovFan.querySelector('path[data-chromatic-channel="G"]')!;
    expect(green.parentElement?.querySelector('circle[data-ray-status="transmitted"] title')?.textContent).toBe(
      "G at -55.0%: transmitted",
    );
  });

  it("opens folded chromatic and compares it with the ordinary refractive tab", () => {
    const folded = build(CATALOG_CONSTRUCTION_FIXTURES["reference-annular-obscured-mirror"]);
    const refractive = build(CATALOG_CONSTRUCTION_FIXTURES["sonnar-50f15"]);
    const publish = (presentation: PanelsSlice["analysisPresentation"]) => {
      const { store } = renderPanel(folded, refractive, {
        analysisDrawerTab: "chromatic",
        analysisPresentation: presentation,
      });
      act(() => {
        store.publish("a", { ...feedFor(folded), currentEPSD: folded.EP.epSD, currentPhysStopSD: folded.stopPhysSD });
        store.publish("b", {
          ...feedFor(refractive),
          currentEPSD: refractive.EP.epSD,
          currentPhysStopSD: refractive.stopPhysSD,
        });
      });
    };

    publish("side");
    expect(screen.getAllByText("Axial Color (LoCA)")).toHaveLength(2);
    expect(screen.getByText(/zone means/)).toBeTruthy();
    expect(screen.getByText(/authored blocker/)).toBeTruthy();
    expect(screen.getByText(/Chief-ray image-height spread/)).toBeTruthy();
    expect(screen.getByText("Chromatic Annulus-zone Field Focus (T/S)")).toBeTruthy();
    const fan = screen.getByRole("img", { name: "On-axis chromatic ray fan" });
    const green = fan.querySelector('path[data-chromatic-channel="G"]')!;
    expect(green.getAttribute("d")!.match(/M/g)).toHaveLength(2);
    expect(fan.querySelectorAll('[data-ray-status="obstructed"]').length).toBeGreaterThan(0);
    cleanup();

    publish("overlay");
    const plot = screen.getByRole("figure", { name: "Lateral color, both lenses" });
    expect(
      within(plot)
        .getAllByTestId("comparison-curve")
        .map((curve) => [curve.getAttribute("data-lens"), curve.getAttribute("data-series")]),
    ).toEqual([
      ["a", "zoneSpread"],
      ["b", "spread"],
    ]);
    const legend = within(plot.querySelector("figcaption")!);
    expect(legend.getByText("Zone-mean lateral color")).toBeTruthy();
    expect(legend.getByText("Lateral color")).toBeTruthy();
    expect(legend.getByText(/Zone-mean lateral color includes the annulus pair's chromatic coma/)).toBeTruthy();
    const lateral = within(screen.getByRole("row", { name: /^Max lateral color/ })).getAllByRole("cell");
    expect(lateral[2].textContent).toBe("—");
  });
});
