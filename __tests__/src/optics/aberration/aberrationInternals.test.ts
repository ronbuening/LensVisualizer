import { createImageSurfaceShape } from "../../../../src/optics/geometry/imageSurface.js";
import { describe, expect, it } from "vitest";
import {
  axialIntercept,
  bestFocusPlane,
  bestRelativeFocusPlane,
  peakAtPlane,
  rmsAtPlane,
  transverseCoordinateAtPlane,
} from "../../../../src/optics/analysis/aberration/shared.js";
import type { RealRayHit, TransverseFocusHit } from "../../../../src/optics/analysis/aberration/shared.js";
import {
  SPOT_ENCIRCLED_ENERGY_MIN_SAMPLES,
  computeSpotMetrics,
} from "../../../../src/optics/analysis/aberration/spotMetrics.js";
import { sampleCircularPupil } from "../../../../src/optics/analysis/sampling.js";

describe("aberration shared helpers", () => {
  it("returns null for axial intercepts when the slope is too small", () => {
    expect(axialIntercept(1, 1e-13, 10)).toBeNull();
  });

  it("computes axial intercepts for valid slopes", () => {
    expect(axialIntercept(2, 0.5, 10)).toBeCloseTo(6, 6);
  });

  it("computes RMS, peak, and best focus from a synthetic ray bundle", () => {
    const hits: RealRayHit[] = [
      { coordinate: 1, fraction: 0.1, signedFraction: 0.1, slope: -0.5, y: 1, u: -0.5, intercept: 2, imageHeight: 0 },
      {
        coordinate: -1,
        fraction: 0.1,
        signedFraction: -0.1,
        slope: 0.5,
        y: -1,
        u: 0.5,
        intercept: 2,
        imageHeight: 0,
      },
      { coordinate: 2, fraction: 0.5, signedFraction: 0.5, slope: -1, y: 2, u: -1, intercept: 2, imageHeight: 0 },
      {
        coordinate: -2,
        fraction: 0.5,
        signedFraction: -0.5,
        slope: 1,
        y: -2,
        u: 1,
        intercept: 2,
        imageHeight: 0,
      },
    ];

    expect(bestFocusPlane(hits, 0)).toBeCloseTo(2, 6);
    expect(rmsAtPlane(hits, 0, 2, null)).toBeCloseTo(0, 6);
    expect(peakAtPlane(hits, 0, 2, null)).toBeCloseTo(0, 6);
  });

  it("solves best focus from generic transverse coordinate and slope pairs", () => {
    const hits: TransverseFocusHit[] = [
      { coordinate: 1.5, slope: -0.5 },
      { coordinate: 0.75, slope: -0.25 },
      { coordinate: -0.75, slope: 0.25 },
      { coordinate: -1.5, slope: 0.5 },
    ];

    expect(bestFocusPlane(hits, 10)).toBeCloseTo(13, 6);
    expect(transverseCoordinateAtPlane(hits[0], 10, 13, null)).toBeCloseTo(0, 6);
    expect(rmsAtPlane(hits, 10, 13, null)).toBeCloseTo(0, 6);
  });

  it("lands transverse coordinates on a curved image surface moved to the plane", () => {
    const sphere = createImageSurfaceShape({ R: -50, sd: 20 });
    const hit: TransverseFocusHit = { coordinate: 4, slope: 0.2, referenceZ: 0 };
    const y = transverseCoordinateAtPlane(hit, 0, 10, sphere);
    /* The surface bends toward the ray source, so it meets the rising ray before the vertex plane does. */
    expect(y).toBeLessThan(transverseCoordinateAtPlane(hit, 0, 10, null));
    expect(10 + sphere.sagAt(0, y) - (y - 4) / 0.2).toBeCloseTo(0, 9);
    expect(rmsAtPlane([hit], 0, 10, sphere)).toBeCloseTo(Math.abs(y), 12);
  });

  it("solves relative focus from generic transverse hits", () => {
    const referenceHit = { coordinate: 0.2, slope: -0.1 };
    const hits: TransverseFocusHit[] = [
      referenceHit,
      { coordinate: 0.1, slope: -0.05 },
      { coordinate: -0.1, slope: 0.05 },
      { coordinate: -0.2, slope: 0.1 },
    ];

    expect(bestRelativeFocusPlane(hits, referenceHit, 4)).toBeCloseTo(6, 6);
  });

  it("falls back to the last surface when all transverse slopes are degenerate", () => {
    const hits: TransverseFocusHit[] = [
      { coordinate: 1, slope: 0 },
      { coordinate: -1, slope: 0 },
    ];

    expect(bestFocusPlane(hits, 7)).toBe(7);
    expect(bestRelativeFocusPlane(hits, hits[0], 7)).toBe(7);
  });
});

