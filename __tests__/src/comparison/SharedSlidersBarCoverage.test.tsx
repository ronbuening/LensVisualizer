// @vitest-environment jsdom

import { cleanup, fireEvent, render, renderHook, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import useStickySliders from "../../../src/comparison/useStickySliders.js";
import SharedSlidersBar from "../../../src/comparison/SharedSlidersBar.js";
import { buildSimplePositiveElementLens, buildVariableStopGapLens } from "../optics/testLensFixtures.js";
import themes from "../../../src/utils/theme/themes.js";
import type { RuntimeLens } from "../../../src/types/optics.js";
import type { ParaxialWorkingFNumberResult } from "../../../src/optics/optics.js";
import { computeAperturePair, computeFocusPair } from "../../../src/comparison/comparisonSliders.js";
import { buildLens } from "../../../src/optics/buildLens.js";
import { formatDist } from "../../../src/optics/optics.js";
import { createTemplate, setDraftFocusKind } from "../../../src/lensBuilder/draft.js";
import type {
  AperturePairResult,
  FocusPairResult,
  MovementPairResult,
  ZoomPairResult,
} from "../../../src/comparison/comparisonSliders.js";

function lens(overrides: Partial<RuntimeLens> & Record<string, unknown> = {}): RuntimeLens {
  return {
    name: "Mock Lens",
    EFL: 50,
    FOPEN: 2,
    maxFstop: 16,
    closeFocusM: 0.5,
    isZoom: false,
    varByIdx: { 0: [1, 2] },
    fstopSeries: [2, 2.8, 4, 5.6, 8, 11, 16],
    ...overrides,
  } as unknown as RuntimeLens;
}

const focusPair: FocusPairResult = {
  focusA: 0.25,
  focusB: 0.5,
  commonPoint: 0.5,
  minCloseFocus: 0.5,
  maxCloseFocus: 1,
};

const aperturePair: AperturePairResult = {
  stopdownA: 0.2,
  stopdownB: 0.4,
  fNumberA: 2.1,
  fNumberB: 2.2,
  limitingPanel: "b",
  commonPoint: 0.35,
  widerFOPEN: 1.4,
  narrowerFOPEN: 2,
  sharedMaxFstop: 16,
  attainableMaxFstop: 16,
};

function renderSharedSliders({
  LA = lens({ name: "A", FOPEN: 1.4 }),
  LB = lens({ name: "B", FOPEN: 2, closeFocusM: 1 }),
  zoomPair = null,
  movementPair = null,
  sharedZoomT = 0.5,
  sharedStopdownT = 0.3,
  currentAperturePair = aperturePair,
  currentFocusPair = focusPair,
  isWide = true,
  sharedShiftMm = 0,
  sharedTiltDeg = 0,
  showEffectiveFocalLength = false,
  showEffectiveAperture = false,
  dynamicEflA = 52,
  dynamicEflB = 50,
  paraxialWorkingFNumA = { status: "computed", value: 2.1 },
  paraxialWorkingFNumB = { status: "computed", value: 2.2 },
  onSharedFocusChange = vi.fn(),
  onSharedStopdownChange = vi.fn(),
  onSharedZoomChange = vi.fn(),
  onSharedShiftChange = vi.fn(),
  onSharedTiltChange = vi.fn(),
  onFocusPointerDown = vi.fn(),
  onAperturePointerDown = vi.fn(),
  onSliderPointerUp = vi.fn(),
  onToggleEffectiveFocalLength = vi.fn(),
  onToggleEffectiveAperture = vi.fn(),
  onOpenGroupMovement = vi.fn(),
}: {
  LA?: RuntimeLens;
  LB?: RuntimeLens;
  zoomPair?: ZoomPairResult | null;
  movementPair?: MovementPairResult | null;
  sharedZoomT?: number;
  sharedStopdownT?: number;
  currentAperturePair?: AperturePairResult;
  currentFocusPair?: FocusPairResult;
  isWide?: boolean;
  sharedShiftMm?: number;
  sharedTiltDeg?: number;
  showEffectiveFocalLength?: boolean;
  showEffectiveAperture?: boolean;
  dynamicEflA?: number;
  dynamicEflB?: number;
  paraxialWorkingFNumA?: ParaxialWorkingFNumberResult;
  paraxialWorkingFNumB?: ParaxialWorkingFNumberResult;
  onSharedFocusChange?: (value: number) => void;
  onSharedStopdownChange?: (value: number) => void;
  onSharedZoomChange?: (value: number) => void;
  onSharedShiftChange?: (value: number) => void;
  onSharedTiltChange?: (value: number) => void;
  onFocusPointerDown?: () => void;
  onAperturePointerDown?: () => void;
  onSliderPointerUp?: () => void;
  onToggleEffectiveFocalLength?: () => void;
  onToggleEffectiveAperture?: () => void;
  onOpenGroupMovement?: (mode: "focus" | "zoom" | "combined") => void;
} = {}) {
  return {
    ...render(
      <SharedSlidersBar
        LA={LA}
        LB={LB}
        sharedFocusT={0.25}
        sharedStopdownT={sharedStopdownT}
        sharedZoomT={sharedZoomT}
        sharedShiftMm={sharedShiftMm}
        sharedTiltDeg={sharedTiltDeg}
        onSharedFocusChange={onSharedFocusChange}
        onSharedStopdownChange={onSharedStopdownChange}
        onSharedZoomChange={onSharedZoomChange}
        onSharedShiftChange={onSharedShiftChange}
        onSharedTiltChange={onSharedTiltChange}
        onFocusPointerDown={onFocusPointerDown}
        onAperturePointerDown={onAperturePointerDown}
        onSliderPointerUp={onSliderPointerUp}
        focusPair={currentFocusPair}
        aperturePair={currentAperturePair}
        zoomPair={zoomPair}
        movementPair={movementPair}
        dynamicEflA={dynamicEflA}
        dynamicEflB={dynamicEflB}
        paraxialWorkingFNumA={paraxialWorkingFNumA}
        paraxialWorkingFNumB={paraxialWorkingFNumB}
        showEffectiveFocalLength={showEffectiveFocalLength}
        onToggleEffectiveFocalLength={onToggleEffectiveFocalLength}
        showEffectiveAperture={showEffectiveAperture}
        onToggleEffectiveAperture={onToggleEffectiveAperture}
        onOpenGroupMovement={onOpenGroupMovement}
        theme={themes.dark}
        isWide={isWide}
      />,
    ),
    callbacks: {
      onSharedFocusChange,
      onSharedStopdownChange,
      onSharedZoomChange,
      onSharedShiftChange,
      onSharedTiltChange,
      onFocusPointerDown,
      onAperturePointerDown,
      onSliderPointerUp,
      onToggleEffectiveFocalLength,
      onToggleEffectiveAperture,
      onOpenGroupMovement,
    },
  };
}

describe("SharedSlidersBar", () => {
  afterEach(() => cleanup());

  it("disables shared focus for two fixed panes and shows their individual distances", () => {
    const L = buildLens(setDraftFocusKind(createTemplate(), "fixed", 1));
    renderSharedSliders({ LA: L, LB: L, currentFocusPair: computeFocusPair(0, L, L) });
    expect((screen.getByRole("slider", { name: "FOCUS" }) as HTMLInputElement).disabled).toBe(true);
    expect(screen.getByText("Fixed focus")).toBeTruthy();
    expect(screen.getByText(`A: ${formatDist(0, L)}`)).toBeTruthy();
    expect(screen.getByText(`B: ${formatDist(0, L)}`)).toBeTruthy();
    expect(screen.queryByText("∞")).toBeNull();
  });

  it("lets presets and keyboard changes pass a sticky limit while drags still stop", () => {
    const dispatch = vi.fn();
    const { result } = renderHook(() => useStickySliders(dispatch, focusPair, aperturePair));
    renderSharedSliders({
      onSharedFocusChange: result.current.handleSharedFocusChange,
      onSharedStopdownChange: result.current.handleSharedStopdownChange,
      onFocusPointerDown: result.current.handleFocusPointerDown,
      onAperturePointerDown: result.current.handleAperturePointerDown,
    });
    const slider = screen.getByRole("slider", { name: "FOCUS" });
    fireEvent.pointerDown(slider);
    fireEvent.change(slider, { target: { value: "0.7" } });
    expect(dispatch).toHaveBeenLastCalledWith({ type: "SET_SHARED_FOCUS_T", value: 0.5 });
    fireEvent.pointerUp(slider);
    fireEvent.keyDown(slider, { key: "End" });
    fireEvent.change(slider, { target: { value: "1" } });
    expect(dispatch).toHaveBeenLastCalledWith({ type: "SET_SHARED_FOCUS_T", value: 1 });
    for (const f of [4, 8, 16]) {
      fireEvent.click(screen.getByRole("button", { name: `Set aperture to f/${f}` }));
      expect(dispatch).toHaveBeenLastCalledWith({
        type: "SET_SHARED_STOPDOWN_T",
        value: Math.log(f / 1.4) / Math.log(16 / 1.4),
      });
    }
  });

  it.each([true, false])("labels unsupported focus and disables only all-static comparisons (wide: %s)", (isWide) => {
    const fixed = buildSimplePositiveElementLens();
    const modeled = buildVariableStopGapLens([1, 2]);
    renderSharedSliders({ LA: fixed, LB: fixed, isWide });
    expect((screen.getByRole("slider", { name: "FOCUS" }) as HTMLInputElement).disabled).toBe(true);
    expect(screen.getByText("A: Not modeled")).toBeTruthy();
    expect(screen.getByText("B: Not modeled")).toBeTruthy();
    cleanup();
    renderSharedSliders({ LA: fixed, LB: modeled, isWide });
    expect((screen.getByRole("slider", { name: "FOCUS" }) as HTMLInputElement).disabled).toBe(false);
    expect(screen.getByText("A: Not modeled")).toBeTruthy();
    expect(screen.queryByText("B: Not modeled")).toBeNull();
  });

  it.each([true, false])("shows actual apertures independently of the effective toggle (wide layout: %s)", (isWide) => {
    const LA = lens({ FOPEN: 2, isZoom: true, zoomFOPENs: [2, 7.2], zoomPositions: [50, 100], zoomEFLs: [50, 100] });
    const LB = lens({ FOPEN: 4, isZoom: true, zoomFOPENs: [4, 9.18], zoomPositions: [50, 100], zoomEFLs: [50, 100] });
    const sharedStopdownT = Math.log(8 / 2) / Math.log(16 / 2);
    renderSharedSliders({
      LA,
      LB,
      isWide,
      sharedStopdownT,
      currentAperturePair: computeAperturePair(sharedStopdownT, LA, LB, 1, 1),
      zoomPair: { zoomA: 1, zoomB: 1, showZoom: true },
      showEffectiveAperture: false,
      paraxialWorkingFNumA: { status: "computed", value: 8 },
      paraxialWorkingFNumB: { status: "computed", value: 9.18 },
    });
    expect(screen.getByText("Requested f/8.0")).toBeTruthy();
    expect(screen.getByText("A: f/8.0")).toBeTruthy();
    expect(screen.getByText("B: f/9.18")).toBeTruthy();
    expect(screen.queryByText(/^A paraxial working/)).toBeNull();
  });

  it("does not present a zoom limit as a close-focus effective-aperture correction", () => {
    const LA = lens({ FOPEN: 2 });
    const LB = lens({ FOPEN: 4 });
    renderSharedSliders({
      LA,
      LB,
      sharedStopdownT: 0,
      currentAperturePair: computeAperturePair(0, LA, LB),
      paraxialWorkingFNumA: { status: "computed", value: 2 },
      paraxialWorkingFNumB: { status: "computed", value: 4 },
      showEffectiveAperture: true,
    });
    expect(screen.getByText("B: f/4.0")).toBeTruthy();
    expect(screen.queryByText(/^A paraxial working/)).toBeNull();
  });

  it("shows one aperture when both lenses can reach the request", () => {
    const LA = lens({ FOPEN: 2 });
    const LB = lens({ FOPEN: 4 });
    const sharedStopdownT = Math.log(11 / 2) / Math.log(16 / 2);
    renderSharedSliders({ LA, LB, sharedStopdownT, currentAperturePair: computeAperturePair(sharedStopdownT, LA, LB) });
    expect(screen.queryByText(/Requested f/)).toBeNull();
    expect(screen.queryByText(/A: f\//)).toBeNull();
    expect(screen.getAllByText("f/11").length).toBeGreaterThan(0);
  });

  it("renders focus and aperture controls without zoom for two primes", () => {
    const { callbacks } = renderSharedSliders();

    expect(screen.queryByText("ZOOM")).toBeNull();
    expect(screen.getByText("FOCUS")).toBeTruthy();
    expect(screen.getByText("APERTURE")).toBeTruthy();
    expect(screen.getAllByRole("slider")).toHaveLength(2);

    const [focusSlider, apertureSlider] = screen.getAllByRole("slider");
    fireEvent.pointerDown(focusSlider);
    fireEvent.change(focusSlider, { target: { value: "0.6" } });
    fireEvent.pointerUp(focusSlider);
    fireEvent.pointerDown(apertureSlider);
    fireEvent.change(apertureSlider, { target: { value: "0.7" } });

    expect(callbacks.onFocusPointerDown).toHaveBeenCalledTimes(1);
    expect(callbacks.onSharedFocusChange).toHaveBeenCalledWith(0.6);
    expect(callbacks.onSliderPointerUp).toHaveBeenCalledTimes(1);
    expect(callbacks.onAperturePointerDown).toHaveBeenCalledTimes(1);
    expect(callbacks.onSharedStopdownChange).toHaveBeenCalledWith(0.7);
  });

  it("renders single-zoom readouts and forwards zoom slider changes", () => {
    const LA = lens({ name: "Zoom A", isZoom: true, zoomPositions: [24, 70], zoomEFLs: [24, 70] });
    const { callbacks } = renderSharedSliders({
      LA,
      zoomPair: { zoomA: 0.5, zoomB: 0, showZoom: true },
    });

    expect(screen.getByText("ZOOM")).toBeTruthy();
    expect(screen.getByText("47 mm")).toBeTruthy();
    expect(screen.getByText("A: 47 mm")).toBeTruthy();
    expect(screen.getByText("B: —")).toBeTruthy();
    expect(screen.getAllByRole("slider")).toHaveLength(3);

    fireEvent.change(screen.getAllByRole("slider")[0], { target: { value: "0.8" } });
    expect(callbacks.onSharedZoomChange).toHaveBeenCalledWith(0.8);
  });

  it("renders movement controls for perspective-control comparisons", () => {
    const LA = lens({
      name: "PC A",
      perspectiveControl: { shiftRangeMm: [-12, 12], tiltRangeDeg: [-7.5, 7.5] },
    });
    const movementPair: MovementPairResult = {
      showMovement: true,
      shiftA: -4,
      shiftB: 0,
      tiltA: 3,
      tiltB: 0,
      shiftRangeMm: [-12, 12],
      tiltRangeDeg: [-7.5, 7.5],
      shiftStepMm: 0.1,
      tiltStepDeg: 0.1,
    };
    const { callbacks } = renderSharedSliders({
      LA,
      movementPair,
      sharedShiftMm: -4,
      sharedTiltDeg: 3,
    });

    expect(screen.getByText("SHIFT")).toBeTruthy();
    expect(screen.getByText("TILT")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Reset shift to center" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Reset tilt to center" })).toBeTruthy();
    expect(screen.getAllByRole("slider")).toHaveLength(4);

    fireEvent.change(screen.getAllByRole("slider")[0], { target: { value: "-2" } });
    fireEvent.change(screen.getAllByRole("slider")[1], { target: { value: "1" } });
    expect(callbacks.onSharedShiftChange).toHaveBeenCalledWith(-2);
    expect(callbacks.onSharedTiltChange).toHaveBeenCalledWith(1);

    fireEvent.change(screen.getAllByRole("slider")[0], { target: { value: "0.1" } });
    fireEvent.change(screen.getAllByRole("slider")[1], { target: { value: "-0.1" } });
    expect(callbacks.onSharedShiftChange).toHaveBeenLastCalledWith(0);
    expect(callbacks.onSharedTiltChange).toHaveBeenLastCalledWith(0);
  });

  it("resets shared shift and tilt independently", () => {
    const LA = lens({
      name: "PC A",
      perspectiveControl: { shiftRangeMm: [-12, 12], tiltRangeDeg: [-7.5, 7.5] },
    });
    const movementPair: MovementPairResult = {
      showMovement: true,
      shiftA: 4,
      shiftB: 0,
      tiltA: -3,
      tiltB: 0,
      shiftRangeMm: [-12, 12],
      tiltRangeDeg: [-7.5, 7.5],
      shiftStepMm: 0.1,
      tiltStepDeg: 0.1,
    };
    const { callbacks } = renderSharedSliders({
      LA,
      movementPair,
      sharedShiftMm: 4,
      sharedTiltDeg: -3,
    });

    fireEvent.click(screen.getByRole("button", { name: "Reset shift to center" }));
    expect(callbacks.onSharedShiftChange).toHaveBeenCalledWith(0);
    expect(callbacks.onSharedTiltChange).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Reset tilt to center" }));
    expect(callbacks.onSharedTiltChange).toHaveBeenCalledWith(0);
    expect(callbacks.onSliderPointerUp).toHaveBeenCalledTimes(2);
  });

  it("omits the tilt slider for shift-only perspective-control comparisons", () => {
    const LA = lens({
      name: "Shift-only PC",
      perspectiveControl: { shiftRangeMm: [-11, 11], tiltRangeDeg: [0, 0] },
    });
    const movementPair: MovementPairResult = {
      showMovement: true,
      shiftA: 4,
      shiftB: 0,
      tiltA: 0,
      tiltB: 0,
      shiftRangeMm: [-11, 11],
      tiltRangeDeg: [0, 0],
      shiftStepMm: 0.1,
      tiltStepDeg: 0.1,
    };
    renderSharedSliders({ LA, movementPair, sharedShiftMm: 4 });

    expect(screen.getByText("SHIFT")).toBeTruthy();
    expect(screen.queryByText("TILT")).toBeNull();
    expect(screen.getByRole("button", { name: "Reset shift to center" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Reset tilt to center" })).toBeNull();
  });

  it("renders dual-zoom union endpoints, marker positions, and quick f-stop callbacks", () => {
    const LA = lens({ name: "Zoom A", isZoom: true, zoomPositions: [24, 70], zoomEFLs: [24, 70] });
    const LB = lens({ name: "Zoom B", isZoom: true, zoomPositions: [28, 120], zoomEFLs: [28, 120] });
    const onSharedStopdownChange = vi.fn();
    const onSliderPointerUp = vi.fn();
    const { container } = renderSharedSliders({
      LA,
      LB,
      onSharedStopdownChange,
      onSliderPointerUp,
      zoomPair: {
        zoomA: 0.1,
        zoomB: 0.8,
        showZoom: true,
        sharedFL: 50,
        minFL: 24,
        maxFL: 120,
        commonPointLow: 0.2,
        commonPointHigh: 0.8,
      },
    });

    expect(screen.getByText("24 mm")).toBeTruthy();
    expect(screen.getByText("120 mm")).toBeTruthy();
    expect(container.innerHTML).toContain("left: 20%");
    expect(container.innerHTML).toContain("left: 80%");

    fireEvent.click(screen.getByText("f/4"));

    expect(onSharedStopdownChange).toHaveBeenCalledWith(expect.any(Number), true);
    expect(onSliderPointerUp).toHaveBeenCalledTimes(1);
  });

  it("keeps the shared aperture position finite when both lenses have one fixed aperture", () => {
    const fixed = lens({ FOPEN: 8, maxFstop: 8, fstopSeries: [8] });
    const onSharedStopdownChange = vi.fn();
    renderSharedSliders({
      LA: fixed,
      LB: fixed,
      sharedStopdownT: 0,
      currentAperturePair: computeAperturePair(0, fixed, fixed),
      onSharedStopdownChange,
    });

    fireEvent.click(screen.getByRole("button", { name: "Set aperture to f/8" }));

    expect(onSharedStopdownChange).toHaveBeenCalledWith(0, true);
  });

  it("renders and toggles paraxial working f-number readouts", () => {
    const onToggleEffectiveAperture = vi.fn();
    renderSharedSliders({
      showEffectiveAperture: true,
      paraxialWorkingFNumA: { status: "computed", value: 3.2 },
      paraxialWorkingFNumB: { status: "computed", value: 3.6 },
      onToggleEffectiveAperture,
    });

    expect(screen.getByText("A paraxial working f/3.2")).toBeTruthy();
    expect(screen.getByText("B paraxial working f/3.6")).toBeTruthy();

    cleanup();
    // A folded path has none: the readout says so instead of repeating the marked f-number.
    renderSharedSliders({
      showEffectiveAperture: true,
      paraxialWorkingFNumA: { status: "unavailable", reason: "folded-path" },
      paraxialWorkingFNumB: { status: "computed", value: 2 },
      onToggleEffectiveAperture,
    });
    expect(screen.getByText("A paraxial working f/# unavailable (not defined on a folded path)")).toBeTruthy();

    fireEvent.click(screen.getByText(/Show paraxial working f-number/i));
    expect(onToggleEffectiveAperture).toHaveBeenCalledTimes(1);
  });

  it("renders and toggles focused effective focal-length readouts for zoom lenses", () => {
    const onToggleEffectiveFocalLength = vi.fn();
    const LA = lens({ name: "Zoom A", isZoom: true, zoomPositions: [24, 70], zoomEFLs: [24, 70] });
    renderSharedSliders({
      LA,
      zoomPair: { zoomA: 0.5, zoomB: 0, showZoom: true },
      dynamicEflA: 44,
      showEffectiveFocalLength: true,
      onToggleEffectiveFocalLength,
    });

    const zoomBox = screen.getByText("ZOOM").parentElement?.parentElement as HTMLElement;
    const focusBox = screen.getByText("FOCUS").parentElement?.parentElement as HTMLElement;
    expect(within(zoomBox).getByText("A: 47 mm (eff. 44.0 mm)")).toBeTruthy();
    expect(within(focusBox).queryByText(/Show effective focal length/i)).toBeNull();
    fireEvent.click(within(zoomBox).getByText(/Show effective focal length/i));
    expect(onToggleEffectiveFocalLength).toHaveBeenCalledTimes(1);
  });

  it("opens shared focus and zoom motion charts when movement is modeled", () => {
    const onOpenGroupMovement = vi.fn();
    const LA = lens({
      name: "Zoom A",
      isZoom: true,
      zoomPositions: [24, 70],
      zoomEFLs: [24, 70],
      varByIdx: {
        0: [
          [1, 2],
          [4, 5],
        ],
      },
    });
    renderSharedSliders({
      LA,
      onOpenGroupMovement,
      zoomPair: { zoomA: 0.5, zoomB: 0, showZoom: true },
    });

    fireEvent.click(screen.getByRole("button", { name: /open zoom group motion chart/i }));
    fireEvent.click(screen.getByRole("button", { name: /open focus group motion chart/i }));

    expect(onOpenGroupMovement).toHaveBeenCalledWith("zoom");
    expect(onOpenGroupMovement).toHaveBeenCalledWith("focus");
  });
});
