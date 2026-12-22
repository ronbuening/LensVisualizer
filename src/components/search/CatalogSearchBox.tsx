/**
 * CatalogSearchBox — shared search entry point for the homepage and /search.
 *
 * Exact, unambiguous submissions open their destination immediately. Broader
 * queries move to the search route, while optional homepage suggestions expose
 * direct lens, teleconverter, patent, and author links as the visitor types.
 */

import { useMemo, useRef, useState } from "react";
import type { SyntheticEvent } from "react";
import { Link, useNavigate } from "react-router";
import type { Theme } from "../../types/theme.js";
import { searchInput, VISUALLY_HIDDEN } from "../../utils/style/styles.js";
import { exactSearchTarget, searchCatalog } from "../../utils/catalog/searchCatalog.js";
import type { CatalogSearchMatch } from "../../utils/catalog/searchCatalog.js";
import { canonicalPagePath } from "../../utils/seo/siteUrls.js";
import useDismissableDropdown from "../hooks/useDismissableDropdown.js";
import { msg } from "../../i18n/msg.js";

interface CatalogSearchBoxProps {
  theme: Theme;
  query?: string;
  onQueryChange?: (query: string) => void;
  heading?: string;
  description?: string;
  showSuggestions?: boolean;
  suggestionLimit?: number;
}

function suggestionDetails(match: CatalogSearchMatch): { label: string; meta: string; to: string } {
  if (match.type === "author") {
    return {
      label: match.author.name,
      meta: msg("search.suggestions.author", { count: match.author.patentCount }),
      to: canonicalPagePath(`/authors/${match.author.slug}`),
    };
  }
  if (match.type === "teleconverter") {
    return {
      label: match.data.name,
      meta: msg("search.suggestions.teleconverter", { factor: match.data.magnification }),
      to: canonicalPagePath(`/teleconverters/${match.key}`),
    };
  }
  if (match.type === "patent") {
    return {
      label: match.data.patentNumber ?? msg("search.suggestions.unnamedPatent"),
      meta: msg("search.suggestions.patent", { lens: match.data.name }),
      to: canonicalPagePath(`/lens/${match.key}`),
    };
  }
  return {
    label: match.data.name,
    meta: msg("search.suggestions.lens"),
    to: canonicalPagePath(`/lens/${match.key}`),
  };
}

export default function CatalogSearchBox({
  theme: t,
  query,
  onQueryChange,
  heading,
  description,
  showSuggestions = false,
  suggestionLimit = 8,
}: CatalogSearchBoxProps) {
  const navigate = useNavigate();
  const [internalQuery, setInternalQuery] = useState("");
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const currentQuery = query ?? internalQuery;
  const normalizedQuery = currentQuery.trim();
  const suggestions = useMemo(() => {
    if (!showSuggestions) return [];
    const results = searchCatalog(currentQuery);
    return [
      ...results.lenses.slice(0, 3),
      ...results.teleconverters.slice(0, 2),
      ...results.patents.slice(0, 3),
      ...results.authors.slice(0, 3),
    ].slice(0, suggestionLimit);
  }, [currentQuery, showSuggestions, suggestionLimit]);
  const suggestionsVisible = showSuggestions && suggestionsOpen && normalizedQuery.length > 0;
  const suggestionsRef = useDismissableDropdown<HTMLDivElement>(suggestionsVisible, inputRef, () =>
    setSuggestionsOpen(false),
  );

  const setQuery = (value: string) => {
    if (onQueryChange) onQueryChange(value);
    else setInternalQuery(value);
  };

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!normalizedQuery) {
      void navigate(canonicalPagePath("/search"));
      return;
    }
    const exactTarget = exactSearchTarget(normalizedQuery);
    void navigate(exactTarget ?? canonicalPagePath(`/search?q=${encodeURIComponent(normalizedQuery)}`));
  };

  return (
    <section
      aria-label={msg("search.box.label")}
      style={{
        background: t.panelBg,
        border: `1px solid ${t.panelBorder}`,
        borderRadius: 10,
        padding: "1rem",
        marginBottom: "1.5rem",
        boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
      }}
    >
      {heading && (
        <h2 style={{ color: t.title, fontSize: "1rem", margin: "0 0 0.35rem", fontWeight: 600 }}>{heading}</h2>
      )}
      {description && (
        <p style={{ color: t.muted, fontSize: "0.75rem", lineHeight: 1.5, margin: "0 0 0.8rem" }}>{description}</p>
      )}
      <form onSubmit={handleSubmit} role="search" style={{ display: "flex", gap: "0.5rem" }}>
        <label htmlFor="catalog-search-input" style={VISUALLY_HIDDEN}>
          {msg("search.box.inputLabel")}
        </label>
        <input
          ref={inputRef}
          id="catalog-search-input"
          type="search"
          value={currentQuery}
          onChange={(event) => {
            setQuery(event.target.value);
            setSuggestionsOpen(event.target.value.trim().length > 0);
          }}
          onFocus={() => setSuggestionsOpen(normalizedQuery.length > 0)}
          placeholder={msg("search.box.placeholder")}
          autoComplete="off"
          /* aria-expanded belongs on a combobox role this input does not claim;
             aria-controls only renders while its target exists. */
          aria-controls={suggestionsVisible ? "catalog-search-suggestions" : undefined}
          style={{
            ...searchInput(t),
            flex: 1,
            minWidth: 0,
            outlineColor: t.sliderAccent,
          }}
        />
        <button
          type="submit"
          style={{
            background: t.toggleActiveBg,
            color: t.toggleActiveText,
            border: `1px solid ${t.toggleActiveBorder}`,
            borderRadius: 6,
            padding: "0.65rem 1rem",
            font: "inherit",
            fontSize: "0.78rem",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          {msg("search.box.submit")}
        </button>
      </form>

      {suggestionsVisible && (
        <div
          ref={suggestionsRef}
          id="catalog-search-suggestions"
          style={{ borderTop: `1px solid ${t.panelDivider}`, marginTop: "0.75rem", paddingTop: "0.5rem" }}
        >
          {suggestions.length > 0 ? (
            <ul aria-label={msg("search.suggestions.label")} style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {suggestions.map((match) => {
                const item = suggestionDetails(match);
                const id = match.type === "author" ? `author-${match.author.slug}` : `${match.type}-${match.key}`;
                return (
                  <li key={id}>
                    <Link
                      to={item.to}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "1rem",
                        padding: "0.45rem 0.35rem",
                        color: t.descLinkColor,
                        textDecoration: "none",
                        fontSize: "0.78rem",
                      }}
                    >
                      <span>{item.label}</span>
                      <span style={{ color: t.label, fontSize: "0.68rem", textAlign: "right" }}>{item.meta}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p style={{ color: t.muted, fontSize: "0.75rem", margin: "0.25rem" }}>{msg("search.suggestions.none")}</p>
          )}
          <Link
            to={canonicalPagePath(`/search?q=${encodeURIComponent(normalizedQuery)}`)}
            style={{ display: "inline-block", color: t.descLinkColor, fontSize: "0.72rem", margin: "0.5rem 0.35rem 0" }}
          >
            {msg("search.suggestions.all")}
          </Link>
        </div>
      )}
    </section>
  );
}
