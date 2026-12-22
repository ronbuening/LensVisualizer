import { describe, expect, it } from "vitest";
import { CATALOG_CONSTRUCTION_FIXTURES, buildFixtureLens as buildLens } from "../constructionFixtures.js";
import { createAnalysisComputationContext } from "../../../../src/optics/analysis/analysisContext.js";
import {
  FIELD_MAP_SHIFT_EDGE_INSET,
  fieldMapShiftExtensionUvs,
  fieldMapShiftGeometry,
  type FieldMapShiftNode,
} from "../../../../src/optics/analysis/fieldMap/shiftProfiles.js";
import { createPerspectiveTraceContext } from "../../../../src/optics/perspective/trace.js";
import { prepareRuntimeState } from "../../../../src/optics/state/runtimeAdapters.js";
import { apertureAt } from "../testLensFixtures.js";

const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES["nikon-pc-nikkor-19mm-f4e-ed"]);
const STATE = prepareRuntimeState(L, 0, 0);

function context(shiftMm: number, tiltDeg = 0) {
  return createAnalysisComputationContext({
    preparedState: STATE,
    dynamicEFL: L.EFL,
    ...apertureAt(L, 0, 0),
    perspectiveTraceContext: createPerspectiveTraceContext({
      preparedState: STATE,
      movement: { shiftMm, tiltDeg },
      tiltPivot: L.perspectiveControl?.tiltPivot,
    }),
  });
}

/** Pairs of samples on opposite sides of the axis at one radius. */
function mirroredPairs<Measure extends string>(nodes: readonly FieldMapShiftNode<Measure>[]) {
  return nodes.flatMap((node, i) => {
    const next = nodes[i + 1];
    return next && Math.abs(next.radiusMm - node.radiusMm) < 1e-9 ? [[node, next] as const] : [];
  });
}

/* 3 mm of shift puts the axis a quarter of the half-height above centre, so the vertical samples 3 and 6 mm above and
   below it are the same radii reached from opposite sides. */
describe("field map shift profiles", () => {
  const shifted = context(3);
  const vignetting = shifted.computeFieldMapShiftVignetting()!;
  const fieldCurvature = shifted.computeFieldMapShiftFieldCurvature()!;
  const chromatic = shifted.computeFieldMapShiftChromatic()!;

  it("lands the axis off the frame centre by the shift, and has no profile with tilt or without movement", () => {
    expect(vignetting.geometry).toEqual({ axis: { xMm: 0, yMm: -3 }, halfWidthMm: 18, halfHeightMm: 12 });
    expect(fieldMapShiftGeometry(context(3, 2).request.perspectiveTraceContext!)).toBeNull();
    expect(context(3, 2).computeFieldMapShiftVignetting()).toBeNull();
    expect(context(0).computeFieldMapShiftVignetting()).toBeNull();
  });

  it("keeps the moved tab's own values at the sensor points that tab samples", () => {
    const tab = shifted.computePerspectiveVignettingAnalysis().samples;
    expect(tab).toHaveLength(9);
    for (const sample of tab) {
      const node = vignetting.nodes.find((n) => n.sensorUv.u === 0 && n.sensorUv.v === sample.requestedSensorUv.v);
      expect(node?.values.illumination).toBe(sample.transmittedGeometricFactorNormalizedToZeroCenter);
      expect(node?.values.unvignetted).toBe(sample.throughput?.absoluteGeometricTransmission);
      expect(node?.radiusMm).toBeCloseTo(Math.abs(sample.requestedSensorUv.v * 12 + 3), 12);
    }

    const focus = shifted.computePerspectiveFieldAberrations().fieldCurvature.samples;
    for (const sample of focus.filter((s) => Math.abs(s.requestedSensorUv.v) < 1)) {
      const node = fieldCurvature.nodes.find((n) => n.sensorUv.u === 0 && n.sensorUv.v === sample.requestedSensorUv.v);
      expect(node?.values.tangentialFocus).toBe(sample.tangential.bestFocus?.normalOffsetMm);
      expect(node?.values.astigmatism).toBe(Math.abs(sample.astigmaticDifferenceMm!));
    }
  });

  it("reads the same value from either side of the axis at one radius", () => {
    const agree = (a: number | null, b: number | null) => {
      expect(a).not.toBeNull();
      expect(Math.abs(a! - b!)).toBeLessThan(1e-6 * Math.max(1, Math.abs(a!)));
    };
    expect(mirroredPairs(vignetting.nodes).map(([a]) => a.radiusMm)).toEqual([3, 6, 9]);
    for (const [a, b] of mirroredPairs(vignetting.nodes)) agree(a.values.illumination, b.values.illumination);
    // The 9 mm pair's upper sample sits on the format boundary, which the focus and colour profiles leave out.
    expect(mirroredPairs(fieldCurvature.nodes).map(([a]) => a.radiusMm)).toEqual([3, 6]);
    for (const [a, b] of mirroredPairs(fieldCurvature.nodes)) {
      agree(a.values.tangentialFocus, b.values.tangentialFocus);
      agree(a.values.sagittalFocus, b.values.sagittalFocus);
      agree(a.values.astigmatism, b.values.astigmatism);
    }
    for (const [a, b] of mirroredPairs(chromatic.nodes)) agree(a.values.lateralColor, b.values.lateralColor);
  });

  it("extends past the vertical line to the farthest corner, staying inside the boundary for focus and colour", () => {
    const corner = vignetting.nodes.at(-1)!;
    expect(corner.sensorUv).toEqual({ u: 1, v: 1 });
    expect(corner.radiusMm).toBeCloseTo(Math.hypot(18, 15), 12);
    expect(corner.values.illumination).toBeGreaterThan(0);

    const edge = 1 - FIELD_MAP_SHIFT_EDGE_INSET;
    for (const profile of [fieldCurvature, chromatic]) {
      expect(profile.nodes.every((n) => Math.max(Math.abs(n.sensorUv.u), Math.abs(n.sensorUv.v)) <= edge + 1e-12)).toBe(
        true,
      );
      expect(profile.nodes.at(-1)!.sensorUv.u).toBeCloseTo(edge, 12);
      expect(profile.nodes.at(-1)!.sensorUv.v).toBeCloseTo(edge, 12);
    }
    expect(fieldCurvature.nodes.at(-1)!.values.sagittalFocus).not.toBeNull();
    expect(chromatic.nodes.at(-1)!.values.lateralColor).toBeGreaterThan(chromatic.nodes[1].values.lateralColor!);
    // Nothing is added once the samples already reach the corner.
    expect(fieldMapShiftExtensionUvs(vignetting.geometry, Math.hypot(18, 15))).toEqual([]);
  });
});
