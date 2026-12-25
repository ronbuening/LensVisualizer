/**
 * RecentlyViewedBar — the lenses this reader opened lately, as a strip under the index links.
 *
 * The history lives in the browser, so the prerendered page never has it and the strip appears once the app has
 * mounted. It sits below the first screen of the homepage so that its arrival moves nothing the reader is looking at.
 */

import { useState } from "react";
import { Link } from "react-router";
import { LENS_SUMMARIES } from "../../utils/catalog/lensSummaries.js";
import { clearRecentLenses, loadRecentLenses } from "../../utils/state/recentLenses.js";
import { canonicalPagePath } from "../../utils/seo/siteUrls.js";
import type { Theme } from "../../types/theme.js";
import { msg } from "../../i18n/msg.js";

interface RecentlyViewedBarProps {
  theme: Theme;
}

/** Fewer than the store keeps: a row or two of names, not a list to read through. */
const SHOWN = 5;

export default function RecentlyViewedBar({ theme: t }: RecentlyViewedBarProps) {
  const [keys, setKeys] = useState(loadRecentLenses);
  /* A lens can leave the catalog, or be hidden, after it was opened. */
  const lenses = keys.flatMap((key) => (LENS_SUMMARIES[key]?.visible ? [LENS_SUMMARIES[key]] : [])).slice(0, SHOWN);
  if (lenses.length === 0) return null;

  return (
    <nav
      aria-label={msg("home.viewed.label")}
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
        /* Pulled up under the index links, whose own bottom margin is the gap to the next section. */
        margin: "-1.75rem 0 2.5rem",
        fontSize: "0.75rem",
      }}
    >
      <span style={{ color: t.label, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: "0.68rem" }}>
        {msg("home.viewed.heading")}
      </span>
      {lenses.map((lens) => (
        <Link
          key={lens.key}
          to={canonicalPagePath(`/lens/${lens.key}`)}
          style={{ color: t.descLinkColor, textDecoration: "none" }}
        >
          {lens.name}
        </Link>
      ))}
      <button
        type="button"
        onClick={() => {
          clearRecentLenses();
          setKeys([]);
        }}
        style={{
          background: "none",
          border: "none",
          padding: 0,
          cursor: "pointer",
          font: "inherit",
          fontSize: "0.68rem",
          color: t.muted,
          textDecoration: "underline",
        }}
      >
        {msg("home.viewed.clear")}
      </button>
    </nav>
  );
}
