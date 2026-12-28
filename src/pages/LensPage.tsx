/**
 * Individual lens page — /lens/:slug
 *
 * Renders SEO-friendly text content (specs, description, element list)
 * plus the interactive visualizer (client-only).
 */

import { useParams, Navigate, Link } from "react-router";
import LensVisualization from "../components/layout/LensViewer.js";
import SEOHead from "../components/SEOHead.js";
import ClientOnly from "../components/ClientOnly.js";
import LiteratureCitation from "../components/content/LiteratureCitation.js";
import PatentNumberLink from "../components/content/PatentNumberLink.js";
import { LENS_CATALOG, hasMdForKey } from "../utils/catalog/lensCatalog.js";
import { teleconverterSummariesForLens } from "../utils/catalog/teleconverterSummaries.js";
import { ENABLE_ANALYSIS_VIEW } from "../utils/featureFlags.js";
import {
  lensPageTitle,
  lensPageDescription,
  lensCanonicalURL,
  lensJsonLd,
  deriveMaker,
  lensDisplaySubtitle,
  lensLiteratureSource,
  lensPatentAttribution,
  SITE_URL,
} from "../utils/catalog/lensMetadata.js";
import { breadcrumbJsonLd } from "../utils/seo/structuredData.js";
import { textRun } from "../utils/text.js";
import { msg } from "../i18n/msg.js";
import { elementTypeTerm } from "../i18n/elementTerms.js";
import { exampleSuffix, specTerm } from "../i18n/lensTerms.js";
import { ENGLISH_CONTENT_LANG } from "../i18n/pageLocale.js";

const CONTENT_STYLE: React.CSSProperties = {
  maxWidth: 960,
  margin: "0 auto",
  padding: "1.5rem",
  fontFamily: "'JetBrains Mono','SF Mono','Fira Code', monospace",
  color: "#e0e0e0",
};

const NAV_STYLE: React.CSSProperties = { marginBottom: "1rem", fontSize: "0.8rem" };
const NAV_LINK_STYLE: React.CSSProperties = { color: "#7ec8e3", textDecoration: "none" };

const SPEC_TABLE_STYLE: React.CSSProperties = {
  borderCollapse: "collapse",
  fontSize: "0.8rem",
  marginBottom: "1rem",
};

const TD_STYLE: React.CSSProperties = {
  padding: "0.25rem 0.75rem 0.25rem 0",
  borderBottom: "1px solid #333",
  verticalAlign: "top",
};

