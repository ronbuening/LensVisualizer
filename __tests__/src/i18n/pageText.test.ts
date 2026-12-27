// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const reload = vi.hoisted(() => ({ attempts: 0 }));
vi.mock("../../../src/utils/chunkLoadRetry.js", () => ({
  loadChunkWithReload: (load: () => Promise<unknown>) => {
    reload.attempts++;
    return load();
  },
}));

const SCRIPT = "/assets/viewer-messages-ja-0a1b2c3d.js";
const added = () => [...document.querySelectorAll<HTMLScriptElement>(`script[src="${SCRIPT}"]`)];

/** A fresh module, as each document has. */
const loadViewerText = async () => (await import("../../../src/i18n/pageText.js")).loadPageText("viewer");

describe("translated text that only some pages need", () => {
  beforeEach(() => {
    vi.resetModules();
    reload.attempts = 0;
    document.head.innerHTML = `<script src="/assets/messages-ja-1.js" data-viewer-messages="${SCRIPT}"></script>`;
  });
  afterEach(() => {
    globalThis.__VIEWER_MESSAGES__ = undefined;
  });

  it("runs the script the page names once, and waits for it", async () => {
    const { loadPageText } = await import("../../../src/i18n/pageText.js");
    const settled = vi.fn();
    const first = loadPageText("viewer").then(settled);
    const second = loadPageText("viewer");
    expect(added()).toHaveLength(1);
    await Promise.resolve();
    expect(settled).not.toHaveBeenCalled();
    added()[0].dispatchEvent(new Event("load"));
    await Promise.all([first, second]);
    expect(settled).toHaveBeenCalledOnce();
  });

  it("loads the viewer's and the maps' text separately", async () => {
    const MAPS = "/assets/maps-messages-ja-0a1b2c3d.js";
    document.querySelector("script")!.setAttribute("data-maps-messages", MAPS);
    globalThis.__VIEWER_MESSAGES__ = {};
    const { loadPageText } = await import("../../../src/i18n/pageText.js");
    const loading = loadPageText("maps");
    expect(added()).toHaveLength(0);
    document.querySelector(`script[src="${MAPS}"]`)!.dispatchEvent(new Event("load"));
    await loading;
  });

  it("asks for nothing on an English page, or when the page already has the text", async () => {
    globalThis.__VIEWER_MESSAGES__ = {};
    await loadViewerText();
    expect(added()).toHaveLength(0);

    globalThis.__VIEWER_MESSAGES__ = undefined;
    document.head.innerHTML = "";
    vi.resetModules();
    await loadViewerText();
    expect(added()).toHaveLength(0);
  });

  it("lets the viewer open in English when the script cannot be loaded, after the reload guard", async () => {
    const report = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const loading = loadViewerText();
    await vi.waitFor(() => expect(added()).toHaveLength(1));
    added()[0].dispatchEvent(new Event("error"));
    await expect(loading).resolves.toBeUndefined();
    expect(reload.attempts).toBe(1);
    expect(report).toHaveBeenCalledOnce();
    report.mockRestore();
  });
});
