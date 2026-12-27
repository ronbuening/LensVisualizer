import { constructionFixtureData } from "../optics/constructionFixtures.js";
import { describe, it, expect } from "vitest";
import {
  computeFocusPair,
  comparisonFocusAfterZoom,
  computeAperturePair,
  computeZoomPair,
  computeMovementPair,
  formatSharedFocusDist,
  sharedFNumber,
  snapToCommon,
} from "../../../src/comparison/comparisonSliders.js";
import { focusDistanceAt } from "../../../src/optics/state/focusDistance.js";
import type { RuntimeLens } from "../../../src/types/optics.js";

import {
  build,
  buildVariableStopGapLens,
  buildSimplePositiveElementLens,
  zoomSmallestApertureFile,
} from "../optics/testLensFixtures.js";

/* ── Mock lens objects (only the fields these functions use) ── */
const focusData = constructionFixtureData(buildVariableStopGapLens([1, 2]));
const lensA = build({ ...focusData, closeFocusM: 0.45, nominalFno: 1, maxFstop: 16 });
const lensB = build({ ...focusData, closeFocusM: 0.9, nominalFno: 1.93, maxFstop: 16 });

describe("computeFocusPair", () => {
  const finite: RuntimeLens = { ...lensA, closeFocusM: 0.3, focusRange: { kind: "finite", farFocusM: 0.6 } };
  const fixed: RuntimeLens = { ...buildSimplePositiveElementLens(), closeFocusM: 0.25, focusRange: { kind: "fixed" } };

  it("requests a reciprocal distance for finite panes and holds the fixed pane at its own distance", () => {
    const pair = computeFocusPair(0.5, finite, fixed);
    expect(formatSharedFocusDist(0, pair.minCloseFocus, pair.farFocusM)).toBe("60 cm");
    expect(formatSharedFocusDist(0.5, pair.minCloseFocus, pair.farFocusM)).toBe("40 cm");
    expect(pair.focusA).toBeCloseTo(0.5, 12);
    expect(pair.focusB).toBe(0);
    expect(focusDistanceAt(pair.focusB, fixed)).toBe(0.25);
    expect(computeFocusPair(1, finite, fixed).focusA).toBe(1);
  });

  it("clamps a finite pane at either endpoint when comparing with an infinity lens", () => {
    const far = computeFocusPair(0, lensB, finite);
    expect(formatSharedFocusDist(0, far.minCloseFocus, far.farFocusM)).toBe("∞");
    expect(far.focusA).toBe(0);
    expect(far.focusB).toBe(0);
    const close = computeFocusPair(1, lensB, finite);
    expect(close.focusA).toBe(1);
    expect(close.focusB).toBe(1);
  });

  it("keeps a shared finite request across zoom and clamps it if the new range excludes it", () => {
    const zoom: RuntimeLens = {
      ...buildVariableStopGapLens([
        [1, 2],
        [2, 3],
        [3, 4],
      ]),
      closeFocusM: finite.closeFocusM,
      focusRange: finite.focusRange,
      zoomCloseFocusM: [0.3, 0.3, 0.4],
      zoomFarFocusM: [0.6, 0.6, 0.8],
    };
    expect(comparisonFocusAfterZoom(0, 0, 1, zoom, fixed)).toBeCloseTo(1 / 3, 12);
    expect(comparisonFocusAfterZoom(1, 0, 1, zoom, fixed)).toBe(1);
  });

  it("keeps both fixed panes at zero and gives the request a finite endpoint", () => {
    const pair = computeFocusPair(1, fixed, { ...fixed, closeFocusM: 0.5 });
    expect([pair.focusA, pair.focusB, pair.commonPoint]).toEqual([0, 0, 0]);
    expect(formatSharedFocusDist(1, pair.minCloseFocus, pair.farFocusM)).toBe("25 cm");
  });

  it("keeps a fixed zoom out of shared focus travel even when its endpoint interpolations differ", () => {
    const fixedZoom: RuntimeLens = { ...fixed, isZoom: true, zoomCloseFocusM: [0.81, 0.2] };
    const pair = computeFocusPair(1, finite, fixedZoom, 0, 1);
    expect(pair).toMatchObject({ focusA: 1, focusB: 0, minCloseFocus: 0.3, farFocusM: 0.6 });
    expect(focusDistanceAt(pair.focusB, fixedZoom, 1)).toBe(0.2);
  });

  it("excludes unmodeled travel from both the request scale and per-panel focus", () => {
    const fixed = buildSimplePositiveElementLens();
    for (const shared of [0, 0.5, 1]) {
      const none = computeFocusPair(shared, fixed, fixed);
      expect(none).toEqual({ focusA: 0, focusB: 0, commonPoint: 0, minCloseFocus: 0, maxCloseFocus: 0 });
      const mixed = computeFocusPair(shared, fixed, lensB);
      expect(mixed.focusA).toBe(0);
      expect(mixed.focusB).toBe(shared);
      expect(mixed.minCloseFocus).toBe(0.9);
      expect(mixed.commonPoint).toBe(1);
      expect(computeFocusPair(shared, lensB, fixed).focusA).toBe(shared);
    }
  });
  it("returns 0 for both at infinity (sharedT=0)", () => {
    const r = computeFocusPair(0, lensA, lensB);
    expect(r.focusA).toBe(0);
    expect(r.focusB).toBe(0);
  });

  it("computes correct common point", () => {
    const r = computeFocusPair(0, lensA, lensB);
    expect(r.commonPoint).toBeCloseTo(0.5, 5);
    expect(r.minCloseFocus).toBe(0.45);
    expect(r.maxCloseFocus).toBe(0.9);
  });

  it("at common point, less-capable lens is at t=1", () => {
    const r = computeFocusPair(0.5, lensA, lensB);
    expect(r.focusB).toBeCloseTo(1.0, 5);
    expect(r.focusA).toBeCloseTo(0.5, 5);
  });

  it("past common point, less-capable lens is clamped at 1", () => {
    const r = computeFocusPair(0.75, lensA, lensB);
    expect(r.focusB).toBe(1.0);
    expect(r.focusA).toBeCloseTo(0.75, 5);
  });

  it("at sharedT=1, closer-focusing lens is at t=1", () => {
    const r = computeFocusPair(1, lensA, lensB);
    expect(r.focusA).toBe(1.0);
    expect(r.focusB).toBe(1.0);
  });

  it("identical lenses: commonPoint=1, both track equally", () => {
    const same = build({ ...focusData, closeFocusM: 0.45, nominalFno: 1.2, maxFstop: 16 });
    const r = computeFocusPair(0.6, same, same);
    expect(r.commonPoint).toBeCloseTo(1.0, 5);
    expect(r.focusA).toBeCloseTo(0.6, 5);
    expect(r.focusB).toBeCloseTo(0.6, 5);
  });

  it("works when B focuses closer than A", () => {
    const r = computeFocusPair(0.5, lensB, lensA);
    expect(r.focusA).toBeCloseTo(1.0, 5);
    expect(r.focusB).toBeCloseTo(0.5, 5);
  });
});

