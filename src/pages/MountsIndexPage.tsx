/**
 * Mounts index page — /mounts
 *
 * Lists all lens mounts represented by catalog metadata.
 */

import { Link } from "react-router";
import { msg } from "../i18n/msg.js";
import SEOHead from "../components/SEOHead.js";
import StaticPageShell from "../components/layout/StaticPageShell.js";
import LinkListSidebar from "../components/content/LinkListSidebar.js";
import SidebarLayout from "../components/content/SidebarLayout.js";
import { SITE_NAME, SITE_URL } from "../utils/catalog/lensMetadata.js";
import { collectionPageJsonLd, itemListJsonLd } from "../utils/seo/structuredData.js";
import { getMountDetails } from "../utils/catalog/mountDetails.js";
import { H1_STYLE, STICKY_NAV_SCROLL_MARGIN } from "../utils/style/pageStyles.js";
import { MOUNT_OPTIONS } from "./lensIndex/catalog.js";
import { catalogText } from "../i18n/catalogText.js";

export default function MountsIndexPage() {
  const seoDescription = msg("pages.mounts.description", {
    mounts: MOUNT_OPTIONS.map((mount) => mount.label).join(", "),
  });
  const heading = msg("pages.mounts.heading");

  return (
    <StaticPageShell
      breadcrumbs={[{ label: msg("nav.home"), to: "/" }, { label: msg("nav.mounts") }]}
      seo={
        <SEOHead
          title={`${heading} — ${SITE_NAME}`}
          description={seoDescription}
          canonicalURL={`${SITE_URL}/mounts`}
          jsonLd={[
            collectionPageJsonLd({
              name: heading,
              description: seoDescription,
              url: `${SITE_URL}/mounts`,
              route: "/mounts",
            }),
            itemListJsonLd({
              name: heading,
              url: `${SITE_URL}/mounts`,
              items: MOUNT_OPTIONS.map((mount) => ({
                name: mount.label,
                url: `${SITE_URL}/mounts/${mount.id}`,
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
              MOUNT_OPTIONS.length > 0 ? (
                <LinkListSidebar
                  title={msg("nav.mounts")}
                  ariaLabel={msg("pages.mounts.jumpLabel")}
                  items={MOUNT_OPTIONS.map((mount) => ({
                    id: mount.id,
                    label: `${mount.label} (${mount.count})`,
                    to: `#mount-${mount.id}`,
                  }))}
                  theme={t}
                />
              ) : null
            }
          >
            {MOUNT_OPTIONS.map((mount) => {
              const details = getMountDetails(mount.id);
              const summary = details && catalogText("mount", mount.id, details.summary);
              return (
                <div
                  key={mount.id}
                  id={`mount-${mount.id}`}
                  style={{
                    padding: "1rem 0.75rem",
                    marginBottom: "0.75rem",
                    borderBottom: `1px solid ${t.panelBorder}`,
                    scrollMarginTop: STICKY_NAV_SCROLL_MARGIN,
                  }}
                >
                  <Link
                    to={`/mounts/${mount.id}/`}
                    style={{ color: t.descLinkColor, textDecoration: "none", fontSize: "1rem", fontWeight: 600 }}
                  >
                    {mount.label}
                  </Link>
                  <span style={{ color: t.label, fontSize: "0.8rem", marginLeft: "0.5rem" }}>
                    {msg("pages.lensCount", { count: mount.count })}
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
