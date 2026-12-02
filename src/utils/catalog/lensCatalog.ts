/**
 * Lens catalog — auto-registered from nested lens-data data files
 *
 * The key lists are complete everywhere. Prescriptions are not: the browser fetches one data file per lens, so there
 * `LENS_CATALOG[key]` is defined only once `loadLenses` has resolved for that key. Routes load the lenses they name
 * before they render and the viewer loads a lens before it switches to it, so state never names an unloaded lens.
 * Prerendering, tests, reports and benchmarks import every file up front and read the whole catalog synchronously.
 */

import { ingestLens } from "../../optics/buildLens.js";
import { loadChunkWithReload } from "../chunkLoadRetry.js";
import type { LensDataV2Input } from "../../types/lensDataV2.js";
import type { CanonicalLens } from "../../optics/buildLens.js";
import type { LensData } from "../../types/optics.js";
import { catalogCollator } from "./collation.js";
import type { LensSummary } from "./lensSummaries.js";

export interface OpticalConfigurationOption {
  key: string;
  label: string;
  order: number;
}

type LensModule = { default: LensDataV2Input };

const DATA_DIR = "../../lens-data/";

/* Every data file, imported up front — Vite resolves the glob at build time. The condition is a build-time
 * constant that is false in the browser build, so the files drop out of it and are fetched through LOADERS. */
const EAGER_MODULES =
  import.meta.env.SSR || import.meta.env.MODE === "test"
    ? import.meta.glob<LensModule>("../../lens-data/**/*.data.ts", { eager: true })
    : null;

/* One code-split chunk per data file. */
const LOADERS = import.meta.glob<LensModule>("../../lens-data/**/*.data.ts");

/* The generated metadata the browser lists the catalog from. Read through globs, which are empty where
 * src/generated/ has not been written: only the browser branch below reads them, and the CI jobs that run without
 * generated files (.github/workflows/quality.yml) import this module. */
const GENERATED_FILES = import.meta.glob<Record<string, string>>("../../generated/lens-files.json", {
  eager: true,
  import: "default",
});
const GENERATED_SUMMARIES = import.meta.glob<LensSummary[]>("../../generated/lens-summaries.json", {
  eager: true,
  import: "default",
});

/** The fields the key lists read. V2 files keep them where V1 does, but for `catalog.opticalConfiguration`. */
type LensIdentity = Pick<LensData, "key" | "name" | "visible" | "maker" | "opticalConfiguration">;

function identityOfFile(data: LensDataV2Input): LensIdentity {
  const opticalConfiguration = data.catalog?.opticalConfiguration;
  return { key: data.key, name: data.name, visible: data.visible, maker: data.maker, opticalConfiguration };
}

/* A catalog entry is a data file read through canonical ingest, with schema defaults applied to its canonical
 * prescription. Ingest runs the first time an entry is read and the entry is kept, so a page pays only for the
 * lenses it shows and every read of a key returns the same object, which caches key on. */
const INPUTS: Record<string, LensDataV2Input> = {};
const LENS_CATALOG: Record<string, CanonicalLens> = {};

function registerLens(data: LensDataV2Input, path: string): void {
  INPUTS[data.key] = data;
  let entry: CanonicalLens | undefined;
  Object.defineProperty(LENS_CATALOG, data.key, {
    enumerable: true,
    get: () => (entry ??= ingestLens(data, { path: path.replace(DATA_DIR, "src/lens-data/") }).prescription),
  });
}

/* Identity fields and data file of every lens, by key. With the files imported they are read from the files as
 * authored, in V2; in the browser they come from the generated summaries and file map, which a parity test holds to
 * the files. A file is named by its path under src/lens-data without the `.data.ts` suffix. */
const AUTHORED: Record<string, LensIdentity> = {};
const FILE_BY_KEY: Record<string, string> = {};
if (EAGER_MODULES) {
  for (const [path, mod] of Object.entries(EAGER_MODULES)) {
    const data = mod.default;
    if (data?.key) {
      if (Object.hasOwn(FILE_BY_KEY, data.key)) {
        throw new Error(
          `Two lens-data files share the key "${data.key}": ${DATA_DIR}${FILE_BY_KEY[data.key]}.data.ts and ${path}`,
        );
      }
      FILE_BY_KEY[data.key] = path.slice(DATA_DIR.length, -".data.ts".length);
      AUTHORED[data.key] = identityOfFile(data);
      registerLens(data, path);
    } else {
      console.warn(`[LensVisualizer] Skipped ${path}: no "key" field in default export`);
    }
  }
} else {
  const [files] = Object.values(GENERATED_FILES);
  const [summaries] = Object.values(GENERATED_SUMMARIES);
  if (!files || !summaries) throw new Error("src/generated/ is missing; run `npm run generate:metadata`");
  Object.assign(FILE_BY_KEY, files);
  for (const { key, name, maker, visible, opticalConfiguration } of summaries) {
    AUTHORED[key] = { key, name, maker, visible, opticalConfiguration };
  }
}