describe("computeAperturePair", () => {
  it("returns 0 for faster lens and clamped 0 for slower at sharedT=0", () => {
    const r = computeAperturePair(0, lensA, lensB);
    expect(r.stopdownA).toBe(0);
    expect(r.stopdownB).toBe(0);
  });

  it("computes correct common point", () => {
    const r = computeAperturePair(0, lensA, lensB);
    expect(r.widerFOPEN).toBe(1.0);
    expect(r.narrowerFOPEN).toBe(1.93);
    expect(r.commonPoint).toBeGreaterThan(0);
    expect(r.commonPoint).toBeLessThan(1);
    /* commonPoint = log(1.93/1.0) / log(16/1.0) */
    const expected = Math.log(1.93 / 1.0) / Math.log(16 / 1.0);
    expect(r.commonPoint).toBeCloseTo(expected, 5);
  });

  it("at common point, slower lens just reaches wide open (stopdownT=0)", () => {
    const r0 = computeAperturePair(0, lensA, lensB);
    const r = computeAperturePair(r0.commonPoint, lensA, lensB);
    expect(r.stopdownB).toBeCloseTo(0, 3);
    expect(r.stopdownA).toBeGreaterThan(0);
  });

  it("past common point toward wider, slower lens stays clamped at 0", () => {
    const r0 = computeAperturePair(0, lensA, lensB);
    const pastCommon = r0.commonPoint / 2;
    const r = computeAperturePair(pastCommon, lensA, lensB);
    expect(r.stopdownB).toBe(0);
    expect(r.stopdownA).toBeGreaterThanOrEqual(0);
  });

  it("at sharedT=1, both are at max stopdown", () => {
    const r = computeAperturePair(1, lensA, lensB);
    expect(r.stopdownA).toBeCloseTo(1.0, 3);
    expect(r.stopdownB).toBeCloseTo(1.0, 3);
  });

  it("identical lenses: commonPoint=0, both track equally", () => {
    const same = build({ ...focusData, closeFocusM: 0.45, nominalFno: 1.2, maxFstop: 16 });
    const r = computeAperturePair(0.5, same, same);
    expect(r.commonPoint).toBe(0);
    expect(r.stopdownA).toBeCloseTo(r.stopdownB, 5);
  });

  it("moves the zoom limit marker without changing the request scale or panel slider positions", () => {
    const a = { ...lensA, FOPEN: 2, isZoom: true, zoomFOPENs: [2, 8] } as RuntimeLens;
    const b = { ...lensB, FOPEN: 4, isZoom: true, zoomFOPENs: [4, 10] } as RuntimeLens;
    const requestedT = Math.log(8 / 2) / Math.log(16 / 2);
    const wide = computeAperturePair(requestedT, a, b, 0, 0);
    const tele = computeAperturePair(requestedT, a, b, 1, 1);
    expect(wide.fNumberA).toBeCloseTo(8, 10);
    expect(wide.fNumberB).toBeCloseTo(8, 10);
    expect(tele.fNumberA).toBeCloseTo(8, 10);
    expect(tele.fNumberB).toBeCloseTo(10, 10);
    expect(tele.stopdownA).toBe(wide.stopdownA);
    expect(tele.stopdownB).toBe(wide.stopdownB);
    expect(tele.widerFOPEN).toBe(wide.widerFOPEN);
    expect(sharedFNumber(tele.commonPoint, tele.widerFOPEN, tele.sharedMaxFstop)).toBeCloseTo(10, 10);
    expect(tele.commonPoint).toBeGreaterThan(wide.commonPoint);
    expect(tele.limitingPanel).toBe("b");
  });

  it("keeps the request scale while each lens stops at its smallest aperture for the current zoom", () => {
    const zoom = build(zoomSmallestApertureFile());
    const wide = computeAperturePair(1, zoom, lensA, 0, 0);
    const tele = computeAperturePair(1, zoom, lensA, 1, 0);
    expect([wide.sharedMaxFstop, tele.sharedMaxFstop]).toEqual([40, 40]);
    expect([wide.attainableMaxFstop, tele.attainableMaxFstop]).toEqual([22, 40]);
    expect(wide.fNumberA).toBe(22);
    expect(tele.fNumberA).toBeCloseTo(40, 10);
    expect(wide.stopdownA).toBe(tele.stopdownA);
  });

  it("tracks which lens limits the aperture when their zoom schedules cross", () => {
    const a = { ...lensA, FOPEN: 2, isZoom: true, zoomFOPENs: [2, 8] } as RuntimeLens;
    const b = { ...lensB, FOPEN: 4 } as RuntimeLens;
    expect(computeAperturePair(0, a, b, 0, 0).limitingPanel).toBe("b");
    expect(computeAperturePair(0, a, b, 1, 0).limitingPanel).toBe("a");
  });

  it("reports each stopped-down limit and omits a marker for disjoint or fixed ranges", () => {
    const a = { ...lensA, FOPEN: 2, maxFstop: 8 } as RuntimeLens;
    const b = { ...lensB, FOPEN: 10, maxFstop: 16 } as RuntimeLens;
    const pair = computeAperturePair(1, a, b);
    expect([pair.fNumberA, pair.fNumberB]).toEqual([8, 16]);
    expect(pair.commonPoint).toBe(0);
    const fixed = { ...a, maxFstop: 2 };
    expect(computeAperturePair(0, fixed, fixed).commonPoint).toBe(0);
  });
});

