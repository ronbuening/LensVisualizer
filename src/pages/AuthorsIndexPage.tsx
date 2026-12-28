/**
 * Authors index page — /authors
 *
 * Lists every named inventor represented by visible patent-derived lens data,
 * linking to the generated patent aggregation page for each author.
 */

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import SEOHead from "../components/SEOHead.js";
import LensSelector from "../components/controls/LensSelector.js";
import StaticPageShell from "../components/layout/StaticPageShell.js";
import { getAuthorBiography } from "../utils/catalog/authorBiographies.js";
import { AUTHORS } from "../utils/catalog/authorCatalog.js";
import {
  ALL_AUTHOR_ASSIGNEES,
  AUTHOR_ASSIGNEE_STRATA,
  AUTHOR_DIRECTORY_ENTRIES,
  UNASSIGNED_AUTHOR_COUNT,
  UNASSIGNED_AUTHORS,
  filterAuthorsByAssignee,
} from "../utils/catalog/authorAssignees.js";
import { SITE_NAME, SITE_URL } from "../utils/catalog/lensMetadata.js";
import { collectionPageJsonLd, itemListJsonLd } from "../utils/seo/structuredData.js";
import { H1_STYLE } from "../utils/style/pageStyles.js";
import { panelCard, toggleBtn, toggleGroup } from "../utils/style/styles.js";
import {
  DEFAULT_AUTHOR_SORT,
  loadAuthorSortPreference,
  saveAuthorSortPreference,
  type AuthorSort,
} from "../utils/state/authorSortPreference.js";
import { catalogCollator } from "../utils/catalog/collation.js";
import { msg } from "../i18n/msg.js";
import { splitMsg } from "../i18n/splitMsg.js";

const AUTHOR_ASSIGNEE_FILTER_OPTIONS = [
  { key: ALL_AUTHOR_ASSIGNEES, label: msg("pages.authors.filterAll", { count: AUTHORS.length }) },
  ...AUTHOR_ASSIGNEE_STRATA.map((assignee) => ({
    key: assignee.slug,
    label: msg("pages.authors.filterAssignee", {
      assignee: assignee.name,
      count: assignee.authorCount,
      patents: msg("common.patentCount", { count: assignee.patentCount }),
    }),
  })),
  ...(UNASSIGNED_AUTHOR_COUNT > 0
    ? [{ key: UNASSIGNED_AUTHORS, label: msg("pages.authors.filterUnassigned", { count: UNASSIGNED_AUTHOR_COUNT }) }]
    : []),
];

