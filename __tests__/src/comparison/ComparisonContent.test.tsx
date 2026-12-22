// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import ComparisonContent, { ComparisonSliderContext } from "../../../src/comparison/ComparisonContent.js";
import {
  computeAperturePair,
  computeFocusPair,
  computeMovementPair,
  computeZoomPair,
} from "../../../src/comparison/comparisonSliders.js";
import { SET_SHARED_ZOOM_T } from "../../../src/comparison/comparisonReducer.js";
import { SET_GROUP_MOVEMENT } from "../../../src/utils/state/lensReducer.js";
import themes from "../../../src/utils/theme/themes.js";
import { PanelStateContext } from "../../../src/utils/state/LensContext.js";
import { createInitialState } from "../../../src/utils/state/lensReducer.js";
import { CATALOG_KEYS } from "../../../src/utils/catalog/lensCatalog.js";
import type { PanelsSlice } from "../../../src/types/state.js";
import { buildSimplePositiveElementLens } from "../optics/testLensFixtures.js";

vi.mock("../../../src/comparison/ComparisonLayout.js", () => ({
  default: ({ lensKeyA, lensKeyB }: { lensKeyA: string; lensKeyB: string }) => (
    <div data-testid="comparison-layout">{`${lensKeyA} vs ${lensKeyB}`}</div>
  ),
}));

vi.mock("../../../src/comparison/SharedSlidersBar.js", () => ({
  default: ({
    onSharedZoomChange,
    onToggleEffectiveFocalLength,
    onToggleEffectiveAperture,
    onOpenGroupMovement,
  }: {
    onSharedZoomChange: (value: number) => void;
    onToggleEffectiveFocalLength: () => void;
    onToggleEffectiveAperture: () => void;
    onOpenGroupMovement: (mode: "focus" | "zoom" | "combined") => void;
  }) => (
    <div data-testid="shared-sliders">
      <button onClick={() => onSharedZoomChange(0.4)}>Zoom</button>
      <button onClick={onToggleEffectiveFocalLength}>Focal length</button>
      <button onClick={onToggleEffectiveAperture}>Aperture</button>
      <button onClick={() => onOpenGroupMovement("focus")}>Movement</button>
    </div>
  ),
}));

vi.mock("../../../src/comparison/SharedAnalysisDock.js", () => ({
  default: () => <div data-testid="shared-analysis-dock" />,
}));

vi.mock("../../../src/comparison/analysis/ComparisonAnalysisPanel.js", () => ({
  default: () => <div data-testid="analysis-workspace" />,
}));

vi.mock("../../../src/comparison/analysis/ComparisonAnalysisSheet.js", () => ({
  COMPARISON_SHEET_HEIGHT: "62vh",
  default: ({ sliders }: { sliders: ReactNode }) => <div data-testid="analysis-sheet">{sliders}</div>,
}));

const panelState = (overrides: Partial<PanelsSlice> = {}): PanelsSlice => ({
  ...createInitialState({}, {}, true, CATALOG_KEYS).panels,
  ...overrides,
});

afterEach(() => cleanup());

