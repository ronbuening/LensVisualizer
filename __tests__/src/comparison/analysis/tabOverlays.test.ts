import { describe, expect, it } from "vitest";
import { buildScorecardRow, formatScorecardDelta } from "../../../../src/comparison/analysis/scorecard.js";
import {
  ABERRATIONS_OVERLAY,
  CHROMATIC_OVERLAY,
  DISTORTION_OVERLAY,
  PUPIL_OVERLAY,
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
    expect(metrics.angle).toMatchObject({ value: edge.fieldAngleDeg, basis: "chief-ray" });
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

  it("carries the note on a curve traced with an object at infinity, and compares it only with its like", () => {
    const near = context.computeVignettingCurve();
    const mirror = read(readVignettingOverlay({ ...near, infinityObjectReason: "design-path" }));
    const refractive = read(readVignettingOverlay(near));
    expect(mirror.notice).toContain("traced with an object at infinity");
    expect(refractive.notice).toBeUndefined();
    const edge = (a: typeof mirror, b: typeof mirror) =>
      buildScorecardRow("unvignetted", "Edge", [a.metrics.unvignetted, b.metrics.unvignetted], "share");
    expect(edge(mirror, refractive)).toMatchObject({
      label: "Edge (A object at infinity, B object in focus)",
      delta: null,
    });
    expect(edge(mirror, mirror)).toMatchObject({ label: "Edge", delta: 0 });
  });

  it("leaves gaps in the exit-pupil series and reports its measured maximum", () => {
    const lens = build(CATALOG_CONSTRUCTION_FIXTURES["nikon-reflex-nikkor-c-500mm-f8"]);
    const profiles = createAnalysisComputationContext(
      analysisRequestForLens(lens),
    ).computeBothPupilAberrationProfiles();
    const { series, metrics } = read(readPupilOverlay(profiles));

    expect(series.shift[1].points.slice(-3)).toEqual([{ x: 87.5, y: 0.08249011506538295 }, null, null]);
    expect(metrics.exit?.value).toBe(0.08249011506538295);
    expect(metrics.exit?.coverage?.fraction).toBe(0.875);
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
    expect(full.metrics.astigmatism?.coverage?.fraction).toBe(1);

    // A sequential field without a focus breaks the curve rather than being drawn at zero shift.
    const curvature = inputs.fieldCurvature!.fieldCurvature!;
    const gap = read(
      readAberrationsOverlay({
        ...inputs,
        fieldCurvature: {
          ...inputs.fieldCurvature!,
          fieldCurvature: {
            ...curvature,
            curveFields: curvature.curveFields.map((field, i) => (i === 1 ? { ...field, usable: false } : field)),
          },
        },
      }),
    );
    expect(gap.series.fieldCurvature[0].points).toHaveLength(curvature.curveFields.length);
    expect(gap.series.fieldCurvature[0].points[1]).toBeNull();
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
    if (!analysis.lateralColor) throw new Error("Expected lateral color");
    const zoneMean = read(
      readChromaticOverlay({ ...analysis, lateralColor: { ...analysis.lateralColor, reference: "annulus-pair" } }),
    );
    const chief = read(reading);
    expect([chief, zoneMean].map(({ series }) => series.lateral[0].key)).toEqual(["spread", "zoneSpread"]);
    expect([chief, zoneMean].map(({ metrics }) => metrics.lateral?.basis)).toEqual(["chief-ray", "zone-mean"]);
    expect(chief.metrics.lateral?.coverage?.fraction).toBe(1);
    expect(readChromaticOverlay({ lateralColor: null, longitudinalFocus: null })).toEqual({
      unavailable: "No chromatic analysis for this lens state.",
    });
  });
});

/** One overlay table row, as OverlayComparison builds it from two readings. */
function overlayRow(
  spec: { metrics: readonly { id: string; label: string; format: never; digits?: number }[] } | typeof PUPIL_OVERLAY,
  id: string,
  a: TabOverlayReading,
  b: TabOverlayReading,
) {
  const metric = spec.metrics.find((item) => item.id === id)!;
  return buildScorecardRow(id, metric.label, [read(a).metrics[id], read(b).metrics[id]], metric.format, metric.digits);
}

