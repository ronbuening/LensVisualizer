/**
 * Teleconverter catalog — auto-registered from `*.teleconverter.ts` files under src/lens-data.
 *
 * A teleconverter is never a catalog lens: it has no route of its own and only renders mounted on a host. This
 * module pairs converters with host lenses through the single fit predicate and builds the composed prescription
 * the viewer hands to `buildLens()`. Index-style pages must use the generated summaries instead so they do not ship
 * full prescriptions.
 *
 * Hidden converters (`visible: false`) are test models: they are never offered, but a `tc` key that names one still
 * resolves, so a hand-typed URL mounts it.
 */

import { ingestTeleconverter } from "../../optics/buildLens.js";
import { attachTeleconverter, teleconverterCompatibility } from "../../optics/teleconverter.js";
import type { TeleconverterDataV2Input } from "../../types/lensDataV2.js";
import type { CanonicalLens, CanonicalTeleconverter } from "../../optics/buildLens.js";
import { catalogCollator } from "./collation.js";
import { LENS_CATALOG } from "./lensCatalog.js";
import type { LensMountId } from "./lensTaxonomy.js";
import { resolveSensorStack, sensorStackOptions } from "./sensorStackCatalog.js";
import type { ResolvedSensorStack, SensorStackOptions } from "./sensorStackCatalog.js";

export interface TeleconverterOption {
  key: string;
  name: string;
  /** Compact toggle label, e.g. "1.4×". */
  label: string;
  magnification: number;
}

/* Eagerly import every teleconverter file — the glob pattern is relative to this file, like lensCatalog.ts. An entry
 * is its file read through canonical ingest, on first read and kept, as a lens catalog entry is; the key lists read
 * the files as authored, in V2, which keep the fields they read in the same place. A converter pair is
 * composed from a host and a converter that each came through ingest here and in the lens catalog. */
const _modules = import.meta.glob<{ default: TeleconverterDataV2Input }>("../../lens-data/**/*.teleconverter.ts", {
  eager: true,
});
const AUTHORED: Record<string, TeleconverterDataV2Input> = {};
const TELECONVERTER_CATALOG: Record<string, CanonicalTeleconverter> = {};
const PATH_BY_KEY: Record<string, string> = {};
for (const [path, mod] of Object.entries(_modules)) {
  const data = mod.default;
  if (data?.key) {
    if (Object.hasOwn(PATH_BY_KEY, data.key)) {
      throw new Error(`Two teleconverter files share the key "${data.key}": ${PATH_BY_KEY[data.key]} and ${path}`);
    }
    PATH_BY_KEY[data.key] = path;
    AUTHORED[data.key] = data;
    let entry: CanonicalTeleconverter | undefined;
    Object.defineProperty(TELECONVERTER_CATALOG, data.key, {
      enumerable: true,
      get: () =>
        (entry ??= ingestTeleconverter(data, {
          path: path.replace("../../lens-data/", "src/lens-data/"),
        }).prescription),
    });
  } else {
    console.warn(`[LensVisualizer] Skipped ${path}: no "key" field in default export`);
  }
}

/* Every converter including hidden test models. Weakest first, then by display name, so toggle order is stable
 * across lenses. */
const ALL_TELECONVERTER_KEYS: string[] = Object.keys(AUTHORED).sort(
  (a, b) =>
    AUTHORED[a].magnification - AUTHORED[b].magnification ||
    catalogCollator.compare(AUTHORED[a].name, AUTHORED[b].name),
);

/* Published converters, in the same order. */
const TELECONVERTER_KEYS: string[] = ALL_TELECONVERTER_KEYS.filter((key) => AUTHORED[key].visible !== false);

/* Fit is cached per lens; option arrays are cached per lens and mounted key so callers get a stable identity. */
const NO_TELECONVERTERS: ReadonlyArray<TeleconverterOption> = [];
const FITTING_BY_LENS = new Map<string, ReadonlyArray<TeleconverterOption>>();
const OPTIONS_BY_SYSTEM = new Map<string, ReadonlyArray<TeleconverterOption>>();

/**
 * Every converter that fits a catalog lens, hidden test models included, weakest first.
 *
 * @param lensKey - catalog lens key (a configuration variant key is a lens key too)
 * @returns fitting converters; empty for unknown keys and lenses that take none
 */
function fittingTeleconverters(lensKey: string): ReadonlyArray<TeleconverterOption> {
  const cached = FITTING_BY_LENS.get(lensKey);
  if (cached) return cached;
  const host = LENS_CATALOG[lensKey];
  /* Not cached: the key may be a lens whose prescription has not been fetched yet. */
  if (!host) return NO_TELECONVERTERS;
  const fitting: TeleconverterOption[] = [];
  for (const key of ALL_TELECONVERTER_KEYS) {
    const tc = TELECONVERTER_CATALOG[key];
    if (teleconverterCompatibility(host, tc).ok) {
      fitting.push({ key, name: tc.name, label: `${tc.magnification}×`, magnification: tc.magnification });
    }
  }
  FITTING_BY_LENS.set(lensKey, fitting);
  return fitting;
}

