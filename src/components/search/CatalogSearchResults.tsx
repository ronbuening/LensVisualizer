/**
 * CatalogSearchResults — grouped results for the dedicated search route.
 *
 * Each result links to its final destination: lens-name and patent matches
 * open a lens page, teleconverter matches open the converter's page (where a
 * host lens is chosen), and inventor matches open the corresponding author page.
 */

import { Link } from "react-router";
import type { ReactNode } from "react";
import LensEntryLink from "../content/LensEntryLink.js";
import type { Theme } from "../../types/theme.js";
import { searchCatalog } from "../../utils/catalog/searchCatalog.js";
import { countSuffix } from "../../utils/style/styles.js";
import { textRun } from "../../utils/text.js";
import { msg } from "../../i18n/msg.js";

interface CatalogSearchResultsProps {
  query: string;
  theme: Theme;
}

interface ResultSectionProps {
  title: string;
  count: number;
  theme: Theme;
  children: ReactNode;
}

const RESULT_LIMIT = 40;

function ResultSection({ title, count, theme: t, children }: ResultSectionProps) {
  if (count === 0) return null;
  return (
    <section style={{ marginTop: "1.5rem" }}>
      <h2
        style={{
          fontSize: "1rem",
          color: t.title,
          borderBottom: `1px solid ${t.panelBorder}`,
          paddingBottom: "0.4rem",
          marginBottom: "0.5rem",
        }}
      >
        <span>{title}</span>
        <span style={countSuffix(t, { fontSize: "0.72rem" })}>{textRun("(", count, ")")}</span>
      </h2>
      {children}
      {count > RESULT_LIMIT && (
        <p style={{ color: t.muted, fontSize: "0.72rem" }}>{msg("search.results.limit", { limit: RESULT_LIMIT })}</p>
      )}
    </section>
  );
}

const resultLinkStyle = (t: Theme): React.CSSProperties => ({
  display: "block",
  color: t.descLinkColor,
  textDecoration: "none",
  padding: "0.55rem 0.7rem",
  marginBottom: "0.2rem",
  borderRadius: 5,
  background: t.panelBg,
  border: `1px solid ${t.panelBorder}`,
  fontSize: "0.82rem",
});

export default function CatalogSearchResults({ query, theme: t }: CatalogSearchResultsProps) {
  const trimmedQuery = query.trim();
  const results = searchCatalog(trimmedQuery);
  const total = results.lenses.length + results.teleconverters.length + results.patents.length + results.authors.length;

  if (!trimmedQuery) {
    return <p style={{ color: t.muted, fontSize: "0.82rem", lineHeight: 1.6 }}>{msg("search.results.prompt")}</p>;
  }

  if (total === 0) {
    return (
      <p aria-live="polite" style={{ color: t.muted, fontSize: "0.82rem" }}>
        {msg("search.results.none", { query: trimmedQuery })}
      </p>
    );
  }

  return (
    <div aria-live="polite">
      <p style={{ color: t.muted, fontSize: "0.75rem", margin: 0 }}>
        {msg("search.results.count", { count: total, query: trimmedQuery })}
      </p>

      <ResultSection title={msg("search.results.lenses")} count={results.lenses.length} theme={t}>
        {results.lenses.slice(0, RESULT_LIMIT).map((match) => (
          <LensEntryLink
            key={match.key}
            lensKey={match.key}
            text={match.data.name}
            specs={match.data.specs}
            theme={t}
            style={resultLinkStyle(t)}
            metaStyle={{ fontSize: "0.7rem" }}
          />
        ))}
      </ResultSection>

      <ResultSection title={msg("nav.teleconverters")} count={results.teleconverters.length} theme={t}>
        {results.teleconverters.slice(0, RESULT_LIMIT).map(({ key, data }) => (
          <Link key={key} to={`/teleconverters/${key}/`} style={resultLinkStyle(t)}>
            <span>{data.name}</span>
            <span style={{ color: t.label, fontSize: "0.7rem", marginLeft: "0.5rem" }}>
              {msg("search.results.teleconverterMeta", {
                factor: data.magnification,
                count: data.compatibleLensKeys.length,
              })}
            </span>
          </Link>
        ))}
      </ResultSection>

      <ResultSection title={msg("search.results.patents")} count={results.patents.length} theme={t}>
        {results.patents.slice(0, RESULT_LIMIT).map((match) => (
          <LensEntryLink
            key={match.key}
            lensKey={match.key}
            text={match.data.patentNumber ?? match.data.name}
            meta={match.data.name}
            theme={t}
            style={resultLinkStyle(t)}
            metaStyle={{ fontSize: "0.7rem" }}
          />
        ))}
      </ResultSection>

      <ResultSection title={msg("nav.authors")} count={results.authors.length} theme={t}>
        {results.authors.slice(0, RESULT_LIMIT).map(({ author }) => (
          <Link key={author.slug} to={`/authors/${author.slug}/`} style={resultLinkStyle(t)}>
            <span>{author.name}</span>
            <span style={{ color: t.label, fontSize: "0.7rem", marginLeft: "0.5rem" }}>
              {msg("search.results.authorMeta", { count: author.patentCount })}
            </span>
          </Link>
        ))}
      </ResultSection>
    </div>
  );
}
