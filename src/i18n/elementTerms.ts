/**
 * Element types of the lens data in the page's language: "Negative Meniscus", "Pos. Meniscus (1× Asph)", "Biconvex
 * Positive, convex to object". `lensTerms.ts` explains how a translation lists wordings; only the lens viewer shows
 * element types, so theirs load with it.
 */

import { createLookup, normalizeWording, termOf, withNote, type LensTerms, type Term } from "./lensTerms.js";
import { displayList } from "./lists.js";

const ABBREVIATIONS: Readonly<Record<string, string>> = {
  "neg.": "negative",
  "pos.": "positive",
  "obj.": "object",
  obj: "object",
  "img.": "image",
};

/** `normalizeWording`, with abbreviations written out and the sign in front: "Meniscus Neg." is "negative meniscus". */
function normalizeType(text: string): string {
  const words = normalizeWording(text)
    .split(/\s+/)
    .map((word) => ABBREVIATIONS[word] ?? word);
  const isSign = (word: string) => word === "positive" || word === "negative";
  return [...words.filter(isSign), ...words.filter((word) => !isSign(word))].join(" ");
}

/**
 * Build the translation of element types.
 *
 * @param terms - a language's wordings; a key in parentheses is a note beside the shape
 * @returns a function giving a type's translation, or null when a part of it is not known
 */
export function createTypeTranslation(terms: LensTerms): (type: string) => string | null {
  const lookup = createLookup(terms, normalizeType);
  return (type) => {
    const [shape, ...notes] = type.split(/\s*[(),;]\s*/).filter(Boolean);
    let translated = lookup(shape);
    if (translated === null) {
      /* "Biconvex Positive ED": the last word is a note without its parentheses. */
      const [, rest, last] = shape.match(/^(.+) (\S+)$/) ?? [];
      if (!last) return null;
      translated = lookup(rest);
      notes.unshift(last);
    }
    const translatedNotes = notes.map((note) => lookup(`(${normalizeType(note)})`));
    if (translated === null || translatedNotes.includes(null)) return null;
    return notes.length === 0 ? translated : withNote(terms, translated, displayList(translatedNotes as string[]));
  };
}

const TERMS: LensTerms | undefined = globalThis.__VIEWER_TERMS__;
const translateType = TERMS && createTypeTranslation(TERMS);
const lookup = TERMS && createLookup(TERMS);

/** The type of a lens element. */
export function elementTypeTerm(type: string): Term {
  return termOf(type, translateType?.(type) ?? null);
}

/** The label of a lens element, most often "Element" and its number. */
export function elementLabelTerm(label: string): Term {
  const id = label.match(/^Element (\S+)$/)?.[1];
  return termOf(label, (id && lookup?.("element {1}", [id])) || null);
}
