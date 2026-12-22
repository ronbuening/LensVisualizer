import type { TranslationId } from "../src/i18n/locales.js";

export { INDEXED_TRANSLATIONS, TRANSLATION_IDS, localePrefix } from "../src/i18n/locales.js";
export const SHELL_ROUTE: string;
export function localizedRoutes(routes: readonly string[], locale: TranslationId): string[];
export function allLocalizedRoutes(routes: readonly string[], options?: { indexedOnly?: boolean }): string[];
export function htmlTag(locale: TranslationId): string;
export function englishRoute(route: string): string;
export function shellRules(manifestPaths: readonly string[], locale: TranslationId): string[];
export function redirectsWithShellRules(redirects: string, manifestPaths: readonly string[]): string;