export default function AuthorsIndexPage() {
  const [sortBy, setSortBy] = useState<AuthorSort>(DEFAULT_AUTHOR_SORT);
  const [assigneeFilter, setAssigneeFilter] = useState(ALL_AUTHOR_ASSIGNEES);
  const seoDescription = msg("pages.authors.description", { count: AUTHORS.length });
  const heading = msg("pages.authors.heading");
  const [introBeforeMap, introAfterMap] = splitMsg("pages.authors.intro", "map", { count: AUTHORS.length });
  const filteredAuthors = useMemo(
    () => filterAuthorsByAssignee(AUTHOR_DIRECTORY_ENTRIES, assigneeFilter),
    [assigneeFilter],
  );
  const sortedAuthors = useMemo(
    () =>
      [...filteredAuthors].sort((left, right) =>
        sortBy === "patents"
          ? right.author.patentCount - left.author.patentCount ||
            catalogCollator.compare(left.author.name, right.author.name)
          : catalogCollator.compare(left.author.name, right.author.name),
      ),
    [filteredAuthors, sortBy],
  );
  const selectedAssignee = AUTHOR_ASSIGNEE_STRATA.find((assignee) => assignee.slug === assigneeFilter);

  useEffect(() => {
    setSortBy(loadAuthorSortPreference());
  }, []);

  const selectSort = (sort: AuthorSort) => {
    setSortBy(sort);
    saveAuthorSortPreference(sort);
  };

  return (
    <StaticPageShell
      breadcrumbs={[{ label: msg("nav.home"), to: "/" }, { label: msg("nav.authors") }]}
      seo={
        <SEOHead
          title={`${heading} — ${SITE_NAME}`}
          description={seoDescription}
          canonicalURL={`${SITE_URL}/authors`}
          jsonLd={[
            collectionPageJsonLd({
              name: heading,
              description: seoDescription,
              url: `${SITE_URL}/authors`,
              route: "/authors",
            }),
            itemListJsonLd({
              name: heading,
              url: `${SITE_URL}/authors`,
              items: AUTHORS.map((author) => ({
                name: author.name,
                url: `${SITE_URL}/authors/${author.slug}`,
              })),
            }),
          ]}
        />
      }
    >
      {({ theme: t }) => (
        <>
          <h1 style={H1_STYLE}>{heading}</h1>
          <p style={{ color: t.muted, fontSize: "0.8rem", lineHeight: 1.5, marginBottom: "1.5rem" }}>
            <span>{introBeforeMap}</span>
            <Link to="/relationships/" style={{ color: t.descLinkColor, textDecoration: "none" }}>
              {msg("pages.authors.mapLink")}
            </Link>
            <span>{introAfterMap}</span>
          </p>

          <div
            role="group"
            aria-label={msg("pages.authors.controls")}
            style={{ display: "flex", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem", marginBottom: "0.65rem" }}
          >
            <div>
              <div style={{ color: t.label, fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                {msg("pages.authors.sortBy")}
              </div>
              <div
                role="group"
                aria-label={msg("pages.authors.sortLabel")}
                style={{ ...toggleGroup(t), marginTop: "0.4rem" }}
              >
                {(
                  [
                    { value: "alphabetical", label: msg("pages.authors.sortName") },
                    { value: "patents", label: msg("pages.authors.sortPatents") },
                  ] as const
                ).map((option, index) => {
                  const selected = sortBy === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => selectSort(option.value)}
                      style={toggleBtn(t, selected, { hasRightBorder: index === 0, padding: "0.45rem 0.7rem" })}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <label
              htmlFor="author-assignee-filter"
              style={{
                color: t.label,
                flex: "0 1 360px",
                fontSize: "0.72rem",
                letterSpacing: "0.08em",
                minWidth: 0,
                textTransform: "uppercase",
              }}
            >
              {msg("pages.authors.assigneeFilter")}
              <LensSelector
                id="author-assignee-filter"
                ariaLabel={msg("pages.authors.assigneeFilter")}
                theme={t}
                isWide
                value={assigneeFilter}
                options={AUTHOR_ASSIGNEE_FILTER_OPTIONS}
                onChange={setAssigneeFilter}
                style={{
                  boxSizing: "border-box",
                  display: "block",
                  marginTop: "0.4rem",
                  minHeight: 32,
                  width: "100%",
                }}
              />
            </label>
          </div>

          <p role="status" aria-live="polite" style={{ color: t.muted, fontSize: "0.72rem", margin: "0 0 1.25rem" }}>
            {assigneeFilter === ALL_AUTHOR_ASSIGNEES
              ? msg("pages.authors.statusAll", {
                  shown: sortedAuthors.length,
                  assignees: AUTHOR_ASSIGNEE_STRATA.length,
                })
              : assigneeFilter === UNASSIGNED_AUTHORS
                ? msg("pages.authors.statusUnassigned", { shown: sortedAuthors.length, total: AUTHORS.length })
                : msg("pages.authors.statusAssignee", {
                    shown: sortedAuthors.length,
                    total: AUTHORS.length,
                    assignee: selectedAssignee?.name ?? msg("pages.authors.selectedAssignee"),
                  })}
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "0.75rem" }}>
            {sortedAuthors.map(({ author, assignees }) => (
              <div
                key={author.slug}
                style={{
                  ...panelCard(t),
                  padding: "0.8rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "0.45rem" }}>
                  <Link
                    to={`/authors/${author.slug}/`}
                    style={{ color: t.descLinkColor, textDecoration: "none", fontSize: "0.9rem", fontWeight: 600 }}
                  >
                    {author.name}
                  </Link>
                  {getAuthorBiography(author.name) && (
                    <span
                      style={{
                        background: t.toggleActiveBg,
                        border: `1px solid ${t.toggleActiveBorder}`,
                        borderRadius: 3,
                        color: t.toggleActiveText,
                        fontSize: "0.58rem",
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                        padding: "1px 6px",
                        textTransform: "uppercase",
                      }}
                    >
                      {msg("pages.authors.biography")}
                    </span>
                  )}
                </div>
                <div style={{ color: t.label, fontSize: "0.7rem", marginTop: "0.3rem" }}>
                  {msg("pages.authors.cardMeta", {
                    patents: msg("common.patentCount", { count: author.patentCount }),
                    count: author.lensKeys.length,
                  })}
                </div>
                <div style={{ color: t.muted, fontSize: "0.68rem", lineHeight: 1.5, marginTop: "0.35rem" }}>
                  {assignees.length === 0 ? (
                    msg("pages.authors.noAssignee")
                  ) : (
                    <>
                      <span>{msg("pages.authors.assignees", { count: assignees.length })}</span>
                      {assignees.map((assignee, index) => (
                        <span key={assignee.slug}>
                          <span>{index > 0 && " · "}</span>
                          <Link
                            to={`/relationships/#focus=assignee:${assignee.slug}`}
                            style={{ color: t.descLinkColor, textDecoration: "none" }}
                          >
                            {assignee.name}
                          </Link>
                        </span>
                      ))}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </StaticPageShell>
  );
}
