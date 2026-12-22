// @vitest-environment jsdom

/**
 * Covers the catalog work behind the selector trigger and selection through its portal.
 */

import { createElement } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import LensSelector from "../../../../src/components/controls/LensSelector.js";
import themes from "../../../../src/utils/theme/themes.js";

describe("LensSelector", () => {
  afterEach(cleanup);

  it("builds rows only while open and centers the selected row on the first open", () => {
    const options = Array.from({ length: 20 }, (_, i) => ({ key: String(i), label: `Lens ${i}` }));
    const map = vi.spyOn(options, "map");
    const find = vi.spyOn(options, "find");
    const props = { theme: themes.dark, isWide: false, options, value: "10", onChange: vi.fn() };
    const { rerender } = render(createElement(LensSelector, { ...props, isWide: true }));
    rerender(createElement(LensSelector, props));
    expect(screen.queryByRole("option")).toBeNull();
    expect(map).not.toHaveBeenCalled();
    expect(find).toHaveBeenCalledTimes(1);

    const trigger = screen.getByRole("button", { name: "Lens 10" });
    fireEvent.click(trigger);
    expect(screen.getAllByRole("option")).toHaveLength(options.length);
    expect(screen.getByRole("option", { selected: true }).textContent).toBe("Lens 10");
    const rowCenter = 10 * 32 + 16;
    expect(screen.getByRole("listbox").parentElement?.scrollTop).toBe(
      rowCenter - Math.floor(window.innerHeight / 3) / 2,
    );
    map.mockClear();
    rerender(createElement(LensSelector, props));
    expect(map).not.toHaveBeenCalled();

    fireEvent.mouseDown(screen.getByRole("option", { name: "Lens 11" }));
    expect(props.onChange).toHaveBeenCalledWith("11");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("option")).toBeNull();
    expect(map).not.toHaveBeenCalled();
  });
});
