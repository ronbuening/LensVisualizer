import { constructionFixtureData } from "../constructionFixtures.js";
import { computeCardinalElementsFromState } from "../../../../src/optics/analysis.js";
import { prepareRuntimeState } from "../../../../src/optics/state/runtimeAdapters.js";
import { build, buildFrontRimCutLens, buildRimCutLens, buildSimplePositiveElementLens } from "../testLensFixtures.js";
import { traceEngineRay } from "../../../../src/optics/trace/rayAdapters.js";
import { engineTraceToRuntimeRayResult } from "../../../../src/optics/trace/runtimeRayResult.js";
import { provesApertureMiss, traceRayClassification } from "../../../../src/optics/trace/rayClassification.js";
import * as pathPlanner from "../../../../src/optics/trace/pathPlanner.js";
import * as intersectKernel from "../../../../src/optics/geometry/intersect.js";
import { subtract as subtractVec } from "../../../../src/optics/math/vector.js";
import * as foldedDiagnostics from "../../../../src/optics/trace/foldedDiagnostics.js";
import type { Ray3, Vec3 } from "../../../../src/optics/types.js";
import type { EngineTraceResult, TraceGeometry, TraceOptions } from "../../../../src/optics/trace/types.js";
import { describe, expect, it, vi } from "vitest";
import {
  fixtureGeometry,
  type GeometryFixture,
  traceFixtureSlope,
  traceFixtureVector,
} from "../traceGeometryFixtures.js";
import { sag } from "../../../../src/optics/geometry/surfaceProfile.js";
import { computeFieldGeometry } from "../../../../src/optics/field/geometry.js";
import type { SurfaceData } from "../../../../src/types/optics.js";
import type { AsphericCoefficients } from "../../../../src/types/asphericSchema.js";
import { FIXTURE_PAIRS } from "../prescription/ingestV2Fixtures.js";

const flatSurfaces = [
  { label: "1", R: 1e15, nd: 1.0, d: 5, sd: 10, elemId: 0 },
  { label: "2", R: 1e15, nd: 1.0, d: 7, sd: 10, elemId: 0 },
  { label: "3", R: 1e15, nd: 1.0, d: 10, sd: 10, elemId: 0 },
] satisfies SurfaceData[];

