// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../../../src/utils/chunkLoadRetry.js", () => ({
  loadChunkWithReload: (load: () => Promise<unknown>) => load(),
}));

const FILE = "---\ntranslatedFrom: 0a1b2c3d\nera: 1959年登場: 一眼レフ\n---\n\n最初の段落。\n\n次の段落。\n";
const ENGLISH = { era: "Introduced in 1959", formatNotes: "35 mm film" };

/** Fresh modules on a page of a translation, as each document has. */
async function openPage() {
  vi.resetModules();
  window.history.replaceState(null, "", "/ja/mounts/nikon-f/");
  globalThis.__CATALOG_SUMMARIES__ = {};
  globalThis.__CATALOG_PROSE__ = { "mount.nikon-f": "/assets/ja-mount.nikon-f-1.md" };
  return import("../../../src/i18n/catalogProse.js");
}

describe("translated descriptions", () => {
  const request = vi.fn();
  beforeEach(() => {
    request.mockReset().mockResolvedValue(new Response(FILE));
    vi.stubGlobal("fetch", request);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    globalThis.__CATALOG_SUMMARIES__ = undefined;
    globalThis.__CATALOG_PROSE__ = undefined;
    window.history.replaceState(null, "", "/");
  });

  it("fetches the file of one entry once, and shows it with the English of a field it lacks", async () => {
    const { loadProse, catalogProse } = await openPage();
    await loadProse("mount", "nikon-f");
    await loadProse("mount", "nikon-f");
    expect(request.mock.calls).toEqual([["/assets/ja-mount.nikon-f-1.md"]]);
    const { fields, paragraphs, lang } = catalogProse("mount", "nikon-f", ENGLISH, "One.\n\nTwo.");
    expect(paragraphs).toEqual(["最初の段落。", "次の段落。"]);
    expect(fields).toMatchObject({ era: "1959年登場: 一眼レフ", formatNotes: "35 mm film" });
    expect(lang).toBeUndefined();
  });

  it("shows the English, marked as such, where there is no translation or it cannot be loaded", async () => {
    const report = vi.spyOn(console, "error").mockImplementation(() => undefined);
    request.mockResolvedValue(new Response("", { status: 404 }));
    const { loadProse, catalogProse } = await openPage();
    await loadProse("mount", "canon-ef");
    expect(request).not.toHaveBeenCalled();
    await loadProse("mount", "nikon-f");
    expect(report).toHaveBeenCalledOnce();
    for (const id of ["canon-ef", "nikon-f"]) {
      expect(catalogProse("mount", id, ENGLISH, "One.\n\nTwo.")).toEqual({
        fields: ENGLISH,
        paragraphs: ["One.", "Two."],
        lang: "en",
      });
    }
    report.mockRestore();
  });

  it("reads files that were handed over before rendering", async () => {
    const { provideProse, catalogProse } = await openPage();
    provideProse({ "mount.nikon-f": FILE });
    expect(catalogProse("mount", "nikon-f", ENGLISH, "One.").paragraphs).toHaveLength(2);
    expect(request).not.toHaveBeenCalled();
  });
});
