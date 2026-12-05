// @vitest-environment jsdom

import { afterEach, describe, it, expect, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import useRayTracing from "../../../../src/components/hooks/useRayTracing.js";
import { buildFixtureLens as buildLens } from "../../optics/constructionFixtures.js";
import {
  doLayoutForRuntimeLens as doLayout,
  fopenAtZoomClamped as fopenAtZoom,
} from "../../../../src/optics/state/runtimeAdapters.js";
import { entrancePupilAtState } from "../../../../src/optics/state/fieldAdapters.js";
import * as fieldGeometry from "../../../../src/optics/fieldGeometry.js";
import { createCoordinateTransforms } from "../../../../src/optics/diagram/coordinateTransforms.js";
import { raySampleCountForDensity } from "../../../../src/optics/trace/raySampling.js";
import { catalogLensData } from "../../optics/testLensFixtures.js";
import SonnarRaw from "../../../../src/lens-data/carl-zeiss-jena/ZeissSonnar50f15.data.js";
import { createTemplate } from "../../../../src/lensBuilder/draft.js";

const Sonnar = catalogLensData(SonnarRaw);

function buildTestFixture(focusT = 0, zoomT = 0) {
  const L = buildLens(Sonnar);
  const ref = doLayout(0, 0, L);
  const IMG_MM = ref.imgZ;
  const cur = doLayout(focusT, zoomT, L);
  const dz = IMG_MM - cur.imgZ;
  const zPos = cur.z.map((v) => v + dz);
  const { sx, sy, clampedRayEnd } = createCoordinateTransforms({
    svgW: L.svgW,
    svgH: L.svgH,
    SC: L.SC,
    YSC: L.YSC,
    lensShiftFrac: L.lensShiftFrac,
    imgMM: IMG_MM,
    scaleRatio: null,
  });
  const currentFOPEN = fopenAtZoom(zoomT, L);
  const fNumber = currentFOPEN;
  const currentPhysStopSD = (L.stopPhysSD * L.FOPEN) / fNumber;
  const baseEPSD = entrancePupilAtState(L.stopPhysSD, focusT, zoomT, L).epSD;
  const currentEPSD = (baseEPSD * L.FOPEN) / fNumber;
  return { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD };
}

describe("useRayTracing", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns all ray categories when L is undefined", () => {
    const { result } = renderHook(() =>
      useRayTracing({
        L: undefined,
        zPos: [],
        IMG_MM: 0,
        focusT: 0,
        zoomT: 0,
        sx: (z) => z,
        sy: (y) => y,
        clampedRayEnd: () => [0, 0],
        currentPhysStopSD: 0,
        currentEPSD: 0,
        rayDensity: "normal",
        rayTracksF: false,
        showOnAxis: true,
        showOffAxis: "off",
        showChromatic: false,
        chromR: false,
        chromG: false,
        chromB: false,
        chromV: false,
        lensKey: "none",
      }),
    );
    expect(result.current.rays).toEqual([]);
    expect(result.current.offAxisRays).toEqual([]);
    expect(result.current.chromaticRays).toEqual([]);
    expect(result.current.chromaticRayFanSpread).toBeNull();
    expect(result.current.rayError).toBeNull();
    expect(result.current.focusK).toBe(0);
  });

  it("produces on-axis rays for a real lens", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture();
    const { result } = renderHook(() =>
      useRayTracing({
        L,
        zPos,
        IMG_MM,
        focusT: 0,
        zoomT: 0,
        sx,
        sy,
        clampedRayEnd,
        currentPhysStopSD,
        currentEPSD,
        rayDensity: "normal",
        rayTracksF: false,
        showOnAxis: true,
        showOffAxis: "off",
        showChromatic: false,
        chromR: false,
        chromG: false,
        chromB: false,
        chromV: false,
        lensKey: "ZeissSonnar50f15",
      }),
    );
    expect(result.current.rayError).toBeNull();
    expect(result.current.rays.length).toBe(L.rayFractions.length);
    expect(result.current.offAxisRays).toEqual([]);
    expect(result.current.chromaticRays).toEqual([]);
  });

  it.each([false, true])("draws object-point fans at fixed focus with chromatic mode %s", (showChromatic) => {
    const template = createTemplate();
    const L = buildLens({
      ...template,
      projection: { kind: "rectilinear", fullFieldDeg: 3.8, maxTraceFieldDeg: 1.9 },
      focus: { closeFocusM: 1, range: { kind: "fixed" } },
      gaps: undefined,
      surfaces: template.surfaces.map((surface) => (surface.label === "6" ? { ...surface, d: 43.29 } : surface)),
    });
    const { z: zPos, imgZ: IMG_MM } = doLayout(0, 0, L);
    const identity = (value: number) => value;
    const currentPhysStopSD = L.stopPhysSD * 0.08;
    const { result } = renderHook(() =>
      useRayTracing({
        L,
        zPos,
        IMG_MM,
        focusT: 0,
        zoomT: 0,
        sx: identity,
        sy: identity,
        clampedRayEnd: (z, y, u, target) => [target, y + (target - z) * u],
        currentPhysStopSD,
        currentEPSD: entrancePupilAtState(currentPhysStopSD, 0, 0, L).epSD,
        rayDensity: "normal",
        rayTracksF: false,
        showOnAxis: true,
        showOffAxis: "trueAngle",
        showChromatic,
        chromR: false,
        chromG: true,
        chromB: false,
        chromV: false,
        lensKey: L.source.key,
      }),
    );
    const { focusK, rays, offAxisRays, chromaticRays, rayError } = result.current;
    expect(rayError).toBeNull();
    expect(focusK).toBeGreaterThan(0);
    const onAxis = showChromatic ? chromaticRays.filter((ray) => ray.axis === "onAxis") : rays;
    const offAxis = showChromatic ? chromaticRays.filter((ray) => ray.axis === "offAxis") : offAxisRays;
    const objectZ = zPos[0] - 1 / focusK;
    const atObject = ({ sp: [[z0, y0], [z1, y1]] }: (typeof rays)[number]) =>
      y0 + ((y1 - y0) / (z1 - z0)) * (objectZ - z0);
    expect(onAxis.length).toBeGreaterThan(1);
    expect(offAxis.length).toBeGreaterThan(1);
    for (const ray of onAxis) {
      expect(atObject(ray)).toBeCloseTo(0, 8);
      expect(ray.sp.at(-1)![0]).toBeCloseTo(IMG_MM, 9);
      expect(ray.sp.at(-1)![1]).toBeCloseTo(0, 2);
    }
    const expectedObjectHeight = Math.tan((1.14 * Math.PI) / 180) / focusK;
    for (const ray of offAxis) {
      expect(atObject(ray)).toBeCloseTo(expectedObjectHeight, 8);
      expect(ray.sp.at(-1)![0]).toBeCloseTo(IMG_MM, 9);
      expect(ray.sp.at(-1)![1]).toBeCloseTo(offAxis[0].sp.at(-1)![1], 2);
    }
  });

  it("applies ray density to monochrome ray categories", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture();
    const { result } = renderHook(() =>
      useRayTracing({
        L,
        zPos,
        IMG_MM,
        focusT: 0,
        zoomT: 0,
        sx,
        sy,
        clampedRayEnd,
        currentPhysStopSD,
        currentEPSD,
        rayDensity: "diagnostic",
        rayTracksF: false,
        showOnAxis: true,
        showOffAxis: "trueAngle",
        showChromatic: false,
        chromR: false,
        chromG: false,
        chromB: false,
        chromV: false,
        lensKey: "ZeissSonnar50f15",
      }),
    );
    expect(result.current.rayError).toBeNull();
    expect(result.current.rays.length).toBe(raySampleCountForDensity(L.rayFractions, "diagnostic"));
    expect(result.current.offAxisRays.length).toBe(raySampleCountForDensity(L.offAxisFractions, "diagnostic"));
  });

  it("draws both chromatic axes and keeps the hidden monochrome fans stable as aperture changes", () => {
    const fixture = buildTestFixture();
    const { result, rerender } = renderHook(
      (apertureScale: number) =>
        useRayTracing({
          ...fixture,
          focusT: 0,
          zoomT: 0,
          currentPhysStopSD: fixture.currentPhysStopSD * apertureScale,
          currentEPSD: fixture.currentEPSD * apertureScale,
          rayDensity: "normal",
          rayTracksF: false,
          showOnAxis: true,
          showOffAxis: "trueAngle",
          showChromatic: true,
          chromR: true,
          chromG: true,
          chromB: true,
          chromV: false,
          lensKey: "ZeissSonnar50f15",
        }),
      { initialProps: 1 },
    );
    expect(result.current.rayError).toBeNull();
    const { rays, offAxisRays } = result.current;
    expect(rays).toEqual([]);
    expect(offAxisRays).toEqual([]);
    expect(result.current.chromaticRays.some((r) => r.axis === "onAxis")).toBe(true);
    expect(result.current.chromaticRays.some((r) => r.axis === "offAxis")).toBe(true);
    expect(result.current.chromaticRayFanSpread).not.toBeNull();
    expect(result.current.chromaticRayFanSpreads.onAxis).not.toBeNull();
    expect(result.current.chromaticRayFanSpreads.offAxis).not.toBeNull();
    rerender(0.5);
    expect(result.current.rays).toBe(rays);
    expect(result.current.offAxisRays).toBe(offAxisRays);
  });

  it("skips the conjugate solve until a displayed fan needs Tracks Focus", () => {
    const fixture = buildTestFixture(0.5);
    const solve = vi.spyOn(fieldGeometry, "conjugateKForRuntimeLens");
    const hidden = { focusT: 0.5, showOnAxis: false, showChromatic: false, chromV: false };
    const { result, rerender } = renderHook(
      (display) =>
        useRayTracing({
          ...fixture,
          ...display,
          zoomT: 0,
          rayDensity: "normal",
          rayTracksF: true,
          showOffAxis: "off",
          chromR: false,
          chromG: false,
          chromB: false,
          lensKey: Sonnar.key,
        }),
      { initialProps: hidden },
    );
    const { rays } = result.current;
    expect(rays).toEqual([]);
    rerender({ ...hidden, focusT: 0.25 });
    expect(result.current.rays).toBe(rays);
    expect(result.current.rayError).toBeNull();
    rerender({ ...hidden, showChromatic: true, chromV: true });
    rerender({ ...hidden, showOnAxis: true, showChromatic: true });
    expect(solve).not.toHaveBeenCalled();
    expect(result.current.focusK).toBe(0);
    rerender({ ...hidden, showOnAxis: true, showChromatic: true, chromV: true });
    expect(solve).toHaveBeenCalledExactlyOnceWith(0.5, 0, fixture.L, 0);
    expect(result.current.focusK).not.toBe(0);
    expect(result.current.chromaticRays).toHaveLength(fixture.L.rayFractions.length);
  });

  it.each(["on-axis", "off-axis"])("computes focusK for the %s monochrome fan alone", (axis) => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture(0.5);
    const { result } = renderHook(() =>
      useRayTracing({
        L,
        zPos,
        IMG_MM,
        focusT: 0.5,
        zoomT: 0,
        sx,
        sy,
        clampedRayEnd,
        currentPhysStopSD,
        currentEPSD,
        rayDensity: "normal",
        rayTracksF: true,
        showOnAxis: axis === "on-axis",
        showOffAxis: axis === "off-axis" ? "trueAngle" : "off",
        showChromatic: false,
        chromR: false,
        chromG: false,
        chromB: false,
        chromV: false,
        lensKey: "ZeissSonnar50f15",
      }),
    );
    // At non-zero focus, conjugateK should produce a nonzero value
    expect(result.current.focusK).not.toBe(0);
  });

  it("focusK is 0 when rayTracksF is false", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture(0.5);
    const { result } = renderHook(() =>
      useRayTracing({
        L,
        zPos,
        IMG_MM,
        focusT: 0.5,
        zoomT: 0,
        sx,
        sy,
        clampedRayEnd,
        currentPhysStopSD,
        currentEPSD,
        rayDensity: "normal",
        rayTracksF: false,
        showOnAxis: true,
        showOffAxis: "off",
        showChromatic: false,
        chromR: false,
        chromG: false,
        chromB: false,
        chromV: false,
        lensKey: "ZeissSonnar50f15",
      }),
    );
    expect(result.current.focusK).toBe(0);
  });
});
