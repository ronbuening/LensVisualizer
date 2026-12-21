// @vitest-environment jsdom

import { afterEach, describe, expect, it, onTestFinished, vi, beforeEach } from "vitest";
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { flushSync } from "react-dom";
import AnalysisDrawerContent from "../../../../../src/components/layout/lensDiagram/AnalysisDrawerContent.js";
import { ANALYSIS_TAB_RENDERERS } from "../../../../../src/components/layout/lensDiagram/analysisTabRenderers.js";
import { ANALYSIS_TABS } from "../../../../../src/components/layout/lensDiagram/analysisTabs.js";
import type { RuntimeLens } from "../../../../../src/types/optics.js";
import type { AnalysisTabId } from "../../../../../src/types/state.js";
import type { Theme } from "../../../../../src/types/theme.js";
import type { PerspectiveTraceContext } from "../../../../../src/optics/perspective/trace.js";
import type { AnalysisComputationContext } from "../../../../../src/optics/analysis/analysisContext.js";

import {
  AnalysisWorkerClient,
  type AnalysisComputeMessage,
  type AnalysisWorkerRequest,
  type AnalysisWorkerReply,
} from "../../../../../src/components/hooks/analysisWorkerClient.js";
import { useAnalysisJob, useTabAnalysisRequest } from "../../../../../src/components/hooks/useAnalysisJob.js";
import { buildSimplePositiveElementLens } from "../../../optics/testLensFixtures.js";
import { analysisJobs, analysisSectionAvailability } from "../../../../../src/optics/analysis.js";
import * as movementSupport from "../../../../../src/optics/analysis/analysisMovementSupport.js";

const {
  mockAberrationsPanel,
  mockAnalysisFieldGeometry,
  mockBokehTab,
  mockChromaticTab,
  mockComaTab,
  mockMtfTab,
  mockDistortionTab,
  mockFieldMapTab,
  mockFocusBreathingTab,
  mockPupilAberrationTab,
  mockPrepareRuntimeState,
  mockPreparedState,
  mockOpticalSummaryTab,
  mockVignettingTab,
} = vi.hoisted(() => ({
  mockAberrationsPanel: vi.fn(),
  mockAnalysisFieldGeometry: vi.fn(),
  mockBokehTab: vi.fn(),
  mockChromaticTab: vi.fn(),
  mockComaTab: vi.fn(),
  mockMtfTab: vi.fn(),
  mockDistortionTab: vi.fn(),
  mockFieldMapTab: vi.fn(),
  mockFocusBreathingTab: vi.fn(),
  mockPupilAberrationTab: vi.fn(),
  mockOpticalSummaryTab: vi.fn(),
  mockPreparedState: {
    cacheKey: "test:0:0:0",
    lens: { key: "test-lens" },
    focusT: 0,
    zoomT: 0,
    aberrationT: 0,
  },
  mockPrepareRuntimeState: vi.fn(),
  mockVignettingTab: vi.fn(),
}));

vi.mock("../../../../../src/optics/fieldGeometry.js", () => ({
  computeAnalysisFieldGeometryAtState: mockAnalysisFieldGeometry,
}));

vi.mock("../../../../../src/optics/optics.js", async () => {
  const actual = await vi.importActual("../../../../../src/optics/optics.js");
  return {
    ...actual,
    prepareRuntimeState: mockPrepareRuntimeState,
  };
});

vi.mock("../../../../../src/components/display/analysis/AberrationsPanel.js", () => ({
  default: (props: Record<string, unknown>) => {
    mockAberrationsPanel(props);
    return <div>{`Aberrations:${String(props.expanded)}`}</div>;
  },
}));

vi.mock("../../../../../src/components/display/analysis/BokehTab.js", () => ({
  default: (props: Record<string, unknown>) => {
    mockBokehTab(props);
    return <div>Bokeh</div>;
  },
}));

vi.mock("../../../../../src/components/display/analysis/ChromaticTab.js", () => ({
  default: (props: Record<string, unknown>) => {
    mockChromaticTab(props);
    return <div>Chromatic</div>;
  },
}));

vi.mock("../../../../../src/components/display/analysis/DistortionTab.js", () => ({
  default: (props: Record<string, unknown>) => {
    mockDistortionTab(props);
    return <div>Distortion</div>;
  },
}));

