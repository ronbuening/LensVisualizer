import { describe, expect, it } from "vitest";
import {
  buildHeavyScorecardRows,
  buildScorecardRow,
  buildScorecardRows,
  formatScorecardDelta,
  formatScorecardValue,
  scorecardDeltaSignificant,
  type ScorecardHeavyInputs,
} from "../../../../src/comparison/analysis/scorecard.js";
import {
  ABERRATIONS_OVERLAY,
  readAberrationsOverlay,
  readBreathingOverlay,
  vignettingOverlaySpec,
} from "../../../../src/comparison/analysis/tabOverlays.js";
import {
  computeOpticalSummary,
  createAnalysisComputationContext,
  computeFocusBreathingSeries,
  type OpticalSummaryMetrics,
} from "../../../../src/optics/analysis.js";
import { analysisRequestForLens, build, buildSimplePositiveElementLens } from "../../optics/testLensFixtures.js";
import ReferenceCassegrainMovingFocus from "../../../../src/lens-data/reference/ReferenceCassegrainMovingFocus.data.js";
import ReflexNikkorNew from "../../../../src/lens-data/nikon/NikonReflexNikkor500mmf8New.data.js";
import CanonEF50 from "../../../../src/lens-data/canon/CanonEF50mmf18.data.js";
import PlanarT50 from "../../../../src/lens-data/carl-zeiss-oberkochen/CarlZeissPlanarT50mmf14.data.js";

const base = computeOpticalSummary(analysisRequestForLens(buildSimplePositiveElementLens()));
const summary = (changes: Partial<OpticalSummaryMetrics>): OpticalSummaryMetrics => ({ ...base, ...changes });