describe("production sequential traversal", () => {
  it("clips at a curved hit without shrinking the cap or changing the iris", () => {
    const original = FIXTURE_PAIRS.find((pair) => pair.family === "prime")!.v2;
    const before = prepareRuntimeState(build(original), 0, 0);
    const lens = structuredClone(original);
    lens.surfaces[1].clearSd = 4;
    const state = prepareRuntimeState(build(structuredClone(lens)), 0, 0);
    expect(state.surfaces[1].sd).toBe(before.surfaces[1].sd);
    expect(state.surfaces[0].sd).toBe(before.surfaces[0].sd);
    const ray: Ray3 = { origin: [0, 3.7, 0], direction: [0, 0.28, 1] };
    const options = { checkSemiDiameter: true, stopOnClip: true };
    const hit = traceEngineRay(state, ray, options);
    expect(hit.status).toBe("clipped");
    expect(hit.hits[1].radius).toBeGreaterThan(4);
    expect(traceEngineRay(before, ray, options).status).toBe("ok");
    expect(traceEngineRay(state, ray).status).toBe("ok");
    lens.surfaces[1].clearSd = 16;
    expect(() => build(structuredClone(lens))).toThrow(/clearSd/);
  });

  it("measures back focus from the last lens vertex when the aperture stop is the last surface", () => {
    const lens = structuredClone(FIXTURE_PAIRS.find((pair) => pair.family === "prime")!.v2);
    const front = computeCardinalElementsFromState(prepareRuntimeState(build(structuredClone(lens)), 0, 0))!;
    const [stop, first, last] = lens.surfaces;
    const gap = last.d as number;
    lens.surfaces = [first, { ...last, d: 2 }, { ...stop, d: gap - 2 }];
    const state = prepareRuntimeState(build(lens), 0, 0);
    const rear = computeCardinalElementsFromState(state)!;
    expect(state.lens.stop.surfaceIndex).toBe(2);
    expect(rear.rearVertexZ).toBe(state.z[2]);
    expect(rear.rearLensVertexZ).toBe(state.z[1]);
    expect(rear.distances.bfd.valueMm).toBeCloseTo(front.distances.bfd.valueMm, 10);
    expect(rear.distances.efl.valueMm).toBeCloseTo(front.distances.efl.valueMm, 10);
  });

  it("clips at a terminal air stop without moving the image, back-focus origin or transmitted direction", () => {
    const lens = structuredClone(FIXTURE_PAIRS.find((pair) => pair.family === "prime")!.v2);
    const before = prepareRuntimeState(build(structuredClone(lens)), 0, 0);
    lens.surfaces[2].d = 2;
    lens.surfaces.push({ label: "FS", R: "flat", d: 78, sd: 4 });
    const after = prepareRuntimeState(build(lens), 0, 0);
    const original = computeCardinalElementsFromState(before)!;
    const masked = computeCardinalElementsFromState(after)!;
    expect(masked.rearVertexZ).toBe(original.rearVertexZ + 2);
    expect(masked.rearLensVertexZ).toBe(original.rearLensVertexZ);
    expect(masked.distances.bfd.valueMm).toBeCloseTo(original.distances.bfd.valueMm, 10);
    expect(after.imgZ).toBe(before.imgZ);
    expect(after.surfaces[0].sd).toBe(before.surfaces[0].sd);
    const ray: Ray3 = { origin: [3, 4, -1], direction: [0, 0, 1] };
    const options = { checkSemiDiameter: true, stopOnClip: true };
    expect(traceEngineRay(before, ray, options).status).toBe("ok");
    const clipped = traceEngineRay(after, ray, options);
    expect(clipped.status).toBe("clipped");
    expect(clipped.hits.at(-1)?.surfaceLabel).toBe("FS");
    const inner: Ray3 = { origin: [1, 2, -1], direction: ray.direction };
    const passed = traceEngineRay(after, inner, options);
    expect(passed.status).toBe("ok");
    expect(passed.terminalDirection).toEqual(traceEngineRay(before, inner, options).terminalDirection);
  });

  it("checks the opaque annulus through the land even when the opening clears the curved face", () => {
    const lens = structuredClone(FIXTURE_PAIRS.find((pair) => pair.family === "prime")!.v2);
    const [stop, front, rear] = lens.surfaces;
    stop.d = 5;
    front.R = -50;
    delete front.asphere;
    front.d = 12;
    rear.R = -18;
    front.rimCutDepthMm = 2;
    // At r = 10 the face projects only 1.01 mm. The flat land starts at r = 14.
    stop.airAperture = { label: "FS", from: "next", offsetMm: -1.8, sd: 10 };
    expect(() => build(structuredClone(lens))).toThrow(/airAperture "FS" overlaps "1"/);
    stop.airAperture.offsetMm = -2.1;
    const state = prepareRuntimeState(build(lens), 0, 0);
    expect(state.surfaces[1].rimCut?.radius).toBeCloseTo(14, 10);
    expect(state.surfaces[1].sd).toBe(15);
  });

  it("moves a secondary diaphragm with its anchor and clips skew rays only on the air segment", () => {
    const original = FIXTURE_PAIRS.find((pair) => pair.family === "zoom")!.v2;
    const open = build(original);
    const lens = structuredClone(original);
    // The vertex is inside the opening. At r = 4 the glass starts 0.16 mm past it.
    const mask = { label: "FS", from: "next" as const, offsetMm: 0.1, sd: [6, 5, 4] };
    lens.surfaces[0].airAperture = mask;
    const L = build(structuredClone(lens));
    const ray: Ray3 = { origin: [3, 4, -1], direction: [0, 0, 1] };
    const opts = { checkSemiDiameter: true, stopOnClip: true, recordOpticalPath: true };
    for (const z of [0, 0.25, 0.5, 0.75, 1]) {
      const state = prepareRuntimeState(L, 0, z);
      const base = prepareRuntimeState(open, 0, z);
      expect(state.surfaces[0].airAperture?.sd).toBe(6 - 2 * z);
      expect(state.z).toEqual(base.z);
      expect(state.surfaces[0].sd).toBe(base.surfaces[0].sd);
      const traced = traceEngineRay(state, ray, opts);
      if (z <= 0.5) expect(traced).toEqual(traceEngineRay(base, ray, opts));
      else {
        expect(traced.blockedByAperture).toBe("FS");
        expect(traced.terminalPoint[2]).toBeCloseTo(state.z[1] + 0.1, 12);
        expect(traced.opticalPathLengthMm).toBeCloseTo(state.z[1] + 1.1, 12);
        expect(traced.hits).toHaveLength(1);
        expect(traceRayClassification(traced)).toBe("blocked");
        const ghost = traceEngineRay(state, ray, { ...opts, ghost: true });
        expect(ghost.hits[1].airClip).toEqual({ label: "FS", point: traced.terminalPoint });
        expect(ghost.diagnostics?.clipEvents).toContainEqual({
          surfaceIdx: null,
          surfaceLabel: "FS",
          reason: "air-aperture",
        });
        const terminal = traceEngineRay(state, ray, { ...opts, capture: "terminal" });
        expect(terminal.terminalPoint).toEqual(traced.terminalPoint);
        expect(terminal.blockedByAperture).toEqual("FS");
      }
      expect(traceEngineRay(state, ray, { ...opts, stopSemiDiameter: 3 })).toMatchObject({
        status: "clipped",
        terminalPoint: [3, 4, 0],
      });
      expect(traceEngineRay(state, { origin: [0, 0, -1], direction: ray.direction }, opts).status).toBe("ok");
    }
    mask.sd = [4, 4];
    expect(() => build(structuredClone(lens))).toThrow(/airAperture.sd/);
    mask.sd = [4, 4, 4];
    mask.offsetMm = 0.2;
    expect(() => build(structuredClone(lens))).toThrow(/overlaps/);
  });

  it("matches vertex-plane transfer through flat air surfaces", () => {
    const result = traceFixtureSlope({ S: flatSurfaces, asphByIdx: {} }, { y0: 1, uy0: 0.2 }, { stopAt: 1 });

    expect(result.status).toBe("ok");
    expect(result.y).toBeCloseTo(2, 10);
    expect(result.uy).toBeCloseTo(0.2, 10);
  });

  it("records physical spherical sag hit points", () => {
    const surfaces = [
      { label: "1", R: 50, nd: 1.5168, d: 5, sd: 15, elemId: 1 },
      { label: "2", R: -50, nd: 1.0, d: 80, sd: 15, elemId: 0 },
    ] satisfies SurfaceData[];

    const result = traceFixtureSlope(
      { S: surfaces, asphByIdx: {} },
      { y0: 5, uy0: 0 },
      { zPos: [0, 5], leadDistance: 5 },
    );

    expect(result.status).toBe("ok");
    expect(result.hits[0].point[2]).toBeCloseTo(sag(5, 50), 8);
    expect(result.hits[0].radius).toBeCloseTo(5, 10);
  });

  it("honors stopAt, skipLastTransfer, and recorded heights", () => {
    const transferred = traceFixtureSlope(
      { S: flatSurfaces, asphByIdx: {} },
      { y0: 1, uy0: 0.1 },
      { stopAt: 2, recordHeights: true },
    );
    const skipped = traceFixtureSlope(
      { S: flatSurfaces, asphByIdx: {} },
      { y0: 1, uy0: 0.1 },
      { stopAt: 2, skipLastTransfer: true, recordHeights: true },
    );

    expect(transferred.y).toBeCloseTo(2.2, 10);
    expect(skipped.y).toBeCloseTo(1.5, 10);
    expect(transferred.heights).toEqual([1, 1.5]);
  });

  it("marks semi-diameter clipping without discarding finite terminal coordinates", () => {
    const clippedSurfaces = flatSurfaces.map((surface) => ({ ...surface, sd: 1 }));
    const result = traceFixtureSlope(
      { S: clippedSurfaces, asphByIdx: {} },
      { y0: 2, uy0: 0.1 },
      { checkSemiDiameter: true },
    );

    expect(result.status).not.toBe("ok");
    expect(isFinite(result.y)).toBe(true);
    expect(isFinite(result.uy)).toBe(true);
  });

  it("clips at the semi-diameter itself, with no margin a lens object could widen it by", () => {
    /* `clipMargin` once multiplied every clip radius; a lens object that still carries one must not move the clip. */
    const margined = { S: flatSurfaces, asphByIdx: {}, clipMargin: 1.05 };
    const trace = (y0: number) => traceFixtureSlope(margined, { y0, uy0: 0 }, { checkSemiDiameter: true });

    expect(trace(9.999).status).toBe("ok");
    expect(trace(10.001).status).not.toBe("ok");
  });

  it("reports intersection or refraction failure as a clipped failed trace", () => {
    const surfaces = [
      { label: "1", R: 10, nd: 2.0, d: 5, sd: 20, elemId: 1 },
      { label: "2", R: 1e15, nd: 1.0, d: 10, sd: 20, elemId: 0 },
    ] satisfies SurfaceData[];

    const result = traceFixtureSlope(
      { S: surfaces, asphByIdx: {} },
      { y0: 9, uy0: 0.5 },
      { zPos: [0, 5], checkSemiDiameter: true, leadDistance: 1 },
    );

    expect(result.status).not.toBe("ok");
    expect(result.failureReason).not.toBeNull();
  });
});

