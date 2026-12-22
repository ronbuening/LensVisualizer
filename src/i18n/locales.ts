/**
 * The languages the interface can be shown in, and how a URL path names one.
 *
 * Import-free so build scripts can load it under plain Node.
 */

export const DEFAULT_LOCALE = "en";

/** BCP 47 language ids. A translated page's path starts with its id (`/ja/mounts/`); English has no prefix. */
export const LOCALES = [DEFAULT_LOCALE, "ja"] as const;

export type LocaleId = (typeof LOCALES)[number];

export function isLocaleId(value: unknown): value is LocaleId {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** The language a pathname is in: its first segment when that names a translation, else English. */
export function localeOfPath(pathname: string): LocaleId {
  const segment = pathname.split("/")[1];
  return isLocaleId(segment) ? segment : DEFAULT_LOCALE;
}
