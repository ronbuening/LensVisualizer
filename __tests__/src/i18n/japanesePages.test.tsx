// @vitest-environment jsdom
/** What a page does differently in a translation. The language is read once, so the modules load again at /ja/. */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { LocaleId, TranslationId } from "../../../src/i18n/locales.js";
import { ja } from "../../../src/i18n/messages/ja/index.js";

function openAt(path: string) {
  vi.resetModules();
  window.history.replaceState(null, "", path);
  globalThis.__SITE_MESSAGES__ = path.startsWith("/ja/") ? ja : undefined;
}

/** Render the switcher on a page, with the given languages reviewed. */
async function renderSwitcher(path: string, indexed: TranslationId[]) {
  openAt(path);
  vi.doMock("../../../src/i18n/locales.js", async (load) => ({
    ...(await load<object>()),
    INDEXED_TRANSLATIONS: indexed,
  }));
  const { default: LanguageSwitcher } = await import("../../../src/components/layout/LanguageSwitcher.js");
  const { default: themes } = await import("../../../src/utils/theme/themes.js");
  const { routeOfPath } = await import("../../../src/i18n/locales.js");
  render(
    <MemoryRouter initialEntries={[routeOfPath(window.location.pathname)]}>
      <LanguageSwitcher theme={themes.dark} isWide />
    </MemoryRouter>,
  );
}

const offered = () =>
  screen.queryAllByRole("link").map((link) => [link.getAttribute("hreflang") as LocaleId, link.getAttribute("href")]);

beforeEach(() => vi.resetModules());
afterEach(() => {
  cleanup();
  vi.doUnmock("../../../src/i18n/locales.js");
  openAt("/");
});

describe("LanguageSwitcher", () => {
  it("shows nothing on English pages until a translation is reviewed", async () => {
    await renderSwitcher("/mounts/", []);
    expect(offered()).toEqual([]);
  });

  it("offers a reviewed translation of the same page", async () => {
    await renderSwitcher("/mounts/nikon-z/", ["ja"]);
    expect(offered()).toEqual([["ja", "/ja/mounts/nikon-z/"]]);
  });

  it("always leads back to English, with the state the page has put in its URL since it rendered", async () => {
    await renderSwitcher("/ja/lens/example/", []);
    expect(offered()).toEqual([["en", "/lens/example/"]]);
    window.history.replaceState(null, "", "/ja/lens/example/?focus=0.5#notes");
    const link = screen.getByRole("link");
    link.addEventListener("click", (event) => event.preventDefault());
    fireEvent.click(link);
    expect(link.getAttribute("href")).toBe("/lens/example/?focus=0.5#notes");
  });
});

describe("text around a link", () => {
  it("puts the link where each language's sentence needs it", async () => {
    openAt("/mounts/");
    const english = await import("../../../src/i18n/splitMsg.js");
    expect(english.splitMsg("pages.teleconverter.heading", "mounts", { factor: 1.4 })).toEqual([
      "1.4× rear teleconverter for ",
      "",
    ]);
    openAt("/ja/mounts/");
    const japanese = await import("../../../src/i18n/splitMsg.js");
    expect(japanese.splitMsg("pages.teleconverter.heading", "mounts", { factor: 1.4 })).toEqual([
      "",
      "用の1.4×リアテレコンバーター",
    ]);
  });
});

describe("lens library anchors", () => {
  it.each(["/lenses/", "/ja/lenses/"])("stay the published ones at %s, whatever the labels say", async (path) => {
    openAt(path);
    const { CATALOG_ENTRIES, groupByFocalLength, groupByPatentYear } =
      await import("../../../src/pages/lensIndex/catalog.js");
    const { focalSubGroupAnchorId, yearGroupAnchorId } = await import("../../../src/pages/lensIndex/groupAnchors.js");
    const focal = groupByFocalLength(CATALOG_ENTRIES).flatMap((section) =>
      section.subGroups.map((group) => focalSubGroupAnchorId(section.id, group.id)),
    );
    const years = groupByPatentYear(CATALOG_ENTRIES, "asc").map((group) => yearGroupAnchorId(group.id));
    expect(focal).toEqual(
      expect.arrayContaining(["group-focal-primes-ultrawide-24mm", "group-focal-zooms-mid-tele-100-199mm"]),
    );
    expect(years).toEqual(expect.arrayContaining(["group-year-1980s", "group-year-2010s"]));
    expect(new Set([...focal, ...years]).size).toBe(focal.length + years.length);
  });
});
