// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Profiler, type Dispatch } from "react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import LensDiagramPanel from "../../../../src/components/layout/LensDiagramPanel.js";
import DiagramControls from "../../../../src/components/controls/DiagramControls.js";
import SliderControl from "../../../../src/components/controls/SliderControl.js";
import LensTaxonomyBadges from "../../../../src/components/controls/LensTaxonomyBadges.js";
import ElementInspector from "../../../../src/components/display/ElementInspector.js";
import DiagramLegend from "../../../../src/components/display/DiagramLegend.js";
import { PanelStateContext } from "../../../../src/utils/state/LensContext.js";
import { installMatchMediaMock, makeTestLensState, renderWithLensContext } from "../../../testUtils.js";
import DiagramControlPanel from "../../../../src/components/layout/DiagramControlPanel.js";
import themes from "../../../../src/utils/theme/themes.js";
import { buildSimplePositiveElementLens, buildVariableStopGapLens } from "../../optics/testLensFixtures.js";
import type { LensAction } from "../../../../src/types/state.js";
import type { ElementData } from "../../../../src/types/optics.js";

vi.mock("../../../../src/components/controls/DiagramControls.js", async (importOriginal) => ({
  default: vi.fn(
    (await importOriginal<typeof import("../../../../src/components/controls/DiagramControls.js")>()).default,
  ),
}));

vi.mock("../../../../src/components/controls/SliderControl.js", async (importOriginal) => ({
  default: vi.fn(
    (await importOriginal<typeof import("../../../../src/components/controls/SliderControl.js")>()).default,
  ),
}));

vi.mock("../../../../src/components/controls/LensTaxonomyBadges.js", () => ({ default: vi.fn(() => null) }));

vi.mock("../../../../src/components/display/ElementInspector.js", () => ({
  default: vi.fn(({ info }: { info: { name: string } }) => <div data-testid="element-inspector">{info.name}</div>),
}));

vi.mock("../../../../src/components/display/DiagramLegend.js", () => ({
  default: vi.fn(({ onOpenAbbeDiagram }: { onOpenAbbeDiagram: () => void }) => (
    <button data-testid="diagram-legend" onClick={onOpenAbbeDiagram}>
      Legend
    </button>
  )),
}));

vi.mock("../../../../src/components/layout/lensDiagram/AnalysisDrawerContent.js", () => ({
  default: ({ sliderInteracting }: { sliderInteracting: boolean }) => (
    <span data-testid="interacting">{String(sliderInteracting)}</span>
  ),
}));

function props(info: object | null = null) {
  const lens = buildSimplePositiveElementLens("test-diagram-control-panel");
  return {
    L: lens,
    t: themes.dark,
    compact: false,
    isWide: true,
    useSideLayout: false,
    headerHeight: 0,
    showSliders: true,
    zoomT: 0,
    aberrationT: 0,
    focusT: 0,
    shiftMm: 0,
    tiltDeg: 0,
    stopdownT: 0,
    fNumber: 2,
    currentFOPEN: 2,
    currentPhysStopSD: 4,
    baseEPSD: 5,
    dynamicEFL: 50,
    paraxialWorkingFNum: { status: "computed" as const, value: 2 },
    showEffectiveFocalLength: false,
    onToggleEffectiveFocalLength: vi.fn(),
    showEffectiveAperture: false,
    onToggleEffectiveAperture: vi.fn(),
    varReadouts: [],
    aberrationReadouts: [],
    focusExpanded: false,
    apertureExpanded: false,
    legendExpanded: false,
    onZoomChange: vi.fn(),
    onAberrationChange: vi.fn(),
    onFocusChange: vi.fn(),
    onStopdownChange: vi.fn(),
    onShiftChange: vi.fn(),
    onTiltChange: vi.fn(),
    onFocusExpandedChange: vi.fn(),
    onApertureExpandedChange: vi.fn(),
    onLegendExpandedChange: vi.fn(),
    onSliderPointerUp: vi.fn(),
    beginInteraction: vi.fn(),
    endInteraction: vi.fn(),
    onChangeActivity: vi.fn(),
    info: info as ElementData | null,
    showOnAxis: true,
    showOffAxis: "edge" as const,
    showChromatic: false,
    chromR: true,
    chromG: true,
    chromB: true,
    chromV: false,
    chromaticRayFanSpread: null,
    rayTracksF: false,
    onOpenAbbeDiagram: vi.fn(),
  };
}

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

