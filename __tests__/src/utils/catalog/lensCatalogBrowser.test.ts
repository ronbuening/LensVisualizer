// @vitest-environment jsdom
/**
 * Guards the catalog as the browser sees it: complete key lists from the generated metadata, and prescriptions that
 * exist only once fetched. Kept because tests import every prescription up front, so every other test reads the
 * catalog the way prerendering does and none takes this branch.
 */

import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import * as prerender from "../../../../src/utils/catalog/lensCatalog.js";

let browser: typeof prerender;

beforeAll(async () => {
  /* The module picks its branch from the build mode when it is evaluated. */
  vi.stubEnv("MODE", "production");
  vi.resetModules();
  browser = await import("../../../../src/utils/catalog/lensCatalog.js");
});

afterAll(() => {
  vi.unstubAllEnvs();
});

describe("lensCatalog in the browser", () => {
  it("lists, names and groups every lens as the prerender does, without a prescription in memory", () => {
    expect(browser).not.toBe(prerender);
    expect(Object.keys(browser.LENS_CATALOG)).toEqual([]);
    expect(browser.ALL_CATALOG_KEYS).toEqual(prerender.ALL_CATALOG_KEYS);
    expect(browser.CATALOG_KEYS).toEqual(prerender.CATALOG_KEYS);
    expect(browser.COMPARISON_CATALOG_KEYS).toEqual(prerender.COMPARISON_CATALOG_KEYS);
    expect(browser.DEBUG_CATALOG_KEYS).toEqual(prerender.DEBUG_CATALOG_KEYS);
    expect(browser.PUBLIC_CATALOG_KEYS).toEqual(prerender.PUBLIC_CATALOG_KEYS);
    for (const key of prerender.ALL_CATALOG_KEYS) {
      expect(browser.lensNameForKey(key), key).toBe(prerender.lensNameForKey(key));
      expect(browser.hasMdForKey(key), key).toBe(prerender.hasMdForKey(key));
      expect(browser.opticalConfigurationOptionsForKey(key), key).toEqual(
        prerender.opticalConfigurationOptionsForKey(key),
      );
    }
  });

  it("reads a prescription only after it has been fetched, and fetches it once", async () => {
    const [key, other] = prerender.CATALOG_KEYS;
    expect(browser.isLensLoaded(key)).toBe(false);
    expect(browser.LENS_CATALOG[key]).toBeUndefined();
    expect(browser.authoredInputForKey(key)).toBeUndefined();

    const loading = browser.loadLenses([key, "not-a-catalog-lens"]);
    expect(loading).toBeInstanceOf(Promise);
    await loading;

    expect(browser.LENS_CATALOG[key]).toEqual(prerender.LENS_CATALOG[key]);
    expect(browser.authoredInputForKey(key)).toEqual(prerender.authoredInputForKey(key));
    expect(browser.isLensLoaded(other)).toBe(false);
    /* Nothing left to fetch, so a caller goes on synchronously. */
    expect(browser.loadLenses([key])).toBeUndefined();
    expect(browser.loadLenses(["not-a-catalog-lens"])).toBeUndefined();
  });

  it("fetches a lens with the alternate prescriptions of its configuration group", async () => {
    const key = prerender.CATALOG_KEYS.find(
      (candidate) => prerender.opticalConfigurationOptionsForKey(candidate).length > 1,
    )!;
    const group = prerender.opticalConfigurationOptionsForKey(key).map((option) => option.key);

    await browser.loadViewerLenses([key, undefined, "not-a-catalog-lens"]);

    for (const variant of group) expect(browser.isLensLoaded(variant), variant).toBe(true);
    expect(browser.loadViewerLenses([key])).toBeUndefined();
  });
});
