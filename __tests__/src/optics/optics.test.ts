import { traceParaxialSurfaces } from "../../../src/optics/math/paraxial.js";
import { stateSurfaces } from "../../../src/optics/state/layout.js";
import { describe, it, expect } from "vitest";
import { sagSlope } from "../../../src/optics/diagram/runtimeSurface.js";
import {
  thickOrZero as thick,
  doLayoutForRuntimeLens as doLayout,
  eflAtZoomClamped as eflAtZoom,
  prepareRuntimeState,
} from "../../../src/optics/state/runtimeAdapters.js";
import {
  chiefRayImageHeightForRuntimeLens,
  closeFocusFieldAngleDegForRuntimeLens,
  entrancePupilAtState,
  conjugateKForRuntimeLens as conjugateK,
  modeledFocusDistanceAt,
  paraxialObjectVergenceForRuntimeLens,
} from "../../../src/optics/state/fieldAdapters.js";
import {
  focusLabelDistanceM,
  formatDist,
  formatDistanceM,
  marketedCloseFocusNote,
} from "../../../src/optics/first-order/format.js";
import { traceRay, traceRayChromatic } from "../../../src/optics/trace/rayAdapters.js";
import { computeChromaticRayFanSpread } from "../../../src/optics/chromatic/chromaticTrace.js";
import {
  FOCUS_INFINITY_CUTOFF,
  farFocusAtZoom,
  focusDistanceAt,
  isInfinityFocus,
} from "../../../src/optics/state/focusDistance.js";
import {
  focusAtLabelDistance,
  focusLabelEnds,
  remapFocusAcrossZoom,
} from "../../../src/optics/first-order/focusRemap.js";
import { paraxialInFocusVergence } from "../../../src/optics/field/geometry.js";
import { eflAtFocus, eflAtPreparedState } from "../../../src/optics/first-order/focusBreathing.js";
import { sag } from "../../../src/optics/geometry/surfaceProfile.js";
import type { RuntimeLens, ChromaticChannel, RayTraceResult } from "../../../src/types/optics.js";
import { resolveAberrationThickness, resolveVariableThickness } from "../../../src/optics/state/stationTables.js";

import {
  buildChromaticPositiveElementLens,
  buildImageGapFocusLens,
  buildGhostClippingLens,
  buildLayoutLens,
  buildMissAfterFirstHitLens,
  buildSimplePositiveElementLens,
  buildTirLens,
  buildVariableStopGapLens,
  finiteFocusLensFile,
  finiteFocusZoomFile,
} from "./testLensFixtures.js";

/** The finite-focus zoom fixture with an infinity row at each station and one authored close distance for both. */
function infinityFocusZoom(teleImageGaps = [46.5, 55], key = "test-infinity-focus-zoom"): RuntimeLens {
  const file = finiteFocusZoomFile();
  return buildLens({
    ...file,
    key,
    zoom: { stations: [{ focalLengthMm: 49 }, { focalLengthMm: 50 }] },
    focus: { closeFocusM: 0.3 },
    gaps: {
      ...file.gaps,
      "2": {
        values: [[47.54, 60], teleImageGaps],
      },
    },
  });
}

describe("marketedCloseFocusNote", () => {
  const lens = (marketing?: number | [number, number]) =>
    ({ catalog: marketing === undefined ? {} : { closeFocusM: { marketing } } }) as Parameters<
      typeof marketedCloseFocusNote
    >[0];

  it("names the maker's distance at the close end when it differs from the label", () => {
    expect(marketedCloseFocusNote(lens(0.1), 1, 1)).toBe("10 cm");
  });

  it("compares a [wide, tele] figure with its own end at the zoom extremes and names both ends between them", () => {
    const zoom = lens([0.25, 0.45]);
    expect(marketedCloseFocusNote(zoom, 1, 0.3, 0)).toBe("25 cm");
    expect(marketedCloseFocusNote(zoom, 1, 0.25, 0)).toBe("");
    expect(marketedCloseFocusNote(zoom, 1, 0.6, 1)).toBe("45 cm");
    expect(marketedCloseFocusNote(zoom, 1, 0.45, 1)).toBe("");
    expect(marketedCloseFocusNote(zoom, 1, 0.35, 0.5)).toBe("");
    expect(marketedCloseFocusNote(zoom, 1, 0.6, 0.5)).toEqual({ wide: "25 cm", tele: "45 cm" });
  });

  it("stays empty away from the close end, when the two agree, or without a marketed distance", () => {
    expect(marketedCloseFocusNote(lens(0.1), 0.5, 1)).toBe("");
    expect(marketedCloseFocusNote(lens(0.45), 1, 0.452)).toBe("");
    expect(marketedCloseFocusNote(lens(), 1, 1)).toBe("");
    expect(marketedCloseFocusNote(lens(0.1), 1, null)).toBe("");
  });
});

describe("formatDistanceM", () => {
  it("formats kilometres, metres and centimetres, and infinity", () => {
    expect(formatDistanceM(Infinity)).toBe("∞");
    expect(formatDistanceM(25_000)).toBe("25 km");
    expect(formatDistanceM(1_500)).toBe("1.5 km");
    expect(formatDistanceM(320)).toBe("320 m");
    expect(formatDistanceM(12.34)).toBe("12.3 m");
    expect(formatDistanceM(4)).toBe("4.00 m");
    expect(formatDistanceM(0.4)).toBe("40 cm");
  });
});

/*
 * Focus labels report where the prepared state is in focus. The gaps move linearly between authored rows but the
 * distance they focus at does not, so interpolating distances (as the slider convention closeFocus / focusT and the
 * former row-to-row labels did) reads too far between sparse rows.
 */