describe("overlay rows read through the tab readers", () => {
  const contextFor = (key: string, sampling?: object) => {
    const request = analysisRequestForLens(build(CATALOG_CONSTRUCTION_FIXTURES[key]));
    return createAnalysisComputationContext(
      sampling ? { ...request, sampling: { ...request.sampling, ...sampling } } : request,
    );
  };
  const pupils = (key: string, sampling?: object) =>
    readPupilOverlay(contextFor(key, sampling).computeBothPupilAberrationProfiles());

  it("compares exit-pupil maxima through the shorter annulus range and keeps different references apart", () => {
    const minolta = pupils("minolta-af-reflex-500mm-f8");
    const vivitar = pupils("vivitar-s1-450-f45");
    const canon = pupils("canon-ef-50mm-f18");
    for (const [a, b, first] of [
      [minolta, vivitar, 0],
      [vivitar, minolta, 1],
    ] as const) {
      const row = overlayRow(PUPIL_OVERLAY, "exit", a, b);
      expect(row.label).toBe("Max exit-pupil shift through 62.5% of each lens's half-field");
      // The Vivitar's own maximum lies beyond 62.5%; through 62.5% it is smaller.
      const shown = [row.a!, row.b!];
      expect(shown[first]).toBeCloseTo(0.325, 3);
      expect(shown[1 - first]).toBeCloseTo(0.187, 3);
      expect(read(vivitar).metrics.exit!.value).toBeCloseTo(0.483, 3);
    }
    expect(overlayRow(PUPIL_OVERLAY, "exit", minolta, canon)).toMatchObject({
      label: "Max exit-pupil shift (A annulus-pair bisector to 62.5%, B chief ray to 100% of its half-field)",
      delta: null,
    });
    expect(overlayRow(PUPIL_OVERLAY, "exit", canon, minolta)).toMatchObject({
      label: "Max exit-pupil shift (A chief ray to 100%, B annulus-pair bisector to 62.5% of its half-field)",
      delta: null,
    });
  });

  it("ends a common range at the last field both lenses sampled", () => {
    const row = overlayRow(
      PUPIL_OVERLAY,
      "exit",
      pupils("minolta-af-reflex-500mm-f8", { pupilAberrationSampleCount: 17 }),
      pupils("vivitar-s1-450-f45", { pupilAberrationSampleCount: 5 }),
    );
    expect(row.label).toBe("Max exit-pupil shift through 50% of each lens's half-field");
    expect(row.b).toBeCloseTo(0.1192, 4);
  });

  it("leaves a lateral-color field that loses a channel out of the range and keeps an interior maximum", () => {
    const analysis = contextFor("sonnar-50f15").computeChromaticAnalysis();
    const lateral = analysis.lateralColor!;
    expect(lateral.fields.map((field) => field.fieldFraction)).toEqual([0, 0.25, 0.5, 0.75, 1]);
    const edgeLost = {
      ...analysis,
      lateralColor: {
        ...lateral,
        fields: lateral.fields.map((field, i) =>
          i === 4 ? { ...field, lateralSpreadUm: 400, omittedChannels: [{ channel: "R", reason: "x" }] } : field,
        ),
      },
    } as typeof analysis;
    const interior = Math.max(...lateral.fields.slice(0, 4).map((field) => field.lateralSpreadUm!));
    expect(interior).toBeGreaterThan(lateral.fields[3].lateralSpreadUm!);
    for (const [a, b] of [
      [edgeLost, analysis],
      [analysis, edgeLost],
    ]) {
      const row = overlayRow(CHROMATIC_OVERLAY, "lateral", readChromaticOverlay(a), readChromaticOverlay(b));
      expect(row).toMatchObject({
        label: "Max lateral color through 75% of each lens's half-field",
        a: interior,
        b: interior,
      });
      expect(formatScorecardDelta(row)).toBe("+0.0 µm");
    }
  });

  it("names each lens's axial zone and edge-focus field when they differ", () => {
    const planar = contextFor("zeiss-planar-t-50f14").computeChromaticAnalysis();
    const canon = contextFor("canon-ef-50mm-f18").computeChromaticAnalysis();
    expect(
      overlayRow(CHROMATIC_OVERLAY, "longitudinal", readChromaticOverlay(planar), readChromaticOverlay(canon)),
    ).toMatchObject({
      label: "Longitudinal color spread (A at 90%, B at 97% of its stop radius)",
      delta: null,
    });

    const inputs = {
      spherical: context.computeSphericalAberration(),
      profile: context.computeSAProfile(),
      fieldCurvature: context.computeFieldCurvatureBundle(),
    };
    const curvature = inputs.fieldCurvature!.fieldCurvature!;
    const short = {
      ...inputs,
      fieldCurvature: {
        ...inputs.fieldCurvature!,
        fieldCurvature: {
          ...curvature,
          fields: curvature.fields.map((field) => (field.fieldFraction === 1 ? { ...field, usable: false } : field)),
        },
      },
    };
    const lastUsable = curvature.fields.filter((field) => field.fieldFraction < 1).at(-1)!.fieldFraction;
    expect(
      overlayRow(ABERRATIONS_OVERLAY, "edgeSagittal", readAberrationsOverlay(short), readAberrationsOverlay(inputs)),
    ).toMatchObject({
      label: `Edge sagittal focus shift (A at ${lastUsable * 100}%, B at 100% of its half-field)`,
      delta: null,
    });
    expect(
      overlayRow(ABERRATIONS_OVERLAY, "edgeSagittal", readAberrationsOverlay(inputs), readAberrationsOverlay(inputs)),
    ).toMatchObject({ label: "Edge sagittal focus shift", delta: 0 });
  });

  const aberrations = (key: string, sampling?: object) => {
    const lens = contextFor(key, sampling);
    return readAberrationsOverlay({
      spherical: lens.computeSphericalAberration(),
      profile: lens.computeSAProfile(),
      fieldCurvature: lens.computeFieldCurvatureBundle(),
    });
  };

  it("reads the astigmatic maximum again through the range both annulus lenses cover", () => {
    const row = overlayRow(
      ABERRATIONS_OVERLAY,
      "astigmatism",
      aberrations("vivitar-s1-450-f45"),
      aberrations("minolta-af-reflex-500mm-f8"),
    );
    expect(row.label).toBe("Max astigmatic difference through 62.5% of each lens's half-field");
    expect(row.a).toBeCloseTo(216.47, 1);
    expect(row.b).toBeCloseTo(1029.78, 1);
  });

  it("gives no difference when both maxima cover only the axis", () => {
    const grid = { pupilAberrationSampleCount: 2, fieldCurvatureCurveFieldFractions: [0, 1] };
    for (const [id, a, b] of [
      ["exit", pupils("minolta-af-reflex-500mm-f8", grid), pupils("minolta-250mm-f56-rf", grid)],
      ["astigmatism", aberrations("minolta-af-reflex-500mm-f8", grid), aberrations("minolta-250mm-f56-rf", grid)],
    ] as const) {
      const spec = id === "exit" ? PUPIL_OVERLAY : ABERRATIONS_OVERLAY;
      expect(overlayRow(spec, id, a, b)).toMatchObject({
        label: `${spec.metrics.find((metric) => metric.id === id)!.label} (A to 0%, B to 0% of its half-field)`,
        delta: null,
      });
    }
  });

  it("names a shared edge-focus field short of the edge and keeps its difference", () => {
    const inputs = {
      spherical: context.computeSphericalAberration(),
      profile: context.computeSAProfile(),
      fieldCurvature: context.computeFieldCurvatureBundle(),
    };
    const curvature = inputs.fieldCurvature!.fieldCurvature!;
    const short = readAberrationsOverlay({
      ...inputs,
      fieldCurvature: {
        ...inputs.fieldCurvature!,
        fieldCurvature: {
          ...curvature,
          fields: curvature.fields.map((field) => (field.fieldFraction === 1 ? { ...field, usable: false } : field)),
        },
      },
    });
    const lastUsable = curvature.fields.filter((field) => field.fieldFraction < 1).at(-1)!.fieldFraction;
    expect(overlayRow(ABERRATIONS_OVERLAY, "edgeTangential", short, short)).toMatchObject({
      label: `Edge tangential focus shift at ${lastUsable * 100}% of each lens's half-field`,
      delta: 0,
    });
  });

  it("names each fisheye's projection and edge image height", () => {
    const distortion = (key: string) => readDistortionOverlay(contextFor(key).computeDistortionCurve());
    const [fisheye, rectilinear] = [distortion("canon-ef-15mm-f28-fisheye"), distortion("canon-ef-50mm-f18")];
    const row = (id: string) => overlayRow(DISTORTION_OVERLAY, id, fisheye, rectilinear);
    expect(row("edge")).toMatchObject({
      label:
        "Edge distortion (A equisolid-angle reference at 80%, B rectilinear reference at 100% of its edge image height)",
      delta: null,
    });
    expect(row("height")).toMatchObject({
      label: "Edge image height (A at 80%, B at 100% of its edge image height)",
      delta: null,
    });
  });
});
