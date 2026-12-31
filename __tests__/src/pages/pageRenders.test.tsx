// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, screen, waitFor, within } from "@testing-library/react";
import type { ReactElement, ReactNode } from "react";
import { renderToString } from "react-dom/server";
import type { PatentExample } from "../../../src/types/optics.js";
import { Route, Routes, StaticRouter, useLocation } from "react-router";
import HomePage from "../../../src/pages/HomePage.js";
import ArticlesPage from "../../../src/pages/ArticlesPage.js";
import ArticlePage from "../../../src/pages/ArticlePage.js";
import LensPage from "../../../src/pages/LensPage.js";
import ComparePage from "../../../src/pages/ComparePage.js";
import NotFoundPage from "../../../src/pages/NotFoundPage.js";
import TeleconverterPage from "../../../src/pages/TeleconverterPage.js";
import TeleconvertersIndexPage from "../../../src/pages/TeleconvertersIndexPage.js";
import { LENS_SUMMARIES } from "../../../src/utils/catalog/lensSummaries.js";
import {
  ALL_TELECONVERTER_SUMMARY_LIST,
  TELECONVERTER_SUMMARY_LIST,
} from "../../../src/utils/catalog/teleconverterSummaries.js";
import {
  ARTICLE_CARDS,
  ARTICLE_CONTENT,
  ARTICLE_SERIES,
  ARTICLES,
  HOMEPAGE_ARTICLE_LIMIT,
} from "../../../src/utils/content/homepageContent.js";
import { CATALOG_KEYS, COMPARISON_CATALOG_KEYS, LENS_CATALOG } from "../../../src/utils/catalog/lensCatalog.js";
import { lensDisplaySubtitle } from "../../../src/utils/catalog/lensPatentMetadata.js";
import { espacenetPatentUrl } from "../../../src/utils/catalog/patentCatalog.js";
import { RECENT_LENSES_KEY } from "../../../src/utils/state/recentLenses.js";
import { clearBrowserState, installMatchMediaMock, renderPage } from "../../testUtils.js";

vi.mock("../../../src/components/SEOHead.js", () => ({
  default: function SEOHead() {
    return null;
  },
}));

/* One synthetic published converter joins the generated list; see teleconverterSummaryFixtures.ts. */
vi.mock("../../../src/generated/teleconverter-summaries.json", async (importOriginal) =>
  (await import("../utils/catalog/teleconverterSummaryFixtures.js")).withPublishedTeleconverter(importOriginal),
);

vi.mock("../../../src/components/ClientOnly.js", () => ({
  default: function ClientOnly({ fallback = null }: { fallback?: ReactNode }) {
    return <>{fallback}</>;
  },
}));

function LocationEcho() {
  const location = useLocation();
  return <div>{`${location.pathname}${location.search}`}</div>;
}

function renderRoutes(initialEntry: string, routes: ReactElement) {
  return renderPage(routes, { initialEntries: [initialEntry] });
}

const legacyMtfQueries = [
  { label: "absent", query: "", carried: "" },
  { label: "shared", query: "&v=1&mtf=1", carried: "v=1&mtf=1" },
  { label: "invalid", query: "&v=1&mtf=invalid", carried: "" },
];

