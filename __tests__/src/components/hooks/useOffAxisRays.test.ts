// @vitest-environment jsdom

import { afterEach, describe, it, expect, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import useOffAxisRays from "../../../../src/components/hooks/useOffAxisRays.js";
import { buildFixtureLens as buildLens } from "../../optics/constructionFixtures.js";
import {
  doLayoutForRuntimeLens as doLayout,
  fopenAtZoomClamped as fopenAtZoom,
} from "../../../../src/optics/state/runtimeAdapters.js";
import { conjugateKForRuntimeLens, entrancePupilAtState } from "../../../../src/optics/state/fieldAdapters.js";
import { halfFieldAtZoom, tracingHalfFieldAtZoom } from "../../../../src/optics/state/stationTables.js";
import { createCoordinateTransforms } from "../../../../src/optics/diagram/coordinateTransforms.js";
import { raySampleCountForDensity } from "../../../../src/optics/trace/raySampling.js";
import * as rayAdapters from "../../../../src/optics/trace/rayAdapters.js";
import { buildRecedingPupilFocusLens, catalogLensData } from "../../optics/testLensFixtures.js";
import type { LensData, RuntimeLens } from "../../../../src/types/optics.js";
import SonnarRaw from "../../../../src/lens-data/carl-zeiss-jena/ZeissSonnar50f15.data.js";
import NikonFisheye6mmf28Raw from "../../../../src/lens-data/nikon/NikonFisheyeNikkor6mmf28.data.js";
import Nikon500mmPFRaw from "../../../../src/lens-data/nikon/NikonAFSNikkor500mmf56EPFEDVR.data.js";
import { computeOffAxisTraceGeometry } from "../../../../src/components/hooks/offAxisRayUtils.js";

vi.mock("../../../../src/utils/featureFlags.js", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../../../src/utils/featureFlags.js")>();
  return { ...actual, ENABLE_EDGE_PROJECTION: false };
});

const Sonnar = catalogLensData(SonnarRaw);
const NikonFisheye6mmf28 = catalogLensData(NikonFisheye6mmf28Raw);
const Nikon500mmPF = catalogLensData(Nikon500mmPFRaw);

