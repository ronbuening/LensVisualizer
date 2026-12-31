/**
 * Homepage content registry — articles and article page content.
 *
 * Articles are auto-discovered from markdown files anywhere under src/content/
 * frontmatter. Dates are derived from git history at build time via
 * scripts/generate-build-metadata.mjs.
 *
 * Adding a new article:
 *   1. Create a markdown file anywhere under src/content/ with frontmatter:
 *      ---
 *      slug: my-article
 *      title: My Article Title
 *      summary: A short description for cards.
 *      tag: guide
 *      ---
 *   2. Run `npm run generate:metadata` (or it runs automatically on build/dev)
 *   3. The article will appear on the homepage and /articles page automatically
 */

import buildMetaRaw from "../../generated/client-metadata.json";
import { canonicalPagePath } from "../seo/siteUrls.js";
import { stripFrontmatter } from "./stripFrontmatter.js";

/** Shape of an entry in client-metadata.json → articles[]. Declared here because
 *  optional fields (series/seriesOrder/toc) may be absent from the JSON schema
 *  until at least one article declares them. */
interface BuildMetaArticle {
  slug: string;
  title: string;
  summary: string;
  tag?: string;
  series?: string;
  seriesOrder?: number;
  toc?: boolean;
  publishedOn: string;
  lastModified: string;
  file: string;
}

const buildMeta = buildMetaRaw as Omit<typeof buildMetaRaw, "articles"> & { articles: BuildMetaArticle[] };

/* ── Types ─────────────────────────────────────────────────────────── */

export interface HomepageArticle {
  /** URL-safe slug — used in /articles/:slug routes */
  slug: string;
  /** Display title */
  title: string;
  /** Publication day of the article or series landing page. */
  date: string;
  /** 1-2 sentence summary shown on homepage card */
  summary: string;
  /** Where the card links to: internal path (e.g. "/articles/optics-primer") */
  linkTo: string;
  /** Last change to the article, or to any member on a series card. */
  lastModified: string;
  /** Optional category tag displayed on the card */
  tag?: "article" | "announcement" | "guide";
  /** Optional series id; articles sharing a series are grouped in listings */
  series?: string;
  /** Sort order within the series (0 = landing/index page) */
  seriesOrder?: number;
}

export interface ArticleContentEntry {
  title: string;
  description: string;
  markdown: string;
  publishedOn: string;
  lastModified: string;
  /** Render a floating table-of-contents when true (frontmatter `toc: true`) */
  toc?: boolean;
  /** Optional series id (for cross-linking / next-prev navigation) */
  series?: string;
  /** Sort order within the series */
  seriesOrder?: number;
}

export interface SeriesSummary {
  /** Stable series id from frontmatter (kebab-case) */
  id: string;
  /** Landing/index entry — the article with seriesOrder === 0 (falls back to the first-ordered member). */
  landing: HomepageArticle;
  /** All members ordered by seriesOrder ascending, including the landing entry. */
  members: HomepageArticle[];
}

interface ArticleListing extends HomepageArticle {
  /** Series links in reading order, including the landing page. */
  members?: HomepageArticle[];
}

/* ── Constants ─────────────────────────────────────────────────────── */

/** Maximum articles shown on the homepage before "View all" link appears */
export const HOMEPAGE_ARTICLE_LIMIT = 5;

/* ── Auto-discovered markdown content ──────────────────────────────── */

/* Folder maps from `npm run generate:readmes` can sit beside the articles; an eager glob would ship them. */
const _mdModules = import.meta.glob<string>(["../../content/**/*.md", "!**/readme.md"], {
  eager: true,
  query: "?raw",
  import: "default",
});

/** Map filename → raw markdown content (with frontmatter stripped). */
const MD_BY_FILE: Record<string, string> = {};
for (const [path, raw] of Object.entries(_mdModules)) {
  const file = path.replace("../../content/", "");
  MD_BY_FILE[file] = stripFrontmatter(raw);
}

/* ── Articles (auto-generated from build metadata) ─────────────────── */

/** Client metadata orders individual articles by their latest publication or edit, including same-day changes. */
export const ARTICLES: HomepageArticle[] = buildMeta.articles
  .filter((a) => MD_BY_FILE[a.file])
  .map((a) => ({
    slug: a.slug,
    title: a.title,
    date: a.publishedOn,
    summary: a.summary,
    linkTo: canonicalPagePath(`/articles/${a.slug}`),
    lastModified: a.lastModified,
    tag: a.tag as HomepageArticle["tag"],
    series: a.series,
    seriesOrder: a.seriesOrder,
  }));

/* ── Series grouping ───────────────────────────────────────────────── */

/**
 * Articles grouped by series id. Each series records its landing entry
 * (seriesOrder === 0, falling back to the lowest-ordered member) and all
 * members sorted by seriesOrder ascending.
 */
export const ARTICLE_SERIES: Record<string, SeriesSummary> = (() => {
  const bySeries: Record<string, HomepageArticle[]> = {};
  for (const article of ARTICLES) {
    if (!article.series) continue;
    (bySeries[article.series] ??= []).push(article);
  }
  const out: Record<string, SeriesSummary> = {};
  for (const [id, members] of Object.entries(bySeries)) {
    members.sort((a, b) => (a.seriesOrder ?? Infinity) - (b.seriesOrder ?? Infinity));
    const landing = members.find((m) => m.seriesOrder === 0) ?? members[0];
    out[id] = { id, landing, members };
  }
  return out;
})();

/**
 * Both listings use the first (most recently changed) member's position and date.
 * Copy the landing page so its own dateline and the series reading order stay intact.
 */
export const ARTICLE_CARDS: ArticleListing[] = (() => {
  const seen = new Set<string>();
  const out: ArticleListing[] = [];
  for (const article of ARTICLES) {
    const series = article.series && ARTICLE_SERIES[article.series];
    if (!series) {
      out.push(article);
      continue;
    }
    if (seen.has(series.id)) continue;
    seen.add(series.id);
    const lastModified = article.lastModified > article.date ? article.lastModified : article.date;
    out.push({ ...series.landing, lastModified, members: series.members });
  }
  return out;
})();

/* ── Article Content Registry ──────────────────────────────────────── */

/**
 * Maps article slugs to their full page content.
 * Used by ArticlePage to render standalone article pages.
 */
export const ARTICLE_CONTENT: Record<string, ArticleContentEntry> = {};
for (const a of buildMeta.articles) {
  const md = MD_BY_FILE[a.file];
  if (!md) continue;
  ARTICLE_CONTENT[a.slug] = {
    title: a.title,
    description: a.summary,
    markdown: md,
    publishedOn: a.publishedOn,
    lastModified: a.lastModified,
    toc: a.toc ?? undefined,
    series: a.series ?? undefined,
    seriesOrder: a.seriesOrder ?? undefined,
  };
}