describe("computeSpotMetrics", () => {
  /* Ten equal rays in pairs at 1…5 on one line: sorted distances 1,1,2,2,3,3,4,4,5,5 about a centroid at zero. */
  const line = [1, 2, 3, 4, 5].flatMap((d) => [
    { x: d, y: 0, weight: 1 },
    { x: -d, y: 0, weight: 1 },
  ]);

  it("takes the radius of the ray at sorted index ceil(f·n) − 1 when the weights are equal", () => {
    const spot = computeSpotMetrics(line)!;
    expect(spot.centroidX).toBe(0);
    expect(spot.centroidY).toBe(0);
    expect(spot.rmsRadius).toBeCloseTo(Math.sqrt(11), 12);
    expect(spot.ee50Radius).toBe(3);
    expect(spot.ee80Radius).toBe(4);
    /* A shifted spot is measured about its own centroid. */
    const shifted = computeSpotMetrics(line.map((point) => ({ ...point, x: point.x + 7, y: 2 })))!;
    expect([shifted.centroidX, shifted.centroidY, shifted.ee50Radius, shifted.ee80Radius]).toEqual([7, 2, 3, 4]);
  });

  it("encloses energy, not ray count, and withholds the radii from a sparse or empty spot", () => {
    /* A core holding 60 % of the energy, and a ring of ten rays at radius 2 sharing the rest. */
    const ring = Array.from({ length: 10 }, (_, i) => ({
      x: 2 * Math.cos((2 * Math.PI * i) / 10),
      y: 2 * Math.sin((2 * Math.PI * i) / 10),
      weight: 0.04,
    }));
    const weighted = computeSpotMetrics([{ x: 0, y: 0, weight: 0.6 }, ...ring])!;
    expect(weighted.ee50Radius).toBeCloseTo(0, 12);
    expect(weighted.ee80Radius).toBeCloseTo(2, 12);
    expect(weighted.rmsRadius).toBeCloseTo(Math.sqrt(0.4 * 4), 12);

    expect(SPOT_ENCIRCLED_ENERGY_MIN_SAMPLES).toBe(10);
    const sparse = computeSpotMetrics(line.slice(0, 9))!;
    expect(sparse.rmsRadius).toBeGreaterThan(0);
    expect([sparse.ee50Radius, sparse.ee80Radius]).toEqual([null, null]);
    expect(computeSpotMetrics([])).toBeNull();
    expect(computeSpotMetrics(line.map((point) => ({ ...point, weight: 0 })))).toBeNull();
  });

  it("matches a uniformly filled disc: half the energy inside R/√2, four fifths inside R·√0.8", () => {
    const R = 0.05;
    /* Forty equal-area rings of forty rays: each ring sits at the root-mean-square radius of its annulus. */
    const disc = sampleCircularPupil(Array.from({ length: 40 }, () => 40)).map((sample) => ({
      x: sample.xFraction * R,
      y: sample.yFraction * R,
      weight: sample.weight,
    }));
    const spot = computeSpotMetrics(disc)!;
    /* A radius is resolved to the ring that holds it; the widest of these rings spans less than 0.02 R near them. */
    expect(Math.abs(spot.ee50Radius! - R * Math.SQRT1_2)).toBeLessThan(0.02 * R);
    expect(Math.abs(spot.ee80Radius! - R * Math.sqrt(0.8))).toBeLessThan(0.02 * R);
    /* The rings' mean square radius is that of the disc exactly. */
    expect(spot.rmsRadius).toBeCloseTo(R * Math.SQRT1_2, 12);
  });
});
