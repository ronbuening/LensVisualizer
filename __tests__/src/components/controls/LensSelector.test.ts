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

  it("moves through the open list from the keyboard and hands focus back on close", () => {
    const options = ["a", "b", "c"].map((key) => ({ key, label: `Lens ${key.toUpperCase()}` }));
    const onChange = vi.fn();
    render(createElement(LensSelector, { theme: themes.dark, isWide: true, options, value: "a", onChange }));
    const trigger = screen.getByRole("button", { name: "Lens A" });

    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    const listbox = screen.getByRole("listbox");
    expect(document.activeElement).toBe(listbox);
    const activeLabel = () => document.getElementById(listbox.getAttribute("aria-activedescendant") ?? "")?.textContent;
    expect(activeLabel()).toBe("Lens A");

    fireEvent.keyDown(listbox, { key: "End" });
    expect(activeLabel()).toBe("Lens C");
    fireEvent.keyDown(listbox, { key: "ArrowUp" });
    expect(activeLabel()).toBe("Lens B");
    fireEvent.keyDown(listbox, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith("b");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(document.activeElement).toBe(trigger);

    fireEvent.click(trigger);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it("skips unavailable options and keeps the list open when one is pressed", () => {
    const options = [
      { key: "a", label: "First" },
      { key: "b", label: "Unavailable", disabled: true },
      { key: "c", label: "Last" },
    ];
    const onChange = vi.fn();
    render(createElement(LensSelector, { theme: themes.dark, isWide: false, options, value: "a", onChange }));
    fireEvent.click(screen.getByRole("button"));
    const disabled = screen.getByRole("option", { name: "Unavailable" });
    expect(disabled.getAttribute("aria-disabled")).toBe("true");
    fireEvent.mouseDown(disabled);
    expect(onChange).not.toHaveBeenCalled();
    const list = screen.getByRole("listbox");
    fireEvent.keyDown(list, { key: "ArrowDown" });
    fireEvent.keyDown(list, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith("c");
  });

  it("filters by lens name, selects the first match on Enter, and lists recent lenses on request", () => {
    const options = [
      { key: "n50", label: "NIKON NIKKOR Z 50mm f/1.8 S" },
      { key: "n150", label: "NIKON NIKKOR 150mm f/2.8" },
      { key: "c50", label: "CANON RF 50mm f/1.2 L" },
      { key: "l35", label: "LEICA SUMMICRON 35mm f/2" },
    ];
    const onChange = vi.fn();
    render(
      createElement(LensSelector, {
        theme: themes.dark,
        isWide: true,
        options,
        value: "n50",
        onChange,
        filter: { placeholder: "Filter lenses", noMatches: "No lens matches." },
        recent: { keys: ["l35", "gone", "n50", "c50"], label: "RECENT" },
      }),
    );
    fireEvent.click(screen.getByRole("button", { name: options[0].label }));
    const filter = screen.getByRole("combobox", { name: "Filter lenses" });
    const labels = () => screen.queryAllByRole("option").map((option) => option.textContent);
    expect(labels()).toHaveLength(4);

    /* A number is a whole value: "50" must not find the 150mm. */
    fireEvent.change(filter, { target: { value: "50 canon" } });
    expect(labels()).toEqual(["CANON RF 50mm f/1.2 L"]);
    fireEvent.change(filter, { target: { value: "zeiss" } });
    expect(labels()).toEqual([]);
    expect(screen.getByRole("status").textContent).toBe("No lens matches.");

    /* Recent lenses keep their order and leave out the current lens and keys the list does not offer. */
    fireEvent.change(filter, { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: "RECENT" }));
    expect(labels()).toEqual(["LEICA SUMMICRON 35mm f/2", "CANON RF 50mm f/1.2 L"]);
    fireEvent.keyDown(filter, { key: "ArrowDown" });
    fireEvent.keyDown(filter, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith("c50");
  });
});