vi.mock("../../../../../src/components/display/analysis/ComaTab.js", () => ({
  default: (props: Record<string, unknown>) => {
    mockComaTab(props);
    return <div>Coma</div>;
  },
}));

vi.mock("../../../../../src/components/display/analysis/MtfTab.js", () => ({
  default: (props: Record<string, unknown>) => {
    mockMtfTab(props);
    return <div>MTF</div>;
  },
}));

vi.mock("../../../../../src/components/display/analysis/FocusBreathingTab.js", () => ({
  default: (props: Record<string, unknown>) => {
    mockFocusBreathingTab(props);
    return <div>Breathing</div>;
  },
}));

vi.mock("../../../../../src/components/display/analysis/OpticalSummaryTab.js", () => ({
  default: (props: Record<string, unknown>) => {
    mockOpticalSummaryTab(props);
    return <div>Summary</div>;
  },
}));

vi.mock("../../../../../src/components/display/analysis/fieldMap/FieldMapTab.js", () => ({
  default: (props: Record<string, unknown>) => {
    mockFieldMapTab(props);
    return <div>Field map</div>;
  },
}));

vi.mock("../../../../../src/components/display/analysis/PupilAberrationTab.js", () => ({
  default: (props: Record<string, unknown>) => {
    mockPupilAberrationTab(props);
    return <div>Pupils</div>;
  },
}));

vi.mock("../../../../../src/components/display/analysis/VignettingTab.js", () => ({
  default: (props: Record<string, unknown>) => {
    mockVignettingTab(props);
    return <div>Vignetting</div>;
  },
}));

const baseProps = {
  activeTab: "aberrations",
  L: { N: 2, isFoldedOptics: false, S: [], stopIdx: 0 } as unknown as RuntimeLens,
  t: { value: "#0f0", panelDivider: "#333", panelBg: "#111", desc: "#aaa" } as Theme,
  zPos: [0, 5],
  focusT: 0,
  zoomT: 0,
  dynamicEFL: 50,
  currentEPSD: 10,
  currentPhysStopSD: 5,
  aberrationsExpanded: true,
  onAberrationsExpandedChange: vi.fn(),
};

function perspectiveContext(cacheKey: string, active: boolean): PerspectiveTraceContext {
  return { cacheKey, pose: { active }, state: mockPreparedState } as unknown as PerspectiveTraceContext;
}

function preparedStateAt(focusT: number, zoomT = 0, aberrationT = 0) {
  return {
    ...mockPreparedState,
    cacheKey: `test:${focusT}:${zoomT}:${aberrationT}`,
    focusT,
    zoomT,
    aberrationT,
  };
}

function perspectiveContextAt(cacheKey: string, focusT: number): PerspectiveTraceContext {
  return {
    cacheKey,
    pose: { active: true },
    state: preparedStateAt(focusT),
  } as unknown as PerspectiveTraceContext;
}

