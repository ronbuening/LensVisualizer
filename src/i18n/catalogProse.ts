/**
 * The longer descriptions of single makers, mounts and image formats in the page's language.
 *
 * The English is part of the catalog modules. A translation has one Markdown file for each (`messages/ja/prose/`), and a
 * page loads only its own: the route's `preload` awaits it, so the page can read it while it renders.
 */

import { loadChunkWithReload } from "../utils/chunkLoadRetry.js";
import { ENGLISH_CONTENT_LANG } from "./pageLocale.js";
import { loadPageText } from "./pageText.js";

export type CatalogProseKind = "maker" | "mount" | "format";

/** Short facts by name, such as a mount's `era`. */
type Fields = Readonly<Record<string, string | undefined>>;

interface ProseFile {
  fields: Fields;
  paragraphs: readonly string[];
}

const loaded = new Map<string, ProseFile>();

/** Read a prose file: `name: value` lines between two `---` lines, then paragraphs with an empty line between them. */
export function parseProse(file: string): ProseFile {
  const [, head, body] = file.match(/^---\n([\s\S]*?)---\n([\s\S]*)$/) ?? ["", "", file];
  const fields = [...head.matchAll(/^(\w+): (.*)$/gm)].map(([, name, value]) => [name, value]);
  return { fields: Object.fromEntries(fields), paragraphs: body.trim().split("\n\n") };
}

/** Hand over the files of a language, keyed "maker.canon". The prerender has them at hand and renders without waiting. */
export function provideProse(files: Readonly<Record<string, string>>): void {
  for (const [key, file] of Object.entries(files)) loaded.set(key, parseProse(file));
}

/** Resolves once a translated text is there, or without it where there is none and when it cannot be loaded. */
export async function loadProse(kind: CatalogProseKind, id = ""): Promise<void> {
  await loadPageText("catalog");
  const key = `${kind}.${id}`;
  const url = globalThis.__CATALOG_PROSE__?.[key];
  if (!url || loaded.has(key)) return;
  try {
    /* A deploy may have replaced the file this page names; a reload fetches the page that names the new one. */
    const file = await loadChunkWithReload(async () => {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`${url}: ${response.status}`);
      return response.text();
    });
    loaded.set(key, parseProse(file));
  } catch (error) {
    console.error("[LensVisualizer] A translated description failed to load:", error);
  }
}

/**
 * A description for display: the translation, or the English marked as such.
 *
 * @param english - the short facts of the catalog entry
 * @param text - its paragraphs, separated by empty lines
 */
export function catalogProse<English extends Fields>(
  kind: CatalogProseKind,
  id: string,
  english: English,
  text: string,
): { fields: English; paragraphs: readonly string[]; lang?: string } {
  const translation = loaded.get(`${kind}.${id}`);
  if (!translation) return { fields: english, paragraphs: text.split("\n\n"), lang: ENGLISH_CONTENT_LANG };
  return { fields: { ...english, ...translation.fields }, paragraphs: translation.paragraphs };
}
