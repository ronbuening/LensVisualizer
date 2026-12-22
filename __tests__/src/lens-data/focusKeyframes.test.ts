import { CATALOG_CONSTRUCTION_FIXTURES } from "../optics/constructionFixtures.js";
import { describe, expect, it } from "vitest";
import { buildFixtureLens as buildLens } from "../optics/constructionFixtures.js";
import { zoomIndexToT } from "../../../src/optics/state/stationTables.js";
import { thick } from "../../../src/optics/state/layout.js";

/**
 * Data contract for explicit focus keyframes.
 *
 * The runtime interpolator reproduces each keyframe's spacing exactly. For
 * fixed focus both internal columns reproduce the sole authored thickness. The
 * synthetic interpolation cases live in optics.test.ts; this sweep proves the
 * contract holds for every keyframed prescription in the catalog.
 */

describe("focus keyframes", () => {
  it("reproduces every authored keyframe exactly through the runtime interpolation path", () => {
    const keyframed = Object.values(CATALOG_CONSTRUCTION_FIXTURES).filter((data) => data.focusPositions !== undefined);
    expect(keyframed.length).toBeGreaterThan(0);

    const mismatches: string[] = [];
    for (const data of keyframed) {
      const L = buildLens(data);
      const focusPositions = data.focusPositions!;
      const fixedFocus = L.focusRange?.kind === "fixed";

      for (const [label, authoredRange] of Object.entries(data.var ?? {})) {
        const zoomRanges = Array.isArray(authoredRange[0])
          ? (authoredRange as number[][])
          : [authoredRange as number[]];

        for (let zoomIndex = 0; zoomIndex < zoomRanges.length; zoomIndex++) {
          const zoomT = zoomIndexToT(zoomIndex, zoomRanges.length);
          for (let focusIndex = 0; focusIndex < focusPositions.length; focusIndex++) {
            const expected = zoomRanges[zoomIndex][fixedFocus ? 0 : focusIndex];
            const actual = thick(L.labelIdx[label], focusPositions[focusIndex], zoomT, L);
            if (!(Math.abs(actual - expected) <= 1e-11)) {
              mismatches.push(`${data.key}: ${label} zoom ${zoomIndex} focus ${focusIndex}: ${actual} != ${expected}`);
            }
          }
        }
      }
    }

    expect(mismatches).toEqual([]);
  });
});
