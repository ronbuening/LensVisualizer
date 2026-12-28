import type { Message } from "../../types.js";

/** The pages around articles and updates; the articles and changelog entries themselves are in English. */
export const articles = {
  "articles.description":
    "{count} articles and guides about optical design, lens aberrations, and how camera lenses work.",
  "articles.heading": "All Articles",
  "articles.intro": "{count} articles and guides about optical design and lens engineering.",
  "articles.feed": "Subscribe to New Articles",
  /* Name of the introductory guide, in breadcrumbs and links back to it. */
  "articles.gettingStarted": "Getting Started",
  /* Badge on the card of a series of articles, in small capitals. */
  "articles.series": "{count}-part series",
  "articles.toc.title": "On this page",
  "articles.toc.open": "Open table of contents",
  "articles.toc.close": "Close table of contents",
  /* Button that opens the table of contents on a phone, and its text while it is open. */
  "articles.toc.show": "Contents",
  "articles.toc.hide": "Close",
  "articles.updates.description":
    "Recent Surface & Stop updates — newly added lenses and a changelog of features, fixes, and improvements, with a monthly archive of everything earlier.",
  /* {months} is the last two months, such as "December 2026 and November 2026". */
  "articles.updates.intro":
    "Changelog entries and newly added lenses from {months}. Every month also has its own archive page.",
  "articles.updates.changelog": "Changelog",
  "articles.updates.changelogFeed": "Subscribe to Changelog",
  "articles.updates.noChangelog": "No changelog entries this month.",
  "articles.updates.lenses": "Lenses Added",
  "articles.updates.noLenses": "No lenses were added this month.",
  "articles.updates.archive": "Monthly archive",
  /* {month} is a month and year. */
  "articles.updates.monthTitle": "{month} Updates",
  /* {entries} and {diagrams} are the counts below, such as "12 changelog entries". */
  "articles.updates.monthDescription":
    "Everything that changed on Surface & Stop in {month}: {entries} and {diagrams}.",
  "articles.updates.monthIntro": "{entries} and {lenses} from {month}.",
  "articles.updates.entries": { one: "{count} changelog entry", other: "{count} changelog entries" },
  "articles.updates.newLenses": { one: "{count} newly added lens", other: "{count} newly added lenses" },
  "articles.updates.newDiagrams": {
    one: "{count} newly added lens diagram",
    other: "{count} newly added lens diagrams",
  },
  "articles.updates.count": { one: "{count} update", other: "{count} updates" },
  "articles.updates.lensCount": { one: "{count} lens", other: "{count} lenses" },
  /* Kind of changelog entry, on a small badge. */
  "articles.changeType.feature": "new",
  "articles.changeType.fix": "fix",
  "articles.changeType.lens": "lens",
  "articles.changeType.improvement": "improved",
  "articles.changeType.article": "article",
} as const satisfies Record<`articles.${string}`, Message>;
