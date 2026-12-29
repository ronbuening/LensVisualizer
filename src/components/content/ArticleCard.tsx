/**
 * ArticleCard — reusable summary card for a single article.
 *
 * Used on both the homepage (limited list) and the articles archive page.
 */

import { Link } from "react-router";
import type { Theme } from "../../types/theme.js";
import type { HomepageArticle } from "../../utils/content/homepageContent.js";
import { canonicalPagePath } from "../../utils/seo/siteUrls.js";
import { withAlpha } from "../../utils/style/styles.js";
import ArticleDateline from "./ArticleDateline.js";
import { msg } from "../../i18n/msg.js";
import { ENGLISH_CONTENT_LANG } from "../../i18n/pageLocale.js";

interface ArticleCardProps {
  article: HomepageArticle;
  theme: Theme;
}

export const TAG_COLORS: Record<string, string> = {
  guide: "#22aa77",
  article: "#5588cc",
  announcement: "#cc8844",
};

const TAG_LABELS: Record<NonNullable<HomepageArticle["tag"]>, string> = {
  article: msg("common.articleTag.article"),
  guide: msg("common.articleTag.guide"),
  announcement: msg("common.articleTag.announcement"),
};

export default function ArticleCard({ article, theme: t }: ArticleCardProps) {
  return (
    <Link
      to={canonicalPagePath(article.linkTo)}
      style={{
        display: "block",
        padding: "0.875rem 1rem",
        marginBottom: "0.5rem",
        borderRadius: 6,
        border: `1px solid ${t.panelBorder}`,
        background: t.panelBg,
        textDecoration: "none",
        transition: "border-color 0.2s",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
        <span lang={ENGLISH_CONTENT_LANG} style={{ fontSize: "0.875rem", fontWeight: 600, color: t.descLinkColor }}>
          {article.title}
        </span>
        {article.tag && (
          <span
            style={{
              fontSize: "0.6rem",
              padding: "1px 6px",
              borderRadius: 3,
              background: withAlpha(TAG_COLORS[article.tag] ?? t.toggleActiveBg, "22"),
              color: TAG_COLORS[article.tag] ?? t.toggleActiveText,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            {TAG_LABELS[article.tag]}
          </span>
        )}
      </div>
      <ArticleDateline
        publishedOn={article.date}
        lastModified={article.lastModified}
        theme={t}
        style={{ marginBottom: "0.3rem" }}
      />
      <div lang={ENGLISH_CONTENT_LANG} style={{ fontSize: "0.8rem", color: t.muted, lineHeight: 1.5 }}>
        {article.summary}
      </div>
    </Link>
  );
}
