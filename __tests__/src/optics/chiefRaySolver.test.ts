import { CATALOG_CONSTRUCTION_FIXTURES } from "./constructionFixtures.js";
import * as fieldGeometryModule from "../../../src/optics/field/geometry.js";
import * as paraxial from "../../../src/optics/math/paraxial.js";
import * as rayAdapters from "../../../src/optics/trace/rayAdapters.js";
import { computeChiefRaySolve, solveChiefRayBoundingSphere } from "../../../src/optics/field/chiefRaySolve.js";
import { computeBoundingSphereVectorFieldLaunch } from "../../../src/optics/field/launch.js";
import type { Ray3 } from "../../../src/optics/types.js";
import * as chiefSolves from "../../../src/optics/field/chiefRaySolve.js";
import {
  chiefRayImageHeight,
  chiefRayImageHeightAccurate,
  computeAnalysisFieldGeometry,
  invertChiefRayImageHeights,
  solveFieldAngleForImageHeight,
} from "../../../src/optics/field/imageHeight.js";
import { chiefRayCacheKey } from "../../../src/optics/field/chiefRayCache.js";
import { solveChiefRay as solvePreparedChiefRay } from "../../../src/optics/field/chiefRaySolve.js";
import { computeFieldGeometry as computePreparedFieldGeometry } from "../../../src/optics/field/geometry.js";
import { reportChiefRayFallback } from "../../../src/optics/diagnostics/chiefRay.js";
import { prepareStateUncached, stateWithZ } from "../../../src/optics/state/preparedGeometry.js";
import { prepareRuntimeState } from "../../../src/optics/state/runtimeAdapters.js";
import {
  buildFoldedTirLens,
  buildSimplePositiveElementLens,
  buildVariableStopGapLens,
  sharedNikkorZ70200,
  sharedNokton50f1,
} from "./testLensFixtures.js";
import { afterEach, describe, expect, it, vi } from "vitest";
import { compiledLensFromRuntime } from "../../../src/optics/prescription/identity.js";
import { buildFixtureLens as buildLens } from "./constructionFixtures.js";
import {
  computeFieldGeometryAtState,
  solveChiefRayForRuntimeLens as solveChiefRay,
} from "../../../src/optics/state/fieldAdapters.js";
import {
  ABSOLUTE_HALF_FIELD_CEILING,
  MAX_FIELD_LAUNCH_DEG,
  projectionLaunchSlopeForField,
} from "../../../src/optics/field/projection.js";
import { getChiefRayDiagnostics, resetChiefRayDiagnostics } from "../../../src/optics/diagnostics/chiefRay.js";

const RECTILINEAR_FIXTURE = "nokton-50f1";
const FISHEYE_FIXTURE = "nikon-fisheye-nikkor-6mm-f28";
const HOLOGON_FIXTURE = "zeiss-hologon-15f8";
const TELEPHOTO = "sony-fe-400mm-f28-gm-oss";

describe("projectionLaunchSlopeForField", () => {
  it("returns -tan(theta) for rectilinear lenses at moderate fields", () => {
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES[RECTILINEAR_FIXTURE]);
    for (const deg of [0, 5, 15, 30, 45, 60, 85]) {
      const result = projectionLaunchSlopeForField(L, deg);
      expect(result.status).toBe("ok");
      expect(result.uField).toBeCloseTo(-Math.tan((deg * Math.PI) / 180), 12);
    }
  });

  it("returns out-of-domain at or beyond MAX_FIELD_LAUNCH_DEG", () => {
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES[FISHEYE_FIXTURE]);
    const oob = projectionLaunchSlopeForField(L, MAX_FIELD_LAUNCH_DEG);
    expect(oob.status).toBe("out-of-domain");
    expect(Number.isNaN(oob.uField)).toBe(true);

    const oobNeg = projectionLaunchSlopeForField(L, -90);
    expect(oobNeg.status).toBe("out-of-domain");
  });

  it("rejects non-finite inputs", () => {
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES[RECTILINEAR_FIXTURE]);
    expect(projectionLaunchSlopeForField(L, Number.NaN).status).toBe("out-of-domain");
    expect(projectionLaunchSlopeForField(L, Number.POSITIVE_INFINITY).status).toBe("out-of-domain");
  });
});

