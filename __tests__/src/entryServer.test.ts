/**
 * Integration tests for SSR rendering, route matching, and SEO metadata.
 *
 * Calls the real `render(url)` function from entry-server.tsx and asserts
 * on HTML content and React 19 native metadata for representative routes.
 *
 * Runs in Node environment so the production SSR metadata-hoisting path is exercised.
 */

import { describe, it, expect } from "vitest";
import { render as renderRoute } from "../../src/entry-server.js";
import { ARTICLES } from "../../src/utils/content/homepageContent.js";
import { formatUpdateMonth } from "../../src/utils/content/updateMonths.js";
import { UPDATE_MONTHS } from "../../src/utils/content/updatesArchive.js";
import { CATALOG_KEYS, LENS_CATALOG } from "../../src/utils/catalog/lensCatalog.js";
import { IMAGE_FORMAT_OPTIONS, MOUNT_OPTIONS } from "../../src/pages/lensIndex/catalog.js";
import { getMountDetails } from "../../src/utils/catalog/mountDetails.js";
import { getImageFormatDetails } from "../../src/utils/catalog/imageFormatDetails.js";
import { AUTHORS, patentsForAuthor } from "../../src/utils/catalog/authorCatalog.js";
import { getAuthorBiography } from "../../src/utils/catalog/authorBiographies.js";
import { PATENTS } from "../../src/utils/catalog/patentCatalog.js";
import {
  deriveMaker,
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE_HEIGHT,
  SOCIAL_IMAGE_TYPE,
  SOCIAL_IMAGE_URL,
  SOCIAL_IMAGE_WIDTH,
  lensTitleName,
} from "../../src/utils/catalog/lensMetadata.js";

/* ── Fixtures (dynamic, drawn from real catalog) ── */

const TEST_LENS_SLUG = CATALOG_KEYS[0];
const TEST_LENS = LENS_CATALOG[TEST_LENS_SLUG];
const TEST_MAKER = deriveMaker(TEST_LENS.name, TEST_LENS.maker);
const TEST_MAKER_SLUG = TEST_MAKER.slug;
const TEST_MAKER_DISPLAY = TEST_MAKER.display;
const TEST_MOUNT = MOUNT_OPTIONS[0];
const TEST_MOUNT_DETAILS = getMountDetails(TEST_MOUNT.id)!;
const TEST_RENDERABLE_MOUNT = MOUNT_OPTIONS.find((mount) => mount.id === "canon-ef") ?? TEST_MOUNT;
const TEST_FORMAT = IMAGE_FORMAT_OPTIONS[0];
const TEST_FORMAT_DETAILS = getImageFormatDetails(TEST_FORMAT.id)!;
const TEST_ARTICLE = ARTICLES[0];
const TEST_AUTHOR = AUTHORS.find((author) => author.patentCount > 0)!;
const TEST_AUTHOR_PATENT = patentsForAuthor(TEST_AUTHOR.name)[0];
const TEST_PROFILED_AUTHOR = AUTHORS.find((author) => author.name === "Paul Rudolph")!;
const TEST_THIN_AUTHOR = AUTHORS.find(
  (author) => author.patentCount === 1 && author.lensKeys.length === 1 && !getAuthorBiography(author.name),
)!;
const TEST_UNPROFILED_RICH_AUTHOR = AUTHORS.find(
  (author) => (author.patentCount > 1 || author.lensKeys.length > 1) && !getAuthorBiography(author.name),
)!;
const TEST_PATENT = PATENTS[0];
const TEST_UPDATE_MONTH = UPDATE_MONTHS[UPDATE_MONTHS.length - 1].month;

/* render(url) is a pure function of the URL (no shared mutable state between
 * calls), so each unique route is SSR-rendered once and shared by every test
 * that asserts on it — this file previously rendered 49 times for ~19 URLs,
 * and the full React+router+catalog render dominates its runtime. */
