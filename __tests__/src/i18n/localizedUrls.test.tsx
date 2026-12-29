// @vitest-environment jsdom
/** The page's language is read once, when modules load, so each case loads them again at its own URL. */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { indexedLocalesOfRoute, isLocalizedRoute, localeOfPath, routeOfPath } from "../../../src/i18n/locales.js";

async function siteUrlsAt(path: string) {
  window.history.replaceState(null, "", path);
  const [{ BASENAME }, urls] = await Promise.all([
    import("../../../src/i18n/pageLocale.js"),
    import("../../../src/utils/seo/siteUrls.js"),
  ]);
  return { BASENAME, ...urls };
}

beforeEach(() => vi.resetModules());
afterEach(() => window.history.replaceState(null, "", "/"));

describe("page URLs in a translation", () => {
  it("names the page in its own language, once", async () => {
    const { BASENAME, SITE_URL, canonicalPageUrl, normalizeSitePageUrl, localizedPagePath } =
      await siteUrlsAt("/ja/x/");
    expect(BASENAME).toBe("/ja/");
    expect(canonicalPageUrl("/mounts")).toBe(`${SITE_URL}/ja/mounts/`);
    expect(normalizeSitePageUrl(canonicalPageUrl("/mounts"))).toBe(`${SITE_URL}/ja/mounts/`);
    expect(normalizeSitePageUrl(SITE_URL)).toBe(`${SITE_URL}/ja/`);
    expect(localizedPagePath("/lens/example?v=1")).toBe("/ja/lens/example/?v=1");
  });

  it("leaves router paths, static files and other sites alone", async () => {
    const { canonicalPagePath, localizedPagePath, normalizeSitePageUrl } = await siteUrlsAt("/ja/");
    expect(canonicalPagePath("/mounts")).toBe("/mounts/");
    expect(localizedPagePath("/feeds/lenses.xml")).toBe("/feeds/lenses.xml");
    expect(normalizeSitePageUrl("https://example.com/page")).toBe("https://example.com/page");
  });

  it("adds nothing in English", async () => {
    const { BASENAME, SITE_URL, canonicalPageUrl, localizedPagePath } = await siteUrlsAt("/mounts/");
    expect(BASENAME).toBe("/");
    expect(canonicalPageUrl("/mounts")).toBe(`${SITE_URL}/mounts/`);
    expect(localizedPagePath("/lens/example")).toBe("/lens/example/");
  });
});

describe("routes and languages", () => {
  it("takes the language off a path", () => {
    expect(routeOfPath("/ja/mounts/")).toBe("/mounts/");
    expect(routeOfPath("/ja")).toBe("/");
    expect(routeOfPath("/mounts/ja/")).toBe("/mounts/ja/");
    expect(localeOfPath("/ja/mounts/")).toBe("ja");
  });

  it("matches localized routes by whole segments", () => {
    expect(isLocalizedRoute("/")).toBe(true);
    expect(isLocalizedRoute("/authors/")).toBe(true);
    expect(isLocalizedRoute("/authors/someone/")).toBe(false);
    expect(isLocalizedRoute("/teleconverters/tc-1/")).toBe(true);
    expect(isLocalizedRoute("/lens/example/")).toBe(false);
  });

  it("offers a translation to search engines only when it is reviewed and the route is localized", () => {
    expect(indexedLocalesOfRoute("/lenses/", [])).toEqual(["en"]);
    expect(indexedLocalesOfRoute("/lenses/", ["ja"])).toEqual(["en", "ja"]);
    expect(indexedLocalesOfRoute("/lens/example/", ["ja"])).toEqual(["en"]);
  });
});
