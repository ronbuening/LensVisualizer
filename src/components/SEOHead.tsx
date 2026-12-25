/**
 * Reusable SEO head component using react-helmet-async.
 *
 * Sets <title>, meta description, canonical URL, language alternates, Open Graph, and Twitter Card tags.
 */

import { Helmet } from "react-helmet-async";
import { DEFAULT_LOCALE, indexedLocalesOfRoute, localePrefix, routeOfPath } from "../i18n/locales.js";
import { LOCALE } from "../i18n/pageLocale.js";
import { SITE_URL, normalizeSitePageUrl } from "../utils/seo/siteUrls.js";
import {
  SITE_NAME,
  SOCIAL_IMAGE_ALT,
  SOCIAL_IMAGE_HEIGHT,
  SOCIAL_IMAGE_TYPE,
  SOCIAL_IMAGE_URL,
  SOCIAL_IMAGE_WIDTH,
} from "../utils/catalog/lensMetadata.js";
import { serializeJsonLd } from "../utils/seo/serializeJsonLd.js";

export interface JsonLdSchema {
  [key: string]: unknown;
}

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalURL?: string;
  robots?: string;
  ogType?: string;
  twitterCard?: "summary" | "summary_large_image";
  socialImageURL?: string;
  socialImageAlt?: string;
  socialImageType?: string;
  socialImageWidth?: number;
  socialImageHeight?: number;
  jsonLd?: JsonLdSchema | JsonLdSchema[];
}

/** The language versions of a page that search engines may index, or none when it exists only in English. */
function languageAlternates(route: string | undefined): { hrefLang: string; href: string }[] {
  if (!route) return [];
  const locales = indexedLocalesOfRoute(route);
  if (locales.length === 1) return [];
  return [
    { hrefLang: "x-default", href: `${SITE_URL}${route}` },
    ...locales.map((id) => ({ hrefLang: id, href: `${SITE_URL}${localePrefix(id)}${route}` })),
  ];
}

function normalizeJsonLd(jsonLd?: JsonLdSchema | JsonLdSchema[]): JsonLdSchema[] {
  if (!jsonLd) return [];
  return Array.isArray(jsonLd) ? jsonLd : [jsonLd];
}

export default function SEOHead({
  title,
  description,
  canonicalURL,
  robots: pageRobots,
  ogType = "website",
  twitterCard = "summary_large_image",
  socialImageURL = SOCIAL_IMAGE_URL,
  socialImageAlt = SOCIAL_IMAGE_ALT,
  socialImageType = SOCIAL_IMAGE_TYPE,
  socialImageWidth = SOCIAL_IMAGE_WIDTH,
  socialImageHeight = SOCIAL_IMAGE_HEIGHT,
  jsonLd,
}: SEOHeadProps) {
  const normalizedCanonicalURL = canonicalURL ? normalizeSitePageUrl(canonicalURL) : undefined;
  const route = normalizedCanonicalURL && routeOfPath(new URL(normalizedCanonicalURL).pathname);
  const isIndexedLanguage = LOCALE === DEFAULT_LOCALE || (route && indexedLocalesOfRoute(route).includes(LOCALE));
  const robots = pageRobots ?? (isIndexedLanguage ? undefined : "noindex,follow");
  const jsonLdEntries = normalizeJsonLd(jsonLd);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {robots && <meta name="robots" content={robots} />}
      {normalizedCanonicalURL && <link rel="canonical" href={normalizedCanonicalURL} />}
      {!robots &&
        languageAlternates(route).map(({ hrefLang, href }) => (
          <link key={hrefLang} rel="alternate" hrefLang={hrefLang} href={href} />
        ))}

      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {normalizedCanonicalURL && <meta property="og:url" content={normalizedCanonicalURL} />}
      <meta property="og:site_name" content={SITE_NAME} />
      {socialImageURL && <meta property="og:image" content={socialImageURL} />}
      {socialImageAlt && <meta property="og:image:alt" content={socialImageAlt} />}
      {socialImageType && <meta property="og:image:type" content={socialImageType} />}
      {socialImageWidth && <meta property="og:image:width" content={String(socialImageWidth)} />}
      {socialImageHeight && <meta property="og:image:height" content={String(socialImageHeight)} />}

      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {socialImageURL && <meta name="twitter:image" content={socialImageURL} />}
      {socialImageAlt && <meta name="twitter:image:alt" content={socialImageAlt} />}

      {jsonLdEntries.map((entry, index) => (
        <script key={index} type="application/ld+json">
          {serializeJsonLd(entry)}
        </script>
      ))}
    </Helmet>
  );
}
