import { describe, expect, inject, it } from "vitest";
import { rimCutBeamReach, rimCutDenseProbe, validateRimCutBeams } from "../../../src/optics/validation.js";
import { computeAnalysisFieldGeometryAtState } from "../../../src/optics/state/fieldAdapters.js";
import {
  buildRimCutLens,
  buildTwoRimCutLens,
  buildTwoStationRimCutLens,
  buildVignettedRimCutLens,
  finiteFocusLensFile,
} from "./testLensFixtures.js";
import { buildFixtureLens, CATALOG_CONSTRUCTION_FIXTURES } from "./constructionFixtures.js";
import { getChiefRayDiagnostics, resetChiefRayDiagnostics } from "../../../src/optics/diagnostics/chiefRay.js";
import type { CanonicalLens } from "../../../src/optics/buildLens.js";
import type { LensData, RuntimeLens } from "../../../src/types/optics.js";
import { LENS_CATALOG } from "../../../src/utils/catalog/lensCatalog.js";

declare module "vitest" {
  export interface ProvidedContext {
    rimCutCorpusShard?: { index: number; count: number };
  }
}

const corpusShard = inject("rimCutCorpusShard") ?? { index: 0, count: 1 };
if (
  !Number.isInteger(corpusShard.count) ||
  corpusShard.count < 1 ||
  !Number.isInteger(corpusShard.index) ||
  corpusShard.index < 0 ||
  corpusShard.index >= corpusShard.count
) {
  throw new Error(`Invalid rim-cut corpus partition: ${JSON.stringify(corpusShard)}`);
}

/* The fixture's rear cap (R = 20, sd = 12) sits 7 mm behind a 6 mm stop; its off-axis beams reach about 10.27 mm. */
const cutRadius = (depth: number) => Math.sqrt(400 - (20 - depth) ** 2);
/** Depth of a cut on a cap of radius R that ends the cap at `radius`. */
const cutDepth = (radius: number, R = 20) => R - Math.sqrt(R ** 2 - radius ** 2);

/** Where a field falls between the screen's own fields, as a share of their spacing: 0 on one of them. */
function screenedFieldShare(L: RuntimeLens, focusT: number, fieldDeg: number): number {
  const halfField = Math.max(L.tracingHalfField, computeAnalysisFieldGeometryAtState(focusT, 0, L).halfFieldDeg);
  const spacing = halfField / (Math.max(Math.ceil(halfField / 3) + 1, 5) - 1);
  return fieldDeg / spacing - Math.floor(fieldDeg / spacing);
}

