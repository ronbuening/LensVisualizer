/**
 * Search text — the normalization and name matching shared by the catalog search and the lens picker's filter.
 *
 * Import-light on purpose: `searchCatalog.ts` builds an index of every lens, patent and author as it loads, which a
 * control that only filters the names it was handed must not pull in.
 */

import { transliterateCatalogText } from "./slugText.js";

export interface IndexedLensName {
  normalizedName: string;
  tokens: string[];
  numbers: string[];
}

/** Normalize punctuation, case, and diacritics while preserving word boundaries. */
export function normalizeSearchText(value: string): string {
  return transliterateCatalogText(value)
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

/** Preserve optical quantities before punctuation normalization loses their units and decimals. */
export function normalizeLensSearchText(value: string): string {
  return transliterateCatalogText(value)
    .toLocaleLowerCase()
    .replace(
      /(?<![\p{L}\p{N}.])(\d+(?:\.\d+)?)\s*(?:[-–—]\s*(\d+(?:\.\d+)?)\s*)?mm\b/gu,
      (_, start: string, end: string | undefined) =>
        `${Number(start)}mm${end === undefined ? "" : ` ${Number(end)}mm`}`,
    )
    .replace(
      /\bf\s*\/?\s*(\d+(?:\.\d+)?)(?:\s*[-–—]\s*(\d+(?:\.\d+)?))?/g,
      (_, start: string, end: string | undefined) => `f${Number(start)}${end === undefined ? "" : ` f${Number(end)}`}`,
    )
    .replace(/[^\p{L}\p{N}.]+/gu, " ")
    .replace(/(?<!\d)\.|\.(?!\d)/g, " ")
    .replace(/\d+(?:\.\d+)?/g, (number) => String(Number(number)))
    .trim()
    .replace(/\s+/g, " ");
}

/** A lens name normalized once, so a filter over many names does not redo it per keystroke. */
export function indexLensName(name: string): IndexedLensName {
  const normalizedName = normalizeLensSearchText(name);
  const numbers: string[] = normalizedName.match(/\d+(?:\.\d+)?/g) ?? [];
  return { normalizedName, tokens: normalizedName.split(" "), numbers };
}

/** `words` are the space-separated words of a `normalizeLensSearchText` query. */
export function matchesIndexedLens(candidate: IndexedLensName, words: readonly string[]): boolean {
  return (
    words.length > 0 &&
    words.every((word) => {
      if (/^\d+(?:\.\d+)?$/.test(word)) return candidate.numbers.includes(word);
      if (/\d/.test(word)) return candidate.tokens.includes(word);
      return candidate.normalizedName.includes(word);
    })
  );
}

/** Numbers match whole values; named ranges contribute endpoints, never inferred interior values. */
export function matchesLensSearch(candidate: string, query: string): boolean {
  return matchesIndexedLens(indexLensName(candidate), normalizeLensSearchText(query).split(" ").filter(Boolean));
}
