// @vitest-environment jsdom
/**
 * Guards the rule that viewer state never names an unloaded lens: a switch runs only once its prescriptions are in
 * memory, the last selection wins, and a failed fetch reaches an error boundary. Kept because tests import every
 * prescription up front, so no other test takes the fetching path.
 */

import { act, cleanup, render, renderHook } from "@testing-library/react";
import { Component, type ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import useAfterLensLoad, { type AfterLensLoad } from "../../../../src/components/hooks/useAfterLensLoad.js";

const loadViewerLenses = vi.hoisted(() => vi.fn<(keys: readonly string[]) => Promise<void> | undefined>());
vi.mock("../../../../src/utils/catalog/lensCatalog.js", () => ({ loadViewerLenses }));

function deferred() {
  let resolve!: () => void;
  let reject!: (error: unknown) => void;
  const promise = new Promise<void>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

let errorSpy: ReturnType<typeof vi.spyOn>;
// jsdom forwards expected render exceptions through its virtual console unless the window event is handled.
const preventExpectedWindowError = (event: ErrorEvent) => event.preventDefault();

beforeEach(() => {
  loadViewerLenses.mockReset();
  errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
  window.addEventListener("error", preventExpectedWindowError);
});

afterEach(() => {
  cleanup();
  window.removeEventListener("error", preventExpectedWindowError);
  errorSpy.mockRestore();
});

describe("useAfterLensLoad", () => {
  it("runs the switch at once when nothing has to be fetched", () => {
    loadViewerLenses.mockReturnValue(undefined);
    const { result } = renderHook(() => useAfterLensLoad());
    const run = vi.fn();
    result.current(["loaded-lens"], run);
    expect(loadViewerLenses).toHaveBeenCalledWith(["loaded-lens"]);
    expect(run).toHaveBeenCalledTimes(1);
  });

  it("waits for the fetch, and lets a later switch supersede one still waiting", async () => {
    const first = deferred();
    const second = deferred();
    loadViewerLenses.mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise);
    const { result } = renderHook(() => useAfterLensLoad());
    const runFirst = vi.fn();
    const runSecond = vi.fn();
    result.current(["first"], runFirst);
    result.current(["second"], runSecond);
    expect(runSecond).not.toHaveBeenCalled();

    /* The later selection resolves first; the earlier one must not overwrite it afterwards. */
    await act(async () => {
      second.resolve();
      first.resolve();
      await Promise.all([first.promise, second.promise]);
    });
    expect(runSecond).toHaveBeenCalledTimes(1);
    expect(runFirst).not.toHaveBeenCalled();
  });

  it("drops a waiting switch when the viewer unmounts", async () => {
    const pending = deferred();
    loadViewerLenses.mockReturnValue(pending.promise);
    const { result, unmount } = renderHook(() => useAfterLensLoad());
    const run = vi.fn();
    result.current(["slow"], run);
    unmount();
    await act(async () => {
      pending.resolve();
      await pending.promise;
    });
    expect(run).not.toHaveBeenCalled();
  });

  it("throws a failed fetch during render for the error boundary", async () => {
    class Boundary extends Component<{ children: ReactNode }, { message: string | null }> {
      state = { message: null as string | null };
      static getDerivedStateFromError(error: Error) {
        return { message: error.message };
      }
      render() {
        return this.state.message ?? this.props.children;
      }
    }
    let afterLensLoad!: AfterLensLoad;
    function Probe() {
      afterLensLoad = useAfterLensLoad();
      return null;
    }
    const failing = deferred();
    loadViewerLenses.mockReturnValue(failing.promise);
    const { container } = render(
      <Boundary>
        <Probe />
      </Boundary>,
    );
    const run = vi.fn();
    afterLensLoad(["missing"], run);
    await act(async () => {
      failing.reject(new Error("prescription fetch failed"));
      await failing.promise.catch(() => {});
    });
    expect(run).not.toHaveBeenCalled();
    expect(container.textContent).toBe("prescription fetch failed");
  });
});
