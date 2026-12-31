/**
 * SeriesCard — card representing a multi-article series in the archive.
 *
 * Shows the same series dateline as the homepage, with links to members
 * in reading order below the landing entry.
 */

import { Link } from "react-router";
import type { Theme } from "../../types/theme.js";
import type { HomepageArticle } from "../../utils/content/homepageContent.js";
import { canonicalPagePath } from "../../utils/seo/siteUrls.js";
import { withAlpha } from "../../utils/style/styles.js";
import { msg } from "../../i18n/msg.js";
import { ENGLISH_CONTENT_LANG } from "../../i18n/pageLocale.js";
import ArticleDateline from "./ArticleDateline.js";

interface SeriesCardProps {
  article: HomepageArticle;
  members: HomepageArticle[];
  theme: Theme;
}

export default function SeriesCard({ article: landing, members, theme: t }: SeriesCardProps) {
  const otherMembers = members.filter((m) => m.slug !== landing.slug);

  return (
    <div
      style={{
        padding: "0.875rem 1rem",
        marginBottom: "0.5rem",
        borderRadius: 6,
        border: `1px solid ${t.panelBorder}`,
        background: t.panelBg,
      }}
    >
      <Link to={canonicalPagePath(landing.linkTo)} style={{ textDecoration: "none", display: "block" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
          <span lang={ENGLISH_CONTENT_LANG} style={{ fontSize: "0.875rem", fontWeight: 600, color: t.descLinkColor }}>
            {landing.title}
          </span>
          <span
            style={{
              fontSize: "0.6rem",
              padding: "1px 6px",
              borderRadius: 3,
              background: withAlpha(t.toggleActiveBg, "22"),
              color: t.toggleActiveText,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            {msg("articles.series", { count: members.length })}
          </span>
        </div>
        <ArticleDateline
          publishedOn={landing.date}
          lastModified={landing.lastModified}
          theme={t}
          style={{ marginBottom: "0.3rem" }}
        />
        <div lang={ENGLISH_CONTENT_LANG} style={{ fontSize: "0.8rem", color: t.muted, lineHeight: 1.5 }}>
          {landing.summary}
        </div>
      </Link>

      {otherMembers.length > 0 && (
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: "0.75rem 0 0",
            borderTop: `1px solid ${t.panelBorder}`,
            paddingTop: "0.6rem",
          }}
        >
          {otherMembers.map((m) => (
            <li key={m.slug} style={{ margin: "0.2rem 0" }}>
              <Link
                to={canonicalPagePath(m.linkTo)}
                style={{
                  fontSize: "0.75rem",
                  color: t.descLinkColor,
                  textDecoration: "none",
                  display: "flex",
                  gap: "0.4rem",
                }}
              >
                <span style={{ color: t.label, minWidth: "1.4rem" }}>{m.seriesOrder ?? ""}</span>
                <span lang={ENGLISH_CONTENT_LANG}>{m.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
