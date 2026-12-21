import { constructionFixtureData } from "./constructionFixtures.js";
import { CATALOG_CONSTRUCTION_FIXTURES } from "./constructionFixtures.js";
import { stateWithZ } from "../../../src/optics/state/preparedGeometry.js";
import { createAnalysisRequest } from "../../../src/optics/analysis/request.js";
import { analysisRequestAt } from "./testLensFixtures.js";
import { analysisRequestForLens } from "./testLensFixtures.js";
import { describe, expect, it } from "vitest";
import { computeBestFocusZ } from "../../../src/optics/analysis/aberration/bestFocus.js";
import { computeSAProfile, computeSphericalAberration } from "../../../src/optics/analysis/aberration/spherical.js";
import { buildFixtureLens as buildLens } from "./constructionFixtures.js";
import { computeElementShapes } from "../../../src/optics/diagram/runtimeDiagramAdapter.js";
import { foldedHitOrderLabelsForDisplay } from "../../../src/optics/diagram/foldedPathDisplay.js";
import {
  traceFixtureSlope,
  traceFixtureVector,
  traceFixtureToStop,
  type GeometryFixture,
} from "./traceGeometryFixtures.js";
import type { Ray3 as VectorRayInput } from "../../../src/optics/types.js";
import { computeGroupMovementProfile } from "../../../src/optics/analysis/summary/groupMovement.js";
import { computeLongitudinalChromaticFocus } from "../../../src/optics/analysis/chromatic/analysis.js";
import { computeBothPupilAberrationProfiles } from "../../../src/optics/analysis/pupils/pupilAberration.js";
import { solveAnnularReferenceRays, traceAnnularReferenceRays } from "../../../src/optics/field/annularReference.js";
import { annularReferenceImageHeight } from "../../../src/optics/field/imageHeight.js";
import {
  computeAnalysisFieldGeometryAtState,
  computeFieldGeometryAtState,
  conjugateKForRuntimeLens as conjugateK,
  entrancePupilAtState,
  solveChiefRayForRuntimeLens as solveChiefRay,
} from "../../../src/optics/state/fieldAdapters.js";
import { doLayoutForRuntimeLens as doLayout } from "../../../src/optics/state/runtimeAdapters.js";
import { annularStopZone, stopInnerBlockedSemiDiameter } from "../../../src/optics/trace/stopObstruction.js";
import { SVG_PATH_SUBDIVISIONS } from "../../../src/optics/diagram/surfaceOutline.js";
import { traceChiefRelativeSkewRay } from "../../../src/optics/trace/chiefRelative.js";
import { traceSkewRay, traceRay, traceRayChromatic } from "../../../src/optics/trace/rayAdapters.js";
import { obstructionAwareRayFractionsForDensity } from "../../../src/optics/trace/raySampling.js";
import { prepareRuntimeState } from "../../../src/optics/state/runtimeAdapters.js";
import { traceToStopViaGeneralized } from "../../../src/optics/trace/stopTrace.js";
import { traceEngineRay } from "../../../src/optics/trace/rayAdapters.js";
import validateLensData from "../../../src/optics/prescription/validate/index.js";
import { resolveImageFormatMetadata } from "../../../src/utils/catalog/lensTaxonomy.js";
import type { LensData, RuntimeLens } from "../../../src/types/optics.js";
import { buildFacingFlatMirrorsLens, buildFoldedTirLens } from "./testLensFixtures.js";

const mirrorData = CATALOG_CONSTRUCTION_FIXTURES["reference-spherical-primary-mirror"] as LensData;
const annularData = CATALOG_CONSTRUCTION_FIXTURES["reference-annular-obscured-mirror"] as LensData;
const manginData = CATALOG_CONSTRUCTION_FIXTURES["reference-mangin-second-surface-mirror"] as LensData;
const newtonianData = CATALOG_CONSTRUCTION_FIXTURES["reference-newtonian-side-focus"] as LensData;
const cassegrainData = CATALOG_CONSTRUCTION_FIXTURES["reference-cassegrain-back-focus"] as LensData;
const maksutovData = CATALOG_CONSTRUCTION_FIXTURES["reference-maksutov-cassegrain-meniscus"] as LensData;
const gregorianData = CATALOG_CONSTRUCTION_FIXTURES["reference-gregorian-secondary"] as LensData;
const ringBlockerData = CATALOG_CONSTRUCTION_FIXTURES["reference-annular-ring-blocker"] as LensData;
const nikonReflex500NewData = CATALOG_CONSTRUCTION_FIXTURES["nikon-reflex-nikkor-500mm-f8-new"] as LensData;
const nikonReflex1000Data = CATALOG_CONSTRUCTION_FIXTURES["nikon-reflex-nikkor-1000mm-f11"] as LensData;
const nikonReflexC500Data = CATALOG_CONSTRUCTION_FIXTURES["nikon-reflex-nikkor-c-500mm-f8"] as LensData;
const planarData = CATALOG_CONSTRUCTION_FIXTURES["zeiss-planar-t-50f14"] as LensData;

function reflectYz(incidentY: number, incidentZ: number, normalY: number, normalZ: number): [number, number] {
  const dot = incidentY * normalY + incidentZ * normalZ;
  const y = incidentY - 2 * dot * normalY;
  const z = incidentZ - 2 * dot * normalZ;
  const inv = 1 / Math.hypot(y, z);
  return [y * inv, z * inv];
}

function pathCoords(pathD: string): [number, number][] {
  return [...pathD.matchAll(/[ML]([\d.e+-]+),([\d.e+-]+)/g)].map((match) => [Number(match[1]), Number(match[2])]);
}

function imagePlaneCoordinateFromTrace(result: { pts: number[][] }, L: RuntimeLens): number {
  const point = result.pts[result.pts.length - 1]!;
  const tangentZ = -L.imagePlane.normal.y;
  const tangentY = L.imagePlane.normal.z;
  return (point[0] - L.imagePlane.z) * tangentZ + (point[1] - L.imagePlane.y) * tangentY;
}

function singleSurfaceBackHitMirror(
  interaction: GeometryFixture["S"][number]["interaction"],
  surface?: Partial<GeometryFixture["S"][number]>,
): GeometryFixture {
  return {
    S: [
      {
        elemId: 0,
        label: "M1",
        R: 1e15,
        d: 0,
        nd: 1,
        sd: 10,
        ...surface,
        interaction,
      },
    ],
    asphByIdx: {},
    opticalPath: { mode: "sequential", surfaceOrder: [0], surfaceLabels: ["M1"], maxInteractions: 3 },
    imagePlane: { z: -10, y: 0, normal: { z: 1, y: 0 }, label: "IMG" },
    isFoldedOptics: true,
  };
}

function traceBackSideMirror(lens: GeometryFixture, y: number) {
  return traceFixtureVector(
    lens,
    { origin: [0, y, 10], direction: [0, 0, -1] },
    { zPos: [0], launchBoundT: 25, stopOnClip: true },
  );
}

/** Trace a folded ray through the prepared production stack. */
function traceFolded(L: RuntimeLens, ray: VectorRayInput, launchBoundT?: number) {
  return traceEngineRay(prepareRuntimeState(L, 0, 0), ray, {
    checkSemiDiameter: true,
    stopOnClip: true,
    launchBoundT,
  });
}