const RENDER_CACHE = new Map<string, ReturnType<typeof renderRoute>>();

function render(url: string): ReturnType<typeof renderRoute> {
  let result = RENDER_CACHE.get(url);
  if (!result) {
    result = renderRoute(url);
    RENDER_CACHE.set(url, result);
  }
  return result;
}

function escapeHtmlText(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll(">", "&gt;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#x27;");
}

/* ── Preconditions ── */

describe("SSR test preconditions", () => {
  it("catalog has at least one lens and one maker", () => {
    expect(CATALOG_KEYS.length).toBeGreaterThan(0);
    expect(TEST_MAKER_SLUG).toBeTruthy();
    expect(TEST_MAKER_DISPLAY).toBeTruthy();
    expect(TEST_THIN_AUTHOR).toBeTruthy();
    expect(TEST_UNPROFILED_RICH_AUTHOR).toBeTruthy();
  });
});

/* ── All routes produce valid helmet metadata (and SSR body content where expected) ── */

describe("SSR render — all routes produce valid head output", () => {
  /* expectsBody is false only where the SSR body is intentionally empty or
   * client-driven: the home page (interactive viewer), compare (client-side
   * state), and the 404 shell asserted separately below. */
  const routes = [
    ["/", "home", false],
    ["/search", "search", true],
    ["/lenses", "lens index", true],
    [`/lens/${TEST_LENS_SLUG}`, "lens page", true],
    [`/compare/${TEST_LENS_SLUG}/${CATALOG_KEYS[1]}`, "compare page", false],
    ["/makers", "makers index", true],
    [`/makers/${TEST_MAKER_SLUG}`, "maker page", true],
    ["/authors", "authors index", true],
    [`/authors/${TEST_AUTHOR.slug}`, "author page", true],
    ["/patents", "patents index", true],
    ["/mounts", "mounts index", true],
    [`/mounts/${TEST_MOUNT.id}`, "mount page", true],
    ["/formats", "formats index", true],
    [`/formats/${TEST_FORMAT.id}`, "format page", true],
    ["/updates", "updates hub", true],
    [`/updates/${TEST_UPDATE_MONTH}`, "updates month archive", true],
    ["/relationships", "relationship map", true],
    ["/relationships/universal", "universal relationship map", true],
    ["/this-route-does-not-exist", "404", false],
  ] as const;

  it.each(routes)("%s (%s) returns valid head output", (url, _label, expectsBody) => {
    const { helmet, html } = render(url);
    expect(helmet).not.toBeNull();
    expect(helmet.title.toString()).toContain("<title");
    expect(helmet.meta.toString()).toContain('name="description"');
    if (expectsBody) expect(html.length).toBeGreaterThan(0);
  });
});

describe("SSR render — native metadata extraction", () => {
  it("keeps head metadata and JSON-LD out of the hydrated body markup", () => {
    const { html, helmet } = render("/");
    expect(helmet.title.toString()).toContain("<title");
    expect(helmet.script.toString()).toContain('type="application/ld+json"');
    expect(html).not.toContain("<title");
    expect(html).not.toContain('type="application/ld+json"');
    expect(html).not.toContain("data-prerender-body");
  });

  it("stamps every emitted head tag for the client bootstrap to remove", () => {
    const { html, helmet } = render("/");
    for (const section of [helmet.title, helmet.meta, helmet.link, helmet.script]) {
      const markup = section.toString();
      const openingTags = markup.match(/<(?:title|meta|link|script)\b/g) ?? [];
      const stamps = markup.match(/data-prerender-head=""/g) ?? [];
      expect(openingTags.length).toBeGreaterThan(0);
      expect(stamps).toHaveLength(openingTags.length);
    }
    expect(html).not.toContain("data-prerender-head");
  });
});

/* ── Home page ── */

