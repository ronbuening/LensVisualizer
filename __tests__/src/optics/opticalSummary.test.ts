import { constructionFixtureData } from "./constructionFixtures.js";
import { computeFocusEFL, computeFocusBreathingSeries } from "../../../src/optics/analysis/summary/breathing.js";
import {
  analysisRequestAt,
  analysisRequestForLens,
  buildSimplePositiveElementLens,
  buildVariableStopGapLens,
  finiteFocusLensFile,
  registerRuntimeFixture,
  virtualInteriorFocusFile,
} from "./testLensFixtures.js";
import { createAnalysisRequest } from "../../../src/optics/analysis/request.js";
import { describe, expect, it } from "vitest";
import ReferenceNewtonianSideFocusRaw from "../../../src/lens-data/reference/ReferenceNewtonianSideFocus.data.js";
import ReferenceCassegrainMovingFocus from "../../../src/lens-data/reference/ReferenceCassegrainMovingFocus.data.js";
import ReflexNikkorC from "../../../src/lens-data/nikon/NikonReflexNikkorC500mmf8.data.js";
import ReflexNikkorNew from "../../../src/lens-data/nikon/NikonReflexNikkor500mmf8New.data.js";
import { computeOpticalSummary } from "../../../src/optics/analysis/summary/summary.js";
import { focusLabelDistanceM, formatDist } from "../../../src/optics/first-order/format.js";
import { prepareRuntimeState } from "../../../src/optics/state/runtimeAdapters.js";
import { computeAnalysisFieldGeometryAtState } from "../../../src/optics/state/fieldAdapters.js";
import { eflAtFocus } from "../../../src/optics/first-order/focusBreathing.js";
import { imageSpaceFNumber, paraxialWorkingFNumber } from "../../../src/optics/first-order/fNumber.js";
import { apertureAt, build, buildRearPlateLens, REAR_PLATE_FIXTURE, sharedSonnar50f15 } from "./testLensFixtures.js";
import { createTemplate } from "../../../src/lensBuilder/draft.js";
import { ingestLens } from "../../../src/optics/buildLens.js";
import { compileCanonicalUncached } from "../../../src/optics/prescription/compileCanonical.js";
import { runtimeView } from "../../../src/optics/prescription/runtimeView.js";

