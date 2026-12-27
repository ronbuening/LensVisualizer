/**
 * Zoom accessor tests for the `*AtZoom` family in src/optics/layout.ts.
 *
 * All ten accessors are thin wrappers over one private lerpZoomArray helper:
 * a non-zoom scalar passthrough plus piecewise-linear interpolation over the
 * lens's authored zoom array. The interpolation SHAPE is therefore tested
 * once, using yRatioAtZoom as the representative vehicle (any accessor would
 * do). A single parameterized dispatch matrix then proves each accessor reads
 * its own backing scalar/array — values are distinct per accessor, so a
 * cross-wired accessor fails. The remaining blocks cover the non-finite
 * exit-pupil guards and a small production zoom-lens anchor set.
 */
import { describe, it, expect } from "vitest";
import {
  bAtZoom,
  epZRelStopAtZoom,
  halfFieldAtZoom,
  tracingHalfFieldAtZoom,
  xpAtZoom,
  xpZRelLastSurfAtZoom,
  yRatioAtZoom,
} from "../../../src/optics/state/stationTables.js";
import {
  eflAtZoomClamped as eflAtZoom,
  epAtZoomClamped as epAtZoom,
  fopenAtZoomClamped as fopenAtZoom,
} from "../../../src/optics/state/runtimeAdapters.js";
import { build, sharedNikkorZ70200, zoomSmallestApertureFile } from "./testLensFixtures.js";
import type { RuntimeLens } from "../../../src/types/optics.js";
import { fNumberAtStopdown, maxFstopAtZoom } from "../../../src/optics/state/aperture.js";

describe("aperture requests across zoom", () => {
  // Shared regression: controls must preserve the requested setting while enforcing zoom limits.
  const lens = { isZoom: true, FOPEN: 2, maxFstop: 16, zoomFOPENs: [2, 4, 8] } as RuntimeLens;

  it.each([
    [0, 2, 2],
    [0.5, 2, 4],
    [1, 2, 8],
    [0, 11, 11],
    [1, 11, 11],
    [1, 16, 16],
  ])("at zoom %s, request f/%s gives f/%s", (zoom, requested, expected) => {
    const stopdown = Math.log(requested / 2) / Math.log(16 / 2);
    expect(fNumberAtStopdown(stopdown, zoom, lens)).toBeCloseTo(expected, 10);
  });

  // A maker's f/22-40 minimum must not let the wide end stop down to f/40.
  it("limits the request to a smallest aperture that follows the wide-open one between exact zoom ends", () => {
    const zoom = build(zoomSmallestApertureFile());
    expect(zoom.maxFstop).toBe(40);
    expect(maxFstopAtZoom(0, zoom)).toBe(22);
    expect(maxFstopAtZoom(1, zoom)).toBe(40);
    // Halfway, the ratio to the wide-open f/6 is the mean of 22/4 and 40/7; a run over the slider would give f/31.
    expect(maxFstopAtZoom(0.5, zoom)).toBeCloseTo((6 * (22 / 4 + 40 / 7)) / 2, 6);
    // Between stations the ratio itself is read there; interpolating the station limits would give f/27.82.
    expect(maxFstopAtZoom(0.25, zoom)).toBeCloseTo(5 * (0.75 * (22 / 4) + 0.25 * (40 / 7)), 6);
    // Comparison mode can reach tele one rounding step short of 1.
    expect(maxFstopAtZoom(1 - Number.EPSILON / 2, zoom)).toBe(40);
    expect([0, 0.5, 1].map((zoomT) => fNumberAtStopdown(1, zoomT, zoom))).toEqual([
      22,
      maxFstopAtZoom(0.5, zoom),
      expect.closeTo(40, 10),
    ]);
    const requestF16 = Math.log(16 / zoom.FOPEN) / Math.log(40 / zoom.FOPEN);
    for (const zoomT of [0, 0.5, 1]) expect(fNumberAtStopdown(requestF16, zoomT, zoom)).toBeCloseTo(16, 10);
  });

  // The wide-open f-number can peak early, where the ratio alone passes the slider's end.
  it.each([
    [[4, 6.3, 6.3], [22, 30], 30],
    [[4, 4, 6], [22, 24], 22],
  ] as const)("keeps the limit of wide-open %s within the maker's %s", (wideOpen, maxFNumber, halfway) => {
    const zoom = build(zoomSmallestApertureFile([...wideOpen], [...maxFNumber]));
    expect(maxFstopAtZoom(0.5, zoom)).toBe(halfway);
    expect(fNumberAtStopdown(1, 0.5, zoom)).toBeCloseTo(halfway, 10);
  });

  it("treats two equal figures as a single value", () => {
    const zoom = build(zoomSmallestApertureFile([4, 6, 7], [22, 22]));
    expect(zoom.zoomMaxFstops).toBeNull();
    expect([0, 0.3, 0.5, 1].map((zoomT) => maxFstopAtZoom(zoomT, zoom))).toEqual([22, 22, 22, 22]);
  });

  it("runs the limit evenly over the slider on a constant-aperture zoom, and keeps a single value at every zoom", () => {
    const constant = build(zoomSmallestApertureFile([4, 4, 4]));
    expect(maxFstopAtZoom(0.5, constant)).toBeCloseTo(31, 6);
    const file = zoomSmallestApertureFile();
    const single = build({ ...file, aperture: { ...file.aperture, maxFNumber: 40 } });
    expect(single.zoomMaxFstops).toBeNull();
    expect([0, 0.5, 1].map((zoomT) => maxFstopAtZoom(zoomT, single))).toEqual([40, 40, 40]);
  });
});

