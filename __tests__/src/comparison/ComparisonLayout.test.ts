// @vitest-environment jsdom

/**
 * ComparisonLayout behavior tests.
 *
 * Replaces the old prop-shape assertions with direct checks that the layout
 * renders two diagram panels with the correct per-panel props in desktop and
 * mobile modes.
 */

import { act, createElement, type ComponentProps } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { installMatchMediaMock } from "../../testUtils.js";
import { buildVariableStopGapLens } from "../optics/testLensFixtures.js";
import ComparisonContent, {
  ComparisonSliderContext,
  type ComparisonSliderControls,
} from "../../../src/comparison/ComparisonContent.js";
import ComparisonLayout, {
  PaneASliderContext,
  PaneBSliderContext,
  useComparisonPaneSliders,
} from "../../../src/comparison/ComparisonLayout.js";
import {
  computeAperturePair,
  computeFocusPair,
  computeMovementPair,
  computeZoomPair,
} from "../../../src/comparison/comparisonSliders.js";
import themes from "../../../src/utils/theme/themes.js";
import { PanelStateContext } from "../../../src/utils/state/LensContext.js";
import { createInitialState } from "../../../src/utils/state/lensReducer.js";
import { CATALOG_KEYS } from "../../../src/utils/catalog/lensCatalog.js";

type PanelProps = {
  panelId: string;
  lensKey: string;
  externalSliderInteracting?: boolean;
  comparisonDetails?: { expanded: boolean; onChange: (value: boolean) => void };
};
const lensDiagramPanelMock = vi.fn((props: PanelProps) =>
  createElement(
    "div",
    { "data-testid": `panel-${props.panelId}` },
    props.lensKey,
    props.comparisonDetails
      ? createElement("button", {
          "aria-label": `${props.panelId} specs`,
          "aria-expanded": props.comparisonDetails.expanded,
          onClick: () => props.comparisonDetails?.onChange(!props.comparisonDetails.expanded),
        })
      : null,
  ),
);

vi.mock("../../../src/components/layout/LensDiagramPanel.js", () => ({
  default: (props: unknown) => lensDiagramPanelMock(props as { panelId: string; lensKey: string }),
}));

function LayoutWithSliders({
  focusPair,
  aperturePair,
  zoomPair,
  movementPair,
  flashPanel,
  ...layout
}: ComponentProps<typeof ComparisonLayout> &
  Pick<ComparisonSliderControls, "focusPair" | "aperturePair" | "zoomPair"> & {
    movementPair?: ComparisonSliderControls["movementPair"];
    flashPanel: string | null;
  }) {
  const { a, b } = useComparisonPaneSliders(focusPair, aperturePair, zoomPair, movementPair ?? null, flashPanel);
  return createElement(
    PaneASliderContext.Provider,
    { value: a },
    createElement(PaneBSliderContext.Provider, { value: b }, createElement(ComparisonLayout, layout)),
  );
}