if (corpusShard.index === 0) {
  describe("rim-cut beam rule", () => {
    // Exploratory seeds must not report failed analyses, and an unsafe cut must still be rejected.
    it("does not publish provisional beam seeds as analysis chief-ray diagnostics", () => {
      const L = buildRimCutLens(0.5, "test-beam-seed-diagnostics");
      resetChiefRayDiagnostics();
      try {
        expect(validateRimCutBeams(L)).toHaveLength(1);
        expect(getChiefRayDiagnostics().size).toBe(0);
      } finally {
        resetChiefRayDiagnostics();
      }
    });

    it("refuses an inferred cut inside the beams, and accepts it once its depth is sourced", () => {
      const [reach] = rimCutBeamReach(buildRimCutLens(0.5, "test-rim-cut-inside")).cuts;
      expect(reach.cutRadius).toBeCloseTo(cutRadius(0.5), 9);
      expect(reach.reach).toBeGreaterThan(10);
      expect(validateRimCutBeams(buildRimCutLens(0.5, "test-rim-cut-inside"))).toEqual([
        expect.stringMatching(
          /^Surface "2": its inferred rim cut \(radius 4\.444 mm\) needs 0\.050 mm of clearance from the wide-open beams, which reach \d+\.\d{4} mm there at focus keyframe \d, field \d+\.\d\d°/,
        ),
      ]);
      expect(validateRimCutBeams(buildRimCutLens(0.5, "test-rim-cut-sourced", 12, "Fig. 1 land"))).toEqual([]);
      expect(rimCutBeamReach(buildRimCutLens(0.5, "test-rim-cut-sourced", 12, "Fig. 1 land")).cuts).toEqual([]);
    });

    it("asks an inferred cut to clear the beams by its margin", () => {
      /* A 2.85 mm cut (radius 10.29) clears the beams by less than 0.05 mm; a 2.95 mm one (10.45) by more. */
      const [close] = rimCutBeamReach(buildRimCutLens(2.85, "test-rim-cut-close")).cuts;
      expect(close.reach).toBeLessThan(close.cutRadius);
      expect(close.reach).toBeGreaterThan(close.cutRadius - close.margin);
      expect(validateRimCutBeams(buildRimCutLens(2.85, "test-rim-cut-close"))).toHaveLength(1);
      expect(validateRimCutBeams(buildRimCutLens(2.95, "test-rim-cut-clear"))).toEqual([]);
    });

    it("counts a ray against every cut it crosses", () => {
      /* The outer rays cross both cuts. Each cut's reach is the same beside a 0.1 mm cut on the other face, which would
       stop nearly every ray first, as beside its own depth: neither cut hides rays from the other. */
      const alone = [
        rimCutBeamReach(buildTwoRimCutLens(0.5, 0.1, "test-rim-cut-pair-rear")).cuts[0].reach,
        rimCutBeamReach(buildTwoRimCutLens(0.1, 0.5, "test-rim-cut-pair-front")).cuts[1].reach,
      ];
      const both = rimCutBeamReach(buildTwoRimCutLens(0.5, 0.5, "test-rim-cut-pair"));
      expect(both.cuts.map((cut) => cut.label)).toEqual(["2", "3"]);
      both.cuts.forEach((cut, n) => {
        expect(cut.reach).toBeGreaterThan(cut.cutRadius);
        expect(cut.reach).toBeCloseTo(alone[n], 2);
      });
      expect(validateRimCutBeams(buildTwoRimCutLens(0.5, 0.5, "test-rim-cut-pair"))).toHaveLength(2);
    });

    it("samples zoom between stations", () => {
      /* The beams clear a 0.32 mm cut (radius 11.31) at each station, but reach past it between them. */
      const zoom = rimCutBeamReach(buildTwoStationRimCutLens(0.32)).cuts[0];
      expect(zoom.at!.zoomT).toBeGreaterThan(0.05);
      expect(zoom.at!.zoomT).toBeLessThan(0.95);
      for (const station of [0, 1] as const) {
        const prime = buildTwoStationRimCutLens(0.32, station, `test-two-station-rim-cut-${station}`);
        expect(rimCutBeamReach(prime).cuts[0].reach).toBeLessThan(zoom.reach - 0.2);
        expect(validateRimCutBeams(prime)).toEqual([]);
      }
      expect(validateRimCutBeams(buildTwoStationRimCutLens(0.32))).toEqual([
        expect.stringMatching(/^Surface "3": .* at zoom 0\.\d{3}, focus keyframe 0, field /),
      ]);
    });

    it("samples focus between keyframes", () => {
      /* Focus moves the meniscus from the long station's gap to the short one's. The beams clear the 0.32 mm cut at each
       keyframe, as the station primes above show, but reach past it between them. */
      const focus = buildTwoStationRimCutLens(0.32, undefined, "test-two-keyframe-rim-cut", true);
      const [cut] = rimCutBeamReach(focus).cuts;
      expect(cut.at!.focusT).toBeGreaterThan(0.05);
      expect(cut.at!.focusT).toBeLessThan(0.95);
      expect(validateRimCutBeams(focus)).toEqual([expect.stringMatching(/^Surface "3": .* at focus 0\.\d{3}, field /)]);
    });

    it("follows a beam that vanishes between screened fields to where it does", () => {
      /* Close up, focus has moved the front window away and the meniscus back: the beam vanishes between two screened
       fields, and its reach at the cut, which grows with the field until then, peaks there at about 9.01 mm. */
      const vanishing = (rimCutDepthMm?: number) =>
        buildVignettedRimCutLens({
          rimCutDepthMm,
          stopGap: 2,
          stopCloseGap: 27,
          front: { sd: 3.5, gap: 15, closeGap: 55 },
          key: rimCutDepthMm === undefined ? "test-vanishing-beam" : "test-vanishing-beam-rim-cut",
        });
      /* A 9.6 mm cut is further from the peak than the window that refines a cut near its limit, so the screen alone
       must follow the beam there; an 8.9 mm cut is refused. */
      for (const radius of [9.6, 8.9]) {
        const L = vanishing(cutDepth(radius));
        const [cut] = rimCutBeamReach(L).cuts;
        expect(cut.at!.focusT).toBe(1);
        expect(cut.reach).toBeGreaterThan(8.95);
        const share = screenedFieldShare(vanishing(), 1, cut.at!.fieldDeg);
        expect(share).toBeGreaterThan(0.1);
        expect(share).toBeLessThan(0.9);
        expect(validateRimCutBeams(L)).toHaveLength(radius < cut.reach + cut.margin ? 1 : 0);
      }
    });

    it("follows the aperture that sets a beam's edge to where it changes", () => {
      /* A rear window takes over the top of the beam at about 7.25°: the reach at the cut rises to about 10.82 mm there
       and falls after. The screened fields either side read at most about 10.15 mm, further below the 10.78 mm cut than
       its margin and the window that refines a cut near its limit, so only the follow finds the peak. */
      const changing = (rimCutDepthMm?: number) =>
        buildVignettedRimCutLens({
          rimCutDepthMm,
          stopGap: 29,
          rear: { sd: 13.4, gap: 35 },
          meniscus: { front: 40, rear: 60, sd: 16 },
          nominalFno: 15,
          key: rimCutDepthMm === undefined ? "test-edge-change" : "test-edge-change-rim-cut",
        });
      const L = changing(cutDepth(10.78, 60));
      const [cut] = rimCutBeamReach(L).cuts;
      expect(cut.reach).toBeGreaterThan(10.8);
      const share = screenedFieldShare(changing(), 0, cut.at!.fieldDeg);
      expect(share).toBeGreaterThan(0.2);
      expect(share).toBeLessThan(0.8);
      expect(validateRimCutBeams(L)).toHaveLength(1);
    });

    it("traces the field range of the lens without its inferred cuts", () => {
      /* The 0.5 mm cut narrows the lens's own field to about 42.7°; the beams reach furthest past that, near 45°. */
      const L = buildRimCutLens(0.5, "test-rim-cut-narrowed");
      const own = Math.max(L.tracingHalfField, computeAnalysisFieldGeometryAtState(0, 0, L).halfFieldDeg);
      expect(rimCutBeamReach(L).cuts[0].at!.fieldDeg).toBeGreaterThan(own);
    });

    it("launches an uncertified fixed row from its modeled object point", () => {
      const file = finiteFocusLensFile();
      file.aperture.nominalFNumber = 8;
      file.surfaces = [
        file.surfaces[0],
        { label: "1", R: 15, d: 6, sd: 12, medium: 1 },
        { label: "2", R: 20, d: 100, sd: 12, rimCutDepthMm: 2.9 },
      ];
      delete file.gaps;
      file.focus = { range: { kind: "fixed" }, closeFocusM: 0.432 };
      const modeled = buildFixtureLens(file);
      const certified = buildFixtureLens({
        ...file,
        focus: {
          ...file.focus,
          conjugates: [
            {
              zoomStation: 0,
              keyframe: 0,
              objectDistanceMm: 325.4205203427777,
              distanceReference: "first-surface",
              source: "Synthetic source table",
            },
          ],
        },
      });
      const collimated = buildFixtureLens({ ...file, focus: { closeFocusM: 0.432 } });
      const modeledReach = rimCutBeamReach(modeled).cuts[0].reach;
      expect(modeledReach).toBeCloseTo(rimCutBeamReach(certified).cuts[0].reach, 8);
      expect(Math.abs(modeledReach - rimCutBeamReach(collimated).cuts[0].reach)).toBeGreaterThan(1e-5);
      const options = { grid: 11, fieldStep: 5, controlStep: 1 };
      const probe = rimCutDenseProbe(modeled, options);
      expect(probe.untraced).toEqual([]);
      expect(probe.focusStates).toBe(1);
      expect(probe.cuts[0].reach).toBeCloseTo(rimCutDenseProbe(certified, options).cuts[0].reach, 8);
    });

    it("refuses the cuts where a field cannot be launched, rather than passing them", () => {
      /* Measured from the image plane, a 50 mm conjugate puts the object point behind the first vertex. */
      const conjugate = {
        finiteConjugates: [
          { focusT: 1, zoomT: 0, objectDistanceMm: 50, distanceReference: "image-plane", source: "Synthetic" },
        ],
      } as Partial<LensData>;
      expect(
        validateRimCutBeams(buildRimCutLens(2.95, "test-rim-cut-object-inside", 12, undefined, conjugate)),
      ).toEqual([
        expect.stringMatching(
          /^Inferred rim cuts on "2" cannot be checked: \d+ sampled fields cannot be traced, first focus keyframe 1, field 0\.00°, which has no finite object point in front of the lens/,
        ),
      ]);
      const fisheye = {
        projection: { kind: "fisheye-equidistant", focalLengthMm: 40, fullFieldDeg: 100 },
      } as Partial<LensData>;
      expect(validateRimCutBeams(buildRimCutLens(2.95, "test-rim-cut-fisheye", 12, undefined, fisheye))).toEqual([
        expect.stringMatching(/which launches from the bounding sphere, not the object plane/),
      ]);
    });
  });
}