describe("sequential step backwards", () => {
  /* A flat glass face, then a rear face of radius +20 whose rim bends toward the image: at y = 5 it sags 0.635 mm,
   * past whatever lies 0.3 or 0.5 mm behind its vertex. A ray parallel to the axis at y = 5 meets the flat face
   * square on, so everything after it has a closed form. */
  const n = 1.5;
  const h = 5;
  const rearR = 20;
  const rearSag = rearR - Math.sqrt(rearR * rearR - h * h);
  const front = { label: "1", R: 1e15, nd: n, d: 5, sd: 10, elemId: 1 };
  const rear = { label: "2", R: rearR, nd: 1, d: 0.5, sd: 10, elemId: 0 };
  const stopInSag = {
    S: [front, rear, { label: "STO", R: 1e15, nd: 1, d: 10, sd: 8, elemId: 0 }],
    asphByIdx: {},
  } satisfies GeometryFixture;
  const ray: Ray3 = { origin: [0, h, -1], direction: [0, 0, 1] };
  const rearHit: Vec3 = [0, h, 5 + rearSag];

  /** Vector Snell from glass of index n into air at the rear face's hit, whose normal faces +z. */
  function refractedAtRear(): Vec3 {
    const normal: Vec3 = [0, -h / rearR, (rearR - rearSag) / rearR];
    const cosI = normal[2];
    const cosT = Math.sqrt(1 - n * n * (1 - cosI * cosI));
    const k = cosT - n * cosI;
    return [0, k * normal[1], n + k * normal[2]];
  }

  it("steps back to a stop plane inside the sag of the concave face before it", () => {
    const trace = traceFixtureVector(stopInSag, ray);
    const out = refractedAtRear();
    const step = (5.5 - rearHit[2]) / out[2];

    expect(step).toBeLessThan(0);
    expect(trace.status).toBe("ok");
    expect(trace.hits.map((hit) => hit.surfaceLabel)).toEqual(["1", "2", "STO"]);
    expect(trace.hits[1].point[2]).toBeCloseTo(rearHit[2], 12);
    expect(trace.hits[2].point[1]).toBeCloseTo(h + out[1] * step, 12);
    expect(trace.hits[2].point[2]).toBeCloseTo(5.5, 12);
  });

  it("meets the second of two crossing spheres behind the first, on its own vertex-side branch", () => {
    // The next face starts 0.3 mm behind the rear vertex and is flatter (R = +40), so the two cross below y = 5.
    const nextR = 40;
    const crossing = {
      S: [
        front,
        { ...rear, d: 0.3 },
        { label: "3", R: nextR, nd: 1.6, d: 4, sd: 10, elemId: 2 },
        { label: "4", R: 1e15, nd: 1, d: 10, sd: 10, elemId: 0 },
      ],
      asphByIdx: {},
    } satisfies GeometryFixture;
    const nextVertex = 5.3;
    expect(nextVertex + nextR - Math.sqrt(nextR * nextR - h * h)).toBeLessThan(rearHit[2]);

    const out = refractedAtRear();
    const center: Vec3 = [0, 0, nextVertex + nextR];
    const offset: Vec3 = [0, rearHit[1] - center[1], rearHit[2] - center[2]];
    const b = out[1] * offset[1] + out[2] * offset[2];
    const c = offset[1] ** 2 + offset[2] ** 2 - nextR * nextR;
    // The nearer root lies on the hemisphere about the vertex; the farther one is the sphere's far side.
    const step = -b - Math.sqrt(b * b - c);
    const expected: Vec3 = [0, rearHit[1] + out[1] * step, rearHit[2] + out[2] * step];

    const trace = traceFixtureVector(crossing, ray);
    expect(step).toBeLessThan(0);
    expect(expected[2]).toBeLessThan(center[2]);
    expect(trace.status).toBe("ok");
    expect(trace.hits.map((hit) => hit.surfaceLabel)).toEqual(["1", "2", "3", "4"]);
    expect(trace.hits[2].point[1]).toBeCloseTo(expected[1], 12);
    expect(trace.hits[2].point[2]).toBeCloseTo(expected[2], 12);
  });

  it("charges a backward step to the optical path with its sign", () => {
    // The rear face is a passive interface in one glass, so the ray runs straight and steps back 0.135 mm in it.
    const passive = {
      S: [front, { ...rear, nd: n, elemId: 1 }, { label: "3", R: 1e15, nd: 1, d: 10, sd: 10, elemId: 0 }],
      asphByIdx: {},
    } satisfies GeometryFixture;
    const trace = traceFixtureVector(passive, ray, { recordOpticalPath: true });

    expect(trace.hits[2].point[2]).toBeCloseTo(5.5, 12);
    expect(5.5 - rearHit[2]).toBeLessThan(0);
    // 1 mm of air, then 5 + 0.635 mm and −0.135 mm of glass: the straight path's 1 + 1.5 × 5.5.
    expect(trace.opticalPathLengthMm).toBeCloseTo(1 + n * 5 + n * rearSag + n * (5.5 - rearHit[2]), 12);
    expect(trace.opticalPathLengthMm).toBeCloseTo(1 + n * 5.5, 12);
  });

  it("blocks a ray that no longer travels toward +z at the next surface, whose line it crosses behind", () => {
    // Two planes in air, so a ray launched toward −z keeps its direction past the first.
    const planes = {
      S: [
        { label: "1", R: 1e15, nd: 1, d: 5, sd: 20, elemId: 0 },
        { label: "2", R: 1e15, nd: 1, d: 10, sd: 20, elemId: 0 },
      ],
      asphByIdx: {},
    } satisfies GeometryFixture;
    const geometry = fixtureGeometry(planes);
    const reversed: Vec3 = [0, 0.6, -0.8];
    const trace = traceFixtureVector(planes, { origin: [0, 1, 1], direction: reversed }, { launchBoundT: 100 });

    expect(trace.hits.map((hit) => hit.point)).toEqual([[0, 1.75, 0]]);
    expect(trace.terminalDirection).toEqual(reversed);
    expect(trace.failureReason).toBe("noBracket");
    expect(trace.terminalSurfaceIndex).toBe(0);
    // The line does cross the second plane, 6.25 mm behind the hit, and the trace does not step back to it.
    const behind = pathPlanner.intersectStateSurface({ origin: [0, 1.75, 0], direction: [0, -0.6, 0.8] }, geometry, 1, {
      maxT: 100,
    });
    expect(behind.ok && behind.t).toBeCloseTo(6.25, 12);
    expect(pathPlanner.sequentialSurfaceBackT(geometry, 1, [0, 1.75, 0], reversed)).toBe(0);
  });

  it("never steps back to the first surface or on a folded path", () => {
    const past: Vec3 = [0, h, 6];
    const forward: Vec3 = [0, 0, 1];
    const sequential = fixtureGeometry(stopInSag);
    const folded = fixtureGeometry({ ...stopInSag, isFoldedOptics: true });

    expect(pathPlanner.sequentialSurfaceBackT(sequential, 2, past, forward)).toBeCloseTo(6 - 4.5, 15);
    expect(pathPlanner.sequentialSurfaceBackT(sequential, 0, past, forward)).toBe(0);
    expect(folded.traversal.kind).toBe("generalized");
    expect(pathPlanner.sequentialSurfaceBackT(folded, 2, past, forward)).toBe(0);
  });

  it("proves a miss along the whole line where the trace may step back", () => {
    const state = prepareRuntimeState(
      build({
        ...constructionFixtureData(buildSimplePositiveElementLens()),
        surfaces: stopInSag.S.map((surface) => ({ ...surface, nd: surface.nd === 1 ? 1 : 1.5168 })),
      }),
      0,
      0,
    );
    const rearZ = state.surfaces[1].z;
    const missAt = (y: number) => {
      const sag = rearR - Math.sqrt(rearR * rearR - y * y);
      const trace = {
        terminalSurfaceIndex: 1,
        terminalPoint: [0, y, rearZ + sag],
        terminalDirection: [0, 0.13, 0.99],
      } as unknown as EngineTraceResult;
      return pathPlanner.sequentialSurfaceBackT(state.traceGeometry, 2, trace.terminalPoint, [0, 0, 1]) > 0
        ? provesApertureMiss(trace, state, 8)
        : null;
    };

    // Behind the hit the line crosses the stop plane inside the 8 mm iris, so a failure there is no miss.
    expect(missAt(5)).toBe(false);
    // At y = 9.5 it crosses the plane outside the iris.
    expect(missAt(9.5)).toBe(true);
  });

  it("takes the crossing nearer the vertex plane where the line crosses a sphere twice behind the hit", () => {
    // A face of radius +20 with its vertex at z = 3; the origin is in front of it at y = 12, which it passes under.
    const bowl = {
      S: [
        { label: "1", R: 1e15, nd: 1, d: 3, sd: 15, elemId: 0 },
        { label: "2", R: 20, nd: 1.5, d: 10, sd: 15, elemId: 1 },
        { label: "3", R: 1e15, nd: 1, d: 10, sd: 15, elemId: 0 },
      ],
      asphByIdx: {},
    } satisfies GeometryFixture;
    const geometry = fixtureGeometry(bowl);
    const vertexZ = 3;
    const origin: Vec3 = [0, 12, 6];
    const norm = Math.hypot(1, 0.2);
    const direction: Vec3 = [0, 1 / norm, 0.2 / norm];
    expect(origin[2]).toBeLessThan(vertexZ + 20 - Math.sqrt(400 - 144));

    // |origin + t direction − centre|² = R², with the centre at z = 23: both roots lie behind, on the vertex's hemisphere.
    const offset = [0, origin[1], origin[2] - (vertexZ + 20)];
    const b = direction[1] * offset[1] + direction[2] * offset[2];
    const c = offset[1] ** 2 + offset[2] ** 2 - 400;
    const roots = [-b - Math.sqrt(b * b - c), -b + Math.sqrt(b * b - c)];
    const points = roots.map((t) => [0, origin[1] + direction[1] * t, origin[2] + direction[2] * t]);
    expect(roots.every((t) => t < 0)).toBe(true);
    expect(points.every((point) => point[2] < vertexZ + 20)).toBe(true);
    // The far root, nearer the vertex plane, is the surface's; the one nearer the origin is not.
    expect(Math.abs(points[0][2] - vertexZ)).toBeLessThan(Math.abs(points[1][2] - vertexZ));

    const maxT = pathPlanner.sequentialSurfaceMaxT(geometry, 1, origin, direction);
    const forward = pathPlanner.intersectStateSurface({ origin, direction }, geometry, 1, { minT: 0, maxT });
    const hit = pathPlanner.intersectSequentialSurface(geometry, 1, origin, direction, {
      minT: 0,
      maxT,
      refractiveIndex: 1.25,
    });
    expect(!forward.ok && forward.failureReason).toBe("noBracket");
    expect(hit.ok).toBe(true);
    if (!hit.ok) return;
    expect(hit.t).toBeCloseTo(roots[0], 12);
    expect(hit.point[1]).toBeCloseTo(points[0][1], 12);
    expect(hit.point[2]).toBeCloseTo(points[0][2], 12);
    expect(hit.segmentLength).toBe(hit.t);
    expect(hit.opticalPathLength).toBeCloseTo(1.25 * roots[0], 12);
  });

  describe("on a conic and a polynomial asphere", () => {
    /* The flat front face refracts a tilted ray into glass; a passive face of radius +20 in the same glass keeps
     * it straight, and the last face, a conic or an asphere of base radius +40 set 0.3 mm behind it, lies behind
     * the passive face's hit there. Every point after the front face is on one line. */
    const tilt = 0.04;
    const conic = 1 / 40;
    const lastVertexZ = 5.3;
    const inGlass: Vec3 = [0, tilt / n, Math.sqrt(1 - (tilt / n) ** 2)];
    const frontHit: Vec3 = [0, h + tilt / Math.sqrt(1 - tilt * tilt), 0];
    const launch: Ray3 = { origin: [0, h, -1], direction: [0, tilt, Math.sqrt(1 - tilt * tilt)] };
    const tracedTo = (asphere: AsphericCoefficients) =>
      traceFixtureVector(
        {
          S: [front, { ...rear, nd: n, d: 0.3, elemId: 1 }, { label: "3", R: 40, nd: 1, d: 10, sd: 10, elemId: 0 }],
          asphByIdx: { 2: asphere },
        },
        launch,
        { recordOpticalPath: true },
      );
    const along = (t: number): Vec3 => [0, frontHit[1] + inGlass[1] * t, inGlass[2] * t];

    /** The signed optical path: 1 mm of air, then the glass from the front face to the passive face and back. */
    function expectSignedPath(trace: ReturnType<typeof tracedTo>, t: number) {
      const step = subtractVec(trace.hits[2].point, trace.hits[1].point);
      expect(step[1] * inGlass[1] + step[2] * inGlass[2]).toBeLessThan(0);
      const forwardGlass = Math.hypot(...subtractVec(trace.hits[1].point, frontHit));
      const backwardGlass = -Math.hypot(...step);
      expect(trace.opticalPathLengthMm).toBeCloseTo(1 / launch.direction[2] + n * forwardGlass + n * backwardGlass, 12);
      expect(trace.opticalPathLengthMm).toBeCloseTo(1 / launch.direction[2] + n * t, 12);
    }

    it("steps back to a conic (K = -0.6), at the root of its quadratic", () => {
      const K = -0.6;
      const kappa = 1 + K;
      // c (x² + y² + κ z²) − 2 z = 0 in the vertex frame, along the line from the front face's hit.
      const p: Vec3 = [0, frontHit[1], -lastVertexZ];
      const A = conic * (inGlass[1] ** 2 + kappa * inGlass[2] ** 2);
      const B = conic * (p[1] * inGlass[1] + kappa * p[2] * inGlass[2]) - inGlass[2];
      const C = conic * (p[1] ** 2 + kappa * p[2] ** 2) - 2 * p[2];
      // The root nearer the vertex plane; the other is on the far side of the ellipsoid.
      const t = (-B - Math.sqrt(B * B - A * C)) / A;
      const expected = along(t);
      expect(1 - kappa * conic * (expected[2] - lastVertexZ)).toBeGreaterThan(0);

      const trace = tracedTo({ K, A4: 0, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0 });
      expect(trace.status).toBe("ok");
      expect(trace.hits.map((hit) => hit.surfaceLabel)).toEqual(["1", "2", "3"]);
      expect(trace.hits[2].point[1]).toBeCloseTo(expected[1], 12);
      expect(trace.hits[2].point[2]).toBeCloseTo(expected[2], 12);
      expectSignedPath(trace, t);
    });

    it("steps back to a polynomial asphere, at the root found by bisection", () => {
      const asphere = { K: 0, A4: 5e-6, A6: -1e-8, A8: 0, A10: 0, A12: 0, A14: 0 };
      const sagAt = (r: number) =>
        (conic * r * r) / (1 + Math.sqrt(1 - conic * conic * r * r)) + asphere.A4 * r ** 4 + asphere.A6 * r ** 6;
      const residual = (t: number) => along(t)[2] - lastVertexZ - sagAt(Math.abs(along(t)[1]));
      // In front of the asphere at the front face; past it at the passive face's hit, 5 + its sag at about y = 5.2.
      let lo = 0;
      let hi = 6;
      expect(residual(lo)).toBeLessThan(0);
      expect(residual(hi)).toBeGreaterThan(0);
      for (let mid = (lo + hi) / 2; mid !== lo && mid !== hi; mid = (lo + hi) / 2) {
        if (residual(mid) < 0) lo = mid;
        else hi = mid;
      }
      const expected = along(lo);

      const trace = tracedTo(asphere);
      expect(trace.status).toBe("ok");
      expect(trace.hits.map((hit) => hit.surfaceLabel)).toEqual(["1", "2", "3"]);
      expect(trace.hits[2].point[1]).toBeCloseTo(expected[1], 12);
      expect(trace.hits[2].point[2]).toBeCloseTo(expected[2], 12);
      expectSignedPath(trace, lo);
    });
  });

  it("reports the search behind's own failure, and the forward miss where it finds nothing either", () => {
    const geometry = fixtureGeometry(stopInSag);
    const origin: Vec3 = [0, h, 6];
    const options = { minT: 0, maxT: 1, refractiveIndex: 1 };
    const miss = { ok: false, failureReason: "noBracket", residual: null, iterations: 1 } as const;
    const stalled = { ok: false, failureReason: "noConvergedIntersection", residual: 1e-6, iterations: 72 } as const;
    const kernel = vi.spyOn(intersectKernel, "intersectSurfaceProfile");
    try {
      kernel.mockReturnValueOnce(miss).mockReturnValueOnce(stalled);
      expect(pathPlanner.intersectSequentialSurface(geometry, 2, origin, [0, 0, 1], options)).toBe(stalled);
      kernel.mockReturnValueOnce(miss).mockReturnValueOnce({ ...miss, iterations: 24 });
      expect(pathPlanner.intersectSequentialSurface(geometry, 2, origin, [0, 0, 1], options)).toBe(miss);
    } finally {
      kernel.mockRestore();
    }
  });
});