describe("formatSharedFocusDist", () => {
  it("returns infinity symbol near 0", () => {
    expect(formatSharedFocusDist(0, 0.45)).toBe("\u221e");
    expect(formatSharedFocusDist(0.002, 0.45)).toBe("\u221e");
  });

  it("returns close focus at t=1", () => {
    expect(formatSharedFocusDist(1, 0.45)).toBe("45 cm");
  });

  it("returns meters for larger distances", () => {
    expect(formatSharedFocusDist(0.1, 0.45)).toBe("4.50 m");
  });
});

describe("sharedFNumber", () => {
  it("returns widerFOPEN at t=0", () => {
    expect(sharedFNumber(0, 1.0, 16)).toBe(1.0);
  });

  it("returns maxFstop at t=1", () => {
    expect(sharedFNumber(1, 1.0, 16)).toBeCloseTo(16, 5);
  });

  it("returns intermediate value at t=0.5", () => {
    const f = sharedFNumber(0.5, 1.0, 16);
    expect(f).toBeGreaterThan(1.0);
    expect(f).toBeLessThan(16);
    expect(f).toBeCloseTo(4.0, 1);
  });
});

describe("snapToCommon", () => {
  it("snaps when within range", () => {
    expect(snapToCommon(0.502, 0.5, 0.008)).toBe(0.5);
  });

  it("does not snap when outside range", () => {
    expect(snapToCommon(0.52, 0.5, 0.008)).toBe(0.52);
  });

  it("returns raw value when commonPoint is 0", () => {
    expect(snapToCommon(0.002, 0, 0.008)).toBe(0.002);
  });

  it("returns raw value when commonPoint is 1", () => {
    expect(snapToCommon(0.998, 1, 0.008)).toBe(0.998);
  });
});

