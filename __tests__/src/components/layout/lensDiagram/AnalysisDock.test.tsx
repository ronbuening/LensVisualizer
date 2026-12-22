// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import AnalysisDock, { ZOOM_DOCK_DESCRIPTION } from "../../../../../src/components/layout/lensDiagram/AnalysisDock.js";
import { ANALYSIS_TABS } from "../../../../../src/components/layout/lensDiagram/analysisTabs.js";
import themes from "../../../../../src/utils/theme/themes.js";

function renderDock(
  overrides: {
    drawerOpen?: boolean;
    drawerId?: string;
    variant?: "inline" | "shared" | "strip";
    minTabWidth?: number;
  } = {},
) {
  const props = {
    tabs: ANALYSIS_TABS,
    activeTab: "aberrations" as const,
    drawerOpen: overrides.drawerOpen ?? false,
    drawerId: overrides.drawerId,
    onAnalysisTabChange: vi.fn(),
    onAnalysisDrawerToggle: vi.fn(),
    onZoomPanToggle: vi.fn(),
    t: themes.dark,
    variant: overrides.variant ?? ("inline" as const),
    minTabWidth: overrides.minTabWidth,
  };
  return { props, ...render(<AnalysisDock {...props} />) };
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("AnalysisDock", () => {
  it("renders the tab rows in registry order, then ZOOM above the tab docked in its column", () => {
    const { props } = renderDock();

    const group = screen.getByRole("group", { name: "Aberrations & distortions" });
    const names = Array.from(
      group.querySelectorAll("button"),
      (button) => button.getAttribute("aria-label") ?? button.textContent,
    );
    const rowTabs = ANALYSIS_TABS.filter((tab) => !("dock" in tab));
    expect(names).toEqual([...rowTabs.map((tab) => tab.label), "Enter zoom and pan mode", "FIELD MAP"]);
    // The docked tab takes no column of its own.
    expect(group.style.gridTemplateColumns).toBe(`repeat(${rowTabs.length / 2 + 1}, minmax(0px, 1fr))`);

    const zoom = screen.getByRole("button", { name: "Enter zoom and pan mode" });
    const fieldMap = screen.getByRole("button", { name: "FIELD MAP" });
    expect(zoom.style.gridRow).toBe("1");
    expect(fieldMap.style.gridRow).toBe("2");

    fireEvent.click(fieldMap);
    expect(props.onAnalysisTabChange).toHaveBeenCalledWith("fieldMap");
    expect(props.onAnalysisDrawerToggle).toHaveBeenCalledWith(true);
  });

  it("lays the strip variant out as one row of tabs without ZOOM", () => {
    renderDock({ variant: "strip", drawerOpen: true });

    const group = screen.getByRole("group", { name: "Aberrations & distortions" });
    expect(Array.from(group.querySelectorAll("button"), (button) => button.textContent)).toEqual(
      ANALYSIS_TABS.map((tab) => tab.label),
    );
    expect(group.style.gridTemplateRows).toBe("34px");
    expect(group.style.gridTemplateColumns).toBe(`repeat(${ANALYSIS_TABS.length}, minmax(0px, 1fr))`);
    cleanup();

    // A narrow sheet scrolls the strip rather than squeezing the labels.
    renderDock({ variant: "strip", drawerOpen: true, minTabWidth: 96 });
    expect(screen.getByRole("group", { name: "Aberrations & distortions" }).style.gridTemplateColumns).toBe(
      `repeat(${ANALYSIS_TABS.length}, minmax(96px, 1fr))`,
    );
  });

  it("opens the drawer on the clicked tab and closes it when the lit tab is clicked again", () => {
    const { props, rerender } = renderDock();

    fireEvent.click(screen.getByRole("button", { name: "MTF" }));
    expect(props.onAnalysisTabChange).toHaveBeenCalledWith("mtf");
    expect(props.onAnalysisDrawerToggle).toHaveBeenCalledWith(true);

    props.onAnalysisTabChange.mockClear();
    fireEvent.click(screen.getByRole("button", { name: "ABERRATIONS" }));
    expect(props.onAnalysisTabChange).not.toHaveBeenCalled();

    rerender(<AnalysisDock {...props} activeTab="mtf" drawerOpen />);
    expect(screen.getByRole("button", { name: "MTF" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "BOKEH" }).getAttribute("aria-pressed")).toBe("false");

    props.onAnalysisDrawerToggle.mockClear();
    fireEvent.click(screen.getByRole("button", { name: "BOKEH" }));
    expect(props.onAnalysisTabChange).toHaveBeenCalledWith("bokeh");
    expect(props.onAnalysisDrawerToggle).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "MTF" }));
    expect(props.onAnalysisDrawerToggle).toHaveBeenCalledWith(false);
  });

  it("closes an open drawer before entering zoom mode", () => {
    const { props } = renderDock({ drawerOpen: true });

    fireEvent.click(screen.getByRole("button", { name: "Enter zoom and pan mode" }));

    expect(props.onAnalysisDrawerToggle).toHaveBeenCalledWith(false);
    expect(props.onZoomPanToggle).toHaveBeenCalledWith(true);
  });

  it("describes each button and shows the description as a delayed hover or keyboard-focus tooltip", () => {
    vi.useFakeTimers();
    renderDock({ drawerId: "drawer-id" });

    const mtf = screen.getByRole("button", { name: "MTF" });
    const mtfDescription = ANALYSIS_TABS.find((tab) => tab.id === "mtf")?.description;
    expect(document.getElementById(mtf.getAttribute("aria-describedby") ?? "")?.textContent).toBe(mtfDescription);
    expect(mtf.getAttribute("aria-controls")).toBe("drawer-id");

    fireEvent.mouseEnter(mtf);
    expect(screen.queryByRole("tooltip")).toBeNull();
    act(() => vi.advanceTimersByTime(300));
    expect(screen.getByRole("tooltip").textContent).toBe(mtfDescription);
    fireEvent.mouseLeave(mtf);
    expect(screen.queryByRole("tooltip")).toBeNull();

    const zoom = screen.getByRole("button", { name: "Enter zoom and pan mode" });
    fireEvent.focus(zoom);
    expect(screen.getByRole("tooltip").textContent).toBe(ZOOM_DOCK_DESCRIPTION);
    fireEvent.blur(zoom);

    fireEvent.pointerDown(zoom);
    fireEvent.focus(zoom);
    expect(screen.queryByRole("tooltip")).toBeNull();
  });
});
