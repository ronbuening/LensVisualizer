/**
 * Author page — /authors/:author
 *
 * Lists the unique source patents credited to one inventor. A two-button view
 * switch groups those patents by assignee or fellow inventor, with the shared
 * sticky sidebar providing in-page jumps to each group.
 */

import { useMemo } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router";
import SEOHead from "../components/SEOHead.js";
import InventorLinks from "../components/content/InventorLinks.js";
import LinkListSidebar from "../components/content/LinkListSidebar.js";
import PatentLensList from "../components/content/PatentLensList.js";
import PatentNumberLink from "../components/content/PatentNumberLink.js";
import SidebarLayout from "../components/content/SidebarLayout.js";
import StaticPageShell from "../components/layout/StaticPageShell.js";
import { getAuthorBiography } from "../utils/catalog/authorBiographies.js";
import type { AuthorBiography } from "../utils/catalog/authorBiographies.js";
import {
  authorPathForName,
  getAuthorBySlug,
  groupAuthorPatents,
  patentsForAuthor,
} from "../utils/catalog/authorCatalog.js";
import type { AuthorGroupMode, AuthorPatent } from "../utils/catalog/authorCatalog.js";
import { SITE_NAME, SITE_URL } from "../utils/catalog/lensMetadata.js";
import { breadcrumbJsonLd, collectionPageJsonLd, itemListJsonLd } from "../utils/seo/structuredData.js";
import { H1_STYLE, STICKY_NAV_SCROLL_MARGIN } from "../utils/style/pageStyles.js";
import { countSuffix, panelCard, toggleBtn, toggleGroup } from "../utils/style/styles.js";
import { patentPartyGroupAnchorId } from "./lensIndex/groupAnchors.js";
import type { Theme } from "../types/theme.js";
import { textRun } from "../utils/text.js";
import { msg } from "../i18n/msg.js";
import { ENGLISH_CONTENT_LANG } from "../i18n/pageLocale.js";

interface PatentCardProps {
  patent: AuthorPatent;
  currentAuthor: string;
  theme: Theme;
}

interface AuthorBiographySectionProps {
  biography: AuthorBiography;
  theme: Theme;
}

function AuthorBiographySection({ biography, theme: t }: AuthorBiographySectionProps) {
  return (
    <section
      aria-labelledby="author-biography-heading"
      style={{
        ...panelCard(t),
        padding: "0.9rem 1rem",
        margin: "1rem 0",
      }}
    >
      <h2 id="author-biography-heading" style={{ color: t.title, fontSize: "1rem", margin: "0 0 0.55rem" }}>
        {msg("pages.authors.biography")}
      </h2>
      <p
        lang={ENGLISH_CONTENT_LANG}
        style={{ color: t.body, fontSize: "0.8rem", lineHeight: 1.7, margin: "0 0 0.65rem" }}
      >
        {biography.summary}
      </p>
      <p style={{ color: t.label, fontSize: "0.68rem", lineHeight: 1.6, margin: 0 }}>
        <span>{msg("pages.author.sources")}</span>
        {biography.sources.map((source, index) => (
          <span key={source.url}>
            <span>{index > 0 && " · "}</span>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: t.descLinkColor, textDecoration: "none" }}
            >
              {source.label}
            </a>
          </span>
        ))}
      </p>
    </section>
  );
}

function PatentCard({ patent, currentAuthor, theme: t }: PatentCardProps) {
  return (
    <article
      style={{
        ...panelCard(t),
        padding: "0.85rem",
        marginBottom: "0.75rem",
      }}
    >
      <h3 style={{ color: t.title, fontSize: "0.95rem", margin: "0 0 0.35rem" }}>
        <PatentNumberLink patentNumber={patent.patentNumber} color={t.descLinkColor} />
        {patent.patentYear !== undefined && (
          <span style={{ color: t.label, fontSize: "0.7rem", marginLeft: "0.5rem", fontWeight: 400 }}>
            {patent.patentYear}
          </span>
        )}
      </h3>
      {patent.assignees.length > 0 && (
        <p style={{ color: t.muted, fontSize: "0.72rem", margin: "0.2rem 0" }}>
          {msg("pages.patent.assignees", { names: patent.assignees.join(", ") })}
        </p>
      )}
      <p style={{ color: t.muted, fontSize: "0.72rem", margin: "0.2rem 0 0.55rem" }}>
        {msg("pages.patent.inventors")}
        <InventorLinks names={patent.authors} currentAuthor={currentAuthor} theme={t} />
      </p>
      <PatentLensList
        lenses={patent.lenses}
        theme={t}
        style={{ borderTop: `1px solid ${t.panelDivider}`, paddingTop: "0.35rem" }}
      />
    </article>
  );
}