describe("focus labels", () => {
  /** Object-to-image distance in metres at which a prime's prepared state is paraxially in focus. */
  const tracedDistanceM = (L: RuntimeLens, focusT: number) => {
    const state = prepareRuntimeState(L, focusT, 0);
    return (1 / paraxialInFocusVergence(state) + state.totalTrack) / 1000;
  };

  it("returns ∞ below the infinity cutoff without reading the lens", () => {
    const mockL = { closeFocusM: 0.4 } as unknown as RuntimeLens;
    expect(formatDist(0, mockL)).toBe("∞");
    expect(formatDist(0.001, mockL)).toBe("∞");
  });

  it("reports where the traced state focuses, at the authored rows and between them", () => {
    // The singlet's own paraxial back focus as the infinity gap leaves the infinity row no residual to remove.
    const { surfaces } = prepareRuntimeState(buildImageGapFocusLens([47.5362, 60]), 0, 0);
    const parallel = traceParaxialSurfaces(surfaces, 1, 0, { skipLastTransfer: true });
    const L = buildImageGapFocusLens([-parallel.y / parallel.u, 60], "test-image-gap-focus-exact");
    for (const focusT of [0.1, 0.25, 0.5, 0.75, 1]) {
      expect(focusLabelDistanceM(focusT, L)! / tracedDistanceM(L, focusT)).toBeCloseTo(1, 9);
    }
    // Halving the close row's inverse distance, as labels once did, reads the midpoint far too distant.
    expect(focusLabelDistanceM(0.5, L)!).toBeLessThan(0.85 * 2 * focusLabelDistanceM(1, L)!);
    expect(formatDist(0.5, L)).toBe(formatDistanceM(tracedDistanceM(L, 0.5)));
  });

  it("fades an infinity-row residual out by the first near row, so labels start at infinity without a jump", () => {
    // The same close row over an in-focus infinity gap and over one 0.1 mm long, as a source table's rounding leaves it.
    const focused = buildImageGapFocusLens([47.5362, 50.0002], "test-image-gap-focus-in-focus");
    const rounded = buildImageGapFocusLens([47.6362, 50.0002], "test-image-gap-focus-rounded");
    expect(tracedDistanceM(rounded, 0.01)).toBeLessThan(0.25 * tracedDistanceM(focused, 0.01));
    for (const focusT of [0.01, 0.5]) {
      expect(focusLabelDistanceM(focusT, rounded)! / focusLabelDistanceM(focusT, focused)!).toBeCloseTo(1, 1);
    }
    // The authored near row keeps its own distance.
    expect(focusLabelDistanceM(1, rounded)).toBeCloseTo(tracedDistanceM(rounded, 1), 12);
  });

  it("interpolates inverse distance between the bracketing zoom stations", () => {
    const zoom = infinityFocusZoom();
    const [wide, tele, between] = [0, 1, 0.25].map((zoomT) => 1 / focusLabelDistanceM(0.4, zoom, zoomT)!);
    expect(between).toBeCloseTo(0.75 * wide + 0.25 * tele, 12);
    expect(wide / tele).toBeGreaterThan(1.2);
  });

  it("blends from the solved distance to the slider convention toward a station without focus travel", () => {
    const zoom = infinityFocusZoom([46.5, 46.5], "test-infinity-focus-zoom-no-tele-travel");
    const inverse = (zoomT: number) => 1 / focusLabelDistanceM(0.5, zoom, zoomT)!;
    expect(inverse(1)).toBeCloseTo(0.5 / 0.3, 12);
    // The two rules disagree here, so switching between them at the solved station would make the label jump.
    expect(inverse(0) / inverse(1)).toBeGreaterThan(1.2);
    expect(inverse(1e-9)).toBeCloseTo(inverse(0), 6);
    expect(inverse(0.25)).toBeCloseTo(0.75 * inverse(0) + 0.25 * inverse(1), 12);
    // A zoom change that keeps the distance therefore moves the focus control gradually too.
    expect(remapFocusAcrossZoom(0.5, zoom, 0, 1e-9)).toBeCloseTo(0.5, 6);
  });

  it("reads ∞ when the state focuses at or beyond infinity", () => {
    const L = buildImageGapFocusLens([47.536, 45], "test-image-gap-focus-beyond-infinity");
    expect(focusLabelDistanceM(0.5, L)).toBe(Infinity);
    expect(formatDist(0.5, L)).toBe("∞");
  });

  it("keeps the slider convention where the focus control moves no gap", () => {
    const L = buildLayoutLens([5, 5, 80]);
    expect(focusLabelDistanceM(0.5, L)).toBeCloseTo(L.closeFocusM / 0.5, 12);
    expect(focusAtLabelDistance(L.closeFocusM / 0.5, L)).toBeCloseTo(0.5, 12);
  });

  it("finds the focus position whose label reads a distance, held at the ends", () => {
    const L = buildImageGapFocusLens([47.5362, 60]);
    const { closeM, farM } = focusLabelEnds(L);
    expect(farM).toBeNull();
    for (const distanceM of [closeM * 1.01, 0.5, 2, 10]) {
      expect(focusLabelDistanceM(focusAtLabelDistance(distanceM, L), L)! / distanceM).toBeCloseTo(1, 9);
    }
    expect(focusAtLabelDistance(closeM, L)).toBe(1);
    expect(focusAtLabelDistance(closeM / 2, L)).toBe(1);
    expect(focusAtLabelDistance(Infinity, L)).toBe(0);
    // Labels start at the infinity cutoff; a farther request takes the nearer of the two.
    const cutoffM = focusLabelDistanceM(FOCUS_INFINITY_CUTOFF, L)!;
    expect(focusAtLabelDistance(1.5 * cutoffM, L)).toBe(FOCUS_INFINITY_CUTOFF);
    expect(focusAtLabelDistance(3 * cutoffM, L)).toBe(0);
  });

  it("turns back up past 1:1, where the inverse keeps the far side of the turn and the close end", () => {
    const L = buildImageGapFocusLens([47.5362, 150], "test-image-gap-focus-past-unity");
    const { closeM } = focusLabelEnds(L);
    const turn = focusLabelDistanceM(0.5, L)!;
    expect(turn).toBeLessThan(closeM);
    const focusT = focusAtLabelDistance(closeM * 1.05, L);
    expect(focusT).toBeLessThan(0.5);
    expect(focusLabelDistanceM(focusT, L)! / closeM).toBeCloseTo(1.05, 9);
    expect(focusAtLabelDistance(closeM, L)).toBe(1);
  });
});

