import type { TranslationId } from "../src/i18n/locales.js";

export { INDEXED_TRANSLATIONS, TRANSLATION_IDS, localePrefix } from "../src/i18n/locales.js";
export const SHELL_ROUTE: string;
export const VIEWER_SHELL_ROUTE: string;
/** Route patterns of the app, and those among them whose pages contain the lens viewer. */
export interface RoutePatterns {
  manifestPaths: readonly string[];
  viewerPaths: readonly string[];
}
export function localizedRoutes(routes: readonly string[], locale: TranslationId): string[];
export function allLocalizedRoutes(routes: readonly string[], options?: { indexedOnly?: boolean }): string[];
export function htmlTag(locale: TranslationId): string;
export function englishRoute(route: string): string;
export function shellRules(patterns: RoutePatterns, locale: TranslationId): string[];
export function redirectsWithShellRules(redirects: string, patterns: RoutePatterns): string;
