// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Dispatch } from "react";
import ComparisonAnalysisSheet from "../../../../src/comparison/analysis/ComparisonAnalysisSheet.js";
import { ComparisonSliderContext } from "../../../../src/comparison/ComparisonContent.js";
import {
  computeAperturePair,
  computeFocusPair,
  computeMovementPair,
  computeZoomPair,
} from "../../../../src/comparison/comparisonSliders.js";
import { createComparisonAnalysisStore } from "../../../../src/comparison/analysis/comparisonAnalysisStore.js";
import type { PaneAnalysisFeed } from "../../../../src/components/layout/lensDiagram/useAnalysisSession.js";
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
import type { LensAction, PanelsSlice } from "../../../../src/types/state.js";
import type { RuntimeLens } from "../../../../src/types/optics.js";
import { buildSimplePositiveElementLens } from "../../optics/testLensFixtures.js";

/* The sheet is under test, not the tabs: each tab body names its tab and lens. */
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

function feedFor(L: RuntimeLens): PaneAnalysisFeed {
  return {
    systemKey: L.source.key,
    workerClient: null,
    L,
    zPos: [...prepareRuntimeState(L, 0, 0).z],
    focusT: 0,
    zoomT: 0,
    aberrationT: 0,
    dynamicEFL: L.EFL,
    currentEPSD: L.EFL / L.FOPEN / 2,
    currentPhysStopSD: L.EFL / L.FOPEN / 2,
    fNumber: L.FOPEN,
    perspectiveTraceContext: null,
  };
}

function renderSheet(panels: Partial<PanelsSlice> = {}) {
  const LA = buildSimplePositiveElementLens("sheet-a");
  const LB = buildSimplePositiveElementLens("sheet-b");
  const base = createInitialState({}, {}, false, CATALOG_KEYS);
  const state = { ...base, panels: { ...base.panels, analysisDrawerOpen: true, ...panels } };
  const dispatch = vi.fn<Dispatch<LensAction>>();
  const store = createComparisonAnalysisStore();
  const value: LensCtxValue = { state, theme: themes.dark, isWide: false, updateURLWithSliders: vi.fn() };
  const sliders = {
    focusPair: computeFocusPair(0, LA, LB),
    aperturePair: computeAperturePair(0, LA, LB),
    zoomPair: computeZoomPair(0, LA, LB),
    movementPair: computeMovementPair(0, 0, LA, LB),
    sharedFocusT: 0,
    sharedStopdownT: 0,
    sharedZoomT: 0,
    sharedShiftMm: 0,
    sharedTiltDeg: 0,
    onSharedFocusChange: vi.fn(),
    onSharedStopdownChange: vi.fn(),
    onSharedShiftChange: vi.fn(),
    onSharedTiltChange: vi.fn(),
    onFocusPointerDown: vi.fn(),
    onAperturePointerDown: vi.fn(),
    onSliderPointerUp: vi.fn(),
  };
  render(
    <LensStateContext.Provider value={value}>
      <LensDispatchContext.Provider value={dispatch}>
        <PanelStateContext.Provider value={state.panels}>
          <ComparisonSliderContext.Provider value={sliders}>
            <ComparisonAnalysisSheet
              theme={themes.dark}
              LA={LA}
              LB={LB}
              store={store}
              sliderInteracting={false}
              sliders={<div data-testid="sliders" />}
            />
          </ComparisonSliderContext.Provider>
        </PanelStateContext.Provider>
      </LensDispatchContext.Provider>
    </LensStateContext.Provider>,
  );
  act(() => {
    store.publish("a", feedFor(LA));
    store.publish("b", feedFor(LB));
  });
  return { dispatch, LA, LB };
}

afterEach(() => cleanup());