function buildTestFixture(focusT = 0, zoomT = 0, data: LensData = Sonnar) {
  const L = buildLens(data);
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

describe("useOffAxisRays", () => {
  afterEach(() => vi.restoreAllMocks());

  it("returns empty segments when showOffAxis is 'off'", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture();
    const { result } = renderHook(() =>
      useOffAxisRays({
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
        focusK: 0,
        showOffAxis: "off",
        lensKey: "ZeissSonnar50f15",
      }),
    );
    expect(result.current.segments).toEqual([]);
    expect(result.current.error).toBeNull();
  });

  it("returns empty segments when L is undefined", () => {
    const { result } = renderHook(() =>
      useOffAxisRays({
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
        focusK: 0,
        showOffAxis: "trueAngle",
        lensKey: "none",
      }),
    );
    expect(result.current.segments).toEqual([]);
    expect(result.current.error).toBeNull();
  });

  it("reuses the centered launch across aperture and screen changes in trueAngle mode", () => {
    const focusT = 0.5;
    const initialProps = {
      ...buildTestFixture(focusT),
      focusT,
      zoomT: 0,
      rayDensity: "normal",
      rayTracksF: false,
      focusK: 0,
      showOffAxis: "trueAngle",
      lensKey: "ZeissSonnar50f15",
    } satisfies Parameters<typeof useOffAxisRays>[0];
    const trace = vi.spyOn(rayAdapters, "prepareEngineTrace");
    const stopTraces = () => trace.mock.calls.filter(([, options]) => options?.stopAt !== undefined);
    const { result, rerender } = renderHook(useOffAxisRays, { initialProps });
    expect(result.current.error).toBeNull();
    const initial = result.current.segments;
    expect(initial).toHaveLength(initialProps.L.offAxisFractions.length);
    for (const seg of initial) {
      expect(Array.isArray(seg.sp)).toBe(true);
      // A ray intercepted at entry can have only its launch point solid.
      expect(seg.sp.length + seg.gp.length).toBeGreaterThanOrEqual(2);
    }
    // The pupil readout in the fixture already solved the raw field. Only the centered chief needs a stop trace.
    expect(stopTraces()).toHaveLength(1);
    const stoppedDown = {
      ...initialProps,
      currentPhysStopSD: initialProps.currentPhysStopSD / 2,
      currentEPSD: initialProps.currentEPSD / 2,
    };
    rerender(stoppedDown);
    const smaller = result.current.segments;
    expect(result.current.error).toBeNull();
    expect(smaller).not.toEqual(initial);
    rerender({ ...stoppedDown, sx: (z) => initialProps.sx(z) + 10 });
    expect(result.current.error).toBeNull();
    expect(result.current.segments).not.toEqual(smaller);
    expect(stopTraces()).toHaveLength(1);
  });

  it("limits rectilinear rays to the smaller of declared and tracing half fields", () => {
    const { L, zPos, IMG_MM, sx, sy } = buildTestFixture();
    const geometry = computeOffAxisTraceGeometry({
      L,
      zPos,
      IMG_MM,
      focusT: 0,
      zoomT: 0,
      sx,
      sy,
      showOffAxis: "trueAngle",
    });

    expect(geometry?.kind).toBe("slope");
    expect(geometry?.fieldAngleDeg).toBeCloseTo(
      Math.min(halfFieldAtZoom(0, L), tracingHalfFieldAtZoom(0, L)) * L.offAxisFieldFrac,
      5,
    );
    expect(geometry?.fieldAngleDeg).toBeCloseTo(21 * L.offAxisFieldFrac, 5);
  });

  it("keeps Nikon 500mm PF off-axis geometry inside its smaller declared field", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture(
      0,
      0,
      Nikon500mmPF,
    );
    const halfFieldDeg = halfFieldAtZoom(0, L);

    expect(tracingHalfFieldAtZoom(0, L)).toBeGreaterThan(halfFieldDeg);

    const geometry = computeOffAxisTraceGeometry({
      L,
      zPos,
      IMG_MM,
      focusT: 0,
      zoomT: 0,
      sx,
      sy,
      showOffAxis: "trueAngle",
    });

    expect(geometry?.kind).toBe("slope");
    expect(geometry?.fieldAngleDeg).toBeCloseTo(halfFieldDeg * L.offAxisFieldFrac, 8);

    const { result } = renderHook(() =>
      useOffAxisRays({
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
        focusK: 0,
        showOffAxis: "trueAngle",
        lensKey: Nikon500mmPF.key,
      }),
    );

    expect(result.current.error).toBeNull();
    expect(result.current.segments).toHaveLength(L.offAxisFractions.length);
    expect(result.current.segments.some((segment) => segment.sp.length > 0 || segment.gp.length > 0)).toBe(true);
  });

  it("uses diagnostic ray sampling when requested", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture();
    const { result } = renderHook(() =>
      useOffAxisRays({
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
        focusK: 0,
        showOffAxis: "trueAngle",
        lensKey: "ZeissSonnar50f15",
      }),
    );
    expect(result.current.error).toBeNull();
    expect(result.current.segments.length).toBe(raySampleCountForDensity(L.offAxisFractions, "diagnostic"));
    expect(result.current.segments.length).toBeGreaterThanOrEqual(L.offAxisFractions.length * 3);
  });

  it("produces segments in edge mode", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture();
    const geometry = computeOffAxisTraceGeometry({
      L,
      zPos,
      IMG_MM,
      focusT: 0,
      zoomT: 0,
      sx,
      sy,
      showOffAxis: "edge",
    });
    const { result } = renderHook(() =>
      useOffAxisRays({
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
        focusK: 0,
        showOffAxis: "edge",
        lensKey: "ZeissSonnar50f15",
      }),
    );
    expect(result.current.error).toBeNull();
    expect(result.current.segments.length).toBe(L.offAxisFractions.length);
    expect(geometry?.useEdge).toBe(false);
  });

  it("works with rayTracksF enabled", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture(0.3);
    const { result } = renderHook(() =>
      useOffAxisRays({
        L,
        zPos,
        IMG_MM,
        focusT: 0.3,
        zoomT: 0,
        sx,
        sy,
        clampedRayEnd,
        currentPhysStopSD,
        currentEPSD,
        rayDensity: "normal",
        rayTracksF: true,
        focusK: 0.002,
        showOffAxis: "trueAngle",
        lensKey: "ZeissSonnar50f15",
      }),
    );
    expect(result.current.error).toBeNull();
    expect(result.current.segments.length).toBeGreaterThan(0);
  });

  /* Guards the Tracks Focus slope fan where the paraxial entrance pupil recedes to infinity, as on macro lenses near
   * 1:1: offsets scaled by that pupil would start every ray outside the front rim. */
  it("offsets a Tracks Focus slope fan about the chief by the object-point fan height", () => {
    const L = buildRecedingPupilFocusLens();
    const focusT = 1;
    const IMG_MM = doLayout(0, 0, L).imgZ;
    const cur = doLayout(focusT, 0, L);
    const zPos = cur.z.map((z) => z + IMG_MM - cur.imgZ);
    const identity = (value: number) => value;
    const currentPhysStopSD = L.stopPhysSD;
    const currentEPSD = entrancePupilAtState(currentPhysStopSD, focusT, 0, L).epSD;
    const focusK = conjugateKForRuntimeLens(focusT, 0, L);
    const geometry = computeOffAxisTraceGeometry({
      L,
      zPos,
      IMG_MM,
      focusT,
      zoomT: 0,
      sx: identity,
      sy: identity,
      showOffAxis: "trueAngle",
    });
    expect(currentEPSD).toBeGreaterThan(1000 * L.S[0].sd);
    expect(geometry?.kind).toBe("slope");

    const { result } = renderHook(() =>
      useOffAxisRays({
        L,
        zPos,
        IMG_MM,
        focusT,
        zoomT: 0,
        sx: identity,
        sy: identity,
        clampedRayEnd: (z, y) => [z, y],
        currentPhysStopSD,
        currentEPSD,
        rayDensity: "normal",
        rayTracksF: true,
        focusK,
        showOffAxis: "trueAngle",
        lensKey: "test-receding-pupil-focus",
      }),
    );
    const fractions = L.offAxisFractions;
    expect(result.current.segments).toHaveLength(fractions.length);
    const chiefIndex = fractions.indexOf(0);
    const chiefStopHeight = result.current.segments[chiefIndex].sp[L.stopIdx + 1][1];
    result.current.segments.forEach((segment, index) => {
      expect(segment.gp).toEqual([]);
      if (index === chiefIndex) return;
      /* sp[0] is the launch, so the stop is sp[stopIdx + 1]; the paraxial offset lands near its fraction of the rim. */
      const offset = segment.sp[L.stopIdx + 1][1] - chiefStopHeight;
      expect(Math.abs(offset / (fractions[index] * currentPhysStopSD) - 1)).toBeLessThan(0.15);
    });
  });

  it("targets the declared fisheye field with vector off-axis rendering", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture(
      0,
      0,
      NikonFisheye6mmf28,
    );

    const geometry = computeOffAxisTraceGeometry({
      L,
      zPos,
      IMG_MM,
      focusT: 0,
      zoomT: 0,
      sx,
      sy,
      showOffAxis: "trueAngle",
    });

    expect(geometry?.kind).toBe("vector");
    expect(geometry?.fieldAngleDeg).toBeCloseTo(66, 8);
    if (geometry?.kind === "vector") {
      expect(geometry.vectorLaunch.totalFieldDeg).toBeCloseTo(66, 8);
    }

    const { result } = renderHook(() =>
      useOffAxisRays({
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
        focusK: 0,
        showOffAxis: "trueAngle",
        lensKey: "nikon-fisheye-nikkor-6mm-f28",
      }),
    );

    expect(result.current.error).toBeNull();
    expect(result.current.segments.length).toBe(L.offAxisFractions.length);
    expect(result.current.segments.some((seg) => seg.sp.length > 0 || seg.gp.length > 0)).toBe(true);
  });

  it("catches errors and returns them", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    /* offAxisFieldFrac getter throws to trigger the catch path */
    const brokenL = {
      get offAxisFieldFrac(): number {
        throw new Error("Simulated off-axis failure");
      },
    } as unknown as RuntimeLens;
    const { result } = renderHook(() =>
      useOffAxisRays({
        L: brokenL,
        zPos: [],
        IMG_MM: 0,
        focusT: 0,
        zoomT: 0,
        sx: (z) => z,
        sy: (y) => y,
        clampedRayEnd: () => [0, 0],
        currentPhysStopSD: 5,
        currentEPSD: 5,
        rayDensity: "normal",
        rayTracksF: false,
        focusK: 0,
        showOffAxis: "trueAngle",
        lensKey: "broken",
      }),
    );
    expect(result.current.segments).toEqual([]);
    expect(result.current.error).toBeTruthy();
    spy.mockRestore();
  });
});