/* Hand-mocked RuntimeLens partials are acceptable here because the accessors
 * are pure scalar/array reads with no cached prepared state; do not copy this
 * pattern into tests of stateful optics helpers (see testing_recipes.md). */

function makeNonZoomLens(): RuntimeLens {
  return {
    isZoom: false,
    EP: { yRatio: 0.75, epSD: 12 },
    B: 8.5,
    EFL: 50,
    FOPEN: 2.0,
    halfField: 23,
    tracingHalfField: 21,
    xpSD: 14,
    epZRelStop: -10,
    xpZRelLastSurf: 20,
  } as unknown as RuntimeLens;
}

function makeZoomLens(overrides: Record<string, unknown> = {}): RuntimeLens {
  return {
    isZoom: true,
    zoomYRatios: [0.4, 0.9],
    zoomBs: [3, 9],
    zoomEFLs: [70, 200],
    zoomEPs: [25, 35],
    zoomFOPENs: [2.8, 4.5],
    zoomHalfFields: [17, 6.2],
    zoomTracingHalfFields: [15, 5.5],
    zoomXpSDs: [18, 28],
    zoomEpZRelStops: [-5, -15],
    zoomXpZRelLastSurfs: [30, 10],
    ...overrides,
  } as unknown as RuntimeLens;
}

/* ── Interpolation shape, tested once via yRatioAtZoom ── */