describe("finite-only focus", () => {
  it("accepts a runtime lens with no own focus-range property", () => {
    const { focusRange: _, ...legacyShape } = buildImageGapFocusLens([47.5362, 50]);
    const lens: RuntimeLens = legacyShape;
    expect(isInfinityFocus(lens, 0)).toBe(true);
  });

  it("preserves the legacy cutoff and solves the finite object at every focus position", () => {
    const legacy = buildImageGapFocusLens([47.5362, 50]);
    const finite = buildLens(finiteFocusLensFile());
    const stateAt = (t: number) => prepareRuntimeState(finite, t, 0);
    const distanceAt = (t: number) => {
      const state = stateAt(t);
      return (1 / paraxialObjectVergenceForRuntimeLens(t, 0, finite) + state.totalTrack) / 1000;
    };
    const farM = distanceAt(0);
    const closeM = distanceAt(1);
    expect(focusDistanceAt(0.5, finite)).toBeCloseTo(0.4, 14);
    expect(formatDist(0, finite)).toBe("59 cm");
    for (const t of [0, 0.002, 0.003, 0.5, 1]) {
      const infinity = t < 0.003;
      expect(isInfinityFocus(legacy, t)).toBe(infinity);
      expect(focusLabelDistanceM(t, legacy) === Infinity).toBe(infinity);
      expect(focusDistanceAt(t, legacy) === null).toBe(infinity);
      expect(isInfinityFocus(finite, t)).toBe(false);
      const slope = conjugateK(t, 0, finite);
      expect(slope).toBeGreaterThan(0);
      const { surfaces } = stateAt(t);
      const image = traceParaxialSurfaces(surfaces, 1, slope);
      expect(image.y + surfaces.at(-1)!.d * image.u).toBeCloseTo(0, 12);
      // Every position solves its own object; interpolating between the end distances would read too far in between.
      expect(focusLabelDistanceM(t, finite)).toBeCloseTo(distanceAt(t), 12);
      expect(closeFocusFieldAngleDegForRuntimeLens(10, t, 0, finite)).toBe(10);
    }
    expect(distanceAt(0.5)).toBeLessThan(0.97 / (0.5 / farM + 0.5 / closeM));
  });

  it("falls back to a finite convention and resolves fixed focus to the sole geometry", () => {
    const file = finiteFocusLensFile();
    file.focus = { range: { kind: "fixed" }, closeFocusM: 0.6 };
    file.gaps = { "2": { values: [[52.5]] } };
    const fixed = buildLens(file);
    const uncompiled = { ...fixed };
    expect(prepareRuntimeState(fixed, 1, 0)).toBe(prepareRuntimeState(fixed, 0, 0));
    expect(modeledFocusDistanceAt(1, fixed)).toBe(modeledFocusDistanceAt(0, fixed));
    expect(modeledFocusDistanceAt(0.5, uncompiled)).toBe(0.6);
    expect(formatDist(0.5, uncompiled)).toBe("60 cm");
    expect(remapFocusAcrossZoom(1, fixed, 0, 1)).toBe(0);
  });

  it("remaps distance across zoom, clamps to the new endpoints, and traces EFL at low focus controls", () => {
    const zoom = buildLens(finiteFocusZoomFile());
    const remapped = remapFocusAcrossZoom(0, zoom, 0, 1);
    expect(remapped).toBeGreaterThan(0);
    expect(focusLabelDistanceM(remapped, zoom, 1)).toBeCloseTo(focusLabelDistanceM(0, zoom, 0)!, 10);
    expect(remapFocusAcrossZoom(0, zoom, 1, 0)).toBe(0);
    expect(remapFocusAcrossZoom(1, zoom, 0, 1)).toBe(1);
    const state = prepareRuntimeState(zoom, 0.002, 0.5);
    const expected = -1 / traceParaxialSurfaces(state.surfaces, 1, 0, { skipLastTransfer: true }).u;
    expect(eflAtFocus(0.002, 0.5, zoom)).toBe(expected);
    expect(eflAtPreparedState(state)).toBe(expected);
    expect(eflAtZoom(0.5, zoom)).not.toBe(expected);
  });

  it("reads every authored far distance exactly at its station control", () => {
    const values = [1e15, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.3];
    const zoom = { ...buildLens(finiteFocusZoomFile()), zoomFarFocusM: values };
    expect(values.map((_, index) => farFocusAtZoom(index / 7, zoom))).toEqual(values);
    expect(farFocusAtZoom(2, zoom)).toBe(0.3);
    expect(farFocusAtZoom(-1, zoom)).toBe(1e15);
    expect(farFocusAtZoom(2.5 / 7, zoom)).toBeCloseTo(0.45, 14);

    const fixed: RuntimeLens = { ...zoom, focusRange: { kind: "fixed" }, zoomCloseFocusM: [1e15, 0.3] };
    expect(farFocusAtZoom(1, fixed)).toBe(0.3);
    expect(focusDistanceAt(0.3, fixed, 1)).toBe(0.3);
  });

  it("returns exact finite endpoints, including equal and nearly equal distances", () => {
    const zoom = buildLens(finiteFocusZoomFile());
    const fixed: RuntimeLens = {
      ...zoom,
      closeFocusM: 0.81,
      zoomCloseFocusM: undefined,
      focusRange: { kind: "fixed" },
    };
    const equal: RuntimeLens = { ...fixed, focusRange: { kind: "finite", farFocusM: 0.81 }, zoomFarFocusM: undefined };
    for (const t of [-0.2, 0, 0.3, 1, 1.2]) {
      expect(focusDistanceAt(t, fixed)).toBe(0.81);
      expect(focusDistanceAt(t, equal)).toBe(0.81);
      expect(remapFocusAcrossZoom(t, equal, 0, 1)).toBe(0);
    }

    const narrow: RuntimeLens = {
      ...equal,
      closeFocusM: 0.73,
      zoomFarFocusM: [0.8, 0.7300000000000001],
      zoomCloseFocusM: [0.73, 0.73],
    };
    expect(focusDistanceAt(-0.2, narrow, 1)).toBe(0.7300000000000001);
    expect(focusDistanceAt(1.2, narrow, 1)).toBe(0.73);
    expect(remapFocusAcrossZoom(1, narrow, 0, 1)).toBe(1);
    expect(remapFocusAcrossZoom(0.3, narrow, 1, 1)).toBe(0.3);
    expect(remapFocusAcrossZoom(1.2, narrow, 1, 1)).toBe(1);
    expect(remapFocusAcrossZoom(-0.2, narrow, 1, 1)).toBe(0);
    expect(remapFocusAcrossZoom(NaN, narrow, 1, 1)).toBe(0);
  });

  it("holds the close end across a zoom whose authored close distance stays put, though its rows differ", () => {
    const zoom = infinityFocusZoom();
    expect(focusLabelDistanceM(1, zoom, 0)! / focusLabelDistanceM(1, zoom, 1)!).toBeLessThan(0.9);
    expect(remapFocusAcrossZoom(1, zoom, 1, 0)).toBe(1);
    const mid = remapFocusAcrossZoom(0.5, zoom, 1, 0);
    expect(focusLabelDistanceM(mid, zoom, 0)! / focusLabelDistanceM(0.5, zoom, 1)!).toBeCloseTo(1, 9);
  });

  it("preserves reciprocal distance across zoom for an interpolated or clamped focus control", () => {
    const zoom = buildLens(finiteFocusZoomFile());
    const mid = remapFocusAcrossZoom(0.5, zoom, 1, 0);
    expect(focusLabelDistanceM(mid, zoom, 0)).toBeCloseTo(focusLabelDistanceM(0.5, zoom, 1)!, 10);
    // A runtime the canonical compiler did not build has no modeled distances and keeps the slider convention.
    const uncompiled = { ...zoom };
    expect(remapFocusAcrossZoom(0.5, uncompiled, 1, 0)).toBeCloseTo(5 / 56, 14);
    expect(remapFocusAcrossZoom(-1, zoom, 0, 1)).toBe(remapFocusAcrossZoom(0, zoom, 0, 1));
    expect(remapFocusAcrossZoom(2, zoom, 0, 1)).toBe(1);
  });
});

