/**
 * Loads the viewer's part of a translation when a reader goes from another page to the lens viewer.
 *
 * Modules of the viewer look up messages as they load, so this has to finish before a viewer page is imported. A page
 * opened at a viewer address already contains the script (`scripts/prerender.mjs`).
 */

import { loadChunkWithReload } from "../utils/chunkLoadRetry.js";

let loading: Promise<void> | undefined;

function runScript(src: string): Promise<void> {
  return new Promise((done, fail) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => done();
    script.onerror = () => fail(new Error(`Could not load ${src}`));
    document.head.append(script);
  });
}

/** Resolves once the viewer's messages are set, or without them on an English page and when they cannot be loaded. */
export function loadViewerText(): Promise<void> {
  if (globalThis.__VIEWER_MESSAGES__) return Promise.resolve();
  const src = document.querySelector<HTMLElement>("script[data-viewer-messages]")?.dataset.viewerMessages;
  if (!src) return Promise.resolve();
  /* After a deploy the page may name a script that is gone; a reload fetches the page that names the new one. If that
   * does not help, the viewer works in English. */
  loading ??= loadChunkWithReload(() => runScript(src)).catch((error: unknown) => {
    console.error("[LensVisualizer] The viewer's translation failed to load:", error);
  });
  return loading;
}
