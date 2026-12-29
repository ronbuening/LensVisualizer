/**
 * Loads the translated text that only some pages need, when a reader goes to one of them from another page.
 *
 * Modules look up messages as they load, so this has to finish before the page is imported. A page opened at its own
 * address already contains the script (`scripts/prerender.mjs`).
 */

import { loadChunkWithReload } from "../utils/chunkLoadRetry.js";

/**
 * Text kept apart from that of every page: the lens viewer's (`viewerMsg.ts`), the relationship maps' (`mapMsg.ts`) and
 * the catalog's one-line descriptions (`catalogText.ts`).
 */
export type TextPart = "viewer" | "maps" | "catalog";

const messagesOf = {
  viewer: () => globalThis.__VIEWER_MESSAGES__,
  maps: () => globalThis.__MAP_MESSAGES__,
  catalog: () => globalThis.__CATALOG_SUMMARIES__,
} satisfies Record<TextPart, () => unknown>;

const loading: Partial<Record<TextPart, Promise<void>>> = {};

function runScript(src: string): Promise<void> {
  return new Promise((done, fail) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => done();
    script.onerror = () => fail(new Error(`Could not load ${src}`));
    document.head.append(script);
  });
}

/** Resolves once a part's messages are set, or without them on an English page and when they cannot be loaded. */
export function loadPageText(part: TextPart): Promise<void> {
  if (messagesOf[part]()) return Promise.resolve();
  const attribute = `data-${part}-messages`;
  const src = document.querySelector(`script[${attribute}]`)?.getAttribute(attribute);
  if (!src) return Promise.resolve();
  /* After a deploy the page may name a script that is gone; a reload fetches the page that names the new one. If that
   * does not help, the page works in English. */
  loading[part] ??= loadChunkWithReload(() => runScript(src)).catch((error: unknown) => {
    console.error(`[LensVisualizer] The translation of the ${part} text failed to load:`, error);
  });
  return loading[part];
}