/* ── computeZoomPair ── */
describe("computeZoomPair", () => {
  const primeA = { isZoom: false } as unknown as RuntimeLens;
  const primeB = { isZoom: false } as unknown as RuntimeLens;
  const zoomA = {
    isZoom: true,
    zoomPositions: [24, 50, 70],
    zoomEFLs: [24, 50, 70],
  } as unknown as RuntimeLens;
  const zoomB = {
    isZoom: true,
    zoomPositions: [70, 135, 200],
    zoomEFLs: [70, 135, 200],
  } as unknown as RuntimeLens;

  it("returns showZoom=false for two primes", () => {
    const r = computeZoomPair(0, primeA, primeB);
    expect(r.showZoom).toBe(false);
    expect(r.zoomA).toBe(0);
    expect(r.zoomB).toBe(0);
  });

  it("passes sharedZoomT directly when only A is zoom", () => {
    const r = computeZoomPair(0.5, zoomA, primeB);
    expect(r.showZoom).toBe(true);
    expect(r.zoomA).toBe(0.5);
    expect(r.zoomB).toBe(0);
  });

  it("passes sharedZoomT directly when only B is zoom", () => {
    const r = computeZoomPair(0.5, primeA, zoomB);
    expect(r.showZoom).toBe(true);
    expect(r.zoomA).toBe(0);
    expect(r.zoomB).toBe(0.5);
  });

  it("maps by focal length for dual-zoom", () => {
    const r = computeZoomPair(0.5, zoomA, zoomB);
    expect(r.showZoom).toBe(true);
    expect(r.zoomA).toBeGreaterThanOrEqual(0);
    expect(r.zoomA).toBeLessThanOrEqual(1);
    expect(r.zoomB).toBeGreaterThanOrEqual(0);
    expect(r.zoomB).toBeLessThanOrEqual(1);
    /* Should have a shared focal length */
    expect(r.sharedFL).toBeGreaterThan(0);
    expect(r.minFL).toBe(24);
    expect(r.maxFL).toBe(200);
  });

  it("clamps lens outside its range at extremes", () => {
    /* At sharedZoomT=0 (24mm), zoomB (70-200) is below its range → zoomB=0 */
    const r0 = computeZoomPair(0, zoomA, zoomB);
    expect(r0.zoomA).toBe(0);
    expect(r0.zoomB).toBe(0);

    /* At sharedZoomT=1 (200mm), zoomA (24-70) is above its range → zoomA=1 */
    const r1 = computeZoomPair(1, zoomA, zoomB);
    expect(r1.zoomA).toBe(1);
    expect(r1.zoomB).toBe(1);
  });

  it("provides common point markers for non-overlapping ranges", () => {
    const r = computeZoomPair(0.5, zoomA, zoomB);
    expect(r.commonPointLow).toBeGreaterThanOrEqual(0);
    expect(r.commonPointHigh).toBeLessThanOrEqual(1);
  });

  it("handles identical zoom ranges (both lenses same range)", () => {
    const same = { isZoom: true, zoomPositions: [24, 70], zoomEFLs: [24, 70] } as unknown as RuntimeLens;
    const r = computeZoomPair(0.5, same, same);
    expect(r.showZoom).toBe(true);
    expect(r.zoomA).toBeCloseTo(r.zoomB, 5);
  });
});