describe("lerpZoomArray shape (via yRatioAtZoom)", () => {
  it("non-zoom lens: returns the scalar regardless of zoomT", () => {
    const L = makeNonZoomLens();
    expect(yRatioAtZoom(0, L)).toBe(0.75);
    expect(yRatioAtZoom(0.5, L)).toBe(0.75);
    expect(yRatioAtZoom(1, L)).toBe(0.75);
  });

  it("single-position zoom: returns the lone array value regardless of zoomT", () => {
    const L = makeZoomLens({ zoomYRatios: [0.6] });
    expect(yRatioAtZoom(0, L)).toBe(0.6);
    expect(yRatioAtZoom(0.5, L)).toBe(0.6);
    expect(yRatioAtZoom(1, L)).toBe(0.6);
  });

  it("two positions: returns the endpoints at zoomT = 0 and 1", () => {
    const L = makeZoomLens();
    expect(yRatioAtZoom(0, L)).toBeCloseTo(0.4, 10);
    expect(yRatioAtZoom(1, L)).toBeCloseTo(0.9, 10);
  });

  it("two positions: interpolates linearly at zoomT = 0.5", () => {
    expect(yRatioAtZoom(0.5, makeZoomLens())).toBeCloseTo(0.65, 10);
  });

  it("two positions: interpolates linearly at zoomT = 0.25", () => {
    // 0.4 + 0.25 * (0.9 - 0.4) = 0.525
    expect(yRatioAtZoom(0.25, makeZoomLens())).toBeCloseTo(0.525, 10);
  });

  it("three positions: piecewise-linear through knots and segment midpoints", () => {
    const L = makeZoomLens({ zoomYRatios: [0.3, 0.6, 0.9] });
    expect(yRatioAtZoom(0, L)).toBeCloseTo(0.3, 10);
    // zoomT=0.25: pos=0.5, idx=0, frac=0.5 → 0.3 + 0.5*(0.6-0.3) = 0.45
    expect(yRatioAtZoom(0.25, L)).toBeCloseTo(0.45, 10);
    expect(yRatioAtZoom(0.5, L)).toBeCloseTo(0.6, 10);
    // zoomT=0.75: pos=1.5, idx=1, frac=0.5 → 0.6 + 0.5*(0.9-0.6) = 0.75
    expect(yRatioAtZoom(0.75, L)).toBeCloseTo(0.75, 10);
    expect(yRatioAtZoom(1, L)).toBeCloseTo(0.9, 10);
  });
});

/* ── Accessor dispatch matrix ── */

describe("accessor dispatch", () => {
  const nonZoomLens = makeNonZoomLens();
  const zoomLens = makeZoomLens();

  it.each([
    ["yRatioAtZoom", yRatioAtZoom, 0.75, 0.4, 0.9],
    ["bAtZoom", bAtZoom, 8.5, 3, 9],
    ["eflAtZoom", eflAtZoom, 50, 70, 200],
    ["epAtZoom", epAtZoom, 12, 25, 35],
    ["fopenAtZoom", fopenAtZoom, 2.0, 2.8, 4.5],
    ["halfFieldAtZoom", halfFieldAtZoom, 23, 17, 6.2],
    ["tracingHalfFieldAtZoom", tracingHalfFieldAtZoom, 21, 15, 5.5],
    ["xpAtZoom", xpAtZoom, 14, 18, 28],
    ["epZRelStopAtZoom", epZRelStopAtZoom, -10, -5, -15],
    ["xpZRelLastSurfAtZoom", xpZRelLastSurfAtZoom, 20, 30, 10],
  ] as const)("%s reads its own backing scalar and zoom array", (_name, fn, scalar, wide, tele) => {
    expect(fn(0.5, nonZoomLens)).toBe(scalar);
    expect(fn(0, zoomLens)).toBeCloseTo(wide, 10);
    expect(fn(1, zoomLens)).toBeCloseTo(tele, 10);
    expect(fn(0.5, zoomLens)).toBeCloseTo((wide + tele) / 2, 10);
  });
});

/* ── Accessor-specific guards ── */

describe("accessor guards", () => {
  it("xpAtZoom returns Infinity when any zoomXpSDs entry is non-finite", () => {
    const L = makeZoomLens({ zoomXpSDs: [18, Infinity] });
    expect(xpAtZoom(0, L)).toBe(Infinity); // even where the entry itself is finite
    expect(xpAtZoom(1, L)).toBe(Infinity);
  });

  it("xpZRelLastSurfAtZoom returns Infinity when any zoomXpZRelLastSurfs entry is non-finite", () => {
    const L = makeZoomLens({ zoomXpZRelLastSurfs: [NaN, 10] });
    expect(xpZRelLastSurfAtZoom(0, L)).toBe(Infinity);
    expect(xpZRelLastSurfAtZoom(1, L)).toBe(Infinity);
  });

  it("fopenAtZoom falls back to L.FOPEN when a zoom lens has no zoomFOPENs", () => {
    const L = makeZoomLens({ zoomFOPENs: undefined, FOPEN: 3.5 });
    expect(fopenAtZoom(0, L)).toBe(3.5);
    expect(fopenAtZoom(1, L)).toBe(3.5);
  });

  it("fopenAtZoom handles single-entry zoom arrays and non-finite zoomT defensively", () => {
    // Pin station interpolation for single-entry tables and non-finite controls.
    const single = makeZoomLens({ zoomFOPENs: [4] });
    expect(fopenAtZoom(0, single)).toBe(4);
    expect(fopenAtZoom(0.7, single)).toBe(4);
    expect(fopenAtZoom(Number.NaN, makeZoomLens())).toBe(2.8); // non-finite zoomT clamps to wide
  });
});

