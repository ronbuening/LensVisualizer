/** The language of this page, fixed for the life of the document or of the prerender process. */

import { DEFAULT_LOCALE, localeOfPath, localePrefix, type LocaleId } from "./locales.js";

/** From the URL in the browser, from `globalThis.__SITE_LOCALE__` while prerendering. */
export const LOCALE: LocaleId =
  typeof window === "undefined"
    ? (globalThis.__SITE_LOCALE__ ?? DEFAULT_LOCALE)
    : localeOfPath(window.location.pathname);

/** Router basename. It ends in a slash so that a link to `/` is `/ja/`, not the redirecting `/ja`. */
export const BASENAME = `${localePrefix(LOCALE)}/`;

/** `lang` for text that exists only in English, such as article titles: unset on English pages. */
export const ENGLISH_CONTENT_LANG = LOCALE === DEFAULT_LOCALE ? undefined : DEFAULT_LOCALE;