describe("AnalysisDrawerContent", () => {
  afterEach(() => {
    cleanup();
  });

  beforeEach(() => {
    mockAberrationsPanel.mockReset();
    mockAnalysisFieldGeometry.mockReset().mockImplementation((focusT: number) => ({
      halfFieldDeg: 10 + focusT,
      yRatio: 1,
      b: 2,
      epRatio: 3,
    }));
    mockBokehTab.mockReset();
    mockChromaticTab.mockReset();
    mockComaTab.mockReset();
    mockMtfTab.mockReset();
    mockDistortionTab.mockReset();
    mockFieldMapTab.mockReset();
    mockFocusBreathingTab.mockReset();
    mockPupilAberrationTab.mockReset();
    mockOpticalSummaryTab.mockReset();
    mockPrepareRuntimeState.mockReset();
    mockPrepareRuntimeState.mockReturnValue(mockPreparedState);
    mockVignettingTab.mockReset();
  });

  it.each([
    ["distortion", mockDistortionTab],
    ["fieldMap", mockFieldMapTab],
  ] as const)("shows the folded-optics guard for %s", (activeTab, tab) => {
    render(<AnalysisDrawerContent {...baseProps} L={{ ...baseProps.L, isFoldedOptics: true }} activeTab={activeTab} />);

    expect(screen.getByText(/Folded mirror optical path detected/)).toBeTruthy();
    expect(screen.getByText(/not available for folded mirror systems yet/)).toBeTruthy();
    expect(tab).not.toHaveBeenCalled();
  });

  it("opens Chromatic on an axial folded path", () => {
    render(<AnalysisDrawerContent {...baseProps} L={{ ...baseProps.L, isFoldedOptics: true }} activeTab="chromatic" />);

    expect(screen.getByText("Chromatic")).toBeTruthy();
    expect(mockChromaticTab).toHaveBeenCalled();
  });

  it("opens Coma on folded optics", () => {
    render(<AnalysisDrawerContent {...baseProps} L={{ ...baseProps.L, isFoldedOptics: true }} activeTab="coma" />);

    expect(screen.getByText("Coma")).toBeTruthy();
    expect(mockComaTab).toHaveBeenCalled();
  });

  it("opens Vignetting in the folded drawer", () => {
    render(
      <AnalysisDrawerContent {...baseProps} L={{ ...baseProps.L, isFoldedOptics: true }} activeTab="vignetting" />,
    );
    expect(screen.getByText("Vignetting")).toBeTruthy();
    expect(mockVignettingTab).toHaveBeenCalled();
  });

  it.each([
    ["aberrations", mockAberrationsPanel],
    ["chromatic", mockChromaticTab],
    ["coma", mockComaTab],
    ["distortion", mockDistortionTab],
    ["vignetting", mockVignettingTab],
    ["bokeh", mockBokehTab],
  ] as const)("guards the %s tab for finite-only focus", (activeTab, tab) => {
    render(
      <AnalysisDrawerContent
        {...baseProps}
        L={{ ...baseProps.L, focusRange: { kind: "fixed" } }}
        activeTab={activeTab}
      />,
    );
    expect(
      screen.getByText("Not available for finite-focus lenses yet: this analysis traces an object at infinity."),
    ).toBeTruthy();
    expect(tab).not.toHaveBeenCalled();
  });

  it("opens the distortion tab only for the path whose refusal was removed", () => {
    const clear = { ...baseProps.L, isFoldedOptics: true };
    const annular = { ...clear, S: [{ innerSd: 2 }] } as unknown as RuntimeLens;
    const override = vi
      .spyOn(movementSupport, "analysisSectionAvailability")
      .mockImplementation((section, pose, lens) =>
        movementSupport.analysisSectionAvailabilityWithPathRefusals(section, pose, lens, {
          "folded-clear": ["field-curvature", "chromatic", "coma", "vignetting"],
        }),
      );
    onTestFinished(() => override.mockRestore());
    expect(analysisSectionAvailability("distortion", null, clear).available).toBe(true);
    const { rerender } = render(<AnalysisDrawerContent {...baseProps} L={clear} activeTab="distortion" />);
    expect(screen.getByText("Distortion")).toBeTruthy();

    rerender(<AnalysisDrawerContent {...baseProps} L={annular} activeTab="distortion" />);
    expect(screen.getByText(/not available for folded mirror systems yet/)).toBeTruthy();
    expect(screen.queryByText("Distortion")).toBeNull();

    rerender(<AnalysisDrawerContent {...baseProps} L={clear} activeTab="fieldMap" />);
    expect(screen.getByText(/not available for folded mirror systems yet/)).toBeTruthy();
    expect(mockFieldMapTab).not.toHaveBeenCalled();

    rerender(<AnalysisDrawerContent {...baseProps} L={clear} activeTab="mtf" />);
    expect(screen.getByText("MTF")).toBeTruthy();
  });

  it("allows folded optics to use the mirror-safe aberrations tab", () => {
    render(
      <AnalysisDrawerContent {...baseProps} L={{ ...baseProps.L, isFoldedOptics: true }} activeTab="aberrations" />,
    );

    expect(screen.getByText(/Folded mirror optical path detected/)).toBeTruthy();
    expect(screen.getByText("Aberrations:true")).toBeTruthy();
    expect(mockAberrationsPanel).toHaveBeenCalledTimes(1);
  });

  it("allows folded optics to use the metadata-only focus breathing tab", () => {
    render(<AnalysisDrawerContent {...baseProps} L={{ ...baseProps.L, isFoldedOptics: true }} activeTab="breathing" />);

    expect(screen.getByText(/Folded mirror optical path detected/)).toBeTruthy();
    expect(screen.getByText("Breathing")).toBeTruthy();
    expect(mockFocusBreathingTab).toHaveBeenCalledTimes(1);
  });

  it("allows folded optics to use the mirror-safe pupils tab", () => {
    render(<AnalysisDrawerContent {...baseProps} L={{ ...baseProps.L, isFoldedOptics: true }} activeTab="pupils" />);

    expect(screen.getByText(/Folded mirror optical path detected/)).toBeTruthy();
    expect(screen.getByText("Pupils")).toBeTruthy();
    expect(mockPupilAberrationTab).toHaveBeenCalledTimes(1);
  });

  it("routes active movement tabs through a perspective-aware analysis context", () => {
    const moved = perspectiveContext("perspective:shift=3:tilt=2", true);
    render(<AnalysisDrawerContent {...baseProps} activeTab="distortion" perspectiveTraceContext={moved} />);

    expect(screen.getByText("Distortion")).toBeTruthy();
    expect(screen.queryByText(/centered-lens computation is suppressed/)).toBeNull();
    const context = mockDistortionTab.mock.calls.at(-1)?.[0].analysisContext as AnalysisComputationContext;
    expect(context.perspectiveTraceContext).toBe(moved);
    expect(context.sectionAvailability("distortion")).toMatchObject({ available: true, mode: "perspective" });
  });

  it("holds the settled analysis during a drag and releases the final inputs once", () => {
    const props = {
      ...baseProps,
      activeTab: "distortion" as const,
      perspectiveTraceContext: perspectiveContextAt("pose:0", 0),
    };
    const { rerender } = render(<AnalysisDrawerContent {...props} />);
    const initial = mockDistortionTab.mock.calls[0][0].analysisContext as AnalysisComputationContext;
    expect(initial.analysisQuality).toBe("settled");
    expect(initial.sampling).toEqual({});
    mockPrepareRuntimeState.mockImplementation((_lens, focusT: number) => preparedStateAt(focusT));

    rerender(<AnalysisDrawerContent {...props} sliderInteracting />);
    rerender(
      <AnalysisDrawerContent
        {...props}
        focusT={0.25}
        perspectiveTraceContext={perspectiveContextAt("pose:0.25", 0.25)}
        sliderInteracting
      />,
    );
    const finalProps = { ...props, focusT: 0.75, perspectiveTraceContext: perspectiveContextAt("pose:0.75", 0.75) };
    rerender(<AnalysisDrawerContent {...finalProps} sliderInteracting />);

    for (const [tab] of mockDistortionTab.mock.calls) {
      expect(tab.focusT).toBe(0);
      expect(tab.analysisContext).toBe(initial);
    }
    expect(screen.getByText("Updates when the slider stops.")).toBeTruthy();
    expect(screen.getByText("Distortion").closest('[aria-busy="true"]')).toBeTruthy();
    expect(mockPrepareRuntimeState).toHaveBeenCalledTimes(1);
    expect(mockAnalysisFieldGeometry).toHaveBeenCalledExactlyOnceWith(0, 0, baseProps.L, 0);

    act(() => {
      // Inspect the release before React flushes the deferred analysis.
      flushSync(() => rerender(<AnalysisDrawerContent {...finalProps} sliderInteracting={false} />));
      expect(screen.getByText("Updates when the slider stops.")).toBeTruthy();
      expect(screen.getByText("Distortion").closest('[aria-busy="true"]')).toBeTruthy();
    });

    const updatedTabs = mockDistortionTab.mock.calls.filter(([tab]) => tab.analysisContext !== initial);
    expect(updatedTabs).toHaveLength(1);
    expect(updatedTabs[0][0].focusT).toBe(finalProps.focusT);
    const updated = updatedTabs[0][0].analysisContext as AnalysisComputationContext;
    expect(updated.analysisQuality).toBe("settled");
    expect(updated.perspectiveTraceContext).toBe(finalProps.perspectiveTraceContext);
    expect(mockPrepareRuntimeState).toHaveBeenCalledTimes(2);
    expect(mockAnalysisFieldGeometry).toHaveBeenCalledTimes(2);
    expect(mockAnalysisFieldGeometry).toHaveBeenLastCalledWith(finalProps.focusT, 0, baseProps.L, 0);
    const releasedField = mockAnalysisFieldGeometry.mock.results[1].value;
    expect(updatedTabs[0][0].fieldGeometry).toBe(releasedField);
    expect(updated.request.fieldGeometry).toEqual(releasedField);
    expect(screen.queryByText("Updates when the slider stops.")).toBeNull();
    expect(screen.getByText("Distortion").closest('[aria-busy="false"]')).toBeTruthy();
  });

  it("retains the analysis context cache across unrelated rerenders", () => {
    const moved = perspectiveContext("perspective:shift=3:tilt=2", true);
    const { rerender } = render(
      <AnalysisDrawerContent {...baseProps} activeTab="summary" perspectiveTraceContext={moved} />,
    );
    const first = mockOpticalSummaryTab.mock.calls.at(-1)?.[0].analysisContext as AnalysisComputationContext;

    rerender(
      <AnalysisDrawerContent
        {...baseProps}
        activeTab="summary"
        perspectiveTraceContext={moved}
        aberrationsExpanded={false}
      />,
    );
    const second = mockOpticalSummaryTab.mock.calls.at(-1)?.[0].analysisContext as AnalysisComputationContext;

    expect(second).toBe(first);
  });

  it("reuses the analysis field across layout and aperture changes", () => {
    const props = { ...baseProps, activeTab: "summary" as const, zoomT: 0.5, aberrationT: 0.3 };
    const { rerender } = render(<AnalysisDrawerContent {...props} />);
    const first = mockOpticalSummaryTab.mock.calls.at(-1)?.[0].analysisContext as AnalysisComputationContext;
    rerender(<AnalysisDrawerContent {...props} zPos={[...baseProps.zPos]} />);
    const repeated = mockOpticalSummaryTab.mock.calls.at(-1)?.[0].analysisContext as AnalysisComputationContext;
    expect(repeated.request).toBe(first.request);
    expect(repeated).toBe(first);
    rerender(<AnalysisDrawerContent {...props} currentPhysStopSD={3} currentEPSD={6} />);
    expect(mockAnalysisFieldGeometry).toHaveBeenCalledExactlyOnceWith(0, props.zoomT, props.L, props.aberrationT);
    const tab = mockOpticalSummaryTab.mock.calls.at(-1)?.[0];
    expect(tab.fieldGeometry).toBe(mockAnalysisFieldGeometry.mock.results[0].value);
    expect(tab.analysisContext.request.fieldGeometry).toEqual(tab.fieldGeometry);
  });

  it("keeps intrinsic summary available and invalidates its context on shift/tilt-only changes", async () => {
    const shifted = perspectiveContext("perspective:shift=2:tilt=0", true);
    const tilted = perspectiveContext("perspective:shift=0:tilt=2", true);
    const { rerender } = render(
      <AnalysisDrawerContent {...baseProps} activeTab="summary" perspectiveTraceContext={shifted} />,
    );
    const shiftedContext = mockOpticalSummaryTab.mock.calls.at(-1)?.[0].analysisContext as AnalysisComputationContext;

    expect(screen.getByText("Summary")).toBeTruthy();
    expect(shiftedContext.perspectiveTraceContext).toBe(shifted);
    expect(shiftedContext.perspectiveCacheKey).toBe(shifted.cacheKey);
    expect(shiftedContext.sectionAvailability("summary").mode).toBe("intrinsic");

    rerender(<AnalysisDrawerContent {...baseProps} activeTab="summary" perspectiveTraceContext={tilted} />);
    await waitFor(() => {
      const latest = mockOpticalSummaryTab.mock.calls.at(-1)?.[0].analysisContext as AnalysisComputationContext;
      expect(latest.perspectiveCacheKey).toBe(tilted.cacheKey);
    });
    const tiltedContext = mockOpticalSummaryTab.mock.calls.at(-1)?.[0].analysisContext as AnalysisComputationContext;
    expect(tiltedContext).not.toBe(shiftedContext);
    expect(tiltedContext.cacheKey).not.toBe(shiftedContext.cacheKey);
  });

  it("defers rapid slider changes as one coherent scalar and perspective snapshot", async () => {
    mockPrepareRuntimeState.mockImplementation((_lens, focusT: number, zoomT: number, aberrationT: number) =>
      preparedStateAt(focusT, zoomT, aberrationT),
    );
    const { rerender } = render(
      <AnalysisDrawerContent
        {...baseProps}
        activeTab="summary"
        perspectiveTraceContext={perspectiveContextAt("pose:0", 0)}
      />,
    );

    rerender(
      <AnalysisDrawerContent
        {...baseProps}
        activeTab="summary"
        focusT={0.25}
        dynamicEFL={51}
        currentEPSD={9}
        perspectiveTraceContext={perspectiveContextAt("pose:0.25", 0.25)}
      />,
    );
    rerender(
      <AnalysisDrawerContent
        {...baseProps}
        activeTab="summary"
        focusT={0.75}
        dynamicEFL={54}
        currentEPSD={7}
        perspectiveTraceContext={perspectiveContextAt("pose:0.75", 0.75)}
      />,
    );

    await waitFor(() => {
      const latest = mockOpticalSummaryTab.mock.calls.at(-1)?.[0].analysisContext as AnalysisComputationContext;
      expect(latest.preparedState.focusT).toBe(0.75);
      expect(latest.perspectiveTraceContext?.state.focusT).toBe(0.75);
      expect(latest.dynamicEFL).toBe(54);
      expect(latest.currentEPSD).toBe(7);
    });
  });

  it("immediately adopts each replacement lens with its own sliders and perspective context during a drag", () => {
    const lensA = baseProps.L;
    const lensB = { ...baseProps.L } as RuntimeLens;
    const stateFor = (lens: RuntimeLens, focusT: number) => {
      const key = lens === lensB ? "lens-b" : "lens-a";
      return { ...mockPreparedState, focusT, cacheKey: `${key}:${focusT}:0:0`, lens: { key } };
    };
    const drawer = (L: RuntimeLens, focusT: number) => {
      const perspectiveTraceContext = {
        cacheKey: "centered",
        pose: { active: false },
        state: stateFor(L, focusT),
      } as unknown as PerspectiveTraceContext;
      return (
        <AnalysisDrawerContent
          {...baseProps}
          activeTab="summary"
          L={L}
          focusT={focusT}
          perspectiveTraceContext={perspectiveTraceContext}
          sliderInteracting
        />
      );
    };
    mockPrepareRuntimeState.mockImplementation(stateFor);
    const { rerender } = render(drawer(lensA, 0));

    act(() => {
      // Both switches can commit before the deferred value catches up to the first.
      for (const [lens, focusT] of [
        [lensB, 0.5],
        [lensA, 0.75],
      ] as const) {
        mockOpticalSummaryTab.mockClear();
        flushSync(() => rerender(drawer(lens, focusT)));
        expect(mockOpticalSummaryTab).toHaveBeenCalled();
        for (const [tab] of mockOpticalSummaryTab.mock.calls) {
          expect(tab.L).toBe(lens);
          expect(tab.focusT).toBe(focusT);
          const context = tab.analysisContext as AnalysisComputationContext;
          expect(context.preparedState).toEqual(stateFor(lens, focusT));
          expect(context.perspectiveTraceContext?.state).toEqual(context.preparedState);
        }
      }
    });
    rerender(drawer(lensA, 1));
    expect(mockOpticalSummaryTab.mock.calls.at(-1)?.[0].focusT).toBe(0.75);
  });

  it("has exactly one renderer for every registered analysis tab and maps each tab to its component", () => {
    const expectations: Record<
      AnalysisTabId,
      { mock: ReturnType<typeof vi.fn>; text: string; props: Record<string, unknown> }
    > = {
      summary: { mock: mockOpticalSummaryTab, text: "Summary", props: { preparedState: mockPreparedState } },
      aberrations: {
        mock: mockAberrationsPanel,
        text: "Aberrations:true",
        props: {
          expanded: true,
          onExpandedChange: baseProps.onAberrationsExpandedChange,
          preparedState: mockPreparedState,
        },
      },
      chromatic: { mock: mockChromaticTab, text: "Chromatic", props: { preparedState: mockPreparedState } },
      coma: { mock: mockComaTab, text: "Coma", props: { aberrationT: 0.37, preparedState: mockPreparedState } },
      mtf: { mock: mockMtfTab, text: "MTF", props: { preparedState: mockPreparedState } },
      bokeh: { mock: mockBokehTab, text: "Bokeh", props: { preparedState: mockPreparedState } },
      distortion: { mock: mockDistortionTab, text: "Distortion", props: { preparedState: mockPreparedState } },
      breathing: { mock: mockFocusBreathingTab, text: "Breathing", props: {} },
      vignetting: { mock: mockVignettingTab, text: "Vignetting", props: { preparedState: mockPreparedState } },
      pupils: {
        mock: mockPupilAberrationTab,
        text: "Pupils",
        props: { aberrationT: 0.37, preparedState: mockPreparedState },
      },
      fieldMap: { mock: mockFieldMapTab, text: "Field map", props: { preparedState: mockPreparedState } },
    };
    const registeredTabIds = ANALYSIS_TABS.map((tab) => tab.id).sort();
    expect(Object.keys(ANALYSIS_TAB_RENDERERS).sort()).toEqual(registeredTabIds);
    expect(Object.keys(expectations).sort()).toEqual(registeredTabIds);

    for (const tab of ANALYSIS_TABS) {
      const { mock, text, props } = expectations[tab.id];
      render(<AnalysisDrawerContent {...baseProps} activeTab={tab.id} aberrationT={0.37} />);

      expect(screen.getByText(text)).toBeTruthy();
      expect(mock).toHaveBeenCalledTimes(1);
      expect(mock.mock.calls[0][0]).toMatchObject(props);
      for (const other of Object.values(expectations)) {
        if (other.mock !== mock) expect(other.mock).not.toHaveBeenCalled();
      }

      cleanup();
      Object.values(expectations).forEach((expectation) => expectation.mock.mockClear());
    }
  });
});