/** Whether a key's prescription is in memory, so `LENS_CATALOG[key]` reads it. */
function isLensLoaded(key: string): boolean {
  return Object.hasOwn(LENS_CATALOG, key);
}

const LOADING = new Map<string, Promise<void>>();

function loadLens(key: string): Promise<void> | undefined {
  if (isLensLoaded(key) || !Object.hasOwn(FILE_BY_KEY, key)) return undefined;
  const path = `${DATA_DIR}${FILE_BY_KEY[key]}.data.ts`;
  const loader = LOADERS[path];
  if (!loader) return undefined;
  let loading = LOADING.get(key);
  if (!loading) {
    loading = loadChunkWithReload(loader).then(
      (mod) => {
        LOADING.delete(key);
        if (!isLensLoaded(key)) registerLens(mod.default, path);
      },
      (error: unknown) => {
        /* Forget the failure so the next request fetches again. */
        LOADING.delete(key);
        throw error;
      },
    );
    LOADING.set(key, loading);
  }
  return loading;
}

/**
 * Fetch the prescriptions of catalog lenses that are not in memory yet.
 *
 * @param keys - lens keys; a key the catalog does not hold is skipped, since a hand-typed URL can name anything
 * @returns undefined when nothing has to be fetched, so a caller can go on synchronously; otherwise a promise that
 *   resolves once every key reads from `LENS_CATALOG`, and rejects when a file cannot be fetched
 */
function loadLenses(keys: readonly string[]): Promise<void> | undefined {
  const loading = keys.map(loadLens).filter((load) => load !== undefined);
  return loading.length > 0 ? Promise.all(loading).then(() => undefined) : undefined;
}

function sortLensKeysByName(keys: string[]): string[] {
  return keys.sort((a, b) => catalogCollator.compare(AUTHORED[a].name, AUTHORED[b].name));
}

/** A key's identity fields, read without ingesting the lens; an entry added at run time is read as it is. */
function identityOf(key: string): LensIdentity | undefined {
  const authored = AUTHORED[key];
  if (authored) return authored;
  const lens = LENS_CATALOG[key];
  return lens ? { ...lens, opticalConfiguration: lens.catalog.opticalConfiguration } : undefined;
}

/** A catalog key's display name, read from its file as authored, so a list of names ingests no lens. */
function lensNameForKey(key: string): string {
  return identityOf(key)?.name ?? key;
}

function isDebugLensKey(key: string): boolean {
  const data = identityOf(key)!;
  if (data.visible === false && data.opticalConfiguration !== undefined) return false;
  return (
    data.visible === false ||
    key.startsWith("reference-") ||
    data.maker === "Reference" ||
    data.name.startsWith("REFERENCE ")
  );
}

/* All lenses sorted alphabetically by display name, including hidden fixtures. */
const ALL_CATALOG_KEYS: string[] = sortLensKeysByName(Object.keys(AUTHORED));

/* Visible lenses sorted alphabetically by display name */
const CATALOG_KEYS: string[] = ALL_CATALOG_KEYS.filter((k) => AUTHORED[k].visible !== false).sort((a, b) =>
  catalogCollator.compare(AUTHORED[a].name, AUTHORED[b].name),
);

/* Debug/reference lenses sorted alphabetically by display name. */
const DEBUG_CATALOG_KEYS: string[] = ALL_CATALOG_KEYS.filter(isDebugLensKey);

/* Lenses the public site shows, with their optical configurations; hidden fixtures and withheld lenses stay out. */
const PUBLIC_CATALOG_KEYS: string[] = ALL_CATALOG_KEYS.filter((key) => !isDebugLensKey(key));

const OPTICAL_CONFIGURATION_OPTIONS_BY_GROUP = new Map<string, OpticalConfigurationOption[]>();
for (const key of ALL_CATALOG_KEYS) {
  const config = AUTHORED[key].opticalConfiguration;
  if (!config) continue;
  const options = OPTICAL_CONFIGURATION_OPTIONS_BY_GROUP.get(config.groupKey) ?? [];
  options.push({ key, label: config.label, order: config.order });
  OPTICAL_CONFIGURATION_OPTIONS_BY_GROUP.set(config.groupKey, options);
}
for (const options of OPTICAL_CONFIGURATION_OPTIONS_BY_GROUP.values()) {
  options.sort(
    (a, b) => a.order - b.order || catalogCollator.compare(a.label, b.label) || catalogCollator.compare(a.key, b.key),
  );
}

/** Ordered alternate prescriptions available for the supplied catalog key. */
function opticalConfigurationOptionsForKey(key: string): ReadonlyArray<OpticalConfigurationOption> {
  const groupKey = identityOf(key)?.opticalConfiguration?.groupKey;
  if (!groupKey) return [];
  return OPTICAL_CONFIGURATION_OPTIONS_BY_GROUP.get(groupKey) ?? [];
}