/**
 * Converters the viewer offers for a catalog lens, weakest first.
 *
 * Hidden test models are left out unless one is the mounted converter, so a system opened from a hand-typed URL
 * can still be switched back to the bare lens.
 *
 * @param lensKey - catalog lens key (a configuration variant key is a lens key too)
 * @param mountedKey - converter currently mounted on the lens, if any
 * @returns offered converters; empty for unknown keys and lenses that take none
 */
function teleconverterOptionsForLens(
  lensKey: string,
  mountedKey: string | null = null,
): ReadonlyArray<TeleconverterOption> {
  const fitting = fittingTeleconverters(lensKey);
  if (fitting.length === 0) return NO_TELECONVERTERS;
  const mountedHiddenKey =
    mountedKey !== null &&
    TELECONVERTER_CATALOG[mountedKey]?.visible === false &&
    fitting.some((option) => option.key === mountedKey)
      ? mountedKey
      : null;
  const cacheKey = lensSystemKey(lensKey, mountedHiddenKey);
  const cached = OPTIONS_BY_SYSTEM.get(cacheKey);
  if (cached) return cached;
  const options = fitting.filter(
    (option) => TELECONVERTER_CATALOG[option.key].visible !== false || option.key === mountedHiddenKey,
  );
  OPTIONS_BY_SYSTEM.set(cacheKey, options);
  return options;
}

/**
 * Resolve a requested converter against the lens it should mount on.
 *
 * @param lensKey - catalog lens key the converter would mount on
 * @param requestedKey - converter key from the URL or prior state
 * @returns the key when that converter fits the lens (hidden test models included), otherwise null
 */
function resolveTeleconverterKey(lensKey: string, requestedKey: string | null | undefined): string | null {
  if (!requestedKey) return null;
  return fittingTeleconverters(lensKey).some((option) => option.key === requestedKey) ? requestedKey : null;
}

/**
 * Prescription for a lens with an optional converter attached.
 *
 * A converter that does not fit is ignored rather than thrown on, so stale state can never break a lens that
 * renders fine on its own. Composition is not memoized here; callers memoize around `buildLens()`.
 *
 * @param lensKey - catalog lens key
 * @param teleconverterKey - converter key, or null/undefined for the bare lens
 * @returns catalog lens data, or the composed host + converter data
 */
function resolveLensSystemData(lensKey: string, teleconverterKey: string | null | undefined): CanonicalLens {
  const host = LENS_CATALOG[lensKey];
  const resolvedKey = resolveTeleconverterKey(lensKey, teleconverterKey);
  return resolvedKey ? attachTeleconverter(host, TELECONVERTER_CATALOG[resolvedKey]) : host;
}

/** Mounts a system fits: the lens's own, or those it shares with the converter it carries. */
function lensSystemMounts(lensKey: string, teleconverterKey: string | null | undefined): readonly LensMountId[] {
  const mounts = LENS_CATALOG[lensKey]?.catalog.lensMounts ?? [];
  const resolvedKey = resolveTeleconverterKey(lensKey, teleconverterKey);
  if (!resolvedKey) return mounts;
  const shared = TELECONVERTER_CATALOG[resolvedKey].catalog.lensMounts;
  return mounts.filter((mount) => shared.includes(mount));
}

/**
 * The system a pane shows: lens, converter, then the camera stack behind them.
 *
 * The converter is composed first, on the source spacing, so the stack is resolved once, behind the whole system.
 *
 * @param lensKey - catalog lens key
 * @param teleconverterKey - converter key, or null/undefined for the bare lens
 * @param stackToken - sensor-stack selection, or null/undefined for the source prescription
 * @returns the canonical lens to build and what the selection came to
 */
function resolveCameraSystem(
  lensKey: string,
  teleconverterKey: string | null | undefined,
  stackToken: string | null | undefined,
): ResolvedSensorStack {
  const system = resolveLensSystemData(lensKey, teleconverterKey);
  if (!stackToken) return { lens: system, resolution: { status: "source" } };
  return resolveSensorStack(system, lensSystemMounts(lensKey, teleconverterKey), stackToken);
}

/** What the sensor-stack control offers for a system; null hides it. */
function sensorStackOptionsForSystem(
  lensKey: string,
  teleconverterKey: string | null | undefined,
): SensorStackOptions | null {
  if (!LENS_CATALOG[lensKey]) return null;
  return sensorStackOptions(
    resolveLensSystemData(lensKey, teleconverterKey),
    lensSystemMounts(lensKey, teleconverterKey),
  );
}

/**
 * Stable identity for a system, for keys and resets that must change when any part does.
 *
 * @param lensKey - catalog lens key
 * @param teleconverterKey - converter key, or null/undefined for the bare lens
 * @param stackToken - sensor-stack selection, or null/undefined for the source prescription
 * @returns the lens key alone, `lens+converter`, or either with `@stack`
 */
function lensSystemKey(
  lensKey: string,
  teleconverterKey: string | null | undefined,
  stackToken?: string | null,
): string {
  const system = teleconverterKey ? `${lensKey}+${teleconverterKey}` : lensKey;
  return stackToken ? `${system}@${stackToken}` : system;
}

export {
  TELECONVERTER_CATALOG,
  ALL_TELECONVERTER_KEYS,
  TELECONVERTER_KEYS,
  teleconverterOptionsForLens,
  resolveTeleconverterKey,
  resolveLensSystemData,
  resolveCameraSystem,
  sensorStackOptionsForSystem,
  lensSystemKey,
};
