/**
 * Guards the mount registry as the browser sees it: no spec in memory until its page's route has fetched it. Kept
 * because every other reader (prerendering, the reports, the spec tests) imports `allSpecs.ts` and so never takes
 * this path.
 */

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { MOUNT_SPECS as ALL_SPECS } from "../../../src/mounts/allSpecs.js";
import type * as Registry from "../../../src/mounts/index.js";
import type { LensMountId } from "../../../src/utils/catalog/lensTaxonomy.js";

const SPEC_FILES = Object.keys(import.meta.glob("../../../src/mounts/*.mount.ts"));

const SRC = fileURLToPath(new URL("../../../src", import.meta.url));

/** Source files under a directory of `src/`, as paths relative to `src/`. Lens data is skipped: it imports no mount. */
function sourceFilesUnder(directory: string): string[] {
  return readdirSync(join(SRC, directory), { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return path === "lens-data" ? [] : sourceFilesUnder(path);
    return /\.tsx?$/.test(path) ? [path] : [];
  });
}

const SOURCE_FILES = sourceFilesUnder("");

function sourceFilesMatching(pattern: RegExp): string[] {
  return SOURCE_FILES.filter((file) => pattern.test(readFileSync(join(SRC, file), "utf8"))).sort();
}

let browser: typeof Registry;

beforeAll(async () => {
  /* A second copy of the registry that nothing has filled, as in a page that has just loaded. */
  vi.resetModules();
  browser = await import("../../../src/mounts/index.js");
});

describe("mount specs in the browser", () => {
  it("registers every spec file, under the id the file declares", () => {
    expect(Object.keys(ALL_SPECS)).toEqual([...browser.MOUNT_SPEC_IDS]);
    expect(browser.MOUNT_SPEC_IDS).toHaveLength(SPEC_FILES.length);
    for (const [mountId, spec] of Object.entries(ALL_SPECS)) expect(spec.mountId, mountId).toBe(mountId);
  });

  it("is imported whole by the server entry alone, and no spec file is imported statically", () => {
    /* Either import in browser code puts every spec back into one chunk; the bundler cannot drop them. */
    expect(sourceFilesMatching(/allSpecs\.js"/)).toEqual(["entry-server.tsx"]);
    expect(sourceFilesMatching(/from\s+"[^"]*\.mount\.js"/)).toEqual([]);
  });

  it("holds a spec only after it has been fetched, and fetches it once", async () => {
    expect(browser.MOUNT_SPECS).not.toBe(ALL_SPECS);
    expect(Object.keys(browser.MOUNT_SPECS)).toEqual([]);
    expect(browser.hasMountSpec("nikon-f")).toBe(true);

    const loading = browser.loadMountSpec("nikon-f");
    expect(loading).toBeInstanceOf(Promise);
    expect(browser.loadMountSpec("nikon-f")).toBe(loading);
    await loading;

    expect(browser.MOUNT_SPECS["nikon-f"]).toEqual(ALL_SPECS["nikon-f"]);
    expect(Object.keys(browser.MOUNT_SPECS)).toEqual(["nikon-f"]);
    /* Nothing left to fetch, so a caller goes on synchronously. */
    expect(browser.loadMountSpec("nikon-f")).toBeUndefined();
  });

  it("skips an id that has no spec", () => {
    expect(browser.loadMountSpec(undefined)).toBeUndefined();
    expect(browser.loadMountSpec("not-a-mount")).toBeUndefined();
    expect(browser.loadMountSpec("toString")).toBeUndefined();
  });

  it("fetches for each id the spec the full registry holds under it", async () => {
    await Promise.all(browser.MOUNT_SPEC_IDS.map((mountId) => browser.loadMountSpec(mountId)));
    for (const mountId of browser.MOUNT_SPEC_IDS) {
      expect(browser.MOUNT_SPECS[mountId as LensMountId], mountId).toEqual(ALL_SPECS[mountId]);
    }
  });
});
