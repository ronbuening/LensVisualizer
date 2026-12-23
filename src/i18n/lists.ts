/** Texts set one after another, joined as a language does it. */

import type { LocaleId } from "./locales.js";
import { LOCALE } from "./pageLocale.js";

/** Bind the joins to one language. */
export function createLists(locale: LocaleId) {
  const spokenList = new Intl.ListFormat(locale, { type: "conjunction", style: "long" });
  /* Chinese and Japanese set no space after a full stop or a comma, and have a comma of their own for lists. */
  const [sentenceGap, separator] = /^(ja|zh)/.test(locale) ? ["", "、"] : [" ", ", "];
  return {
    /** Join texts for display, without an "and" in any language: "a, b, c", or 「a、b、c」 in Japanese. */
    displayList: (items: readonly string[]): string => items.join(separator),
    /** Join texts inside a sentence: "a, b, and c", or 「a、b、c」 in Japanese. */
    sentenceList: (items: readonly string[]): string => spokenList.format(items),
    /** Run whole sentences together, leaving out those that do not apply. */
    sentences: (parts: readonly (string | false | null | undefined)[]): string =>
      parts.filter(Boolean).join(sentenceGap),
  };
}

export const { displayList, sentenceList, sentences } = createLists(LOCALE);
