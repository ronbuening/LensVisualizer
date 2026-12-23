/** Remembers, per language and device, when a reader closed the notice that the translation is a draft. */

import type { LocaleId } from "../../i18n/locales.js";

export const draftNoticeKey = (locale: LocaleId): string => `lensvis:draft-notice:${locale}`;

/** How long the notice stays closed. */
export const DRAFT_NOTICE_PAUSE_MS = 24 * 60 * 60 * 1000;

/** Milliseconds until the notice is due again: 0 when it was never closed, or long enough ago. */
export function draftNoticePause(locale: LocaleId): number {
  try {
    const closedAt = Number(localStorage.getItem(draftNoticeKey(locale)) ?? NaN);
    const passed = Date.now() - closedAt;
    /* A time in the future comes from a clock that has been set back since. */
    return passed >= 0 && passed < DRAFT_NOTICE_PAUSE_MS ? DRAFT_NOTICE_PAUSE_MS - passed : 0;
  } catch {
    /* Without storage (private mode, prerender) the notice shows on every load. */
    return 0;
  }
}

export function pauseDraftNotice(locale: LocaleId): void {
  try {
    localStorage.setItem(draftNoticeKey(locale), String(Date.now()));
  } catch {
    /* The notice still closes for this page load. */
  }
}
