/**
 * The languages the interface can be shown in, how a URL names one, and which pages each language has.
 *
 * Import-free so build scripts can load it under plain Node.
 */

export const DEFAULT_LOCALE = "en";

/** BCP 47 language ids. A translated page's path starts with its id (`/ja/mounts/`); English has no prefix. */
export const LOCALES = [DEFAULT_LOCALE, "de", "ja", "ko"] as const;

export type LocaleId = (typeof LOCALES)[number];
export type TranslationId = Exclude<LocaleId, typeof DEFAULT_LOCALE>;

/** Every language but English. */
export const TRANSLATION_IDS: readonly TranslationId[] = LOCALES.filter((id) => id !== DEFAULT_LOCALE);

/** Languages the header links to from every page. Being listed here does not let search engines index a language. */
export const OFFERED_TRANSLATIONS: readonly TranslationId[] = ["de", "ja", "ko"];

/**
 * Languages search engines may index. A language joins once a fluent reader has reviewed its pages; until then all of
 * them are `noindex` and have no `hreflang` links. Every language here must be offered too.
 */
export const INDEXED_TRANSLATIONS: readonly TranslationId[] = [];

/**
 * Route patterns that get their own prerendered page in every language, and are indexed in an indexed language.
 *
 * A route belongs here once its main content is in the message files or needs no translation. Every other route still
 * works under a language prefix, from an empty `noindex` shell that the app fills in.
 */
export const LOCALIZED_ROUTES: readonly string[] = [
  "/",
  "/search",
  "/lenses",
  "/makers",
  "/makers/:maker",
  "/authors",
  "/patents",
  "/mounts",
  "/mounts/:mountId",
  "/formats",
  "/formats/:formatId",
  "/teleconverters",
  "/teleconverters/:teleconverterKey",
  "/relationships",
  "/relationships/universal",
];

export function isLocaleId(value: unknown): value is LocaleId {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** The language a pathname is in: its first segment when that names a translation, else English. */
export function localeOfPath(pathname: string): LocaleId {
  const segment = pathname.split("/")[1];
  return isLocaleId(segment) ? segment : DEFAULT_LOCALE;
}

/** What a language puts in front of a route: `/ja`, or nothing for English. */
export function localePrefix(locale: LocaleId): string {
  return locale === DEFAULT_LOCALE ? "" : `/${locale}`;
}

/** A pathname without its language prefix, so both languages of a page give the same route. */
export function routeOfPath(pathname: string): string {
  return pathname.slice(localePrefix(localeOfPath(pathname)).length) || "/";
}

const routeSegments = (route: string): string[] => route.split("/").filter(Boolean);

/** Whether a concrete route, with or without its trailing slash, has its own page in every language. */
export function isLocalizedRoute(route: string): boolean {
  const segments = routeSegments(route);
  return LOCALIZED_ROUTES.some((pattern) => {
    const expected = routeSegments(pattern);
    return (
      expected.length === segments.length &&
      expected.every((segment, index) => segment.startsWith(":") || segment === segments[index])
    );
  });
}

/**
 * The languages search engines may index a route in.
 *
 * @param route - path without a language prefix
 * @param indexed - reviewed translations; a parameter for tests
 */
export function indexedLocalesOfRoute(
  route: string,
  indexed: readonly TranslationId[] = INDEXED_TRANSLATIONS,
): readonly LocaleId[] {
  return isLocalizedRoute(route) ? [DEFAULT_LOCALE, ...indexed] : [DEFAULT_LOCALE];
}
