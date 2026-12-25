/**
 * Registry of authored mount specifications.
 *
 * Each `*.mount.ts` file is listed explicitly (rather than glob-discovered) so the React bundle's import graph stays
 * predictable. Mounts without an entry are simply absent from `MOUNT_SPECS`, so the mount page renders a diagram
 * panel only when one exists — graceful and incremental as more mounts are authored.
 *
 * The browser fetches one spec per mount page. `MOUNT_SPECS[id]` is defined there only once `loadMountSpec(id)` has
 * resolved, which the `/mounts/:mountId` route does as its preload. Prerendering, tests and reports read every spec
 * synchronously instead: they import `allSpecs.ts`, which this module must never import. The spec files call
 * authoring helpers as they load, so a bundler cannot drop an unused import of one, and a single static import
 * here would put all of them back into the mount page's chunk.
 */

import type { LensMountId } from "../utils/catalog/lensTaxonomy.js";
import type { MountSpec, MountSpecInput } from "../types/mount.js";
import { normalizeMountSpec } from "../optics/mount/defaults.js";

export type MountSpecModule = { default: MountSpecInput };

/* One entry per authored mount, keyed by the `mountId` its file declares. The browser build turns each import into a
 * chunk of its own. */
const LOADERS: Partial<Record<LensMountId, () => Promise<MountSpecModule>>> = {
  "bronica-etr": () => import("./bronica-etr.mount.js"),
  "bronica-gs": () => import("./bronica-gs.mount.js"),
  "bronica-sq": () => import("./bronica-sq.mount.js"),
  "canon-ef": () => import("./canon-ef.mount.js"),
  "canon-ef-m": () => import("./canon-ef-m.mount.js"),
  "canon-ef-s": () => import("./canon-ef-s.mount.js"),
  "canon-fd": () => import("./canon-fd.mount.js"),
  "canon-fl": () => import("./canon-fl.mount.js"),
  "canon-rf": () => import("./canon-rf.mount.js"),
  "contax-rf": () => import("./contax-rf.mount.js"),
  "contax-yashica": () => import("./contax-yashica.mount.js"),
  exakta: () => import("./exakta.mount.js"),
  "fixed-lens-camera": () => import("./fixed-lens-camera.mount.js"),
  "four-thirds": () => import("./four-thirds.mount.js"),
  "fujifilm-g": () => import("./fujifilm-g.mount.js"),
  "fujifilm-x": () => import("./fujifilm-x.mount.js"),
  "hasselblad-h": () => import("./hasselblad-h.mount.js"),
  "hasselblad-v": () => import("./hasselblad-v.mount.js"),
  "hasselblad-xcd": () => import("./hasselblad-xcd.mount.js"),
  "l-mount": () => import("./l-mount.mount.js"),
  "leica-ltm": () => import("./leica-ltm.mount.js"),
  "leica-m": () => import("./leica-m.mount.js"),
  "leica-r": () => import("./leica-r.mount.js"),
  m42: () => import("./m42.mount.js"),
  "micro-four-thirds": () => import("./micro-four-thirds.mount.js"),
  "minolta-sr": () => import("./minolta-sr.mount.js"),
  "nikon-1": () => import("./nikon-1.mount.js"),
  "nikon-f": () => import("./nikon-f.mount.js"),
  "nikon-s": () => import("./nikon-s.mount.js"),
  "nikon-z": () => import("./nikon-z.mount.js"),
  "olympus-om": () => import("./olympus-om.mount.js"),
  "pentax-110": () => import("./pentax-110.mount.js"),
  "pentax-645": () => import("./pentax-645.mount.js"),
  "pentax-67": () => import("./pentax-67.mount.js"),
  "pentax-k": () => import("./pentax-k.mount.js"),
  "samsung-nx": () => import("./samsung-nx.mount.js"),
  "sigma-sa": () => import("./sigma-sa.mount.js"),
  "sony-a": () => import("./sony-a.mount.js"),
  "sony-fe": () => import("./sony-fe.mount.js"),
  "zeiss-contarex": () => import("./zeiss-contarex.mount.js"),
};

/** Ids of the mounts with an authored specification, in registry order. */
export const MOUNT_SPEC_IDS = Object.keys(LOADERS) as readonly LensMountId[];

/**
 * Normalized specs by mount id: the fetched ones in the browser, and every registered mount once `allSpecs.ts` has
 * been imported, as the server entry, tests and reports do.
 */
export const MOUNT_SPECS: Partial<Record<LensMountId, MountSpec>> = {};

/**
 * Put an authored spec into `MOUNT_SPECS` under the id it declares.
 *
 * @param input - the default export of a `*.mount.ts` file
 */
export function registerMountSpec(input: MountSpecInput): void {
  const spec = normalizeMountSpec(input);
  MOUNT_SPECS[spec.mountId] ??= spec;
}

/** True when a mount has an authored SVG specification, fetched or not. */
export function hasMountSpec(mountId: LensMountId): boolean {
  return Object.hasOwn(LOADERS, mountId);
}

const LOADING = new Map<LensMountId, Promise<void>>();

/**
 * Fetch a mount's specification so `MOUNT_SPECS` holds it.
 *
 * @param mountId - mount id from a URL; an id without a spec is skipped, since a hand-typed URL can name anything
 * @returns undefined when nothing has to be fetched, so a caller can go on synchronously; otherwise a promise that
 *   resolves once `MOUNT_SPECS[mountId]` reads the spec, and rejects when its file cannot be fetched
 */
export function loadMountSpec(mountId: string | undefined): Promise<void> | undefined {
  if (mountId === undefined || !Object.hasOwn(LOADERS, mountId)) return undefined;
  const id = mountId as LensMountId;
  if (MOUNT_SPECS[id]) return undefined;
  let loading = LOADING.get(id);
  if (!loading) {
    loading = LOADERS[id]!().then(
      (mod) => {
        LOADING.delete(id);
        registerMountSpec(mod.default);
      },
      (error: unknown) => {
        /* Forget the failure so the next request fetches again. */
        LOADING.delete(id);
        throw error;
      },
    );
    LOADING.set(id, loading);
  }
  return loading;
}
