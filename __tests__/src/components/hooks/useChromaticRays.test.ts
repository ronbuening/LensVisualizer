import { prepareRuntimeState } from "../../../../src/optics/state/runtimeAdapters.js";
import { stateWithZ } from "../../../../src/optics/state/preparedGeometry.js";
import { createAnalysisRequest } from "../../../../src/optics/analysis/request.js";
// @vitest-environment jsdom

import { describe, it, expect, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import useChromaticRays from "../../../../src/components/hooks/useChromaticRays.js";
import { buildCanonicalLens, canonicalLensFromRuntime } from "../../../../src/optics/buildLens.js";
import { createAnalysisJobHandler } from "../../../../src/components/hooks/analysis.worker.js";
import * as analysis from "../../../../src/optics/analysis.js";
import {
  AnalysisWorkerClient,
  type AnalysisWorkerReply,
  type AnalysisWorkerRequest,
} from "../../../../src/components/hooks/analysisWorkerClient.js";
import { buildFixtureLens as buildLens, CATALOG_CONSTRUCTION_FIXTURES } from "../../optics/constructionFixtures.js";
import { computeLongitudinalChromaticFocus } from "../../../../src/optics/analysis/chromatic/analysis.js";
import {
  doLayoutForRuntimeLens as doLayout,
  fopenAtZoomClamped as fopenAtZoom,
} from "../../../../src/optics/state/runtimeAdapters.js";
import { entrancePupilAtState } from "../../../../src/optics/state/fieldAdapters.js";
import { createCoordinateTransforms } from "../../../../src/optics/diagram/coordinateTransforms.js";
import { raySampleCountForDensity } from "../../../../src/optics/trace/raySampling.js";
import { catalogLensData, sharedSonnar50f15, sharedNikkorZ70200 } from "../../optics/testLensFixtures.js";
import type { ChromaticChannel, LensData, RuntimeLens } from "../../../../src/types/optics.js";
import { formatChromaticZone } from "../../../../src/components/display/analysis/chromaticChartUtils.js";
import SonnarRaw from "../../../../src/lens-data/carl-zeiss-jena/ZeissSonnar50f15.data.js";
import ApoLantharRaw from "../../../../src/lens-data/voigtlander/VoigtlanderApoLanthar50f2.data.js";

const Sonnar = catalogLensData(SonnarRaw);
const ApoLanthar = catalogLensData(ApoLantharRaw);
const displayLocaFallbackFractions = [0.97, 0.95, 0.9, 0.85, 0.8] as const;
/**
 * The Sonnar 50/1.5's wide-open zone where a rim behind the stop vignettes blue's and violet's aimed rays while red
 * and green pass: 0.9827–0.9831 R under the paraxial stop rule.
 */
const SONNAR_BLUE_RIM_ZONE = 0.9829;

function buildTestFixture(focusT = 0, zoomT = 0, data: LensData | RuntimeLens = Sonnar) {
  const L = "N" in data ? data : buildLens(data);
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

function expectedDisplayLocaFractions(L: RuntimeLens): number[] {
  const fractions: number[] = [...displayLocaFallbackFractions];
  for (const fraction of L.rayFractions) {
    const absolute = Math.abs(fraction);
    if (absolute > 1e-12 && !fractions.some((value) => Math.abs(value - absolute) < 1e-12)) {
      fractions.push(absolute);
    }
  }
  return fractions.sort((a, b) => b - a);
}

function chromaticProps(L: RuntimeLens, focusT: number, zoomT = 0): Parameters<typeof useChromaticRays>[0] {
  return {
    ...buildTestFixture(focusT, zoomT, L),
    focusT,
    zoomT,
    lensKey: L.source.key,
    rayDensity: "normal",
    rayTracksF: false,
    focusK: 0,
    showChromatic: true,
    showOnAxis: true,
    showOffAxis: "trueAngle",
    chromR: true,
    chromG: false,
    chromB: true,
    chromV: false,
  };
}

function spreadWorker(L: RuntimeLens) {
  const port = {
    postMessage: vi.fn<(message: AnalysisWorkerRequest) => void>(),
    terminate: vi.fn(),
    onmessage: (_event: MessageEvent<AnalysisWorkerReply>) => {},
  };
  const jobs = () => port.postMessage.mock.calls.map(([m]) => m).filter((m) => m.type === "compute");
  const deliver = (data: AnalysisWorkerReply) => act(() => port.onmessage(new MessageEvent("message", { data })));
  return { client: new AnalysisWorkerClient(L, () => port as unknown as Worker), jobs, deliver, port };
}

describe("useChromaticRays", () => {
  it.each(["reference-newtonian-side-focus", "reference-folded-diffractive-plate"])(
    "draws COLOR rays without an axial inset for %s",
    (key) => {
      const lens = buildLens(CATALOG_CONSTRUCTION_FIXTURES[key]);
      const props = { ...chromaticProps(lens, 0), showOffAxis: "off" as const, chromG: true, chromV: true };
      const { result, rerender } = renderHook(useChromaticRays, { initialProps: { ...props, showChromatic: false } });
      rerender(props);
      expect(analysis.analysisSectionAvailability("chromatic", null, lens).available).toBe(false);
      expect(result.current.error).toBeNull();
      expect(result.current.chromaticRays.length).toBeGreaterThan(0);
      expect(result.current.chromaticRayFanSpreads.onAxis).toBeNull();
    },
  );

  it("uses the same axial zone in the diagram inset and drawer on a folded annulus", () => {
    const lens = buildLens(CATALOG_CONSTRUCTION_FIXTURES["reference-cassegrain-back-focus"]);
    const state = prepareRuntimeState(lens, 0, 0);
    const props = {
      ...chromaticProps(lens, 0),
      zPos: [...state.z],
      currentPhysStopSD: lens.stopPhysSD,
      currentEPSD: lens.EP.epSD,
      showOffAxis: "off" as const,
      chromG: true,
      chromV: true,
    };
    const { result } = renderHook(useChromaticRays, { initialProps: props });
    const drawer = analysis.computeChromaticAnalysis(
      createAnalysisRequest({ ...props, preparedState: state, dynamicEFL: lens.EFL }),
    );
    expect(result.current.chromaticRayFanSpreads.onAxis).toMatchObject({ fraction: 0.75, axialInterceptSpreadMm: 0 });
    expect(result.current.chromaticRayFanSpreads.onAxis).toStrictEqual(drawer.longitudinalFocus?.spread);
  });

  it.each([
    { kind: "prime", lens: sharedSonnar50f15, zoomT: 0 },
    { kind: "zoom", lens: sharedNikkorZ70200, zoomT: 0.6 },
  ])("keeps the $kind's rays live and advances only the worker's keyed spread during a drag", ({ lens, zoomT }) => {
    const L = lens();
    const spy = vi.spyOn(analysis, "computeLongitudinalChromaticFocus");
    const first = chromaticProps(L, 0);
    const tick = chromaticProps(L, 0.3, zoomT);
    const sync = renderHook(useChromaticRays, { initialProps: first });
    const before = sync.result.current;
    spy.mockClear();
    sync.rerender(tick);
    const after = sync.result.current;
    expect(spy).toHaveBeenCalledOnce();
    expect(after.chromaticRayFanSpreads.onAxis).not.toBeNull();

    spy.mockClear();
    const { client, deliver, jobs, port } = spreadWorker(L);
    const live = renderHook(useChromaticRays, { initialProps: { ...first, analysisClient: client } });
    // At rest the first value is solved on the spot, so the readout is never empty while the worker starts.
    expect(live.result.current.chromaticRayFanSpreads.onAxis).toStrictEqual(before.chromaticRayFanSpreads.onAxis);
    expect(live.result.current.chromaticSpreadStale).toBe(false);
    expect(spy).toHaveBeenCalledOnce();
    spy.mockClear();
    live.rerender({ ...tick, analysisClient: client, sliderInteracting: true });
    expect(live.result.current.chromaticRays).toStrictEqual(after.chromaticRays);
    expect(live.result.current.chromaticRayFanSpreads.offAxis).toStrictEqual(after.chromaticRayFanSpreads.offAxis);
    const [initial, latest] = jobs();
    expect(jobs().map((j) => j.state.focusT)).toEqual([0, 0.3]);
    expect(spy).not.toHaveBeenCalled();
    const init = port.postMessage.mock.calls[0][0];
    if (init.type !== "init") throw new Error("Expected the panel's canonical lens");
    const handle = createAnalysisJobHandler(buildCanonicalLens(structuredClone(init.input)));
    deliver({ type: "result", id: initial.id, method: initial.method, data: handle(structuredClone(initial)) });
    expect(live.result.current.chromaticRayFanSpreads.onAxis).toEqual(before.chromaticRayFanSpreads.onAxis);
    expect(live.result.current.chromaticSpreadStale).toBe(true);
    deliver({ type: "result", id: latest.id, method: latest.method, data: handle(structuredClone(latest)) });
    expect(live.result.current.chromaticRayFanSpreads.onAxis).toStrictEqual(after.chromaticRayFanSpreads.onAxis);
    expect(live.result.current.chromaticSpreadStale).toBe(false);
    live.rerender({ ...tick, analysisClient: client, sliderInteracting: false });
    expect(jobs()).toHaveLength(2);
    expect(live.result.current.chromaticRayFanSpreads.onAxis).toStrictEqual(after.chromaticRayFanSpreads.onAxis);
    expect(live.result.current.chromaticSpreadStale).toBe(false);
    // These two calls ran in the simulated worker turns, both on the reconstructed lens.
    expect(spy).toHaveBeenCalledTimes(2);
    expect(
      spy.mock.calls.every(([request]) => request.preparedGeometry.lens !== prepareRuntimeState(L, 0, 0).lens),
    ).toBe(true);

    live.rerender({ ...tick, focusT: 0.4, analysisClient: client });
    const pending = jobs().at(-1)!;
    live.rerender({ ...tick, chromV: true, analysisClient: client, sliderInteracting: true });
    deliver({ type: "result", id: pending.id, method: pending.method, data: after.chromaticRayFanSpreads.onAxis });
    expect(live.result.current.chromaticRayFanSpreads.onAxis).toBeNull();
    const selected = jobs().at(-1)!;
    deliver({ type: "result", id: selected.id, method: selected.method, data: handle(structuredClone(selected)) });
    expect(live.result.current.chromaticRayFanSpreads.onAxis?.channels).toContain("V");
    live.rerender({ ...tick, focusT: 0.45, chromV: true, analysisClient: client });
    const changed = jobs().at(-1)!;
    const other = buildCanonicalLens(structuredClone(init.input));
    live.rerender({
      ...chromaticProps(other, 0),
      chromV: true,
      analysisClient: spreadWorker(other).client,
      sliderInteracting: true,
    });
    deliver({ type: "result", id: changed.id, method: changed.method, data: after.chromaticRayFanSpreads.onAxis });
    expect(live.result.current.chromaticRayFanSpreads.onAxis).toBeNull();
    spy.mockRestore();
  });

  it.each(["absent", "unavailable"])("holds only the matching idle spread when the worker is %s", (availability) => {
    const L = sharedSonnar50f15();
    const first = chromaticProps(L, 0);
    const { client, deliver } = spreadWorker(L);
    const analysisClient = availability === "absent" ? null : client;
    const props: Parameters<typeof useChromaticRays>[0] = { ...first, analysisClient };
    const spy = vi.spyOn(analysis, "computeLongitudinalChromaticFocus");
    const { result, rerender } = renderHook(useChromaticRays, { initialProps: props });
    if (analysisClient) deliver({ type: "unavailable" });
    const idle = result.current.chromaticRayFanSpreads.onAxis;
    expect(idle).not.toBeNull();
    expect(result.current.chromaticSpreadStale).toBe(false);
    expect(spy).toHaveBeenCalledOnce();
    spy.mockClear();
    const tick = { ...chromaticProps(L, 0.3), analysisClient, sliderInteracting: true };
    rerender(tick);
    expect(result.current.chromaticRayFanSpreads.onAxis).toBe(idle);
    expect(result.current.chromaticSpreadStale).toBe(true);
    rerender({ ...tick, focusT: 0.4 });
    expect(spy).not.toHaveBeenCalled();
    rerender({ ...tick, sliderInteracting: false });
    expect(spy).toHaveBeenCalledOnce();
    expect(result.current.chromaticSpreadStale).toBe(false);
    expect(result.current.chromaticRayFanSpreads.onAxis).toStrictEqual(spy.mock.results[0].value?.spread);
    rerender({ ...tick, chromG: true });
    expect(result.current.chromaticRayFanSpreads.onAxis).toBeNull();
    rerender({ ...tick, chromG: true, sliderInteracting: false });
    expect(result.current.chromaticRayFanSpreads.onAxis).not.toBeNull();
    spy.mockClear();
    const other = buildCanonicalLens(structuredClone(canonicalLensFromRuntime(L)));
    rerender({ ...chromaticProps(other, 0), chromG: true, analysisClient, sliderInteracting: true });
    expect(result.current.chromaticRayFanSpreads.onAxis).toBeNull();
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  it("records reached folded rays at their terminal curved-surface z on both axes", () => {
    const data = catalogLensData({
      schema: 2,
      key: "synthetic-folded-chromatic-hook",
      name: "Synthetic folded surface",
      elements: [{ id: 1, name: "M1", type: "Concave First-Surface Mirror", nd: 1, vd: 0 }],
      surfaces: [
        { label: "STO", R: "flat", d: 200, sd: 12.5 },
        {
          label: "M1",
          R: -200,
          d: 2,
          sd: 32,
          medium: 1,
          interaction: { type: "reflect", incidentSide: "front", inactiveSide: "block", mirrorKind: "first-surface" },
        },
        { label: "M1B", R: "flat", d: 0, sd: 32 },
      ],
      imageSurface: { R: -100, sd: 10 },
      opticalPath: { surfaceOrder: ["STO", "M1"], imagePlane: { z: 100 }, maxInteractions: 3 },
      focus: { closeFocusM: 10 },
      aperture: { nominalFNumber: 4, fStops: [4, 8] },
      projection: { kind: "rectilinear", fullFieldDeg: 10, maxTraceFieldDeg: 5 },
      layout: { yScFill: 0.5 },
    });
    const fixture = buildTestFixture(0, 0, data);
    const { result } = renderHook(() =>
      useChromaticRays({
        ...fixture,
        sx: (z) => z,
        sy: (y) => y,
        focusT: 0,
        zoomT: 0,
        rayDensity: "normal",
        rayTracksF: false,
        focusK: 0,
        showChromatic: true,
        showOnAxis: true,
        showOffAxis: "trueAngle",
        chromR: true,
        chromG: true,
        chromB: true,
        chromV: false,
        lensKey: data.key,
      }),
    );
    expect(result.current.error).toBeNull();
    for (const axis of ["onAxis", "offAxis"] as const) {
      const rays = result.current.chromaticRays.filter((ray) => ray.axis === axis && !ray.clipped);
      expect(rays.length).toBeGreaterThan(0);
      for (const ray of rays) {
        expect(ray.reachedImagePlane).toBe(true);
        expect(ray.z).toBe(ray.sp.at(-1)![0]);
        expect(Math.abs(ray.z! - fixture.IMG_MM - fixture.L.imageSurface!.sagAt(0, ray.y))).toBeLessThan(1e-9);
      }
      expect(rays.some((ray) => Math.abs(ray.z! - fixture.IMG_MM) > 1e-12)).toBe(true);
    }
  });

  it("returns empty when showChromatic is false", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture();
    const { result } = renderHook(() =>
      useChromaticRays({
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
        showChromatic: false,
        showOnAxis: true,
        showOffAxis: "off",
        chromR: true,
        chromG: true,
        chromB: true,
        chromV: false,
        lensKey: "ZeissSonnar50f15",
      }),
    );
    expect(result.current.chromaticRays).toEqual([]);
    expect(result.current.chromaticRayFanSpread).toBeNull();
    expect(result.current.error).toBeNull();
  });

  it("returns empty when L is undefined", () => {
    const { result } = renderHook(() =>
      useChromaticRays({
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
        showChromatic: true,
        showOnAxis: true,
        showOffAxis: "off",
        chromR: true,
        chromG: true,
        chromB: true,
        chromV: false,
        lensKey: "none",
      }),
    );
    expect(result.current.chromaticRays).toEqual([]);
    expect(result.current.chromaticRayFanSpread).toBeNull();
  });

  it("returns empty when no channels enabled", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture();
    const { result } = renderHook(() =>
      useChromaticRays({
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
        showChromatic: true,
        showOnAxis: true,
        showOffAxis: "off",
        chromR: false,
        chromG: false,
        chromB: false,
        chromV: false,
        lensKey: "ZeissSonnar50f15",
      }),
    );
    expect(result.current.chromaticRays).toEqual([]);
  });

  it("produces one on-axis chromatic segment per density sample and channel", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture();
    const { result } = renderHook(() =>
      useChromaticRays({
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
        showChromatic: true,
        showOnAxis: true,
        showOffAxis: "off",
        chromR: true,
        chromG: true,
        chromB: true,
        chromV: false,
        lensKey: "ZeissSonnar50f15",
      }),
    );
    expect(result.current.error).toBeNull();
    expect(result.current.chromaticRays.length).toBe(L.rayFractions.length * 3);
    for (const seg of result.current.chromaticRays) {
      expect(["R", "G", "B"]).toContain(seg.channel);
      expect(seg.axis).toBe("onAxis");
      expect(Array.isArray(seg.sp)).toBe(true);
      expect(typeof seg.y).toBe("number");
      expect(typeof seg.u).toBe("number");
      expect(typeof seg.clipped).toBe("boolean");
      expect(seg).not.toHaveProperty("reachedImagePlane");
    }
  });

  it("produces one channel per density sample with single channel", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture();
    const { result } = renderHook(() =>
      useChromaticRays({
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
        showChromatic: true,
        showOnAxis: true,
        showOffAxis: "off",
        chromR: true,
        chromG: false,
        chromB: false,
        chromV: false,
        lensKey: "ZeissSonnar50f15",
      }),
    );
    expect(result.current.chromaticRays.length).toBe(L.rayFractions.length);
    for (const seg of result.current.chromaticRays) {
      expect(seg.channel).toBe("R");
    }
  });

  it("adds off-axis chromatic rays when off-axis tracing is enabled", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture();
    const { result } = renderHook(() =>
      useChromaticRays({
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
        rayDensity: "dense",
        rayTracksF: false,
        focusK: 0,
        showChromatic: true,
        showOnAxis: true,
        showOffAxis: "trueAngle",
        chromR: true,
        chromG: false,
        chromB: true,
        chromV: false,
        lensKey: "ZeissSonnar50f15",
      }),
    );
    const onAxisCount = raySampleCountForDensity(L.rayFractions, "dense") * 2;
    const offAxisCount = raySampleCountForDensity(L.offAxisFractions, "dense") * 2;
    expect(result.current.error).toBeNull();
    expect(result.current.chromaticRays.filter((r) => r.axis === "onAxis").length).toBe(onAxisCount);
    expect(result.current.chromaticRays.filter((r) => r.axis === "offAxis").length).toBe(offAxisCount);
  });

  it("returns only off-axis chromatic rays when on-axis is hidden", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture();
    const { result } = renderHook(() =>
      useChromaticRays({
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
        showChromatic: true,
        showOnAxis: false,
        showOffAxis: "trueAngle",
        chromR: true,
        chromG: true,
        chromB: false,
        chromV: false,
        lensKey: "ZeissSonnar50f15",
      }),
    );
    expect(result.current.chromaticRays.every((r) => r.axis === "offAxis")).toBe(true);
    expect(result.current.chromaticRayFanSpreads.onAxis).toBeNull();
    expect(result.current.chromaticRayFanSpreads.offAxis).not.toBeNull();
    expect(result.current.chromaticRayFanSpreads.offAxis?.axis).toBe("offAxis");
    expect(result.current.chromaticRayFanSpreads.offAxis?.channels).toEqual(["R", "G"]);
    expect(result.current.chromaticRayFanSpread).toBe(result.current.chromaticRayFanSpreads.offAxis);
  });

  it("computes chromaticRayFanSpread with 2+ channels", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture();
    const { result } = renderHook(() =>
      useChromaticRays({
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
        showChromatic: true,
        showOnAxis: true,
        showOffAxis: "off",
        chromR: true,
        chromG: true,
        chromB: true,
        chromV: false,
        lensKey: "ZeissSonnar50f15",
      }),
    );
    expect(result.current.chromaticRayFanSpread).not.toBeNull();
    expect(result.current.chromaticRayFanSpreads.onAxis).toBe(result.current.chromaticRayFanSpread);
    expect(result.current.chromaticRayFanSpreads.offAxis).toBeNull();
    expect(typeof result.current.chromaticRayFanSpread!.axialInterceptSpreadMm).toBe("number");
    expect(typeof result.current.chromaticRayFanSpread!.imagePlaneHeightSpreadMm).toBe("number");
    expect(result.current.chromaticRayFanSpread!.axis).toBe("onAxis");
    expect(result.current.chromaticRayFanSpread!.channels).toEqual(["R", "G", "B"]);
    expect(typeof result.current.chromaticRayFanSpread!.fraction).toBe("number");

    const expected = computeLongitudinalChromaticFocus(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, 0, 0, 0), zPos),
        dynamicEFL: L.EFL,
        currentEPSD: currentEPSD,
        currentPhysStopSD: currentPhysStopSD,
      }),
      {
        channels: ["R", "G", "B"],
        longitudinalFractions: expectedDisplayLocaFractions(L),
      },
    )!.spread;
    expect(result.current.chromaticRayFanSpread!.axialInterceptSpreadMm).toBeCloseTo(
      expected.axialInterceptSpreadMm,
      12,
    );
    expect(result.current.chromaticRayFanSpread!.fraction).toBe(expected.fraction);
  });

  it("keeps fixed-index rays visible without reporting artificial zero color error", () => {
    const data = catalogLensData({
      schema: 2,
      key: "constant-dispersion-fixture",
      name: "Constant-index singlet",
      elements: [{ id: 1, name: "L1", nd: 1.5, glass: "Unmatched" }],
      surfaces: [
        { label: "STO", R: "flat", d: 1 },
        { label: "1", R: 30, d: 3, sd: 5, medium: 1 },
        { label: "2", R: -30, d: 30, sd: 5 },
      ],
      focus: { closeFocusM: 1e15 },
      aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8] },
      projection: { kind: "rectilinear", fullFieldDeg: 10, maxTraceFieldDeg: 5 },
      layout: { yScFill: 0.3 },
    });
    const fixture = buildTestFixture(0, 0, data);
    const { result } = renderHook(() =>
      useChromaticRays({
        ...fixture,
        focusT: 0,
        zoomT: 0,
        rayDensity: "normal",
        rayTracksF: false,
        focusK: 0,
        showChromatic: true,
        showOnAxis: true,
        showOffAxis: "trueAngle",
        chromR: true,
        chromG: true,
        chromB: true,
        chromV: false,
        lensKey: "constant-dispersion-fixture",
      }),
    );

    expect(result.current.error).toBeNull();
    expect(result.current.chromaticRays.length).toBeGreaterThan(0);
    expect(result.current.chromaticRayFanSpreads).toEqual({ onAxis: null, offAxis: null });
    expect(result.current.chromaticRayFanSpread).toBeNull();
  });

  it("does not report a larger LoCA spread when a selected RGB channel is hidden", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture();
    const getLoca = (channels: { chromR: boolean; chromG: boolean; chromB: boolean }) => {
      const { result } = renderHook(() =>
        useChromaticRays({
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
          showChromatic: true,
          showOnAxis: true,
          showOffAxis: "off",
          ...channels,
          chromV: false,
          lensKey: "ZeissSonnar50f15",
        }),
      );
      expect(result.current.error).toBeNull();
      expect(result.current.chromaticRayFanSpread).not.toBeNull();
      return result.current.chromaticRayFanSpread!.axialInterceptSpreadMm;
    };

    const allRgb = getLoca({ chromR: true, chromG: true, chromB: true });
    const noRed = getLoca({ chromR: false, chromG: true, chromB: true });
    const noGreen = getLoca({ chromR: true, chromG: false, chromB: true });
    const noBlue = getLoca({ chromR: true, chromG: true, chromB: false });

    expect(noRed).toBeLessThanOrEqual(allRgb + 1e-9);
    expect(noGreen).toBeLessThanOrEqual(allRgb + 1e-9);
    expect(noBlue).toBeLessThanOrEqual(allRgb + 1e-9);
  });

  it("chooses the LoCA zone from all four channels, whichever are requested, and compares each requested one there", () => {
    const { L, zPos, currentPhysStopSD, currentEPSD } = buildTestFixture();
    const request = createAnalysisRequest({
      preparedState: stateWithZ(prepareRuntimeState(L, 0, 0, 0), zPos),
      dynamicEFL: L.EFL,
      currentEPSD,
      currentPhysStopSD,
    });
    const fractions = expectedDisplayLocaFractions(L);
    const order: ChromaticChannel[] = ["R", "G", "B", "V"];
    const subsets = Array.from({ length: 16 }, (_, mask) => order.filter((_, bit) => mask & (1 << bit))).filter(
      (channels) => channels.length >= 2,
    );

    // Wide open, a rim behind the stop vignettes blue's and violet's aimed rim zone; all four pass 0.97 R. Red and
    // green alone pass the rim zone, but the zone does not move when the other channels are hidden.
    const atOuter = computeLongitudinalChromaticFocus(request, {
      channels: order,
      longitudinalFractions: [SONNAR_BLUE_RIM_ZONE],
    })!;
    expect(atOuter.omittedChannels.map((omission) => omission.channel)).toEqual(["B", "V"]);
    for (const channels of subsets) {
      const result = computeLongitudinalChromaticFocus(request, {
        channels,
        longitudinalFractions: [SONNAR_BLUE_RIM_ZONE, ...fractions],
      })!;
      expect(result.marginalFraction).toBe(0.97);
      expect(result.spread.channels).toEqual(channels);
      expect(result.omittedChannels).toEqual([]);
    }
  });

  it("states the zone, the channels compared and each missing channel's reason when no zone admits them all", () => {
    const { L, zPos, currentPhysStopSD, currentEPSD } = buildTestFixture();
    const request = createAnalysisRequest({
      preparedState: stateWithZ(prepareRuntimeState(L, 0, 0, 0), zPos),
      dynamicEFL: L.EFL,
      currentEPSD,
      currentPhysStopSD,
    });

    // Offered only the rim zone, where a rim behind the stop vignettes blue, LoCA compares red and green.
    const result = computeLongitudinalChromaticFocus(request, {
      channels: ["R", "G", "B"],
      longitudinalFractions: [SONNAR_BLUE_RIM_ZONE],
    })!;
    expect(result.marginalFraction).toBe(SONNAR_BLUE_RIM_ZONE);
    expect(result.spread.fraction).toBe(SONNAR_BLUE_RIM_ZONE);
    expect(result.spread.channels).toEqual(["R", "G"]);
    expect(result.omittedChannels).toEqual([{ channel: "B", reason: "vignetted" }]);
    expect(result.spread.omittedChannels).toEqual(result.omittedChannels);
    expect(formatChromaticZone(result.spread)).toBe("0.98 R, R–G; B vignetted");
  });

  it("falls back to the outermost usable sample when marginal chromatic rays clip", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture(
      0,
      0,
      ApoLanthar,
    );
    const { result } = renderHook(() =>
      useChromaticRays({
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
        showChromatic: true,
        showOnAxis: true,
        showOffAxis: "off",
        chromR: true,
        chromG: true,
        chromB: true,
        chromV: false,
        lensKey: "ApoLanthar50f2",
      }),
    );

    expect(result.current.error).toBeNull();
    expect(result.current.chromaticRayFanSpread).not.toBeNull();
    expect(Object.keys(result.current.chromaticRayFanSpread!.axialIntercepts).length).toBeGreaterThanOrEqual(2);
  });

  it("returns null chromaticRayFanSpread with only 1 channel", () => {
    const { L, zPos, IMG_MM, sx, sy, clampedRayEnd, currentPhysStopSD, currentEPSD } = buildTestFixture();
    const { result } = renderHook(() =>
      useChromaticRays({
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
        showChromatic: true,
        showOnAxis: true,
        showOffAxis: "off",
        chromR: false,
        chromG: true,
        chromB: false,
        chromV: false,
        lensKey: "ZeissSonnar50f15",
      }),
    );
    // Only 1 channel → can't compute spread
    expect(result.current.chromaticRayFanSpread).toBeNull();
    expect(result.current.chromaticRayFanSpreads).toEqual({ onAxis: null, offAxis: null });
  });

  it("catches errors gracefully", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    /* Use a Proxy that throws on any property access after the initial guards,
     * forcing the try/catch path inside the hook's useMemo. */
    let accessCount = 0;
    const brokenL = new Proxy({} as RuntimeLens, {
      get(_target, _prop) {
        accessCount++;
        /* Let the first few property reads succeed (for the guard checks),
         * then throw on deeper access (traceRayChromatic internals). */
        if (accessCount > 3) throw new Error("Simulated chromatic failure");
        return undefined;
      },
    });
    const { result } = renderHook(() =>
      useChromaticRays({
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
        showChromatic: true,
        showOnAxis: true,
        showOffAxis: "off",
        chromR: true,
        chromG: true,
        chromB: true,
        chromV: false,
        lensKey: "broken",
      }),
    );
    expect(result.current.chromaticRays).toEqual([]);
    expect(result.current.error).toBeTruthy();
    spy.mockRestore();
  });
});