describe("solveChiefRay", () => {
  it("memoizes repeat solves on the same lens/state/field", () => {
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES[RECTILINEAR_FIXTURE]);
    const first = solveChiefRay(20, 0, 0, L);
    const second = solveChiefRay(20, 0, 0, L);
    expect(second).toBe(first);
  });

  it("solves the stop's chief ray below one degree on a long telephoto", () => {
    // The paraxial entrance pupil of a 400 mm lens sits 1.3 mm from the real one at 1°; the paraxial launch misses.
    const state = prepareStateUncached(
      compiledLensFromRuntime(buildLens(CATALOG_CONSTRUCTION_FIXTURES[TELEPHOTO])),
      0,
      0,
    );
    const geometry = computePreparedFieldGeometry(state);
    const traceStop = fieldGeometryModule.prepareStateSurfacesReal(state, { stopAt: state.lens.stop.surfaceIndex });
    const fieldAngleDeg = 0.5;
    const result = computeChiefRaySolve(state, { fieldAngleDeg, geometry });
    expect(result.status).toBe("converged");
    expect(result.iterations).toBeGreaterThan(0);
    // The residual tolerance shrinks with the field below 1°: 1e-7 mm × 0.5.
    expect(Math.abs(traceStop(result.yLaunch, result.uField).y)).toBeLessThan(0.5e-7);
    expect(Math.abs(traceStop(-geometry.epRatio * result.uField, result.uField).y)).toBeGreaterThan(1e-5);

    const seeded = chiefSolves.solveChiefRayFromSeed(state, {
      fieldAngleDeg,
      seed: computeChiefRaySolve(state, { fieldAngleDeg: 0.6, geometry }),
    });
    expect(seeded).not.toBeNull();
    expect(Math.abs(traceStop(seeded!.yLaunch, seeded!.uField).y)).toBeLessThan(0.5e-7);
  });

  it("keeps the axis exact on both launch surfaces", () => {
    for (const key of [TELEPHOTO, FISHEYE_FIXTURE]) {
      const state = prepareStateUncached(compiledLensFromRuntime(buildLens(CATALOG_CONSTRUCTION_FIXTURES[key])), 0, 0);
      const result = computeChiefRaySolve(state, { fieldAngleDeg: 0, geometry: computePreparedFieldGeometry(state) });
      expect(result.status).toBe("converged");
      expect(result.iterations).toBe(0);
      expect(Math.abs(result.yLaunch)).toBe(0);
    }
  });

  it("solves fisheye bounding-sphere chief rays through the stop below one degree", () => {
    // The vector launch stays well-conditioned near the axis, so it gets no paraxial shortcut either.
    const state = prepareStateUncached(
      compiledLensFromRuntime(buildLens(CATALOG_CONSTRUCTION_FIXTURES[FISHEYE_FIXTURE])),
      0,
      0,
    );
    const result = computeChiefRaySolve(state, { fieldAngleDeg: 0.5, geometry: computePreparedFieldGeometry(state) });
    expect(result.launchSurface).toBe("bounding-sphere");
    expect(result.status).toBe("converged");
    const launch = result.vectorLaunch!;
    const traceStop = rayAdapters.prepareEngineTrace(state, {
      capture: "terminal",
      stopAt: state.lens.stop.surfaceIndex,
      launchBoundT: launch.launchBoundT,
      checkSemiDiameter: true,
    });
    expect(Math.abs(traceStop({ origin: launch.origin, direction: launch.direction }).y!)).toBeLessThan(0.5e-7);
  });

  it("converges within the iteration cap for moderate fisheye fields", () => {
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES[FISHEYE_FIXTURE]);
    for (const deg of [10, 30, 60, 80]) {
      const result = solveChiefRay(deg, 0, 0, L);
      expect(result.status).not.toBe("out-of-domain");
      expect(result.iterations).toBeLessThanOrEqual(30);
      expect(Number.isFinite(result.yLaunch)).toBe(true);
    }
  });

  it("converges for representative wide Hologon object-plane chief rays", () => {
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES[HOLOGON_FIXTURE]);

    for (const deg of [30, 35]) {
      const result = solveChiefRay(deg, 0, 0, L);
      expect(result.launchSurface).toBe("object-plane");
      expect(result.status).toBe("converged");
      expect(result.iterations).toBeLessThanOrEqual(30);
      expect(Number.isFinite(result.yLaunch)).toBe(true);
    }
  });
});

describe("prepared field geometry", () => {
  afterEach(() => vi.restoreAllMocks());

  // All four numbers come from the original, uncached field solve.
  it.each([
    [
      "prime",
      sharedNokton50f1,
      0,
      0,
      { halfFieldDeg: 23.95, yRatio: 0.6455435459542881, b: 24.726245826031175, epRatio: 38.30298665519007 },
    ],
    [
      "finite-focus zoom",
      sharedNikkorZ70200,
      0.75,
      0.5,
      {
        halfFieldDeg: 11.562300117404984,
        yRatio: 0.6698803878845668,
        b: 119.10469854619942,
        epRatio: 177.79994861817545,
      },
    ],
  ] as const)("preserves the raw field and pupil ratios for a %s", (_name, build, focusT, zoomT, expected) => {
    const state = prepareStateUncached(compiledLensFromRuntime(build()), focusT, zoomT);
    const trace = vi.spyOn(paraxial, "traceParaxialSurfaces");
    const field = computePreparedFieldGeometry(state);
    expect(field).toStrictEqual(expected);
    expect(Object.isFrozen(field)).toBe(true);
    expect(computePreparedFieldGeometry(state)).toBe(field);
    expect(trace).toHaveBeenCalledTimes(4);
  });

  it("uses the design path for an undeclared folded field without a sequential paraxial trace", () => {
    const state = prepareStateUncached(compiledLensFromRuntime(buildFoldedTirLens()), 0, 0);
    const trace = vi.spyOn(paraxial, "traceParaxialSurfaces");
    const field = computePreparedFieldGeometry(state);
    const { halfFieldDeg, ...stopBasis } = field;
    // A different search bracket can move the final bisection by a fraction of a microdegree.
    expect(halfFieldDeg).toBeCloseTo(6.188371, 6);
    expect(stopBasis).toStrictEqual({ yRatio: 1, b: 0, epRatio: 0 });
    expect(Object.isFrozen(field)).toBe(true);
    expect(computePreparedFieldGeometry(state)).toBe(field);
    expect(trace).not.toHaveBeenCalled();
  });

  it("isolates changed controls and vertex overrides", () => {
    const L = sharedNikkorZ70200();
    const state = prepareRuntimeState(L, 0.75, 0.5);
    const field = computePreparedFieldGeometry(state);
    expect(computeFieldGeometryAtState(0.75, 0.5, L)).toBe(field);

    for (const [focusT, zoomT] of [
      [1, state.zoomT],
      [state.focusT, 1],
    ]) {
      const changed = computeFieldGeometryAtState(focusT, zoomT, L);
      expect(changed).not.toEqual(field);
      expect(changed).toStrictEqual(computePreparedFieldGeometry(prepareStateUncached(state.lens, focusT, zoomT)));
    }

    const z = state.z.map((vertex, i) => (i === 0 ? vertex - 1 : vertex));
    const overridden = computePreparedFieldGeometry(stateWithZ(state, z));
    expect(overridden).not.toEqual(field);
    expect(computePreparedFieldGeometry(stateWithZ(state, z))).toBe(overridden);
  });
});

