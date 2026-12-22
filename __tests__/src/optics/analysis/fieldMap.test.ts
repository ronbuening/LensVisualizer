import { describe, expect, it } from "vitest";
import { fieldMapFrame, fieldMapFrameReachMm } from "../../../../src/optics/analysis/fieldMap/frameGeometry.js";
import {
  contourRadii,
  radialProfile,
  radialProfileExtentMm,
  radialProfileRange,
  readRadialProfile,
} from "../../../../src/optics/analysis/fieldMap/radialProfile.js";

describe("field map radial profile", () => {
  const rising = radialProfile([
    { radiusMm: 20, value: 4, fieldAngleDeg: 40 },
    { radiusMm: 0, value: 0, fieldAngleDeg: 0 },
    { radiusMm: 10, value: 1, fieldAngleDeg: 20 },
  ]);

  it("orders nodes by radius and keeps their values", () => {
    expect(rising.nodes.map((node) => node.radiusMm)).toEqual([0, 10, 20]);
    expect(rising.nodes.map((node) => node.value)).toEqual([0, 1, 4]);
  });

  it("reads nodes exactly and interpolates linearly between them", () => {
    expect(readRadialProfile(rising, 10)).toEqual({ value: 1, fieldAngleDeg: 20 });
    expect(readRadialProfile(rising, 15)).toEqual({ value: 2.5, fieldAngleDeg: 30 });
    expect(readRadialProfile(rising, 20.5)).toBeNull();
  });

  it("places a contour where the straight segment crosses the level", () => {
    expect(contourRadii(rising, 0.5)).toEqual([5]);
    expect(contourRadii(rising, 2.5)).toEqual([15]);
    expect(contourRadii(rising, 9)).toEqual([]);
  });

  it("draws one ring per crossing of a profile that turns back", () => {
    const hump = radialProfile([
      { radiusMm: 0, value: 0 },
      { radiusMm: 10, value: 10 },
      { radiusMm: 20, value: 0 },
    ]);
    expect(contourRadii(hump, 5)).toEqual([5, 15]);
    // A level the profile only touches is one ring, and a level it starts on is none at the axis.
    expect(contourRadii(hump, 10)).toEqual([10]);
    expect(contourRadii(hump, 0)).toEqual([20]);
  });

  it("breaks at a sample without a value", () => {
    const gapped = radialProfile([
      { radiusMm: 0, value: 0 },
      { radiusMm: 10, value: null },
      { radiusMm: 20, value: 4 },
      { radiusMm: 30, value: Number.NaN },
    ]);
    expect(readRadialProfile(gapped, 5)).toBeNull();
    expect(contourRadii(gapped, 2)).toEqual([]);
    expect(radialProfileRange(gapped)).toEqual({ min: 0, max: 4 });
    expect(radialProfileExtentMm(gapped)).toBe(20);
    expect(radialProfileRange(radialProfile([{ radiusMm: 0, value: null }]))).toBeNull();
  });
});

describe("field map frame", () => {
  it("uses the declared format and no rectangle without one", () => {
    expect(fieldMapFrame("135-full-frame").rect).toEqual({ widthMm: 36, heightMm: 24 });
    expect(fieldMapFrame(undefined).rect).toBeNull();
    expect(fieldMapFrameReachMm(fieldMapFrame(undefined))).toBeNull();
  });

  it("reaches the farthest corner from a shifted axis", () => {
    expect(fieldMapFrameReachMm(fieldMapFrame("135-full-frame"))).toBeCloseTo(Math.hypot(18, 12), 12);
    const shifted = fieldMapFrame("135-full-frame", { xMm: 0, yMm: -8 });
    expect(fieldMapFrameReachMm(shifted)).toBeCloseTo(Math.hypot(18, 20), 12);
  });
});