describe("ComparisonAnalysisSheet", () => {
  it("shows both lenses stacked, or one lens, in a single scroller", () => {
    const { LA, LB } = renderSheet({ analysisDrawerTab: "bokeh" });
    const sheet = screen.getByRole("region", { name: "BOKEH comparison analysis" });
    const bodies = () => screen.getAllByTestId("tab-body").map((body) => body.textContent);
    const view = (name: string) =>
      within(screen.getByRole("group", { name: "Lenses shown" })).getByRole("button", { name });

    expect(view("Both").getAttribute("aria-pressed")).toBe("true");
    expect(bodies()).toEqual(["bokeh:sheet-a", "bokeh:sheet-b"]);
    // Stacked cells are named, since no column head sits above them.
    expect(screen.getAllByRole("heading", { level: 4 }).map((heading) => heading.textContent)).toEqual([
      `A${LA.source.name}`,
      `B${LB.source.name}`,
    ]);
    expect(screen.queryByRole("group", { name: "Lens A" })).toBeNull();
    const scrollers = Array.from(sheet.querySelectorAll<HTMLElement>("*")).filter(
      (element) => element.style.overflowY === "auto" && element.querySelector('[data-testid="tab-body"]'),
    );
    expect(scrollers).toHaveLength(1);

    fireEvent.click(view("B"));
    expect(bodies()).toEqual(["bokeh:sheet-b"]);
    expect(screen.getByRole("group", { name: "Lens B" })).toBeTruthy();
    expect(screen.queryByRole("group", { name: "Lens A" })).toBeNull();
    expect(screen.queryByRole("heading", { level: 4 })).toBeNull();

    fireEvent.click(view("A"));
    expect(bodies()).toEqual(["bokeh:sheet-a"]);
  });

  it("scrolls its tab strip, folds the sliders to a readout and closes from the button or Escape", () => {
    const { dispatch } = renderSheet({ analysisDrawerTab: "bokeh" });
    const close = { type: "SET_PANEL_EXPANDED", panel: "analysisDrawerOpen", expanded: false };

    const strip = screen.getByRole("group", { name: "Aberrations & distortions" });
    expect(strip.style.gridTemplateColumns).toContain("minmax(96px, 1fr)");
    expect(strip.parentElement?.style.overflowX).toBe("auto");
    fireEvent.click(screen.getByRole("button", { name: "COMA" }));
    expect(dispatch).toHaveBeenCalledWith({ type: "SET_ANALYSIS_TAB", tab: "coma" });

    const footer = screen.getByRole("button", { name: /^SLIDERS/ });
    expect(footer.getAttribute("aria-expanded")).toBe("false");
    expect(footer.textContent).toMatch(/A .+ · f\/.+B .+ · f\//);
    expect(screen.queryByTestId("sliders")).toBeNull();
    fireEvent.click(footer);
    expect(screen.getByTestId("sliders")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Close analysis" }));
    expect(dispatch).toHaveBeenCalledWith(close);
    dispatch.mockClear();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(dispatch).toHaveBeenCalledWith(close);
  });

  it("opens with a deep-linked tab scrolled into the tab strip", () => {
    // A 300 px strip; the active tab sits at 400–496, beyond its right edge.
    const rect = (left: number, width: number) => ({ left, right: left + width, width }) as DOMRect;
    const rects = vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
      return this.getAttribute("aria-pressed") === "true" ? rect(400, 96) : rect(0, 300);
    });
    const scrolled: number[] = [];
    Object.defineProperty(Element.prototype, "scrollLeft", {
      configurable: true,
      get: () => 0,
      set: (value: number) => scrolled.push(value),
    });
    try {
      renderSheet({ analysisDrawerTab: "bokeh" });
      expect(screen.getByRole("button", { name: "BOKEH" }).getAttribute("aria-pressed")).toBe("true");
      expect(scrolled).toEqual([400 + 96 - 300 + 24]);
    } finally {
      rects.mockRestore();
      delete (Element.prototype as { scrollLeft?: number }).scrollLeft;
    }
  });
});
