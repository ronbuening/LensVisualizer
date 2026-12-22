// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Dispatch, ReactNode } from "react";
import LensDiagramPanel from "../../../../src/components/layout/LensDiagramPanel.js";
import type { LensAction, LensState } from "../../../../src/types/state.js";
import type { RuntimeLens } from "../../../../src/types/optics.js";
import type { PerspectiveTraceContext } from "../../../../src/optics/perspective/trace.js";
import { CATALOG_KEYS } from "../../../../src/utils/catalog/lensCatalog.js";
import {
  LensDispatchContext,
  LensStateContext,
  PanelStateContext,
  type LensCtxValue,
} from "../../../../src/utils/state/LensContext.js";
import { createInitialState } from "../../../../src/utils/state/lensReducer.js";
import themes from "../../../../src/utils/theme/themes.js";
import { makeLensComputationResult, makeRayTracingResult } from "../../../testUtils.js";

const mocks = vi.hoisted(() => {
  const adapters = {
    onAnalysisDrawerToggle: vi.fn(),
    onAnalysisTabChange: vi.fn(),
    onAberrationsExpandedChange: vi.fn(),
    onEffectiveApertureChange: vi.fn(),
    onZoomChange: vi.fn(),
    onFocusChange: vi.fn(),
    onStopdownChange: vi.fn(),
    onFocusExpandedChange: vi.fn(),
    onApertureExpandedChange: vi.fn(),
    onLegendExpandedChange: vi.fn(),
    onSliderPointerUp: vi.fn(),
    onAbbeShowGlassTypeChange: vi.fn(),
    onShowOnAxisChange: vi.fn(),
    onShowOffAxisChange: vi.fn(),
    onRayTracksFChange: vi.fn(),
    onShowChromaticChange: vi.fn(),
    onChromRChange: vi.fn(),
    onChromGChange: vi.fn(),
    onChromBChange: vi.fn(),
    onShowPupilsChange: vi.fn(),
    onShowCardinalsChange: vi.fn(),
    onShowCardinalDimensionsChange: vi.fn(),
    onHeaderInfoExpandedChange: vi.fn(),
    onZoomPanToggle: vi.fn(),
    onGlassMapOpenChange: vi.fn(),
    onChromaticOverlayChange: vi.fn(),
    onPetzvalOverlayChange: vi.fn(),
  };
  const zoomReset = vi.fn();
  const lensComputation = vi.fn();
  const rayTracing = vi.fn();
  const loadedState = vi.fn();
  const errorState = vi.fn();
  return { adapters, zoomReset, lensComputation, rayTracing, loadedState, errorState };
});

/* Hook mock shapes come from testUtils.mockLensDiagramHooks; factories are async
   with dynamic imports because vi.mock calls are hoisted above imports. Overrides
   pin this file's values and delegate to the vi.hoisted spies above. */
vi.mock(
  "../../../../src/components/hooks/useLensComputation.js",
  async () =>
    (await import("../../../testUtils.js")).mockLensDiagramHooks({
      useLensComputation: (props: unknown) => mocks.lensComputation(props),
    }).useLensComputation,
);

vi.mock(
  "../../../../src/components/hooks/useRayTracing.js",
  async () =>
    (await import("../../../testUtils.js")).mockLensDiagramHooks({
      useRayTracing: (props: unknown) => mocks.rayTracing(props),
    }).useRayTracing,
);

vi.mock(
  "../../../../src/components/hooks/useDispatchAdapters.js",
  async () =>
    (await import("../../../testUtils.js")).mockLensDiagramHooks({
      useDispatchAdapters: () => mocks.adapters,
    }).useDispatchAdapters,
);

vi.mock(
  "../../../../src/components/hooks/useOverlayState.js",
  async () => (await import("../../../testUtils.js")).mockLensDiagramHooks().useOverlayState,
);

vi.mock(
  "../../../../src/components/hooks/useHeaderHeight.js",
  async () =>
    (await import("../../../testUtils.js")).mockLensDiagramHooks({
      useHeaderHeight: () => ({ headerRef: { current: null }, headerHeight: 88 }),
    }).useHeaderHeight,
);

vi.mock(
  "../../../../src/components/hooks/useFlashOverlay.js",
  async () =>
    (await import("../../../testUtils.js")).mockLensDiagramHooks({
      useFlashOverlay: () => ({ flashKey: 7, flashVisible: true, flashFading: false }),
    }).useFlashOverlay,
);

