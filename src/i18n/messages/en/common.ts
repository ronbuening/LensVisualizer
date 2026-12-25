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
  /* Holiday shown in the theme button in place of AUTO on its day, in capitals; keep it very short. */
  "common.holiday.newYearsDay": "NEW YEAR",
  "common.holiday.mlkDay": "MLK DAY",
  "common.holiday.presidentsDay": "PRESIDENTS",
  "common.holiday.mardiGras": "MARDI GRAS",
  "common.holiday.ashWednesday": "ASH WED",
  "common.holiday.easter": "EASTER",
  "common.holiday.independenceDay": "JULY 4",
  "common.holiday.laborDay": "LABOR DAY",
  "common.holiday.columbusDay": "COLUMBUS",
  "common.holiday.veteransDay": "VETERANS",
  "common.holiday.thanksgiving": "THANKSGIVING",
  "common.holiday.christmasEve": "CHRISTMAS EVE",
  "common.holiday.christmas": "CHRISTMAS",
  "common.holiday.newYearsEve": "NEW YEAR'S EVE",
  /* Kind of article, on its card. */
  "common.articleTag.article": "article",
  "common.articleTag.guide": "guide",
  "common.articleTag.announcement": "announcement",
  /* Notice above every page of a translation that nobody has reviewed yet. */
  "common.draft.label": "Draft translation",
  "common.draft.text":
    "This translation is a draft that has not been reviewed yet. Some of it may be wrong, and some text is still in English.",
  "common.draft.report": "Report a translation mistake on GitHub",
  "common.draft.dismiss": "Close",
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
  /* Buttons that expand and collapse a section, in capitals; keep these short. */
  "common.more": "MORE",
  "common.less": "LESS",
  /* Accessible name of a selector's list; {name} is the selector's own label. */
  "common.lensOptions": "{name} options",
  /* Error screens and the notice shown when a page's scripts do not load. */
  "common.error.rendering": "Rendering Error",
  "common.error.diagram": "Diagram Rendering Error",
  "common.error.page": "Page Error",
  "common.error.trace": "Stack trace",
  "common.error.retry": "Retry",
  "common.error.report": "Report Issue on GitHub",
  "common.error.offline": "This page's interactive features could not be loaded. You are viewing its static version.",
  "common.error.reload": "Reload",
} as const satisfies Record<`common.${string}`, Message>;