export default function AuthorPage() {
  const { author: authorSlug } = useParams<{ author: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const author = authorSlug ? getAuthorBySlug(authorSlug) : undefined;
  const groupMode: AuthorGroupMode = searchParams.get("group") === "coauthor" ? "coauthor" : "assignee";
  const authorName = author?.name;
  const patents = useMemo(() => (authorName ? patentsForAuthor(authorName) : []), [authorName]);
  const groups = useMemo(
    () => (authorName ? groupAuthorPatents(patents, authorName, groupMode) : []),
    [authorName, groupMode, patents],
  );

  if (!author) return <Navigate to="/authors/" replace />;

  const biography = getAuthorBiography(author.name);
  const route = `/authors/${author.slug}`;
  const canonicalURL = `${SITE_URL}${route}`;
  const seoDescription = msg("pages.author.description", { count: patents.length, author: author.name });
  const isThinBibliographicPage = !biography && patents.length === 1 && author.lensKeys.length === 1;
  const anchorRole = groupMode === "assignee" ? "assignee" : "author";

  const setGroupMode = (mode: AuthorGroupMode) => {
    setSearchParams(mode === "coauthor" ? { group: "coauthor" } : {}, { replace: true });
  };

  return (
    <StaticPageShell
      breadcrumbs={[
        { label: msg("nav.home"), to: "/" },
        { label: msg("nav.authors"), to: "/authors/" },
        { label: author.name },
      ]}
      seo={
        <SEOHead
          title={`${msg("pages.author.title", { author: author.name })} | ${SITE_NAME}`}
          description={seoDescription}
          canonicalURL={canonicalURL}
          robots={isThinBibliographicPage ? "noindex,follow" : undefined}
          jsonLd={[
            collectionPageJsonLd({
              name: msg("pages.author.patentsName", { author: author.name }),
              description: seoDescription,
              url: canonicalURL,
              route,
            }),
            itemListJsonLd({
              name: msg("pages.author.lensPatentsName", { author: author.name }),
              url: canonicalURL,
              items: patents.flatMap((patent) =>
                patent.lenses.map((lens) => ({
                  name: `${patent.patentNumber} — ${lens.name}`,
                  url: `${SITE_URL}/lens/${lens.key}`,
                })),
              ),
            }),
            breadcrumbJsonLd([
              { name: msg("nav.home"), url: SITE_URL },
              { name: msg("nav.authors"), url: `${SITE_URL}/authors` },
              { name: author.name, url: canonicalURL },
            ]),
          ]}
        />
      }
    >
      {({ theme: t }) => (
        <>
          <h1 style={{ ...H1_STYLE, marginBottom: "0.35rem" }}>{author.name}</h1>
          <p style={{ color: t.muted, fontSize: "0.8rem", lineHeight: 1.5, marginBottom: "0.4rem" }}>
            {msg("pages.author.summary", {
              count: patents.length,
              diagrams: msg("pages.diagramCount", { count: author.lensKeys.length }),
            })}
          </p>
          {biography && <AuthorBiographySection biography={biography} theme={t} />}
          <p style={{ marginBottom: "1rem" }}>
            <Link
              to={`/relationships/#focus=author:${author.slug}`}
              style={{ color: t.descLinkColor, textDecoration: "none", fontSize: "0.75rem" }}
            >
              {msg("pages.author.mapLink")}
            </Link>
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
            <span style={{ color: t.label, fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              {msg("pages.author.groupBy")}
            </span>
            <div style={toggleGroup(t)}>
              <button
                type="button"
                aria-pressed={groupMode === "assignee"}
                onClick={() => setGroupMode("assignee")}
                style={toggleBtn(t, groupMode === "assignee")}
              >
                {msg("pages.author.byAssignee")}
              </button>
              <button
                type="button"
                aria-pressed={groupMode === "coauthor"}
                onClick={() => setGroupMode("coauthor")}
                style={toggleBtn(t, groupMode === "coauthor", { hasRightBorder: false })}
              >
                {msg("pages.author.byCoauthor")}
              </button>
            </div>
          </div>

          <SidebarLayout
            sidebar={
              <LinkListSidebar
                title={groupMode === "assignee" ? msg("library.groupTitle.assignee") : msg("pages.author.byCoauthor")}
                ariaLabel={
                  groupMode === "assignee" ? msg("pages.author.assigneeSections") : msg("pages.author.coauthorSections")
                }
                items={groups.map((group) => ({
                  id: group.id,
                  label: `${group.label} (${group.patents.length})`,
                  to: `#${patentPartyGroupAnchorId(anchorRole, group.id)}`,
                }))}
                theme={t}
              />
            }
          >
            {groups.map((group) => {
              const coauthorPath =
                groupMode === "coauthor" && !group.isFallback ? authorPathForName(group.label) : undefined;
              return (
                <section
                  key={group.id}
                  id={patentPartyGroupAnchorId(anchorRole, group.id)}
                  style={{ marginBottom: "1.75rem", scrollMarginTop: STICKY_NAV_SCROLL_MARGIN }}
                >
                  <h2
                    style={{
                      color: t.title,
                      fontSize: "1.05rem",
                      borderBottom: `1px solid ${t.panelBorder}`,
                      paddingBottom: "0.4rem",
                      margin: "0 0 0.75rem",
                    }}
                  >
                    {coauthorPath ? (
                      <Link to={coauthorPath} style={{ color: "inherit", textDecoration: "none" }}>
                        {group.label}
                      </Link>
                    ) : (
                      group.label
                    )}
                    <span style={countSuffix(t, { fontSize: "0.7rem" })}>
                      {textRun("(", group.patents.length, ")")}
                    </span>
                  </h2>
                  {group.patents.map((patent) => (
                    <PatentCard
                      key={`${group.id}-${patent.patentNumber}`}
                      patent={patent}
                      currentAuthor={author.name}
                      theme={t}
                    />
                  ))}
                </section>
              );
            })}
          </SidebarLayout>
        </>
      )}
    </StaticPageShell>
  );
}
