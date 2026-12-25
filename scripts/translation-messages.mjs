/** Loads the message files of `src/i18n/messages/` in plain Node, and serializes one language for the browser. */

import { existsSync, readFileSync, readdirSync } from "node:fs";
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

/** One language's one-line descriptions of the catalog; the English ones come from the catalog itself. */
export async function loadSummaries(locale) {
  registerSourceHook();
  return (await import(new URL(`../src/i18n/messages/${locale}/summaries.ts`, import.meta.url).href)).summaries;
}

/** The English of the longer descriptions, keyed and written like a translation's files. */
export async function importEnglishProse() {
  registerSourceHook();
  return (await import("../src/i18n/messages/en/prose.ts")).prose;
}

/** Where the longer descriptions of a language are: file paths from the repository root, keyed "maker.canon". */
export function proseFiles(locale) {
  const folder = `src/i18n/messages/${locale}/prose`;
  const url = new URL(`../${folder}`, import.meta.url);
  const names = existsSync(url) ? readdirSync(url, { recursive: true }) : [];
  return Object.fromEntries(
    names.flatMap((name) => {
      const [, kind, id] = name.match(/^(\w+)[\\/](.+)\.md$/) ?? [];
      /* readme.md is the generated map of a folder. */
      return kind && id !== "readme" ? [[`${kind}.${id}`, `${folder}/${kind}/${id}.md`]] : [];
    }),
  );
}

/** One language's longer descriptions, keyed "maker.canon". */
export function loadProse(locale) {
  return Object.fromEntries(
    Object.entries(proseFiles(locale)).map(([key, path]) => [
      key,
      readFileSync(new URL(`../${path}`, import.meta.url), "utf-8"),
    ]),
  );
}

/**
 * The globals of a translated page: those of every page (`site`), and those that only pages naming that `text` in the
 * route manifest need. Messages are divided the way the English ones are. `src/vite-env.d.ts` says what each holds.
 */
export async function translationGlobals(locale) {
  const messages = await loadMessages(locale);
  const { siteTerms, viewerTerms } = await loadLensTerms(locale);
  const { siteAreas } = await import("../src/i18n/messages/en/siteAreas.ts");
  const { viewerAreas } = await import("../src/i18n/messages/en/viewerAreas.ts");
  const { mapAreas } = await import("../src/i18n/messages/en/mapAreas.ts");
  const part = (areas) => Object.fromEntries(Object.entries(messages).filter(([key]) => key in areas));
  return {
    site: { __SITE_MESSAGES__: part(siteAreas), __SITE_TERMS__: siteTerms },
    viewer: { __VIEWER_MESSAGES__: part(viewerAreas), __VIEWER_TERMS__: viewerTerms },
    maps: { __MAP_MESSAGES__: part(mapAreas) },
    catalog: { __CATALOG_SUMMARIES__: await loadSummaries(locale) },
  };
}

/** The script that sets globals, which modules of `src/i18n/` read as they load. */
export function globalsScript(globals) {
  return Object.entries(globals)
    .map(([name, value]) => `globalThis.${name}=${JSON.stringify(value)};\n`)
    .join("");
}
