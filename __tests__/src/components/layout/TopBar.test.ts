// @vitest-environment jsdom

/**
 * TopBar behavior tests.
 *
 * Covers the visible comparison controls, selector callbacks, and about-button
 * callbacks so the viewer chrome is protected by interaction tests instead of
 * module-contract assertions.
 */

import { createElement } from "react";
import type { ComponentProps } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import TopBar from "../../../../src/components/layout/TopBar.js";
import themes from "../../../../src/utils/theme/themes.js";

const baseProps: ComponentProps<typeof TopBar> = {
  theme: themes.dark,
  isWide: true,
  lensKeyA: "lens-a",
  lensKeyB: "lens-b",
  comparing: true,
  showCompareBtn: true,
  onSwitchLensA: vi.fn(),
  onSwitchLensB: vi.fn(),
  onSwapLenses: vi.fn(),
  onToggleCompare: vi.fn(),
  onOpenAboutSite: vi.fn(),
  onOpenAboutAuthor: vi.fn(),
  onOpenOpticsPrimer: vi.fn(),
  onOpenAberrationsPrimer: vi.fn(),
  catalogKeys: ["lens-a", "lens-b", "lens-c"],
  catalogNames: {
    "lens-a": "Lens One",
    "lens-b": "Lens Two",
    "lens-c": "Lens Three",
  },
  recentLensKeys: [],
  configurationOptions: [],
  activeConfigurationKey: "lens-a",
  onConfigurationChange: vi.fn(),
  teleconverterOptions: [],
  activeTeleconverterKey: null,
  teleconverterOptionsB: [],
  activeTeleconverterKeyB: null,
  onTeleconverterChange: vi.fn(),
  sensorStackA: null,
  sensorStackB: null,
  onSensorStackChange: vi.fn(),
};

