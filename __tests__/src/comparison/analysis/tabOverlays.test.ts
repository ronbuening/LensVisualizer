import { describe, expect, it } from "vitest";
import {
  readAberrationsOverlay,
  readBreathingOverlay,
  readChromaticOverlay,
  readDistortionOverlay,
  readPupilOverlay,
  readVignettingOverlay,
  type TabOverlayReading,
} from "../../../../src/comparison/analysis/tabOverlays.js";
import { createAnalysisComputationContext } from "../../../../src/optics/analysis.js";
import { CATALOG_CONSTRUCTION_FIXTURES } from "../../optics/constructionFixtures.js";
import { analysisRequestForLens, build, buildSimplePositiveElementLens } from "../../optics/testLensFixtures.js";

const context = createAnalysisComputationContext(analysisRequestForLens(buildSimplePositiveElementLens()));
const read = (reading: TabOverlayReading) => {
  if ("unavailable" in reading) throw new Error(reading.unavailable);
  return reading;
};

describe("tab overlay readers", () => {
  it("places distortion by share of image height and reports the edge", () => {
    const curve = context.computeDistortionCurve();
    const { series, metrics } = read(readDistortionOverlay(curve));
    const edge = curve.samples.at(-1)!;
    expect(series.distortion).toHaveLength(1);
    expect(series.distortion[0].points.at(-1)).toEqual({
      x: edge.normalizedImageHeight * 100,
      y: edge.distortionPercent,
    });
    expect(metrics.angle).toEqual({ value: edge.fieldAngleDeg, reason: undefined });
    expect(metrics.height?.value).toBe(Math.abs(edge.imageHeight));

    expect(readDistortionOverlay({ ...curve, samples: [] })).toEqual({
      unavailable: "No distortion curve for this lens state.",
    });
    const missed = read(
      readDistortionOverlay({ ...curve, corner: { status: "unreachable", reason: "trace-failure" } as never }),
    );
    expect(missed.metrics.edge).toEqual({ value: null, reason: "No chief ray reaches the corner." });
  });

  it("draws unvignetted share and relative illumination, breaking a curve where a field has no figure", () => {
    const curve = context.computeVignettingCurve();
    const gap = {
      ...curve,
      samples: curve.samples.map((s, i) => (i === 1 ? { ...s, relativeIllumination: null } : s)),
    };
    const { series, metrics } = read(readVignettingOverlay(gap));
    expect(series.illumination.map((item) => item.key)).toEqual(["unvignetted", "relative"]);
    expect(series.illumination[1].points[1]).toBeNull();
    expect(series.illumination[0].points.at(-1)!.x).toBeCloseTo(100, 6);
    expect(metrics.unvignetted?.value).toBeCloseTo(curve.samples.at(-1)!.unvignettedFraction! * 100, 9);
    expect(readVignettingOverlay({ ...curve, available: false })).toHaveProperty("unavailable");
  });

  it("leaves gaps in the exit-pupil series and reports its measured maximum", () => {
    const lens = build(CATALOG_CONSTRUCTION_FIXTURES["nikon-reflex-nikkor-c-500mm-f8"]);
    const profiles = createAnalysisComputationContext(
      analysisRequestForLens(lens),
    ).computeBothPupilAberrationProfiles();
    const { series, metrics } = read(readPupilOverlay(profiles));

    expect(series.shift[1].points.slice(-3)).toEqual([{ x: 87.5, y: 0.08249011506538295 }, null, null]);
    expect(metrics.exit?.value).toBe(0.08249011506538295);
    expect(series.shift[0].points.at(-1)).toEqual({ x: 100, y: profiles.ep.samples.at(-1)?.epShiftMm });
    expect(metrics.entrance?.value).toBe(profiles.maxAbsEpShiftMm);
  });

  it("omits a telecentric exit pupil and says why its row is empty", () => {
    const profiles = context.computeBothPupilAberrationProfiles();
    const both = read(readPupilOverlay(profiles));
    expect(both.series.shift.map((item) => item.key)).toEqual(["entrance", "exit"]);
    expect(both.metrics.entrance?.value).toBe(profiles.maxAbsEpShiftMm);

    const telecentric = read(
      readPupilOverlay({ ...profiles, xp: { ...profiles.xp, paraxialXpZRelLastSurf: Infinity } }),
    );
    expect(telecentric.series.shift.map((item) => item.key)).toEqual(["entrance"]);
    expect(telecentric.metrics.exit).toEqual({ value: null, reason: "The exit pupil is at infinity (telecentric)." });
    expect(readPupilOverlay({ ...profiles, ep: { ...profiles.ep, samples: [] } })).toHaveProperty("unavailable");
  });

  it("reads breathing across the focus range and reports a lens that does not focus", () => {
    const samples = [
      { focusT: 0, efl: 50, breathingPercent: 0, distanceLabel: "∞" },
      { focusT: 1, efl: 48, breathingPercent: -4, distanceLabel: "0.45 m" },
    ];
    const { series, metrics } = read(readBreathingOverlay(samples));
    expect(series.breathing[0].points).toEqual([
      { x: 0, y: 0 },
      { x: 100, y: -4 },
    ]);
    expect(metrics).toEqual({
      near: { value: -4, reason: undefined },
      farFocal: { value: 50, reason: undefined },
      nearFocal: { value: 48, reason: undefined },
    });
    expect(readBreathingOverlay([])).toEqual({ unavailable: "This lens does not focus, so it has no breathing." });
  });

  it("keeps spherical aberration when field curvature is not computed for the lens", () => {
    const inputs = {
      spherical: context.computeSphericalAberration(),
      profile: context.computeSAProfile(),
      fieldCurvature: context.computeFieldCurvatureBundle(),
    };
    const full = read(readAberrationsOverlay(inputs));
    expect(full.series.spherical[0].points).toHaveLength(inputs.profile.length);
    if (inputs.profile[0].reference) throw new Error("Expected a transverse SA profile");
    expect(full.series.spherical[0].points[0]).toEqual({
      x: inputs.profile[0].fraction * 100,
      y: inputs.profile[0].transverseSaMm * 1000,
    });
    expect(full.series.fieldCurvature.map((item) => item.key)).toEqual(["sagittal", "tangential"]);
    expect(full.metrics.longitudinal?.value).toBe(inputs.spherical!.longitudinalSaUm);

    const folded = read(
      readAberrationsOverlay({ ...inputs, fieldCurvature: null, fieldCurvatureReason: "Folded path." }),
    );
    expect(folded.series.fieldCurvature).toEqual([]);
    expect(folded.series.spherical).toHaveLength(1);
    expect(folded.metrics.astigmatism).toEqual({ value: null, reason: "Folded path." });
  });

  it("charts the spread between color channels and reports the axial spreads", () => {
    const analysis = context.computeChromaticAnalysis();
    const reading = readChromaticOverlay(analysis);
    if (analysis.lateralColor || analysis.longitudinalFocus) {
      const { series, metrics } = read(reading);
      expect(series.lateral).toHaveLength(analysis.lateralColor ? 1 : 0);
      expect(metrics.lateral?.value ?? null).toBe(analysis.lateralColor?.maxLateralSpreadUm ?? null);
    }
    expect(readChromaticOverlay({ lateralColor: null, longitudinalFocus: null })).toEqual({
      unavailable: "No chromatic analysis for this lens state.",
    });
  });
});