describe("ComparisonLayout", () => {
  beforeEach(() => {
    lensDiagramPanelMock.mockClear();
    installMatchMediaMock(false);
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("signals shared slider drags and keyboard activity to both panes", () => {
    vi.useFakeTimers();
    const LA = buildVariableStopGapLens([
      [1, 2],
      [2, 3],
      [3, 4],
    ]);
    const LB = buildVariableStopGapLens([1, 2], "pc", undefined, {
      imageFormat: "135-full-frame",
      perspectiveControl: {
        shiftRangeMm: [-10, 10],
        tiltRangeDeg: [-5, 5],
        tiltPivot: { frame: "camera", basis: "rear-vertex-fallback", zOffsetFromImagePlaneMm: -80 },
      },
    });
    const controls = {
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
      createElement(
        PanelStateContext.Provider,
        { value: createInitialState({}, {}, true, CATALOG_KEYS).panels },
        createElement(
          ComparisonSliderContext.Provider,
          { value: controls },
          createElement(ComparisonContent, {
            theme: themes.dark,
            isWide: false,
            lensKeyA: "zoom",
            lensKeyB: "pc",
            comparisonLenses: { LA, LB },
            scaleRatios: null,
            maxHeaderHeight: 0,
            onHeaderHeight: vi.fn(),
            dispatch: vi.fn(),
            showEffectiveFocalLength: false,
            showEffectiveAperture: false,
          }),
        ),
      ),
    );
    const expectBothPanes = (interacting: boolean) => {
      expect(
        lensDiagramPanelMock.mock.calls.slice(-2).map(([props]) => [props.panelId, props.externalSliderInteracting]),
      ).toEqual([
        ["a", interacting],
        ["b", interacting],
      ]);
    };
    expectBothPanes(false);
    for (const name of ["FOCUS", "ZOOM", "APERTURE", "SHIFT", "TILT"]) {
      const slider = screen.getByRole("slider", { name });
      fireEvent.pointerDown(slider);
      expectBothPanes(true);
      const callsAtStart = lensDiagramPanelMock.mock.calls.length;
      fireEvent.change(slider, { target: { value: "0.4" } });
      expect(lensDiagramPanelMock).toHaveBeenCalledTimes(callsAtStart);
      fireEvent.pointerUp(slider);
      expectBothPanes(false);
      fireEvent.keyDown(slider, { key: "ArrowRight" });
      fireEvent.change(slider, { target: { value: "0.2" } });
      expectBothPanes(true);
      act(() => vi.advanceTimersByTime(150));
      expectBothPanes(false);
    }
  });

  it("renders side-by-side panels with synchronized desktop props", () => {
    const { getByTestId } = render(
      createElement(LayoutWithSliders, {
        theme: themes.dark,
        isWide: true,
        lensKeyA: "lens-a",
        lensKeyB: "lens-b",
        focusPair: { focusA: 0.25, focusB: 0.75, commonPoint: 0.5, minCloseFocus: 0.4, maxCloseFocus: 0.8 },
        aperturePair: {
          stopdownA: 0.2,
          stopdownB: 0.6,
          fNumberA: 2,
          fNumberB: 2,
          limitingPanel: "b",
          commonPoint: 0.3,
          widerFOPEN: 1.4,
          narrowerFOPEN: 2,
          sharedMaxFstop: 16,
          attainableMaxFstop: 16,
        },
        zoomPair: {
          zoomA: 0.1,
          zoomB: 0.9,
          showZoom: true,
          commonPointLow: 0.2,
          commonPointHigh: 0.8,
          sharedFL: 50,
          minFL: 24,
          maxFL: 70,
        },
        movementPair: {
          showMovement: true,
          shiftA: 8,
          shiftB: 0,
          tiltA: 0,
          tiltB: -5,
          shiftRangeMm: [-12, 12],
          tiltRangeDeg: [-8, 8],
          shiftStepMm: 0.1,
          tiltStepDeg: 0.1,
        },
        scaleRatios: { a: 1, b: 0.8 },
        maxHeaderHeight: 120,
        onHeaderHeight: vi.fn(),
        flashPanel: "b",
      }),
    );

    expect(screen.getByTestId("panel-a").textContent).toBe("lens-a");
    expect(screen.getByTestId("panel-b").textContent).toBe("lens-b");

    expect(lensDiagramPanelMock).toHaveBeenCalledTimes(2);
    expect(lensDiagramPanelMock.mock.calls[0]?.[0]).toMatchObject({
      lensKey: "lens-a",
      focusT: 0.25,
      zoomT: 0.1,
      stopdownT: 0.2,
      shiftMm: 8,
      tiltDeg: 0,
      scaleRatio: 1,
      panelId: "a",
      maxSvgHeight: "none",
      minDiagramHeight: 280,
      minHeaderHeight: 120,
      flashOverlay: false,
      fillAvailableHeight: true,
    });
    expect(lensDiagramPanelMock.mock.calls[1]?.[0]).toMatchObject({
      lensKey: "lens-b",
      focusT: 0.75,
      zoomT: 0.9,
      stopdownT: 0.6,
      shiftMm: 0,
      tiltDeg: -5,
      scaleRatio: 0.8,
      panelId: "b",
      maxSvgHeight: "none",
      minDiagramHeight: 280,
      minHeaderHeight: 120,
      flashOverlay: true,
      fillAvailableHeight: true,
    });

    expect(getByTestId("panel-a").parentElement?.style.borderRight).toContain("solid");
    expect(getByTestId("panel-a").parentElement?.parentElement?.style.flex).toBe("1 1 0px");
    expect(getByTestId("panel-a").parentElement?.style.display).toBe("flex");
  });

  it("keeps manual disclosure choices through sliders and resizes and resets only a replaced pane", () => {
    const media = installMatchMediaMock(true);
    const props: ComponentProps<typeof LayoutWithSliders> = {
      theme: themes.dark,
      isWide: true,
      lensKeyA: "lens-a",
      lensKeyB: "lens-b",
      focusPair: { focusA: 0, focusB: 0, commonPoint: 0, minCloseFocus: 0.4, maxCloseFocus: 1.2 },
      aperturePair: {
        stopdownA: 0,
        stopdownB: 0,
        fNumberA: 2,
        fNumberB: 2.8,
        limitingPanel: "b",
        commonPoint: 0,
        widerFOPEN: 2,
        narrowerFOPEN: 2.8,
        sharedMaxFstop: 16,
        attainableMaxFstop: 16,
      },
      zoomPair: { zoomA: 0, zoomB: 0, showZoom: false },
      scaleRatios: null,
      maxHeaderHeight: 0,
      onHeaderHeight: vi.fn(),
      flashPanel: null,
    };
    const { rerender } = render(createElement(LayoutWithSliders, props));
    const expanded = () =>
      ["a", "b"].map((pane) => screen.getByRole("button", { name: `${pane} specs` }).getAttribute("aria-expanded"));
    expect(expanded()).toEqual(["false", "false"]);
    fireEvent.click(screen.getByRole("button", { name: "a specs" }));
    act(() => media.dispatchChange(false));
    expect(expanded()).toEqual(["true", "true"]);
    fireEvent.click(screen.getByRole("button", { name: "b specs" }));
    const detailsA = lensDiagramPanelMock.mock.calls
      .filter(([panel]) => panel.panelId === "a")
      .at(-1)?.[0].comparisonDetails;
    lensDiagramPanelMock.mockClear();
    rerender(createElement(LayoutWithSliders, { ...props, zoomPair: { zoomA: 0.5, zoomB: 0, showZoom: true } }));
    expect(lensDiagramPanelMock.mock.calls.map(([panel]) => panel.panelId)).toEqual(["a"]);
    expect(lensDiagramPanelMock.mock.lastCall?.[0].comparisonDetails).toBe(detailsA);
    expect(expanded()).toEqual(["true", "false"]);
    act(() => media.dispatchChange(true));
    expect(expanded()).toEqual(["true", "false"]);
    act(() => media.dispatchChange(false));
    fireEvent.click(screen.getByRole("button", { name: "a specs" }));
    expect(expanded()).toEqual(["false", "false"]);
    rerender(createElement(LayoutWithSliders, { ...props, lensKeyA: "lens-c" }));
    expect(expanded()).toEqual(["true", "false"]);
    rerender(createElement(LayoutWithSliders, props));
    expect(expanded()).toEqual(["true", "false"]);
  });

  it("stacks the panels vertically on narrow screens", () => {
    const { getByTestId } = render(
      createElement(LayoutWithSliders, {
        theme: themes.dark,
        isWide: false,
        lensKeyA: "lens-a",
        lensKeyB: "lens-b",
        focusPair: { focusA: 0.1, focusB: 0.2, commonPoint: 0.4, minCloseFocus: 0.4, maxCloseFocus: 1.2 },
        aperturePair: {
          stopdownA: 0.1,
          stopdownB: 0.3,
          fNumberA: 2.8,
          fNumberB: 2.8,
          limitingPanel: "b",
          commonPoint: 0.2,
          widerFOPEN: 2,
          narrowerFOPEN: 2.8,
          sharedMaxFstop: 16,
          attainableMaxFstop: 16,
        },
        zoomPair: {
          zoomA: 0,
          zoomB: 0,
          showZoom: false,
        },
        scaleRatios: null,
        maxHeaderHeight: 160,
        onHeaderHeight: vi.fn(),
        flashPanel: null,
      }),
    );

    expect(lensDiagramPanelMock.mock.calls[0]?.[0]).toMatchObject({
      maxSvgHeight: "42vh",
      minHeaderHeight: undefined,
      scaleRatio: null,
      fillAvailableHeight: false,
    });
    expect(getByTestId("panel-a").parentElement?.style.borderBottom).toContain("solid");
  });
});