/** States the rule screens along one control: its 0.05 steps plus any station or keyframe off that grid. */
function screenedStates(nodes: readonly number[]): number {
  if (nodes.length < 2) return 1;
  const low = Math.min(...nodes);
  const high = Math.max(...nodes);
  const offGrid = nodes.filter((node) => Math.abs(node / 0.05 - Math.round(node / 0.05)) > 1e-6).length;
  return Math.round((high - low) / 0.05) + 1 + offGrid;
}

/**
 * The rule's cost, estimated from the catalog entry without constructing the lens: it screens every zoom × focus
 * state and traces every surface for each cut. A few long zooms take most of the corpus time, so splitting the
 * sorted keys evenly left one shard with several of them. Read against measured times, this estimate is only a
 * relative weight.
 */
function rimCutCost(lens: CanonicalLens): number {
  const cuts = lens.surfaces.filter((surface) => surface.rimCutDepthMm !== undefined).length;
  if (!cuts) return 0;
  const stations = lens.zoom?.stations.length ?? 1;
  const zooms = screenedStates(Array.from({ length: stations }, (_, k) => (stations > 1 ? k / (stations - 1) : 0)));
  return zooms * screenedStates(lens.focus.keyframes) * lens.surfaces.length * cuts;
}

/**
 * Each catalog key's shard, the same in every worker: keys with a cut go heaviest first to the least-loaded shard,
 * the rest round-robin. Whether a lens runs is still decided by its constructed data below, so a key whose entry and
 * construction disagree still runs exactly once.
 */
