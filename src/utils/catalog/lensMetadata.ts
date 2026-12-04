/**
 * Pure functions for generating SEO metadata from lens data.
 *
 * Used by page components and the prerender script to produce
 * consistent titles, descriptions, and maker slugs.
 */

import type { CanonicalLens } from "../../optics/buildLens.js";
import buildMeta from "../../generated/client-metadata.json";
import makerPrefixes from "../../generated/maker-prefixes.json";
import { canonicalPageUrl, SITE_URL } from "../seo/siteUrls.js";
import { lensLiteratureSource, lensPatentReference, literatureShortCitation } from "./lensPatentMetadata.js";

const SITE_NAME = "Surface & Stop";
const SOCIAL_IMAGE_PATH = "/branding/social-dark.png";
const SOCIAL_IMAGE_URL = `${SITE_URL}${SOCIAL_IMAGE_PATH}`;
const SOCIAL_IMAGE_ALT = "Surface & Stop social card featuring the site's lens mark with RGB ray traces.";
const SOCIAL_IMAGE_TYPE = "image/png";
const SOCIAL_IMAGE_WIDTH = 1200;
const SOCIAL_IMAGE_HEIGHT = 630;
const META_DESCRIPTION_MAX_LENGTH = 160;

const MAKER_PREFIXES = makerPrefixes as { prefix: string; display: string; slug: string }[];

export interface MakerInfo {
  display: string;
  slug: string;
}

function uniqueMakerSlugs(): string[] {
  return [...new Set(MAKER_PREFIXES.map((m) => m.slug))];
}

/** Derive maker info from a lens's maker field or name. */
export function deriveMaker(nameOrMaker: string, makerField?: string | null): MakerInfo {
  if (makerField === null) return { display: "Unattributed", slug: "unattributed" };
  /* Use explicit maker field if provided */
  if (makerField) {
    const upperMaker = makerField.toUpperCase();
    const entry = MAKER_PREFIXES.find((m) => m.display === makerField || m.prefix === upperMaker);
    if (entry) return { display: entry.display, slug: entry.slug };
    return { display: makerField, slug: makerField.toLowerCase().replace(/\s+/g, "-") };
  }
  /* Fall back to deriving from lens name */
  const upper = nameOrMaker.toUpperCase();
  for (const { prefix, display, slug } of MAKER_PREFIXES) {
    if (upper.startsWith(prefix)) return { display, slug };
  }
  const firstWord = nameOrMaker.split(/\s+/)[0];
  return { display: firstWord, slug: firstWord.toLowerCase() };
}

/** All known maker slugs, derived from MAKER_PREFIXES. */
export function allMakerSlugs(): string[] {
  return uniqueMakerSlugs();
}

/** Look up maker display name from slug. */
export function makerDisplayName(slug: string): string | null {
  const entry = MAKER_PREFIXES.find((m) => m.slug === slug);
  return entry ? entry.display : null;
}