describe("SSR render — home page /", () => {
  it("title contains site name", () => {
    const { helmet } = render("/");
    expect(helmet.title.toString()).toContain(SITE_NAME.replace("&", "&amp;"));
  });

  it("canonical points to site root", () => {
    const { helmet } = render("/");
    expect(helmet.link.toString()).toContain(`${SITE_URL}/`);
  });

  it("includes Open Graph, Twitter, and default social image meta tags", () => {
    const { helmet } = render("/");
    const meta = helmet.meta.toString();
    expect(meta).toContain('property="og:title"');
    expect(meta).toContain('property="og:description"');
    expect(meta).toContain('name="twitter:card"');
    expect(meta).toContain(`property="og:image" content="${SOCIAL_IMAGE_URL}"`);
    expect(meta).toContain(`property="og:image:type" content="${SOCIAL_IMAGE_TYPE}"`);
    expect(meta).toContain(`property="og:image:width" content="${SOCIAL_IMAGE_WIDTH}"`);
    expect(meta).toContain(`property="og:image:height" content="${SOCIAL_IMAGE_HEIGHT}"`);
    expect(meta).toContain(`name="twitter:image" content="${SOCIAL_IMAGE_URL}"`);
  });

  it("includes WebSite and publisher structured data", () => {
    const { helmet } = render("/");
    const scripts = helmet.script.toString();
    expect(scripts).toContain('"@type":"WebSite"');
    expect(scripts).toContain('"@type":"WebApplication"');
    expect(scripts).toContain('"@type":"Organization"');
  });
});

/* ── Compare page ── */

describe("SSR render — compare page /compare/:slugA/:slugB", () => {
  const url = `/compare/${TEST_LENS_SLUG}/${CATALOG_KEYS[1]}`;

  it("uses a self canonical URL and marks the page noindex", () => {
    const { helmet } = render(url);
    expect(helmet.link.toString()).toContain(url);
    expect(helmet.meta.toString()).toContain('name="robots" content="noindex,follow"');
  });
});

/* ── Lens index ── */

describe("SSR render — lens index /lenses", () => {
  it("title calls out the patent cross-section library", () => {
    const { helmet } = render("/lenses");
    expect(helmet.title.toString()).toContain("Lens Patent Cross-Section Library");
  });

  it("canonical contains /lenses", () => {
    const { helmet } = render("/lenses");
    expect(helmet.link.toString()).toContain("/lenses");
  });

  it("includes CollectionPage and ItemList structured data", () => {
    const { helmet } = render("/lenses");
    const scripts = helmet.script.toString();
    expect(scripts).toContain('"@type":"CollectionPage"');
    expect(scripts).toContain('"@type":"Dataset"');
    expect(scripts).toContain('"@type":"ItemList"');
  });
});

/* ── Search and authors ── */

describe("SSR render — search and author pages", () => {
  it("renders the search landing page with canonical metadata", () => {
    const { helmet, html } = render("/search");
    expect(helmet.title.toString()).toContain("Search Lens Patents and Authors");
    expect(helmet.link.toString()).toContain(`${SITE_URL}/search`);
    expect(html).toContain("Search the Catalog");
  });

  it("renders the crawlable author index", () => {
    const { helmet, html } = render("/authors");
    expect(helmet.title.toString()).toContain("Lens Patent Authors");
    expect(helmet.link.toString()).toContain(`${SITE_URL}/authors`);
    expect(helmet.script.toString()).toContain('"@type":"ItemList"');
    expect(html).toContain(TEST_AUTHOR.name);
  });

  it("renders a crawlable author patent collection", () => {
    const url = `/authors/${TEST_AUTHOR.slug}`;
    const { helmet, html } = render(url);
    expect(helmet.title.toString()).toContain(TEST_AUTHOR.name);
    expect(helmet.link.toString()).toContain(url);
    expect(helmet.script.toString()).toContain('"@type":"CollectionPage"');
    expect(html).toContain(TEST_AUTHOR.name);
    expect(html).toContain(escapeHtmlText(TEST_AUTHOR_PATENT.patentNumber));
  });

  it("includes curated biographies in prerendered author content", () => {
    const { helmet, html } = render(`/authors/${TEST_PROFILED_AUTHOR.slug}`);
    expect(helmet.meta.toString()).not.toContain('name="robots" content="noindex');
    expect(html).toContain("Biography");
    expect(html).toContain("foundational designers of modern photographic objectives");
    expect(html).toContain("ZEISS — History of camera and cine lenses");
  });

  it("marks biography-less one-patent, one-lens author pages noindex", () => {
    const { helmet } = render(`/authors/${TEST_THIN_AUTHOR.slug}`);
    expect(helmet.meta.toString()).toContain('name="robots" content="noindex,follow"');
  });

  it("keeps richer biography-less author collections indexable", () => {
    const { helmet } = render(`/authors/${TEST_UNPROFILED_RICH_AUTHOR.slug}`);
    expect(helmet.meta.toString()).not.toContain('name="robots" content="noindex');
  });
});