function renderLensPanel({
  drawerOpen = false,
  showSliders = true,
  sideLayoutEnabled = false,
  detailsExpanded = true,
} = {}) {
  installMatchMediaMock();
  const L = buildVariableStopGapLens([
    [1, 2],
    [2, 3],
    [3, 4],
  ]);
  const state = makeTestLensState({
    lens: { comparing: !showSliders },
    panels: { focusExpanded: true, analysisDrawerOpen: drawerOpen },
  });
  const commits = vi.fn();
  const pointerUp = vi.fn();
  const dispatch = vi.fn<Dispatch<LensAction>>();
  const comparisonDetails = showSliders ? undefined : { expanded: detailsExpanded, onChange: vi.fn() };
  const panel = (stopdownT: number, focusT = 0, zoomT = 0) => (
    <MemoryRouter>
      <PanelStateContext.Provider value={state.panels}>
        <Profiler id="panel" onRender={commits}>
          <LensDiagramPanel
            lensKey={L.source.key}
            runtimeLens={L}
            scaleRatio={null}
            panelId="a"
            compact={!showSliders}
            sideLayoutEnabled={sideLayoutEnabled}
            comparisonDetails={comparisonDetails}
            showSliders={showSliders}
            stopdownT={stopdownT}
            focusT={focusT}
            zoomT={zoomT}
          />
        </Profiler>
      </PanelStateContext.Provider>
    </MemoryRouter>
  );
  const { rerender } = renderWithLensContext(panel(0), { state, dispatch, updateURLWithSliders: pointerUp });
  return {
    tick: (stopdownT: number, focusT?: number, zoomT?: number) => rerender(panel(stopdownT, focusT, zoomT)),
    commits,
    dispatch,
    pointerUp,
  };
}

