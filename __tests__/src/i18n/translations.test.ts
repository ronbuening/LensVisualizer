import { describe, expect, it } from "vitest";
import { DEFAULT_LOCALE, LOCALES, type LocaleId } from "../../../src/i18n/locales.js";
import { en } from "../../../src/i18n/messages/en/index.js";
import { ja } from "../../../src/i18n/messages/ja/index.js";
import type { Message, Translation } from "../../../src/i18n/types.js";

/* TypeScript checks the keys. Placeholders and plural forms inside the text are checked here. */
const TRANSLATIONS: Record<Exclude<LocaleId, typeof DEFAULT_LOCALE>, Translation> = { ja };

const source: Record<string, Message> = en;

const forms = (message: Message): string[] => (typeof message === "string" ? [message] : Object.values(message));

const placeholders = (text: string): string[] =>
  [...new Set([...text.matchAll(/\{(\w+)\}/g)].map(([, name]) => name))].sort();

const pluralCategories = (locale: LocaleId) => new Intl.PluralRules(locale).resolvedOptions().pluralCategories.sort();

function pluralProblems(locale: LocaleId, messages: Readonly<Record<string, Message>>): string[] {
  const expected = pluralCategories(locale).join(", ");
  return Object.entries(messages).flatMap(([key, message]) => {
    if (typeof message === "string") return [];
    const actual = Object.keys(message).sort().join(", ");
    return actual === expected ? [] : [`${key}: has ${actual}; ${locale} needs ${expected}`];
  });
}

describe("messages", () => {
  it("gives every English plural message exactly the English plural forms", () => {
    expect(pluralProblems(DEFAULT_LOCALE, source)).toEqual([]);
  });

  it("covers every registered language", () => {
    expect([DEFAULT_LOCALE, ...Object.keys(TRANSLATIONS)].sort()).toEqual([...LOCALES].sort());
  });

  it.each(Object.entries(TRANSLATIONS) as [LocaleId, Record<string, Message>][])(
    "%s keeps every placeholder, uses its own plural forms and leaves no text empty",
    (locale, translation) => {
      const mismatched = Object.entries(translation).flatMap(([key, message]) => {
        const expected = placeholders(forms(source[key]).join());
        return forms(message)
          .filter((text) => text.trim() === "" || placeholders(text).join() !== expected.join())
          .map((text) => `${key}: "${text}" needs ${expected.map((name) => `{${name}}`).join(" ") || "text"}`);
      });
      expect(mismatched).toEqual([]);
      expect(pluralProblems(locale, translation)).toEqual([]);
    },
  );
});
