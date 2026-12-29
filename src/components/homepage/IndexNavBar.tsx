/**
 * IndexNavBar — compact secondary navigation beneath homepage action cards.
 *
 * Surfaces the remaining catalog and content indexes without competing with
 * the four primary homepage actions.
 */

import { Link } from "react-router";
import { TELECONVERTER_SUMMARY_LIST } from "../../utils/catalog/teleconverterSummaries.js";
import { canonicalPagePath } from "../../utils/seo/siteUrls.js";
import type { Theme } from "../../types/theme.js";
import { msg } from "../../i18n/msg.js";

interface IndexNavBarProps {
  theme: Theme;
}

/* The teleconverter section is built only once the catalog holds a published converter, so its link follows. */
const INDEX_LINKS = [
  { label: msg("nav.mounts"), to: "/mounts" },
  { label: msg("nav.formats"), to: "/formats" },
  ...(TELECONVERTER_SUMMARY_LIST.length > 0 ? [{ label: msg("nav.teleconverters"), to: "/teleconverters" }] : []),
  { label: msg("nav.patents"), to: "/patents" },
  { label: msg("nav.authors"), to: "/authors" },
  { label: msg("nav.relationships"), to: "/relationships" },
  { label: msg("nav.articles"), to: "/articles" },
];

export default function IndexNavBar({ theme: t }: IndexNavBarProps) {
  return (
    <nav
      aria-label={msg("home.indexes.label")}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "0.45rem 1rem",
        background: t.panelBg,
        border: `1px solid ${t.panelBorder}`,
        borderRadius: 7,
        padding: "0.7rem 1rem",
        marginBottom: "2.5rem",
        fontSize: "0.75rem",
      }}
    >
      <span style={{ color: t.label, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: "0.68rem" }}>
        {msg("home.indexes.heading")}
      </span>
      {INDEX_LINKS.map((item) => (
        <Link key={item.to} to={canonicalPagePath(item.to)} style={{ color: t.descLinkColor, textDecoration: "none" }}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