export default function LensPage() {
  const { slug } = useParams<{ slug: string }>();

  if (!slug || !LENS_CATALOG[slug]) {
    return <Navigate to="/lenses/" replace />;
  }

  const lens = LENS_CATALOG[slug];
  const maker = deriveMaker(lens.name, lens.maker);
  /* Converters this lens takes; the prerendered text links each one's page. */
  const teleconverters = teleconverterSummariesForLens(slug);
  /* Existence check only — the markdown body is code-split and loaded by the viewer */
  const hasAnalysis = ENABLE_ANALYSIS_VIEW && hasMdForKey(slug);
  const displaySubtitle = lensDisplaySubtitle(lens);
  const patentAttribution = lensPatentAttribution(lens);
  const literature = lensLiteratureSource(lens);

  return (
    <>
      <SEOHead
        title={lensPageTitle(lens)}
        description={lensPageDescription(lens)}
        canonicalURL={lensCanonicalURL(slug)}
        robots={lens.visible === false ? "noindex,nofollow" : undefined}
        ogType="article"
        jsonLd={[
          lensJsonLd(lens, slug),
          breadcrumbJsonLd([
            { name: msg("nav.home"), url: SITE_URL },
            { name: msg("nav.makers"), url: `${SITE_URL}/makers` },
            { name: maker.display, url: `${SITE_URL}/makers/${maker.slug}` },
            { name: lens.name, url: lensCanonicalURL(slug) },
          ]),
        ]}
      />

      {/* Interactive visualizer — client-only; SEO text content shown as fallback during SSR */}
      <ClientOnly
        fallback={
          <div style={CONTENT_STYLE}>
            <nav style={NAV_STYLE}>
              <Link to="/" style={NAV_LINK_STYLE}>
                {msg("nav.home")}
              </Link>
              <span>{" / "}</span>
              <Link to="/lenses/" style={NAV_LINK_STYLE}>
                {msg("nav.lenses")}
              </Link>
              <span>{" / "}</span>
              <Link to={`/makers/${maker.slug}/`} style={NAV_LINK_STYLE}>
                {maker.display}
              </Link>
              <span>{` / ${lens.name}`}</span>
            </nav>

            <h1 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "0.5rem" }}>{lens.name}</h1>

            {displaySubtitle && (
              <p style={{ fontSize: "0.8rem", color: "#999", marginBottom: "1rem" }}>
                {patentAttribution ? (
                  <>
                    <PatentNumberLink patentNumber={patentAttribution.patentNumber} color="#7ec8e3" />
                    <span>
                      {textRun(
                        exampleSuffix(patentAttribution.example).text,
                        patentAttribution.authors.length > 0 && ` — ${patentAttribution.authors.join(", ")}`,
                      )}
                    </span>
                  </>
                ) : literature ? (
                  <LiteratureCitation literature={literature} color="#7ec8e3" />
                ) : (
                  displaySubtitle
                )}
              </p>
            )}

            {lens.catalog.specs && lens.catalog.specs.length > 0 && (
              <table style={SPEC_TABLE_STYLE}>
                <tbody>
                  {lens.catalog.specs.map(specTerm).map(({ text, lang }, i) => (
                    <tr key={i}>
                      <td lang={lang} style={TD_STYLE}>
                        {text}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {lens.focus.description && (
              <section style={{ marginBottom: "1rem" }}>
                <h2 style={{ fontSize: "0.95rem", fontWeight: 600, marginBottom: "0.25rem" }}>
                  {msg("pages.lens.focusMechanism")}
                </h2>
                <p lang={ENGLISH_CONTENT_LANG} style={{ fontSize: "0.8rem", color: "#ccc", lineHeight: 1.5 }}>
                  {lens.focus.description}
                </p>
              </section>
            )}

            {lens.elements && lens.elements.length > 0 && (
              <section style={{ marginBottom: "1rem" }}>
                <h2 style={{ fontSize: "0.95rem", fontWeight: 600, marginBottom: "0.5rem" }}>
                  {lens.catalog.elementCount !== undefined && lens.catalog.elementCount !== lens.elements.length
                    ? msg("pages.lens.elementsModeled", {
                        count: lens.catalog.elementCount,
                        media: lens.elements.length,
                      })
                    : msg("pages.lens.elements", { count: lens.elements.length })}
                </h2>
                <table style={SPEC_TABLE_STYLE}>
                  <thead>
                    <tr>
                      <th style={{ ...TD_STYLE, fontWeight: 600, fontSize: "0.75rem" }}>{msg("pages.lens.element")}</th>
                      <th style={{ ...TD_STYLE, fontWeight: 600, fontSize: "0.75rem" }}>{msg("pages.lens.type")}</th>
                      <th style={{ ...TD_STYLE, fontWeight: 600, fontSize: "0.75rem" }}>{msg("pages.lens.glass")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lens.elements.map((el) => {
                      const type = elementTypeTerm(el.type);
                      return (
                        <tr key={el.id}>
                          <td lang={ENGLISH_CONTENT_LANG} style={TD_STYLE}>
                            {el.name || el.label}
                          </td>
                          <td lang={type.lang} style={TD_STYLE}>
                            {type.text}
                          </td>
                          <td lang={ENGLISH_CONTENT_LANG} style={TD_STYLE}>
                            {el.glass || "—"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </section>
            )}

            {teleconverters.length > 0 && (
              <section style={{ marginBottom: "1rem" }}>
                <h2 style={{ fontSize: "0.95rem", fontWeight: 600, marginBottom: "0.25rem" }}>
                  {msg("nav.teleconverters")}
                </h2>
                <p style={{ fontSize: "0.8rem", color: "#ccc", lineHeight: 1.5 }}>
                  {teleconverters.map((teleconverter, index) => (
                    <span key={teleconverter.key}>
                      <span>{index > 0 && ", "}</span>
                      <Link to={`/teleconverters/${teleconverter.key}/`} style={NAV_LINK_STYLE}>
                        {teleconverter.name}
                      </Link>
                    </span>
                  ))}
                </p>
              </section>
            )}

            {hasAnalysis && (
              <section style={{ marginBottom: "1rem" }}>
                <h2 style={{ fontSize: "0.95rem", fontWeight: 600, marginBottom: "0.5rem" }}>
                  {msg("pages.lens.analysis")}
                </h2>
                <p style={{ fontSize: "0.8rem", color: "#999" }}>{msg("pages.lens.analysisNote")}</p>
              </section>
            )}
          </div>
        }
      >
        <LensVisualization initialLensKey={slug} />
      </ClientOnly>
    </>
  );
}
