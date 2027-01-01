// @vitest-environment jsdom
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import HeldHeight from "../../../../../../src/components/display/analysis/mtf/HeldHeight.js";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("HeldHeight", () => {
  it("keeps the last finished height through a recalculation and releases it afterwards", () => {
    let height = 200;
    let report = () => {};
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(callback: () => void) {
          report = callback;
        }
        observe(node: HTMLElement) {
          Object.defineProperty(node, "offsetHeight", { configurable: true, get: () => height });
          report();
        }
        disconnect() {}
      },
    );
    const view = (hold: boolean) => (
      <HeldHeight hold={hold}>
        <p>chart</p>
      </HeldHeight>
    );
    const { container, rerender } = render(view(false));
    const outer = container.firstElementChild as HTMLElement;
    expect(outer.style.minHeight).toBe("");
    // The chart is withdrawn while its replacement is calculated.
    height = 0;
    rerender(view(true));
    expect(outer.style.minHeight).toBe("200px");
    // A taller replacement raises the floor for the rest of the calculation.
    height = 230;
    act(() => report());
    height = 210;
    act(() => report());
    expect(outer.style.minHeight).toBe("230px");
    rerender(view(false));
    expect(outer.style.minHeight).toBe("");
  });
});
