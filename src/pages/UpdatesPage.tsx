/**
 * Updates hub — /updates
 *
 * The newest RECENT_UPDATE_MONTH_COUNT months of changelog entries and added lenses, with links to every monthly
 * archive page (/updates/YYYY-MM/). RSS items link here; anchors for older entries move to their archive page.
 */

import SEOHead from "../components/SEOHead.js";
import UpdatesView from "../components/content/UpdatesView.js";
import StaticPageShell from "../components/layout/StaticPageShell.js";
import { SITE_NAME, SITE_URL } from "../utils/catalog/lensMetadata.js";
import { RECENT_UPDATE_MONTHS } from "../utils/content/updatesArchive.js";
import { collectionPageJsonLd } from "../utils/seo/structuredData.js";
import { H1_STYLE } from "../utils/style/pageStyles.js";
import { displayMonth } from "../i18n/dates.js";
import { sentenceList } from "../i18n/lists.js";
import { msg } from "../i18n/msg.js";

export default function UpdatesPage() {
  const seoDescription = msg("articles.updates.description");

  return (
    <StaticPageShell
      breadcrumbs={[{ label: msg("nav.home"), to: "/" }, { label: msg("nav.updates") }]}
      seo={
        <SEOHead
          title={`${msg("nav.updates")} — ${SITE_NAME}`}
          description={seoDescription}
          canonicalURL={`${SITE_URL}/updates`}
          jsonLd={[
            collectionPageJsonLd({
              name: msg("nav.updates"),
              description: seoDescription,
              url: `${SITE_URL}/updates`,
              route: "/updates",
            }),
          ]}
        />
      }
    >
      {({ theme: t }) => (
        <>
          <h1 style={H1_STYLE}>{msg("nav.updates")}</h1>
          <p style={{ fontSize: "0.875rem", color: t.muted, marginBottom: "1.5rem" }}>
            {msg("articles.updates.intro", { months: sentenceList(RECENT_UPDATE_MONTHS.map(displayMonth)) })}
          </p>

          <UpdatesView theme={t} months={RECENT_UPDATE_MONTHS} />
        </>
      )}
    </StaticPageShell>
  );
}