describe("computeOpticalSummary", () => {
  it("reports the modeled fixed object distance, signed magnification, working aperture and far-end EFL at zero", () => {
    const template = createTemplate();
    const L = build({
      ...template,
      focus: { closeFocusM: 1, range: { kind: "fixed" } },
      gaps: undefined,
      surfaces: template.surfaces.map((surface) => (surface.label === "6" ? { ...surface, d: 43.29 } : surface)),
    });
    const summary = computeOpticalSummary(
      createAnalysisRequest({
        preparedState: prepareRuntimeState(L, 0, 0),
        dynamicEFL: L.EFL,
        currentEPSD: 1,
        currentPhysStopSD: 1,
      }),
    );
    expect(summary.focusDistanceM).toBeCloseTo(1.003614, 6);
    expect(summary.focusDistanceM).toBe(focusLabelDistanceM(0, L));
    expect(summary.paraxialMagnification).toBeCloseTo(-0.054159, 6);
    expect(summary.farEndEFLMm).toBeCloseTo(48.915729, 6);
    expect(summary.infinityEFLMm).toBeNull();
    expect(summary.paraxialWorkingFNumber!).toBeGreaterThan(summary.imageSpaceFNumber!);
    expect(summary.workingFNumber).toEqual({ status: "traced", value: expect.closeTo(21.663, 3), indexLine: "d" });
  });

  it("reports the distance the state focuses at between finite focus endpoints", () => {
    const L = build(finiteFocusLensFile());
    const summary = computeOpticalSummary(analysisRequestForLens(L, 0.5, 0));

    // The slider convention would read 40 cm here; the interpolated gap focuses nearer.
    expect(formatDist(0.5, L)).toBe("39 cm");
    expect(summary.focusDistanceM).toBe(focusLabelDistanceM(0.5, L));
  });

  it("withholds focus distance and magnification when interpolated geometry has a virtual object", () => {
    // Bypass validation to exercise the runtime guard independently of the sampled validator.
    const { prescription, provenance } = ingestLens(virtualInteriorFocusFile());
    const L = runtimeView(compileCanonicalUncached(prescription, provenance));
    const summary = computeOpticalSummary(analysisRequestForLens(L, 0.5, 0));
    expect(focusLabelDistanceM(0.5, L)).toBeNull();
    expect(formatDist(0.5, L)).toBe("—");
    expect(summary.focusDistanceM).toBeNull();
    expect(summary.paraxialMagnification).toBeNull();
  });

  it("finds the finite field transmitted through a narrow field stop", () => {
    const file = finiteFocusLensFile();
    file.surfaces.push({ label: "FIELD", R: "flat", sd: 0.5, d: 1 });
    file.gaps!["2"].values = [[51.5, 59]];
    file.projection = { kind: "rectilinear", maxTraceFieldDeg: 20 };
    const L = build(file);
    const summary = computeOpticalSummary(analysisRequestForLens(L, 0, 0));
    expect(summary.halfFieldDeg).toBeGreaterThan(0.25);
    expect(summary.halfFieldDeg).toBeLessThan(20 / 24);
  });

  it("reports the field whose finite chief ray reaches the stated image circle", () => {
    const template = createTemplate();
    const L = build({
      ...template,
      focus: { closeFocusM: 1, range: { kind: "fixed" } },
      catalog: { imageCircleMm: 5 },
      gaps: undefined,
      surfaces: template.surfaces.map((surface) => (surface.label === "6" ? { ...surface, d: 43.29 } : surface)),
    });
    const request = analysisRequestAt(L, { fieldGeometry: computeAnalysisFieldGeometryAtState(0, 0, L) });
    const summary = computeOpticalSummary(request);
    // The finite stop-centered ray from the 940.324 mm object plane reaches 2.5 mm at 2.810°.
    expect(summary.halfFieldDeg).toBeCloseTo(2.81, 2);
    expect(summary.fullFieldDeg).toBe(2 * summary.halfFieldDeg!);
  });

  it("summarizes current refractive lens state from prepared optics data", () => {
    const L = sharedSonnar50f15();
    const focusT = 0.5;
    const zoomT = 0;
    const state = prepareRuntimeState(L, focusT, zoomT);
    const dynamicEFL = eflAtFocus(focusT, zoomT, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, zoomT, 0);
    const fieldGeometry = computeAnalysisFieldGeometryAtState(focusT, zoomT, L);

    const summary = computeOpticalSummary(
      createAnalysisRequest({ preparedState: state, dynamicEFL, currentEPSD, currentPhysStopSD, fieldGeometry }),
    );

    expect(summary.opticalPath).toBe("sequential");
    expect(summary.surfaceCount).toBe(L.N);
    expect(summary.currentEFLMm).toBeCloseTo(dynamicEFL, 6);
    expect(summary.infinityEFLMm).toBeCloseTo(L.EFL, 6);
    expect(summary.breathingPercent).not.toBeNull();
    expect(summary.imageSpaceFNumber).toBe(imageSpaceFNumber(state, currentPhysStopSD));
    expect(summary.paraxialWorkingFNumber).toBe(paraxialWorkingFNumber(state, currentPhysStopSD));
    // At a finite conjugate the working f-numbers exceed the image-space one.
    expect(summary.paraxialWorkingFNumber!).toBeGreaterThan(summary.imageSpaceFNumber!);
    expect(summary.workingFNumber.status).toMatch(/traced|vignetted/);
    expect(summary.halfFieldDeg).toBeCloseTo(fieldGeometry.halfFieldDeg, 6);
    expect(summary.fullFieldDeg).toBeCloseTo(fieldGeometry.halfFieldDeg * 2, 6);
    // The summary reports the focus label: where the prepared state is in focus.
    expect(summary.focusDistanceM).toBeCloseTo(focusLabelDistanceM(focusT, L, zoomT)!, 9);
    expect(summary.imagePlaneZMm).toBeCloseTo(state.imgZ, 6);
    expect(summary.totalTrackMm).toBeCloseTo(state.totalTrack, 6);
    expect(summary.telephotoRatio).toBeCloseTo(state.totalTrack / Math.abs(dynamicEFL), 6);
    expect(summary.cardinalEFLMm).not.toBeNull();
    expect(summary.bfdMm).not.toBeNull();
  });

  it.each([
    { track: 60, efl: 100, expected: 0.6 },
    { track: 60, efl: -100, expected: 0.6 },
    { track: 60, efl: 40, expected: 1.5 },
    { track: undefined, efl: 100, expected: null },
    { track: Number.NaN, efl: 100, expected: null },
    { track: 60, efl: 0, expected: null },
    { track: 60, efl: 1e-10, expected: null },
    { track: 60, efl: -1e-10, expected: null },
    { track: 60, efl: Number.NaN, expected: null },
    { track: 60, efl: undefined, expected: null },
  ])("returns telephoto ratio $expected for track $track and current EFL $efl", ({ track, efl, expected }) => {
    const L = buildSimplePositiveElementLens();
    const state = prepareRuntimeState(L, 0, 0);
    const summary = computeOpticalSummary(
      createAnalysisRequest({
        // Exercise unavailable geometry at the summary boundary, including an absent track.
        preparedState: { ...state, totalTrack: track as number },
        dynamicEFL: efl as number,
        ...apertureAt(L, 0),
      }),
    );

    expect(summary.telephotoRatio).toBe(expected);
  });

  it("keeps folded mirror summaries available even when cardinal data is path-limited", () => {
    const L = build(ReferenceNewtonianSideFocusRaw);
    const state = prepareRuntimeState(L, 0, 0);
    const summary = computeOpticalSummary(
      createAnalysisRequest({
        preparedState: state,
        dynamicEFL: L.EFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: L.stopPhysSD,
      }),
    );

    expect(summary.opticalPath).toBe("folded");
    expect(summary.surfaceCount).toBe(L.N);
    expect(summary.focusDistanceM).toBeNull();
    expect(summary.imagePlaneZMm).toBeCloseTo(state.imgZ, 6);
    expect(summary.totalTrackMm).toBeCloseTo(state.totalTrack, 6);
    expect(summary.telephotoRatio).toBeNull();
  });

  it("counts authored surfaces only and reports modeled rear plates separately", () => {
    const L = buildRearPlateLens();
    const state = prepareRuntimeState(L, 0, 0);
    const summary = computeOpticalSummary(
      createAnalysisRequest({
        preparedState: state,
        dynamicEFL: L.EFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: L.stopPhysSD,
      }),
    );

    expect(summary.surfaceCount).toBe(L.N - 2);
    expect(summary.rearPlateCount).toBe(1);
    expect(summary.rearPlateThicknessMm).toBe(REAR_PLATE_FIXTURE.thicknessMm);
    // Stop-to-element gap (1) + element (5) + rear air (44) + plate (2) + image gap (1).
    expect(summary.totalTrackMm).toBeCloseTo(53, 6);
    expect(summary.telephotoRatio).toBeCloseTo(53 / Math.abs(L.EFL), 6);
  });
});

