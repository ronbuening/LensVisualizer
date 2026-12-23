/**
 * msg — one interface message in the page's language, for text any page may show. Modules of the lens viewer import
 * `viewerMsg.ts` instead, whose English text is loaded with the viewer.
 *
 * The language is fixed for the life of the document (or of the prerender process), so `msg` is a plain function:
 * call it anywhere on the main thread, including in module-scope constants. A worker cannot see the page's language;
 * code that runs in one returns message keys and values instead of text.
 */

import { DEFAULT_LOCALE, type LocaleId } from "./locales.js";
import { siteAreas } from "./messages/en/siteAreas.js";
import { LOCALE } from "./pageLocale.js";
import type { Message, MessageArgs, MessageKey, Translation } from "./types.js";

/**
 * Bind message lookup to one language.
 *
 * @param locale - the language of `translation`
 * @param english - the English messages the function can look up
 * @param translation - that language's messages; a missing entry shows the English text
 * @returns the lookup function
 */
export function createMsg<English extends Partial<Record<MessageKey, Message>>>(
  locale: LocaleId,
  english: English,
  translation: Translation = {},
) {
  const pluralRules = new Intl.PluralRules(locale);
  const englishPluralRules = new Intl.PluralRules(DEFAULT_LOCALE);

  return function msg<Key extends MessageKey & keyof English>(key: Key, ...[values]: MessageArgs<Key>): string {
    const translated: Message | undefined = translation[key];
    const message: Message = translated ?? english[key]!;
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

export const msg = createMsg(LOCALE, siteAreas, globalThis.__SITE_MESSAGES__);