function rimCutShards(count: number): Map<string, number> {
  const keys = Object.keys(LENS_CATALOG).sort();
  const cost = new Map(keys.map((key) => [key, rimCutCost(LENS_CATALOG[key])]));
  const loads = Array<number>(count).fill(0);
  const shards = new Map<string, number>();
  for (const key of keys.filter((k) => cost.get(k)! > 0).sort((a, b) => cost.get(b)! - cost.get(a)!)) {
    const shard = loads.indexOf(Math.min(...loads));
    loads[shard] += cost.get(key)!;
    shards.set(key, shard);
  }
  keys.filter((key) => cost.get(key) === 0).forEach((key, index) => shards.set(key, index % count));
  return shards;
}

/* One case per lens: the rule screens every field, zoom and focus state in steps of 0.05, so a long zoom takes seconds. */
const SHARDS = rimCutShards(corpusShard.count);
const CUT_LENSES = Object.keys(CATALOG_CONSTRUCTION_FIXTURES)
  .sort()
  .filter((key) => SHARDS.get(key) === corpusShard.index)
  .map((key) => [key, CATALOG_CONSTRUCTION_FIXTURES[key]] as const)
  .filter(([, data]) => data.surfaces.some((surface) => surface.rimCutDepthMm !== undefined));

describe("rim-cut beam rule — catalog", () => {
  it.each(CUT_LENSES)(
    "%s keeps its inferred rim cuts clear of its traced beams",
    (_, data) => {
      expect(validateRimCutBeams(buildFixtureLens(data))).toEqual([]);
    },
    180_000,
  );
});
