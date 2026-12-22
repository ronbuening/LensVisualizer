/** Remembers, per language, that a reader has closed the draft-translation notice. */

import type { LocaleId } from "../../i18n/locales.js";

export const draftNoticeKey = (locale: LocaleId): string => `lensvis:draft-notice:${locale}`;

/** Whether the notice was closed on this device; false during SSR or when storage is unavailable. */
export function isDraftNoticeDismissed(locale: LocaleId): boolean {
  try {
    return localStorage.getItem(draftNoticeKey(locale)) === "dismissed";
  } catch {
    return false;
  }
}

/** Remember that the notice was closed when browser storage is available. */
export function dismissDraftNotice(locale: LocaleId): void {
  try {
    localStorage.setItem(draftNoticeKey(locale), "dismissed");
  } catch {
    /* private browsing or quota — it stays closed until the next page load */
  }
}
