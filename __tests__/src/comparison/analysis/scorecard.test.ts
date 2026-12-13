import { describe, expect, it } from "vitest";
import {
  buildHeavyScorecardRows,
  buildScorecardRows,
  formatScorecardDelta,
  formatScorecardValue,
  scorecardDeltaSignificant,
  type ScorecardHeavyInputs,
} from "../../../../src/comparison/analysis/scorecard.js";
import { computeOpticalSummary, type OpticalSummaryMetrics } from "../../../../src/optics/analysis.js";
import { analysisRequestForLens, buildSimplePositiveElementLens } from "../../optics/testLensFixtures.js";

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

    // A summary still on its way marks every row pending rather than empty.
    expect(buildScorecardRows(null, base).every((row) => row.pending && row.a === null && row.delta === null)).toBe(
      true,
    );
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
