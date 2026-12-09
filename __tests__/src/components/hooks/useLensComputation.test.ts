// @vitest-environment jsdom
import { constructionFixtureData } from "../../optics/constructionFixtures.js";

import { afterEach, describe, it, expect, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import useLensComputation from "../../../../src/components/hooks/useLensComputation.js";
import * as analysis from "../../../../src/optics/analysis.js";
import * as field from "../../../../src/optics/fieldGeometry.js";
import * as optics from "../../../../src/optics/optics.js";
import { computeCardinalElementsWithLayout } from "../../../../src/optics/first-order/cardinals.js";
import { fNumberRuleStopSemiDiameter, wideOpenStopAtZoom } from "../../../../src/optics/state/apertureStop.js";
import { prepareRuntimeState } from "../../../../src/optics/state/runtimeAdapters.js";
import { imageSpaceFNumber } from "../../../../src/optics/first-order/fNumber.js";
import { buildFixtureLens as buildLens } from "../../optics/constructionFixtures.js";
import { CATALOG_KEYS, LENS_CATALOG } from "../../../../src/utils/catalog/lensCatalog.js";
import { buildVariableStopGapLens } from "../../optics/testLensFixtures.js";
import { ALL_TELECONVERTER_KEYS, resolveTeleconverterKey } from "../../../../src/utils/catalog/teleconverterCatalog.js";

/* This test uses a real lens key from the catalog. The LENS_CATALOG is populated
 * at import time via import.meta.glob so all *.data.ts lenses are available. */

describe("useLensComputation", () => {
  const baseLensKey = "sonnar-50f15";
  const focusLensKey = "sony-fe-14mm-f18-gm";
  const perspectiveLensKey = "canon-tse-50f28l-macro";

  afterEach(() => vi.restoreAllMocks());

  it("returns a valid RuntimeLens and geometry for a known lens key", () => {
    const { result } = renderHook(() =>
      useLensComputation({
        lensKey: baseLensKey,
        focusT: 0,
        zoomT: 0,
        stopdownT: 0,
        scaleRatio: null,
        panelId: "test",
      }),
    );
    const r = result.current;
    expect(r.L).toBeDefined();
    expect(r.buildError).toBeUndefined();
    expect(r.IMG_MM).toBeGreaterThan(0);
    expect(r.zPos.length).toBe(r.L!.N);
    expect(typeof r.sx).toBe("function");
    expect(typeof r.sy).toBe("function");
    expect(typeof r.clampedRayEnd).toBe("function");
    expect(r.CX).toBeGreaterThan(0);
    expect(r.IX).toBeGreaterThan(0);
    expect(r.effectiveSC).toBeGreaterThan(0);
  });

  it.each(["nikkor-z-70-200f28", "reference-spherical-primary-mirror"])(
    "preserves both pupil sizes without solving the analysis field for %s",
    (lensKey) => {
      const solve = vi.spyOn(field, "computeAnalysisFieldGeometryAtState");
      const { result, rerender } = renderHook(
        ({ focusT, zoomT }) =>
          useLensComputation({ lensKey, focusT, zoomT, stopdownT: 0.5, scaleRatio: null, panelId: "test" }),
        { initialProps: { focusT: 0, zoomT: 0 } },
      );
      rerender({ focusT: 0.75, zoomT: 0.5 });
      expect(solve).not.toHaveBeenCalled();
      const { L, focusT, zoomT, aberrationT, baseEPSD, currentEPSD, currentPhysStopSD } = result.current;
      const geometry = field.computeAnalysisFieldGeometryAtState(focusT, zoomT, L!, aberrationT);
      const pupil = (stop: number) => field.entrancePupilAtState(stop, focusT, zoomT, L!, geometry, aberrationT).epSD;
      expect(baseEPSD).toBe(pupil(wideOpenStopAtZoom(zoomT, L!)));
      expect(currentEPSD).toBe(pupil(currentPhysStopSD));
    },
  );

  it("uses a supplied runtime lens instead of rebuilding from the catalog", () => {
    const runtimeLens = buildLens(LENS_CATALOG[baseLensKey]);
    const { result } = renderHook(() =>
      useLensComputation({
        lensKey: baseLensKey,
        runtimeLens,
        focusT: 0,
        zoomT: 0,
        stopdownT: 0,
        scaleRatio: null,
        panelId: "test",
      }),
    );

    expect(result.current.L).toBe(runtimeLens);
    expect(result.current.buildError).toBeUndefined();
  });

  it("resolves requested sliders to the nearest published station wide open when asked to", () => {
    /* A three-station zoom whose wide and tele stations tabulate a close-focus row; the middle one does not. */
    const runtimeLens = buildVariableStopGapLens(
      [
        [1, 2],
        [1.5, 2.5],
        [2, 3],
      ],
      "test-computation-stations",
      undefined,
      { publishedStations: { focus: [[1], [], [1]] }, varLabels: [["STO", "D0"]] },
    );
    const requested = { focusT: 0.8, zoomT: 0.9, aberrationT: 0.3, stopdownT: 0.5 };
    const run = (snapToPublishedStations: boolean) =>
      renderHook(() =>
        useLensComputation({
          lensKey: "unused",
          runtimeLens,
          ...requested,
          scaleRatio: null,
          panelId: "test",
          snapToPublishedStations,
        }),
      ).result.current;

    const snapped = run(true);
    expect(snapped).toMatchObject({ focusT: 1, zoomT: 1, aberrationT: 0, stopdownT: 0 });
    expect(snapped.fNumber).toBe(snapped.currentFOPEN);
    /* The gap readout is the tele station's authored close-focus row. */
    expect(snapped.varReadouts).toEqual([{ label: "D0", val: "3.00" }]);

    expect(run(false)).toMatchObject(requested);
  });

  it("composes a mounted teleconverter into the built lens and ignores one that does not fit", () => {
    /* The hook reads the real catalogs, so resolve a real converter–host pair instead of naming a lens. */
    const teleconverterKey = ALL_TELECONVERTER_KEYS[0];
    const hostKey = CATALOG_KEYS.find((key) => resolveTeleconverterKey(key, teleconverterKey) !== null)!;
    const compute = (lensKey: string, key: string | null) =>
      renderHook(() =>
        useLensComputation({
          lensKey,
          teleconverterKey: key,
          focusT: 0,
          zoomT: 0,
          stopdownT: 0,
          scaleRatio: null,
          panelId: "test",
        }),
      ).result.current;

    const bare = compute(hostKey, null);
    const mounted = compute(hostKey, teleconverterKey);
    expect(mounted.buildError).toBeUndefined();
    expect(constructionFixtureData(mounted.L!).attachedTeleconverter?.key).toBe(teleconverterKey);
    expect(mounted.L!.N).toBeGreaterThan(bare.L!.N);
    expect(mounted.L!.stopPhysSD).toBeCloseTo(bare.L!.stopPhysSD, 9);
    expect(mounted.dynamicEFL).toBeGreaterThan(bare.dynamicEFL);

    const unfit = compute(baseLensKey, teleconverterKey);
    expect(unfit.buildError).toBeUndefined();
    expect(constructionFixtureData(unfit.L!).attachedTeleconverter).toBeUndefined();
  });

  it("returns element shapes", () => {
    const { result } = renderHook(() =>
      useLensComputation({
        lensKey: baseLensKey,
        focusT: 0,
        zoomT: 0,
        stopdownT: 0,
        scaleRatio: null,
        panelId: "test",
      }),
    );
    expect(result.current.shapes.length).toBeGreaterThan(0);
    expect(result.current.shapeError).toBeNull();
  });

  it("skips element outlines but keeps the optics state when the diagram is not drawn", () => {
    const { result } = renderHook(() =>
      useLensComputation({
        lensKey: baseLensKey,
        focusT: 0,
        zoomT: 0,
        stopdownT: 0,
        scaleRatio: null,
        panelId: "test",
        skipDiagramGeometry: true,
      }),
    );
    expect(result.current.shapes).toEqual([]);
    expect(result.current.shapeError).toBeNull();
    expect(result.current.zPos.length).toBeGreaterThan(0);
    expect(result.current.currentEPSD).toBeGreaterThan(0);
  });

  it("omits cardinal elements for tilted-image folded mirror fixtures", () => {
    const { result } = renderHook(() =>
      useLensComputation({
        lensKey: "reference-newtonian-side-focus",
        showCardinalElements: true,
        focusT: 0,
        zoomT: 0,
        stopdownT: 0,
        scaleRatio: null,
        panelId: "test",
      }),
    );

    expect(result.current.L?.isFoldedOptics).toBe(true);
    expect(result.current.cardinalElements).toBeNull();
  });

  it("computes cardinal elements for axial folded mirror fixtures", () => {
    const solve = vi.spyOn(analysis, "computeCardinalElements");
    const { result, rerender } = renderHook(
      (showCardinalElements: boolean) =>
        useLensComputation({
          lensKey: "reference-spherical-primary-mirror",
          showCardinalElements,
          focusT: 0,
          zoomT: 0,
          stopdownT: 0,
          scaleRatio: null,
          panelId: "test",
        }),
      { initialProps: false },
    );

    expect(result.current.cardinalElements).toBeNull();
    expect(solve).not.toHaveBeenCalled();
    rerender(true);
    expect(solve).toHaveBeenCalledTimes(1);
    expect(result.current.L?.isFoldedOptics).toBe(true);
    const { L, zPos, IMG_MM } = result.current;
    expect(result.current.cardinalElements).toEqual(
      computeCardinalElementsWithLayout(prepareRuntimeState(L!, 0, 0), zPos, IMG_MM),
    );
    expect(result.current.cardinalElements).not.toBeNull();
    expect(result.current.cardinalElements?.points.rearFocal.z).toBeCloseTo(result.current.L!.imagePlane.z, 8);
  });

  it("computes aperture metrics", () => {
    const { result } = renderHook(() =>
      useLensComputation({
        lensKey: baseLensKey,
        focusT: 0,
        zoomT: 0,
        stopdownT: 0,
        scaleRatio: null,
        panelId: "test",
      }),
    );
    const r = result.current;
    expect(r.currentFOPEN).toBeGreaterThan(0);
    expect(r.fNumber).toBeGreaterThan(0);
    expect(r.currentPhysStopSD).toBeGreaterThan(0);
    expect(r.baseEPSD).toBeGreaterThan(0);
    expect(r.currentEPSD).toBeGreaterThan(0);
    // Wide open: fNumber should equal currentFOPEN
    expect(r.fNumber).toBeCloseTo(r.currentFOPEN, 1);
  });

  it.each(["canon-ef-70-300mm-f4-56-is-usm", "canon-ef-s-18-55mm-f3p5-5p6", "nikkor-z-70-200f28"])(
    "%s keeps the full iris at every zoom's wide-open setting",
    (lensKey) => {
      const { result, rerender } = renderHook(
        ({ zoomT, stopdownT }) =>
          useLensComputation({
            lensKey,
            focusT: 0,
            zoomT,
            stopdownT,
            scaleRatio: null,
            panelId: "zoom-aperture",
          }),
        { initialProps: { zoomT: 0, stopdownT: 0 } },
      );
      for (const zoomT of [0, 0.5, 1]) {
        rerender({ zoomT, stopdownT: 0 });
        const L = result.current.L!;
        const iris = wideOpenStopAtZoom(zoomT, L);
        expect(result.current.currentPhysStopSD).toBeCloseTo(iris, 10);
        expect(result.current.currentEPSD).toBeCloseTo(result.current.baseEPSD, 10);
        const stopdownT = Math.log(8 / L.FOPEN) / Math.log(L.maxFstop / L.FOPEN);
        rerender({ zoomT, stopdownT });
        expect(result.current.fNumber).toBeCloseTo(8, 10);
        // Stopped down, every lens follows the rule: the paraxial entrance pupil is F/N.
        const fNumber = result.current.fNumber;
        expect(result.current.currentPhysStopSD).toBe(fNumberRuleStopSemiDiameter(fNumber, zoomT, L));
        expect(imageSpaceFNumber(prepareRuntimeState(L, 0, zoomT), result.current.currentPhysStopSD)).toBeCloseTo(
          fNumber,
          12,
        );
      }
    },
  );

  it("sizes the 24–70 stop for its stated f-number at every authored station", () => {
    const { result, rerender } = renderHook(
      ({ zoomT, stopdownT }) =>
        useLensComputation({
          lensKey: "nikkor-z-24-70-f28",
          focusT: 0,
          zoomT,
          stopdownT,
          scaleRatio: null,
          panelId: "source-iris",
        }),
      { initialProps: { zoomT: 0, stopdownT: 0 } },
    );
    const radii: number[] = [];
    for (const zoomT of [0, 0.5, 1]) {
      rerender({ zoomT, stopdownT: 0 });
      const r = result.current;
      radii.push(r.currentPhysStopSD);
      expect(r.fNumber).toBeCloseTo(2.92, 8);
      // The paraxial entrance pupil is EFL / 2.92: the stop the drawn iris and every analysis use.
      const state = prepareRuntimeState(r.L!, 0, zoomT);
      expect(state.surfaces[r.L!.stopIdx].sd).toBe(r.currentPhysStopSD);
      expect(imageSpaceFNumber(state, r.currentPhysStopSD)).toBeCloseTo(r.fNumber, 12);
      const L = r.L!;
      rerender({ zoomT, stopdownT: Math.log(16 / L.FOPEN) / Math.log(L.maxFstop / L.FOPEN) });
      expect(imageSpaceFNumber(state, result.current.currentPhysStopSD)).toBeCloseTo(16, 12);
    }
    expect(radii[1]).toBeGreaterThan(radii[0]);
    expect(radii[2]).toBeGreaterThan(radii[1]);
  });

  it("fNumber increases when stopped down", () => {
    const { result: wide } = renderHook(() =>
      useLensComputation({
        lensKey: baseLensKey,
        focusT: 0,
        zoomT: 0,
        stopdownT: 0,
        scaleRatio: null,
        panelId: "test",
      }),
    );
    const { result: stopped } = renderHook(() =>
      useLensComputation({
        lensKey: baseLensKey,
        focusT: 0,
        zoomT: 0,
        stopdownT: 0.5,
        scaleRatio: null,
        panelId: "test",
      }),
    );
    expect(stopped.current.fNumber).toBeGreaterThan(wide.current.fNumber);
    expect(stopped.current.currentPhysStopSD).toBeLessThan(wide.current.currentPhysStopSD);
    expect(stopped.current.currentEPSD).toBeLessThan(wide.current.currentEPSD);
  });

  it("computes dynamic EFL", () => {
    const { result } = renderHook(() =>
      useLensComputation({
        lensKey: baseLensKey,
        focusT: 0,
        zoomT: 0,
        stopdownT: 0,
        scaleRatio: null,
        panelId: "test",
      }),
    );
    expect(result.current.dynamicEFL).toBeGreaterThan(0);
  });

  it("computes the paraxial working f-number only for its readout", () => {
    const solve = vi.spyOn(optics, "paraxialWorkingFNumberForRuntimeLens");
    const { result, rerender } = renderHook(
      (showWorkingFNumber: boolean) =>
        useLensComputation({
          lensKey: baseLensKey,
          showWorkingFNumber,
          focusT: 0,
          zoomT: 0,
          stopdownT: 0,
          scaleRatio: null,
          panelId: "test",
        }),
      { initialProps: false },
    );
    expect(solve).not.toHaveBeenCalled();
    rerender(true);
    expect(solve).toHaveBeenCalledExactlyOnceWith(result.current.currentPhysStopSD, 0, 0, result.current.L, 0);
    const working = result.current.paraxialWorkingFNum;
    expect(working).toBe(solve.mock.results[0].value);
    if (working.status !== "computed") throw new Error(`paraxial working f-number ${working.reason}`);
    // At infinity focus the paraxial working f-number is EFL / (2 n′ × pupil radius), the marked one in air.
    expect(working.value).toBeCloseTo(result.current.fNumber, 0);
  });
  it("generates a filterId from panelId", () => {
    const { result } = renderHook(() =>
      useLensComputation({
        lensKey: baseLensKey,
        focusT: 0,
        zoomT: 0,
        stopdownT: 0,
        scaleRatio: null,
        panelId: "myPanel",
      }),
    );
    expect(result.current.filterId).toBe("gl-myPanel");
  });

  it("returns buildError for an invalid lens key", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const { result } = renderHook(() =>
      useLensComputation({
        lensKey: "NonExistentLens999",
        focusT: 0,
        zoomT: 0,
        stopdownT: 0,
        scaleRatio: null,
        panelId: "test",
      }),
    );
    expect(result.current.L).toBeUndefined();
    expect(result.current.buildError).toBeTruthy();
    spy.mockRestore();
  });

  it("returns variable gap readouts", () => {
    const { result } = renderHook(() =>
      useLensComputation({
        lensKey: baseLensKey,
        focusT: 0,
        zoomT: 0,
        stopdownT: 0,
        scaleRatio: null,
        panelId: "test",
      }),
    );
    // varReadouts matches L.varLabels length
    const L = result.current.L!;
    expect(result.current.varReadouts.length).toBe(L.varLabels.length);
    for (const vr of result.current.varReadouts) {
      expect(typeof vr.label).toBe("string");
      expect(typeof vr.val).toBe("string");
    }
  });

  it("zPos shifts when focus changes but IMG_MM stays fixed", () => {
    const { result: r0 } = renderHook(() =>
      useLensComputation({
        lensKey: focusLensKey,
        focusT: 0,
        zoomT: 0,
        stopdownT: 0,
        scaleRatio: null,
        panelId: "test",
      }),
    );
    const { result: r1 } = renderHook(() =>
      useLensComputation({
        lensKey: focusLensKey,
        focusT: 0.8,
        zoomT: 0,
        stopdownT: 0,
        scaleRatio: null,
        panelId: "test",
      }),
    );
    // IMG_MM should be the same (fixed reference)
    expect(r0.current.IMG_MM).toBe(r1.current.IMG_MM);
    // But surface positions should change with focus
    expect(r0.current.zPos).not.toEqual(r1.current.zPos);
  });

  it("binds moved display geometry and physical tracing to one fixed-camera perspective pose", () => {
    const renderPerspective = (shiftMm: number, tiltDeg: number) =>
      renderHook(() =>
        useLensComputation({
          lensKey: perspectiveLensKey,
          focusT: 0,
          zoomT: 0,
          stopdownT: 0,
          shiftMm,
          tiltDeg,
          scaleRatio: null,
          panelId: "perspective-test",
        }),
      ).result.current;

    const centered = renderPerspective(0, 0);
    const moved = renderPerspective(4, 3);
    const context = moved.perspectiveTraceContext!;
    const localPoint: [number, number, number] = [0, 2, moved.zPos[0]];
    const cameraPoint = context.pose.lensToCameraPoint(localPoint);

    expect(context.pose.active).toBe(true);
    expect(context.state.z).toEqual(moved.zPos);
    expect(context.sensorPlane.point[2]).toBeCloseTo(moved.IMG_MM, 12);
    expect(context.pose.tiltPivot).toEqual(moved.L!.perspectiveControl!.tiltPivot);
    expect(Object.isFrozen(context.pose.tiltPivot)).toBe(true);
    expect(moved.movementTransform.point(localPoint[2], localPoint[1])).toEqual([cameraPoint[2], cameraPoint[1]]);
    expect(centered.effectiveSC).toBeCloseTo(centered.L!.SC, 12);
    expect(moved.effectiveSC).toBeLessThanOrEqual(centered.effectiveSC);
  });
});