describe("computeMovementPair", () => {
  const pcA = {
    perspectiveControl: {
      shiftRangeMm: [-12, 12],
      tiltRangeDeg: [-7.5, 7.5],
      shiftStepMm: 0.1,
      tiltStepDeg: 0.1,
    },
  } as unknown as RuntimeLens;
  const pcB = {
    perspectiveControl: {
      shiftRangeMm: [-11.5, 11.5],
      tiltRangeDeg: [-8.5, 8.5],
      shiftStepMm: 0.2,
      tiltStepDeg: 0.2,
    },
  } as unknown as RuntimeLens;
  const ordinary = { perspectiveControl: null } as unknown as RuntimeLens;
  const shiftOnly = {
    perspectiveControl: {
      shiftRangeMm: [-11, 11],
      tiltRangeDeg: [0, 0],
    },
  } as unknown as RuntimeLens;

  it("hides movement controls for two non-PC lenses", () => {
    const r = computeMovementPair(5, 5, ordinary, ordinary);
    expect(r.showMovement).toBe(false);
    expect(r.shiftA).toBe(0);
    expect(r.tiltB).toBe(0);
  });

  it("maps shared movement to each PC lens and clamps unsupported lenses to zero", () => {
    const r = computeMovementPair(15, -9, pcA, ordinary);
    expect(r.showMovement).toBe(true);
    expect(r.shiftA).toBe(12);
    expect(r.tiltA).toBe(-7.5);
    expect(r.shiftB).toBe(0);
    expect(r.tiltB).toBe(0);
  });

  it("uses the union of supported ranges in dual-PC comparisons", () => {
    const r = computeMovementPair(10, 8, pcA, pcB);
    expect(r.shiftRangeMm).toEqual([-12, 12]);
    expect(r.tiltRangeDeg).toEqual([-8.5, 8.5]);
    expect(r.shiftB).toBe(10);
    expect(r.tiltB).toBe(8);
    expect(r.shiftStepMm).toBe(0.1);
    expect(r.tiltStepDeg).toBe(0.1);
  });

  it("clamps unsupported tilt to zero for a shift-only lens", () => {
    const r = computeMovementPair(8, 5, shiftOnly, ordinary);
    expect(r.showMovement).toBe(true);
    expect(r.shiftA).toBe(8);
    expect(r.tiltA).toBe(0);
    expect(r.shiftRangeMm).toEqual([-11, 11]);
    expect(r.tiltRangeDeg).toEqual([0, 0]);
  });
});

describe("zoom-dependent focus distance", () => {
  it("preserves distance across zoom, including a change in the closest modeled lens", () => {
    const zoom = build({
      ...constructionFixtureData(
        buildVariableStopGapLens([
          [1, 2],
          [2, 3],
          [3, 4],
        ]),
      ),
      closeFocusM: 0.3,
      zoomCloseFocusM: [0.3, 0.45, 0.6],
    });
    const prime = build({ ...focusData, closeFocusM: 0.4 });
    const focus = comparisonFocusAfterZoom(0.3, 0, 1, zoom, prime);
    expect(focus).toBeCloseTo(0.4, 12);
    const pair = computeFocusPair(focus, zoom, prime, 1, 0);
    expect(0.6 / pair.focusA).toBeCloseTo(1, 12);
    expect(0.4 / pair.focusB).toBeCloseTo(1, 12);
    expect(comparisonFocusAfterZoom(focus, 1, 0, zoom, prime)).toBeCloseTo(0.3, 12);
    expect(comparisonFocusAfterZoom(1, 0, 1, zoom, prime)).toBe(1);
    expect(comparisonFocusAfterZoom(0, 0, 1, zoom, prime)).toBe(0);
    const fixed = buildSimplePositiveElementLens();
    expect(comparisonFocusAfterZoom(0.5, 0, 1, zoom, fixed)).toBe(1);
    expect(comparisonFocusAfterZoom(0.5, 0, 1, fixed, fixed)).toBe(0);
  });
  it("uses the current zoom endpoint for the distance convention and comparison clamping", () => {
    const zoom = build({
      ...constructionFixtureData(
        buildVariableStopGapLens([
          [1, 2],
          [2, 3],
          [3, 4],
        ]),
      ),
      zoomCloseFocusM: [0.5, 1, 2],
    });
    const prime = { ...lensB, closeFocusM: 1 } as RuntimeLens;
    // Remapping and clamping use the slider convention; labels report the modeled distance instead.
    expect(focusDistanceAt(1, zoom, 0)).toBe(0.5);
    expect(focusDistanceAt(1, zoom, 0.5)).toBe(1);
    expect(focusDistanceAt(1, zoom, 1)).toBe(2);
    const pair = computeFocusPair(0.5, zoom, prime, 1, 0);
    expect(pair.focusA).toBe(1);
    expect(pair.focusB).toBe(0.5);
  });
});