describe("thick", () => {
  it("returns surface d when no variable spacing", () => {
    const L = buildLayoutLens([5, 5, 80]);
    expect(thick(0, 0, 0, L)).toBe(5.0);
    expect(thick(0, 0.5, 0, L)).toBe(5.0);
    expect(thick(0, 1.0, 0, L)).toBe(5.0);
  });

  it("interpolates variable spacing", () => {
    const L = buildVariableStopGapLens([5.0, 10.0]);
    expect(thick(0, 0, 0, L)).toBe(5.0);
    expect(thick(0, 0.5, 0, L)).toBe(7.5);
    expect(thick(0, 1.0, 0, L)).toBe(10.0);
  });

  it("interpolates prime focus keyframes piecewise and preserves a reversal", () => {
    const L = buildVariableStopGapLens([5.0, 2.0, 10.0], "test-prime-focus-keyframes", [0, 0.25, 1]);
    expect(thick(0, 0, 0, L)).toBe(5.0);
    expect(thick(0, 0.25, 0, L)).toBe(2.0);
    expect(thick(0, 0.625, 0, L)).toBe(6.0);
    expect(thick(0, 1, 0, L)).toBe(10.0);
  });

  it("interpolates zoom variable spacing", () => {
    const L = buildVariableStopGapLens([
      [2.0, 4.0],
      [6.0, 8.0],
      [10.0, 12.0],
    ]);
    // zoomT=0, focusT=0 → wide, infinity → 2.0
    expect(thick(0, 0, 0, L)).toBe(2.0);
    // zoomT=0, focusT=1 → wide, close → 4.0
    expect(thick(0, 1, 0, L)).toBe(4.0);
    // zoomT=1, focusT=0 → tele, infinity → 10.0
    expect(thick(0, 0, 1, L)).toBe(10.0);
    // zoomT=1, focusT=1 → tele, close → 12.0
    expect(thick(0, 1, 1, L)).toBe(12.0);
    // zoomT=0.5, focusT=0 → mid zoom, infinity → lerp(2,6,0) at z0→z1 then lerp(6,10,0) — at 0.5 we're at z1 = 6.0
    expect(thick(0, 0, 0.5, L)).toBe(6.0);
    // zoomT=0.25, focusT=0.5 → between z0 and z1, mid focus
    // d_inf = 2 + (6-2)*0.5 = 4, d_close = 4 + (8-4)*0.5 = 6, result = 4 + (6-4)*0.5 = 5
    expect(thick(0, 0.5, 0.25, L)).toBe(5.0);
  });

  it("interpolates focus keyframes within bracketing zoom positions", () => {
    const L = buildVariableStopGapLens(
      [
        [2.0, 5.0, 4.0],
        [6.0, 9.0, 8.0],
        [10.0, 13.0, 12.0],
      ],
      "test-zoom-focus-keyframes",
      [0, 0.5, 1],
    );
    expect(thick(0, 0.5, 0.25, L)).toBe(7.0);
    expect(thick(0, 0.75, 0.25, L)).toBe(6.5);
  });
});

describe("doLayout", () => {
  it("computes cumulative z positions", () => {
    const L = buildLayoutLens([2.0, 3.0, 5.0]);
    const { z, imgZ } = doLayout(0, 0, L);
    expect(z).toEqual([0, 2.0, 5.0]);
    expect(imgZ).toBe(10.0);
  });
});

describe("sagSlope", () => {
  it("returns 0 at h = 0", () => {
    const L = { S: [{ R: 50 }], asphByIdx: {} } as unknown as RuntimeLens;
    expect(sagSlope(0, 0, L)).toBe(0);
  });

  it("returns 0 for flat surface", () => {
    const L = { S: [{ R: 1e15 }], asphByIdx: {} } as unknown as RuntimeLens;
    expect(sagSlope(10, 0, L)).toBe(0);
  });

  it("computes correct slope for spherical surface", () => {
    const R = 50;
    const h = 10;
    const L = { S: [{ R }], asphByIdx: {} } as unknown as RuntimeLens;
    const c = 1 / R;
    const expected = (c * h) / Math.sqrt(1 - c * c * h * h);
    expect(sagSlope(h, 0, L)).toBeCloseTo(expected, 10);
  });

  it("computes correct slope for negative R", () => {
    const R = -50;
    const h = 10;
    const L = { S: [{ R }], asphByIdx: {} } as unknown as RuntimeLens;
    const c = 1 / R;
    const expected = (c * h) / Math.sqrt(1 - c * c * h * h);
    expect(sagSlope(h, 0, L)).toBeCloseTo(expected, 10);
  });

  /* Finite-difference correctness of the sag/slope pair is anchored in
     geometry/surfaceProfile.test.ts; the facade delegates directly to those
     primitives (layout.ts), and that file also proves the profile methods
     equal the positional functions the facade calls. */
});

describe("traceRay — exact Snell", () => {
  // Single positive element: two spherical surfaces with glass between
  const mkSingleElement = (): RuntimeLens => buildSimplePositiveElementLens();

  it("on-axis ray (h=0, u=0) passes through unchanged", () => {
    const L = mkSingleElement();
    const { z: zPos } = doLayout(0, 0, L);
    const { y, u, clipped } = traceRay(0, 0, zPos, 0, 0, 15, false, L);
    expect(y).toBeCloseTo(0, 10);
    expect(u).toBeCloseTo(0, 10);
    expect(clipped).toBe(false);
  });

  it("small-h ray agrees closely with paraxial trace", () => {
    const L = mkSingleElement();
    const { z: zPos, imgZ } = doLayout(0, 0, L);
    const h = 0.1; // very small height
    const { y: yReal, u: uReal } = traceRay(h, 0, zPos, 0, 0, 15, false, L);
    // Compare the exact trace with the paraxial reference after its final gap transfer.
    // Extrapolate real ray to image plane for comparison
    const lastSurfZ = zPos[L.N - 1];
    const yRealAtImage = yReal + (imgZ - lastSurfZ) * uReal;
    const yParax = paraxialImageHeight(h, 0, 0, 0, L);
    expect(yRealAtImage).toBeCloseTo(yParax, 3);
  });

  it("marginal ray shows undercorrected SA (focuses shorter than paraxial)", () => {
    const L = mkSingleElement();
    const { z: zPos, imgZ } = doLayout(0, 0, L);
    const h = 12; // near full aperture
    const { y: yReal, u: uReal } = traceRay(h, 0, zPos, 0, 0, 15, false, L);
    // Extrapolate real ray to image plane
    const lastSurfZ = zPos[L.N - 1];
    const yRealAtImage = yReal + (imgZ - lastSurfZ) * uReal;
    // Paraxial image height
    const yParax = paraxialImageHeight(h, 0, 0, 0, L);
    // Real ray at paraxial image plane should differ from paraxial (spherical aberration)
    expect(Math.abs(yRealAtImage - yParax)).toBeGreaterThan(0.01);
  });

  it("returns clipped=true on total internal reflection", () => {
    // Extreme case: high-index to low-index at steep angle
    const L = buildTirLens();
    const { z: zPos } = doLayout(0, 0, L);
    // Ray at steep angle entering high-index glass, then hitting flat exit surface
    const { clipped } = traceRay(5, 1, zPos, 0, 0, 20, true, L);
    expect(clipped).toBe(true);
  });

  it("returns clipped=true for non-ghost aperture clipping", () => {
    const L = mkSingleElement();
    const { z: zPos } = doLayout(0, 0, L);
    const result = traceRay(20, 0, zPos, 0, 0, 15, false, L);
    expect(result.clipped).toBe(true);
    expect(result.ghostPts).toHaveLength(0);
  });

  it("returns clipped=true for non-ghost total internal reflection", () => {
    const L = buildTirLens();
    const { z: zPos } = doLayout(0, 0, L);
    const result = traceRay(5, 1, zPos, 0, 0, 20, false, L);
    expect(result.clipped).toBe(true);
    expect(result.ghostPts).toHaveLength(0);
  });

  it("generates rendering points for each surface", () => {
    const L = mkSingleElement();
    const { z: zPos } = doLayout(0, 0, L);
    const { pts, clipped } = traceRay(5, 0, zPos, 0, 0, 15, false, L);
    expect(clipped).toBe(false);
    // pts: lead point + surface points, with the current tracer also appending image-plane axialIntercepts.
    expect(pts.length).toBeGreaterThanOrEqual(L.N + 1);
  });

  it("traces finite meridional rays through a single positive element", () => {
    const L = mkSingleElement();
    const { z: zPos } = doLayout(0, 0, L);
    const result = traceRay(12, 0, zPos, 0, 0, 15, false, L);

    expect(result.clipped).toBe(false);
    expect(result.pts.length).toBeGreaterThanOrEqual(L.N + 1);
    expect(result.pts.some((point) => Math.abs(point[0] - (zPos[1] + sag(12, 50))) < 1e-8)).toBe(true);
    expect(isFinite(result.y)).toBe(true);
    expect(isFinite(result.u)).toBe(true);
  });
});