describe("SSR render — patents index", () => {
  it("renders the crawlable Country → Assignee patent index", () => {
    const { helmet, html } = render("/patents");
    expect(helmet.title.toString()).toContain("Lens Patents by Country and Assignee");
    expect(helmet.link.toString()).toContain(`${SITE_URL}/patents`);
    expect(helmet.script.toString()).toContain('"@type":"ItemList"');
    expect(html).toContain(escapeHtmlText(TEST_PATENT.patentNumber));
    expect(html).toContain(escapeHtmlText(TEST_PATENT.jurisdiction.label));
    expect(html).toContain(`/lens/${TEST_PATENT.lenses[0].key}`);
  });
});

/* ── Lens page ── */

describe("SSR render — lens page /lens/:slug", () => {
  it("title contains the lens name, with its maker in natural case", () => {
    const { helmet } = render(`/lens/${TEST_LENS_SLUG}`);
    expect(helmet.title.toString()).toContain(lensTitleName(TEST_LENS));
  });

  it("canonical contains the lens slug", () => {
    const { helmet } = render(`/lens/${TEST_LENS_SLUG}`);
    expect(helmet.link.toString()).toContain(`/lens/${TEST_LENS_SLUG}`);
  });

  it("includes JSON-LD with TechArticle type", () => {
    const { helmet } = render(`/lens/${TEST_LENS_SLUG}`);
    expect(helmet.script.toString()).toContain("TechArticle");
  });

  it("includes BreadcrumbList structured data, patent source, and freshness fields", () => {
    const { helmet } = render(`/lens/${TEST_LENS_SLUG}`);
    const scripts = helmet.script.toString();
    expect(scripts).toContain('"@type":"BreadcrumbList"');
    expect(scripts).toContain('"isBasedOn"');
    expect(scripts).toContain('"datePublished"');
    expect(scripts).toContain('"dateModified"');
  });

  it("og:type is article and the default social image tags are present", () => {
    const { helmet } = render(`/lens/${TEST_LENS_SLUG}`);
    const meta = helmet.meta.toString();
    expect(meta).toContain("article");
    expect(meta).toContain(`property="og:image" content="${SOCIAL_IMAGE_URL}"`);
    expect(meta).toContain(`property="og:image:type" content="${SOCIAL_IMAGE_TYPE}"`);
    expect(meta).toContain(`name="twitter:image" content="${SOCIAL_IMAGE_URL}"`);
  });

  it("SSR fallback HTML contains the lens name", () => {
    const { html } = render(`/lens/${TEST_LENS_SLUG}`);
    expect(html).toContain(TEST_LENS.name);
  });
});

/* ── Makers index ── */

