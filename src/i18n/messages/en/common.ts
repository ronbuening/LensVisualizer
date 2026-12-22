import type { Message } from "../../types.js";

/** Small texts shared by many pages. */
export const common = {
  /* Shown after a publication date; {date} is a date. */
  "common.updated": " (Updated: {date})",
  "common.espacenet.view": "View {patent} in Espacenet",
  "common.espacenet.link": "{patent} in Espacenet (opens in a new tab)",
  "common.citation.view": "View the cited page",
  "common.citation.link": "{title}, scan of the cited page (opens in a new tab)",
  /* Theme button. Shown in capitals in a narrow button; keep it very short. */
  "common.theme.auto": "AUTO",
  "common.theme.dark": "DARK",
  "common.theme.light": "LIGHT",
  "common.theme.cycle": "Theme: {theme}. Cycle theme",
  /* Kind of article, on its card. */
  "common.articleTag.article": "article",
  "common.articleTag.guide": "guide",
  "common.articleTag.announcement": "announcement",
  "common.noNamedInventor": "No named inventor",
  "common.noNamedAssignee": "No named assignee or applicant",
  "common.noPatentMetadata": "No patent metadata",
  /* Heads the lenses of one decade; {decade} is its first year, such as 1980. */
  "common.decade": "{decade}s",
  "common.unknownYear": "Unknown Year",
  "common.unknownMount": "Unknown Mount",
  "common.unknownFormat": "Unknown Format",
  "common.lensCount": { one: "{count} lens", other: "{count} lenses" },
  "common.patentCount": { one: "{count} patent", other: "{count} patents" },
} as const satisfies Record<`common.${string}`, Message>;