describe("exact trace coverage", () => {
  it("keeps the deleted traceSurfacesReal alias out of every source file", () => {
    const allSources = import.meta.glob<string>(["../../../../src/**/*.ts", "../../../../__tests__/**/*.ts"], {
      eager: true,
      import: "default",
      query: "?raw",
    });
    const offenders = Object.entries(allSources)
      .filter(([, source]) => /\btraceSurfacesReal\b/.test(source) || /\btraceSurfacesVertexReal\b/.test(source))
      .map(([path]) => path);

    expect(offenders).toEqual([]);
  });
});

describe("trace capture policies", () => {
  const singlet = {
    S: [
      { label: "1", R: 10, nd: 1.5168, d: 1, sd: 3, elemId: 1 },
      { label: "2", R: -10, nd: 1, d: 10, sd: 3, elemId: 0 },
    ],
    asphByIdx: {},
  } satisfies GeometryFixture;

  function compareCaptures(geometry: TraceGeometry, input: Ray3, options: TraceOptions = {}) {
    const traverse = options.stopAt === undefined ? geometry.traversal.full : geometry.traversal.partial;
    const full = traverse(geometry, input, { ...options, capture: "diagnostics" });
    const hits = traverse(geometry, input, { ...options, capture: "hits" });
    const terminal = traverse(geometry, input, { ...options, capture: "terminal" });
    const { hits: fullHits, diagnostics, ...trajectory } = full;
    expect(diagnostics).toBeDefined();
    expect(hits.hits).toStrictEqual(fullHits);
    expect(hits.diagnostics).toBeUndefined();
    expect(terminal.hits).toBeUndefined();
    expect(terminal.diagnostics).toBeUndefined();
    for (const result of [hits, terminal]) {
      const { hits: _hits, diagnostics: _diagnostics, ...actual } = result;
      expect(actual).toStrictEqual(trajectory);
    }
    return { full, terminal };
  }

  it.each([false, true])("preserves sequential trajectories, clipping and ghost behavior (ghost=%s)", (ghost) => {
    const geometry = fixtureGeometry(singlet);
    for (const y of [0, 1, 3.2, 12]) {
      compareCaptures(
        geometry,
        { origin: [0, y, -2], direction: [0, 0, 1] },
        {
          checkSemiDiameter: true,
          stopOnClip: true,
          recordHeights: true,
          recordOpticalPath: true,
          ghost,
        },
      );
    }
    compareCaptures(
      geometry,
      { origin: [0, 1, -2], direction: [0, 0.1, 1] },
      {
        stopAt: 1,
        skipLastTransfer: true,
        recordHeights: true,
      },
    );
  });

  it.each(["sequential", "auto"] as const)(
    "preserves generalized %s trajectories and diagnostic skip selection",
    (mode) => {
      const geometry = fixtureGeometry({
        ...singlet,
        isFoldedOptics: true,
        opticalPath: {
          mode,
          surfaceOrder: mode === "sequential" ? [0, 1] : null,
          surfaceLabels: null,
          maxInteractions: 8,
        },
      });
      for (const y of [0, 1, 3.2, 12]) {
        compareCaptures(
          geometry,
          { origin: [0, y, -2], direction: [0, 0, 1] },
          {
            checkSemiDiameter: true,
            stopOnClip: true,
            recordHeights: true,
          },
        );
      }
    },
  );

  it("preserves reflected encounter paths, loop detection and interaction-limit failures", () => {
    const geometry = fixtureGeometry({
      S: flatSurfaces
        .slice(0, 2)
        .map((surface) => ({ ...surface, interaction: { type: "reflect", incidentSide: "both" } })),
      asphByIdx: {},
      isFoldedOptics: true,
      opticalPath: { mode: "auto", surfaceOrder: null, surfaceLabels: null, maxInteractions: 3 },
      imagePlane: { z: 20, y: 0, normal: { z: 1, y: 0 }, label: "IMG" },
    });
    const { full } = compareCaptures(geometry, { origin: [0, 1, 2], direction: [0, 0, 1] });
    expect(full.hits.map((hit) => hit.surfaceIndex)).toEqual([1, 0, 1]);
    expect(full.failureReason).toBe("loopDetected");
    const limited = { ...geometry, pathPlan: { ...geometry.pathPlan, maxInteractions: 2 } };
    expect(compareCaptures(limited, { origin: [0, 1, 2], direction: [0, 0, 1] }).full.failureReason).toBe(
      "maxInteractions",
    );
  });

  it("keeps physical miss and numerical failure status/reason/classification without diagnostics", () => {
    const state = prepareRuntimeState(
      build({
        ...constructionFixtureData(buildSimplePositiveElementLens()),
        surfaces: [...singlet.S, { label: "STO", R: 1e15, nd: 1, d: 10, sd: 3, elemId: 0 }],
      }),
      0,
      0,
    );
    const physical = compareCaptures(state.traceGeometry, { origin: [12, 0, -10], direction: [0, 0, 1] });
    expect(physical.full.status).toBe("failed");
    expect(physical.full.failureReason).toBe("noBracket");
    expect(traceRayClassification(physical.full, state)).toBe("blocked");
    expect(traceRayClassification(physical.terminal, state)).toBe("blocked");

    // A solver refusal inside a clear cap is unresolved flux, never a proved physical miss.
    const refusal = vi.spyOn(pathPlanner, "intersectSequentialSurface").mockReturnValue({
      ok: false,
      failureReason: "noConvergedIntersection",
      residual: 1e-4,
      iterations: 72,
    });
    try {
      const numerical = compareCaptures(state.traceGeometry, { origin: [0, 0, -10], direction: [0, 0, 1] });
      expect(numerical.full.status).toBe("failed");
      expect(numerical.full.failureReason).toBe("noConvergedIntersection");
      expect(traceRayClassification(numerical.full, state)).toBe("failed");
      expect(traceRayClassification(numerical.terminal, state)).toBe("failed");
    } finally {
      refusal.mockRestore();
    }
  });

  it("does not construct diagnostics for terminal/hits capture, including invalid launches", () => {
    const geometry = fixtureGeometry(singlet);
    const diagnostics = vi.spyOn(foldedDiagnostics, "buildTraceDiagnostics");
    try {
      for (const capture of ["terminal", "hits"] as const) {
        for (const direction of [
          [0, 0, 1],
          [0, 0, 0],
        ] as const) {
          const trace = geometry.traversal.full(geometry, { origin: [0, 0, -2], direction }, { capture });
          expect(trace.diagnostics).toBeUndefined();
          if (capture === "terminal") expect(trace.hits).toBeUndefined();
        }
      }
      expect(diagnostics).not.toHaveBeenCalled();
      geometry.traversal.full(geometry, { origin: [0, 0, -2], direction: [0, 0, 1] });
      expect(diagnostics).toHaveBeenCalledOnce();
    } finally {
      diagnostics.mockRestore();
    }
  });
});