describe("SSR render — makers index /makers", () => {
  it("title contains 'Lens Makers'", () => {
    const { helmet } = render("/makers");
    expect(helmet.title.toString()).toContain("Lens Makers");
  });

  it("canonical contains /makers", () => {
    const { helmet } = render("/makers");
    expect(helmet.link.toString()).toContain("/makers");
  });

  it("includes CollectionPage and ItemList structured data", () => {
    const { helmet } = render("/makers");
    const scripts = helmet.script.toString();
    expect(scripts).toContain('"@type":"CollectionPage"');
    expect(scripts).toContain('"@type":"ItemList"');
  });
});

/* ── Maker page ── */

describe("SSR render — maker page /makers/:maker", () => {
  it("title contains the maker display name", () => {
    const { helmet } = render(`/makers/${TEST_MAKER_SLUG}`);
    expect(helmet.title.toString()).toContain(TEST_MAKER_DISPLAY);
  });

  it("canonical contains the maker slug", () => {
    const { helmet } = render(`/makers/${TEST_MAKER_SLUG}`);
    expect(helmet.link.toString()).toContain(`/makers/${TEST_MAKER_SLUG}`);
  });

  it("HTML contains the maker display name and the default social image tags are present", () => {
    const { helmet, html } = render(`/makers/${TEST_MAKER_SLUG}`);
    expect(html).toContain(TEST_MAKER_DISPLAY);
    const meta = helmet.meta.toString();
    expect(meta).toContain(`property="og:image" content="${SOCIAL_IMAGE_URL}"`);
    expect(meta).toContain(`property="og:image:type" content="${SOCIAL_IMAGE_TYPE}"`);
    expect(meta).toContain(`name="twitter:image" content="${SOCIAL_IMAGE_URL}"`);
  });

  it("includes CollectionPage and BreadcrumbList structured data", () => {
    const { helmet } = render(`/makers/${TEST_MAKER_SLUG}`);
    const scripts = helmet.script.toString();
    expect(scripts).toContain('"@type":"CollectionPage"');
    expect(scripts).toContain('"@type":"BreadcrumbList"');
  });
});

/* ── Mounts ── */

describe("SSR render — mounts", () => {
  it("mounts index has title, canonical, and structured data", () => {
    const { helmet, html } = render("/mounts");
    expect(helmet.title.toString()).toContain("Lens Mounts");
    expect(helmet.link.toString()).toContain("/mounts");
    expect(helmet.script.toString()).toContain('"@type":"CollectionPage"');
    expect(html).toContain("fully electronic EOS SLR mount");
  });

  it("mount detail has title, canonical, and breadcrumbs", () => {
    const { helmet, html } = render(`/mounts/${TEST_MOUNT.id}`);
    const scripts = helmet.script.toString();
    expect(helmet.title.toString()).toContain(TEST_MOUNT.label);
    expect(helmet.link.toString()).toContain(`/mounts/${TEST_MOUNT.id}`);
    expect(scripts).toContain('"@type":"BreadcrumbList"');
    expect(html).toContain(TEST_MOUNT.label);
    expect(html).toContain(escapeHtmlText(TEST_MOUNT_DETAILS.description.split("\n\n")[0]));
  });

  it("renders mount interface diagrams only for applicable mount specs", () => {
    const renderable = render(`/mounts/${TEST_RENDERABLE_MOUNT.id}`);
    const fixedLens = render("/mounts/fixed-lens-camera");

    expect(renderable.html).toContain("Mount interface");
    expect(fixedLens.html).toContain("Fixed-lens Camera");
    expect(fixedLens.html).toContain("interactive lens");
    expect(fixedLens.html).not.toContain("mount interface");
    expect(fixedLens.html).not.toContain("Mount interface");
  });
});

/* ── Formats ── */

