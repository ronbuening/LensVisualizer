/**
 * Makers index page — /makers
 *
 * Lists all lens makers with links to their individual maker pages.
 */

import { Link } from "react-router";
import SEOHead from "../components/SEOHead.js";
import StaticPageShell from "../components/layout/StaticPageShell.js";
import LinkListSidebar from "../components/content/LinkListSidebar.js";
import SidebarLayout from "../components/content/SidebarLayout.js";
import { LENS_SUMMARIES, SUMMARY_KEYS } from "../utils/catalog/lensSummaries.js";
import { deriveMaker, SITE_NAME, SITE_URL } from "../utils/catalog/lensMetadata.js";
import { getMakerDetails } from "../utils/catalog/makerDetails.js";
import { collectionPageJsonLd, itemListJsonLd } from "../utils/seo/structuredData.js";
import { H1_STYLE, STICKY_NAV_SCROLL_MARGIN } from "../utils/style/pageStyles.js";
import { catalogCollator } from "../utils/catalog/collation.js";
import { msg } from "../i18n/msg.js";
import { catalogText } from "../i18n/catalogText.js";

interface MakerEntry {
  display: string;
  slug: string;
  count: number;
}

function getAllMakers(): MakerEntry[] {
  const counts = new Map<string, MakerEntry>();
  for (const key of SUMMARY_KEYS) {
    const data = LENS_SUMMARIES[key];
    const maker = deriveMaker(data.name, data.maker);
    const existing = counts.get(maker.slug);
    if (existing) {
      existing.count++;
    } else {
      counts.set(maker.slug, { display: maker.display, slug: maker.slug, count: 1 });
    }
  }
  return Array.from(counts.values()).sort((a, b) => catalogCollator.compare(a.display, b.display));
}

export default function MakersIndexPage() {
  const makers = getAllMakers();
  const seoDescription = msg("pages.makers.description", { makers: makers.map((m) => m.display).join(", ") });
  const heading = msg("pages.makers.heading");

  return (
    <StaticPageShell
      breadcrumbs={[{ label: msg("nav.home"), to: "/" }, { label: msg("nav.makers") }]}
      seo={
        <SEOHead
          title={`${heading} — ${SITE_NAME}`}
          description={seoDescription}
          canonicalURL={`${SITE_URL}/makers`}
          jsonLd={[
            collectionPageJsonLd({
              name: heading,
              description: seoDescription,
              url: `${SITE_URL}/makers`,
              route: "/makers",
            }),
            itemListJsonLd({
              name: heading,
              url: `${SITE_URL}/makers`,
              items: makers.map((maker) => ({
                name: maker.display,
                url: `${SITE_URL}/makers/${maker.slug}`,
              })),
            }),
          ]}
        />
      }
    >
      {({ theme: t }) => (
        <>
          <h1 style={{ ...H1_STYLE, marginBottom: "1.5rem" }}>{heading}</h1>

          <SidebarLayout
            sidebar={
              makers.length > 0 ? (
                <LinkListSidebar
                  title={msg("nav.makers")}
                  ariaLabel={msg("pages.makers.jumpLabel")}
                  items={makers.map((maker) => ({
                    id: maker.slug,
                    label: `${maker.display} (${maker.count})`,
                    to: `#maker-${maker.slug}`,
                  }))}
                  theme={t}
                />
              ) : null
            }
          >
            {makers.map((maker) => {
              const details = getMakerDetails(maker.slug);
              const summary = details && catalogText("maker", maker.slug, details.summary);
              return (
                <div
                  key={maker.slug}
                  id={`maker-${maker.slug}`}
                  style={{
                    padding: "1rem 0.75rem",
                    marginBottom: "0.75rem",
                    borderBottom: `1px solid ${t.panelBorder}`,
                    scrollMarginTop: STICKY_NAV_SCROLL_MARGIN,
                  }}
                >
                  <Link
                    to={`/makers/${maker.slug}/`}
                    style={{ color: t.descLinkColor, textDecoration: "none", fontSize: "1rem", fontWeight: 600 }}
                  >
                    {maker.display}
                  </Link>
                  {details && summary ? (
                    <>
                      <div style={{ fontSize: "0.8rem", color: t.label, marginTop: "0.25rem" }}>
                        {details.founded != null && (
                          <span>{msg("pages.maker.founded", { year: details.founded })}</span>
                        )}
                        <span>
                          {msg("pages.maker.facts", {
                            place: catalogText("place", maker.slug, details.headquarters).text,
                            count: maker.count,
                          })}
                        </span>
                      </div>
                      <p
                        lang={summary.lang}
                        style={{ fontSize: "0.8rem", color: t.subtitle, lineHeight: 1.5, marginTop: "0.5rem" }}
                      >
                        {summary.text}
                      </p>
                    </>
                  ) : (
                    <span style={{ color: t.label, fontSize: "0.8rem", marginLeft: "0.5rem" }}>
                      {msg("pages.lensCount", { count: maker.count })}
                    </span>
                  )}
                </div>
              );
            })}
          </SidebarLayout>
        </>
      )}
    </StaticPageShell>
  );
}
