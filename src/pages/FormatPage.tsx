/**
 * Individual image-format page — /formats/:formatId
 */

import { Navigate, Link, useParams } from "react-router";
import SEOHead from "../components/SEOHead.js";
import StaticPageShell from "../components/layout/StaticPageShell.js";
import { IMAGE_FORMAT_BY_ID, isImageFormatId } from "../utils/catalog/lensTaxonomy.js";
import { formatCanonicalURL, SITE_NAME, SITE_URL } from "../utils/catalog/lensMetadata.js";
import { breadcrumbJsonLd, collectionPageJsonLd } from "../utils/seo/structuredData.js";
import { getImageFormatDetails } from "../utils/catalog/imageFormatDetails.js";
import { H1_STYLE, LENS_LINK_BASE_STYLE } from "../utils/style/pageStyles.js";
import { lensLinkFromFormat } from "./lensIndex/clusterLinks.js";
import { lensesForImageFormat } from "./lensIndex/catalog.js";
import { textRun } from "../utils/text.js";
import { msg } from "../i18n/msg.js";
import { imageFormatLabel, mountLabel } from "../i18n/taxonomyLabels.js";
import { catalogProse } from "../i18n/catalogProse.js";
import { catalogText } from "../i18n/catalogText.js";

export default function FormatPage() {
  const { formatId } = useParams<{ formatId: string }>();

  if (!isImageFormatId(formatId)) return <Navigate to="/formats/" replace />;

  const format = IMAGE_FORMAT_BY_ID[formatId];
  const formatName = imageFormatLabel(formatId);
  const lenses = lensesForImageFormat(formatId);
  if (lenses.length === 0) return <Navigate to="/formats/" replace />;
  const details = getImageFormatDetails(formatId);
  const prose =
    details &&
    catalogProse(
      "format",
      formatId,
      { commonUses: details.commonUses, coverageNotes: details.coverageNotes },
      details.description,
    );

  const seoDescription = details
    ? msg("pages.format.descriptionWithSummary", {
        summary: catalogText("format", formatId, details.summary).text,
        count: lenses.length,
        format: formatName,
      })
    : msg("pages.format.description", { count: lenses.length, format: formatName });
  const heading = msg("pages.format.heading", { format: formatName });

  return (
    <StaticPageShell
      breadcrumbs={[
        { label: msg("nav.home"), to: "/" },
        { label: msg("nav.formats"), to: "/formats/" },
        { label: formatName },
      ]}
      seo={
        <SEOHead
          title={`${msg("pages.format.title", { format: formatName })} | ${SITE_NAME}`}
          description={seoDescription}
          canonicalURL={formatCanonicalURL(formatId)}
          jsonLd={[
            collectionPageJsonLd({
              name: heading,
              description: seoDescription,
              url: formatCanonicalURL(formatId),
              route: `/formats/${formatId}`,
            }),
            breadcrumbJsonLd([
              { name: msg("nav.home"), url: SITE_URL },
              { name: msg("nav.formats"), url: `${SITE_URL}/formats` },
              { name: formatName, url: formatCanonicalURL(formatId) },
            ]),
          ]}
        />
      }
    >
      {({ theme: t }) => (
        <>
          <h1 style={H1_STYLE}>{heading}</h1>
          <p style={{ fontSize: "0.875rem", color: t.muted, marginBottom: "1.5rem" }}>
            {msg("pages.format.size", { width: format.widthMm, height: format.heightMm, count: lenses.length })}
          </p>

          {prose && (
            <section style={{ marginBottom: "1.5rem" }}>
              {(prose.fields.commonUses || prose.fields.coverageNotes) && (
                <p lang={prose.lang} style={{ fontSize: "0.8rem", color: t.label, marginBottom: "0.75rem" }}>
                  {[prose.fields.commonUses, prose.fields.coverageNotes].filter(Boolean).join(" | ")}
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

          <div style={{ borderTop: `1px solid ${t.panelBorder}`, paddingTop: "1rem" }}>
            {lenses.map((entry) => (
              <Link
                key={entry.key}
                {...lensLinkFromFormat(entry.key, formatId)}
                style={{ ...LENS_LINK_BASE_STYLE, color: t.descLinkColor }}
              >
                <span>{entry.data.name}</span>
                {entry.lensMounts.length > 0 && (
                  <span style={{ color: t.label, fontSize: "0.75rem", marginLeft: "0.5rem" }}>
                    {textRun("— ", entry.lensMounts.map((mount) => mountLabel(mount.id)).join(", "))}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </>
      )}
    </StaticPageShell>
  );
}