/* ── Production zoom-lens anchors ── */

describe("production zoom-lens anchors (Nikkor Z 70-200mm f/2.8)", () => {
  const L = sharedNikkorZ70200();

  it("interpolated accessors match their authored zoom-array endpoints", () => {
    expect(L.isZoom).toBe(true);
    const pairs: [string, (zoomT: number, lens: RuntimeLens) => number, number[]][] = [
      ["zoomYRatios", yRatioAtZoom, L.zoomYRatios!],
      ["zoomBs", bAtZoom, L.zoomBs!],
      ["zoomEFLs", eflAtZoom, L.zoomEFLs!],
      ["zoomEPs", epAtZoom, L.zoomEPs!],
      ["zoomHalfFields", halfFieldAtZoom, L.zoomHalfFields!],
      ["zoomXpSDs", xpAtZoom, L.zoomXpSDs!],
      ["zoomEpZRelStops", epZRelStopAtZoom, L.zoomEpZRelStops!],
      ["zoomXpZRelLastSurfs", xpZRelLastSurfAtZoom, L.zoomXpZRelLastSurfs!],
    ];
    for (const [name, fn, arr] of pairs) {
      expect(arr.length, `${name} must be authored`).toBeGreaterThan(0);
      expect(fn(0, L), `${name} wide endpoint`).toBeCloseTo(arr[0], 10);
      expect(fn(1, L), `${name} tele endpoint`).toBeCloseTo(arr[arr.length - 1], 10);
    }
  });

  it("all accessors return finite values across the zoom range", () => {
    const accessors = [
      yRatioAtZoom,
      bAtZoom,
      eflAtZoom,
      epAtZoom,
      fopenAtZoom,
      halfFieldAtZoom,
      tracingHalfFieldAtZoom,
      xpAtZoom,
      epZRelStopAtZoom,
      xpZRelLastSurfAtZoom,
    ];
    for (const t of [0, 0.25, 0.5, 0.75, 1]) {
      for (const fn of accessors) {
        expect(isFinite(fn(t, L)), `${fn.name}(${t}) must be finite`).toBe(true);
      }
    }
  });

  it("eflAtZoom increases monotonically from wide to tele", () => {
    const wide = eflAtZoom(0, L);
    const mid = eflAtZoom(0.5, L);
    const tele = eflAtZoom(1, L);
    expect(mid).toBeGreaterThan(wide);
    expect(tele).toBeGreaterThan(mid);
  });

  it("halfFieldAtZoom stays positive and decreases wide to tele; mid-zoom yRatio lies between its differing endpoints", () => {
    for (const t of [0, 0.25, 0.5, 0.75, 1]) {
      expect(halfFieldAtZoom(t, L), `halfFieldAtZoom(${t})`).toBeGreaterThan(0);
    }
    expect(halfFieldAtZoom(0, L)).toBeGreaterThan(halfFieldAtZoom(1, L));

    const wide = yRatioAtZoom(0, L);
    const tele = yRatioAtZoom(1, L);
    const mid = yRatioAtZoom(0.5, L);
    expect(wide).not.toBeCloseTo(tele, 3); // endpoints should differ meaningfully
    expect(mid).toBeGreaterThanOrEqual(Math.min(wide, tele));
    expect(mid).toBeLessThanOrEqual(Math.max(wide, tele));
  });
});
