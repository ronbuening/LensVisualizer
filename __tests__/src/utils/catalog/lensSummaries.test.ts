/**
 * Parity tests between the generated lens summaries (lensSummaries.ts, from
 * scripts/generate-build-metadata.mjs) and the runtime lens catalog
 * (lensCatalog.ts, from the eager data glob).
 *
 * The summary JSON is produced by a Node script that evaluates the same
 * `*.data.ts` modules the client glob does. If the script's field list or
 * defaults handling drifts from the runtime catalog, index-style pages would
 * silently render stale or missing metadata — these tests catch that.
 *
 * The browser's catalog is built from the same generated files instead of the
 * data files (it fetches one prescription per lens), so the generated file map
 * is held to the data files here as well.
 */

import { describe, it, expect } from "vitest";
import lensFiles from "../../../../src/generated/lens-files.json";
import type { LensDataV2Input } from "../../../../src/types/lensDataV2.js";
import {
  LENS_CATALOG,
  ALL_CATALOG_KEYS,
  CATALOG_KEYS,
  DEBUG_CATALOG_KEYS,
} from "../../../../src/utils/catalog/lensCatalog.js";
import {
  LENS_SUMMARIES,
  ALL_SUMMARY_KEYS,
  SUMMARY_KEYS,
  DEBUG_SUMMARY_KEYS,
} from "../../../../src/utils/catalog/lensSummaries.js";

describe("lensSummaries parity with lensCatalog", () => {
  it("key lists match the catalog exactly (same order)", () => {
    expect(ALL_SUMMARY_KEYS).toEqual(ALL_CATALOG_KEYS);
    expect(SUMMARY_KEYS).toEqual(CATALOG_KEYS);
    expect(DEBUG_SUMMARY_KEYS).toEqual(DEBUG_CATALOG_KEYS);
  });

  it("every summary field matches the catalog entry", () => {
    for (const key of ALL_CATALOG_KEYS) {
      const data = LENS_CATALOG[key];
      const summary = LENS_SUMMARIES[key];
      expect(summary, `${key}: missing summary`).toBeDefined();
      expect(summary.name).toBe(data.name);
      expect(summary.maker).toBe(data.maker);
      expect(summary.specs).toEqual(data.catalog.specs);
      expect(summary.focalLengthMarketing).toEqual(data.catalog.focalLengthMm?.marketing);
      /* The design focal length stands in only where there is no marketed one. */
      expect(summary.focalLengthDesign).toEqual(
        data.catalog.focalLengthMm?.marketing === undefined ? data.catalog.focalLengthMm?.design : undefined,
      );
      expect(summary.apertureMarketing).toBe(data.catalog.fNumber?.marketing);
      expect(summary.apertureDesign).toBe(data.catalog.fNumber?.design);
      expect(summary.nominalFno).toEqual(
        data.aperture.nominalFNumber ?? data.zoom?.stations.map((station) => station.nominalFNumber),
      );
      expect(summary.patentNumber).toBe(data.source.patentNumber);
      expect(summary.patentAuthors).toEqual(data.source.authors);
      expect(summary.patentAssignees).toEqual(data.source.assignees);
      expect(summary.patentYear).toBe(data.source.patentYear);
      expect(summary.lensMounts).toEqual(data.catalog.lensMounts);
      expect(summary.imageFormat).toBe(data.catalog.imageFormat);
      expect(summary.opticalConfiguration).toEqual(data.catalog.opticalConfiguration);
      expect(summary.visible).toBe(data.visible !== false);
    }
  });

  it("the generated file map names each lens's data file", () => {
    const prefix = "../../../../src/lens-data/";
    const files = Object.fromEntries(
      Object.entries(
        import.meta.glob<{ default: LensDataV2Input }>("../../../../src/lens-data/**/*.data.ts", { eager: true }),
      ).map(([path, mod]) => [mod.default.key, path.slice(prefix.length, -".data.ts".length)]),
    );
    expect(lensFiles).toEqual(files);
  });
});
