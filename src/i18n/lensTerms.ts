/**
 * Spec lines and patent example labels of the lens data in the page's language.
 *
 * Lens files hold these texts in English, written freely: "16 ELEMENTS / 13 GROUPS", "DESIGN F/2.9", "f/2.8 (marketed)".
 * A translation lists wordings (`messages/ja/lensTerms.ts`), and a text is translated when every part of it is a listed
 * wording or needs no translation. Any other text stays as it is, marked as English. Nothing in a lens file refers to
 * this, so a new lens needs no entry; `npm run i18n:status` lists the most frequent texts without one.
 */

import type { PatentExample } from "../types/optics.js";
import { patentExampleSuffix } from "../utils/catalog/lensPatentMetadata.js";
import { ENGLISH_CONTENT_LANG } from "./pageLocale.js";

/** Translations by English wording, in any case, with `{1}`, `{2}` … for its numbers in order. */
export type LensTerms = Readonly<Record<string, string>>;

/** A text for display, with its language when that is not the page's. */
export interface Term {
  text: string;
  lang?: string;
}

/** Units, symbols and abbreviations, which every language writes alike. */
const SYMBOLS = new Set("f t fno efl bfl nd nf ω mm cm m x aps c dx is vr vc ois oss".split(" "));

const isSymbolic = (text: string) =>
  (text.toLowerCase().match(/\p{L}+/gu) ?? []).every((letters) => SYMBOLS.has(letters));

const NUMBER = /\d+(?:[.,]\d+)*(?:\s?[-–]\s?\d+(?:[.,]\d+)*)?/g;

/** What stands between the parts of a spec line, the strongest first. Inside parentheses it separates nothing. */
const SEPARATORS = [/(;\s)(?![^()]*\))/, /(,\s|\s[+·]\s)(?![^()]*\))/, /(\s\/\s)(?![^()]*\))/];

/** Reduce the ways of writing one wording to one: letter case, the hyphen of a compound, the multiplication sign. */
export function normalizeWording(text: string): string {
  return text
    .toLowerCase()
    .replaceAll("×", "x")
    .replace(/(?<=\p{L})-(?=\p{L})/gu, " ")
    .trim();
}

/**
 * Build the lookup of whole wordings.
 *
 * @param terms - a language's wordings
 * @param normalize - reduces a text and a listed wording to the form in which they are compared
 * @returns a function giving the translation of a text that is one listed wording, or null. `values` stand for the
 * placeholders of a text that is a wording already; other texts give the numbers in them.
 */
export function createLookup(terms: LensTerms, normalize = normalizeWording) {
  const byWording = new Map(Object.entries(terms).map(([wording, text]) => [normalize(wording), text]));
  return (text: string, values?: readonly string[]): string | null => {
    const numbers: string[] = [];
    const wording = normalize(text);
    const translation = byWording.get(
      values ? wording : wording.replace(NUMBER, (number) => `{${numbers.push(number)}}`),
    );
    return translation?.replace(/\{(\d)\}/g, (_, position) => (values ?? numbers)[Number(position) - 1]) ?? null;
  };
}

/** Set a note beside a value, in the parentheses of the language. */
export function withNote(terms: LensTerms, value: string, note: string): string {
  return terms["{value} ({note})"].replace(/\{(value|note)\}/g, (_, name) => (name === "value" ? value : note));
}

/**
 * Build the translation of spec lines.
 *
 * @param terms - a language's wordings; a key in parentheses is a note, which says what kind of value a number is
 * @returns a function giving a line's translation, or null when a part of the line is not known
 */
export function createSpecTranslation(terms: LensTerms): (spec: string) => string | null {
  const lookup = createLookup(terms);
  const notes = Object.keys(terms).flatMap((key) => key.match(/^\(([^{}()]+)\)$/)?.[1] ?? []);
  /* "patent design" before "patent", so the longer note is not cut in two. */
  const note = notes.sort((a, b) => b.length - a.length).join("|") || "(?!)";
  const noteFirst = new RegExp(`^(?<note>${note})[ :]+(?<value>.+)$`, "i");
  const noteLast = new RegExp(`^(?<value>.+?) (?:(?<note>${note})|\\((?<inside>[^()]+)\\))$`, "i");

  const plain = (text: string) => lookup(text) ?? (isSymbolic(text) ? text : null);

  function part(text: string): string | null {
    const known = plain(text);
    if (known !== null) return known;
    const found = (text.match(noteFirst) ?? text.match(noteLast))?.groups;
    if (!found) return null;
    const value = plain(found.value);
    const noted = lookup(`(${found.note ?? found.inside})`) ?? (found.inside ? insideNote(found.inside) : null);
    return value === null || noted === null ? null : withNote(terms, value, noted);
  }

  /** A note that is a value of its own: the "design F/2.87" of "F/2.8 (design F/2.87)". */
  function insideNote(text: string): string | null {
    const found = (text.match(noteFirst) ?? text.match(noteLast))?.groups;
    const value = plain(found?.value ?? text);
    if (!found?.note || value === null) return found ? null : value;
    return terms["{note} {value}"].replace("{note}", lookup(`(${found.note})`)!).replace("{value}", () => value);
  }

  /**
   * Translate a text whole or, when that wording is not listed, part by part. It is divided at its strongest separator
   * first, so "14 elements / 11 groups; 2 ED" is not cut inside a wording that names both counts. The separators are kept.
   */
  function divided(text: string, level = 0): string | null {
    const whole = part(text);
    if (whole !== null || level === SEPARATORS.length) return whole;
    const parts = text.split(SEPARATORS[level]).map((piece, at) => (at % 2 === 0 ? divided(piece, level + 1) : piece));
    return parts.includes(null) ? null : parts.join("");
  }

  return (spec) => divided(spec);
}

/** A lookup's result as a term: the English text, marked as English, when there is none. */
export function termOf(text: string, translation: string | null): Term {
  return translation === null ? { text, lang: ENGLISH_CONTENT_LANG } : { text: translation };
}

/**
 * Build the translation of patent example labels.
 *
 * @param terms - a language's wordings
 * @returns a function giving a label's translation, or null when its noun is not known
 */
export function createExampleTranslation(terms: LensTerms): (label: string) => string | null {
  const lookup = createLookup(terms);
  return (label) => {
    /* Examples are also numbered with Roman numerals and letters. */
    const [, noun, id] = label.match(/^(.+) (\d[\w-]*|[IVX]+|[A-Z])$/) ?? [];
    return noun ? lookup(`${noun} {1}`, [id]) : lookup(label);
  };
}

const TERMS: LensTerms | undefined = globalThis.__SITE_TERMS__;
const translateSpec = TERMS && createSpecTranslation(TERMS);
const translateExample = TERMS && createExampleTranslation(TERMS);

/** One spec line of a lens. */
export function specTerm(spec: string): Term {
  return termOf(spec, translateSpec?.(spec) ?? null);
}

/** The label of a patent example: "Example 2", "Table I", "Sole example". */
export function exampleTerm(label: string): Term {
  return termOf(label, translateExample?.(label) ?? null);
}

/** What follows a patent number for its example, as `patentExampleSuffix` gives it in English. */
export function exampleSuffix(example: PatentExample | undefined): Term {
  if (!example || !TERMS) return { text: patentExampleSuffix(example) };
  const { text, lang } = exampleTerm(example.id === null ? "Sole example" : example.label);
  return { text: `, ${text}`, lang };
}