describe("traceRayChromatic", () => {
  const mkChromElement = (): RuntimeLens => buildChromaticPositiveElementLens();

  it("green channel matches traceRay exactly", () => {
    const L = mkChromElement();
    const { z: zPos } = doLayout(0, 0, L);
    const ref = traceRay(5, 0, zPos, 0, 0, 15, false, L);
    const chrom = traceRayChromatic(5, 0, zPos, 0, 0, 15, false, L, "G");
    expect(chrom.y).toBeCloseTo(ref.y, 7);
    expect(chrom.u).toBeCloseTo(ref.u, 7);
  });

  it("blue ray bends more than red ray", () => {
    const L = mkChromElement();
    const { z: zPos } = doLayout(0, 0, L);
    const red = traceRayChromatic(5, 0, zPos, 0, 0, 15, false, L, "R");
    const blue = traceRayChromatic(5, 0, zPos, 0, 0, 15, false, L, "B");
    // Positive height, positive curvature → rays converge downward
    // Higher index (blue) bends more → more negative u (steeper convergence)
    expect(Math.abs(blue.u)).toBeGreaterThan(Math.abs(red.u));
  });

  it("all channels agree for on-axis ray", () => {
    const L = mkChromElement();
    const { z: zPos } = doLayout(0, 0, L);
    const red = traceRayChromatic(0, 0, zPos, 0, 0, 15, false, L, "R");
    const blue = traceRayChromatic(0, 0, zPos, 0, 0, 15, false, L, "B");
    expect(red.y).toBeCloseTo(0, 10);
    expect(blue.y).toBeCloseTo(0, 10);
  });

  it("non-ghost mode breaks on chromatic TIR without ghostPts", () => {
    const L = buildTirLens("test-chromatic-tir-non-ghost-lens");
    const { z: zPos } = doLayout(0, 0, L);
    const result = traceRayChromatic(5, 1, zPos, 0, 0, 20, false, L, "B");
    expect(result.clipped).toBe(true);
    expect(result.ghostPts).toHaveLength(0);
  });

  it("ghost ray after aperture clipping keeps rendering points", () => {
    const L = buildGhostClippingLens();
    const { z: zPos } = doLayout(0, 0, L);
    /* Ray at y=8 > stopSD=5 clips at the stop, then continues as a ghost trace. */
    const result = traceRayChromatic(8, 0, zPos, 0, 0, 5, true, L, "R");
    expect(result.clipped).toBe(true);
    /* Should still produce rendering points (no crash from sphere-extent guard) */
    expect(result.pts.length + result.ghostPts.length).toBeGreaterThan(1);
  });

  it("ghost mode continues through chromatic TIR and keeps rendering points", () => {
    const L = buildTirLens("test-chromatic-tir-ghost-lens");
    const { z: zPos } = doLayout(0, 0, L);
    const result = traceRayChromatic(5, 1, zPos, 0, 0, 20, true, L, "B");

    expect(result.clipped).toBe(true);
    expect(result.pts.length + result.ghostPts.length).toBeGreaterThan(0);
  });
});

describe("computeChromaticRayFanSpread", () => {
  it("returns zero LoCA spread when all channels have same axial intercept", () => {
    const marginalRays = {
      R: { y: 1.0, u: -0.1, clipped: false },
      G: { y: 1.0, u: -0.1, clipped: false },
      B: { y: 1.0, u: -0.1, clipped: false },
    };
    const result = computeChromaticRayFanSpread(marginalRays, 50, 40);
    expect(result.axialInterceptSpreadMm).toBeCloseTo(0, 10);
    expect(result.imagePlaneHeightSpreadMm).toBeCloseTo(0, 10);
  });

  it("computes positive LoCA spread when red focuses farther than blue", () => {
    // Red ray: y=1, u=-0.05 => intercept = 40 - 1/(-0.05) = 60
    // Blue ray: y=1, u=-0.06 => intercept = 40 - 1/(-0.06) = 56.67
    const marginalRays = {
      R: { y: 1.0, u: -0.05, clipped: false },
      G: { y: 1.0, u: -0.055, clipped: false },
      B: { y: 1.0, u: -0.06, clipped: false },
    };
    const result = computeChromaticRayFanSpread(marginalRays, 65, 40);
    expect(result.axialInterceptSpreadMm).toBeGreaterThan(0);
    expect(result.axialIntercepts.R).toBeCloseTo(60, 4);
    expect(result.axialIntercepts.B).toBeCloseTo(40 + 1 / 0.06, 4);
  });

  it("computes image heights correctly", () => {
    const marginalRays = {
      R: { y: 0.5, u: 0.02, clipped: false },
      B: { y: 0.5, u: 0.03, clipped: false },
    };
    const result = computeChromaticRayFanSpread(marginalRays, 50, 40);
    // R: 0.5 + 10*0.02 = 0.7
    // B: 0.5 + 10*0.03 = 0.8
    expect(result.imagePlaneHeights.R).toBeCloseTo(0.7, 8);
    expect(result.imagePlaneHeights.B).toBeCloseTo(0.8, 8);
    expect(result.imagePlaneHeightSpreadMm).toBeCloseTo(0.1, 8);
  });

  it("handles missing channels gracefully", () => {
    const marginalRays = { G: { y: 1.0, u: -0.1, clipped: false } };
    const result = computeChromaticRayFanSpread(marginalRays, 50, 40);
    expect(result.axialInterceptSpreadMm).toBe(0);
    expect(result.imagePlaneHeightSpreadMm).toBe(0);
  });

  it("skips clipped rays", () => {
    const marginalRays = {
      R: { y: 1.0, u: -0.05, clipped: true },
      B: { y: 1.0, u: -0.06, clipped: false },
    };
    const result = computeChromaticRayFanSpread(marginalRays, 50, 40);
    // R is clipped → only B+G fallback not available (no G), so axialInterceptSpreadMm = 0
    expect(result.axialInterceptSpreadMm).toBe(0);
    expect(result.axialIntercepts.R).toBeUndefined();
  });

  it("falls back to R−G when B is missing", () => {
    const marginalRays = {
      R: { y: 1.0, u: -0.05, clipped: false },
      G: { y: 1.0, u: -0.055, clipped: false },
    };
    const result = computeChromaticRayFanSpread(marginalRays, 65, 40);
    // R intercept: 40 - 1/(-0.05) = 60, G intercept: 40 - 1/(-0.055) ≈ 58.18
    expect(result.axialInterceptSpreadMm).toBeCloseTo(60 - (40 + 1 / 0.055), 4);
    expect(result.axialInterceptSpreadMm).not.toBe(0);
  });

  it("falls back to G−B when R is missing", () => {
    const marginalRays = {
      G: { y: 1.0, u: -0.055, clipped: false },
      B: { y: 1.0, u: -0.06, clipped: false },
    };
    const result = computeChromaticRayFanSpread(marginalRays, 65, 40);
    const gIntercept = 40 - 1.0 / -0.055;
    const bIntercept = 40 - 1.0 / -0.06;
    expect(result.axialInterceptSpreadMm).toBeCloseTo(gIntercept - bIntercept, 4);
    expect(result.axialInterceptSpreadMm).not.toBe(0);
  });

  it("uses the selected channel span so hiding a channel cannot increase LoCA spread", () => {
    const marginalRays = {
      R: { y: 1.0, u: -0.1, clipped: false }, // intercept = 50
      G: { y: 1.0, u: -0.0666666667, clipped: false }, // intercept = 55
      B: { y: 1.0, u: -0.0833333333, clipped: false }, // intercept = 52
    };
    const allChannels = computeChromaticRayFanSpread(marginalRays, 60, 40);
    const withoutBlue = computeChromaticRayFanSpread({ R: marginalRays.R, G: marginalRays.G }, 60, 40);
    const withoutGreen = computeChromaticRayFanSpread({ R: marginalRays.R, B: marginalRays.B }, 60, 40);

    expect(allChannels.axialInterceptSpreadMm).toBeCloseTo(5, 4);
    expect(withoutBlue.axialInterceptSpreadMm).toBeLessThanOrEqual(allChannels.axialInterceptSpreadMm);
    expect(withoutGreen.axialInterceptSpreadMm).toBeLessThanOrEqual(allChannels.axialInterceptSpreadMm);
  });

  it("includes violet in chromatic spread when supplied", () => {
    const marginalRays = {
      R: { y: 1.0, u: -0.1, clipped: false },
      G: { y: 1.0, u: -0.0833333333, clipped: false },
      V: { y: 1.0, u: -0.05, clipped: false },
    };
    const result = computeChromaticRayFanSpread(marginalRays, 70, 40);
    expect(result.axialIntercepts.V).toBeCloseTo(60, 4);
    expect(result.axialInterceptSpreadMm).toBeCloseTo(10, 4);
  });
});