describe("DiagramControlPanel", () => {
  it("renders controls and legend when no element is selected", () => {
    const panelProps = props();
    render(<DiagramControlPanel {...panelProps} apertureExpanded />);

    fireEvent.click(screen.getByRole("button", { name: /Show paraxial working f-number/ }));
    fireEvent.click(screen.getByTestId("diagram-legend"));
    expect(panelProps.onToggleEffectiveAperture).toHaveBeenCalledTimes(1);
    expect(panelProps.onOpenAbbeDiagram).toHaveBeenCalledTimes(1);
  });

  it("redraws only the affected control rows and keeps header, legend and selected inspector out of aperture ticks", () => {
    const { tick, dispatch } = renderLensPanel();
    expect(vi.mocked(SliderControl).mock.calls.map(([props]) => props.label)).toEqual(["ZOOM", "FOCUS", "APERTURE"]);
    expect(LensTaxonomyBadges).toHaveBeenCalled();
    expect(DiagramLegend).toHaveBeenCalled();
    vi.clearAllMocks();
    tick(0.4);
    expect(vi.mocked(SliderControl).mock.calls.map(([props]) => props.label)).toEqual(["APERTURE"]);
    expect(LensTaxonomyBadges).not.toHaveBeenCalled();
    expect(DiagramLegend).not.toHaveBeenCalled();

    fireEvent.mouseEnter(screen.getByRole("button", { name: /Select lens element/ }));
    expect(ElementInspector).toHaveBeenCalled();
    vi.clearAllMocks();
    tick(0.6);
    expect(ElementInspector).not.toHaveBeenCalled();
    expect(LensTaxonomyBadges).not.toHaveBeenCalled();
    vi.clearAllMocks();
    tick(0.6, 0.5);
    expect(vi.mocked(SliderControl).mock.calls.map(([props]) => props.label)).toEqual(["FOCUS"]);
    fireEvent.change(screen.getByRole("slider", { name: "ZOOM" }), { target: { value: "1" } });
    expect(dispatch).toHaveBeenCalledWith({ type: "SET_ZOOM_T", value: 1, focusT: 0.5 });
  });

  it.each([false, true])(
    "commits drag start, release and timeout once (side layout enabled=%s)",
    (sideLayoutEnabled) => {
      vi.useFakeTimers();
      const { commits, pointerUp } = renderLensPanel({ drawerOpen: true, sideLayoutEnabled });
      const slider = screen.getByRole("slider", { name: "APERTURE" });
      const flag = screen.getByTestId("interacting");
      const addListener = vi.spyOn(document, "addEventListener");
      commits.mockClear();
      fireEvent.pointerDown(slider);
      expect(flag.textContent).toBe("true");
      expect(commits).toHaveBeenCalledTimes(1);
      commits.mockClear();
      fireEvent.pointerUp(slider);
      expect(flag.textContent).toBe("false");
      expect(commits).toHaveBeenCalledTimes(1);
      expect(pointerUp).toHaveBeenCalledTimes(1);

      commits.mockClear();
      fireEvent.change(slider, { target: { value: "0.2" } });
      expect(flag.textContent).toBe("true");
      act(() => vi.advanceTimersByTime(149));
      fireEvent.change(slider, { target: { value: "0.3" } });
      act(() => vi.advanceTimersByTime(149));
      expect(flag.textContent).toBe("true");
      commits.mockClear();
      act(() => vi.advanceTimersByTime(1));
      expect(flag.textContent).toBe("false");
      expect(commits).toHaveBeenCalledTimes(1);
      expect(pointerUp).toHaveBeenCalledTimes(1);
      expect(addListener.mock.calls.filter(([event]) => event === "keydown")).toHaveLength(0);
    },
  );

  it.each([false, true])(
    "skips hidden comparison sliders and updates visible header readouts (details=%s)",
    (detailsExpanded) => {
      const { tick } = renderLensPanel({ showSliders: false, detailsExpanded });
      expect(LensTaxonomyBadges).toHaveBeenCalled();
      vi.mocked(LensTaxonomyBadges).mockClear();
      tick(0.4);
      expect(LensTaxonomyBadges).toHaveBeenCalledTimes(detailsExpanded ? 1 : 0);
      expect(screen.getByTestId("diagram-legend")).toBeTruthy();
      expect(DiagramControls).not.toHaveBeenCalled();
    },
  );

  it("keeps bottom controls internally scrollable in fixed-height desktop mode", () => {
    const { container } = render(<DiagramControlPanel {...props()} fillAvailableHeight />);

    const panel = container.firstElementChild as HTMLElement | null;
    expect(panel?.style.flex).toBe("0 0 auto");
    expect(panel?.style.maxHeight).toBe("42%");
    expect(panel?.style.overflowY).toBe("auto");
  });

  it("lets side controls fill the fixed-height body without viewport math", () => {
    const { container } = render(<DiagramControlPanel {...props()} useSideLayout fillAvailableHeight />);

    const panel = container.firstElementChild as HTMLElement | null;
    expect(panel?.style.height).toBe("100%");
    expect(panel?.style.maxHeight).toBe("none");
    expect(panel?.style.minHeight).toBe("0px");
  });

  it("renders the element inspector for selected element info", () => {
    render(<DiagramControlPanel {...props({ id: 1, name: "L1", label: "L1", type: "positive", nd: 1.5 })} />);
    expect(screen.getByTestId("element-inspector").textContent).toBe("L1");
    expect(screen.queryByTestId("diagram-legend")).toBeNull();
  });
});
