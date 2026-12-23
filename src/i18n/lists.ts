/** Lists inside a sentence, with the page language's own separator. */

import { LOCALE } from "./pageLocale.js";

const LIST = new Intl.ListFormat(LOCALE, { type: "conjunction", style: "narrow" });

/** Join texts for display: "a, b, c", or 「a、b、c」 in Japanese. */
export function displayList(items: readonly string[]): string {
  return LIST.format(items);
}
