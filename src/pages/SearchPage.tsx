/**
 * Search page — /search
 *
 * Provides the full lightweight catalog search across lens names, patent
 * numbers, and authors. Result links always lead to the final lens or author
 * destination rather than adding an intermediate detail route.
 */

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import SEOHead from "../components/SEOHead.js";
import StaticPageShell from "../components/layout/StaticPageShell.js";
import CatalogSearchBox from "../components/search/CatalogSearchBox.js";
import CatalogSearchResults from "../components/search/CatalogSearchResults.js";
import { SITE_NAME, SITE_URL } from "../utils/catalog/lensMetadata.js";
import { collectionPageJsonLd } from "../utils/seo/structuredData.js";
import { H1_STYLE } from "../utils/style/pageStyles.js";
import { msg } from "../i18n/msg.js";

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  const seoDescription = msg("search.description");

  useEffect(() => setQuery(urlQuery), [urlQuery]);

  return (
    <StaticPageShell
      breadcrumbs={[{ label: msg("nav.home"), to: "/" }, { label: msg("nav.search") }]}
      seo={
        <SEOHead
          title={`${msg("search.title")} | ${SITE_NAME}`}
          description={seoDescription}
          canonicalURL={`${SITE_URL}/search`}
          jsonLd={collectionPageJsonLd({
            name: msg("search.structuredName"),
            description: seoDescription,
            url: `${SITE_URL}/search`,
            route: "/search",
          })}
        />
      }
    >
      {({ theme: t }) => (
        <>
          <h1 style={H1_STYLE}>{msg("search.heading")}</h1>
          <p style={{ color: t.muted, fontSize: "0.8rem", lineHeight: 1.5, marginBottom: "1rem" }}>
            {msg("search.intro")}
          </p>
          {/* Arriving without a query, the reader came to type one; with one, to read its results. */}
          <CatalogSearchBox theme={t} query={query} onQueryChange={setQuery} autoFocus={urlQuery === ""} />
          <CatalogSearchResults query={query} theme={t} />
        </>
      )}
    </StaticPageShell>
  );
}