describe("mirror optics support", () => {
  it("validates mirror-specific surface and optical path fields", () => {
    expect(validateLensData(mirrorData)).toEqual([]);

    const badInner = validateLensData({
      ...mirrorData,
      surfaces: mirrorData.surfaces.map((surface) =>
        surface.label === "M1" ? { ...surface, innerSd: surface.sd } : surface,
      ),
    });
    expect(badInner.some((error) => error.includes("innerSd"))).toBe(true);

    const badPath = validateLensData({
      ...mirrorData,
      opticalPath: { ...mirrorData.opticalPath, surfaceOrder: ["MISSING"] },
    });
    expect(badPath.some((error) => error.includes("opticalPath.surfaceOrder"))).toBe(true);

    const badBackingNormal = validateLensData({
      ...newtonianData,
      surfaces: newtonianData.surfaces.map((surface) =>
        surface.label === "SECB" ? { ...surface, interaction: { type: "refract" } } : surface,
      ),
    });
    expect(badBackingNormal.some((error) => error.includes("tilted mirror backing plane"))).toBe(true);

    const badMaxInteractions = validateLensData({
      ...mirrorData,
      opticalPath: { ...mirrorData.opticalPath, maxInteractions: 2 },
    });
    expect(badMaxInteractions.some((error) => error.includes("opticalPath.maxInteractions"))).toBe(true);

    const badInnerPair = validateLensData({
      ...annularData,
      surfaces: annularData.surfaces.map((surface) =>
        surface.label === "M1B" ? { ...surface, innerSd: undefined } : surface,
      ),
    });
    expect(badInnerPair.some((error) => error.includes("matching innerSd"))).toBe(true);

    const unreachableImagePlane = validateLensData({
      ...mirrorData,
      opticalPath: { ...mirrorData.opticalPath, imagePlane: { z: 500, label: "IMG" } },
    });
    expect(unreachableImagePlane.some((error) => error.includes("imagePlane"))).toBe(true);
  });

  it("builds the hidden spherical mirror fixture as folded optics", () => {
    const L = buildLens(mirrorData);

    expect(L.isFoldedOptics).toBe(true);
    expect(L.imagePlane.z).toBe(0);
    expect(L.imagePlane.normal).toEqual({ z: 1, y: 0 });
    expect(L.opticalPath.surfaceLabels).toEqual(["STO", "M1"]);
    expect(L.opticalPath.surfaceOrder).toEqual([0, 1]);
    expect(L.FOPEN).toBeCloseTo(4, 10);
  });

  it("reflects a first-surface mirror ray according to the local surface normal", () => {
    const L = buildLens(mirrorData);
    const layout = doLayout(0, 0, L);
    const result = traceFixtureSlope(L, { y0: 5, uy0: 0 }, { zPos: layout.z, leadDistance: 0 });
    const mirrorHit = result.hits.find((hit) => hit.surfaceIndex === L.labelIdx.M1);

    expect(mirrorHit).toBeDefined();
    expect(result.reachedImagePlane).toBe(true);
    expect(result.failureReason).toBeNull();

    const [expectedY, expectedZ] = reflectYz(0, 1, mirrorHit!.normal[1], mirrorHit!.normal[2]);
    expect(result.terminalDirection[1]).toBeCloseTo(expectedY, 10);
    expect(result.terminalDirection[2]).toBeCloseTo(expectedZ, 10);
  });

  it("blocks inactive-side hits on reflective surfaces by default", () => {
    const lens = singleSurfaceBackHitMirror({
      type: "reflect",
      incidentSide: "front",
      mirrorKind: "first-surface",
    });
    const result = traceBackSideMirror(lens, 5);

    expect(result.status !== "ok").toBe(true);
    expect(result.reachedImagePlane).toBe(false);
    expect(result.hits).toHaveLength(1);
    expect(result.hits[0]!.clipReason).toBe("inactive-side-block");
    expect(result.diagnostics.clipEvents).toContainEqual({
      surfaceIdx: 0,
      surfaceLabel: "M1",
      reason: "inactive-side-block",
      failureReason: null,
    });
  });

  it("blocks inactive annular mirror rings while passing central holes", () => {
    const lens = singleSurfaceBackHitMirror(
      {
        type: "reflect",
        incidentSide: "front",
        mirrorKind: "first-surface",
      },
      { innerSd: 3 },
    );
    const central = traceBackSideMirror(lens, 2);
    const ring = traceBackSideMirror(lens, 5);

    expect(central.status).toBe("ok");
    expect(central.reachedImagePlane).toBe(true);
    expect(ring.status !== "ok").toBe(true);
    expect(ring.hits[0]!.clipReason).toBe("inactive-side-block");
  });

  it("traces finite visible rays to the explicit front image plane", () => {
    const L = buildLens(mirrorData);
    const layout = doLayout(0, 0, L);
    const result = traceRay(1, 0, layout.z, 0, 0, L.stopPhysSD, true, L);
    const lastPoint = result.pts[result.pts.length - 1];

    expect(layout.imgZ).toBe(0);
    expect(result.reachedImagePlane).toBe(true);
    expect(result.clipped).toBe(false);
    expect(result.y).toBeCloseTo(0, 2);
    expect(lastPoint[0]).toBeCloseTo(L.imagePlane.z, 10);
    expect(lastPoint[1]).toBeCloseTo(result.y, 10);
  });

  it("anchors the spherical primary fixture to the closed-form R/2 focal plane", () => {
    const L = buildLens(mirrorData);
    const layout = doLayout(0, 0, L);
    const mirror = L.S[L.labelIdx.M1];
    const expectedFocusZ = layout.z[L.labelIdx.M1] + mirror.R / 2;

    expect(L.imagePlane.z).toBeCloseTo(expectedFocusZ, 10);
  });

  it("traces off-axis spherical-mirror chief rays to the rectilinear image height", () => {
    const L = buildLens(mirrorData);
    const layout = doLayout(0, 0, L);
    const fieldDeg = 2;
    const expected = L.EFL * Math.tan((fieldDeg * Math.PI) / 180);

    const positiveSolve = solveChiefRay(fieldDeg, 0, 0, L);
    const negativeSolve = solveChiefRay(-fieldDeg, 0, 0, L);
    const positive = traceRay(positiveSolve.yLaunch, positiveSolve.uField, layout.z, 0, 0, L.stopPhysSD, true, L);
    const negative = traceRay(negativeSolve.yLaunch, negativeSolve.uField, layout.z, 0, 0, L.stopPhysSD, true, L);
    const positiveHeight = imagePlaneCoordinateFromTrace(positive, L);
    const negativeHeight = imagePlaneCoordinateFromTrace(negative, L);

    expect(positiveSolve.status).toBe("converged");
    expect(positive.reachedImagePlane).toBe(true);
    expect(negative.reachedImagePlane).toBe(true);
    expect(positive.clipped).toBe(false);
    expect(negative.clipped).toBe(false);
    expect(Math.abs(positiveHeight)).toBeCloseTo(expected, 2);
    expect(positiveHeight).toBeCloseTo(-negativeHeight, 8);
  });

  it("lands chief rays on the focal sphere of a mirror concentric with its stop", () => {
    /* With the stop at the centre of curvature every chief meets the mirror at normal incidence and returns through
     * the centre, so it lands on the sphere of radius f about it, at height f·sin θ. */
    const concentric = structuredClone(mirrorData);
    concentric.surfaces[0].d = 200;
    concentric.opticalPath = { ...concentric.opticalPath!, imagePlane: { z: 100, label: "IMG" } };
    concentric.imageSurface = { R: -100, sd: 10 };
    expect(validateLensData(concentric)).toEqual([]);
    const L = buildLens(concentric);
    const layout = doLayout(0, 0, L);

    for (const fieldDeg of [1, 3, -3]) {
      const solve = solveChiefRay(fieldDeg, 0, 0, L);
      const trace = traceRay(solve.yLaunch, solve.uField, layout.z, 0, 0, L.stopPhysSD, true, L);
      const [z, y] = trace.pts[trace.pts.length - 1];

      expect(trace.reachedImagePlane).toBe(true);
      expect(Math.hypot(z, y)).toBeCloseTo(100, 6);
      expect(Math.abs(y)).toBeCloseTo(100 * Math.sin((Math.abs(fieldDeg) * Math.PI) / 180), 4);
    }
  });

  it("clips central rays on an obstruction while sampling the usable annular pupil", () => {
    const L = buildLens(annularData);
    const layout = doLayout(0, 0, L);
    const central = traceFixtureSlope(L, { y0: 0, uy0: 0 }, { zPos: layout.z, leadDistance: 0 });
    const obstructionHit = central.hits.find((hit) => hit.surfaceIndex === L.labelIdx.OBS);

    expect(validateLensData(annularData)).toEqual([]);
    expect(obstructionHit).toBeDefined();
    expect(obstructionHit!.clipped).toBe(true);
    expect(central.status !== "ok").toBe(true);

    const samples = obstructionAwareRayFractionsForDensity(L, L.rayFractions, "normal", L.EP.epSD);
    const blockedFraction = L.S[L.labelIdx.OBS].sd / L.EP.epSD;
    expect(samples.length).toBeGreaterThan(0);
    expect(samples.every((fraction) => Math.abs(fraction) >= blockedFraction - 1e-9)).toBe(true);
  });

  it("resolves central stop blockers from folded obstruction geometry", () => {
    const annular = buildLens(annularData);
    const nikon = buildLens(nikonReflex500NewData);
    const ringBlocker = buildLens(ringBlockerData);

    expect(stopInnerBlockedSemiDiameter(annular)).toBeCloseTo(6, 12);
    expect(stopInnerBlockedSemiDiameter(nikon)).toBeCloseTo(20.35, 12);
    expect(stopInnerBlockedSemiDiameter(ringBlocker)).toBe(0);
  });

  it("prefers an explicitly authored stop inner semi-diameter", () => {
    const explicitStopData = {
      ...annularData,
      surfaces: annularData.surfaces.map((surface) => (surface.label === "STO" ? { ...surface, innerSd: 4 } : surface)),
    } satisfies LensData;
    const L = buildLens(explicitStopData);

    expect(stopInnerBlockedSemiDiameter(L)).toBe(4);
  });

  it("describes the open annulus of an obstructed stop by its area-mean radius", () => {
    const annular = buildLens(annularData);
    const zone = annularStopZone(annular, annular.stopPhysSD)!;

    expect(zone.blockedSemiDiameterMm).toBe(6);
    expect(zone.stopSemiDiameterMm).toBe(30);
    expect(zone.referenceHeightMm).toBeCloseTo(((2 / 3) * (30 ** 3 - 6 ** 3)) / (30 ** 2 - 6 ** 2), 12);
    // A stop closed down to the blocked centre has no open zone left.
    expect(annularStopZone(annular, 6)).toBeNull();
    // A ring blocker leaves the centre clear, and a solid primary covers the whole stop.
    expect(annularStopZone(buildLens(ringBlockerData), 30)).toBeNull();
    expect(annularStopZone(buildLens(mirrorData), 30)).toBeNull();
    const planar = buildLens(planarData);
    expect(annularStopZone(planar, planar.stopPhysSD)).toBeNull();
  });

  it("ends an obstructed stop's field where its annulus reference rays stop reaching the image", () => {
    /* Flat stop (r 30), a central disc (r 6) 20 mm behind it and a rim mask (opaque from r 40 to r 200) 30 mm
     * further on. The ray through the stop at -rho walks outward into the rim first; the one at +rho walks inward and
     * survives until it meets the disc, at tan(theta) = (rho - 6) / 20. The stop-centre chief ray is blocked at every
     * field. */
    const flat = structuredClone(ringBlockerData);
    const [stop, ring, ringBack] = flat.surfaces;
    flat.surfaces = [
      { ...stop, d: 20 },
      { ...stop, label: "OBS", d: 30, sd: 6, interaction: { type: "block" } },
      { ...ring, sd: 200, innerSd: 40 },
      { ...ringBack, sd: 200, innerSd: 40, d: 69.5 },
    ];
    delete flat.projection;
    expect(validateLensData(flat)).toEqual([]);
    const L = buildLens(flat);
    const rho = annularStopZone(L, L.stopPhysSD)!.referenceHeightMm;

    expect(computeFieldGeometryAtState(0, 0, L).halfFieldDeg).toBeCloseTo(
      (Math.atan((rho - 6) / 20) * 180) / Math.PI,
      4,
    );
  });

  it("does not count a ray through the primary's perforation as reaching the image", () => {
    /* Past tan(theta) = (rho - 8) / 100 the +rho ray falls into the primary's hole and lands on the image plane
     * without meeting a mirror; the -rho ray has already left the primary's rim. */
    const cassegrain = structuredClone(cassegrainData);
    delete cassegrain.projection;
    const L = buildLens(cassegrain);
    const rho = annularStopZone(L, L.stopPhysSD)!.referenceHeightMm;
    const halfFieldDeg = computeFieldGeometryAtState(0, 0, L).halfFieldDeg;

    expect(halfFieldDeg).toBeGreaterThan(0.5);
    expect(halfFieldDeg).toBeLessThan((Math.atan((rho - 8) / 100) * 180) / Math.PI);
  });

  it("keeps a field on the Nikon 1000mm, whose stop-centre chief ray is blocked", () => {
    // Without the declared field the limit has to come from the annulus search.
    const L = buildLens({ ...nikonReflex1000Data, projection: undefined });
    const halfFieldDeg = computeFieldGeometryAtState(0, 0, L).halfFieldDeg;

    // The patent plots its aberrations to 1.23 degrees, so the traced field must reach at least that far.
    expect(halfFieldDeg).toBeGreaterThan(1.23);
    expect(halfFieldDeg).toBeLessThan(L.halfField);
    expect(computeFieldGeometryAtState(0, 0, buildLens(nikonReflex1000Data)).halfFieldDeg).toBe(1.23);
  });

  describe("annular reference rays", () => {
    /** A spherical mirror (R -200) with its stop at the centre of curvature and a disc blocking the stop's centre. */
    function obstructedConcentricMirror(): RuntimeLens {
      const data = structuredClone(mirrorData);
      const [stop, ...mirror] = data.surfaces;
      data.surfaces = [
        { ...stop, d: 1 },
        { ...stop, label: "OBS", d: 199, sd: 6, interaction: { type: "block" } },
        ...mirror,
      ];
      data.opticalPath = {
        ...data.opticalPath!,
        surfaceOrder: ["STO", "OBS", "M1"],
        imagePlane: { z: 100, label: "IMG" },
        maxInteractions: 4,
      };
      delete data.projection;
      expect(validateLensData(data)).toEqual([]);
      return buildLens(data);
    }

    /** Independent meridional trace: stop height and slope to the sphere about the origin, then to the plane z. */
    function mirrorLandingHeight(stopHeight: number, slope: number, radius: number, planeZ: number): number {
      const norm = Math.hypot(slope, 1);
      const [dy, dz] = [slope / norm, 1 / norm];
      const along = stopHeight * dy;
      const t = -along + Math.sqrt(along ** 2 - (stopHeight ** 2 - radius ** 2));
      const [hitY, hitZ] = [stopHeight + t * dy, t * dz];
      const [outY, outZ] = reflectYz(dy, dz, hitY / radius, hitZ / radius);
      return hitY + ((planeZ - hitZ) / outZ) * outY;
    }

    it("solves both rays through the annulus and lands them where a closed-form mirror trace does", () => {
      const L = obstructedConcentricMirror();
      const state = prepareRuntimeState(L, 0, 0);
      const rho = annularStopZone(L, L.stopPhysSD)!.referenceHeightMm;

      for (const fieldDeg of [0, 0.3, -0.3]) {
        const [upper, lower] = traceAnnularReferenceRays(state, { fieldAngleDeg: fieldDeg })!;
        for (const { ray, trace } of [upper, lower]) {
          expect(ray.status).toBe("converged");
          // The stop is the first surface, so the launch height is the stop height.
          expect(ray.yLaunch).toBeCloseTo(ray.side * rho, 7);
          expect(trace!.terminalPoint[1]).toBeCloseTo(mirrorLandingHeight(ray.side * rho, ray.uField, 200, 100), 6);
        }
        const height = annularReferenceImageHeight(state, { fieldAngleDeg: fieldDeg })!;
        expect(height.partial).toBe(false);
        expect(height.heightMm).toBeCloseTo((upper.trace!.terminalPoint[1] + lower.trace!.terminalPoint[1]) / 2, 12);
      }

      // The pair is symmetric about the blocked chief ray: mirroring the field swaps and mirrors the two rays.
      const positive = traceAnnularReferenceRays(state, { fieldAngleDeg: 0.3 })!;
      const negative = traceAnnularReferenceRays(state, { fieldAngleDeg: -0.3 })!;
      expect(positive[0].trace!.terminalPoint[1]).toBeCloseTo(-negative[1].trace!.terminalPoint[1], 9);
      expect(annularReferenceImageHeight(state, { fieldAngleDeg: 0 })!.heightMm).toBeCloseTo(0, 9);
    });

    it("places a concentric mirror's exit pupil at its stop although the chief ray is blocked", () => {
      const L = obstructedConcentricMirror();
      const profiles = computeBothPupilAberrationProfiles(
        analysisRequestAt(L, {
          focusT: 0,
          zoomT: 0,
          fieldGeometry: { ...computeFieldGeometryAtState(0, 0, L), halfFieldDeg: 2 },
          sampling: { pupilAberrationSampleCount: 5 },
        }),
      );

      /* Every chief ray returns through the centre of curvature, where the stop sits 100 mm in front of the image
       * plane, and each reference pair is symmetric about it: the pupil has no aberration at any field. */
      expect(profiles.xp.paraxialXpZRelLastSurf).toBeCloseTo(-100, 6);
      expect(profiles.maxAbsXpShiftMm).toBeLessThan(1e-6);
      expect(profiles.xp.samples.at(-1)!.xpZRelLastSurf).toBeCloseTo(-100, 6);
    });

    it("solves the launch through a stop that sits behind refracting surfaces", () => {
      const data = structuredClone(planarData);
      const stopSurface = data.surfaces.find((surface) => surface.label === "STO")!;
      stopSurface.innerSd = 0.3 * stopSurface.sd;
      const L = buildLens(data);
      const state = prepareRuntimeState(L, 0, 0);
      const zone = annularStopZone(L, L.stopPhysSD)!;
      const solve = solveAnnularReferenceRays(state, { fieldAngleDeg: 10 })!;

      expect(L.stopIdx).toBeGreaterThan(0);
      for (const ray of [solve.upper, solve.lower]) {
        const norm = Math.hypot(ray.uField, 1);
        const stop = traceEngineRay(
          state,
          { origin: [0, ray.yLaunch - 50 * ray.uField, state.z[0] - 50], direction: [0, ray.uField / norm, 1 / norm] },
          { stopAt: L.stopIdx },
        );
        expect(ray.status).toBe("converged");
        expect(stop.failureReason).toBeNull();
        expect(stop.y).toBeCloseTo(ray.side * zone.referenceHeightMm, 6);
      }
    });

    it("has no reference rays where the stop's centre is clear", () => {
      for (const data of [planarData, mirrorData, ringBlockerData]) {
        const L = buildLens(data);
        expect(solveAnnularReferenceRays(prepareRuntimeState(L, 0, 0), { fieldAngleDeg: 1 })).toBeNull();
      }
    });

    it("ends the Nikon 1000mm analysis field on the format corner", () => {
      const L = buildLens(nikonReflex1000Data);
      const halfFieldDeg = computeAnalysisFieldGeometryAtState(0, 0, L).halfFieldDeg;
      const corner = annularReferenceImageHeight(prepareRuntimeState(L, 0, 0), { fieldAngleDeg: halfFieldDeg })!;

      // The patent plots its aberrations to a 1.23 degree half-field.
      expect(halfFieldDeg).toBeGreaterThan(1.15);
      expect(halfFieldDeg).toBeLessThan(1.3);
      expect(corner.partial).toBe(false);
      expect(Math.abs(corner.heightMm)).toBeCloseTo(resolveImageFormatMetadata("135-full-frame").diagonalMm / 2, 3);
    });
  });

  it("renders annular mirror elements with an even-odd aperture hole", () => {
    const L = buildLens(annularData);
    const layout = doLayout(0, 0, L);
    const shapes = computeElementShapes(
      L,
      layout.z,
      (z) => z,
      (y) => y,
    );
    const mirrorShape = shapes.find((shape) => shape.eid === 1);

    expect(mirrorShape).toBeDefined();
    expect(mirrorShape!.fillRule).toBe("evenodd");
    expect((mirrorShape!.d.match(/M/g) ?? []).length).toBeGreaterThan(1);
  });

  it("supports the Nikon 500mm New rear corrector nested inside the annular primary opening", () => {
    const L = buildLens(nikonReflex500NewData);
    const layout = doLayout(0, 0, L);
    const samples = obstructionAwareRayFractionsForDensity(L, L.rayFractions, "normal", L.EP.epSD);
    const sample = samples.find((fraction) => fraction > 0) ?? samples[0] ?? 0;
    const result = traceRay(sample * L.EP.epSD, 0, layout.z, 0, 0, L.stopPhysSD, true, L);

    expect(L.isFoldedOptics).toBe(true);
    expect(result.clipped).toBe(false);
    expect(result.reachedImagePlane).toBe(true);
    expect(result.diagnostics?.hitSurfaceLabels).toContain("4");
    expect(result.diagnostics?.hitSurfaceLabels).toContain("14");
    expect(result.diagnostics?.finalMedium).toBeCloseTo(1, 12);
  });

  it("moves the Nikon 500mm New L1/M2 focus unit toward the object at close focus", () => {
    const L = buildLens(nikonReflex500NewData);
    const profile = computeGroupMovementProfile(analysisRequestForLens(L, 1, 0), "focus");
    const shiftByGroup = new Map(profile.series.map((series) => [series.group.label, series.currentPoint.shiftMm]));

    // L1 and M2 travel together toward the object; L2 and the primary stay put.
    expect(shiftByGroup.get("L1")).toBeLessThan(0);
    expect(shiftByGroup.get("M2")).toBeCloseTo(shiftByGroup.get("L1")!, 10);
    expect(shiftByGroup.get("L2")).toBeCloseTo(0, 10);
    expect(shiftByGroup.get("M1")).toBeCloseTo(0, 10);
  });

  it("tracks close-focus rays through the Nikon 500mm New annular pupil", () => {
    const L = buildLens(nikonReflex500NewData);
    const layout = doLayout(1, 0, L);
    const ep = entrancePupilAtState(L.stopPhysSD, 1, 0, L).epSD;
    const focusK = conjugateK(1, 0, L);
    const rayHeight = 0.8 * ep;
    const infinityRay = traceRay(rayHeight, 0, layout.z, 1, 0, L.stopPhysSD, true, L);
    const trackedRay = traceRay(rayHeight, rayHeight * focusK, layout.z, 1, 0, L.stopPhysSD, true, L);

    expect(focusK).toBeGreaterThan(0);
    expect(infinityRay.clipped).toBe(false);
    expect(trackedRay.clipped).toBe(false);
    expect(Math.abs(trackedRay.y)).toBeLessThan(Math.abs(infinityRay.y) * 0.1);
  });

  it("keeps folded d-line chromatic tracing aligned with monochrome tracing", () => {
    const dLineData = {
      ...nikonReflex500NewData,
      elements: nikonReflex500NewData.elements.map((element) => ({ ...element, glass: undefined })),
    } satisfies LensData;
    const L = buildLens(dLineData);
    const layout = doLayout(0, 0, L);
    const ep = entrancePupilAtState(L.stopPhysSD, 0, 0, L).epSD;
    const rayHeight = 0.75 * ep;

    const monochrome = traceRay(rayHeight, 0, layout.z, 0, 0, L.stopPhysSD, true, L);
    const green = traceRayChromatic(rayHeight, 0, layout.z, 0, 0, L.stopPhysSD, true, L, "G");

    expect(green.reachedImagePlane).toBe(true);
    expect(green.y).toBeCloseTo(monochrome.y, 12);
    expect(green.u).toBeCloseTo(monochrome.u, 12);
  });

  it("measures folded chromatic spread from the reached image plane", () => {
    const dLineData = {
      ...nikonReflex500NewData,
      elements: nikonReflex500NewData.elements.map((element) => ({ ...element, glass: undefined })),
    } satisfies LensData;
    const L = buildLens(dLineData);
    const layout = doLayout(0, 0, L);
    const ep = entrancePupilAtState(L.stopPhysSD, 0, 0, L).epSD;
    const fraction = 0.83;
    const green = traceRayChromatic(fraction * ep, 0, layout.z, 0, 0, L.stopPhysSD, true, L, "G");
    const result = computeLongitudinalChromaticFocus(
      createAnalysisRequest({
        preparedState: stateWithZ(prepareRuntimeState(L, 0, 0, 0), layout.z),
        dynamicEFL: L.EFL,
        currentEPSD: ep,
        currentPhysStopSD: L.stopPhysSD,
      }),
      {
        longitudinalFractions: [fraction],
      },
    );

    expect(result).not.toBeNull();
    expect(result!.spread.imagePlaneHeights.G).toBeCloseTo(green.y, 12);
    expect(Math.abs(result!.samples.find((sample) => sample.channel === "G")!.focusShiftMm!)).toBeLessThan(1);
  });

  it("orders the Nikon 1000mm folded path through the thick primary and the rear group in its perforation", () => {
    const L = buildLens(nikonReflex1000Data);
    const layout = doLayout(0, 0, L);
    const indexByLabel = new Map(L.S.map((surface, index) => [surface.label, index]));
    const z = (label: string) => layout.z[indexByLabel.get(label)!]!;
    const samples = obstructionAwareRayFractionsForDensity(L, L.rayFractions, "normal", L.EP.epSD);
    const sample = samples.find((fraction) => fraction > 0) ?? samples[0] ?? 0;
    const result = traceRay(sample * L.EP.epSD, 0, layout.z, 0, 0, L.stopPhysSD, true, L);
    const hitLabels = result.diagnostics?.hitSurfaceLabels ?? [];

    expect(z("M1R")).toBeGreaterThan(z("M1F"));
    expect(z("L2F")).toBeGreaterThan(z("M1F"));
    expect(z("L2F")).toBeLessThan(z("M1R"));
    expect(hitLabels.indexOf("M1R")).toBeGreaterThan(hitLabels.indexOf("M1F"));
    expect(hitLabels.indexOf("L2F")).toBeGreaterThan(hitLabels.indexOf("M2F"));
    expect(result.clipped).toBe(false);
    expect(result.reachedImagePlane).toBe(true);
  });

  it("keeps the Nikon Reflex-Nikkor C 500mm L3 inside the primary clear center", () => {
    const L = buildLens(nikonReflexC500Data);
    const layout = doLayout(0, 0, L);
    const indexByLabel = new Map(L.S.map((surface, index) => [surface.label, index]));
    const z = (label: string) => layout.z[indexByLabel.get(label)!]!;
    const shapes = computeElementShapes(
      L,
      layout.z,
      (zValue) => zValue,
      (yValue) => yValue,
    );
    const l3Shape = shapes.find((shape) => shape.eid === 4);
    const primaryShape = shapes.find((shape) => shape.eid === 5);
    const l4Shape = shapes.find((shape) => shape.eid === 6);
    const samples = obstructionAwareRayFractionsForDensity(L, L.rayFractions, "normal", L.EP.epSD);
    const sample = samples.find((fraction) => fraction > 0) ?? samples[0] ?? 0;
    const result = traceRay(sample * L.EP.epSD, 0, layout.z, 0, 0, L.stopPhysSD, true, L);
    const hitLabels = result.diagnostics?.hitSurfaceLabels ?? [];

    expect(z("9")).toBeCloseTo(z("3"), 12);
    expect(z("10")).toBeCloseTo(z("4M"), 12);
    expect(z("4M") - z("3")).toBeCloseTo(z("10") - z("9"), 12);
    const clearCenter = L.S[indexByLabel.get("3")!].innerSd!;
    expect(Math.max(...pathCoords(l3Shape!.d).map(([, y]) => Math.abs(y)))).toBeLessThanOrEqual(clearCenter + 1e-9);
    expect(Math.max(...pathCoords(l4Shape!.d).map(([, y]) => Math.abs(y)))).toBeLessThanOrEqual(clearCenter + 1e-9);
    expect(primaryShape?.fillRule).toBe("evenodd");
    expect(hitLabels.slice(-4)).toEqual(["7", "8", "9", "10"]);
    expect(result.clipped).toBe(false);
    expect(result.reachedImagePlane).toBe(true);
  });

  it("exits an annular Mangin zone into air when a clear central plug is listed just before it", () => {
    /* A zoned blank lists the clear central plug (PF) at the annulus' station, immediately before the annular front
     * surface. A reverse crossing of that surface must enter the air in front of the annulus, not the plug glass
     * that precedes it in array order, so annular rays trace exactly as through the plain Mangin fixture. */
    const [STO, MG1, MG2] = manginData.surfaces;
    const zoned = buildLens({
      ...manginData,
      key: "reference-zoned-mangin-plug",
      elements: [
        { ...manginData.elements[0], fromSurface: "MG1", toSurface: "MG2" },
        {
          ...manginData.elements[0],
          id: 2,
          name: "PL",
          label: "Clear central plug",
          fromSurface: "PF",
          toSurface: "PR",
        },
      ],
      surfaces: [
        STO,
        { label: "PF", R: MG1.R, d: 0, nd: MG1.nd, elemId: 2, sd: 5 },
        { ...MG1, innerSd: 5 },
        { ...MG2, innerSd: 5 },
        { label: "PR", R: MG2.R, d: 0, nd: 1.0, elemId: 0, sd: 5 },
      ],
      groups: [{ text: "MG", fromSurface: "PF", toSurface: "PR" }],
    } satisfies LensData);
    const plain = buildLens(manginData);
    const ray: VectorRayInput = { origin: [0, 12, -10], direction: [0, 0, 1] };
    const zonedTraces = traceFolded(zoned, ray);
    const plainTraces = traceFolded(plain, ray);

    expect(validateLensData(constructionFixtureData(zoned))).toEqual([]);
    {
      const actual = zonedTraces;
      const expected = plainTraces;
      expect(actual.diagnostics.hitSurfaceLabels).toEqual(["STO", "MG1", "MG2", "MG1"]);
      expect(actual.diagnostics.finalMedium).toBe(1);
      for (const hit of actual.hits) {
        expect(Math.abs(hit.residual!)).toBeLessThanOrEqual(hit.effectiveTolerance!);
      }
      for (let axis = 0; axis < 3; axis++) {
        expect(actual.terminalDirection[axis]).toBeCloseTo(expected.terminalDirection[axis], 12);
      }
    }
  });

  it("supports second-surface mirrors that exit through a repeated front surface", () => {
    const L = buildLens(manginData);
    const layout = doLayout(0, 0, L);
    const result = traceFixtureSlope(L, { y0: 4, uy0: 0 }, { zPos: layout.z, leadDistance: 0 });
    const hitLabels = result.hits.map((hit) => L.S[hit.surfaceIndex].label);

    expect(validateLensData(manginData)).toEqual([]);
    expect(L.isFoldedOptics).toBe(true);
    expect(hitLabels).toEqual(["STO", "MG1", "MG2", "MG1"]);
    expect(result.reachedImagePlane).toBe(true);
    expect(result.failureReason).toBeNull();
    expect(result.status).toBe("ok");
    expect(result.finalMedium).toBeCloseTo(1, 12);
    expect(result.terminalPoint[2]).toBeCloseTo(L.imagePlane.z, 10);
    expect(Number.isFinite(result.terminalPoint[1])).toBe(true);
  });

  it("automatically resolves a folded Newtonian path to a side image plane", () => {
    const L = buildLens(newtonianData);
    const layout = doLayout(0, 0, L);
    const result = traceFixtureSlope(L, { y0: 12, uy0: 0 }, { zPos: layout.z, leadDistance: 0 });
    const hitLabels = result.hits.map((hit) => L.S[hit.surfaceIndex].label);

    expect(validateLensData(newtonianData)).toEqual([]);
    expect(L.opticalPath.mode).toBe("auto");
    expect(L.opticalPath.surfaceOrder).toBeNull();
    expect(L.imagePlane.normal).toEqual({ z: 0, y: 1 });
    expect(hitLabels).toEqual(["M1", "SEC"]);
    expect(result.reachedImagePlane).toBe(true);
    expect(result.failureReason).toBeNull();
    expect(result.status).toBe("ok");
    expect(result.terminalPoint[1]).toBeCloseTo(25, 10);
    expect(Number.isFinite(result.terminalPoint[2])).toBe(true);
  });

  it("clips Newtonian off-axis chief rays that hit the blocking secondary", () => {
    const L = buildLens(newtonianData);
    const layout = doLayout(0, 0, L);
    const fieldDeg = 2;

    const positiveSolve = solveChiefRay(fieldDeg, 0, 0, L);
    const negativeSolve = solveChiefRay(-fieldDeg, 0, 0, L);
    const positive = traceRay(positiveSolve.yLaunch, positiveSolve.uField, layout.z, 0, 0, L.stopPhysSD, true, L);
    const negative = traceRay(negativeSolve.yLaunch, negativeSolve.uField, layout.z, 0, 0, L.stopPhysSD, true, L);
    const positiveCoordinate = imagePlaneCoordinateFromTrace(positive, L);
    const negativeCoordinate = imagePlaneCoordinateFromTrace(negative, L);

    expect(positiveSolve.status).toBe("converged");
    expect(positive.reachedImagePlane).toBe(true);
    expect(negative.reachedImagePlane).toBe(true);
    for (const trace of [positive, negative]) {
      expect(trace.clipped).toBe(true);
      expect(trace.diagnostics?.clipEvents).toContainEqual({
        surfaceIdx: L.labelIdx.SEC,
        surfaceLabel: "SEC",
        reason: "inactive-side-block",
        failureReason: null,
      });
    }
    expect(Number.isFinite(positiveCoordinate)).toBe(true);
    expect(Number.isFinite(negativeCoordinate)).toBe(true);
  });

  it("keeps auto folded hit order stable under small ray-height and aperture perturbations", () => {
    const cases = [
      { data: newtonianData, y0: 12, expectedHitLabels: ["M1", "SEC"] },
      { data: cassegrainData, y0: 12, expectedHitLabels: ["M1", "SEC"] },
    ] as const;

    for (const { data, y0, expectedHitLabels } of cases) {
      const L = buildLens(data);
      const layout = doLayout(0, 0, L);

      for (const yOffset of [-0.15, 0, 0.15]) {
        for (const stopScale of [0.98, 1, 1.02]) {
          const result = traceRay(y0 + yOffset, 0, layout.z, 0, 0, L.stopPhysSD * stopScale, true, L);

          expect(result.clipped, `${data.key} yOffset=${yOffset} stopScale=${stopScale}`).toBe(false);
          expect(result.reachedImagePlane, `${data.key} yOffset=${yOffset} stopScale=${stopScale}`).toBe(true);
          expect(result.diagnostics?.hitSurfaceLabels, `${data.key} yOffset=${yOffset} stopScale=${stopScale}`).toEqual(
            expectedHitLabels,
          );
        }
      }
    }
  });

  it("derives display hit-order labels for automatic folded paths", () => {
    const L = buildLens(newtonianData);
    const layout = doLayout(0, 0, L);

    expect(
      foldedHitOrderLabelsForDisplay({
        L,
        zPos: layout.z,
        focusT: 0,
        zoomT: 0,
        aberrationT: 0,
        currentPhysStopSD: L.stopPhysSD,
        currentEPSD: L.EP.epSD,
      }),
    ).toEqual(["M1", "SEC"]);
  });

  it("exposes folded-path diagnostics through the public ray trace result", () => {
    const L = buildLens(newtonianData);
    const layout = doLayout(0, 0, L);
    const result = traceRay(12, 0, layout.z, 0, 0, L.stopPhysSD, true, L);
    const diagnostics = result.diagnostics;

    expect(diagnostics).toBeDefined();
    expect(diagnostics!.expectedPathMode).toBe("auto");
    expect(diagnostics!.hitSurfaceLabels).toEqual(["M1", "SEC"]);
    expect(diagnostics!.reachedImagePlane).toBe(true);
    expect(diagnostics!.finalMedium).toBeCloseTo(1, 12);
    expect(diagnostics!.terminationReason).toBe("image-plane");
    expect(diagnostics!.autoSteps.some((step) => step.skippedCandidates.length > 0)).toBe(true);
    expect(
      diagnostics!.autoSteps
        .flatMap((step) => step.skippedCandidates)
        .some((skip) => skip.reason === "passive-same-index"),
    ).toBe(true);
  });

  it("renders the Newtonian secondary as a tilted fold mirror", () => {
    const L = buildLens(newtonianData);
    const layout = doLayout(0, 0, L);
    const shapes = computeElementShapes(
      L,
      layout.z,
      (z) => z,
      (y) => y,
    );
    const secondaryShape = shapes.find((shape) => shape.eid === 2);
    const coords = pathCoords(secondaryShape?.d ?? "");
    const frontTop = coords[0];
    const frontBottom = coords[SVG_PATH_SUBDIVISIONS];

    expect(secondaryShape).toBeDefined();
    expect(frontTop[1]).toBeCloseTo(-10, 10);
    expect(frontTop[0]).toBeCloseTo(layout.z[L.labelIdx.SEC] + 10, 10);
    expect(frontBottom[1]).toBeCloseTo(10, 10);
    expect(frontBottom[0]).toBeCloseTo(layout.z[L.labelIdx.SEC] - 10, 10);
  });

  it("supports a Cassegrain-style obstruction and back-focus image plane fixture", () => {
    const L = buildLens(cassegrainData);
    const layout = doLayout(0, 0, L);
    const central = traceFixtureSlope(L, { y0: 0, uy0: 0 }, { zPos: layout.z, leadDistance: 0 });
    const marginal = traceFixtureSlope(L, { y0: 12, uy0: 0 }, { zPos: layout.z, leadDistance: 0 });
    const offAxisStop = traceFixtureToStop(L, { y0: 0, uy0: -Math.tan((2 * Math.PI) / 180) }, L.stopIdx, {
      zPos: layout.z,
      leadDistance: 0,
    });
    const centralSecondary = central.hits.find((hit) => hit.surfaceIndex === L.labelIdx.SEC);
    const marginalHitLabels = marginal.hits.map((hit) => L.S[hit.surfaceIndex].label);
    const samples = obstructionAwareRayFractionsForDensity(L, L.rayFractions, "normal", L.EP.epSD);
    const blockedFraction = L.S[L.labelIdx.SEC].sd / L.EP.epSD;

    expect(validateLensData(cassegrainData)).toEqual([]);
    expect(centralSecondary?.clipped).toBe(true);
    expect(central.status !== "ok").toBe(true);
    expect(marginalHitLabels).toEqual(["M1", "SEC"]);
    expect(marginal.reachedImagePlane).toBe(true);
    expect(marginal.status).toBe("ok");
    expect(marginal.terminalPoint[2]).toBeCloseTo(L.imagePlane.z, 10);
    expect(offAxisStop.found).toBe(true);
    expect(offAxisStop.hitIndex).toBe(-1);
    expect(offAxisStop.y).toBeCloseTo(0, 12);
    expect(samples.every((fraction) => Math.abs(fraction) >= blockedFraction - 1e-9)).toBe(true);
  });

  it("records inactive-side blocking as a folded-path clip reason", () => {
    const L = buildLens(cassegrainData);
    const layout = doLayout(0, 0, L);
    const result = traceRay(0, 0, layout.z, 0, 0, L.stopPhysSD, true, L);

    expect(result.clipped).toBe(true);
    expect(result.diagnostics?.clipEvents).toContainEqual({
      surfaceIdx: L.labelIdx.SEC,
      surfaceLabel: "SEC",
      reason: "inactive-side-block",
      failureReason: null,
    });
  });

  it("detects repeated auto-path states before maxInteractions is exhausted", () => {
    /* An axial ray between facing flat mirrors revisits the same surface state every round trip. Auto mode must stop
     * on the repeated state rather than spin to the cap (or hang), with complete diagnostics. */
    const L = buildFacingFlatMirrorsLens();
    const engine = traceFolded(L, { origin: [0, 0, 10], direction: [0, 0, 1] }, 50);

    expect(validateLensData(constructionFixtureData(L))).toEqual([]);
    expect(engine.status).toBe("failed");
    expect(engine.failureReason).toBe("loopDetected");
    expect(engine.diagnostics.terminationReason).toBe("loop-detected");
    expect(engine.diagnostics.loopDetected).toBe(true);
    expect(engine.diagnostics.hitSurfaceLabels).toEqual(["MB", "MA", "MB"]);
    expect(engine.diagnostics.hitSurfaceLabels.length).toBeLessThan(L.opticalPath.maxInteractions);
  });

  it("stops a non-repeating auto-path ray at maxInteractions", () => {
    /* A slightly tilted ray walks along the facing mirrors, so no surface state repeats and loop detection cannot
     * fire; the maxInteractions cap is the only terminator and must be reported in diagnostics. */
    const L = buildFacingFlatMirrorsLens();
    const slope = 0.01;
    const norm = Math.hypot(slope, 1);
    const engine = traceFolded(L, { origin: [0, 0, 10], direction: [0, slope / norm, 1 / norm] }, 50);

    expect(engine.status).toBe("failed");
    expect(engine.failureReason).toBe("maxInteractions");
    expect(engine.diagnostics.terminationReason).toBe("max-interactions");
    expect(engine.diagnostics.loopDetected).toBe(false);
    expect(engine.diagnostics.hitSurfaceLabels).toHaveLength(L.opticalPath.maxInteractions);
  });

  it("fails folded rays past the critical angle with TIR diagnostics", () => {
    /* No catalog lens reaches the refract-or-fail branch on a folded path. A Mangin return ray steeper than the
     * critical angle must stop with a TIR clip at the exit surface; the threshold is closed-form
     * (collimated input at height y meets the flat exit at 2·asin(y/|R|)), so rays straddle it by ±3%. */
    const L = buildFoldedTirLens();
    const criticalAngle = Math.asin(1 / L.S[L.labelIdx.MG1].nd);
    const criticalHeight = Math.abs(L.S[L.labelIdx.MG2].R) * Math.sin(criticalAngle / 2);
    const launch = (y: number): VectorRayInput => ({ origin: [0, y, -10], direction: [0, 0, 1] });
    const below = traceFolded(L, launch(0.97 * criticalHeight));
    const above = traceFolded(L, launch(1.03 * criticalHeight));

    expect(validateLensData(constructionFixtureData(L))).toEqual([]);
    expect(below.reachedImagePlane).toBe(true);
    expect(below.failureReason).toBeNull();
    expect(above.status).toBe("failed");
    expect(above.reachedImagePlane).toBe(false);
    expect(above.failureReason).toBe("totalInternalReflection");
    expect(above.diagnostics.terminationReason).toBe("trace-failure");
    expect(above.diagnostics.hitSurfaceLabels).toEqual(["STO", "MG1", "MG2", "MG1"]);
    expect(above.diagnostics.clipEvents).toEqual([
      {
        surfaceIdx: L.labelIdx.MG1,
        surfaceLabel: "MG1",
        reason: "total-internal-reflection",
        failureReason: "totalInternalReflection",
      },
    ]);
  });

  it("supports a compact Maksutov-Cassegrain-style meniscus fixture", () => {
    const L = buildLens(maksutovData);
    const layout = doLayout(0, 0, L);
    const marginal = traceRay(12, 0, layout.z, 0, 0, L.stopPhysSD, true, L);

    expect(validateLensData(maksutovData)).toEqual([]);
    expect(L.isFoldedOptics).toBe(true);
    expect(marginal.diagnostics?.hitSurfaceLabels).toEqual(["MEN1", "MEN2", "M1", "SEC"]);
    expect(marginal.reachedImagePlane).toBe(true);
    expect(marginal.clipped).toBe(false);
    expect(marginal.diagnostics?.finalMedium).toBeCloseTo(1, 12);
  });

  it("continues tracing active mirrors after an explicit folded opening sequence", () => {
    const lens: GeometryFixture = {
      S: [
        { elemId: 0, label: "STO", R: 1e15, d: 100, nd: 1, sd: 30 },
        {
          elemId: 0,
          label: "M1",
          R: -200,
          d: 2,
          nd: 1,
          sd: 30,
          innerSd: 7,
          interaction: { type: "reflect", incidentSide: "front", inactiveSide: "block", mirrorKind: "first-surface" },
        },
        { elemId: 0, label: "M1B", R: 1e15, d: -127, nd: 1, sd: 30, innerSd: 7 },
        {
          elemId: 0,
          label: "SEC",
          R: 80,
          d: 1,
          nd: 1,
          sd: 12,
          interaction: { type: "reflect", incidentSide: "rear", inactiveSide: "block", mirrorKind: "first-surface" },
        },
        { elemId: 0, label: "SECB", R: 1e15, d: 159, nd: 1, sd: 12 },
      ],
      asphByIdx: {},
      opticalPath: { mode: "sequential", surfaceOrder: [1, 3], surfaceLabels: ["M1", "SEC"], maxInteractions: 6 },
      imagePlane: { z: 135, y: 0, normal: { z: 1, y: 0 }, label: "IMG" },
      isFoldedOptics: true,
    };
    const result = traceFixtureSlope(lens, { y0: 12, uy0: 0 }, { leadDistance: 40, checkSemiDiameter: true });
    const hitLabels = result.hits.map((hit) => lens.S[hit.surfaceIndex].label);
    const repeatedPrimary = result.hits.find((hit, index) => index > 1 && hit.surfaceIndex === 1);

    expect(hitLabels.slice(0, 3)).toEqual(["M1", "SEC", "M1"]);
    expect(repeatedPrimary?.outgoingDirection?.[2]).toBeLessThan(0);
    expect(result.reachedImagePlane).toBe(false);
  });

  it("supports a Gregorian-style secondary fixture with alternate secondary curvature", () => {
    const L = buildLens(gregorianData);
    const layout = doLayout(0, 0, L);
    const marginal = traceRay(12, 0, layout.z, 0, 0, L.stopPhysSD, true, L);

    expect(validateLensData(gregorianData)).toEqual([]);
    expect(L.isFoldedOptics).toBe(true);
    expect(layout.z[L.labelIdx.SEC]).toBeLessThan(layout.z[L.labelIdx.STO]);
    expect(marginal.diagnostics?.hitSurfaceLabels).toEqual(["M1", "SEC"]);
    expect(marginal.reachedImagePlane).toBe(true);
    expect(marginal.clipped).toBe(false);
    expect(marginal.pts[marginal.pts.length - 1]![0]).toBeCloseTo(L.imagePlane.z, 10);
  });

  it("supports an annular blocker that clips a ring while allowing the center through", () => {
    const L = buildLens(ringBlockerData);
    const layout = doLayout(0, 0, L);
    const central = traceRay(0, 0, layout.z, 0, 0, L.stopPhysSD, true, L);
    const ring = traceRay(8, 0, layout.z, 0, 0, L.stopPhysSD, true, L);

    expect(validateLensData(ringBlockerData)).toEqual([]);
    expect(central.clipped).toBe(false);
    expect(central.reachedImagePlane).toBe(true);
    expect(ring.clipped).toBe(true);
    expect(ring.diagnostics?.clipEvents).toContainEqual({
      surfaceIdx: L.labelIdx.RING,
      surfaceLabel: "RING",
      reason: "block-surface",
      failureReason: null,
    });
  });

  it("selects repeated stop-surface occurrences in generalized stop traces", () => {
    const L = buildLens({
      ...mirrorData,
      key: "reference-repeated-stop-primary",
      opticalPath: {
        surfaceOrder: ["STO", "M1", "STO"],
        imagePlane: { z: 0, label: "IMG" },
        maxInteractions: 4,
      },
    } satisfies LensData);
    const layout = doLayout(0, 0, L);
    const firstStop = traceFixtureToStop(L, { y0: 5, uy0: 0 }, L.stopIdx, {
      zPos: layout.z,
      leadDistance: 0,
    });
    const secondStop = traceFixtureToStop(L, { y0: 5, uy0: 0 }, L.stopIdx, {
      zPos: layout.z,
      leadDistance: 0,
      stopOccurrence: 1,
    });

    expect(firstStop.found).toBe(true);
    expect(secondStop.found).toBe(true);
    expect(firstStop.hitIndex).toBe(0);
    expect(secondStop.hitIndex).toBeGreaterThan(firstStop.hitIndex);
    expect(secondStop.point![2]).toBeCloseTo(layout.z[L.stopIdx], 10);

    const state = prepareRuntimeState(L, 0, 0);
    const input = { origin: [0, 5, -1], direction: [0, 0, 1] } as const;
    const preparedFirst = traceToStopViaGeneralized(state, input, L.stopIdx);
    const preparedSecond = traceToStopViaGeneralized(state, input, L.stopIdx, { stopOccurrence: 1 });
    expect(preparedFirst.found).toBe(true);
    expect(preparedSecond.found).toBe(true);
    expect(preparedFirst.hitIndex).toBe(0);
    expect(preparedSecond.hitIndex).toBeGreaterThan(preparedFirst.hitIndex);
    expect(preparedSecond.point![2]).toBeCloseTo(layout.z[L.stopIdx], 10);
  });

  it("keeps generalized launch-plane stop fallback even for default sequential geometry", () => {
    const state = prepareRuntimeState(buildLens(planarData), 0, 0);
    const stopIndex = state.lens.stop.surfaceIndex;
    const input = { origin: [0, 0, state.z[stopIndex]], direction: [0, 0, -1] } as const;
    const result = traceToStopViaGeneralized(state, input, stopIndex, { checkSemiDiameter: true });
    expect(result.trace.hits).toHaveLength(0);
    expect(result.found).toBe(true);
    expect(result.hitIndex).toBe(-1);
    expect(result.point).toEqual(input.origin);
    expect(traceToStopViaGeneralized(state, input, stopIndex, { stopOccurrence: 1 }).found).toBe(false);
    const blocked = traceToStopViaGeneralized(state, { ...input, origin: [0, 1, input.origin[2]] }, stopIndex, {
      checkSemiDiameter: true,
      stopSemiDiameter: 0.5,
    });
    expect(blocked.found).toBe(false);
  });

  it("infers enough launch lead for a tilted flat first surface", () => {
    const result = traceFixtureSlope(
      {
        S: [
          {
            elemId: 0,
            label: "M1",
            R: 1e15,
            d: 0,
            nd: 1,
            sd: 10,
            interaction: { type: "reflect", mirrorKind: "first-surface", normal: { z: 1, y: 1 } },
          },
        ],
        asphByIdx: {},
        opticalPath: { mode: "sequential", surfaceOrder: [0], surfaceLabels: ["M1"], maxInteractions: 2 },
        isFoldedOptics: true,
      },
      { y0: 10, uy0: 0 },
    );

    expect(result.failureReason).toBeNull();
    expect(result.hits).toHaveLength(1);
    expect(result.hits[0]!.point[2]).toBeCloseTo(-10, 8);
  });

  it("preserves representative refractive lens build constants", () => {
    const L = buildLens(planarData);

    expect(L.EP.epSD).toBeCloseTo(17.856823466425105, 12);
    expect(L.EP.yRatio).toBeCloseTo(0.6960409629659625, 12);
    expect(L.B).toBeCloseTo(16.79046967193117, 12);
    // Independently checked with 50/80-digit analytic sphere intersections and Snell refraction.
    // The field value is the conservative endpoint of the existing clipping bisection.
    // planarPupilReference.test.ts reads these five pins and holds them to a re-derivation committed with it.
    expect(L.halfField).toBeCloseTo(25.814319501447216, 12);
    expect(L.tracingHalfField).toBeCloseTo(25.814319501447216, 12);
    expect(L.epZRelStop).toBeCloseTo(4.204818317951311, 12);
    expect(L.xpZRelLastSurf).toBeCloseTo(-29.615117987345197, 12);
    expect(L.xpSD).toBeCloseTo(23.254328038955432, 12);
  });

  it("computes mirror-safe on-axis spherical aberration against the explicit image plane", () => {
    const L = buildLens(mirrorData);
    const layout = doLayout(0, 0, L);
    const result = computeSphericalAberration(
      analysisRequestAt(L, {
        zPos: layout.z,
        focusT: 0,
        zoomT: 0,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: L.stopPhysSD,
      }),
    );
    const profile = computeSAProfile(
      analysisRequestAt(L, {
        zPos: layout.z,
        focusT: 0,
        zoomT: 0,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: L.stopPhysSD,
      }),
    );
    const bestFocusZ = computeBestFocusZ(
      analysisRequestAt(L, { focusT: 0, zoomT: 0, currentEPSD: L.EP.epSD, currentPhysStopSD: L.stopPhysSD }),
    );

    expect(result).not.toBeNull();
    expect(result!.imagePlaneZ).toBeCloseTo(L.imagePlane.z, 10);
    expect(Number.isFinite(result!.bestFocusZ)).toBe(true);
    expect(Number.isFinite(result!.currentPlaneRmsMm)).toBe(true);
    expect(profile.length).toBeGreaterThan(2);
    expect(Number.isFinite(bestFocusZ)).toBe(true);
  });
});

it.each(["reference-newtonian-side-focus", "reference-mangin-second-surface-mirror"])(
  "keeps chief-relative rays on the generalized path for %s",
  (key) => {
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES[key]);
    const ray = traceChiefRelativeSkewRay(0, 0.5, 8, 0, 8, 0, 0, L.stopPhysSD, true, L);
    expect(ray).toEqual(traceSkewRay(0, 12, 0, 0, 0, 0, L.stopPhysSD, true, L));
    expect(ray.clipped).toBe(false);
    expect(ray.transmission).toBe(1);
  },
);