describe("SSR render — formats", () => {
  it("formats index has title, canonical, and structured data", () => {
    const { helmet, html } = render("/formats");
    expect(helmet.title.toString()).toContain("Lens Image Formats");
    expect(helmet.link.toString()).toContain("/formats");
    expect(helmet.script.toString()).toContain('"@type":"CollectionPage"');
    expect(html).toContain(TEST_FORMAT_DETAILS.summary);
  });

  it("format detail has title, canonical, and breadcrumbs", () => {
    const { helmet, html } = render(`/formats/${TEST_FORMAT.id}`);
    const scripts = helmet.script.toString();
    expect(helmet.title.toString()).toContain(TEST_FORMAT.label);
    expect(helmet.link.toString()).toContain(`/formats/${TEST_FORMAT.id}`);
    expect(scripts).toContain('"@type":"BreadcrumbList"');
    expect(html).toContain(TEST_FORMAT.label);
    expect(html).toContain(escapeHtmlText(TEST_FORMAT_DETAILS.description.split("\n\n")[0]));
  });
});

/* ── Updates ── */

describe("SSR render — updates archive /updates/:month", () => {
  it("month archive has its own title, canonical, breadcrumbs, and current-month marker", () => {
    const { helmet, html } = render(`/updates/${TEST_UPDATE_MONTH}`);
    const label = formatUpdateMonth(TEST_UPDATE_MONTH);
    expect(helmet.title.toString()).toContain(`${label} Updates`);
    expect(helmet.link.toString()).toContain(`/updates/${TEST_UPDATE_MONTH}/`);
    expect(helmet.script.toString()).toContain('"@type":"BreadcrumbList"');
    expect(helmet.script.toString()).toContain('"@type":"CollectionPage"');
    expect(html).toContain('aria-current="page"');
  });

  it("hub links the month archive", () => {
    expect(render("/updates").html).toContain(`href="/updates/${TEST_UPDATE_MONTH}/"`);
  });
});

/* ── Article page ── */

describe("SSR render — article page /articles/:slug", () => {
  const url = `/articles/${TEST_ARTICLE.slug}`;

  it("title contains the article title", () => {
    const { helmet } = render(url);
    const encodedTitle = escapeHtmlText(TEST_ARTICLE.title);
    expect(helmet.title.toString()).toContain(encodedTitle);
  });

  it("includes Article and BreadcrumbList structured data plus the default social image tags", () => {
    const { helmet } = render(url);
    const scripts = helmet.script.toString();
    expect(scripts).toContain('"@type":"Article"');
    expect(scripts).toContain('"@type":"BreadcrumbList"');
    expect(scripts).toContain('"datePublished"');
    expect(scripts).toContain('"dateModified"');
    const meta = helmet.meta.toString();
    expect(meta).toContain(`property="og:image" content="${SOCIAL_IMAGE_URL}"`);
    expect(meta).toContain(`property="og:image:type" content="${SOCIAL_IMAGE_TYPE}"`);
    expect(meta).toContain(`name="twitter:image" content="${SOCIAL_IMAGE_URL}"`);
  });
});

/* ── 404 page ── */

describe("SSR render — 404 page", () => {
  it("title contains 'Page Not Found'", () => {
    const { helmet } = render("/this-route-does-not-exist");
    expect(helmet.title.toString()).toContain("Page Not Found");
  });

  it("does not emit a canonical URL", () => {
    const { helmet } = render("/this-route-does-not-exist");
    expect(helmet.link.toString()).not.toContain('rel="canonical"');
  });

  it("marks the page as noindex", () => {
    const { helmet } = render("/this-route-does-not-exist");
    expect(helmet.meta.toString()).toContain('name="robots" content="noindex,follow"');
  });

  it("HTML contains 'not found' text", () => {
    const { html } = render("/this-route-does-not-exist");
    expect(html.toLowerCase()).toContain("not found");
  });
});

/*
 * Comparison deep-links (?a=KEY&b=KEY&focus=X) are NOT tested here.
 * HomePage's comparison logic uses useSearchParams + useEffect, which
 * do not execute during SSR renderToString. The SSR output for
 * /?a=X&b=Y is identical to /. Client-side URL parsing is already
 * covered by parseComparisonParams.test.ts and useURLSync.test.ts.
 */
