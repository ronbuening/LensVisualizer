// @vitest-environment jsdom
/** What a page does differently in a translation. The language is read once, so the modules load again at /ja/. */
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { LocaleId, TranslationId } from "../../../src/i18n/locales.js";
import { ja } from "../../../src/i18n/messages/ja/index.js";
import { siteTerms } from "../../../src/i18n/messages/ja/lensTerms.js";

function openAt(path: string) {
  vi.resetModules();
  window.history.replaceState(null, "", path);
  const isJapanese = path.startsWith("/ja/");
  globalThis.__SITE_MESSAGES__ = isJapanese ? ja : undefined;
  globalThis.__SITE_TERMS__ = isJapanese ? siteTerms : undefined;
}

/** Render the switcher on a page, with the given languages offered. */
async function renderSwitcher(path: string, offeredTranslations: TranslationId[]) {
  openAt(path);
  vi.doMock("../../../src/i18n/locales.js", async (load) => ({
    ...(await load<object>()),
    OFFERED_TRANSLATIONS: offeredTranslations,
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

const menuButton = () => document.querySelector("summary");
/** Opens the menu and reads what it links to. */
const offered = () => {
  const button = menuButton();
  if (button) fireEvent.click(button);
  return screen
    .queryAllByRole("link")
    .map((link) => [link.getAttribute("hreflang") as LocaleId, link.getAttribute("href")]);
};

beforeEach(() => vi.resetModules());
afterEach(() => {
  cleanup();
  vi.doUnmock("../../../src/i18n/locales.js");
  openAt("/");
});

describe("LanguageSwitcher", () => {
  it("shows nothing on English pages while no translation is offered", async () => {
    await renderSwitcher("/mounts/", []);
    expect(menuButton()).toBeNull();
  });

  it("leads to the same page in every offered translation", async () => {
    await renderSwitcher("/mounts/nikon-z/", ["de", "ja"]);
    expect(offered()).toEqual([
      ["de", "/de/mounts/nikon-z/"],
      ["ja", "/ja/mounts/nikon-z/"],
    ]);
    expect(menuButton()?.getAttribute("aria-label")).toBe("Language: English");
  });

  it.each([
    ["the emoji where one flag is narrower than its two letters", 20, "🇯🇵"],
    ["a drawing where the browser shows the letters", 40, null],
  ])("sets %s beside each language", async (_case, flagWidth, emoji) => {
    /* A letter is 20 wide; a flag emoji has two. */
    const measureText = (text: string) => ({ width: [...text].length > 1 ? flagWidth : 20 });
    vi.stubGlobal(
      "OffscreenCanvas",
      class {
        getContext = () => ({ measureText });
      },
    );
    try {
      await renderSwitcher("/mounts/", ["ja"]);
      offered();
      const flag = screen.getByRole("link").firstElementChild!;
      expect(flag.getAttribute("aria-hidden")).toBe("true");
      expect(emoji ? flag.textContent : flag.tagName).toBe(emoji ?? "svg");
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("closes on Escape and gives the focus back to its button", async () => {
    await renderSwitcher("/mounts/", ["ja"]);
    offered();
    const menu = document.querySelector("details")!;
    await waitFor(() => expect(menu.open).toBe(true));
    screen.getByRole("link").focus();
    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => expect(menu.open).toBe(false));
    expect(document.activeElement).toBe(menuButton());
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

describe("SpecLine", () => {
  const SPECS = ["16 ELEMENTS / 13 GROUPS", "DOES NOT SAY MUCH", "f = 50 mm"];
  const renderAt = async (path: string) => {
    openAt(path);
    const { default: SpecLine } = await import("../../../src/components/content/SpecLine.js");
    return render(<SpecLine specs={SPECS} lead="— " />).container;
  };

  it("leaves the text of an English page as one run", async () => {
    expect((await renderAt("/")).innerHTML).toBe("— 16 ELEMENTS / 13 GROUPS, DOES NOT SAY MUCH, f = 50 mm");
  });

  it("translates what a language has a wording for and marks the rest as English", async () => {
    const line = await renderAt("/ja/");
    expect(line.textContent).toBe("— 13群16枚, DOES NOT SAY MUCH, f = 50 mm");
    expect([...line.children].map((spec) => spec.getAttribute("lang"))).toEqual([null, "en", null]);
  });
});

describe("catalogText", () => {
  afterEach(() => {
    globalThis.__CATALOG_SUMMARIES__ = undefined;
  });

  it("shows a description in the page's language, and marks one without a translation as English", async () => {
    openAt("/ja/");
    globalThis.__CATALOG_SUMMARIES__ = { "maker.canon": "日本のメーカー。" };
    const { catalogText } = await import("../../../src/i18n/catalogText.js");
    expect(catalogText("maker", "canon", "A Japanese maker.")).toEqual({ text: "日本のメーカー。" });
    expect(catalogText("mount", "canon", "A mount.")).toEqual({ text: "A mount.", lang: "en" });
  });
});

/** Render the notice on a page, with the given languages reviewed. */
async function renderNotice(path: string, reviewed: TranslationId[]) {
  openAt(path);
  vi.doMock("../../../src/i18n/locales.js", async (load) => ({
    ...(await load<object>()),
    INDEXED_TRANSLATIONS: reviewed,
  }));
  const { default: DraftTranslationNotice } = await import("../../../src/components/layout/DraftTranslationNotice.js");
  render(<DraftTranslationNotice />);
}

const notice = () => screen.queryByRole("complementary", { name: ja["common.draft.label"] });

describe("DraftTranslationNotice", () => {
  beforeEach(() => localStorage.clear());

  it("stands above a translation until it is reviewed, and never above English", async () => {
    await renderNotice("/ja/mounts/", []);
    expect(notice()?.textContent).toContain(ja["common.draft.text"]);
    expect(document.documentElement.style.getPropertyValue("--notice-height")).toBe("0px"); // jsdom has no layout
    cleanup();
    await renderNotice("/ja/mounts/", ["ja"]);
    expect(notice()).toBeNull();
    cleanup();
    await renderNotice("/mounts/", []);
    expect(screen.queryByRole("complementary")).toBeNull();
  });

  it("links to a GitHub issue that names the page the reader is on when using it", async () => {
    await renderNotice("/ja/mounts/", []);
    const link = screen.getByRole("link", { name: ja["common.draft.report"] });
    link.addEventListener("click", (event) => event.preventDefault());
    window.history.replaceState(null, "", "/ja/lens/example/?focus=0.5");
    fireEvent.click(link);
    const issue = new URL(link.getAttribute("href")!);
    expect(issue.pathname).toMatch(/\/issues\/new$/);
    expect(issue.searchParams.get("title")).toBe("[Translation] Japanese: /ja/lens/example/");
    expect(issue.searchParams.get("body")).toContain(window.location.href);
  });

  it("stays closed on every page for 24 hours once closed, then comes back", async () => {
    vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout"] });
    try {
      const hours = (count: number) => count * 60 * 60 * 1000;
      await renderNotice("/ja/mounts/", []);
      fireEvent.click(screen.getByRole("button", { name: ja["common.draft.dismiss"] }));
      expect(notice()).toBeNull();
      expect(document.documentElement.style.getPropertyValue("--notice-height")).toBe("");
      cleanup();
      vi.setSystemTime(Date.now() + hours(23));
      await renderNotice("/ja/lenses/", []);
      expect(notice()).toBeNull();
      /* The page stays open past the end of the pause. */
      act(() => void vi.advanceTimersByTime(hours(1)));
      expect(notice()).not.toBeNull();
      cleanup();
      await renderNotice("/ja/mounts/", []);
      expect(notice()).not.toBeNull();
    } finally {
      vi.useRealTimers();
    }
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

describe("viewer text", () => {
  it("words in Japanese what the optics code reports as values", async () => {
    openAt("/ja/lens/example/");
    const { displayList } = await import("../../../src/i18n/lists.js");
    const { chromaticChannelName } = await import("../../../src/components/display/chromaticChannelText.js");
    const { formatParaxialWorkingFNumber } = await import("../../../src/components/controls/paraxialWorkingText.js");
    expect(displayList(["R", "G", "B"])).toBe("R、G、B");
    expect(chromaticChannelName("R")).toBe("赤（C線 656.3 nm）");
    expect(formatParaxialWorkingFNumber({ status: "unavailable", reason: "no-stop" })).toBe(
      "F値は計算できません（絞りなし）",
    );
  });
});