describe("static page renders", () => {
  const scrollTo = vi.fn();

  beforeEach(() => {
    clearBrowserState();
    installMatchMediaMock(false);
    Object.defineProperty(window, "scrollTo", {
      writable: true,
      value: scrollTo,
    });
    scrollTo.mockClear();
  });

  afterEach(() => {
    cleanup();
  });

  it.each(["", "?v=1&mtf=1"])("renders homepage links without carrying MTF settings: %s", (search) => {
    renderRoutes(
      `/${search}`,
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>,
    );

    expect(screen.getAllByText("Surface & Stop").length).toBeGreaterThan(0);
    expect(screen.getByText("Interactive Camera Lens Cross-Section Visualizer")).toBeTruthy();
    expect(screen.getAllByRole("link", { name: /Lens Library/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: /Browse by Maker/i }).length).toBeGreaterThan(0);
    expect(screen.getByRole("searchbox", { name: /Search lenses, patents, and authors/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Search" }).style.width).toBe("30px");
    expect(screen.getByRole("link", { name: "Search" }).style.height).toBe("30px");
    const indexNav = screen.getByRole("navigation", { name: "Catalog indexes" });
    expect(within(indexNav).getByRole("link", { name: "Mounts" }).getAttribute("href")).toBe("/mounts/");
    expect(within(indexNav).getByRole("link", { name: "Formats" }).getAttribute("href")).toBe("/formats/");
    expect(within(indexNav).getByRole("link", { name: "Teleconverters" }).getAttribute("href")).toBe(
      "/teleconverters/",
    );
    expect(within(indexNav).getByRole("link", { name: "Patents" }).getAttribute("href")).toBe("/patents/");
    expect(within(indexNav).getByRole("link", { name: "Authors" }).getAttribute("href")).toBe("/authors/");
    expect(within(indexNav).getByRole("link", { name: "Articles" }).getAttribute("href")).toBe("/articles/");
    expect(screen.getByText("Articles & Guides")).toBeTruthy();
    expect(screen.getByText(ARTICLE_CARDS[0].title)).toBeTruthy();
    const bodyText = document.body.textContent ?? "";
    expect(bodyText.indexOf("Patent-derived optical models")).toBeGreaterThan(bodyText.indexOf("Articles & Guides"));
    expect(screen.getByRole("link", { name: "New Lenses RSS" }).getAttribute("href")).toBe("/feeds/lenses.xml");
    expect(screen.getByRole("link", { name: "New Articles RSS" }).getAttribute("href")).toBe("/feeds/articles.xml");
    expect(screen.getByRole("link", { name: "Changelog RSS" }).getAttribute("href")).toBe("/feeds/changelog.xml");
    expect(screen.getByRole("link", { name: "Sitemap" }).getAttribute("href")).toBe("/sitemap.xml");

    const hcToggle = screen.getByRole("button", { name: /HC/i, pressed: false });
    fireEvent.click(hcToggle);
    expect(screen.getByRole("button", { name: /HC/i, pressed: true })).toBeTruthy();
  });

  it("lists the lenses this browser opened recently on the homepage, and forgets them on request", () => {
    renderRoutes("/", <HomePage />);
    expect(screen.queryByRole("navigation", { name: "Lenses you opened recently" })).toBeNull();
    cleanup();

    const lensKey = CATALOG_KEYS[0];
    localStorage.setItem(RECENT_LENSES_KEY, JSON.stringify([lensKey, "no-longer-in-the-catalog"]));
    renderRoutes("/", <HomePage />);
    const viewed = screen.getByRole("navigation", { name: "Lenses you opened recently" });
    const links = within(viewed).getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([`/lens/${lensKey}/`]);
    expect(links[0].textContent).toBe(LENS_SUMMARIES[lensKey].name);

    fireEvent.click(within(viewed).getByRole("button", { name: "Clear" }));
    expect(screen.queryByRole("navigation", { name: "Lenses you opened recently" })).toBeNull();
    expect(localStorage.getItem(RECENT_LENSES_KEY)).toBeNull();
  });

  it.each(legacyMtfQueries)("redirects legacy lens queries with $label MTF settings", async ({ query, carried }) => {
    const lensKey = CATALOG_KEYS[0];

    renderRoutes(
      `/?lens=${lensKey}${query}`,
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/lens/:slug" element={<LocationEcho />} />
      </Routes>,
    );

    await waitFor(() => {
      expect(screen.getByText(`/lens/${lensKey}/${carried ? `?${carried}` : ""}`)).toBeTruthy();
    });
  });

  it.each(legacyMtfQueries)(
    "redirects legacy comparison queries and sliders with $label MTF settings",
    async ({ query, carried }) => {
      const [slugA, slugB] = CATALOG_KEYS;

      renderRoutes(
        `/?a=${slugA}&b=${slugB}&focus=0.4&aperture=0.2&zoom=70${query}`,
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/compare/:slugA/:slugB" element={<LocationEcho />} />
        </Routes>,
      );

      await waitFor(() => {
        expect(
          screen.getByText(`/compare/${slugA}/${slugB}/?focus=0.4&aperture=0.2&zoom=70${carried ? `&${carried}` : ""}`),
        ).toBeTruthy();
      });
    },
  );

  it("renders the articles archive with article cards", () => {
    renderRoutes(
      "/articles",
      <Routes>
        <Route path="/articles" element={<ArticlesPage />} />
      </Routes>,
    );

    expect(screen.getByText("All Articles")).toBeTruthy();
    expect(screen.getAllByText(ARTICLES[0].title).length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: "Subscribe to New Articles" }).getAttribute("href")).toBe(
      "/feeds/articles.xml",
    );
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, left: 0 });
  });

  it("shows the same newest cards on both pages and dates each series by its latest member change", () => {
    const readCards = () =>
      Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="/articles/"]:has(time)'), (link) => ({
        href: link.getAttribute("href"),
        dates: Array.from(link.querySelectorAll("time"), (time) => time.dateTime),
      }));
    renderRoutes("/articles", <ArticlesPage />);
    const archive = readCards();
    const days = archive.map(({ dates }) => dates.at(-1));
    expect(days).toEqual([...days].sort().reverse());

    for (const { landing, members } of Object.values(ARTICLE_SERIES)) {
      const latest = members
        .flatMap((member) => [member.date, member.lastModified])
        .sort()
        .at(-1);
      const dates = latest === landing.date ? [landing.date] : [landing.date, latest];
      expect(archive.filter(({ href }) => href === landing.linkTo)).toEqual([{ href: landing.linkTo, dates }]);
      expect(ARTICLE_CONTENT[landing.slug].lastModified).toBe(landing.lastModified);
    }

    cleanup();
    renderRoutes("/", <HomePage />);
    expect(readCards()).toEqual(archive.slice(0, HOMEPAGE_ARTICLE_LIMIT));
  });

  it("renders an article page for a known slug", () => {
    const article = ARTICLE_CARDS[0];
    const entry = ARTICLE_CONTENT[article.slug];

    renderRoutes(
      `/articles/${article.slug}`,
      <Routes>
        <Route path="/articles/:slug" element={<ArticlePage />} />
      </Routes>,
    );

    expect(screen.getAllByText(entry.title).length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /^← All Articles$/ })).toBeTruthy();
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, left: 0 });
  });

  it.each([
    ["2026-07-25", "Mar 24, 2026 (Updated: Jul 25, 2026)"],
    ["2026-03-24", "Mar 24, 2026"],
  ])("renders the article dateline for modification day %s", (lastModified, expected) => {
    const slug = "dateline-fixture";
    ARTICLE_CONTENT[slug] = {
      title: "Dateline fixture",
      description: "Synthetic article dates",
      markdown: "# Dateline fixture\n\nArticle body.",
      publishedOn: "2026-03-24",
      lastModified,
    };

    try {
      renderRoutes(
        `/articles/${slug}`,
        <Routes>
          <Route path="/articles/:slug" element={<ArticlePage />} />
        </Routes>,
      );

      const published = screen.getByText("Mar 24, 2026");
      const dateline = published.parentElement!;
      expect(published.tagName).toBe("TIME");
      expect(published.getAttribute("datetime")).toBe("2026-03-24");
      expect(dateline.textContent).toBe(expected);
      expect(dateline.previousElementSibling?.tagName).toBe("NAV");
      expect(dateline.nextElementSibling?.tagName).toBe("ARTICLE");
      expect(Array.from(dateline.querySelectorAll("time"), (time) => time.dateTime)).toEqual(
        lastModified === "2026-07-25" ? ["2026-03-24", "2026-07-25"] : ["2026-03-24"],
      );
    } finally {
      delete ARTICLE_CONTENT[slug];
    }
  });

  it("renders GFM footnote references as article links", () => {
    renderRoutes(
      "/articles/achromat-apochromat",
      <Routes>
        <Route path="/articles/:slug" element={<ArticlePage />} />
      </Routes>,
    );

    expect(document.querySelector('a[href="#user-content-fn-3"]')).toBeTruthy();
    expect(document.getElementById("user-content-fn-3")).toBeTruthy();
    expect(document.querySelector('a[href="#user-content-fnref-3"]')).toBeTruthy();
  });

  it("redirects unknown article slugs to the archive", async () => {
    renderRoutes(
      "/articles/not-a-real-article",
      <Routes>
        <Route path="/articles/:slug" element={<ArticlePage />} />
        <Route path="/articles" element={<div>articles archive</div>} />
      </Routes>,
    );

    await waitFor(() => {
      expect(screen.getByText("articles archive")).toBeTruthy();
    });
  });

  it("renders compare fallback content for valid lens pairs", () => {
    const [slugA, slugB] = CATALOG_KEYS;

    renderRoutes(
      `/compare/${slugA}/${slugB}`,
      <Routes>
        <Route path="/compare/:slugA/:slugB" element={<ComparePage />} />
      </Routes>,
    );

    expect(screen.getByText(`${LENS_CATALOG[slugA].name} vs ${LENS_CATALOG[slugB].name}`)).toBeTruthy();
    expect(screen.getByText(/Interactive side-by-side comparison available in the viewer above/i)).toBeTruthy();
  });

  it.each([
    ["no query", "", ""],
    ["optical state only", "?v=1&focus=0.4&tab=mtf", ""],
    ["shared defaults", "?v=1&mtf=1&focus=0.4&tab=mtf", "?v=1&mtf=1"],
    ["shared overrides", "?v=1&mtf=1.eyJtIjoiZ2VvbWV0cmljIn0", "?v=1&mtf=1.eyJtIjoiZ2VvbWV0cmljIn0"],
    ["invalid settings", "?v=1&mtf=invalid", ""],
    ["missing view version", "?mtf=1", ""],
    ["unknown view version", "?v=2&mtf=1", ""],
    ["duplicate settings", "?v=1&mtf=1&mtf=1", ""],
  ])("renders matching server and client comparison fallback links with %s", (_label, search, carried) => {
    const [slugA, slugB] = CATALOG_KEYS;
    const url = `/compare/${slugA}/${slugB}/${search}`;
    const routes = (
      <Routes>
        <Route path="/compare/:slugA/:slugB" element={<ComparePage />} />
      </Routes>
    );
    const html = renderToString(<StaticRouter location={url}>{routes}</StaticRouter>);
    const serverContainer = document.createElement("div");
    serverContainer.innerHTML = html;

    renderRoutes(url, routes);

    for (const body of [serverContainer, document.body]) {
      const page = within(body);
      for (const slug of [slugA, slugB]) {
        expect(page.getByRole("link", { name: LENS_CATALOG[slug].name }).getAttribute("href")).toBe(
          `/lens/${slug}/${carried}`,
        );
      }
      expect(page.getByRole("link", { name: "Home" }).getAttribute("href")).toBe("/");
      expect(page.getByRole("link", { name: "Lenses" }).getAttribute("href")).toBe("/lenses/");
    }
  });

  it("reloads compare fallback content for a hidden configuration variant", () => {
    const variantKey = COMPARISON_CATALOG_KEYS.find((key) => key.endsWith("-tc-in"));
    expect(variantKey).toBeDefined();
    if (!variantKey) return;
    const otherKey = CATALOG_KEYS.find((key) => key !== variantKey)!;

    renderRoutes(
      `/compare/${variantKey}/${otherKey}`,
      <Routes>
        <Route path="/compare/:slugA/:slugB" element={<ComparePage />} />
      </Routes>,
    );

    expect(screen.getByText(`${LENS_CATALOG[variantKey].name} vs ${LENS_CATALOG[otherKey].name}`)).toBeTruthy();
  });

  it("does not expose unrelated hidden fixtures as compare identities", async () => {
    renderRoutes(
      `/compare/reference-newtonian-side-focus/${CATALOG_KEYS[0]}`,
      <Routes>
        <Route path="/compare/:slugA/:slugB" element={<ComparePage />} />
        <Route path="/lenses" element={<div>lens archive</div>} />
      </Routes>,
    );

    await waitFor(() => expect(screen.getByText("lens archive")).toBeTruthy());
  });

  it.each([
    ["a numbered example", (example?: PatentExample) => example?.id != null],
    ["a sole example", (example?: PatentExample) => example?.id === null],
    ["no recorded example", (example?: PatentExample) => example === undefined],
  ] as const)("renders structured patent attribution, with %s, in the lens-page fallback", (_kind, hasExample) => {
    const lensKey = CATALOG_KEYS.find(
      (key) => LENS_CATALOG[key].source.patentNumber && hasExample(LENS_CATALOG[key].source.example),
    );
    expect(lensKey).toBeTruthy();
    if (!lensKey) return;

    const lens = LENS_CATALOG[lensKey];
    const displaySubtitle = lensDisplaySubtitle(lens);
    expect(displaySubtitle).toBeTruthy();

    renderRoutes(
      `/lens/${lensKey}/?v=1&mtf=1`,
      <Routes>
        <Route path="/lens/:slug" element={<LensPage />} />
      </Routes>,
    );

    const patentLink = screen.getByRole("link", {
      name: `${lens.source.patentNumber} in Espacenet (opens in a new tab)`,
    });
    expect(screen.getByRole("link", { name: "Home" }).getAttribute("href")).toBe("/");
    for (const link of screen.getAllByRole("link")) {
      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("/makers/")) expect(href).not.toContain("mtf=");
    }
    expect(patentLink.getAttribute("href")).toBe(espacenetPatentUrl(lens.source.patentNumber ?? ""));
    expect(patentLink.closest("p")?.textContent?.replace("↗", "")).toBe(displaySubtitle);
    for (const author of lens.source.authors ?? []) expect(patentLink.closest("p")?.textContent).toContain(author);
    const example = lens.source.example;
    if (example) expect(displaySubtitle).toContain(example.id === null ? ", sole example" : `, ${example.label}`);
    if (lens.subtitle && lens.subtitle !== displaySubtitle) expect(screen.queryByText(lens.subtitle)).toBeNull();
  });

  it("renders hidden reference lens fallback content for debug library links", () => {
    const hiddenKey = "reference-newtonian-side-focus";

    renderRoutes(
      `/lens/${hiddenKey}`,
      <Routes>
        <Route path="/lens/:slug" element={<LensPage />} />
      </Routes>,
    );

    expect(screen.getByText(LENS_CATALOG[hiddenKey].name)).toBeTruthy();
    expect(screen.getByText(/Hidden automatic folded-path regression fixture/i)).toBeTruthy();
  });

  it("redirects invalid compare slugs to the lenses index", async () => {
    renderRoutes(
      "/compare/nope/nope-again",
      <Routes>
        <Route path="/compare/:slugA/:slugB" element={<ComparePage />} />
        <Route path="/lenses" element={<div>lens archive</div>} />
      </Routes>,
    );

    await waitFor(() => {
      expect(screen.getByText("lens archive")).toBeTruthy();
    });
  });

  it("lists published teleconverters, links each to its own page and leaves hidden test models out", () => {
    renderRoutes(
      "/teleconverters/",
      <Routes>
        <Route path="/teleconverters" element={<TeleconvertersIndexPage />} />
      </Routes>,
    );

    expect(screen.getByRole("heading", { level: 1, name: "Teleconverters" })).toBeTruthy();
    expect(TELECONVERTER_SUMMARY_LIST.length).toBeGreaterThan(0);
    for (const teleconverter of ALL_TELECONVERTER_SUMMARY_LIST) {
      const link = screen.queryByRole("link", { name: teleconverter.name });
      if (teleconverter.visible) expect(link?.getAttribute("href")).toBe(`/teleconverters/${teleconverter.key}/`);
      else expect(link, teleconverter.key).toBeNull();
    }
  });

  it("renders a teleconverter page whose host links open the viewer with the converter mounted", () => {
    const teleconverter = TELECONVERTER_SUMMARY_LIST.find((summary) => summary.compatibleLensKeys.length > 0)!;
    const hostKey = teleconverter.compatibleLensKeys[0];
    renderRoutes(
      `/teleconverters/${teleconverter.key}/`,
      <Routes>
        <Route path="/teleconverters/:teleconverterKey" element={<TeleconverterPage />} />
      </Routes>,
    );

    expect(screen.getByRole("heading", { level: 1, name: teleconverter.name })).toBeTruthy();
    const hostLink = screen.getByRole("link", { name: new RegExp(`^${LENS_SUMMARIES[hostKey].name}`) });
    expect(hostLink.getAttribute("href")).toBe(`/lens/${hostKey}/?v=1&tc=${teleconverter.key}`);
    /* The page has no diagram, only the icon in its header: a converter is only ever drawn mounted on a lens. */
    expect([...document.querySelectorAll("svg")].filter((svg) => !svg.closest("nav"))).toEqual([]);
    expect(screen.queryByText(/Hidden test model/)).toBeNull();
    cleanup();

    /* The patent line names the converter's transcribed example after the number. */
    const withExample = ALL_TELECONVERTER_SUMMARY_LIST.find(
      (summary) => summary.patentNumber && summary.patentExample,
    )!;
    const { patentNumber, patentExample } = withExample;
    renderRoutes(
      `/teleconverters/${withExample.key}/`,
      <Routes>
        <Route path="/teleconverters/:teleconverterKey" element={<TeleconverterPage />} />
      </Routes>,
    );
    const patentLine = screen
      .getByRole("link", { name: `${patentNumber} in Espacenet (opens in a new tab)` })
      .closest("p");
    expect(patentLine?.textContent).toContain(
      `${patentNumber}↗, ${patentExample?.id === null ? "sole example" : patentExample?.label}`,
    );
    cleanup();

    /* A hidden test model has no listing, but its page still resolves from a hand-typed URL and says what it is. */
    for (const hidden of ALL_TELECONVERTER_SUMMARY_LIST.filter((summary) => !summary.visible)) {
      renderRoutes(
        `/teleconverters/${hidden.key}/`,
        <Routes>
          <Route path="/teleconverters/:teleconverterKey" element={<TeleconverterPage />} />
        </Routes>,
      );
      expect(screen.getByRole("heading", { level: 1, name: hidden.name })).toBeTruthy();
      expect(screen.getByText(/Hidden test model/)).toBeTruthy();
      cleanup();
    }
  });

  it("redirects unknown teleconverter keys to the index and links converters from a host lens page", async () => {
    renderRoutes(
      "/teleconverters/not-a-real-converter/",
      <Routes>
        <Route path="/teleconverters/:teleconverterKey" element={<TeleconverterPage />} />
        <Route path="/teleconverters" element={<LocationEcho />} />
      </Routes>,
    );
    await waitFor(() => expect(screen.getByText("/teleconverters/")).toBeTruthy());
    cleanup();

    const teleconverter = TELECONVERTER_SUMMARY_LIST.find((summary) => summary.compatibleLensKeys.length > 0)!;
    renderRoutes(
      `/lens/${teleconverter.compatibleLensKeys[0]}/`,
      <Routes>
        <Route path="/lens/:slug" element={<LensPage />} />
      </Routes>,
    );
    expect(screen.getByRole("link", { name: teleconverter.name }).getAttribute("href")).toBe(
      `/teleconverters/${teleconverter.key}/`,
    );
    for (const hidden of ALL_TELECONVERTER_SUMMARY_LIST.filter((summary) => !summary.visible)) {
      expect(screen.queryByRole("link", { name: hidden.name }), hidden.key).toBeNull();
    }
  });

  it("renders the 404 page links", () => {
    renderRoutes(
      "/missing",
      <Routes>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>,
    );

    expect(screen.getByText("404")).toBeTruthy();
    expect(screen.getByRole("link", { name: /Go to Surface & Stop/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Browse all lenses/i })).toBeTruthy();
  });
});
