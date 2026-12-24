/**
 * Monthly updates archive — /updates/:month (YYYY-MM)
 *
 * Every changelog entry and added lens of one month, at a permanent URL. Unknown or malformed months fall back to
 * the /updates hub.
 */

import { useMemo } from "react";
import { Navigate, useParams } from "react-router";
import SEOHead from "../components/SEOHead.js";
import UpdatesView from "../components/content/UpdatesView.js";
import StaticPageShell from "../components/layout/StaticPageShell.js";
import { SITE_NAME, SITE_URL } from "../utils/catalog/lensMetadata.js";
import { UPDATE_MONTHS, hasUpdateMonth } from "../utils/content/updatesArchive.js";
import { canonicalPageUrl } from "../utils/seo/siteUrls.js";
import { breadcrumbJsonLd, collectionPageJsonLd } from "../utils/seo/structuredData.js";
import { H1_STYLE } from "../utils/style/pageStyles.js";
import { displayMonth } from "../i18n/dates.js";
import { msg } from "../i18n/msg.js";

export default function UpdatesMonthPage() {
  const { month } = useParams<{ month: string }>();
  const months = useMemo(() => (month ? [month] : []), [month]);

  const summary = UPDATE_MONTHS.find((entry) => entry.month === month);
  if (!hasUpdateMonth(month) || !summary) return <Navigate to="/updates/" replace />;

  const label = displayMonth(month);
  const title = msg("articles.updates.monthTitle", { month: label });
  const canonicalURL = canonicalPageUrl(`/updates/${month}`);
  const entries = msg("articles.updates.entries", { count: summary.changelogCount });
  const seoDescription = msg("articles.updates.monthDescription", {
    month: label,
    entries,
    diagrams: msg("articles.updates.newDiagrams", { count: summary.lensCount }),
  });

  return (
    <StaticPageShell
      breadcrumbs={[{ label: msg("nav.home"), to: "/" }, { label: msg("nav.updates"), to: "/updates/" }, { label }]}
      seo={
        <SEOHead
          title={`${title} — ${SITE_NAME}`}
          description={seoDescription}
          canonicalURL={canonicalURL}
          jsonLd={[
            collectionPageJsonLd({
              name: title,
              description: seoDescription,
              url: canonicalURL,
              route: `/updates/${month}`,
            }),
            breadcrumbJsonLd([
              { name: msg("nav.home"), url: SITE_URL },
              { name: msg("nav.updates"), url: `${SITE_URL}/updates` },
              { name: label, url: canonicalURL },
            ]),
          ]}
        />
      }
    >
      {({ theme: t }) => (
        <>
          <h1 style={H1_STYLE}>{title}</h1>
          <p style={{ fontSize: "0.875rem", color: t.muted, marginBottom: "1.5rem" }}>
            {msg("articles.updates.monthIntro", {
              month: label,
              entries,
              lenses: msg("articles.updates.newLenses", { count: summary.lensCount }),
            })}
          </p>

          <UpdatesView theme={t} months={months} currentMonth={month} />
        </>
      )}
    </StaticPageShell>
  );
}