vi.mock(
  "../../../../src/components/hooks/useSideLayoutDetection.js",
  async () =>
    (await import("../../../testUtils.js")).mockLensDiagramHooks({
      useSideLayoutDetection: () => true,
    }).useSideLayoutDetection,
);

vi.mock("../../../../src/components/hooks/useViewBoxZoom.js", async () => {
  const { makeViewBoxZoomResult, mockLensDiagramHooks } = await import("../../../testUtils.js");
  return mockLensDiagramHooks({
    useViewBoxZoom: () => makeViewBoxZoomResult({ reset: mocks.zoomReset }),
  }).useViewBoxZoom;
});

vi.mock("../../../../src/utils/useMediaQuery.js", () => ({
  default: () => false,
}));

vi.mock("../../../../src/components/controls/DiagramHeader.js", () => ({
  default: () => <div data-testid="diagram-header">Header</div>,
}));

vi.mock("../../../../src/components/layout/lensDiagram/AnalysisDrawerContent.js", () => ({
  default: ({
    activeTab,
    perspectiveTraceContext,
    sliderInteracting,
  }: {
    activeTab: string;
    perspectiveTraceContext?: PerspectiveTraceContext | null;
    sliderInteracting: boolean;
  }) => (
    <div
      data-testid="analysis-content"
      data-perspective-cache-key={perspectiveTraceContext?.cacheKey}
      data-interacting={sliderInteracting}
    >
      {activeTab}
    </div>
  ),
}));

vi.mock("../../../../src/components/layout/lensDiagram/LensDiagramErrorState.js", () => ({
  default: (props: Record<string, unknown>) => {
    mocks.errorState(props);
    return <div>{String(props.title)}</div>;
  },
}));

vi.mock("../../../../src/components/layout/lensDiagram/LensDiagramLoadedState.js", () => ({
  default: (props: Record<string, unknown>) => {
    mocks.loadedState(props);
    const computed = props.computed as Record<string, unknown>;
    const interactions = props.interactions as Record<string, unknown>;
    return (
      <div>
        <div data-testid="loaded-state">{`act:${String(computed.act ?? "none")} sel:${String(
          computed.sel ?? "none",
        )}`}</div>
        <div data-testid="analysis-slot">{props.analysisContent as ReactNode}</div>
        <div data-testid="header-slot">{props.header as ReactNode}</div>
        <button type="button" onClick={() => (interactions.onHover as (eid: number | null) => void)(1)}>
          hover-one
        </button>
        <button type="button" onClick={() => (interactions.onSelect as (eid: number | null) => void)(1)}>
          select-one
        </button>
        <button type="button" onClick={() => (props.overlays as { openAbbeDiagram: () => void }).openAbbeDiagram()}>
          open-glass-map
        </button>
        <button type="button" onClick={() => (interactions.onZoomPanToggle as (active: boolean) => void)(false)}>
          zoom-off
        </button>
      </div>
    );
  },
}));

function runtimeLens(): RuntimeLens {
  return {
    key: "mock-lens",
    name: "Mock Lens",
    svgW: 1200,
    svgH: 600,
    elements: [{ id: 1, nd: 1.5 }],
  } as unknown as RuntimeLens;
}

function computation(overrides: Record<string, unknown> = {}) {
  return makeLensComputationResult({
    L: runtimeLens(),
    IMG_MM: 43,
    zPos: [10],
    sx: (z: number) => z,
    sy: (y: number) => y,
    clampedRayEnd: 100,
    CX: 20,
    IX: 900,
    stopZ: 12,
    baseEPSD: 8,
    currentEPSD: 8,
    filterId: "mock-filter",
    ...overrides,
  });
}

function makeState(overrides: Partial<LensState> = {}): LensState {
  const state = createInitialState({}, {}, true, CATALOG_KEYS);
  return {
    ...state,
    ...overrides,
    lens: { ...state.lens, ...overrides.lens },
    display: { ...state.display, ...overrides.display },
    rays: { ...state.rays, ...overrides.rays },
    sliders: { ...state.sliders, ...overrides.sliders },
    sharedSliders: { ...state.sharedSliders, ...overrides.sharedSliders },
    panels: { ...state.panels, ...overrides.panels },
    overlays: { ...state.overlays, ...overrides.overlays },
  };
}

