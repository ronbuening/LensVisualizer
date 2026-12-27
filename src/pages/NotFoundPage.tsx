/**
 * 404 page — catch-all for unmatched routes.
 */

import { Link } from "react-router";
import SEOHead from "../components/SEOHead.js";
import StaticPageShell from "../components/layout/StaticPageShell.js";
import { SITE_NAME } from "../utils/catalog/lensMetadata.js";
import { msg } from "../i18n/msg.js";

export default function NotFoundPage() {
  return (
    <StaticPageShell
      breadcrumbs={[{ label: msg("nav.home"), to: "/" }]}
      seo={
        <SEOHead
          title={`${msg("pages.notFound.title")} — ${SITE_NAME}`}
          description={msg("pages.notFound.text")}
          robots="noindex,follow"
        />
      }
    >
      {({ theme: t }) => (
        <div style={{ padding: "4rem 0", textAlign: "center" }}>
          <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>404</h1>
          <p style={{ marginBottom: "2rem", color: t.muted }}>{msg("pages.notFound.text")}</p>
          <Link to="/" style={{ color: t.descLinkColor }}>
            {msg("pages.notFound.home")}
          </Link>
          <span style={{ margin: "0 1rem", color: t.label }}>|</span>
          <Link to="/lenses/" style={{ color: t.descLinkColor }}>
            {msg("pages.notFound.lenses")}
          </Link>
        </div>
      )}
    </StaticPageShell>
  );
}