function BestFocusReadout({ context }: { context?: AnalysisComputationContext }) {
  const request = useTabAnalysisRequest(context);
  const { data, pending } = useAnalysisJob("computeBestFocusZ", request);
  return <output data-pending={pending}>{data ?? "First result pending"}</output>;
}

function workerPort() {
  const port = {
    postMessage: vi.fn<(message: AnalysisWorkerRequest) => void>(),
    terminate: vi.fn(),
    onmessage: (_event: MessageEvent<AnalysisWorkerReply>) => {},
  };
  const jobs = () =>
    port.postMessage.mock.calls.map(([message]) => message).filter((message) => message.type === "compute");
  const reply = ({ id, method }: AnalysisComputeMessage, value: number | Error) => {
    const data: AnalysisWorkerReply =
      value instanceof Error
        ? { type: "error", id, method, name: value.name, message: value.message }
        : { type: "result", id, method, data: value };
    act(() => port.onmessage(new MessageEvent("message", { data })));
  };
  return { port, jobs, reply };
}

describe("live analysis drawer", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("advances through completed states during a drag and clears the readout on a lens switch", () => {
    const { port, jobs, reply } = workerPort();
    const createWorker = vi.fn(() => port as unknown as Worker);
    const lens = buildSimplePositiveElementLens();
    const client = new AnalysisWorkerClient(lens, createWorker);
    const submit = vi.spyOn(client, "compute");
    const fallback = vi.spyOn(analysisJobs, "computeBestFocusZ");
    mockAnalysisFieldGeometry.mockClear();
    vi.spyOn(ANALYSIS_TAB_RENDERERS, "summary").mockImplementation(({ analysisContext }) => (
      <BestFocusReadout context={analysisContext} />
    ));
    mockPrepareRuntimeState.mockReturnValue(mockPreparedState);
    const props = { ...baseProps, L: lens, activeTab: "summary" as const, workerClient: client };
    expect(createWorker).not.toHaveBeenCalled();
    const { rerender, unmount } = render(<AnalysisDrawerContent {...props} />);
    expect(screen.getByText("First result pending").closest('[aria-busy="true"]')).toBeTruthy();
    rerender(<AnalysisDrawerContent {...props} focusT={0.25} sliderInteracting />);
    rerender(<AnalysisDrawerContent {...props} focusT={0.75} sliderInteracting />);
    const [first, older, latest] = jobs();
    expect(jobs().map((job) => job.state.focusT)).toEqual([0, 0.25, 0.75]);
    expect(new Set(submit.mock.calls.map(([, , receive]) => receive)).size).toBe(1);
    expect(port.postMessage.mock.calls.filter(([message]) => message.type === "init")).toHaveLength(1);
    reply(first, 10);
    expect(screen.getByText("10").dataset.pending).toBe("true");
    reply(older, 20);
    expect(screen.getByText("20").dataset.pending).toBe("true");
    expect(screen.getByText("20").closest('[aria-busy="true"]')).toBeTruthy();
    expect(screen.queryByText("Updates when the slider stops.")).toBeNull();
    reply(latest, 30);
    expect(screen.getByText("30").dataset.pending).toBe("false");
    expect(screen.getByText("30").closest('[aria-busy="false"]')).toBeTruthy();

    rerender(<AnalysisDrawerContent {...props} focusT={1} sliderInteracting />);
    expect(screen.getByText("30").dataset.pending).toBe("true");
    const outstanding = jobs().at(-1)!;
    const nextLens = buildSimplePositiveElementLens("next-analysis-lens");
    const next = workerPort();
    const nextProps = {
      ...props,
      L: nextLens,
      workerClient: new AnalysisWorkerClient(nextLens, () => next.port as unknown as Worker),
    };
    rerender(<AnalysisDrawerContent {...nextProps} sliderInteracting />);
    expect(port.postMessage).toHaveBeenLastCalledWith({
      type: "cancel",
      id: outstanding.id,
      method: outstanding.method,
    });
    reply(outstanding, 40);
    expect(screen.getByText("First result pending")).toBeTruthy();
    expect(screen.queryByText("30")).toBeNull();
    expect(mockAnalysisFieldGeometry).not.toHaveBeenCalled();
    expect(fallback).not.toHaveBeenCalled();

    rerender(<AnalysisDrawerContent {...nextProps} focusT={0.5} sliderInteracting />);
    unmount();
    const cancels = next.port.postMessage.mock.calls
      .map(([message]) => message)
      .filter((message) => message.type === "cancel");
    expect(cancels).toEqual(next.jobs().map(({ id, method }) => ({ type: "cancel", id, method })));
  });

  it("throws only an error computed for the live key", () => {
    const { port, jobs, reply } = workerPort();
    const L = buildSimplePositiveElementLens();
    const client = new AnalysisWorkerClient(L, () => port as unknown as Worker);
    vi.spyOn(ANALYSIS_TAB_RENDERERS, "summary").mockImplementation(({ analysisContext }) => (
      <BestFocusReadout context={analysisContext} />
    ));
    mockPrepareRuntimeState.mockReturnValue(mockPreparedState);
    const props = { ...baseProps, L, activeTab: "summary" as const, workerClient: client };
    const { rerender } = render(<AnalysisDrawerContent {...props} />);
    reply(jobs()[0], 10);
    rerender(<AnalysisDrawerContent {...props} focusT={0.25} sliderInteracting />);
    rerender(<AnalysisDrawerContent {...props} focusT={0.5} sliderInteracting />);
    const [, older, current] = jobs();
    reply(older, new Error("superseded state"));
    expect(screen.getByText("10").dataset.pending).toBe("true");
    expect(() => reply(current, new Error("current state"))).toThrow("current state");
  });

  it("falls back to the held synchronous snapshot when the worker cannot start", () => {
    const L = buildSimplePositiveElementLens();
    const fallback = vi.spyOn(analysisJobs, "computeBestFocusZ").mockReturnValue(12);
    const client = new AnalysisWorkerClient(L, () => {
      throw new Error("Worker unavailable");
    });
    vi.spyOn(ANALYSIS_TAB_RENDERERS, "summary").mockImplementation(({ analysisContext }) => (
      <BestFocusReadout context={analysisContext} />
    ));
    mockPrepareRuntimeState.mockReturnValue(mockPreparedState);
    const props = { ...baseProps, L, activeTab: "summary" as const, workerClient: client };
    const { rerender } = render(<AnalysisDrawerContent {...props} />);
    expect(screen.getByText("12")).toBeTruthy();
    rerender(<AnalysisDrawerContent {...props} focusT={0.5} sliderInteracting />);
    expect(screen.getByText("Updates when the slider stops.")).toBeTruthy();
    expect(fallback).toHaveBeenCalledTimes(1);
    expect(client.getStatus()).toBe("unavailable");
  });
});