/* ── Production lens ray tracing ── */
import { buildFixtureLens as buildLens } from "./constructionFixtures.js";
import { buildRecedingPupilFocusLens, catalogLensData } from "./testLensFixtures.js";
import ApoLantharRaw from "../../../src/lens-data/voigtlander/VoigtlanderApoLanthar50f2.data.js";
import NoktonRaw from "../../../src/lens-data/voigtlander/VoigtlanderNokton50f1.data.js";
import NikkorRaw from "../../../src/lens-data/nikon/NikonNikkorZ50f18S.data.js";
import Nikkor105Raw from "../../../src/lens-data/nikon/NikonNikkor105f14E.data.js";
import Sonnar50f15Raw from "../../../src/lens-data/carl-zeiss-jena/ZeissSonnar50f15.data.js";
import NikkorZ70200Raw from "../../../src/lens-data/nikon/NikonNikkorZ70200f28.data.js";

describe("traceRay — Sonnar 50 f/1.5 production lens", () => {
  const L = buildLens(catalogLensData(Sonnar50f15Raw));
  const { z: zPos, imgZ } = doLayout(0, 0, L);

  it("on-axis marginal ray at entrance-pupil edge reports aperture clipping", () => {
    const h = L.EP.epSD; // marginal ray at entrance pupil edge
    const { clipped, pts } = traceRay(h, 0, zPos, 0, 0, L.stopPhysSD, false, L);
    expect(clipped).toBe(true);
    expect(pts.length).toBeGreaterThan(2);
  });

  it("on-axis ray fan traces without TIR at the inner default fractions", () => {
    // Exact tracing on the f/1.5 Sonnar identifies clipping at the outer design
    // fractions (≥ ~0.8) that the legacy vertex-plane tracer missed; the test
    // restricts itself to the inner fractions that still cleanly transmit.
    for (const f of L.rayFractions.filter((frac) => Math.abs(frac) <= 0.3)) {
      const h = f * L.EP.epSD;
      const { clipped } = traceRay(h, 0, zPos, 0, 0, L.stopPhysSD, false, L);
      expect(clipped, `fraction ${f}`).toBe(false);
    }
  });

  it("on-axis ray converges to image plane (finite y at image)", () => {
    const h = 0.2 * L.EP.epSD;
    const { y, u, clipped } = traceRay(h, 0, zPos, 0, 0, L.stopPhysSD, false, L);
    expect(clipped).toBe(false);
    // Extrapolate to image: y + (imgZ - zPos[last]) * u
    const yAtImage = y + (imgZ - zPos[L.N - 1]) * u;
    // For on-axis from infinity, should converge near axis
    expect(Math.abs(yAtImage)).toBeLessThan(5.0); // within 5mm of axis (significant SA expected at f/1.5)
  });

  it("paraxial and exact rays agree for small heights", () => {
    const h = 0.01; // very small ray height
    const { y: yExact, u: uExact } = traceRay(h, 0, zPos, 0, 0, L.stopPhysSD, false, L);
    const yParax = paraxialImageHeight(h, 0, 0, 0, L);
    const yExactAtImage = yExact + (imgZ - zPos[L.N - 1]) * uExact;
    expect(yExactAtImage).toBeCloseTo(yParax, 2);
  });

  it("off-axis chief ray traces without clipping at 60% field", () => {
    const uField = -Math.tan((L.offAxisFieldDeg * Math.PI) / 180);
    const yChief = -(L.B / L.EP.yRatio) * uField;
    const { clipped } = traceRay(yChief, uField, zPos, 0, 0, L.stopPhysSD, false, L);
    expect(clipped).toBe(false);
  });

  it("off-axis ray fan traces at 60% field (some may vignette but not all)", () => {
    const uField = -Math.tan((L.offAxisFieldDeg * Math.PI) / 180);
    const yChief = -(L.B / L.EP.yRatio) * uField;
    let passCount = 0;
    for (const f of L.offAxisFractions) {
      const hOff = f * L.EP.epSD;
      const y0 = yChief + hOff;
      const { clipped } = traceRay(y0, uField, zPos, 0, 0, L.stopPhysSD, false, L);
      if (!clipped) passCount++;
    }
    // At least the chief ray (f=0) should pass; some marginal off-axis may vignette
    expect(passCount).toBeGreaterThanOrEqual(1);
  });

  it("chromatic rays (R, G, B) trace without TIR at inner-pupil heights", () => {
    const h = 0.2 * L.EP.epSD;
    for (const ch of ["R", "G", "B"] as ChromaticChannel[]) {
      const { clipped } = traceRayChromatic(h, 0, zPos, 0, 0, L.stopPhysSD, false, L, ch);
      expect(clipped, `channel ${ch}`).toBe(false);
    }
  });

  it("chromatic dispersion is measurable (LoCA spread > 0)", () => {
    const h = 0.3 * L.EP.epSD;
    const marginalRays: Record<ChromaticChannel, RayTraceResult> = {} as Record<ChromaticChannel, RayTraceResult>;
    for (const ch of ["R", "G", "B"] as ChromaticChannel[]) {
      marginalRays[ch] = traceRayChromatic(h, 0, zPos, 0, 0, L.stopPhysSD, false, L, ch);
    }
    const lastSurfZ = zPos[L.N - 1];
    const spread = computeChromaticRayFanSpread(marginalRays, imgZ, lastSurfZ);
    // Should have measurable chromatic aberration (it's an f/1.5 Sonnar)
    expect(Math.abs(spread.axialInterceptSpreadMm)).toBeGreaterThan(0.001);
  });

  it("rays trace at close focus (t=1) without TIR", () => {
    const { z: zClose } = doLayout(1.0, 0, L);
    const h = 0.2 * L.EP.epSD;
    const { clipped } = traceRay(h, 0, zClose, 1.0, 0, L.stopPhysSD, false, L);
    expect(clipped).toBe(false);
  });

  it("stopped-down rays (f/8) trace without issues", () => {
    // At f/8, stop SD = EP_SD × (f_open / f_stop)
    const stoppedSD = L.stopPhysSD * (L.FOPEN / 8);
    const h = (0.83 * stoppedSD) / L.EP.yRatio; // scale to EP
    const { clipped } = traceRay(h, 0, zPos, 0, 0, stoppedSD, false, L);
    expect(clipped).toBe(false);
  });

  it("ghost mode returns rendering points even when clipped", () => {
    // Deliberately close the iris around an otherwise transmitting pupil ray.
    const h = 0.7 * L.EP.epSD;
    const { clipped, pts, ghostPts } = traceRay(h, 0, zPos, 0, 0, L.stopPhysSD * 0.1, true, L);
    expect(clipped).toBe(true);
    // Preceding valid hits and the clipped span remain available to render.
    expect(pts.length + ghostPts.length).toBeGreaterThan(1);
  });

  it("ghost mode stops after a missed surface while preserving preceding hits", () => {
    const missLens = buildMissAfterFirstHitLens();
    const { z: missZPos } = doLayout(0, 0, missLens);
    const result = traceRay(20, 0, missZPos, 0, 0, 100, true, missLens);

    expect(result.clipped).toBe(true);
    expect(result.pts).toHaveLength(2);
    expect(result.pts[1]).toEqual([missZPos[0], 20]);
    expect(result.ghostPts).toHaveLength(0);
  });
});

