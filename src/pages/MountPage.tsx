/**
 * Individual mount page — /mounts/:mountId
 */

import { Navigate, Link, useParams } from "react-router";
import { msg } from "../i18n/msg.js";
import SEOHead from "../components/SEOHead.js";
import StaticPageShell from "../components/layout/StaticPageShell.js";
import { isLensMountId } from "../utils/catalog/lensTaxonomy.js";
import {
  deriveMaker,
  makerDisplayName,
  mountCanonicalURL,
  SITE_NAME,
  SITE_URL,
} from "../utils/catalog/lensMetadata.js";
import { breadcrumbJsonLd, collectionPageJsonLd } from "../utils/seo/structuredData.js";
import { getMountDetails } from "../utils/catalog/mountDetails.js";
import { MOUNT_SPECS } from "../mounts/index.js";
import MountDiagramPanel from "../components/mount/MountDiagramPanel.js";
import LinkListSidebar from "../components/content/LinkListSidebar.js";
import SidebarLayout from "../components/content/SidebarLayout.js";
import SpecLine from "../components/content/SpecLine.js";
import { H1_STYLE, LENS_LINK_BASE_STYLE } from "../utils/style/pageStyles.js";
import { lensLinkFromMount } from "./lensIndex/clusterLinks.js";
import { lensesForMount } from "./lensIndex/catalog.js";
import type { LensSummary } from "../utils/catalog/lensSummaries.js";
import { catalogCollator } from "../utils/catalog/collation.js";
import { mountLabel } from "../i18n/taxonomyLabels.js";
import { catalogProse } from "../i18n/catalogProse.js";
import { catalogText } from "../i18n/catalogText.js";

/** Makers (slug + display label) that have lenses for this mount, alphabetically. */
function makersForMount(lenses: { data: LensSummary }[]): { slug: string; label: string }[] {
  const map = new Map<string, string>();
  for (const { data } of lenses) {
    const { slug } = deriveMaker(data.name, data.maker);
    if (!map.has(slug)) map.set(slug, makerDisplayName(slug) ?? slug);
  }
  return [...map.entries()]
    .map(([slug, label]) => ({ slug, label }))
    .sort((a, b) => catalogCollator.compare(a.label, b.label));
}

export default function MountPage() {
  const { mountId } = useParams<{ mountId: string }>();

  if (!isLensMountId(mountId)) return <Navigate to="/mounts/" replace />;

  const mountName = mountLabel(mountId);
  const lenses = lensesForMount(mountId);
  if (lenses.length === 0) return <Navigate to="/mounts/" replace />;
  const details = getMountDetails(mountId);
  const prose =
    details &&
    catalogProse("mount", mountId, { era: details.era, formatNotes: details.formatNotes }, details.description);
  /* The route preloads this mount's spec; the registry holds no other in the browser. */
  const mountSpec = MOUNT_SPECS[mountId];
  const diagramSpec = mountSpec?.mvpStatus === "not_applicable" ? undefined : mountSpec;
  const mountMakers = makersForMount(lenses);

  const seoDescription = details
    ? msg("pages.mount.descriptionWithSummary", {
        summary: catalogText("mount", mountId, details.summary).text,
        count: lenses.length,
        mount: mountName,
      })
    : msg("pages.mount.description", { count: lenses.length, mount: mountName });
  const heading = msg("pages.mount.heading", { mount: mountName });

  return (
    <StaticPageShell
      breadcrumbs={[
        { label: msg("nav.home"), to: "/" },
        { label: msg("nav.mounts"), to: "/mounts/" },
        { label: mountName },
      ]}
      seo={
        <SEOHead
          title={`${msg("pages.mount.title", { mount: mountName })} | ${SITE_NAME}`}
          description={seoDescription}
          canonicalURL={mountCanonicalURL(mountId)}
          jsonLd={[
            collectionPageJsonLd({
              name: heading,
              description: seoDescription,
              url: mountCanonicalURL(mountId),
              route: `/mounts/${mountId}`,
            }),
            breadcrumbJsonLd([
              { name: msg("nav.home"), url: SITE_URL },
              { name: msg("nav.mounts"), url: `${SITE_URL}/mounts` },
              { name: mountName, url: mountCanonicalURL(mountId) },
            ]),
          ]}
        />
      }
    >
      {({ theme: t }) => (
        <>
          <h1 style={H1_STYLE}>{heading}</h1>
          <p style={{ fontSize: "0.875rem", color: t.muted, marginBottom: "1.5rem" }}>
            {msg("pages.diagramCount", { count: lenses.length })}
          </p>

          {prose && (
            <section style={{ marginBottom: "1.5rem" }}>
              {(prose.fields.era || prose.fields.formatNotes) && (
                <p lang={prose.lang} style={{ fontSize: "0.8rem", color: t.label, marginBottom: "0.75rem" }}>
                  {[prose.fields.era, prose.fields.formatNotes].filter(Boolean).join(" | ")}
                </p>
              )}
              {prose.paragraphs.map((paragraph, i) => (
                <p
                  lang={prose.lang}
                  key={i}
                  style={{ fontSize: "0.85rem", color: t.desc, lineHeight: 1.6, marginBottom: "0.75rem" }}
                >
                  {paragraph}
                </p>
              ))}
            </section>
          )}

          {diagramSpec && (
            <section style={{ marginBottom: "1.5rem" }}>
              <MountDiagramPanel spec={diagramSpec} theme={t} />
            </section>
          )}

          <SidebarLayout
            sidebar={
              mountMakers.length > 0 ? (
                <LinkListSidebar
                  title={msg("nav.makers")}
                  ariaLabel={msg("pages.mount.makersLabel")}
                  items={mountMakers.map((m) => ({ id: m.slug, label: m.label, to: `/makers/${m.slug}` }))}
                  theme={t}
                />
              ) : null
            }
          >
            <div style={{ borderTop: `1px solid ${t.panelBorder}`, paddingTop: "1rem" }}>
              {lenses.map((entry) => (
                <Link
                  key={entry.key}
                  {...lensLinkFromMount(entry.key, mountId)}
                  style={{ ...LENS_LINK_BASE_STYLE, color: t.descLinkColor }}
                >
                  <span>{entry.data.name}</span>
                  {entry.data.specs && entry.data.specs.length > 0 && (
                    <span style={{ color: t.label, fontSize: "0.75rem", marginLeft: "0.5rem" }}>
                      <SpecLine specs={entry.data.specs.slice(0, 3)} lead="— " />
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </SidebarLayout>
        </>
      )}
    </StaticPageShell>
  );
}