function renderPanel(
  state = makeState(),
  dispatch = vi.fn<Dispatch<LensAction>>(),
  visibility: {
    showControls?: boolean;
    showSliders?: boolean;
    sharedAnalysisControls?: boolean;
    onAnalysisFeed?: (feed: unknown) => void;
  } = {},
  isWide = true,
) {
  const value: LensCtxValue = { state, theme: themes.dark, isWide, updateURLWithSliders: vi.fn() };
  const panel = (externalSliderInteracting?: boolean) => (
    <LensStateContext.Provider value={value}>
      <LensDispatchContext.Provider value={dispatch}>
        <PanelStateContext.Provider value={state.panels}>
          <LensDiagramPanel
            lensKey="lens-a"
            scaleRatio={null}
            panelId="a"
            compact={false}
            {...visibility}
            externalSliderInteracting={externalSliderInteracting}
          />
        </PanelStateContext.Provider>
      </LensDispatchContext.Provider>
    </LensStateContext.Provider>
  );
  const view = render(panel());
  return { ...view, setExternalSliderInteracting: (value: boolean) => view.rerender(panel(value)) };
}

describe("LensDiagramPanel orchestration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.lensComputation.mockReturnValue(computation());
    mocks.rayTracing.mockReturnValue(makeRayTracingResult());
  });

  afterEach(() => cleanup());

  it("requests cardinal elements for either display and a working f-number only for a visible aperture readout", () => {
    const state = makeState();
    const check = (cardinals: boolean, working: boolean, visibility = {}) => {
      const view = renderPanel(state, undefined, visibility);
      expect(mocks.lensComputation.mock.lastCall?.[0]).toMatchObject({
        showCardinalElements: cardinals,
        showWorkingFNumber: working,
      });
      view.unmount();
    };
    check(false, false);
    state.rays.showCardinals = true;
    state.panels.showEffectiveAperture = true;
    check(true, true);
    state.rays.showCardinals = false;
    state.rays.showCardinalDimensions = true;
    check(true, false, { showSliders: false });
    check(true, false, { showControls: false });
    state.panels.zoomPanActive = true;
    check(true, false);
  });

  it("clamps heavy-lens rays and signals the drawer while either slider source is active", () => {
    mocks.lensComputation.mockReturnValue(computation({ L: { ...runtimeLens(), N: 32 } }));
    const state = makeState();
    state.rays.rayDensity = "diagnostic";
    state.panels.analysisDrawerOpen = true;
    const { setExternalSliderInteracting } = renderPanel(state);
    const expectInteraction = (active: boolean) => {
      expect(mocks.rayTracing.mock.lastCall?.[0].rayDensity).toBe(active ? "normal" : "diagnostic");
      expect(screen.getByTestId("analysis-content").getAttribute("data-interacting")).toBe(String(active));
    };
    expectInteraction(false);
    setExternalSliderInteracting(true);
    expectInteraction(true);
    const { beginInteraction, endInteraction } = mocks.loadedState.mock.lastCall?.[0].interactions;
    act(() => beginInteraction());
    setExternalSliderInteracting(false);
    expectInteraction(true);
    act(() => endInteraction());
    expectInteraction(false);
  });

  it("routes build, shape, and ray errors to the shared error state", () => {
    mocks.lensComputation.mockReturnValueOnce(computation({ buildError: new Error("build") }));
    const { rerender } = renderPanel();
    expect(screen.getByText("Failed to build lens")).toBeTruthy();
    expect(mocks.errorState.mock.calls[0][0]).toMatchObject({
      component: "LensDiagramPanel (buildLens)",
      title: "Failed to build lens",
    });

    mocks.lensComputation.mockReturnValueOnce(computation({ shapeError: new Error("shape") }));
    rerender(
      <LensStateContext.Provider
        value={{ state: makeState(), theme: themes.dark, isWide: true, updateURLWithSliders: vi.fn() }}
      >
        <LensDispatchContext.Provider value={vi.fn()}>
          <PanelStateContext.Provider value={makeState().panels}>
            <LensDiagramPanel lensKey="lens-a" scaleRatio={null} panelId="a" compact={false} />
          </PanelStateContext.Provider>
        </LensDispatchContext.Provider>
      </LensStateContext.Provider>,
    );
    expect(screen.getByText("Failed to compute lens element shapes")).toBeTruthy();

    mocks.lensComputation.mockReturnValue(computation());
    mocks.rayTracing.mockReturnValueOnce(makeRayTracingResult({ rayError: new Error("ray") }));
    rerender(
      <LensStateContext.Provider
        value={{ state: makeState(), theme: themes.dark, isWide: true, updateURLWithSliders: vi.fn() }}
      >
        <LensDispatchContext.Provider value={vi.fn()}>
          <PanelStateContext.Provider value={makeState().panels}>
            <LensDiagramPanel lensKey="lens-a" scaleRatio={null} panelId="a" compact={false} />
          </PanelStateContext.Provider>
        </LensDispatchContext.Provider>
      </LensStateContext.Provider>,
    );
    expect(screen.getByText("Ray tracing failed")).toBeTruthy();
  });

  it("wires loaded state, optional analysis content, and zoom reset", () => {
    const state = makeState({
      panels: {
        ...makeState().panels,
        analysisDrawerOpen: true,
        analysisDrawerTab: "vignetting",
        zoomPanActive: true,
      },
    });
    renderPanel(state);

    expect(screen.getByTestId("analysis-content").textContent).toBe("vignetting");
    expect(screen.queryByTestId("diagram-header")).toBeNull();

    fireEvent.click(screen.getByText("zoom-off"));

    expect(mocks.zoomReset).toHaveBeenCalledTimes(1);
    expect(mocks.adapters.onZoomPanToggle).toHaveBeenCalledWith(false);
    expect(mocks.loadedState.mock.calls.at(-1)?.[0]).toMatchObject({
      computed: {
        focusT: 0,
        zoomT: 0,
        stopdownT: 0,
      },
      displayFlags: {
        useSideLayout: true,
        flashVisible: true,
      },
    });
  });

  it("draws nothing and publishes its analysis inputs while the shared comparison workspace is open", () => {
    const panels = { ...makeState().panels, analysisDrawerOpen: true, analysisDrawerTab: "mtf" as const };
    const onAnalysisFeed = vi.fn();
    const { unmount } = renderPanel(makeState({ panels }), undefined, { sharedAnalysisControls: true, onAnalysisFeed });

    expect(mocks.loadedState).not.toHaveBeenCalled();
    expect(screen.queryByTestId("analysis-content")).toBeNull();
    expect(mocks.lensComputation.mock.calls.at(-1)?.[0]).toMatchObject({
      skipDiagramGeometry: true,
      showCardinalElements: false,
    });
    expect(mocks.rayTracing.mock.calls.at(-1)?.[0]).toMatchObject({
      showOnAxis: false,
      showOffAxis: "off",
      showChromatic: false,
    });
    expect(onAnalysisFeed.mock.calls.at(-1)?.[0]).toMatchObject({ systemKey: "lens-a", focusT: 0, zPos: [10] });

    unmount();
    expect(onAnalysisFeed.mock.calls.at(-1)?.[0]).toBeNull();
  });

  it("keeps drawing in shared mode while a pane overlay needs the diagram, without a drawer of its own", () => {
    const panels = { ...makeState().panels, analysisDrawerOpen: true, groupMovementOpen: true };
    const onAnalysisFeed = vi.fn();
    renderPanel(makeState({ panels }), undefined, { sharedAnalysisControls: true, onAnalysisFeed });

    expect(mocks.loadedState).toHaveBeenCalled();
    expect(screen.queryByTestId("analysis-content")).toBeNull();
    expect(mocks.lensComputation.mock.calls.at(-1)?.[0]).toMatchObject({ skipDiagramGeometry: false });
    expect(onAnalysisFeed.mock.calls.at(-1)?.[0]).toBeNull();
  });

  it("keeps drawing on a narrow screen while it publishes for the shared sheet, with no drawer of its own", () => {
    const panels = { ...makeState().panels, analysisDrawerOpen: true };
    const onAnalysisFeed = vi.fn();
    const shared = { sharedAnalysisControls: true, onAnalysisFeed };
    const { unmount } = renderPanel(makeState({ panels }), undefined, shared, false);

    expect(mocks.loadedState.mock.calls.at(-1)?.[0].displayFlags.analysisControls).toBe("sheet");
    expect(screen.queryByTestId("analysis-content")).toBeNull();
    expect(mocks.lensComputation.mock.calls.at(-1)?.[0]).toMatchObject({ skipDiagramGeometry: false });
    expect(onAnalysisFeed.mock.calls.at(-1)?.[0]).toMatchObject({ systemKey: "lens-a", focusT: 0 });
    unmount();

    // Closed, or in zoom mode, there is no sheet to feed.
    onAnalysisFeed.mockClear();
    renderPanel(makeState({ panels: { ...panels, zoomPanActive: true } }), undefined, shared, false);
    expect(onAnalysisFeed.mock.calls.at(-1)?.[0]).toBeNull();
  });

  it("resolves sliders to published stations only in single-lens patent-positions mode", () => {
    const sliders = { focusT: 0.37, zoomT: 0.4, aberrationT: 0.2, stopdownT: 0.5, shiftMm: 0, tiltDeg: 0 };
    const patentPanels = { ...makeState().panels, patentPositions: true };
    mocks.lensComputation.mockReturnValue(computation({ focusT: 1, zoomT: 0.5, aberrationT: 0, stopdownT: 0 }));

    renderPanel(makeState({ sliders, panels: patentPanels }));
    expect(mocks.lensComputation.mock.calls.at(-1)?.[0]).toMatchObject({
      focusT: 0.37,
      zoomT: 0.4,
      aberrationT: 0.2,
      stopdownT: 0.5,
      snapToPublishedStations: true,
    });
    /* Everything downstream renders with what the hook resolved, not with the requested sliders. */
    expect(mocks.loadedState.mock.calls.at(-1)?.[0]).toMatchObject({
      computed: { focusT: 1, zoomT: 0.5, aberrationT: 0, stopdownT: 0 },
      displayFlags: { patentPositions: true },
    });
    expect(mocks.rayTracing.mock.calls.at(-1)?.[0]).toMatchObject({ focusT: 1, zoomT: 0.5, aberrationT: 0 });

    cleanup();
    renderPanel(makeState({ sliders, panels: patentPanels, lens: { ...makeState().lens, comparing: true } }));
    expect(mocks.lensComputation.mock.calls.at(-1)?.[0]).toMatchObject({ snapToPublishedStations: false });
    expect(mocks.loadedState.mock.calls.at(-1)?.[0]).toMatchObject({ displayFlags: { patentPositions: false } });

    cleanup();
    renderPanel(makeState({ sliders }));
    expect(mocks.lensComputation.mock.calls.at(-1)?.[0]).toMatchObject({ snapToPublishedStations: false });
  });

  it("passes the fixed-camera perspective trace context to ray orchestration", () => {
    const perspectiveTraceContext = {
      cacheKey: "perspective:shift=2:tilt=1",
      pose: { active: true },
    } as unknown as PerspectiveTraceContext;
    mocks.lensComputation.mockReturnValueOnce(computation({ perspectiveTraceContext }));

    renderPanel(
      makeState({
        panels: { ...makeState().panels, analysisDrawerOpen: true },
      }),
    );

    expect(mocks.rayTracing).toHaveBeenCalledWith(
      expect.objectContaining({
        perspectiveTraceContext,
      }),
    );
    expect(mocks.rayTracing.mock.calls[0]?.[0]).not.toHaveProperty("movementTransform");
    expect(screen.getByTestId("analysis-content").getAttribute("data-perspective-cache-key")).toBe(
      perspectiveTraceContext.cacheKey,
    );
  });

  it("tracks hover locally and dispatches selected element changes", () => {
    const dispatch = vi.fn<Dispatch<LensAction>>();
    renderPanel(makeState(), dispatch);

    fireEvent.click(screen.getByText("hover-one"));
    expect(screen.getByTestId("loaded-state").textContent).toBe("act:1 sel:none");

    fireEvent.click(screen.getByText("select-one"));
    expect(dispatch).toHaveBeenCalledWith({ type: "SET_SELECTED_ELEMENT", panelId: "a", elementId: 1 });
  });

  it("reads selected element and glass-map state from reducer-backed panel state", () => {
    renderPanel(makeState({ panels: { ...makeState().panels, selectedElementIdA: 1, glassMapOpen: true } }));

    expect(screen.getByTestId("loaded-state").textContent).toBe("act:1 sel:1");
    expect(mocks.loadedState.mock.calls.at(-1)?.[0].overlays.showAbbeDiagram).toBe(true);

    fireEvent.click(screen.getByText("open-glass-map"));
    expect(mocks.adapters.onGlassMapOpenChange).toHaveBeenCalledWith(true);
  });
});