describe("computeFieldGeometryAtState halfField clamp", () => {
  it("uses declared maxTraceFieldDeg for the fisheye fixture (skips paraxial bisection)", () => {
    // Fisheye lenses skip the slope-based testChief bisection — see
    // computeFieldGeometryAtState's comment block. The Nikon 6mm declares
    // `maxTraceFieldDeg: 110°` and `halfFieldDeg` matches it. This is well
    // past MAX_FIELD_LAUNCH_DEG (89°); per-ray dispatch to bounding-sphere or
    // graceful clipping handles the past-cap angles.
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES[FISHEYE_FIXTURE]);
    const geom = computeFieldGeometryAtState(0, 0, L);
    expect(geom.halfFieldDeg).toBeCloseTo(110, 6);
    expect(geom.halfFieldDeg).toBeGreaterThan(MAX_FIELD_LAUNCH_DEG);
  });

  it("rectilinear halfFieldDeg never exits projectionLaunchSlopeForField's in-domain region", () => {
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES[RECTILINEAR_FIXTURE]);
    const geom = computeFieldGeometryAtState(0, 0, L);
    const edge = projectionLaunchSlopeForField(L, geom.halfFieldDeg);
    expect(edge.status).toBe("ok");
  });

  it("uses declared rectilinear Hologon coverage without fisheye dispatch", () => {
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES[HOLOGON_FIXTURE]);
    const geom = computeFieldGeometryAtState(0, 0, L);
    const edge = projectionLaunchSlopeForField(L, geom.halfFieldDeg);

    expect(L.projection.kind).toBe("rectilinear");
    expect(geom.halfFieldDeg).toBeCloseTo(60, 6);
    expect(edge.status).toBe("ok");
  });

  it("fisheye halfFieldDeg respects ABSOLUTE_HALF_FIELD_CEILING, not the slope-launch cap", () => {
    // Whatever the bisection finds for a fisheye, the absolute physical
    // ceiling is `ABSOLUTE_HALF_FIELD_CEILING` (175°), not the slope-launch
    // cap. The Nikon 6mm comes nowhere near either bound; this test asserts
    // the clamp ARM is correct rather than the actual numeric outcome.
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES[FISHEYE_FIXTURE]);
    const geom = computeFieldGeometryAtState(0, 0, L);
    expect(geom.halfFieldDeg).toBeLessThanOrEqual(ABSOLUTE_HALF_FIELD_CEILING);
  });
});

describe("chiefRayDiagnostics", () => {
  afterEach(() => {
    resetChiefRayDiagnostics();
  });

  it("counts converged solves under the compiled identity", () => {
    resetChiefRayDiagnostics();
    const L = buildLens(structuredClone(CATALOG_CONSTRUCTION_FIXTURES[RECTILINEAR_FIXTURE]));
    solveChiefRay(10, 0, 0, L);
    solveChiefRay(20, 0, 0, L);
    const counts = getChiefRayDiagnostics().get(compiledLensFromRuntime(L));
    expect(counts).toBeDefined();
    expect((counts?.converged ?? 0) + (counts?.["paraxial-fallback"] ?? 0)).toBeGreaterThanOrEqual(2);
  });

  it("counts out-of-domain solves separately from converged ones", () => {
    resetChiefRayDiagnostics();
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES[FISHEYE_FIXTURE]);
    // NaN input deterministically triggers the boundingSphereLaunchVector
    // out-of-domain branch regardless of lens geometry — unlike a past-cap
    // numeric angle which may now converge or bracket-fail via Step 3.
    solveChiefRay(Number.NaN, 0, 0, L);
    const counts = getChiefRayDiagnostics().get(compiledLensFromRuntime(L));
    expect(counts?.["out-of-domain"]).toBe(1);
    expect(counts?.converged ?? 0).toBe(0);
  });
});

