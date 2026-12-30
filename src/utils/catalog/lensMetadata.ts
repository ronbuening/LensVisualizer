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
import { msg } from "../../i18n/msg.js";
import { displayList } from "../../i18n/lists.js";
import { specTerm } from "../../i18n/lensTerms.js";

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

/* The construction spec line in its plain form, e.g. "7 ELEMENTS / 6 GROUPS". A line that qualifies the count
 * ("10 POWERED ELEMENTS / 8 GROUPS (PATENT CORE)") is left out, not shortened into a claim the file does not make. */
const CONSTRUCTION_SPEC = /^\d+ elements? \/ \d+ groups?$/i;

/** Elements and groups in sentence case, in the page's language, or null when the specs do not state them plainly. */
function lensConstruction(lens: CanonicalLens): string | null {
  const spec = lens.catalog.specs?.find((line) => CONSTRUCTION_SPEC.test(line.trim()));
  return spec ? specTerm(spec.trim().toLowerCase()).text : null;
}

/* Earlier company names that lens names still begin with; the maker list files such a lens under the present name. */
const FORMER_MAKER_NAMES: Readonly<Record<string, readonly string[]>> = { leica: ["Leitz"] };

function capitalizeWords(text: string): string {
  return text.replace(/\p{L}+/gu, (word) => (word.length <= 1 ? word : word[0] + word.slice(1).toLowerCase()));
}

/** Whether `name` begins with `lead`, in any letter case, and the next character ends the word. */
function leadsWith(name: string, lead: string): boolean {
  return (
    name.toUpperCase().startsWith(lead.toUpperCase()) &&
    (name.length === lead.length || /[\s-]/.test(name[lead.length]))
  );
}

/**
 * The lens name as a page title prints it: the maker's name in its own case, the rest as the lens file writes it.
 *
 * Lens files print makers in capitals ("NIKON NIKKOR Z 50mm f/1.8 S"), which reads as shouting in a search result.
 * Only the leading maker name changes, to the spelling the catalog already uses for that maker, or to plain
 * capitalization where the name opens with another spelling of the company ("CARL ZEISS", "EMIL BUSCH", "LEITZ").
 * Series names keep the file's capitals: whether NIKKOR, SUMMILUX-M or M.ZUIKO should be recased differs per maker,
 * and several makers print them in capitals themselves. A name that opens with anything else is left as it is.
 */
export function lensTitleName(lens: Pick<CanonicalLens, "name" | "maker">): string {
  const { name } = lens;
  if (lens.maker === null) return name;
  const maker = deriveMaker(name, lens.maker);
  const recase = (lead: string, shown: string) => {
    const authored = name.slice(0, lead.length);
    /* A lead the file already wrote in mixed case is the author's styling. */
    return authored === authored.toUpperCase() ? shown + name.slice(lead.length) : name;
  };
  if (leadsWith(name, maker.display)) return recase(maker.display, maker.display);

  /* Another spelling of the same company shares a word with its catalog name; a series prefix (NIKKOR) does not. */
  const makerWords = maker.display.toUpperCase().split(/[\s-]+/);
  const spelling = MAKER_PREFIXES.find(
    ({ prefix, slug }) =>
      slug === maker.slug &&
      leadsWith(name, prefix) &&
      prefix.split(/[\s.-]+/).some((word) => makerWords.includes(word)),
  );
  if (spelling) return recase(spelling.prefix, capitalizeWords(name.slice(0, spelling.prefix.length)));
  const former = FORMER_MAKER_NAMES[maker.slug]?.find((formerName) => leadsWith(name, formerName));
  if (former) return recase(former, former);
  const firstWord = name.split(/[\s-]/)[0];
  if (makerWords.includes(firstWord.toUpperCase())) return recase(firstWord, capitalizeWords(firstWord));
  return name;
}

export function lensPageTitle(lens: CanonicalLens): string {
  return `${msg("pages.lens.title", { lens: lensTitleName(lens) })} | ${SITE_NAME}`;
}

/**
 * The meta description of a lens page. It leads with what searchers ask for: the word "diagram", the elements and
 * groups, and the patent number. Raw design values from the spec lines stay out of it; the name carries the marketed
 * focal length and aperture.
 */
export function lensPageDescription(lens: CanonicalLens): string {
  const literature = lensLiteratureSource(lens);
  const patent = literature ? null : lensPatentReference(lens);
  const source = literature
    ? msg("pages.lens.factLiterature", { source: literatureShortCitation(literature) })
    : /* A reference read from a subtitle may already say "Patent". */
      patent && (/patent/i.test(patent) ? patent : msg("pages.lens.factPatent", { source: patent }));
  const facts = [lensConstruction(lens), source].filter((fact): fact is string => Boolean(fact));
  return truncateAtWord(
    facts.length > 0
      ? msg("pages.lens.descriptionFacts", { lens: lens.name, facts: displayList(facts) })
      : msg("pages.lens.description", { lens: lens.name }),
  );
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
