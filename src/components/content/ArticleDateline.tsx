/**
 * Shared article dateline for cards, series landings, and article pages.
 * Date selection stays in the pure display helper; each text run owns its element.
 */

import type { CSSProperties } from "react";
import type { Theme } from "../../types/theme.js";
import { articleUpdatedOn } from "../../utils/content/changelogHelpers.js";
import { splitMsg } from "../../i18n/splitMsg.js";
import { displayDate } from "../../i18n/dates.js";

interface ArticleDatelineProps {
  publishedOn: string;
  lastModified?: string;
  theme: Theme;
  style?: CSSProperties;
}

export default function ArticleDateline({ publishedOn, lastModified, theme: t, style }: ArticleDatelineProps) {
  const updatedOn = articleUpdatedOn(publishedOn, lastModified);
  const [beforeUpdate, afterUpdate] = splitMsg("common.updated", "date", {});

  return (
    <div style={{ fontSize: "0.7rem", color: t.label, ...style }}>
      <time dateTime={publishedOn}>{displayDate(publishedOn)}</time>
      {updatedOn && (
        <span>
          <span>{beforeUpdate}</span>
          <time dateTime={updatedOn}>{displayDate(updatedOn)}</time>
          <span>{afterUpdate}</span>
        </span>
      )}
    </div>
  );
}