// These synthetic cases hold cache ownership across slider histories and equal catalog keys.
describe("prepared chief-ray ownership", () => {
  afterEach(resetChiefRayDiagnostics);

  it("shares only the same prepared geometry, field, launch surface and channel", () => {
    const lens = compiledLensFromRuntime(buildSimplePositiveElementLens());
    const state = prepareStateUncached(lens, 0, 0);
    const sameControls = prepareStateUncached(lens, 0, 0);
    const request = { fieldAngleDeg: 0.5, geometry: computePreparedFieldGeometry(state) };
    const first = solvePreparedChiefRay(state, request);
    expect(solvePreparedChiefRay(state, request)).toBe(first);
    expect(solvePreparedChiefRay(sameControls, request)).not.toBe(first);
    expect(solvePreparedChiefRay(sameControls, request)).toEqual(first);
    const red = solvePreparedChiefRay(state, { ...request, channel: "R" });
    expect(red).not.toBe(first);
    expect(solvePreparedChiefRay(state, { ...request, channel: "R" })).toBe(red);
    expect(solvePreparedChiefRay(state, { ...request, channel: "B" })).not.toBe(red);
    expect(chiefRayCacheKey(0.5, "object-plane", "R")).not.toBe(chiefRayCacheKey(0.5, "bounding-sphere", "R"));
  });

  it("evicts the least recently used solve at the per-geometry limit without changing its numbers", () => {
    const state = prepareStateUncached(compiledLensFromRuntime(buildSimplePositiveElementLens()), 0, 0);
    const geometry = computePreparedFieldGeometry(state);
    const solve = (i: number) => solvePreparedChiefRay(state, { fieldAngleDeg: i / 10000, geometry });
    const first = solve(1);
    const second = solve(2);
    for (let i = 3; i <= 512; i++) solve(i);
    expect(solve(2)).toBe(second);
    solve(513);
    expect(solve(2)).toBe(second);
    const recomputed = solve(1);
    expect(recomputed).not.toBe(first);
    expect(recomputed).toEqual(first);
  });

  it("keeps equal catalog keys separate and snapshots defensive", () => {
    resetChiefRayDiagnostics();
    const left = compiledLensFromRuntime(buildSimplePositiveElementLens("same-key"));
    const right = compiledLensFromRuntime(buildSimplePositiveElementLens("same-key"));
    expect(left).not.toBe(right);
    solvePreparedChiefRay(prepareStateUncached(left, 0, 0), { fieldAngleDeg: 0.25 });
    solvePreparedChiefRay(prepareStateUncached(right, 0, 0), { fieldAngleDeg: 0.25 });
    const snapshot = getChiefRayDiagnostics();
    expect(snapshot.size).toBe(2);
    expect(snapshot.get(left)?.converged).toBe(1);
    expect(snapshot.get(right)?.converged).toBe(1);
    snapshot.get(left)!.converged = 99;
    snapshot.clear();
    expect(getChiefRayDiagnostics().get(left)?.converged).toBe(1);
    resetChiefRayDiagnostics();
    expect(getChiefRayDiagnostics().size).toBe(0);
  });

  it("bounds retained diagnostic identities", () => {
    resetChiefRayDiagnostics();
    const base = prepareStateUncached(compiledLensFromRuntime(buildSimplePositiveElementLens()), 0, 0);
    reportChiefRayFallback(base, 0, "converged");
    for (let i = 0; i < 2048; i++) {
      reportChiefRayFallback({ ...base, lens: { ...base.lens } }, 0, "converged");
    }
    const snapshot = getChiefRayDiagnostics();
    expect(snapshot.size).toBe(2048);
    expect(snapshot.has(base.lens)).toBe(false);
  });
});