describe("rim extension", () => {
  it("preserves the optical cap and field limit, clips at sd, and draws clipped hits on the land", () => {
    const fixture = FIXTURE_PAIRS.find((pair) => pair.family === "rim extension")!;
    const extendedData = structuredClone(fixture.v2);
    extendedData.surfaces[1].rimExtensionSd = 20;
    const baseData = structuredClone(extendedData);
    delete baseData.surfaces[1].rimExtensionSd;
    const extended = build(extendedData);
    const base = build(baseData);
    const state = prepareRuntimeState(extended, 0, 0);
    const baseState = prepareRuntimeState(base, 0, 0);
    expect(state.surfaces[1].rimCut).toBeNull();
    expect(state.surfaces[1].rimLand).toMatchObject({ radius: 10, outerRadius: 20 });
    expect(extended.maxSD).toBe(20);
    expect(base.maxSD).toBe(15);
    expect(extended.halfField).toBe(base.halfField);
    expect(computeFieldGeometry(state).halfFieldDeg).toBe(computeFieldGeometry(baseState).halfFieldDeg);
    for (const y of [0, 5, 9.99, 10, 10.01, 12, 14]) {
      const ray = { origin: [0, y, -5] as Vec3, direction: [0, 0, 1] as Vec3 };
      const options = { checkSemiDiameter: true, stopOnClip: true, stopSemiDiameter: 20 };
      const trace = traceEngineRay(state, ray, options);
      expect(trace).toEqual(traceEngineRay(baseState, ray, options));
      if (y > 10) {
        expect(trace.status).toBe("clipped");
        expect(trace.hits[1]).toMatchObject({ surfaceLabel: "1", clipped: true, clipReason: "semi-diameter" });
        const drawn = engineTraceToRuntimeRayResult(trace, [-5, y], true, state.lens);
        expect(drawn.ghostPts[0][0]).toBeCloseTo(state.z[1] + state.surfaces[1].profile.sag(10), 10);
        expect(drawn.ghostPts[0][1]).toBe(y);
      } else expect(trace.status).toBe("ok");
    }
  });
});