/** Resolve a requested configuration within the canonical lens's group. */
function resolveOpticalConfigurationKey(key: string, requestedKey: string | undefined): string {
  if (!requestedKey) return key;
  return opticalConfigurationOptionsForKey(key).some((option) => option.key === requestedKey) ? requestedKey : key;
}

/** Visible catalog keys plus hidden prescriptions belonging to their configuration groups. */
function catalogKeysWithOpticalConfigurations(keys: readonly string[]): string[] {
  const expanded = new Set(keys);
  for (const key of keys) {
    for (const option of opticalConfigurationOptionsForKey(key)) expanded.add(option.key);
  }
  return sortLensKeysByName([...expanded]);
}

const COMPARISON_CATALOG_KEYS = catalogKeysWithOpticalConfigurations(CATALOG_KEYS);

/**
 * Fetch what the viewer reads when it shows these lenses: each prescription, and the alternates of its
 * configuration group, which the viewer switches between without a fetch.
 *
 * @param keys - lens keys from a route or a selector; undefined and unknown keys are skipped
 * @returns as `loadLenses`
 */
function loadViewerLenses(keys: ReadonlyArray<string | undefined>): Promise<void> | undefined {
  const known = keys.filter((key): key is string => key !== undefined && identityOf(key) !== undefined);
  return loadLenses(catalogKeysWithOpticalConfigurations(known));
}

/* Analysis markdown is code-split: the non-eager glob maps each file to a
 * dynamic importer, so ~10 MB of prose is fetched per lens on demand instead
 * of shipping inside the main bundle. */
const _mdLoaders = import.meta.glob<string>("../../lens-data/**/*.analysis.md", {
  query: "?raw",
  import: "default",
});
/* Keyed like FILE_BY_KEY: a lens's notes sit beside its data file under the same name. */
const MD_LOADER_BY_FILE: Record<string, () => Promise<string>> = {};
for (const [path, loader] of Object.entries(_mdLoaders)) {
  MD_LOADER_BY_FILE[path.slice(DATA_DIR.length, -".analysis.md".length)] = loader;
}

function mdLoaderForKey(key: string): (() => Promise<string>) | undefined {
  return Object.hasOwn(FILE_BY_KEY, key) ? MD_LOADER_BY_FILE[FILE_BY_KEY[key]] : undefined;
}

/**
 * Whether a lens key has a companion `.analysis.md` file.
 *
 * Synchronous (the glob's key set is known at build time), so SSR and the
 * prerender pass can gate analysis sections without loading the content.
 */
function hasMdForKey(key: string): boolean {
  return mdLoaderForKey(key) !== undefined;
}

const MD_CACHE = new Map<string, string>();

/**
 * Return the already-fetched markdown for a lens key, or null when it has
 * not been loaded (or does not exist). Lets the UI render instantly when
 * revisiting a lens without an async round trip.
 */
function cachedMdForKey(key: string): string | null {
  return MD_CACHE.get(key) ?? null;
}

/**
 * Fetch the raw markdown analysis content for a lens key.
 *
 * @returns the markdown string, or null when the lens has no analysis file
 */
async function loadMdForKey(key: string): Promise<string | null> {
  const loader = mdLoaderForKey(key);
  if (!loader) return null;
  const cached = MD_CACHE.get(key);
  if (cached !== undefined) return cached;
  const raw = await loadChunkWithReload(loader);
  MD_CACHE.set(key, raw);
  return raw;
}

/* Recent-lens lists and other index-page metadata live in lensSummaries.ts,
 * which non-viewer pages use so they don't pull the full prescription data. */

export {
  LENS_CATALOG,
  isLensLoaded,
  loadLenses,
  loadViewerLenses,
  lensNameForKey,
  ALL_CATALOG_KEYS,
  CATALOG_KEYS,
  COMPARISON_CATALOG_KEYS,
  DEBUG_CATALOG_KEYS,
  PUBLIC_CATALOG_KEYS,
  isDebugLensKey,
  opticalConfigurationOptionsForKey,
  resolveOpticalConfigurationKey,
  catalogKeysWithOpticalConfigurations,
  hasMdForKey,
  cachedMdForKey,
  loadMdForKey,
};

/** Independent authored V2 input of a loaded lens, without canonical defaults or runtime reconstruction. */
export function authoredInputForKey(key: string): LensDataV2Input | undefined {
  return Object.hasOwn(INPUTS, key) ? structuredClone(INPUTS[key]) : undefined;
}

/** Authored input for a loaded PUBLIC_CATALOG_KEYS lens; undefined for hidden fixtures, withheld lenses and unknown keys. */
export function publicAuthoredInputForKey(key: string): LensDataV2Input | undefined {
  return Object.hasOwn(INPUTS, key) && !isDebugLensKey(key) ? authoredInputForKey(key) : undefined;
}
