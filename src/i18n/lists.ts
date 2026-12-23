/** Texts set one after another, joined as the page's language does it. */

import { LOCALE } from "./pageLocale.js";

/* Chinese and Japanese set no space after a full stop. */
const SENTENCE_GAP = /^(ja|zh)/.test(LOCALE) ? "" : " ";

const LIST = new Intl.ListFormat(LOCALE, { type: "conjunction", style: "narrow" });

/** Join texts for display: "a, b, c", or 「a、b、c」 in Japanese. */
export function displayList(items: readonly string[]): string {
  return LIST.format(items);
}

/** Run whole sentences together, leaving out those that do not apply. */
export function sentences(parts: readonly (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(SENTENCE_GAP);
}
