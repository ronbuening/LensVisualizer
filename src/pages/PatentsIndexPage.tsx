/**
 * Patents index page — /patents
 *
 * Lists every unique source patent represented by visible lens data, grouped
 * first by publication country/jurisdiction and then by named assignee.
 */

import SEOHead from "../components/SEOHead.js";
import InventorLinks from "../components/content/InventorLinks.js";
import LinkListSidebar from "../components/content/LinkListSidebar.js";
import PatentLensList from "../components/content/PatentLensList.js";
import PatentNumberLink from "../components/content/PatentNumberLink.js";
import SidebarLayout from "../components/content/SidebarLayout.js";
import StaticPageShell from "../components/layout/StaticPageShell.js";
import type { Theme } from "../types/theme.js";
import { SITE_NAME, SITE_URL } from "../utils/catalog/lensMetadata.js";
import {
  PATENTS,
  PATENT_ASSIGNEE_FALLBACK,
  PATENT_COUNTRY_GROUPS,
  type PatentRecord,
} from "../utils/catalog/patentCatalog.js";
import { collectionPageJsonLd, itemListJsonLd } from "../utils/seo/structuredData.js";
import { H1_STYLE, STICKY_NAV_SCROLL_MARGIN } from "../utils/style/pageStyles.js";
import { countSuffix, panelCard } from "../utils/style/styles.js";
import { patentPartyGroupAnchorId } from "./lensIndex/groupAnchors.js";
import { textRun } from "../utils/text.js";
import { msg } from "../i18n/msg.js";
import { jurisdictionLabel } from "../i18n/taxonomyLabels.js";

interface PatentCardProps {
  patent: PatentRecord;
  groupedAssignee: string;
  theme: Theme;
}

const countryAnchorId = (code: string): string => `patent-country-${code.toLowerCase()}`;
const assigneeAnchorId = (countryCode: string, assigneeId: string): string =>
  patentPartyGroupAnchorId("assignee", `${countryCode}:${assigneeId}`);

function PatentCard({ patent, groupedAssignee, theme: t }: PatentCardProps) {
  const otherAssignees = patent.assignees.filter((assignee) => assignee !== groupedAssignee);

  return (
    <article
      style={{
        borderBottom: `1px solid ${t.panelDivider}`,
        padding: "0.75rem 0.85rem",
      }}
    >
      <h4 style={{ color: t.title, fontSize: "0.9rem", margin: "0 0 0.3rem" }}>
        <PatentNumberLink patentNumber={patent.patentNumber} color={t.descLinkColor} />
        {patent.patentYear !== undefined && (
          <span style={{ color: t.label, fontSize: "0.68rem", marginLeft: "0.5rem", fontWeight: 400 }}>
            {patent.patentYear}
          </span>
        )}
      </h4>

      {otherAssignees.length > 0 && (
        <p style={{ color: t.muted, fontSize: "0.7rem", lineHeight: 1.5, margin: "0.2rem 0" }}>
          {msg("pages.patent.alsoAssigned", { names: otherAssignees.join(", ") })}
        </p>
      )}

      {patent.authors.length > 0 && (
        <p style={{ color: t.muted, fontSize: "0.7rem", lineHeight: 1.5, margin: "0.2rem 0 0.4rem" }}>
          {msg("pages.patent.inventors")}
          <InventorLinks names={patent.authors} theme={t} />
        </p>
      )}

      <PatentLensList lenses={patent.lenses} theme={t} style={{ paddingTop: "0.15rem" }} />
    </article>
  );
}

