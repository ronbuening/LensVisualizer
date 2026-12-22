/**
 * msg — one interface message in the page's language.
 *
 * The language is fixed for the life of the document (or of the prerender process), so `msg` is a plain function:
 * call it anywhere on the main thread, including in module-scope constants. A worker cannot see the page's language;
 * code that runs in one returns message keys and values instead of text.
 */

import { DEFAULT_LOCALE, localeOfPath, type LocaleId } from "./locales.js";
import { en } from "./messages/en/index.js";
import type { Message, MessageArgs, MessageKey, Translation } from "./types.js";

/**
 * Bind message lookup to one language.
 *
 * @param locale - the language of `translation`
 * @param translation - that language's messages; a missing entry shows the English text
 * @returns the lookup function
 */
export function createMsg(locale: LocaleId, translation: Translation = {}) {
  const pluralRules = new Intl.PluralRules(locale);
  const englishPluralRules = new Intl.PluralRules(DEFAULT_LOCALE);

  return function msg<Key extends MessageKey>(key: Key, ...[values]: MessageArgs<Key>): string {
    const translated: Message | undefined = translation[key];
    const message: Message = translated ?? en[key];
    const lookup: Readonly<Record<string, string | number>> = values ?? {};
    let text: string;
    if (typeof message === "string") {
      text = message;
    } else {
      /* English shown inside another language's page still counts by English rules. */
      const rules = translated === undefined ? englishPluralRules : pluralRules;
      text = message[rules.select(Number(lookup.count))] ?? message.other;
    }
    return text.replace(/\{(\w+)\}/g, (placeholder, name: string) => String(lookup[name] ?? placeholder));
  };
}

/** The page's language: from the URL in the browser, from the prerender process on the server. */
export const LOCALE: LocaleId =
  typeof window === "undefined"
    ? (globalThis.__SITE_LOCALE__ ?? DEFAULT_LOCALE)
    : localeOfPath(window.location.pathname);

export const msg = createMsg(LOCALE, globalThis.__SITE_MESSAGES__);
