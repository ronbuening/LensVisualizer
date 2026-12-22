// @vitest-environment jsdom
/**
 * Guards the page a failed route leaves behind. React Router keeps a route whose `lazy` rejected on its empty
 * hydration fallback, so a page chunk that could not be fetched used to end as a blank document with nothing
 * logged. Kept because no other test loads a route through the browser router.
 */

import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const manifest = vi.hoisted(() => ({ routes: [] as unknown[] }));
vi.mock("../../src/routes/routeManifest.js", () => ({
  get default() {
    return manifest.routes;
  },
}));

function Page() {
  return <h1>Lens page</h1>;
}

async function loadRouter(path: string, routes: unknown[]) {
  manifest.routes = routes;
  window.history.replaceState(null, "", path);
  vi.resetModules();
  const routerModule = await import("../../src/router.js");
  await waitFor(() => expect(routerModule.default.state.initialized).toBe(true));
  return routerModule;
}

let errorSpy: ReturnType<typeof vi.spyOn>;
const preventExpectedWindowError = (event: ErrorEvent) => event.preventDefault();

beforeEach(() => {
  /* The reload-once guard has already been used, so a failed fetch rejects instead of reloading the page. */
  sessionStorage.setItem("lv-chunk-reload-attempted", "1");
  errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
  window.addEventListener("error", preventExpectedWindowError);
});

afterEach(() => {
  cleanup();
  window.removeEventListener("error", preventExpectedWindowError);
  errorSpy.mockRestore();
});

describe("router", () => {
  it("awaits a route's preload with its params and URL before the page renders", async () => {
    const preload = vi.fn(() => Promise.resolve());
    const { default: router, routeLoadFailure } = await loadRouter("/lens/some-lens?v=1", [
      { path: "/lens/:slug", load: () => Promise.resolve({ default: Page }), preload },
    ]);

    expect(preload).toHaveBeenCalledTimes(1);
    const [params, url] = preload.mock.calls[0] as unknown as [Record<string, string>, URL];
    expect(params.slug).toBe("some-lens");
    expect(url.searchParams.get("v")).toBe("1");
    expect(routeLoadFailure()).toBeUndefined();
    render(<RouterProvider router={router} />);
    expect(screen.getByRole("heading", { name: "Lens page" })).toBeTruthy();
  });

  it("reports a page chunk that cannot be fetched instead of rendering nothing", async () => {
    const failure = new Error("Failed to fetch dynamically imported module");
    const { default: router, routeLoadFailure } = await loadRouter("/lens/some-lens", [
      { path: "/lens/:slug", load: () => Promise.reject(failure) },
    ]);

    expect(routeLoadFailure()).toBe(failure);
    render(<RouterProvider router={router} />);
    expect(await screen.findByText("Page Error")).toBeTruthy();
    expect(screen.getByText(failure.message)).toBeTruthy();
  });

  it("reports a preload that fails", async () => {
    const failure = new Error("prescription fetch failed");
    const { default: router, routeLoadFailure } = await loadRouter("/lens/some-lens", [
      { path: "/lens/:slug", load: () => Promise.resolve({ default: Page }), preload: () => Promise.reject(failure) },
    ]);

    expect(routeLoadFailure()).toBe(failure);
    render(<RouterProvider router={router} />);
    expect(await screen.findByText("Page Error")).toBeTruthy();
  });
});
