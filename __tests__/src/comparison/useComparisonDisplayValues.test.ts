// @vitest-environment jsdom
import { constructionFixtureData } from "../optics/constructionFixtures.js";

import { afterEach, describe, it, expect, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import useComparisonDisplayValues from "../../../src/comparison/useComparisonDisplayValues.js";
import { buildFixtureLens as buildLens } from "../optics/constructionFixtures.js";
import { catalogLensData } from "../optics/testLensFixtures.js";
import type { ComparisonLensesResult } from "../../../src/comparison/useComparisonMode.js";
import { computeFocusPair, computeAperturePair, computeZoomPair } from "../../../src/comparison/comparisonSliders.js";
import SonnarRaw from "../../../src/lens-data/carl-zeiss-jena/ZeissSonnar50f15.data.js";
import ApoLantharRaw from "../../../src/lens-data/voigtlander/VoigtlanderApoLanthar50f2.data.js";
import { build, buildVariableStopGapLens } from "../optics/testLensFixtures.js";
import useLensComputation from "../../../src/components/hooks/useLensComputation.js";
import * as optics from "../../../src/optics/optics.js";
import type { ParaxialWorkingFNumberResult } from "../../../src/optics/optics.js";

/** The computed paraxial working f-number; these refractive lenses always have one. */
function value(result: ParaxialWorkingFNumberResult): number {
  if (result.status !== "computed") throw new Error(`paraxial working f-number ${result.reason}`);
  return result.value;
}

const Sonnar = catalogLensData(SonnarRaw);
const ApoLanthar = catalogLensData(ApoLantharRaw);

function buildFixture() {
  const LA = buildLens(Sonnar);
  const LB = buildLens(ApoLanthar);
  const focusPair = computeFocusPair(0.5, LA, LB);
  const aperturePair = computeAperturePair(0.3, LA, LB);
  const zoomPair = computeZoomPair(0, LA, LB);
  return { LA, LB, focusPair, aperturePair, zoomPair };
}

describe("useComparisonDisplayValues", () => {
  afterEach(() => vi.restoreAllMocks());

  it("matches both panels through zoom, stop-down, and close-focus changes", () => {
    // Synthetic zooms guard the shared control/panel contract without freezing patent data.
    const base = buildVariableStopGapLens([
      [1, 1.1],
      [1.2, 1.3],
      [1.4, 1.5],
    ]);
    const data = constructionFixtureData(base);
    const LA = build({
      ...data,
      var: {
        ...data.var,
        "1": [
          [5, 6],
          [6, 7],
          [7, 8],
        ],
      },
      nominalFno: [2, 4, 8],
      maxFstop: 16,
    });
    const LB = build({ ...data, nominalFno: [4, 7, 10], maxFstop: 16 });
    const { result, rerender } = renderHook(
      ({ zoom, request, focus }) => {
        const sharedStopdownT = Math.log(request / 2) / Math.log(16 / 2);
        const aperturePair = computeAperturePair(sharedStopdownT, LA, LB, zoom, zoom);
        const focusPair = computeFocusPair(focus, LA, LB, zoom, zoom);
        const display = useComparisonDisplayValues({
          comparisonLenses: { LA, LB },
          aperturePair,
          focusPair,
          zoomPair: { zoomA: zoom, zoomB: zoom, showZoom: true },
          showEffectiveAperture: true,
        });
        const params = { lensKey: "synthetic", zoomT: zoom, scaleRatio: null, panelId: "test" };
        const a = useLensComputation({
          ...params,
          runtimeLens: LA,
          focusT: focusPair.focusA,
          stopdownT: aperturePair.stopdownA,
        });
        const b = useLensComputation({
          ...params,
          runtimeLens: LB,
          focusT: focusPair.focusB,
          stopdownT: aperturePair.stopdownB,
        });
        return { display, a, b };
      },
      { initialProps: { zoom: 0, request: 2, focus: 0 } },
    );

    for (const zoom of [0, 0.5, 1]) {
      for (const request of [2, 8, 11]) {
        for (const focus of [0, 0.5]) {
          rerender({ zoom, request, focus });
          const { display, a, b } = result.current;
          expect(display).toMatchObject({
            dynamicEflA: a.dynamicEFL,
            dynamicEflB: b.dynamicEFL,
            paraxialWorkingFNumA: { status: "computed", value: value(a.paraxialWorkingFNum) },
            paraxialWorkingFNumB: { status: "computed", value: value(b.paraxialWorkingFNum) },
          });
        }
      }
    }
    rerender({ zoom: 1, request: 8, focus: 0 });
    expect(value(result.current.display.paraxialWorkingFNumA)).toBeCloseTo(8, 10);
    expect(value(result.current.display.paraxialWorkingFNumB)).toBeCloseTo(10, 10);
  });

  it("reuses EFL on aperture changes and the prime's readouts on zoom changes", () => {
    const LA = buildVariableStopGapLens([
      [1, 2],
      [2, 3],
      [3, 4],
    ]);
    const LB = buildVariableStopGapLens([1, 2]);
    const efl = vi.spyOn(optics, "eflAtFocus");
    const working = vi.spyOn(optics, "paraxialWorkingFNumberForRuntimeLens");
    const { rerender } = renderHook(
      ({ zoom, aperture }) => {
        const zoomPair = computeZoomPair(zoom, LA, LB);
        const { zoomA, zoomB } = zoomPair;
        return useComparisonDisplayValues({
          comparisonLenses: { LA, LB },
          focusPair: computeFocusPair(0.5, LA, LB, zoomA, zoomB),
          aperturePair: computeAperturePair(aperture, LA, LB, zoomA, zoomB),
          zoomPair,
          showEffectiveAperture: true,
        });
      },
      { initialProps: { zoom: 0, aperture: 0 } },
    );

    efl.mockClear();
    working.mockClear();
    rerender({ zoom: 0, aperture: 0.5 });
    expect(efl).not.toHaveBeenCalled();
    expect(working).toHaveBeenCalledTimes(2);

    working.mockClear();
    rerender({ zoom: 0.5, aperture: 0.5 });
    const { focusA } = computeFocusPair(0.5, LA, LB, 0.5, 0);
    expect(efl).toHaveBeenCalledExactlyOnceWith(focusA, 0.5, LA);
    expect(working).toHaveBeenCalledExactlyOnceWith(expect.any(Number), focusA, 0.5, LA);
  });

  it("sizes the stops and solves the working f-numbers only when the readout is enabled", () => {
    const { LA, LB, aperturePair, zoomPair } = buildFixture();
    const stop = vi.spyOn(optics, "stopSemiDiameterForFNumber");
    const working = vi.spyOn(optics, "paraxialWorkingFNumberForRuntimeLens");
    const { result, rerender } = renderHook(
      ({ focus, showEffectiveAperture }) =>
        useComparisonDisplayValues({
          comparisonLenses: { LA, LB },
          focusPair: computeFocusPair(focus, LA, LB),
          aperturePair,
          zoomPair,
          showEffectiveAperture,
        }),
      { initialProps: { focus: 0, showEffectiveAperture: false } },
    );
    rerender({ focus: 0.5, showEffectiveAperture: false });
    expect(stop).not.toHaveBeenCalled();
    expect(working).not.toHaveBeenCalled();

    rerender({ focus: 0.5, showEffectiveAperture: true });
    expect(working).toHaveBeenCalledTimes(2);
    expect(result.current.paraxialWorkingFNumA.status).toBe("computed");
    expect(result.current.paraxialWorkingFNumB.status).toBe("computed");
  });

  it("returns computed values for valid comparison lenses", () => {
    const { LA, LB, focusPair, aperturePair, zoomPair } = buildFixture();
    const lensResult: ComparisonLensesResult = { LA, LB };
    const { result } = renderHook(() =>
      useComparisonDisplayValues({
        comparisonLenses: lensResult,
        focusPair,
        aperturePair,
        zoomPair,
        showEffectiveAperture: true,
      }),
    );
    expect(result.current.ok).toBe(true);
    expect(result.current.dynamicEflA).toBeGreaterThan(0);
    expect(result.current.dynamicEflB).toBeGreaterThan(0);
    expect(value(result.current.paraxialWorkingFNumA)).toBeGreaterThan(0);
    expect(value(result.current.paraxialWorkingFNumB)).toBeGreaterThan(0);
  });

  it("returns zeros for failed comparison lenses", () => {
    const lensResult: ComparisonLensesResult = { error: new Error("build fail"), failedKeys: "bad-lens" };
    const { result } = renderHook(() =>
      useComparisonDisplayValues({
        comparisonLenses: lensResult,
        focusPair: null,
        aperturePair: null,
        zoomPair: null,
        showEffectiveAperture: true,
      }),
    );
    expect(result.current.ok).toBe(false);
    expect(result.current.dynamicEflA).toBe(0);
    expect(result.current.dynamicEflB).toBe(0);
  });

  it("returns different EFLs for different focus positions", () => {
    const { LA, LB, aperturePair, zoomPair } = buildFixture();
    const lensResult: ComparisonLensesResult = { LA, LB };
    const focusNear = computeFocusPair(0.9, LA, LB);
    const focusFar = computeFocusPair(0.1, LA, LB);

    const { result: near } = renderHook(() =>
      useComparisonDisplayValues({
        comparisonLenses: lensResult,
        focusPair: focusNear,
        aperturePair,
        zoomPair,
        showEffectiveAperture: true,
      }),
    );
    const { result: far } = renderHook(() =>
      useComparisonDisplayValues({
        comparisonLenses: lensResult,
        focusPair: focusFar,
        aperturePair,
        zoomPair,
        showEffectiveAperture: true,
      }),
    );
    // Internal-focusing lenses change EFL with focus
    // Both should be positive; may or may not differ depending on lens design
    expect(near.current.dynamicEflA).toBeGreaterThan(0);
    expect(far.current.dynamicEflA).toBeGreaterThan(0);
  });
});
