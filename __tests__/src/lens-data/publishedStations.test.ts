import { CATALOG_CONSTRUCTION_FIXTURES } from "../optics/constructionFixtures.js";
import { describe, expect, it } from "vitest";
import { buildFixtureLens as buildLens } from "../optics/constructionFixtures.js";
import { isV1File } from "../../../src/optics/prescription/ingestV2.js";
import { ingestLens } from "../../../src/optics/lensDataConversion.js";
import { toLensData } from "../../../src/optics/prescription/v1/toLensData.js";
import { thick } from "../../../src/optics/state/layout.js";
import {
  isOnPublishedStation,
  nearestPublishedStation,
  publishedFocusStations,
  publishedZoomStations,
} from "../../../src/optics/state/publishedStations.js";
import type { LensDataInput } from "../../../src/types/optics.js";

/* Every lens file as authored, either version. */
const AUTHORED = Object.values(
  import.meta.glob<{ default: LensDataInput }>("../../../src/lens-data/**/*.data.ts", { eager: true }),
).map(({ default: data }) => data);

/**
 * Data contract for source-published stations.
 *
 * Patent-positions mode steps only through stations the source tabulates. Dense zoom station lists usually mix source
 * rows with solved or sampled control points, so such a lens must say which is which; and every station a lens
 * publishes must land on its authored gap row. The synthetic cases live in optics/publishedStations.test.ts; this
 * sweep proves the contract for the catalog.
 */

/** Authored zoom stations above which a lens must declare its published ones. */
const MAX_UNDECLARED_ZOOM_STATIONS = 3;
/** The source path of a station's authored `published` flag, as V2 ingest records it. */
const PUBLISHED_FLAG = /^zoom\.stations\[\d+\]\.published$/;

describe("published stations", () => {
  it("requires a zoom with a dense station list to declare its source rows", () => {
    /*
     * Read from the canonical prescription. A V1 zoom answers with `publishedStations.zoom`, as its V1 view gives it; a
     * V2 zoom answers by writing `published` on its stations, which ingest records in the source paths. Focus lists
     * alone answer in neither version: `publishedStations.focus` in V1, the stations' `publishedFocus` in V2.
     */
    const undeclared = AUTHORED.flatMap((data) => {
      const isV1 = isV1File(data);
      const ingested = ingestLens(data, isV1 ? undefined : { sources: true });
      const stations = ingested.prescription.zoom?.stations.length ?? 0;
      if (stations <= MAX_UNDECLARED_ZOOM_STATIONS) return [];
      const answered = isV1
        ? toLensData(ingested).publishedStations?.zoom !== undefined
        : Object.keys(ingested.provenance.sources?.heldBy ?? {}).some((path) => PUBLISHED_FLAG.test(path));
      return answered ? [] : [`${data.key}: ${stations} zoom stations, none of them marked published or not`];
    });

    expect(undeclared).toEqual([]);
  });

  it("lands every declared station on its authored gap row", () => {
    const declared = Object.values(CATALOG_CONSTRUCTION_FIXTURES).filter(
      (data) => data.focusRange || data.publishedStations !== undefined || data.finiteConjugates !== undefined,
    );
    expect(declared.length).toBeGreaterThan(0);

    const offenders: string[] = [];
    for (const data of declared) {
      const L = buildLens(data);
      for (const zoomStation of publishedZoomStations(L)) {
        if (!Number.isFinite(zoomStation.focalLengthMm) || !Number.isFinite(zoomStation.fNumber)) {
          offenders.push(`${data.key}: zoom ${zoomStation.index} has no finite focal length or f-number`);
        }
        const focusStations = publishedFocusStations(L, zoomStation.index);
        if (L.focusRange) {
          const { index } = zoomStation;
          const published = L.isZoom ? L.source.zoom?.stations[index].publishedFocus : L.source.focus.published;
          const expected = new Set(published ?? []);
          for (const conjugate of L.source.focus.conjugates ?? []) {
            if (conjugate.zoomStation === index) expected.add(conjugate.keyframe);
          }
          expect(
            focusStations.map((station) => station.index),
            `${data.key}: published focus rows at zoom ${index}`,
          ).toEqual([...expected].sort((a, b) => a - b));
        }
        for (const focusStation of focusStations) {
          const where = `${data.key}: zoom ${zoomStation.index} focus ${focusStation.index}`;
          expect(focusStation.isInfinity, where).toBe(!L.focusRange && focusStation.index === 0);
          const snapped = nearestPublishedStation(L, zoomStation.zoomT, focusStation.focusT);
          if (snapped.zoomIndex !== zoomStation.index || snapped.focusIndex !== focusStation.index) {
            offenders.push(`${where}: snaps to zoom ${snapped.zoomIndex} focus ${snapped.focusIndex}`);
          }
          if (!isOnPublishedStation(L, zoomStation.zoomT, focusStation.focusT)) {
            offenders.push(`${where}: not recognized as a station`);
          }
          for (const [label, authoredRange] of Object.entries(data.var ?? {})) {
            const keyframes = (L.isZoom ? (authoredRange as number[][])[zoomStation.index] : authoredRange) as number[];
            const expected = keyframes[focusStation.index];
            const actual = thick(L.labelIdx[label], focusStation.focusT, zoomStation.zoomT, L);
            if (!(Math.abs(actual - expected) <= 1e-11))
              offenders.push(`${where}: gap ${label} ${actual} != ${expected}`);
          }
        }
      }
    }

    expect(offenders).toEqual([]);
  });
});