describe("TopBar", () => {
  beforeEach(() => {
    Object.values(baseProps).forEach((value) => {
      if (typeof value === "function" && "mockReset" in value) {
        value.mockReset();
      }
    });
  });

  afterEach(() => {
    cleanup();
  });

  it("shares catalog options across comparison panes and rebuilds them when the catalog changes", () => {
    const catalogKeys = [...baseProps.catalogKeys];
    const map = vi.spyOn(catalogKeys, "map");
    const props = { ...baseProps, catalogKeys };
    const { rerender } = render(createElement(TopBar, props));
    rerender(createElement(TopBar, { ...props, showCompareBtn: false }));
    expect(map).toHaveBeenCalledTimes(1);

    const catalogNames = { ...props.catalogNames, "lens-b": "Renamed Lens" };
    rerender(createElement(TopBar, { ...props, catalogNames }));
    expect(map).toHaveBeenCalledTimes(2);
    expect(screen.getByRole("button", { name: "Renamed Lens" })).toBeTruthy();
  });

  it("wires selector, swap, compare, and about callbacks in compare mode", () => {
    render(createElement(TopBar, baseProps));

    fireEvent.click(screen.getByRole("button", { name: "Lens One" }));
    fireEvent.mouseDown(screen.getByText("Lens Three"));

    fireEvent.click(screen.getByTitle("Swap lenses"));
    fireEvent.click(screen.getByRole("button", { name: "EXIT COMPARE" }));
    fireEvent.click(screen.getByRole("button", { name: "Optics" }));
    fireEvent.click(screen.getByRole("button", { name: "Aberrations" }));
    fireEvent.click(screen.getByRole("button", { name: "Site" }));
    fireEvent.click(screen.getByRole("button", { name: "Author" }));

    expect(baseProps.onSwitchLensA).toHaveBeenCalledWith("lens-c");
    expect(baseProps.onSwapLenses).toHaveBeenCalledTimes(1);
    expect(baseProps.onToggleCompare).toHaveBeenCalledTimes(1);
    expect(baseProps.onOpenOpticsPrimer).toHaveBeenCalledTimes(1);
    expect(baseProps.onOpenAberrationsPrimer).toHaveBeenCalledTimes(1);
    expect(baseProps.onOpenAboutSite).toHaveBeenCalledTimes(1);
    expect(baseProps.onOpenAboutAuthor).toHaveBeenCalledTimes(1);
  });

  it("renders the single-lens layout without the compare-only controls on narrow screens", () => {
    render(
      createElement(TopBar, {
        ...baseProps,
        isWide: false,
        comparing: false,
      }),
    );

    expect(screen.getByText("LENS")).toBeTruthy();
    expect(screen.queryByText("LENS B")).toBeNull();
    expect(screen.queryByTitle("Swap lenses")).toBeNull();
    expect(screen.queryByRole("button", { name: "Optics" })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "COMPARE" }));
    expect(baseProps.onToggleCompare).toHaveBeenCalledTimes(1);
  });

  it("shows and wires optical-configuration options only in single-lens mode", () => {
    render(
      createElement(TopBar, {
        ...baseProps,
        comparing: false,
        configurationOptions: [
          { key: "lens-a", label: "OPTIC A", order: 0 },
          { key: "lens-a-optic-b", label: "OPTIC B", order: 1 },
        ],
      }),
    );

    expect(screen.getByRole("group", { name: "Optical configuration" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "OPTIC A" }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "OPTIC B" }));
    expect(baseProps.onConfigurationChange).toHaveBeenCalledWith("lens-a-optic-b");
  });

  it("offers compatible teleconverters as a toggle and hides the control when a lens takes none", () => {
    const teleconverterOptions = [
      { key: "tc-14", name: "Converter 1.4x", label: "1.4×", magnification: 1.4 },
      { key: "tc-20", name: "Converter 2x", label: "2×", magnification: 2 },
    ];
    const { rerender } = render(
      createElement(TopBar, { ...baseProps, comparing: false, teleconverterOptions, activeTeleconverterKey: "tc-14" }),
    );

    expect(screen.getByRole("group", { name: "Teleconverter" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "1.4×" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "NONE" }).getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(screen.getByRole("button", { name: "2×" }));
    expect(baseProps.onTeleconverterChange).toHaveBeenCalledWith("a", "tc-20");
    fireEvent.click(screen.getByRole("button", { name: "NONE" }));
    expect(baseProps.onTeleconverterChange).toHaveBeenCalledWith("a", null);

    rerender(createElement(TopBar, { ...baseProps, comparing: false, teleconverterOptions: [] }));
    expect(screen.queryByRole("group", { name: "Teleconverter" })).toBeNull();
  });

  it("gives each comparison pane its own teleconverter control", () => {
    const options = [{ key: "tc-14", name: "Converter 1.4x", label: "1.4×", magnification: 1.4 }];
    render(
      createElement(TopBar, {
        ...baseProps,
        comparing: true,
        teleconverterOptions: options,
        activeTeleconverterKey: "tc-14",
        teleconverterOptionsB: options,
        activeTeleconverterKeyB: null,
      }),
    );

    const paneA = screen.getByRole("group", { name: "Teleconverter for lens A" });
    const paneB = screen.getByRole("group", { name: "Teleconverter for lens B" });
    expect(within(paneA).getByRole("button", { name: "1.4×" }).getAttribute("aria-pressed")).toBe("true");
    expect(within(paneB).getByRole("button", { name: "1.4×" }).getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(within(paneB).getByRole("button", { name: "1.4×" }));
    expect(baseProps.onTeleconverterChange).toHaveBeenCalledWith("b", "tc-14");
  });

  it("falls back to a named dropdown when two converters share a magnification", () => {
    render(
      createElement(TopBar, {
        ...baseProps,
        comparing: false,
        teleconverterOptions: [
          { key: "tc-14-ii", name: "Converter 1.4x II", label: "1.4×", magnification: 1.4 },
          { key: "tc-14-iii", name: "Converter 1.4x III", label: "1.4×", magnification: 1.4 },
        ],
      }),
    );

    expect(screen.queryByRole("group", { name: "Teleconverter" })).toBeNull();
    expect(screen.getByText("No teleconverter")).toBeTruthy();
  });
});
