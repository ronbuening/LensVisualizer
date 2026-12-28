/**
 * Individual teleconverter page — /teleconverters/:teleconverterKey
 *
 * A teleconverter cannot be traced or drawn alone, so this page has no diagram: it describes the converter and lists
 * the lenses it can mount on. Each lens link opens the viewer with the converter attached. A hidden test model has
 * no prerendered page; it renders here only from a hand-typed URL and is marked noindex.
 */

import { Navigate, Link, useParams } from "react-router";
import SEOHead from "../components/SEOHead.js";
import InventorLinks from "../components/content/InventorLinks.js";
import LensEntryLink from "../components/content/LensEntryLink.js";
import PatentExampleSuffix from "../components/content/PatentExampleSuffix.js";
import PatentNumberLink from "../components/content/PatentNumberLink.js";
import SpecLine from "../components/content/SpecLine.js";
import StaticPageShell from "../components/layout/StaticPageShell.js";
import { SITE_NAME, SITE_URL } from "../utils/catalog/lensMetadata.js";
import { LENS_SUMMARIES } from "../utils/catalog/lensSummaries.js";
import { TELECONVERTER_SUMMARIES } from "../utils/catalog/teleconverterSummaries.js";
import { canonicalPageUrl } from "../utils/seo/siteUrls.js";
import { breadcrumbJsonLd, collectionPageJsonLd } from "../utils/seo/structuredData.js";
import { H1_STYLE, SECTION_HEADING_BASE_STYLE } from "../utils/style/pageStyles.js";
import { lensLinkFromTeleconverter } from "./lensIndex/clusterLinks.js";
import { msg } from "../i18n/msg.js";
import { mountLabel } from "../i18n/taxonomyLabels.js";
import { splitMsg } from "../i18n/splitMsg.js";

export default function TeleconverterPage() {
  const { teleconverterKey } = useParams<{ teleconverterKey: string }>();
  const teleconverter = teleconverterKey ? TELECONVERTER_SUMMARIES[teleconverterKey] : undefined;

  if (!teleconverter) return <Navigate to="/teleconverters/" replace />;

  const route = `/teleconverters/${teleconverter.key}`;
  const canonicalURL = canonicalPageUrl(route);
  const hostKeys = teleconverter.compatibleLensKeys.filter((key) => LENS_SUMMARIES[key]);
  const mountLabels = teleconverter.lensMounts.map(mountLabel);
  const seoDescription = msg("pages.teleconverter.description", {
    name: teleconverter.name,
    factor: teleconverter.magnification,
    mounts: mountLabels.join(", "),
    count: hostKeys.length,
  });
  const [beforeMounts, afterMounts] = splitMsg("pages.teleconverter.heading", "mounts", {
    factor: teleconverter.magnification,
  });

  return (
    <StaticPageShell
      breadcrumbs={[
        { label: msg("nav.home"), to: "/" },
        { label: msg("nav.teleconverters"), to: "/teleconverters/" },
        { label: teleconverter.name },
      ]}
      seo={
        <SEOHead
          title={`${msg("pages.teleconverter.title", { name: teleconverter.name })} | ${SITE_NAME}`}
          description={seoDescription}
          canonicalURL={canonicalURL}
          robots={teleconverter.visible ? undefined : "noindex,nofollow"}
          jsonLd={[
            collectionPageJsonLd({ name: teleconverter.name, description: seoDescription, url: canonicalURL, route }),
            breadcrumbJsonLd([
              { name: msg("nav.home"), url: SITE_URL },
              { name: msg("nav.teleconverters"), url: `${SITE_URL}/teleconverters` },
              { name: teleconverter.name, url: canonicalURL },
            ]),
          ]}
        />
      }
    >
      {({ theme: t }) => (
        <>
          <h1 style={H1_STYLE}>{teleconverter.name}</h1>
          <p style={{ fontSize: "0.875rem", color: t.muted, marginBottom: "1rem" }}>
            {beforeMounts && <span>{beforeMounts}</span>}
            {teleconverter.lensMounts.map((mountId, index) => (
              <span key={mountId}>
                <span>{index > 0 && ", "}</span>
                <Link to={`/mounts/${mountId}/`} style={{ color: t.descLinkColor, textDecoration: "none" }}>
                  {mountLabel(mountId)}
                </Link>
              </span>
            ))}
            {afterMounts && <span>{afterMounts}</span>}
          </p>

          {!teleconverter.visible && (
            <p style={{ fontSize: "0.8rem", color: t.muted, marginBottom: "0.75rem" }}>
              {msg("pages.teleconverter.hidden")}
            </p>
          )}

          {teleconverter.patentNumber && (
            <p style={{ fontSize: "0.8rem", color: t.subtitle, marginBottom: "0.75rem" }}>
              <PatentNumberLink patentNumber={teleconverter.patentNumber} color={t.descLinkColor} />
              <PatentExampleSuffix example={teleconverter.patentExample} />
              {teleconverter.patentAuthors && teleconverter.patentAuthors.length > 0 && (
                <>
                  <span>{" — "}</span>
                  <InventorLinks names={teleconverter.patentAuthors} theme={t} />
                </>
              )}
            </p>
          )}

          {teleconverter.specs && teleconverter.specs.length > 0 && (
            <p style={{ fontSize: "0.8rem", color: t.label, marginBottom: "0.75rem" }}>
              <SpecLine specs={teleconverter.specs} separator=" | " />
            </p>
          )}

          <p style={{ fontSize: "0.85rem", color: t.desc, lineHeight: 1.6, marginBottom: "1.5rem" }}>
            {teleconverter.universal ? msg("pages.teleconverter.universal") : msg("pages.teleconverter.dedicated")}
          </p>

          <h2 style={{ ...SECTION_HEADING_BASE_STYLE, color: t.title }}>
            {msg("pages.teleconverter.hosts", { count: hostKeys.length })}
          </h2>
          <div style={{ borderTop: `1px solid ${t.panelBorder}`, paddingTop: "1rem" }}>
            {hostKeys.length === 0 ? (
              <p style={{ fontSize: "0.85rem", color: t.muted }}>{msg("pages.teleconverter.noHosts")}</p>
            ) : (
              hostKeys.map((lensKey) => (
                <LensEntryLink
                  key={lensKey}
                  lensKey={lensKey}
                  text={LENS_SUMMARIES[lensKey].name}
                  theme={t}
                  specs={LENS_SUMMARIES[lensKey].specs}
                  specsCount={3}
                  hrefForLens={(key) => lensLinkFromTeleconverter(key, teleconverter.key)}
                />
              ))
            )}
          </div>
        </>
      )}
    </StaticPageShell>
  );
}