function compactSentence(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function truncateAtWord(value: string, maxLength = META_DESCRIPTION_MAX_LENGTH): string {
  const compact = compactSentence(value);
  if (compact.length <= maxLength) return compact;

  const slice = compact.slice(0, maxLength - 3);
  const lastSpace = slice.lastIndexOf(" ");
  const cut = lastSpace > maxLength * 0.55 ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[,\s.;:]+$/u, "")}...`;
}

function lensSpecSummary(lens: CanonicalLens, maxSpecs = 3): string {
  return lens.catalog.specs?.slice(0, maxSpecs).join(", ") || "";
}

/** Title-case a lens name (e.g., "NIKON NIKKOR Z 50mm f/1.8 S" stays as-is since it's already styled). */
export function lensPageTitle(lens: CanonicalLens): string {
  return `${lens.name} — Optical Cross-Section & Ray Tracing | ${SITE_NAME}`;
}

/** Generate a meta description from lens specs and patent or literature metadata. */
export function lensPageDescription(lens: CanonicalLens): string {
  const specStr = lensSpecSummary(lens);
  const specClause = specStr ? ` (${specStr})` : "";
  const literature = lensLiteratureSource(lens);
  if (literature) {
    const base = `${lens.name}${specClause}: optical analysis of the prescription published in ${literatureShortCitation(literature)}, interactive ray tracing, and aberration tools.`;
    return truncateAtWord(base);
  }
  const patentRef = lensPatentReference(lens);
  const patentClause = patentRef ? ` from ${patentRef}` : "";
  const base = `${lens.name}${specClause}: patent-derived optical analysis${patentClause}, interactive ray tracing, and aberration tools.`;
  return truncateAtWord(base);
}

/** The work a lens page is based on, for JSON-LD: the source patent or the published literature. */
function lensBasedOn(lens: CanonicalLens): Record<string, unknown> | null {
  const literature = lensLiteratureSource(lens);
  if (literature) {
    return {
      "@type": "Book",
      name: literature.title,
      author: literature.authors.map((name) => ({ "@type": "Person", name })),
      datePublished: String(literature.year),
      ...(literature.publisher ? { publisher: { "@type": "Organization", name: literature.publisher } } : {}),
      ...(literature.url ? { url: literature.url } : {}),
    };
  }
  const patentRef = lensPatentReference(lens);
  return patentRef ? { "@type": "CreativeWork", name: patentRef } : null;
}

/** Canonical URL for a lens page. */
export function lensCanonicalURL(lensKey: string): string {
  return canonicalPageUrl(`/lens/${lensKey}`);
}

/** Canonical URL for a maker page. */
export function makerCanonicalURL(makerSlug: string): string {
  return canonicalPageUrl(`/makers/${makerSlug}`);
}

/** Canonical URL for a mount page. */
export function mountCanonicalURL(mountId: string): string {
  return canonicalPageUrl(`/mounts/${mountId}`);
}

/** Canonical URL for an image-format page. */
export function formatCanonicalURL(formatId: string): string {
  return canonicalPageUrl(`/formats/${formatId}`);
}

/** Generate JSON-LD structured data for a lens page. */
export function lensJsonLd(lens: CanonicalLens, lensKey: string): Record<string, unknown> {
  const freshness = (buildMeta.lensFreshness as Record<string, { publishedOn: string; lastModified: string }>)[lensKey];
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: lens.name,
    description: lensPageDescription(lens),
    url: lensCanonicalURL(lensKey),
    mainEntityOfPage: lensCanonicalURL(lensKey),
    author: { "@type": "Person", name: "Ron Buening" },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    ...(lensBasedOn(lens) ? { isBasedOn: lensBasedOn(lens) } : {}),
    ...(freshness
      ? {
          datePublished: freshness.publishedOn,
          dateModified: freshness.lastModified,
        }
      : {}),
    /* Not a Product: Google would flag it as an invalid product snippet. */
    about: { "@type": "Thing", name: lens.name, description: "Camera lens" },
    ...(lens.maker === null
      ? {}
      : { mentions: { "@type": "Organization", name: deriveMaker(lens.name, lens.maker).display } }),
  };
}

/* Re-export comparison metadata (moved to comparison module) for backward compatibility */
export { comparePageTitle, comparePageDescription, compareCanonicalURL } from "../../comparison/comparisonURLSync.js";
export {
  lensDisplaySubtitle,
  lensLiteratureSource,
  lensPatentAttribution,
  lensPatentReference,
  literatureShortCitation,
  patentExampleSuffix,
} from "./lensPatentMetadata.js";

export {
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE_PATH,
  SOCIAL_IMAGE_URL,
  SOCIAL_IMAGE_ALT,
  SOCIAL_IMAGE_TYPE,
  SOCIAL_IMAGE_WIDTH,
  SOCIAL_IMAGE_HEIGHT,
};
