/** Texts set one after another, joined as a language does it. */

import type { LocaleId } from "./locales.js";
import { LOCALE } from "./pageLocale.js";

/** Bind the joins to one language. */
export function createLists(locale: LocaleId) {
  const list = new Intl.ListFormat(locale, { type: "conjunction", style: "narrow" });
  const spokenList = new Intl.ListFormat(locale, { type: "conjunction", style: "long" });
  /* Chinese and Japanese set no space after a full stop. */
  const sentenceGap = /^(ja|zh)/.test(locale) ? "" : " ";
  return {
    /** Join texts for display: "a, b, c", or 「a、b、c」 in Japanese. */
    displayList: (items: readonly string[]): string => list.format(items),
    /** Join texts inside a sentence: "a, b, and c", or 「a、b、c」 in Japanese. */
    sentenceList: (items: readonly string[]): string => spokenList.format(items),
    /** Run whole sentences together, leaving out those that do not apply. */
    sentences: (parts: readonly (string | false | null | undefined)[]): string =>
      parts.filter(Boolean).join(sentenceGap),
  };
}

export const { displayList, sentenceList, sentences } = createLists(LOCALE);
