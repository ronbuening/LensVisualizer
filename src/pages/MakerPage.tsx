/**
 * Individual maker page — /makers/:maker
 *
 * Shows all lenses from a specific maker with crawlable links.
 */

import { useParams, Navigate } from "react-router";
import SEOHead from "../components/SEOHead.js";
import LensEntryLink from "../components/content/LensEntryLink.js";
import StaticPageShell from "../components/layout/StaticPageShell.js";
import { LENS_SUMMARIES, SUMMARY_KEYS } from "../utils/catalog/lensSummaries.js";
import {
  deriveMaker,
  makerDisplayName,
  makerCanonicalURL,
  SITE_NAME,
  SITE_URL,
} from "../utils/catalog/lensMetadata.js";
import { getMakerDetails } from "../utils/catalog/makerDetails.js";
import { breadcrumbJsonLd, collectionPageJsonLd } from "../utils/seo/structuredData.js";
import { H1_STYLE } from "../utils/style/pageStyles.js";
import { LENS_MOUNT_BY_ID } from "../utils/catalog/lensTaxonomy.js";
import type { LensMountId, LensMountMetadata } from "../utils/catalog/lensTaxonomy.js";
import LinkListSidebar from "../components/content/LinkListSidebar.js";
import SidebarLayout from "../components/content/SidebarLayout.js";
import type { LensSummary } from "../utils/catalog/lensSummaries.js";
import { msg } from "../i18n/msg.js";
import { mountLabel } from "../i18n/taxonomyLabels.js";
import { catalogProse } from "../i18n/catalogProse.js";
import { catalogText } from "../i18n/catalogText.js";
import { sentences } from "../i18n/lists.js";

function lensesForMaker(makerSlug: string): { key: string; data: LensSummary }[] {
  return SUMMARY_KEYS.filter(
    (key) => deriveMaker(LENS_SUMMARIES[key].name, LENS_SUMMARIES[key].maker).slug === makerSlug,
  ).map((key) => ({
    key,
    data: LENS_SUMMARIES[key],
  }));
}

/** Canonical mount metadata for every mount used by the maker's lenses, in taxonomy order. */
function mountsForMaker(lenses: { key: string; data: LensSummary }[]): LensMountMetadata[] {
  const ids = new Set<LensMountId>();
  for (const { data } of lenses) for (const mountId of data.lensMounts ?? []) ids.add(mountId);
  return [...ids].map((id) => LENS_MOUNT_BY_ID[id]).sort((a, b) => a.sortOrder - b.sortOrder);
}

export default function MakerPage() {
  const { maker } = useParams<{ maker: string }>();

  if (!maker) return <Navigate to="/makers/" replace />;

  const lenses = lensesForMaker(maker);
  if (lenses.length === 0) return <Navigate to="/makers/" replace />;

  const displayName = makerDisplayName(maker) ?? deriveMaker(lenses[0].data.name, lenses[0].data.maker).display;
  const details = getMakerDetails(maker);
  const prose = details && catalogProse("maker", maker, { notableDesigns: details.notableDesigns }, details.history);
  const makerMounts = mountsForMaker(lenses);

  const lensCountText = msg("pages.maker.description", { count: lenses.length, maker: displayName });
  const heading = msg("pages.maker.heading", { maker: displayName });
  const seoDescription = details
    ? sentences([catalogText("maker", maker, details.summary).text, lensCountText])
    : lensCountText;

  return (
    <StaticPageShell
      breadcrumbs={[
        { label: msg("nav.home"), to: "/" },
        { label: msg("nav.makers"), to: "/makers/" },
        { label: displayName },
      ]}
      seo={
        <SEOHead
          title={`${msg("pages.maker.title", { maker: displayName })} | ${SITE_NAME}`}
          description={seoDescription}
          canonicalURL={makerCanonicalURL(maker)}
          jsonLd={[
            collectionPageJsonLd({
              name: heading,
              description: seoDescription,
              url: makerCanonicalURL(maker),
              route: `/makers/${maker}`,
            }),
            breadcrumbJsonLd([
              { name: msg("nav.home"), url: SITE_URL },
              { name: msg("nav.makers"), url: `${SITE_URL}/makers` },
              { name: displayName, url: makerCanonicalURL(maker) },
            ]),
          ]}
        />
      }
    >
      {({ theme: t }) => (
        <>
          <h1 style={H1_STYLE}>{heading}</h1>

          {details && prose && (
            <div style={{ marginBottom: "1.5rem" }}>
              <p style={{ fontSize: "0.8rem", color: t.label, marginBottom: "0.75rem" }}>
                {details.founded != null && (
                  <>
                    <span>{msg("pages.maker.founded", { year: details.founded })}</span>
                  </>
                )}
                <span>
                  {msg("pages.maker.facts", {
                    place: catalogText("place", maker, details.headquarters).text,
                    count: lenses.length,
                  })}
                </span>
              </p>
              {prose.paragraphs.map((paragraph, i) => (
                <p
                  lang={prose.lang}
                  key={i}
                  style={{ fontSize: "0.85rem", color: t.desc, lineHeight: 1.6, marginBottom: "0.75rem" }}
                >
                  {paragraph}
                </p>
              ))}
              {prose.fields.notableDesigns && (
                <p style={{ fontSize: "0.8rem", color: t.muted, fontStyle: "italic", marginBottom: "0.5rem" }}>
                  {msg("pages.maker.notableDesigns", { designs: prose.fields.notableDesigns })}
                </p>
              )}
            </div>
          )}

          {!details && (
            <p style={{ fontSize: "0.875rem", color: t.muted, marginBottom: "1.5rem" }}>
              {msg("pages.diagramCount", { count: lenses.length })}
            </p>
          )}

          <SidebarLayout
            sidebar={
              makerMounts.length > 0 ? (
                <LinkListSidebar
                  title={msg("nav.mounts")}
                  ariaLabel={msg("pages.maker.mountsLabel")}
                  items={makerMounts.map((m) => ({ id: m.id, label: mountLabel(m.id), to: `/mounts/${m.id}` }))}
                  theme={t}
                />
              ) : null
            }
          >
            <div style={{ borderTop: `1px solid ${t.panelBorder}`, paddingTop: "1rem" }}>
              {lenses.length > 0 ? (
                lenses.map(({ key, data }) => (
                  <LensEntryLink key={key} lensKey={key} text={data.name} specs={data.specs} specsCount={3} theme={t} />
                ))
              ) : (
                <p style={{ fontSize: "0.85rem", color: t.muted, margin: 0 }}>
                  {msg("pages.maker.empty", { maker: displayName })}
                </p>
              )}
            </div>
          </SidebarLayout>
        </>
      )}
    </StaticPageShell>
  );
}