/* ── conjugateK with real-ray trace ── */

/** Image height at the sensor for a meridional ray launched at height h with slope h·k. */
function imageHeightAtSensor(L: RuntimeLens, focusT: number, h: number, k: number): number | null {
  const { z, imgZ } = doLayout(focusT, 0, L);
  const ray = traceRay(h, h * k, z, focusT, 0, L.stopPhysSD, true, L);
  const imageHeight = ray.y + ray.u * (imgZ - z[L.N - 1]);
  return isFinite(imageHeight) ? imageHeight : null;
}

/** Bisect the launch slope-per-height that lands the ray on the axis at the sensor. */
function solveKForImageHeight(L: RuntimeLens, focusT: number, h: number): number | null {
  let lo = -0.05;
  let hi = 0.05;
  let loHeight = imageHeightAtSensor(L, focusT, h, lo);
  const hiHeight = imageHeightAtSensor(L, focusT, h, hi);
  if (loHeight === null || hiHeight === null || Math.sign(loHeight) === Math.sign(hiHeight)) return null;

  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    const midHeight = imageHeightAtSensor(L, focusT, h, mid);
    if (midHeight === null) return null;
    if (Math.abs(midHeight) < 1e-9) return mid;
    if (Math.sign(midHeight) === Math.sign(loHeight)) {
      lo = mid;
      loHeight = midHeight;
    } else {
      hi = mid;
    }
  }
  return (lo + hi) / 2;
}

describe("conjugateK", () => {
  const allLenses: [string, RuntimeLens][] = [
    ["ApoLanthar50f2", buildLens(catalogLensData(ApoLantharRaw))],
    ["Nokton50f1", buildLens(catalogLensData(NoktonRaw))],
    ["NikkorZ50mmf18S", buildLens(catalogLensData(NikkorRaw))],
    ["Nikkor105f14E", buildLens(catalogLensData(Nikkor105Raw))],
    ["Sonnar50f15", buildLens(catalogLensData(Sonnar50f15Raw))],
  ];

  it("treats focus below the infinity cutoff as zero conjugate correction", () => {
    const L = buildVariableStopGapLens([1, 10]);
    expect(FOCUS_INFINITY_CUTOFF).toBe(0.003);
    for (const focusT of [0.001, 0.002, FOCUS_INFINITY_CUTOFF - 1e-6]) {
      expect(conjugateK(focusT, 0, L)).toBe(0);
    }
    for (const focusT of [FOCUS_INFINITY_CUTOFF, FOCUS_INFINITY_CUTOFF + 1e-6]) {
      expect(Math.abs(conjugateK(focusT, 0, L))).toBeGreaterThan(1e-8);
    }
  });

  /* Includes the Sonnar50f15 regression case: |K(0)| was 0.00442 with the
   * paraxial trace before the exact-trace rollout. */
  it.each(allLenses)("%s: conjugateK(0) ≈ 0 at infinity", (name, L) => {
    const K = conjugateK(0, 0, L);
    expect(Math.abs(K)).toBeLessThan(1e-4);
  });

  it.each(allLenses)("%s: conjugateK(1.0) is nonzero at close focus", (name, L) => {
    const K = conjugateK(1.0, 0, L);
    expect(Math.abs(K)).toBeGreaterThan(1e-6);
  });

  it("returns 0 gracefully for TIR conditions", () => {
    // Pathological lens that causes TIR at zonal height
    const L = buildLens(catalogLensData(Sonnar50f15Raw));
    // Manually corrupt EP to trigger NaN path
    const badL = { ...L, EP: { ...L.EP, epSD: 1e6 } };
    expect(conjugateK(0, 0, badL)).toBe(0);
  });

  it.each(allLenses)("%s: conjugateK returns finite values at intermediate focus", (name, L) => {
    for (const t of [0.25, 0.5, 0.75]) {
      const K = conjugateK(t, 0, L);
      expect(isFinite(K), `${name}: conjugateK(${t}) must be finite`).toBe(true);
    }
  });

  /* Independent check of the tracked-focus slope: bisect the launch
   * slope-per-height that lands a near-axis ray on the axis at the sensor and
   * require conjugateK to agree. Guards the near-minimum-focus regression first
   * seen on the Fujifilm XF 56 mm (2026-04) without pinning a lens constant. */
  it.each(allLenses)("%s: conjugateK agrees with an independent near-axis image-height solve", (name, L) => {
    for (const focusT of [0.5, 1]) {
      const h = 0.1 * entrancePupilAtState(L.stopPhysSD, focusT, 0, L).epSD;
      const solved = solveKForImageHeight(L, focusT, h);
      expect(solved, `${name}: focusT=${focusT} should bracket a near-axis solve`).not.toBeNull();
      expect(conjugateK(focusT, 0, L), `${name}: focusT=${focusT}`).toBeCloseTo(solved!, 4);
    }
  });

  it("Sonnar50f15: |conjugateK| increases monotonically from t=0 to t=1", () => {
    const L = buildLens(catalogLensData(Sonnar50f15Raw));
    const K0 = Math.abs(conjugateK(0, 0, L)); // ≈ 0
    const K25 = Math.abs(conjugateK(0.25, 0, L));
    const K50 = Math.abs(conjugateK(0.5, 0, L));
    const K75 = Math.abs(conjugateK(0.75, 0, L));
    const K1 = Math.abs(conjugateK(1.0, 0, L));
    expect(K0).toBeLessThan(K25);
    expect(K25).toBeLessThan(K50);
    expect(K50).toBeLessThan(K75);
    expect(K75).toBeLessThan(K1);
  });
});

