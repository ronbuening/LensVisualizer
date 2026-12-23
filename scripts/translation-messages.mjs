/** Loads the message files of `src/i18n/messages/` in plain Node, and serializes one language for the browser. */

import { register } from "node:module";

let hookRegistered = false;

/** Let plain Node import the TypeScript modules of `src/`. */
export function registerSourceHook() {
  if (!hookRegistered) register("./ts-js-specifier-hook.mjs", import.meta.url);
  hookRegistered = true;
}

/** Messages of one language, keyed by message key. */
export async function loadMessages(locale) {
  registerSourceHook();
  const messages = (await import(new URL(`../src/i18n/messages/${locale}/index.ts`, import.meta.url).href))[locale];
  if (!messages) throw new Error(`src/i18n/messages/${locale}/index.ts does not export \`${locale}\``);
  return messages;
}

/** One language's wordings for lens data: `siteTerms` for any page, `viewerTerms` for the lens viewer. */
export async function loadLensTerms(locale) {
  registerSourceHook();
  return import(new URL(`../src/i18n/messages/${locale}/lensTerms.ts`, import.meta.url).href);
}

/**
 * The globals of a translated page: those of every page, and those only the lens viewer needs. Messages are divided the
 * way the English ones are. `src/vite-env.d.ts` says what each global holds.
 */
export async function translationGlobals(locale) {
  const messages = await loadMessages(locale);
  const { siteTerms, viewerTerms } = await loadLensTerms(locale);
  const { viewerAreas } = await import("../src/i18n/messages/en/viewerAreas.ts");
  const part = (viewer) =>
    Object.fromEntries(Object.entries(messages).filter(([key]) => key in viewerAreas === viewer));
  return {
    site: { __SITE_MESSAGES__: part(false), __SITE_TERMS__: siteTerms },
    viewer: { __VIEWER_MESSAGES__: part(true), __VIEWER_TERMS__: viewerTerms },
  };
}

/** The script that sets globals, which modules of `src/i18n/` read as they load. */
export function globalsScript(globals) {
  return Object.entries(globals)
    .map(([name, value]) => `globalThis.${name}=${JSON.stringify(value)};\n`)
    .join("");
}
