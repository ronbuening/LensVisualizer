/** Calendar days and months as the page's language writes them. */

import { formatDisplayDate } from "../utils/content/changelogHelpers.js";
import { formatUpdateMonth } from "../utils/content/updateMonths.js";
import { DEFAULT_LOCALE } from "./locales.js";
import { LOCALE } from "./pageLocale.js";

/** An ISO day such as "2026-12-22" for display: "Dec 22, 2026", or 「2026年12月22日」 in Japanese. */
export function displayDate(iso: string): string {
  return LOCALE === DEFAULT_LOCALE ? formatDisplayDate(iso) : formatDisplayDate(iso, LOCALE);
}

/** A month such as "2026-12" for display: "December 2026", or 「2026年12月」 in Japanese. */
export function displayMonth(month: string): string {
  return LOCALE === DEFAULT_LOCALE ? formatUpdateMonth(month) : formatUpdateMonth(month, LOCALE);
}
