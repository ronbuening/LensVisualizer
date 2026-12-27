import { describe, expect, it } from "vitest";
import { loadProse } from "../../../scripts/translation-messages.mjs";
import { proseStatus, recordProse, translationStatus, updatedRecord } from "../../../scripts/translation-status.mjs";
import { parseProse } from "../../../src/i18n/catalogProse.js";
import {
  DEFAULT_LOCALE,
  INDEXED_TRANSLATIONS,
  LOCALES,
  OFFERED_TRANSLATIONS,
  type LocaleId,
  type TranslationId,
} from "../../../src/i18n/locales.js";
import { de } from "../../../src/i18n/messages/de/index.js";
import { summaries as deSummaries } from "../../../src/i18n/messages/de/summaries.js";
import deRecord from "../../../src/i18n/messages/de/translated-from.json";
import { en } from "../../../src/i18n/messages/en/index.js";
import { prose as enProse } from "../../../src/i18n/messages/en/prose.js";
import { summaries as enSummaries } from "../../../src/i18n/messages/en/summaries.js";
import { taxonomy } from "../../../src/i18n/messages/en/taxonomy.js";
import { ja } from "../../../src/i18n/messages/ja/index.js";
import { summaries as jaSummaries } from "../../../src/i18n/messages/ja/summaries.js";
import jaRecord from "../../../src/i18n/messages/ja/translated-from.json";
import { ko } from "../../../src/i18n/messages/ko/index.js";
import { summaries as koSummaries } from "../../../src/i18n/messages/ko/summaries.js";
import koRecord from "../../../src/i18n/messages/ko/translated-from.json";
import { patentJurisdiction } from "../../../src/utils/catalog/patentRecords.js";
import { IMAGE_FORMATS, LENS_MOUNTS } from "../../../src/utils/catalog/lensTaxonomy.js";
import type { Message } from "../../../src/i18n/types.js";

/* TypeScript checks the keys. Placeholders and plural forms inside the text are checked here. */
const TRANSLATIONS: Record<TranslationId, Record<string, Message>> = {
  de: { ...de, ...deSummaries },
  ja: { ...ja, ...jaSummaries },
  ko: { ...ko, ...koSummaries },
};
const RECORDS: Record<TranslationId, Record<string, Message>> = { de: deRecord, ja: jaRecord, ko: koRecord };

const source: Record<string, Message> = { ...en, ...enSummaries };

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

  it("lets search engines index only languages that readers are offered", () => {
    expect(INDEXED_TRANSLATIONS.filter((id) => !OFFERED_TRANSLATIONS.includes(id))).toEqual([]);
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

  it.each(Object.keys(TRANSLATIONS) as TranslationId[])(
    "%s records the English text behind every entry (npm run i18n:record)",
    (locale) => {
      /* Outdated entries are allowed: English may change first, and `npm run i18n:status` lists what to update. */
      expect(translationStatus(source, TRANSLATIONS[locale], RECORDS[locale]).unrecorded).toEqual([]);
    },
  );
});

describe("description files", () => {
  const shape = (file: string) => {
    const { fields, paragraphs } = parseProse(file);
    const names = Object.keys(fields).filter((name) => name !== "translatedFrom");
    return { fields: names.sort(), paragraphs: paragraphs.map((paragraph) => paragraph.trim() !== "") };
  };

  it.each(Object.keys(TRANSLATIONS) as TranslationId[])(
    "%s name the English they translate and have its fields and paragraphs",
    (locale) => {
      const files = loadProse(locale);
      const { unrecorded, outdated } = proseStatus(enProse, files);
      expect(unrecorded).toEqual([]);
      expect(Object.keys(files).filter((key) => !(key in enProse))).toEqual([]);
      /* English may gain a paragraph first; `npm run i18n:status` lists the file as outdated. */
      const current = Object.keys(files).filter((key) => !outdated.includes(key));
      for (const key of current) expect(shape(files[key]), key).toEqual(shape(enProse[key]));
    },
  );
});

describe("taxonomy messages", () => {
  it("repeat the English label of a mount, format or patent authority in the catalog", () => {
    const labels = new Map<string, string>([
      ...LENS_MOUNTS.map(({ id, label }) => [`taxonomy.mount.${id}`, label] as const),
      ...IMAGE_FORMATS.map(({ id, label }) => [`taxonomy.format.${id}`, label] as const),
      ...Object.keys(taxonomy).flatMap((key) => {
        const code = key.match(/^taxonomy\.jurisdiction\.(\w+)$/)?.[1];
        return code ? [[key, patentJurisdiction(`${code} 1234567 A`).label] as const] : [];
      }),
    ]);
    expect(Object.entries(taxonomy).filter(([key, text]) => labels.get(key) !== text)).toEqual([]);
  });
});

describe("translation records", () => {
  const english = { a: "One", b: "Two, reworded", c: { one: "{count} lens", other: "{count} lenses" }, d: "New" };
  const translation = { a: "1", b: "2", c: { other: "3" } };
  const record = { a: "One", b: "Two", removed: "Gone" };

  it("tells missing, unrecorded and outdated entries apart", () => {
    expect(translationStatus(english, translation, record)).toEqual({
      total: 4,
      missing: ["d"],
      unrecorded: ["c"],
      outdated: ["b"],
    });
  });

  it("records new entries and drops removed ones, but clears an outdated entry only when it is named", () => {
    expect(updatedRecord(english, translation, record)).toEqual({ a: "One", b: "Two", c: english.c });
    expect(updatedRecord(english, translation, record, ["b"])).toMatchObject({ b: "Two, reworded" });
    expect(() => updatedRecord(english, translation, record, ["d"])).toThrow("d");
  });

  it("tells a description that is new, current or behind its English by the fingerprint in its file", () => {
    const file = "---\nera: 1959\n---\n\nText\n";
    const recorded = recordProse(file, "English");
    expect(recorded).toMatch(/^---\ntranslatedFrom: [0-9a-f]{8}\nera: 1959\n---\n/);
    const files = { "mount.a": file, "mount.b": recorded, "mount.c": recorded };
    const sources = { "mount.a": "English", "mount.b": "English", "mount.c": "English, reworded", "mount.d": "New" };
    expect(proseStatus(sources, files)).toEqual({
      total: 4,
      missing: ["mount.d"],
      unrecorded: ["mount.a"],
      outdated: ["mount.c"],
    });
    expect(recordProse(recorded, "English, reworded")).toBe(recordProse(file, "English, reworded"));
  });
});