describe("rim cut", () => {
  /* The stop is opened wide so the cut, not the iris, decides which rays pass. */
  const traceAt = (depth: number | undefined, y: number) => {
    const state = prepareRuntimeState(buildRimCutLens(depth), 0, 0);
    const trace = traceEngineRay(
      state,
      { origin: [0, y, -5], direction: [0, 0, 1] },
      { checkSemiDiameter: true, stopOnClip: true, stopSemiDiameter: 20 },
    );
    return { state, trace };
  };

  it("clips at the cut radius, inside the semi-diameter", () => {
    const { state } = traceAt(2, 0);
    expect(state.surfaces[2].rimCut?.radius).toBeCloseTo(Math.sqrt(76), 9);

    const uncut = traceAt(undefined, 10.5).trace;
    expect(uncut.status).toBe("ok");
    const rearRadius = uncut.hits[2].radius;
    expect(rearRadius).toBeGreaterThan(Math.sqrt(76));
    expect(rearRadius).toBeLessThan(12);

    const cut = traceAt(2, 10.5).trace;
    expect(cut.status).toBe("clipped");
    expect(cut.hits[2]).toMatchObject({ surfaceLabel: "2", clipped: true, clipReason: "semi-diameter" });
    expect(traceAt(2, 9.5).trace.status).toBe("ok");
  });

  const traceFront = (L: ReturnType<typeof buildFrontRimCutLens>, y: number) =>
    traceEngineRay(
      prepareRuntimeState(L, 0, 0),
      { origin: [0, y, -5], direction: [0, 0, 1] },
      { checkSemiDiameter: true, stopOnClip: true, stopSemiDiameter: 20 },
    );

  it("clips a front-face cut at its radius when the land clears the stop plane", () => {
    /* A 2 mm cut on the R = −20 front ends the cap at sqrt(76) mm; the stop sits 3 mm ahead of the vertex. */
    const L = buildFrontRimCutLens(2, 3);
    expect(traceFront(L, 8.5).status).toBe("ok");
    const cut = traceFront(L, 10);
    expect(cut.status).toBe("clipped");
    expect(cut.hits[1]).toMatchObject({ surfaceLabel: "1", clipped: true, clipReason: "semi-diameter" });
  });

  it("clips a ray past the cut radius on the land when the land sits on the stop plane", () => {
    /* The cap beyond the cut radius lies behind the stop hit, so the trace steps back to the face and clips there. */
    const L = buildFrontRimCutLens(2, 2);
    expect(traceFront(L, 8.5).status).toBe("ok");
    const past = traceFront(L, 10);
    expect(past.status).toBe("clipped");
    expect(past.hits[1]).toMatchObject({ surfaceLabel: "1", clipped: true, clipReason: "semi-diameter" });
  });

  it("clips an aspheric cut where the aspheric cap reaches the land", () => {
    /* A4 flattens the cap, so it reaches the 2 mm land further out than the base sphere's sqrt(76) mm. */
    const L = buildFrontRimCutLens(2, 3, 2e-5);
    const surface = prepareRuntimeState(L, 0, 0).surfaces[1];
    const radius = surface.rimCut!.radius;
    expect(Math.abs(surface.profile.sag(radius))).toBeCloseTo(2, 9);
    expect(radius).toBeGreaterThan(Math.sqrt(76) + 0.1);
    expect(traceFront(L, radius - 0.2).status).toBe("ok");
    expect(traceFront(L, radius + 0.2).status).toBe("clipped");
  });

  it("limits the field at the cut radius, as a semi-diameter there would", () => {
    /* A 0.5 mm cut ends the R 20 cap at sqrt(19.75) mm, inside the field-limiting rim. */
    const cut = buildRimCutLens(0.5);
    const atCutRadius = buildRimCutLens(undefined, "test-rim-cut-sd", Math.sqrt(19.75));
    expect(buildRimCutLens().halfField).toBeGreaterThan(cut.halfField + 1);
    expect(cut.halfField).toBeCloseTo(atCutRadius.halfField, 6);
    const stateField = (lens: typeof cut) => computeFieldGeometry(prepareRuntimeState(lens, 0, 0)).halfFieldDeg;
    expect(stateField(cut)).toBeCloseTo(stateField(atCutRadius), 6);
  });

  it("draws the clipped ray to the land, not the removed cap", () => {
    const { state, trace } = traceAt(2, 10.5);
    const ray = engineTraceToRuntimeRayResult(trace, [-5, 10.5], true, state.lens);
    const [z, y] = ray.ghostPts[0];
    expect(z).toBeCloseTo(state.z[2] + 2, 9);
    expect(trace.hits[2].point[2]).toBeGreaterThan(z);
    expect(y).toBeGreaterThan(Math.sqrt(76));
  });
});