// Synthetic stop functions isolate refinement and disconnected domains from optical prescription details.
describe.each(["object-plane", "bounding-sphere"] as const)("%s bracket refinement", (surface) => {
  afterEach(() => vi.restoreAllMocks());

  function solveStopFunction(height: (x: number) => number | null, fieldAngleDeg = 10) {
    const state = prepareStateUncached(compiledLensFromRuntime(buildSimplePositiveElementLens()), 0, 0);
    const geometry = { ...computePreparedFieldGeometry(state), epRatio: 0 };
    const samples: number[] = [];
    const sample = (x: number) => {
      samples.push(x);
      return height(x);
    };
    if (surface === "object-plane") {
      vi.spyOn(fieldGeometryModule, "prepareStateSurfacesReal").mockReturnValue((x: number) => ({
        y: sample(x) ?? NaN,
        u: 0,
        n: 1,
        clipped: false,
        heights: null,
        reachedImagePlane: false,
        terminalPoint: [0, 0, 0],
      }));
    } else {
      const base = computeBoundingSphereVectorFieldLaunch(state, {
        geometry,
        fieldAngleXDeg: 0,
        fieldAngleYDeg: fieldAngleDeg,
      })!;
      vi.spyOn(rayAdapters, "prepareEngineTrace").mockReturnValue(((ray: Ray3) => {
        const x = (ray.origin[2] - base.origin[2]) / Math.sin((fieldAngleDeg * Math.PI) / 180);
        const y = sample(x);
        return { y, status: y === null ? "miss" : "ok", failureReason: y === null ? "miss" : null };
      }) as ReturnType<typeof rayAdapters.prepareEngineTrace>);
    }
    const solve = surface === "object-plane" ? computeChiefRaySolve : solveChiefRayBoundingSphere;
    const result = solve(state, { fieldAngleDeg, geometry });
    const root = result.yLaunch * (surface === "object-plane" ? 1 : Math.cos((fieldAngleDeg * Math.PI) / 180));
    return { result, root, samples };
  }

  if (surface === "bounding-sphere") {
    // A clear root hides between the last valid coarse sample and a clipped one.
    // All wider retries miss the same narrow clear interval.
    it.each([94, 95])("recovers a clear boundary root at %s degrees", (field) => {
      const height = (x: number) => (x >= 0.12 && x < 0.14 ? x - 0.13 : null);
      const { result, root, samples } = solveStopFunction(height, field);
      expect(result.status).toBe("converged");
      expect(height(root)).not.toBeNull();
      expect(Math.abs(height(root)!)).toBeLessThan(1e-7);
      expect(root).toBeCloseTo(0.13, 7);
      // Four failed scans, eight traces on the rim below the lone clear sample, one boundary midpoint,
      // refinement and the independent residual retrace.
      expect(samples.length).toBe(4 * 97 + 8 + 1 + result.iterations + 1);
    });

    it("recovers a root next to a clipped-to-valid boundary", () => {
      const { result, root, samples } = solveStopFunction((x) => (x > -0.14 && x <= -0.12 ? x + 0.13 : null));
      expect(result.status).toBe("converged");
      expect(root).toBeCloseTo(-0.13, 7);
      // The first recorded rim holds the root: one boundary midpoint, refinement and the residual retrace.
      expect(samples.length).toBe(4 * 97 + 1 + result.iterations + 1);
    });

    // Each case reaches the boundary search; its trace count shows how far it got before rejection.
    it.each([
      {
        name: "a root inside the clipped region",
        height: (x: number) => (x >= 0.12 && x < 0.14 ? x + 1 : null),
        iterations: 0,
        traces: 4 * 97 + 32,
      },
      { name: "a fully blocked domain", height: () => null, iterations: 0, traces: 4 * 97 },
      {
        name: "a sign step without a root",
        height: (x: number) => (x >= 0.12 && x < 0.14 ? (x < 0.13 ? -1 : 1) : null),
        iterations: 26,
        traces: 4 * 97 + 36,
      },
      {
        name: "a root inside a clipped gap of the recovered bracket",
        height: (x: number) => (x >= 0.12 && x < 0.14 && !(x >= 0.135 && x < 0.1352) ? x - 0.1351 : null),
        iterations: 5,
        traces: 4 * 97 + 16,
      },
    ])("rejects $name", ({ height, iterations, traces }) => {
      const { result, samples } = solveStopFunction(height);
      expect(result.status).toBe("bracket-failed");
      expect(result.iterations).toBe(iterations);
      expect(samples.length).toBe(traces);
    });
  }

  // Independent legacy reference: no secant weighting or retry logic.
  function bisect(height: (x: number) => number | null, lo: number, hi: number) {
    let fLo = height(lo)!;
    const samples: number[] = [];
    for (let i = 0; i < 30; i++) {
      const mid = (lo + hi) / 2;
      samples.push(mid);
      const fMid = height(mid);
      if (fMid === null) return { root: 0, status: "paraxial-fallback", iterations: i + 1, samples };
      if (Math.abs(fMid) < 1e-7) return { root: mid, status: "converged", iterations: i + 1, samples };
      if (fMid < 0 === fLo < 0) {
        lo = mid;
        fLo = fMid;
      } else hi = mid;
      if (hi - lo < 1e-9) return { root: (lo + hi) / 2, status: "converged", iterations: i + 1, samples };
    }
    return { root: (lo + hi) / 2, status: "converged", iterations: 30, samples };
  }

  const bracket = surface === "object-plane" ? [-0.5, 0.5] : [0.125, -1 + (2 * 55) / 96];

  it("keeps the first midpoint and converges a near-linear stop function in few refinement traces", () => {
    const height = (x: number) => (x - 0.141) * (1 + 0.01 * x * x);
    const legacy = bisect(height, bracket[0], bracket[1]);
    const { result, root, samples } = solveStopFunction(height);
    const scanCount = surface === "object-plane" ? 2 : 56;
    expect(samples[scanCount]).toBeCloseTo((bracket[0] + bracket[1]) / 2, 12);
    expect(result.status).toBe("converged");
    expect(result.iterations).toBeLessThanOrEqual(5);
    expect(samples.length).toBe(scanCount + result.iterations);
    expect(Math.abs(height(root))).toBeLessThan(1e-7);
    expect(Math.abs(root - legacy.root)).toBeLessThan(2e-7);
    expect(Math.abs(root - 0.141)).toBeLessThan(1e-7);
  });

  it("replays legacy bisection after a secant trace enters a null region", () => {
    const height = (x: number) => (Math.abs(x - 0.141) < 0.0001 ? null : x - 0.141);
    const legacy = bisect(height, bracket[0], bracket[1]);
    const { result, root, samples } = solveStopFunction(height);
    expect(legacy.status).toBe("paraxial-fallback");
    expect(result.status).toBe(legacy.status);
    expect(result.iterations).toBe(legacy.iterations);
    expect(root).toBeCloseTo(legacy.root, 12);
    const replay = samples.slice(-legacy.samples.length);
    replay.forEach((x, i) => expect(x).toBeCloseTo(legacy.samples[i], 12));
  });

  it("retains legacy convergence when only the secant hits a narrow null region", () => {
    const height = (x: number) => (Math.abs(x - 0.141) < 1e-10 ? null : x - 0.141);
    const legacy = bisect(height, bracket[0], bracket[1]);
    const { result, root } = solveStopFunction(height);
    expect(legacy.status).toBe("converged");
    expect(result.status).toBe(legacy.status);
    expect(result.iterations).toBe(legacy.iterations);
    expect(root).toBeCloseTo(legacy.root, 12);
  });

  it("returns the legacy fallback immediately at a null first midpoint", () => {
    const midpoint = (bracket[0] + bracket[1]) / 2;
    const { result, samples } = solveStopFunction((x) => (Math.abs(x - midpoint) < 1e-10 ? null : x - 0.141));
    expect(result.status).toBe("paraxial-fallback");
    expect(result.iterations).toBe(1);
    expect(samples.length).toBe(surface === "object-plane" ? 3 : 57);
  });

  it("retains the scan order and first sign change when multiple roots exist", () => {
    const { result, root, samples } = solveStopFunction((x) => (x - 0.141) * (x - 0.3));
    const offset = surface === "object-plane" ? 2 : 0;
    for (let i = 0; i <= 55; i++) expect(samples[offset + i]).toBeCloseTo(-1 + (2 * i) / 96, 12);
    expect(samples[offset + 56]).toBeCloseTo((0.125 + (-1 + (2 * 55) / 96)) / 2, 12);
    expect(result.status).toBe("converged");
    expect(root).toBeCloseTo(0.141, 5);
  });

  it("keeps the legacy root when the initial interval contains multiple sign changes", () => {
    const { result, root } = solveStopFunction((x) => (x + 0.2) * (x - 0.1) * (x - 0.3));
    expect(result.status).toBe("converged");
    expect(root).toBeCloseTo(-0.2, 5);
  });

  it("keeps the same expanding scans when the root is outside the first two intervals", () => {
    const { result, root, samples } = solveStopFunction((x) => x - 3.141);
    const offset = surface === "object-plane" ? 2 : 0;
    for (let attempt = 0; attempt < 2; attempt++) {
      const half = 2 ** attempt;
      for (let i = 0; i <= 96; i++) {
        expect(samples[offset + attempt * 97 + i]).toBeCloseTo(-half + (2 * half * i) / 96, 12);
      }
    }
    expect(samples[offset + 194]).toBeCloseTo(-4, 12);
    expect(result.status).toBe("converged");
    expect(root).toBeCloseTo(3.141, 7);
  });

  it("keeps in-scan convergence at zero refinement iterations", () => {
    const { result, root, samples } = solveStopFunction((x) => (Math.abs(x) >= 0.5 ? null : x - 0.125));
    expect(result.status).toBe("converged");
    expect(result.iterations).toBe(0);
    expect(root).toBeCloseTo(0.125, 12);
    expect(samples.length).toBe(surface === "object-plane" ? 57 : 55);
  });

  it("splits scans at null samples and returns the nearest valid sample on failure", () => {
    const { result, root, samples } = solveStopFunction((x) => (Math.abs(x) < 0.01 || Math.abs(x) >= 0.5 ? null : x));
    expect(result.status).toBe("bracket-failed");
    expect(result.iterations).toBe(0);
    // Bounding-sphere failures then spend the whole boundary budget on the four clear/clipped rims.
    expect(samples.length).toBe(4 * 97 + (surface === "object-plane" ? 2 : 128));
    expect(Math.abs(root)).toBeCloseTo(1 / 48, 12);
  });
});

