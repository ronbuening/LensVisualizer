import type { TranslationId } from "../src/i18n/locales.js";
import type { TextPart } from "../src/i18n/pageText.js";

export { INDEXED_TRANSLATIONS, TRANSLATION_IDS, localePrefix } from "../src/i18n/locales.js";
/** Route patterns of the app, and the text of their own that some of their pages need. */
export interface RoutePatterns {
  manifestPaths: readonly string[];
  pageTexts: Readonly<Record<string, TextPart>>;
}
export function shellRoute(text?: TextPart): string;
export function shellTexts(patterns: RoutePatterns): (TextPart | undefined)[];
export function localizedRoutes(routes: readonly string[], locale: TranslationId): string[];
export function allLocalizedRoutes(routes: readonly string[], options?: { indexedOnly?: boolean }): string[];
export function htmlTag(locale: TranslationId): string;
export function englishRoute(route: string): string;
export function shellRules(patterns: RoutePatterns, locale: TranslationId): string[];
export function redirectsWithShellRules(redirects: string, patterns: RoutePatterns): string;
