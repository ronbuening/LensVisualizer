/**
 * Formats index page — /formats
 *
 * Lists all image formats represented by catalog metadata.
 */

import { Link } from "react-router";
import SEOHead from "../components/SEOHead.js";
import StaticPageShell from "../components/layout/StaticPageShell.js";
import LinkListSidebar from "../components/content/LinkListSidebar.js";
import SidebarLayout from "../components/content/SidebarLayout.js";
import { SITE_NAME, SITE_URL } from "../utils/catalog/lensMetadata.js";
import { collectionPageJsonLd, itemListJsonLd } from "../utils/seo/structuredData.js";
import { getImageFormatDetails } from "../utils/catalog/imageFormatDetails.js";
import { H1_STYLE, STICKY_NAV_SCROLL_MARGIN } from "../utils/style/pageStyles.js";
import { IMAGE_FORMAT_OPTIONS } from "./lensIndex/catalog.js";
import { msg } from "../i18n/msg.js";
import { catalogText } from "../i18n/catalogText.js";

export default function FormatsIndexPage() {
  const seoDescription = msg("pages.formats.description", {
    formats: IMAGE_FORMAT_OPTIONS.map((format) => format.label).join(", "),
  });
  const heading = msg("pages.formats.heading");

  return (
    <StaticPageShell
      breadcrumbs={[{ label: msg("nav.home"), to: "/" }, { label: msg("nav.formats") }]}
      seo={
        <SEOHead
          title={`${heading} — ${SITE_NAME}`}
          description={seoDescription}
          canonicalURL={`${SITE_URL}/formats`}
          jsonLd={[
            collectionPageJsonLd({
              name: heading,
              description: seoDescription,
              url: `${SITE_URL}/formats`,
              route: "/formats",
            }),
            itemListJsonLd({
              name: heading,
              url: `${SITE_URL}/formats`,
              items: IMAGE_FORMAT_OPTIONS.map((format) => ({
                name: format.label,
                url: `${SITE_URL}/formats/${format.id}`,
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
              IMAGE_FORMAT_OPTIONS.length > 0 ? (
                <LinkListSidebar
                  title={msg("nav.formats")}
                  ariaLabel={msg("pages.formats.jumpLabel")}
                  items={IMAGE_FORMAT_OPTIONS.map((format) => ({
                    id: format.id,
                    label: `${format.label} (${format.count})`,
                    to: `#format-${format.id}`,
                  }))}
                  theme={t}
                />
              ) : null
            }
          >
            {IMAGE_FORMAT_OPTIONS.map((format) => {
              const details = getImageFormatDetails(format.id);
              const summary = details && catalogText("format", format.id, details.summary);
              return (
                <div
                  key={format.id}
                  id={`format-${format.id}`}
                  style={{
                    padding: "1rem 0.75rem",
                    marginBottom: "0.75rem",
                    borderBottom: `1px solid ${t.panelBorder}`,
                    scrollMarginTop: STICKY_NAV_SCROLL_MARGIN,
                  }}
                >
                  <Link
                    to={`/formats/${format.id}/`}
                    style={{ color: t.descLinkColor, textDecoration: "none", fontSize: "1rem", fontWeight: 600 }}
                  >
                    {format.label}
                  </Link>
                  <span style={{ color: t.label, fontSize: "0.8rem", marginLeft: "0.5rem" }}>
                    {msg("pages.lensCount", { count: format.count })}
                  </span>
                  {summary && (
                    <p
                      lang={summary.lang}
                      style={{ fontSize: "0.8rem", color: t.subtitle, lineHeight: 1.5, marginTop: "0.5rem" }}
                    >
                      {summary.text}
                    </p>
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
