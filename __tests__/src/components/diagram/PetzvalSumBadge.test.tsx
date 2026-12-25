// @vitest-environment jsdom

import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import PetzvalSumBadge from "../../../../src/components/diagram/PetzvalSumBadge.js";
import type { RuntimeLens } from "../../../../src/types/optics.js";
import type { Theme } from "../../../../src/types/theme.js";

const mockTheme = {
  panelBg: "#111",
  panelBorder: "#333",
  muted: "#888",
  value: "#fff",
} as unknown as Theme;

function makeLens(petzvalSum: number) {
  return { petzvalSum } as unknown as RuntimeLens;
}

describe("PetzvalSumBadge", () => {
  it("renders PETZVAL label", () => {
    render(
      <svg>
        <PetzvalSumBadge L={makeLens(0.005)} t={mockTheme} />
      </svg>,
    );
    expect(screen.getByText("PETZVAL")).toBeTruthy();
  });

  it("displays positive petzval sum with + sign", () => {
    const { container } = render(
      <svg>
        <PetzvalSumBadge L={makeLens(0.0123)} t={mockTheme} />
      </svg>,
    );
    const texts = container.querySelectorAll("text");
    // Second text element is the sum value
    const sumText = texts[1]?.textContent || "";
    expect(sumText).toContain("+0.0123");
    expect(sumText).toContain("mm");
  });

  it("displays negative petzval sum with minus sign", () => {
    const { container } = render(
      <svg>
        <PetzvalSumBadge L={makeLens(-0.0045)} t={mockTheme} />
      </svg>,
    );
    const texts = container.querySelectorAll("text");
    const sumText = texts[1]?.textContent || "";
    expect(sumText).toContain("0.0045");
    expect(sumText).toContain("\u2212"); // minus sign
  });

  it.each([
    ["a typical sum in decimals", 0.0052894, "+0.00529 mm\u207b\u00b9"],
    ["a small sum in powers of ten", -1.0355e-5, "\u22121.04\u00d710\u207b\u2075 mm\u207b\u00b9"],
    ["a sum that rounds up to 0.001 in decimals", 0.0009996, "+0.00100 mm\u207b\u00b9"],
    ["a sum whose radius reads infinite as 0", -9e-7, "0 mm\u207b\u00b9"],
  ])("shows %s, to three significant figures", (_case, petzvalSum, expected) => {
    const { container } = render(
      <svg>
        <PetzvalSumBadge L={makeLens(petzvalSum)} t={mockTheme} />
      </svg>,
    );
    expect(container.querySelectorAll("text")[1]?.textContent).toBe(expected);
  });

  it("displays the Petzval field radius", () => {
    const { container } = render(
      <svg>
        <PetzvalSumBadge L={makeLens(0.005)} t={mockTheme} />
      </svg>,
    );
    // Third text element is the radius
    const texts = container.querySelectorAll("text");
    expect(texts.length).toBe(3);
    const radiusText = texts[2]?.textContent || "";
    // 1/0.005 = 200mm radius
    expect(radiusText).toContain("200");
  });

  it("calls onClick when clicked", () => {
    const onClick = vi.fn();
    const { container } = render(
      <svg>
        <PetzvalSumBadge L={makeLens(0.005)} t={mockTheme} onClick={onClick} />
      </svg>,
    );
    fireEvent.click(container.querySelector("g")!);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("is keyboard-operable as a button when onClick is provided", () => {
    const onClick = vi.fn();
    const { container } = render(
      <svg>
        <PetzvalSumBadge L={makeLens(0.005)} t={mockTheme} onClick={onClick} />
      </svg>,
    );
    const badge = container.querySelector("g")!;
    expect(badge.getAttribute("role")).toBe("button");
    expect(badge.getAttribute("tabindex")).toBe("0");
    fireEvent.keyDown(badge, { key: "Enter" });
    fireEvent.keyDown(badge, { key: " " });
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("stays out of the accessibility tree when not clickable", () => {
    const { container } = render(
      <svg>
        <PetzvalSumBadge L={makeLens(0.005)} t={mockTheme} />
      </svg>,
    );
    const badge = container.querySelector("g")!;
    expect(badge.getAttribute("role")).toBeNull();
    expect(badge.getAttribute("tabindex")).toBeNull();
  });

  it("has pointer cursor when onClick is provided", () => {
    const { container } = render(
      <svg>
        <PetzvalSumBadge L={makeLens(0.005)} t={mockTheme} onClick={() => {}} />
      </svg>,
    );
    expect(container.querySelector("g")!.style.cursor).toBe("pointer");
  });
});
