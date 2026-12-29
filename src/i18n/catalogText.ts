/**
 * The catalog's one-line descriptions of makers, mounts and image formats in the page's language.
 *
 * The catalog modules hold the English beside the longer prose, and scripts read them too, so a translation is a list
 * by slug or id (`messages/ja/summaries.ts`). It loads only with the pages the route manifest marks "catalog".
 */

import { termOf, type Term } from "./lensTerms.js";

/** What a text describes: a maker, the place a maker is based, a lens mount or an image format. */
export type CatalogTextKind = "maker" | "place" | "mount" | "format";

/** Translations by kind and id: `"maker.canon"`. */
export type CatalogSummaries = Readonly<Record<`${CatalogTextKind}.${string}`, string>>;

/** A text of the catalog for display; `english` is shown, marked as English, where there is no translation. */
export function catalogText(kind: CatalogTextKind, id: string, english: string): Term {
  return termOf(english, globalThis.__CATALOG_SUMMARIES__?.[`${kind}.${id}`] ?? null);
}
