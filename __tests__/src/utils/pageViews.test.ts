// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { countPageView, keepUncountedCampaign } from "../../../src/utils/pageViews.js";

const CONFIG = readFileSync("public/goatcounter-config.js", "utf8");

let views: string[] = [];

/** What count.js does as it loads: it adds `count` and counts the first view, unless the path callback returns null. */
function loadCountScript() {
  const counter = window.goatcounter!;
  counter.count = ({ path, title }) => void views.push(`${path} ${title ?? document.title}`);
  const pathCallback = counter.path as () => string | null;
  const path = pathCallback();
  if (path !== null) counter.count({ path });
}

/** The document as the host serves it, before the app starts. */
function serveDocument(path: string, title: string, canonicalPath?: string) {
  window.history.replaceState(null, "", path);
  document.title = title;
  if (canonicalPath) {
    document.head.insertAdjacentHTML("beforeend", `<link rel="canonical" href="https://example.com${canonicalPath}">`);
  }
  new Function(CONFIG)();
}

/** The app commits a page: it sets the title, then the route layout counts the view. */
function commitPage(path: string, title: string) {
  window.history.replaceState(null, "", path);
  document.title = title;
  countPageView(path);
}

beforeEach(() => {
  vi.stubEnv("PROD", true);
  views = [];
});

afterEach(() => {
  vi.unstubAllEnvs();
  document.head.innerHTML = "";
  delete window.goatcounter;
});

describe("counting page views", () => {
  it.each(["before", "after"])("counts a prerendered page once when count.js loads %s the app starts", (order) => {
    serveDocument("/makers/leica/?tab=1", "Leica", "/makers/leica/");
    if (order === "before") loadCountScript();
    commitPage("/makers/leica/", "Leica");
    if (order === "after") loadCountScript();
    expect(views).toEqual(["/makers/leica/ Leica"]);
  });

  it.each([
    ["a shell", "before", undefined],
    ["a shell", "after", undefined],
    ["the home page's document", "before", "/"],
    ["the home page's document", "after", "/"],
  ])("waits for the title of a page served %s when count.js loads %s the app starts", (_document, order, canonical) => {
    serveDocument("/ja/lens/example/?focus=1", "Surface & Stop", canonical);
    if (order === "before") loadCountScript();
    commitPage("/ja/lens/example/", "Example");
    if (order === "after") loadCountScript();
    expect(views).toEqual(["/ja/lens/example/ Example"]);
  });

  it("counts later pages under their own titles", () => {
    serveDocument("/ja/", "ホーム", "/ja/");
    loadCountScript();
    commitPage("/ja/", "ホーム");
    commitPage("/ja/makers/", "メーカー");
    commitPage("/ja/", "ホーム");
    expect(views).toEqual(["/ja/ ホーム", "/ja/makers/ メーカー", "/ja/ ホーム"]);
  });

  it("does nothing outside production builds", () => {
    vi.stubEnv("PROD", false);
    serveDocument("/ja/lens/example/", "Surface & Stop");
    loadCountScript();
    commitPage("/ja/lens/example/", "Example");
    expect(views).toEqual([]);
  });
});

describe("holding a campaign tag until the view is counted", () => {
  const TAGGED = "?focus=1&utm_campaign=launch&utm_source=forum";
  const rewritten = () => keepUncountedCampaign("/lens/example/?focus=0.5", window.location.search);

  it("keeps the tag on a rewritten address until count.js counts the first view", () => {
    serveDocument(`/lens/example/${TAGGED}`, "Example", "/lens/example/");
    expect(rewritten()).toBe("/lens/example/?focus=0.5&utm_campaign=launch&utm_source=forum");
    expect(keepUncountedCampaign("", window.location.search)).toBe("?utm_campaign=launch&utm_source=forum");
    loadCountScript();
    expect(rewritten()).toBe("/lens/example/?focus=0.5");
  });

  it("keeps the tag on a passed-over shell until the app counts the view", () => {
    serveDocument(`/ja/lens/example/${TAGGED}`, "Surface & Stop");
    loadCountScript();
    expect(rewritten()).toContain("utm_campaign=launch");
    window.history.replaceState(null, "", `/ja/lens/example/${TAGGED}`);
    document.title = "Example";
    countPageView("/ja/lens/example/");
    expect(rewritten()).toBe("/lens/example/?focus=0.5");
  });

  it("leaves an address alone without a campaign tag or outside production builds", () => {
    serveDocument("/lens/example/?focus=1", "Example", "/lens/example/");
    expect(rewritten()).toBe("/lens/example/?focus=0.5");
    vi.stubEnv("PROD", false);
    window.history.replaceState(null, "", `/lens/example/${TAGGED}`);
    expect(rewritten()).toBe("/lens/example/?focus=0.5");
  });
});