describe("request breathing", () => {
  it("uses encounter-order cardinals at each folded focus station and for the breathing reference", () => {
    const L = build(ReferenceCassegrainMovingFocus);
    for (const [focusT, expected] of [
      [0, 200],
      [0.5, 197.994],
      [1, 196.028],
    ]) {
      const request = analysisRequestForLens(L, focusT);
      expect(computeFocusEFL(request)).toBeCloseTo(expected, 3);
      expect(eflAtFocus(focusT, 0, L)).toBe(computeFocusEFL(request));
    }
    const close = analysisRequestForLens(L, 1);
    const summary = computeOpticalSummary(close);
    expect(summary.currentEFLMm).toBeCloseTo(196.028, 3);
    expect(summary.breathingPercent).toBeCloseTo(-1.986, 3);
    expect(computeFocusBreathingSeries(close)).toContainEqual(
      expect.objectContaining({ focusT: 1, breathingPercent: expect.closeTo(-1.986, 3) }),
    );
  });

  it("keeps the build EFL but withholds breathing and finite-conjugate working f-number without a folded solve", () => {
    const L = build(ReflexNikkorNew);
    for (const focusT of [0, 0.5, 1]) {
      const request = analysisRequestForLens(L, focusT);
      const summary = computeOpticalSummary(request);
      expect(computeFocusEFL(request)).toBe(L.EFL);
      expect(summary.breathingPercent).toBeNull();
      const reason = "Focus breathing needs a first-order solve this folded path does not have yet.";
      expect(summary).toHaveProperty("breathingUnavailableReason", reason);
      expect(computeFocusBreathingSeries(request)).toEqual({ reason });
      if (focusT === 0) {
        expect(summary.workingFNumber).toEqual({
          status: "traced",
          value: expect.closeTo(6.68149548, 8),
          indexLine: "d",
        });
      } else {
        expect(summary.workingFNumber).toEqual({
          status: "unavailable",
          reason: "Finite-distance launch is not modelled on this optical path yet.",
        });
      }
    }
  });

  it("uses the nominal folded fallback in the infinity detent and at non-zero focus without a solve", () => {
    const L = build(ReflexNikkorC);
    for (const focusT of [0.001, 0.5, 1]) {
      const request = analysisRequestForLens(L, focusT);
      expect(eflAtFocus(focusT, 0, L)).toBe(500);
      expect(computeFocusEFL(request)).toBe(500);
      expect(computeOpticalSummary(request).currentEFLMm).toBe(500);
    }
  });

  it("keeps the chart series independent of aberration while current EFL follows it", () => {
    const base = buildSimplePositiveElementLens();
    const L = build({
      ...constructionFixtureData(base),
      var: { "1": [5, 8] },
      aberrationControl: {
        label: "Soft focus",
        minLabel: "Sharp",
        maxLabel: "Soft",
        step: 0.01,
        var: { "1": [5, 12] },
        varLabels: [["1", "Gap"]],
      },
    });
    const request = analysisRequestForLens(L, 0.371, 0, 0.7);
    const corrected = analysisRequestForLens(L, 0.371, 0, 0);
    expect(computeFocusEFL(request)).not.toBe(computeFocusEFL(corrected));
    const series = computeFocusBreathingSeries(request);
    expect(series).toEqual(computeFocusBreathingSeries(corrected));
    if (!Array.isArray(series)) throw new Error(series.reason);
    expect(series.map((point) => point.focusT)).toEqual(
      [...Array.from({ length: 21 }, (_, i) => i / 20), 0.371].sort((a, b) => a - b),
    );
    expect(series[0].efl).toBe(L.EFL);
    expect(series.find((point) => point.focusT === 0.371)?.efl).toBe(computeFocusEFL(corrected));
  });

  it("retains cached infinity EFL and interpolates its zoom stations", () => {
    const base = buildVariableStopGapLens([
      [1, 2],
      [2, 3],
      [3, 4],
    ]);
    const L = registerRuntimeFixture({ ...base, EFL: 35, zoomEFLs: [35, 50, 80] });
    const request = analysisRequestForLens(L, 0.001, 0.25);
    expect(computeFocusEFL(request)).toBe(42.5);
    const series = computeFocusBreathingSeries(request);
    if (!Array.isArray(series)) throw new Error(series.reason);
    expect(series[0].efl).toBe(42.5);
  });
});