// Real projection and zoom states guard inversion work; synthetic trace responses cover failure semantics.
describe("image-height inversion", () => {
  afterEach(() => vi.restoreAllMocks());

  function bisectHeight(height: (angle: number) => number, target: number, lo: number, hi: number) {
    let fLo = height(lo) + target;
    for (let i = 0; i < 40; i++) {
      const mid = (lo + hi) / 2;
      const fMid = height(mid) + target;
      if (!Number.isFinite(fMid)) return null;
      if (Math.abs(fMid) < 1e-4) return mid;
      if ((fLo >= 0 && fMid <= 0) || (fLo <= 0 && fMid >= 0)) hi = mid;
      else {
        lo = mid;
        fLo = fMid;
      }
    }
    return (lo + hi) / 2;
  }

  it.each([
    [RECTILINEAR_FIXTURE, 0, [0.213, 0.537, 0.873]],
    [FISHEYE_FIXTURE, 0, [0.041, 0.123, 0.207]],
    ["nikkor-z-70-200f28", 0.5, [0.213, 0.537, 0.873]],
  ] as const)(
    "refines table targets in at most six chief calls with the bisection forward criterion: %s",
    (key, zoomT, fractions) => {
      const state = prepareStateUncached(
        compiledLensFromRuntime(buildLens(CATALOG_CONSTRUCTION_FIXTURES[key])),
        0,
        zoomT,
      );
      const geometry = computePreparedFieldGeometry(state);
      const height = (fieldAngleDeg: number) =>
        chiefRayImageHeightAccurate(state, { fieldAngleDeg, zPos: state.z, geometry });
      const segments = Math.max(Math.ceil(geometry.halfFieldDeg), 20);
      const table = Array.from({ length: segments + 1 }, (_, i) => {
        const angle = (i / segments) * geometry.halfFieldDeg;
        return { angle, height: height(angle) };
      }).filter((node) => Number.isFinite(node.height));
      for (const fraction of fractions) {
        const target = Math.abs(height(geometry.halfFieldDeg * fraction));
        expect(Number.isFinite(target)).toBe(true);
        const index = table.findIndex(
          (node, i) => i < table.length - 1 && (node.height + target) * (table[i + 1].height + target) <= 0,
        );
        expect(index).toBeGreaterThanOrEqual(0);
        const reference = bisectHeight(height, target, table[index].angle, table[index + 1].angle);
        expect(reference).not.toBeNull();
        const spy = vi.spyOn(chiefSolves, "solveChiefRay");
        const [result] = invertChiefRayImageHeights(state, { zPos: state.z, geometry, targetImageHeights: [target] });
        // The shared table is built once; the target budget covers refinement and final validation.
        const refinementCalls = spy.mock.calls.length - (segments + 1);
        spy.mockRestore();
        expect(refinementCalls).toBeGreaterThan(0);
        expect(refinementCalls).toBeLessThanOrEqual(6);
        expect(result.status).toBe("reached");
        expect(Math.abs(height(result.fieldAngleDeg!) + target)).toBeLessThan(1e-4);
        expect(Math.abs(height(reference!) + target)).toBeLessThan(1e-4);
        expect(Math.abs(height(result.fieldAngleDeg!) - height(reference!))).toBeLessThan(2e-4);
      }
    },
  );

  it("refines the scalar endpoint bracket against bisection with the same forward criterion", () => {
    const state = prepareStateUncached(compiledLensFromRuntime(buildSimplePositiveElementLens()), 0, 0);
    const geometry = { ...computePreparedFieldGeometry(state), halfFieldDeg: 20 };
    const height = (fieldAngleDeg: number) => chiefRayImageHeight(state, { fieldAngleDeg, zPos: state.z, geometry });
    for (const fraction of [0.213, 0.537, 0.873]) {
      const target = Math.abs(height(geometry.halfFieldDeg * fraction));
      const reference = bisectHeight(height, target, 0, geometry.halfFieldDeg);
      let calls = 0;
      const prepare = rayAdapters.prepareRayTraceForState;
      const spy = vi.spyOn(rayAdapters, "prepareRayTraceForState").mockImplementation((...args) => {
        const adapter = prepare(...args);
        return {
          ...adapter,
          ray: (...rayArgs) => {
            calls++;
            return adapter.ray(...rayArgs);
          },
        };
      });
      const angle = solveFieldAngleForImageHeight(state, { targetImageHeight: target, zPos: state.z, geometry });
      spy.mockRestore();
      expect(angle).not.toBeNull();
      expect(calls - 2).toBeLessThanOrEqual(6);
      expect(Math.abs(height(angle!) + target)).toBeLessThan(1e-4);
      expect(Math.abs(height(reference!) + target)).toBeLessThan(1e-4);
      expect(Math.abs(height(angle!) - height(reference!))).toBeLessThan(2e-4);
    }
  });

  function syntheticHeight(height: (angle: number) => number, failed: boolean | ((angle: number) => boolean) = false) {
    const state = prepareStateUncached(compiledLensFromRuntime(buildSimplePositiveElementLens()), 0, 0);
    const geometry = { ...computePreparedFieldGeometry(state), halfFieldDeg: 20 };
    const prepare = rayAdapters.prepareRayTraceForState;
    vi.spyOn(rayAdapters, "prepareRayTraceForState").mockImplementation((...args) => {
      const adapter = prepare(...args);
      return {
        ...adapter,
        ray(y, u) {
          const result = adapter.ray(y, u);
          const angle = (Math.atan(-u) * 180) / Math.PI;
          const traceFailed = typeof failed === "function" ? failed(angle) : failed;
          return {
            ...result,
            y: height(angle),
            u: 0,
            ...(traceFailed ? { diagnostics: { ...result.diagnostics!, terminalSurfaceIndex: -1 } } : {}),
          };
        },
      };
    });
    return {
      accurate: (targets: number[]) =>
        invertChiefRayImageHeights(state, { zPos: state.z, geometry, targetImageHeights: targets }),
      scalar: (target: number) =>
        solveFieldAngleForImageHeight(state, { zPos: state.z, geometry, targetImageHeight: target }),
      state,
      geometry,
    };
  }

  it("preserves the first crossing of a non-monotone table and out-of-range statuses", () => {
    const { accurate, scalar } = syntheticHeight((angle) => (angle <= 10 ? -angle : angle - 20));
    const [crossing, outside] = accurate([5.25, 11]);
    expect(crossing.status).toBe("reached");
    expect(crossing.fieldAngleDeg).toBeCloseTo(5.25, 8);
    expect(outside).toEqual({ status: "unreachable", reason: "field-limit" });
    // The scalar solver retains its endpoint range guard, even with an interior crossing.
    expect(scalar(5.25)).toBeNull();
  });

  it.each([false, true])("keeps a hole at the legacy first midpoint (trace failure: %s)", (failed) => {
    const hole = (angle: number) => Math.abs(angle - 5.5) < 0.1;
    const height = (angle: number) => (hole(angle) ? NaN : -angle);
    const { accurate } = syntheticHeight(height, (angle) => failed && hole(angle));
    expect(bisectHeight(height, 5.25, 5, 6)).toBeNull();
    expect(accurate([5.25, 21])).toEqual([
      { status: "unreachable", reason: failed ? "trace-failure" : "field-limit" },
      { status: "unreachable", reason: failed ? "trace-failure" : "field-limit" },
    ]);
    vi.restoreAllMocks();
    const scalarHeight = (angle: number) => (Math.abs(angle - 10) < 0.1 ? NaN : -angle);
    const { scalar } = syntheticHeight(scalarHeight);
    expect(bisectHeight(scalarHeight, 5.25, 0, 20)).toBeNull();
    expect(scalar(5.25)).toBeNull();
  });

  it("keeps the legacy first midpoint when the entire height scale is below tolerance", () => {
    const height = (angle: number) => -angle * 1e-6;
    const { accurate, scalar } = syntheticHeight(height);
    const target = 5.25e-6;
    expect(bisectHeight(height, target, 5, 6)).toBe(5.5);
    expect(bisectHeight(height, target, 0, 20)).toBe(10);
    expect(accurate([target])).toEqual([{ status: "reached", fieldAngleDeg: 5.5 }]);
    expect(scalar(target)).toBe(10);
  });

  it("retains non-finite target, zero and invalid-field returns", () => {
    const { accurate, scalar, state, geometry } = syntheticHeight((angle) => -angle);
    for (const target of [0, 1e-13, NaN, Infinity]) {
      expect(accurate([target])).toEqual([{ status: "reached", fieldAngleDeg: 0 }]);
      expect(scalar(target)).toBe(0);
    }
    for (const halfFieldDeg of [0, NaN]) {
      const request = { zPos: state.z, geometry: { ...geometry, halfFieldDeg } };
      expect(invertChiefRayImageHeights(state, { ...request, targetImageHeights: [0, 1] })).toEqual([
        { status: "reached", fieldAngleDeg: 0 },
        { status: "unreachable", reason: "field-limit" },
      ]);
      expect(solveFieldAngleForImageHeight(state, { ...request, targetImageHeight: 1 })).toBeNull();
    }
    expect(accurate([20, -20])).toEqual([
      { status: "reached", fieldAngleDeg: 20 },
      { status: "reached", fieldAngleDeg: 20 },
    ]);
    expect(scalar(20)).toBe(20);
    expect(accurate([21])).toEqual([{ status: "unreachable", reason: "field-limit" }]);
    expect(scalar(21)).toBeNull();
  });

  it("retains null on non-finite refinement heights and skips non-finite table nodes", () => {
    const { accurate, scalar } = syntheticHeight((angle) =>
      Math.abs(angle - Math.round(angle)) < 1e-10 ? -angle : NaN,
    );
    expect(accurate([5.25])).toEqual([{ status: "unreachable", reason: "field-limit" }]);
    expect(scalar(5.25)).toBeNull();
    vi.restoreAllMocks();
    const gaps = syntheticHeight((angle) =>
      Math.abs(angle - 5) < 1e-10 || Math.abs(angle - 6) < 1e-10 ? NaN : -angle,
    );
    expect(gaps.accurate([5.5])[0]).toEqual({ status: "reached", fieldAngleDeg: 5.5 });
    vi.restoreAllMocks();
    const missing = syntheticHeight(() => NaN);
    expect(missing.accurate([5])).toEqual([{ status: "unreachable", reason: "field-limit" }]);
    expect(missing.scalar(5)).toBeNull();
  });

  it("replays bisection after a non-finite secant height even when bisection succeeds", () => {
    // The first inverse-linear estimates differ for the table and full-field brackets.
    const height = (angle: number) =>
      Math.abs(angle - (5 + 2 / 7)) < 1e-10 || Math.abs(angle - 2.8) < 1e-10 ? NaN : -angle * angle;
    const { accurate, scalar, state, geometry } = syntheticHeight(height);
    const tracedHeight = (fieldAngleDeg: number) =>
      chiefRayImageHeight(state, { fieldAngleDeg, zPos: state.z, geometry });
    expect(accurate([28])[0]).toEqual({
      status: "reached",
      fieldAngleDeg: bisectHeight(tracedHeight, 28, 5, 6),
    });
    expect(scalar(28)).toBe(bisectHeight(tracedHeight, 28, 0, 20));
  });

  it("discards speculative trace failures when replay returns null", () => {
    const secantFailure = (angle: number) => Math.abs(angle - (5 + 2 / 7)) < 1e-10;
    const { accurate } = syntheticHeight(
      (angle) => (secantFailure(angle) || Math.abs(angle - 5.25) < 1e-10 ? NaN : -angle * angle),
      secantFailure,
    );
    expect(accurate([28])[0]).toEqual({ status: "unreachable", reason: "field-limit" });
  });

  it("discards finite partial secant probes after convergence before classifying the next target", () => {
    const partialProbes: number[] = [];
    const { accurate } = syntheticHeight(
      (angle) => -angle * angle,
      (angle) => {
        const failed = Math.abs(angle - (5 + 2 / 7)) < 1e-10;
        if (failed) partialProbes.push(angle);
        return failed;
      },
    );
    const spy = vi.spyOn(chiefSolves, "solveChiefRay");
    const [converged, outside] = accurate([28, 401]);
    expect(partialProbes).toHaveLength(1);
    expect(converged.status).toBe("reached");
    expect(Math.abs(converged.fieldAngleDeg! ** 2 - 28)).toBeLessThan(1e-4);
    // Twenty-one clean table nodes, then secant convergence without a bisection replay.
    expect(spy.mock.calls.length - 21).toBeLessThanOrEqual(6);
    expect(outside).toEqual({ status: "unreachable", reason: "field-limit" });
  });

  it.each([
    ["table", 0, "reached"],
    ["legacy first midpoint", 5.5, "reached"],
    ["committed ray", 5.25, "unreachable"],
  ] as const)("retains a %s trace failure after secant convergence", (_source, failedAngle, status) => {
    const { accurate } = syntheticHeight(
      (angle) => -angle,
      (angle) => Math.abs(angle - failedAngle) < 1e-10,
    );
    const [converged, outside] = accurate([5.25, 21]);
    expect(converged).toEqual({
      status,
      fieldAngleDeg: 5.25,
      ...(status === "unreachable" ? { reason: "trace-failure" } : {}),
    });
    expect(outside).toEqual({ status: "unreachable", reason: "trace-failure" });
  });

  it("caps a declared field at the format corner when its edge chief ray misses the glass", () => {
    const L = buildVariableStopGapLens([1, 1], "test-declared-field-miss", undefined, {
      projection: { kind: "rectilinear", maxTraceFieldDeg: 20 },
      imageCircleMm: 20,
    });
    const prepare = rayAdapters.prepareRayTraceForState;
    // Past 15 degrees the ray fails partway and reports a height inside the frame.
    vi.spyOn(rayAdapters, "prepareRayTraceForState").mockImplementation((...args) => {
      const adapter = prepare(...args);
      return {
        ...adapter,
        ray(y, u) {
          const result = adapter.ray(y, u);
          const angle = (Math.atan(-u) * 180) / Math.PI;
          if (angle <= 15) return { ...result, y: -angle, u: 0 };
          return { ...result, y: -5, u: 0, diagnostics: { ...result.diagnostics!, terminalSurfaceIndex: 1 } };
        },
      };
    });
    const state = prepareStateUncached(compiledLensFromRuntime(L), 0, 0);
    expect(computePreparedFieldGeometry(state).halfFieldDeg).toBe(20);
    expect(computeAnalysisFieldGeometry(state).halfFieldDeg).toBeCloseTo(10, 3);
  });

  it("replays legacy bisection at a rootless jump and allows later valid targets", () => {
    const failed = syntheticHeight((angle) => -angle, true);
    expect(failed.accurate([5.25])[0]).toMatchObject({ status: "unreachable", reason: "trace-failure" });
    vi.restoreAllMocks();
    const height = (angle: number) => -angle - (angle >= 12 ? 10 : 0);
    const jump = syntheticHeight(height);
    const spy = vi.spyOn(chiefSolves, "solveChiefRay");
    expect(jump.accurate([20])[0]).toEqual({
      status: "unreachable",
      reason: "height-miss",
      fieldAngleDeg: bisectHeight(height, 20, 11, 12),
    });
    expect(spy.mock.calls.length).toBe(21 + 8 + 40 + 1);
    expect(jump.scalar(20)).toBe(bisectHeight(height, 20, 0, 20));
    expect(jump.accurate([25])[0].status).toBe("reached");
  });
});