describe("comparison scorecard rows", () => {
  it("reports lens B minus lens A in each metric's unit", () => {
    const rows = buildScorecardRows(
      summary({ currentEFLMm: 85, totalTrackMm: 92.4, bfdMm: 41, telephotoRatio: 1.09, breathingPercent: -2.5 }),
      summary({ currentEFLMm: 90, totalTrackMm: 118.7, bfdMm: 33.5, telephotoRatio: 1.32, breathingPercent: 1 }),
    );
    const byId = Object.fromEntries(rows.map((row) => [row.id, row]));
    expect(rows.map((row) => row.id)).toEqual([
      "currentEfl",
      "imageSpaceFNumber",
      "workingFNumber",
      "entrancePupil",
      "halfField",
      "breathing",
      "totalTrack",
      "backFocus",
      "telephotoRatio",
    ]);
    expect(byId.totalTrack).toMatchObject({ label: "Total track", a: 92.4, b: 118.7, format: "mm" });
    for (const row of rows) {
      if (row.a !== null && row.b !== null) expect(row.delta).toBeCloseTo(row.b - row.a, 2);
    }
    expect(formatScorecardDelta(byId.totalTrack)).toBe("+26.3 mm");
    expect(formatScorecardDelta(byId.backFocus)).toBe("−7.5 mm");
    expect(formatScorecardDelta(byId.breathing)).toBe("+3.5 pt");
    expect(formatScorecardValue(byId.breathing.a, "percent")).toBe("−2.5%");
    expect(formatScorecardValue(byId.telephotoRatio.b, "ratio")).toBe("1.32");
    expect(formatScorecardValue(2, "fNumber")).toBe("f/2.00");
  });

  it("mutes differences below the metric's threshold", () => {
    const [focal] = buildScorecardRows(summary({ currentEFLMm: 50 }), summary({ currentEFLMm: 50.04 }));
    expect(scorecardDeltaSignificant(focal)).toBe(false);
    const [wider] = buildScorecardRows(summary({ currentEFLMm: 50 }), summary({ currentEFLMm: 50.2 }));
    expect(scorecardDeltaSignificant(wider)).toBe(true);
  });

  it("shows folded availability per lens for both the breathing comparison and scorecard", () => {
    const unavailable = analysisRequestForLens(build(ReflexNikkorNew), 1);
    const solved = analysisRequestForLens(build(ReferenceCassegrainMovingFocus), 1);
    const reason = "Focus breathing needs a first-order solve this folded path does not have yet.";
    const rows = buildScorecardRows(computeOpticalSummary(unavailable), computeOpticalSummary(solved));
    expect(rows.find((row) => row.id === "breathing")).toMatchObject({
      a: null,
      b: expect.closeTo(-1.986, 3),
      reasons: { a: reason },
    });
    expect(rows.find((row) => row.id === "workingFNumber")?.reasons?.a).toBe(
      "Finite-distance launch is not modelled on this optical path yet.",
    );
    expect(readBreathingOverlay(computeFocusBreathingSeries(unavailable))).toEqual({ unavailable: reason });
    expect(readBreathingOverlay(computeFocusBreathingSeries(solved))).toMatchObject({
      metrics: { near: { value: expect.closeTo(-1.986, 3) } },
    });
  });

  it("leaves a side without a value, and its row's difference, empty with the reason", () => {
    const rows = buildScorecardRows(
      summary({ telephotoRatio: null, opticalPath: "folded", workingFNumber: { status: "vignetted" } as never }),
      summary({ telephotoRatio: 1.2 }),
    );
    const telephoto = rows.find((row) => row.id === "telephotoRatio")!;
    expect(telephoto).toMatchObject({ a: null, b: 1.2, delta: null });
    expect(telephoto.reasons).toEqual({ a: "Not defined on a folded path.", b: undefined });
    expect(formatScorecardValue(telephoto.a, "ratio")).toBe("—");
    expect(formatScorecardDelta(telephoto)).toBe("—");
    expect(rows.find((row) => row.id === "workingFNumber")!.reasons?.a).toBe("The axial marginal ray is vignetted.");
    const tilted = buildScorecardRows(
      summary({ workingFNumber: { status: "unavailable", reason: "axial-plane-working-f-number" } }),
      base,
    );
    expect(tilted.find((row) => row.id === "workingFNumber")!.reasons?.a).toBe(
      "Working f-number requires an axial image plane on a folded optical path.",
    );

    // A summary still on its way marks every row pending rather than empty.
    expect(buildScorecardRows(null, base).every((row) => row.pending && row.a === null && row.delta === null)).toBe(
      true,
    );
  });

  it("labels which lens has zonal SA and gives each annular range", () => {
    const annular = {
      sphericalAberration: {
        reference: "annulus-zone",
        innerStopHeightMm: 6,
        outerStopHeightMm: 30,
        longitudinalSaUm: -1031,
      },
    } as ScorecardHeavyInputs;
    const classical = { sphericalAberration: { longitudinalSaUm: 50 } } as ScorecardHeavyInputs;
    const row = (a: ScorecardHeavyInputs, b: ScorecardHeavyInputs) =>
      buildHeavyScorecardRows(a, b).find(({ id }) => id === "sphericalAberration")!;

    expect(row(annular, classical)).toMatchObject({
      label: "Zonal SA across the annulus (A 6.00–30.00 mm) / Longitudinal spherical aberration (B)",
      a: -1031,
      b: 50,
      delta: null,
    });
    expect(row(annular, annular)).toMatchObject({
      label: "Zonal SA across the annulus (A 6.00–30.00 mm, B 6.00–30.00 mm)",
      delta: 0,
    });
    expect(row(classical, classical)).toMatchObject({ label: "Longitudinal spherical aberration", delta: 0 });
    const missing = { sphericalAberration: null } as ScorecardHeavyInputs;
    expect(row({ ...missing, annularStop: true }, missing).reasons).toEqual({
      a: "No marginal candidate transmits through the open annulus.",
      b: "No marginal ray reaches the image.",
    });
  });

  it("separates zonal and transverse ordinates and omits a mixed overlay delta", () => {
    const overlay = readAberrationsOverlay({
      spherical: {
        reference: "annulus-zone",
        innerStopHeightMm: 27.5,
        outerStopHeightMm: 48.6,
        longitudinalSaUm: 3030.8826,
      } as never,
      profile: [{ fraction: 0.58755144, reference: "annulus-zone", longitudinalSaMm: -1.182576 }],
      fieldCurvature: null,
      fieldCurvatureReason: "Folded path.",
    });
    if ("unavailable" in overlay) throw new Error(overlay.unavailable);
    expect(overlay.series.spherical).toEqual([]);
    const zonal = overlay.series.zonal[0];
    expect(zonal.key).toBe("longitudinal");
    expect(zonal.label).toMatch(/longitudinal/i);
    expect(zonal.points[0]!.x).toBeCloseTo(58.755144, 6);
    expect(zonal.points[0]!.y).toBeCloseTo(-1182.576, 6);
    expect(ABERRATIONS_OVERLAY.charts.find((chart) => chart.id === "zonal")?.yLabel).toMatch(/longitudinal/i);
    expect(overlay.metrics.astigmatism?.reason).toBe("Folded path.");
    const row = buildScorecardRow(
      "longitudinal",
      "Longitudinal spherical aberration",
      [overlay.metrics.longitudinal, { value: 5.6724 }],
      "um",
    );
    expect(row.label).toBe("Zonal SA across the annulus (A 27.50–48.60 mm) / Longitudinal spherical aberration (B)");
    expect(row.delta).toBeNull();
  });

  it("compares maxima over the field both lenses cover and leaves single-field values at different fields apart", () => {
    const maxima = (values: number[]) => values.map((value, i) => ({ fraction: i / 4, value }));
    const toHalf = { value: 16.8, coverage: { fraction: 0.5, maxima: maxima([0, 9, 16.8]) } };
    const toEdge = { value: 23.9, coverage: { fraction: 1, maxima: maxima([0, 0.9, 1.65, 12, 23.9]) } };
    expect(buildScorecardRow("lateral", "Max lateral color", [toHalf, toEdge], "um")).toMatchObject({
      label: "Max lateral color through 50% of each lens's half-field",
      a: 16.8,
      b: 1.65,
      delta: expect.closeTo(-15.15, 9),
    });

    // Matching coverage reads exactly as a row without it.
    const plain = buildScorecardRow("lateral", "Max lateral color", [{ value: 16.8 }, { value: 23.9 }], "um");
    const full = { ...toHalf, coverage: { ...toHalf.coverage, fraction: 1 } };
    expect(buildScorecardRow("lateral", "Max lateral color", [full, toEdge], "um")).toEqual(plain);

    // A maximum without its per-field values cannot be read again over a shorter range.
    const bare = { value: 16.8, coverage: { fraction: 0.5 } };
    expect(buildScorecardRow("lateral", "Max lateral color", [bare, toEdge], "um")).toMatchObject({
      label: "Max lateral color (A to 50%, B to 100% of its half-field)",
      a: 16.8,
      b: 23.9,
      delta: null,
    });

    const zone = { value: 16.8, basis: "zone-mean", coverage: toHalf.coverage } as const;
    const chief = { value: 23.9, basis: "chief-ray", coverage: toEdge.coverage } as const;
    expect(buildScorecardRow("lateral", "Max lateral color", [zone, chief], "um")).toMatchObject({
      label: "Max lateral color (A zone mean to 50%, B chief ray to 100% of its half-field)",
      a: 16.8,
      delta: null,
    });
    expect(
      buildScorecardRow("lateral", "Max lateral color", [{ ...zone, coverage: toEdge.coverage }, chief], "um"),
    ).toMatchObject({ label: "Max lateral color (A zone mean, B chief ray)", delta: null });
  });

  it("names the blocker-to-aperture area ratio when the blocker is larger than the aperture", () => {
    const curve = (nominalObstructedFraction: number) =>
      ({ shareRelativeToAxis: true, available: true, obstruction: { nominalObstructedFraction } }) as never;
    const label = (fractions: number[]) =>
      vignettingOverlaySpec(fractions.map(curve)).metrics.find(({ id }) => id === "nominalObstruction")?.label;
    expect(label([0.2, 0.3])).toBe("Nominal obstruction");
    expect(label([0.2, 8.294])).toBe("Blocker area relative to aperture area");
  });

  it("states each lens's coma field when the authored fields differ", () => {
    const coma = (spanUm: number, fieldFraction: number) =>
      ({ coma: { meridionalComa: { spanUm, fieldFraction } } }) as never as ScorecardHeavyInputs;
    const row = (a: ScorecardHeavyInputs, b: ScorecardHeavyInputs) =>
      buildHeavyScorecardRows(a, b).find(({ id }) => id === "comaSpan")!;
    expect(row(coma(141.4, 0.6), coma(102.5, 0.8))).toMatchObject({
      label: "Meridional coma span (A at 60%, B at 80% of its half-field)",
      a: 141.4,
      b: 102.5,
      delta: null,
    });
    expect(row(coma(141.4, 0.7), coma(102.5, 0.7))).toMatchObject({
      label: "Meridional coma span",
      delta: expect.closeTo(-38.9, 9),
    });
  });

  it("compares Summary distortion only between curves with the same ray and projection reference", () => {
    const distortion = (data: object) =>
      createAnalysisComputationContext(analysisRequestForLens(build(data))).computeDistortionCurve();
    const [canon, reflex] = [distortion(CanonEF50), distortion(ReflexNikkorNew)];
    const edge = (a: ScorecardHeavyInputs, b: ScorecardHeavyInputs) =>
      buildHeavyScorecardRows(a, b).find(({ id }) => id === "edgeDistortion")!;
    expect(edge({ distortion: canon }, { distortion: reflex })).toMatchObject({
      label: "Edge distortion (A chief ray, B zone mean)",
      delta: null,
    });
    expect(edge({ distortion: canon }, { distortion: canon })).toMatchObject({ label: "Edge distortion", delta: 0 });
    const equisolid = {
      ...canon,
      samples: canon.samples.map((sample) => ({ ...sample, referenceKind: "fisheye-equisolid" as const })),
    };
    expect(edge({ distortion: equisolid }, { distortion: canon })).toMatchObject({
      label: "Edge distortion (A equisolid-angle reference, B rectilinear reference)",
      delta: null,
    });
  });

  it("compares classical spherical aberration only at the same zone of the stop", () => {
    const spherical = (data: object) =>
      createAnalysisComputationContext(analysisRequestForLens(build(data))).computeSphericalAberration();
    const [planar, canon] = [spherical(PlanarT50), spherical(CanonEF50)];
    const row = (a: typeof planar, b: typeof planar) =>
      buildHeavyScorecardRows({ sphericalAberration: a }, { sphericalAberration: b }).find(
        ({ id }) => id === "sphericalAberration",
      )!;
    expect(row(planar, canon)).toMatchObject({
      label: "Longitudinal spherical aberration (A at 90%, B at 97% of its stop radius)",
      delta: null,
    });
    expect(row(canon, canon)).toMatchObject({ label: "Longitudinal spherical aberration", delta: 0 });
  });

  it("reads the heavier rows from each tab's analysis and keeps a guarded lens empty", () => {
    const measured: ScorecardHeavyInputs = {
      distortion: {
        samples: [{ distortionPercent: 0 }, { distortionPercent: -1.25 }],
        corner: { status: "reached" },
      } as never,
      vignetting: { available: true, samples: [{ relativeIllumination: 1 }, { relativeIllumination: 0.42 }] } as never,
      sphericalAberration: { longitudinalSaUm: -30 } as never,
      coma: { meridionalComa: { spanUm: 12 } } as never,
      pupils: { ep: { samples: [{}, {}] }, maxAbsEpShiftMm: 0.75 } as never,
    };
    const guarded: ScorecardHeavyInputs = {
      unavailable: {
        edgeDistortion: "Not available for folded mirror systems yet.",
        edgeIllumination: "Not available for folded mirror systems yet.",
        sphericalAberration: "Not available for folded mirror systems yet.",
        comaSpan: "Not available for folded mirror systems yet.",
        pupilShift: "Not available for folded mirror systems yet.",
      },
    };
    const rows = buildHeavyScorecardRows(measured, guarded);
    expect(rows.map((row) => [row.id, row.a])).toEqual([
      ["edgeDistortion", -1.25],
      ["edgeIllumination", 42],
      ["sphericalAberration", -30],
      ["comaSpan", 12],
      ["pupilShift", 0.75],
    ]);
    for (const row of rows) {
      expect(row).toMatchObject({ b: null, delta: null });
      expect(row.reasons?.b).toBe("Not available for folded mirror systems yet.");
      expect(row.pending).toBeUndefined();
    }
    expect(formatScorecardValue(rows[1].a, rows[1].format)).toBe("42.0%");
    expect(formatScorecardValue(rows[4].a, rows[4].format, rows[4].digits)).toBe("0.750 mm");

    // Nothing requested yet: both sides are pending, not empty.
    expect(buildHeavyScorecardRows({}, {}).every((row) => row.pending)).toBe(true);
    const both = buildHeavyScorecardRows(measured, { ...measured, coma: { meridionalComa: { spanUm: 20 } } as never });
    expect(both.find((row) => row.id === "comaSpan")!.delta).toBe(8);
  });
});