export default function PatentsIndexPage() {
  const seoDescription = msg("pages.patents.description", { count: PATENTS.length });
  const heading = msg("pages.patents.heading");

  return (
    <StaticPageShell
      breadcrumbs={[{ label: msg("nav.home"), to: "/" }, { label: msg("nav.patents") }]}
      seo={
        <SEOHead
          title={`${heading} — ${SITE_NAME}`}
          description={seoDescription}
          canonicalURL={`${SITE_URL}/patents`}
          jsonLd={[
            collectionPageJsonLd({
              name: heading,
              description: seoDescription,
              url: `${SITE_URL}/patents`,
              route: "/patents",
            }),
            itemListJsonLd({
              name: msg("pages.patents.listName"),
              url: `${SITE_URL}/patents`,
              items: PATENTS.map((patent) => ({
                name: patent.patentNumber,
                url: `${SITE_URL}/lens/${patent.lenses[0].key}`,
              })),
            }),
          ]}
        />
      }
    >
      {({ theme: t }) => (
        <>
          <h1 style={H1_STYLE}>{heading}</h1>
          <p style={{ color: t.muted, fontSize: "0.8rem", lineHeight: 1.6, marginBottom: "0.5rem" }}>
            {msg("pages.patents.intro", { count: PATENTS.length })}
          </p>
          <p style={{ color: t.label, fontSize: "0.7rem", lineHeight: 1.5, margin: "0 0 1.5rem" }}>
            {msg("pages.patents.note", { fallback: PATENT_ASSIGNEE_FALLBACK })}
          </p>

          <SidebarLayout
            sidebar={
              <LinkListSidebar
                title={msg("pages.patents.countries")}
                ariaLabel={msg("pages.patents.countriesLabel")}
                items={PATENT_COUNTRY_GROUPS.map((country) => ({
                  id: country.jurisdiction.code,
                  label: `${jurisdictionLabel(country.jurisdiction)} (${country.patentCount})`,
                  children: country.assignees.map((assignee) => ({
                    id: `${country.jurisdiction.code}:${assignee.id}`,
                    label: `${assignee.label} (${assignee.patents.length})`,
                    to: `#${assigneeAnchorId(country.jurisdiction.code, assignee.id)}`,
                  })),
                }))}
                theme={t}
              />
            }
          >
            {PATENT_COUNTRY_GROUPS.map((country) => (
              <section
                key={country.jurisdiction.code}
                id={countryAnchorId(country.jurisdiction.code)}
                style={{ marginBottom: "2.25rem", scrollMarginTop: STICKY_NAV_SCROLL_MARGIN }}
              >
                <h2
                  style={{
                    color: t.title,
                    fontSize: "1.15rem",
                    borderBottom: `1px solid ${t.panelBorder}`,
                    paddingBottom: "0.45rem",
                    margin: "0 0 1rem",
                  }}
                >
                  <span>{jurisdictionLabel(country.jurisdiction)}</span>
                  <span style={{ color: t.label, fontSize: "0.7rem", marginLeft: "0.5rem", fontWeight: 400 }}>
                    {msg("pages.patents.countryMeta", {
                      code: country.jurisdiction.code,
                      patents: msg("common.patentCount", { count: country.patentCount }),
                    })}
                  </span>
                </h2>

                {country.assignees.map((assignee) => (
                  <section
                    key={assignee.id}
                    id={assigneeAnchorId(country.jurisdiction.code, assignee.id)}
                    style={{
                      ...panelCard(t),
                      marginBottom: "1rem",
                      overflow: "hidden",
                      scrollMarginTop: STICKY_NAV_SCROLL_MARGIN,
                    }}
                  >
                    <h3
                      style={{
                        color: assignee.isFallback ? t.muted : t.title,
                        fontSize: "0.92rem",
                        margin: 0,
                        padding: "0.7rem 0.85rem",
                        borderBottom: `1px solid ${t.panelBorder}`,
                      }}
                    >
                      <span>{assignee.label}</span>
                      <span style={countSuffix(t, { fontSize: "0.68rem" })}>
                        {textRun("(", assignee.patents.length, ")")}
                      </span>
                    </h3>
                    {assignee.patents.map((patent) => (
                      <PatentCard
                        key={patent.patentNumber}
                        patent={patent}
                        groupedAssignee={assignee.isFallback ? "" : assignee.label}
                        theme={t}
                      />
                    ))}
                  </section>
                ))}
              </section>
            ))}
          </SidebarLayout>
        </>
      )}
    </StaticPageShell>
  );
}
