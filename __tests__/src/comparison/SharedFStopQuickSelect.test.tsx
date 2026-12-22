// @vitest-environment jsdom

import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import SharedFStopQuickSelect from "../../../src/comparison/SharedFStopQuickSelect.js";

afterEach(() => cleanup());

describe("SharedFStopQuickSelect", () => {
  const baseProps = {
    fstopSeriesA: [1.4, 2, 2.8, 4, 5.6, 8, 11, 16],
    fstopSeriesB: [1.8, 2.8, 4, 5.6, 8, 11, 16],
    widerFopen: 1.4,
    sharedMaxFstop: 16,
    currentFNumber: 2.8,
    onSelect: vi.fn(),
  };

  it("renders a merged and sorted list of unique f-stops", () => {
    render(<SharedFStopQuickSelect {...baseProps} />);
    // Should have all unique values from both series within range
    expect(screen.getByText("f/1.4")).toBeTruthy();
    expect(screen.getByText("f/1.8")).toBeTruthy();
    expect(screen.getByText("f/2")).toBeTruthy();
    expect(screen.getByText("f/2.8")).toBeTruthy();
    expect(screen.getByText("f/16")).toBeTruthy();
  });

  it("filters out f-stops below widerFopen", () => {
    render(<SharedFStopQuickSelect {...baseProps} widerFopen={2.8} />);
    expect(screen.queryByText("f/1.4")).toBeNull();
    expect(screen.queryByText("f/1.8")).toBeNull();
    expect(screen.queryByText("f/2")).toBeNull();
    expect(screen.getByText("f/2.8")).toBeTruthy();
  });

  it("filters out f-stops above sharedMaxFstop", () => {
    render(<SharedFStopQuickSelect {...baseProps} sharedMaxFstop={8} />);
    expect(screen.queryByText("f/11")).toBeNull();
    expect(screen.queryByText("f/16")).toBeNull();
    expect(screen.getByText("f/8")).toBeTruthy();
  });

  it("calls onSelect with the f-stop value when clicked", () => {
    const onSelect = vi.fn();
    render(<SharedFStopQuickSelect {...baseProps} onSelect={onSelect} />);
    fireEvent.click(screen.getByText("f/4"));
    expect(onSelect).toHaveBeenCalledWith(4);
  });

  it("renders keyboard-accessible buttons for each f-stop", () => {
    render(<SharedFStopQuickSelect {...baseProps} />);
    const button = screen.getByRole("button", { name: "Set aperture to f/4" });
    expect(button.tagName).toBe("BUTTON");
  });

  it("highlights the current f-number at full opacity and dims the rest", () => {
    render(<SharedFStopQuickSelect {...baseProps} currentFNumber={4} />);
    expect(screen.getByText("f/4").style.opacity).toBe("1");
    expect(Number(screen.getByText("f/8").style.opacity)).toBeLessThan(1);
  });

  it("rounds a design's unrounded wide-open stop and still selects its exact value", () => {
    const onSelect = vi.fn();
    render(
      <SharedFStopQuickSelect
        {...baseProps}
        fstopSeriesA={[1.21, 1.4, 2]}
        fstopSeriesB={[1.4563674539005629, 1.4599, 2]}
        widerFopen={1.21}
        onSelect={onSelect}
      />,
    );
    expect(screen.getAllByRole("button").map((button) => button.textContent)).toEqual([
      "f/1.21",
      "f/1.4",
      "f/1.46",
      "f/2",
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Set aperture to f/1.46" }));
    expect(onSelect).toHaveBeenCalledWith(1.4563674539005629);
  });
});