describe("ComparisonContent", () => {
  it("renders comparison layout and shared sliders for valid comparison data", () => {
    const LA = buildSimplePositiveElementLens("comparison-a");
    const LB = buildSimplePositiveElementLens("comparison-b");
    const dispatch = vi.fn();

    const sliders = {
      focusPair: computeFocusPair(0.2, LA, LB),
      aperturePair: computeAperturePair(0.1, LA, LB),
      zoomPair: computeZoomPair(0, LA, LB),
      movementPair: computeMovementPair(0, 0, LA, LB),
      sharedFocusT: 0.2,
      sharedStopdownT: 0.1,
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
    const content = (isWide: boolean, panels: Partial<PanelsSlice> = {}) => (
      <PanelStateContext.Provider value={panelState(panels)}>
        <ComparisonSliderContext.Provider value={sliders}>
          <ComparisonContent
            theme={themes.dark}
            isWide={isWide}
            lensKeyA="lens-a"
            lensKeyB="lens-b"
            comparisonLenses={{ LA, LB }}
            scaleRatios={null}
            maxHeaderHeight={0}
            onHeaderHeight={vi.fn()}
            dispatch={dispatch}
            showEffectiveFocalLength={false}
            showEffectiveAperture={false}
          />
        </ComparisonSliderContext.Provider>
      </PanelStateContext.Provider>
    );
    const { rerender } = render(content(true));

    expect(screen.getByTestId("comparison-layout").textContent).toBe("lens-a vs lens-b");
    expect(screen.getByTestId("shared-sliders")).toBeTruthy();
    expect(
      screen.getByTestId("shared-analysis-dock").nextElementSibling?.contains(screen.getByTestId("shared-sliders")),
    ).toBe(true);

    fireEvent.click(screen.getByRole("button", { name: "Zoom" }));
    expect(dispatch).toHaveBeenCalledWith({ type: SET_SHARED_ZOOM_T, value: 0.4, focusT: 0 });
    fireEvent.click(screen.getByRole("button", { name: "Focal length" }));
    expect(dispatch).toHaveBeenCalledWith({
      type: "SET_PANEL_EXPANDED",
      panel: "showEffectiveFocalLength",
      expanded: true,
    });
    fireEvent.click(screen.getByRole("button", { name: "Aperture" }));
    expect(dispatch).toHaveBeenCalledWith({
      type: "SET_PANEL_EXPANDED",
      panel: "showEffectiveAperture",
      expanded: true,
    });
    fireEvent.click(screen.getByRole("button", { name: "Movement" }));
    expect(dispatch).toHaveBeenCalledWith({ type: SET_GROUP_MOVEMENT, open: true, mode: "focus" });

    /* Open analysis replaces the diagrams and the dock; the panes stay mounted and the sliders stay below. */
    rerender(content(true, { analysisDrawerOpen: true }));
    const workspace = screen.getByTestId("analysis-workspace");
    expect(screen.queryByTestId("shared-analysis-dock")).toBeNull();
    expect(screen.getByTestId("comparison-layout").parentElement?.style.display).toBe("none");
    expect(workspace.nextElementSibling?.contains(screen.getByTestId("shared-sliders"))).toBe(true);
    expect(workspace.parentElement?.parentElement?.style.overflowY).toBe("hidden");

    /* A pane overlay needs the diagrams back, so it takes precedence over the workspace. */
    rerender(content(true, { analysisDrawerOpen: true, groupMovementOpen: true }));
    expect(screen.queryByTestId("analysis-workspace")).toBeNull();
    expect(screen.getByTestId("comparison-layout").parentElement?.style.display).toBe("flex");

    /* On a narrow screen one launcher opens one sheet; the diagrams stay and the sliders move into the sheet. */
    rerender(content(false));
    expect(screen.queryByTestId("shared-analysis-dock")).toBeNull();
    expect(screen.queryByTestId("analysis-sheet")).toBeNull();
    dispatch.mockClear();
    fireEvent.click(screen.getByRole("button", { name: /ABERRATIONS & DISTORTIONS: BOTH LENSES/ }));
    expect(dispatch).toHaveBeenCalledWith({ type: "SET_PANEL_EXPANDED", panel: "analysisDrawerOpen", expanded: true });

    rerender(content(false, { analysisDrawerOpen: true }));
    const sheet = screen.getByTestId("analysis-sheet");
    expect(screen.queryByTestId("analysis-workspace")).toBeNull();
    expect(screen.queryByRole("button", { name: /BOTH LENSES/ })).toBeNull();
    expect(screen.getAllByTestId("shared-sliders")).toHaveLength(1);
    expect(sheet.contains(screen.getByTestId("shared-sliders"))).toBe(true);
    expect(screen.getByTestId("comparison-layout").parentElement?.style.display).not.toBe("none");
    expect(sheet.parentElement?.parentElement?.style.paddingBottom).toBe("62vh");

    /* Zoom mode needs the whole diagram: the sheet steps aside and the sliders return to the page. */
    rerender(content(false, { analysisDrawerOpen: true, zoomPanActive: true }));
    expect(screen.queryByTestId("analysis-sheet")).toBeNull();
    expect(screen.queryByRole("button", { name: /BOTH LENSES/ })).toBeNull();
    expect(screen.getByTestId("shared-sliders")).toBeTruthy();
  });

  it("renders an error display and suppresses sliders for failed comparison builds", () => {
    render(
      <PanelStateContext.Provider value={panelState({ analysisDrawerOpen: true })}>
        <ComparisonContent
          theme={themes.dark}
          isWide={true}
          lensKeyA="lens-a"
          lensKeyB="lens-b"
          comparisonLenses={{ error: "boom", failedKeys: "lens-a vs lens-b" }}
          scaleRatios={null}
          maxHeaderHeight={0}
          onHeaderHeight={vi.fn()}
          dispatch={vi.fn()}
          showEffectiveFocalLength={false}
          showEffectiveAperture={false}
        />
      </PanelStateContext.Provider>,
    );

    expect(screen.getByText("Failed to build lens for comparison")).toBeTruthy();
    expect(screen.queryByTestId("shared-sliders")).toBeNull();
    expect(screen.queryByTestId("shared-analysis-dock")).toBeNull();
  });
});