describe("thick — zoom edge cases", () => {
  it("handles zoomT=1.0 at tele end correctly", () => {
    const L = buildVariableStopGapLens([
      [2.0, 4.0],
      [6.0, 8.0],
      [10.0, 12.0],
    ]);
    expect(thick(0, 0, 1.0, L)).toBe(10.0);
    expect(thick(0, 1, 1.0, L)).toBe(12.0);
  });

  it("handles single-position zoom defensively", () => {
    const range: [number, number][] = [[5.0, 8.0]];
    expect(resolveVariableThickness(5.0, range, true, 0, 0)).toBe(5.0);
    expect(resolveVariableThickness(5.0, range, true, 1, 0)).toBe(8.0);
    expect(resolveVariableThickness(5.0, range, true, 0.5, 0.5)).toBe(6.5);
  });
});

describe("centered aberration-control interpolation", () => {
  it("uses signed travel around the authored center/default position", () => {
    const range: [number, number, number] = [2, 5, 11];

    expect(resolveAberrationThickness(5, range, false, -1, 0)).toBe(2);
    expect(resolveAberrationThickness(5, range, false, -0.5, 0)).toBe(3.5);
    expect(resolveAberrationThickness(5, range, false, 0, 0)).toBe(5);
    expect(resolveAberrationThickness(5, range, false, 0.5, 0)).toBe(8);
    expect(resolveAberrationThickness(5, range, false, 1, 0)).toBe(11);
  });

  it("interpolates all three positions across zoom", () => {
    const range: [number, number, number][] = [
      [2, 5, 11],
      [4, 7, 15],
    ];

    expect(resolveAberrationThickness(5, range, true, -1, 0.5)).toBe(3);
    expect(resolveAberrationThickness(5, range, true, 0, 0.5)).toBe(6);
    expect(resolveAberrationThickness(5, range, true, 1, 0.5)).toBe(13);
  });
});

/* Zoom accessor coverage (eflAtZoom, epAtZoom, halfFieldAtZoom, xpAtZoom, …)
 * lives in zoomOptics.test.ts: shape tests plus a per-accessor dispatch matrix
 * and production-lens anchors. eflAtZoom is used below only as the reference
 * value for eflAtFocus. */

describe("eflAtFocus", () => {
  it("returns static EFL at infinity focus for prime lenses", () => {
    const L = buildLens(catalogLensData(ApoLantharRaw));
    expect(eflAtFocus(0, 0, L)).toBe(L.EFL);
    expect(eflAtFocus(0.001, 0, L)).toBe(L.EFL); // below threshold
  });

  it("returns a different EFL at close focus for internal-focusing lenses", () => {
    const L = buildLens(catalogLensData(Nikkor105Raw));
    const eflInf = eflAtFocus(0, 0, L);
    const eflClose = eflAtFocus(1, 0, L);
    expect(eflInf).toBeCloseTo(L.EFL, 2);
    /* EFL changes at close focus (direction depends on lens design) */
    expect(Math.abs(eflClose - eflInf)).toBeGreaterThan(0.1);
  });

  it("returns zoom-interpolated EFL at infinity for zoom lenses", () => {
    const L = buildLens(catalogLensData(NikkorZ70200Raw));
    expect(eflAtFocus(0, 0, L)).toBeCloseTo(eflAtZoom(0, L), 5);
    expect(eflAtFocus(0, 1, L)).toBeCloseTo(eflAtZoom(1, L), 5);
  });

  it("returns finite positive value at close focus", () => {
    const L = buildLens(catalogLensData(ApoLantharRaw));
    const efl = eflAtFocus(1, 0, L);
    expect(isFinite(efl)).toBe(true);
    expect(efl).toBeGreaterThan(0);
  });
});

function paraxialImageHeight(y0: number, u0: number, focusT: number, zoomT: number, L: RuntimeLens): number {
  const surfaces = stateSurfaces(focusT, zoomT, L);
  const trace = traceParaxialSurfaces(surfaces, y0, u0);
  return trace.y + surfaces[surfaces.length - 1].d * trace.u;
}

/* Guards the diagram's close-focus off-axis field: unit focusing moves the image plane back, so a fixed field angle
 * lands farther out at close focus and, near 1:1 on a macro lens, starts outside the front rim. */
describe("closeFocusFieldAngleDeg", () => {
  it("narrows a field so its chief ray keeps the infinity image height, and leaves infinity focus alone", () => {
    const L = buildRecedingPupilFocusLens();
    const fieldAngleDeg = 5;
    expect(closeFocusFieldAngleDegForRuntimeLens(fieldAngleDeg, 0, 0, L)).toBe(fieldAngleDeg);

    const focusT = 0.5;
    const narrowed = closeFocusFieldAngleDegForRuntimeLens(fieldAngleDeg, focusT, 0, L);
    expect(narrowed).toBeLessThan(fieldAngleDeg);
    const imageHeight = (deg: number, t: number) =>
      chiefRayImageHeightForRuntimeLens(deg, doLayout(t, 0, L).z, t, 0, L);
    const infinityHeight = imageHeight(fieldAngleDeg, 0);
    expect(Math.abs(imageHeight(fieldAngleDeg, focusT))).toBeGreaterThan(Math.abs(infinityHeight) * 1.05);
    /* The scale is paraxial and the chief-ray trace exact, so the heights agree closely, not exactly. */
    expect(Math.abs(imageHeight(narrowed, focusT) / infinityHeight - 1)).toBeLessThan(0.01);
  });
});
