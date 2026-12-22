import { BOKEH_CIRCULAR_PUPIL_RING_SAMPLES } from "../../../src/optics/analysis/aberration/types.js";
import { buildBokehRadialProfile } from "../../../src/optics/analysis/aberration/radialProfile.js";
import { createSurfaceProfile } from "../../../src/optics/geometry/surfaceProfile.js";
import { DEFAULT_PHASE_WAVELENGTH_NM } from "../../../src/optics/math/diffractivePhase.js";
import { traceGeneralized } from "../../../src/optics/trace/generalizedTrace.js";
import type { EngineTraceResult, TraceGeometry } from "../../../src/optics/trace/types.js";
import type { Vec3 } from "../../../src/optics/types.js";
import { computeBokehFieldFootprint, computeBokehPreviewPair } from "../../../src/optics/analysis/bokeh/bokeh.js";
import { createTiltedPlaneProfile } from "../../../src/optics/geometry/surfaceProfile.js";
import { prepareDesignPath } from "../../../src/optics/trace/designPath.js";
import { foldedImageLanding } from "../../../src/optics/trace/foldedImageLanding.js";
import {
  computeFieldCurvature,
  computeFieldCurvatureBundle,
  summarizeChromaticFieldFocus,
} from "../../../src/optics/analysis/aberration/fieldCurvature.js";
import {
  computeOffAxisFieldGeometry,
  traceCircularOffAxisBundle,
  traceOffAxisBundleFromSamples,
  traceOffAxisChiefRay,
} from "../../../src/optics/analysis/aberration/offAxis.js";
import { constructionFixtureData } from "./constructionFixtures.js";
import { CATALOG_CONSTRUCTION_FIXTURES, obstructedConcentricMirror } from "./constructionFixtures.js";
import { stateWithZ } from "../../../src/optics/state/preparedGeometry.js";
import { computeVignettingField } from "../../../src/optics/analysis/vignetting/vignetting.js";
import { createAnalysisRequest } from "../../../src/optics/analysis/request.js";
import { analysisRequestAt } from "./testLensFixtures.js";
import { analysisRequestForLens } from "./testLensFixtures.js";
import { describe, expect, it } from "vitest";
import { computeBestFocusZ } from "../../../src/optics/analysis/aberration/bestFocus.js";
import {
  computeSAProfile,
  computeSphericalAberration,
  computeSphericalAberrationBlurCharacter,
} from "../../../src/optics/analysis/aberration/spherical.js";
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
import { annularFieldReference } from "../../../src/optics/field/annularFieldReference.js";
import {
  annularStopZoneForState,
  computeFieldGeometry,
  foldedDesignPathForState,
  prepareFoldedDesignPath,
} from "../../../src/optics/field/geometry.js";
import {
  channelTraceOptions,
  solveChiefRay as solvePreparedChiefRay,
} from "../../../src/optics/field/chiefRaySolve.js";
import { prepareAimedPupilHitTrace, prepareAimedPupilLaunch } from "../../../src/optics/analysis/pupils/aimedPupil.js";
import { sampleCircularPupil, sampleOrthogonalPupilFan } from "../../../src/optics/analysis/sampling.js";
import { annularReferenceImageHeight, chiefRayImageHeightAccurate } from "../../../src/optics/field/imageHeight.js";
import {
  annularExitPupilAtState,
  computeAnalysisFieldGeometryAtState,
  computeFieldGeometryAtState,
  conjugateKForRuntimeLens as conjugateK,
  entrancePupilAtState,
  prepareAnnularExitPupil,
  solveChiefRayForRuntimeLens as solveChiefRay,
} from "../../../src/optics/state/fieldAdapters.js";
import { doLayoutForRuntimeLens as doLayout } from "../../../src/optics/state/runtimeAdapters.js";
import { doLayout as doRuntimeLayout } from "../../../src/optics/optics.js";
import { projectionLaunchSlopeForField } from "../../../src/optics/projection.js";
import { annularStopZone, stopInnerBlockedSemiDiameter } from "../../../src/optics/trace/stopObstruction.js";
import { SVG_PATH_SUBDIVISIONS } from "../../../src/optics/diagram/surfaceOutline.js";
import { traceChiefRelativeSkewRay } from "../../../src/optics/trace/chiefRelative.js";
import { traceSkewRay, traceRay, traceRayChromatic } from "../../../src/optics/trace/rayAdapters.js";
import { obstructionAwareRayFractionsForDensity } from "../../../src/optics/trace/raySampling.js";
import { prepareRuntimeState } from "../../../src/optics/state/runtimeAdapters.js";
import { traceToStopViaGeneralized } from "../../../src/optics/trace/stopTrace.js";
import { traceEngineRay } from "../../../src/optics/trace/rayAdapters.js";
import validateLensData, { validateCanonicalLens } from "../../../src/optics/prescription/validate/index.js";
import { canonicalInput } from "../../../src/optics/buildLens.js";
import CassegrainRaw from "../../../src/lens-data/reference/ReferenceCassegrainBackFocus.data.js";
import type { LensDataV2Input } from "../../../src/types/lensDataV2.js";
import { resolveImageFormatMetadata } from "../../../src/utils/catalog/lensTaxonomy.js";
import type { LensData, RuntimeLens } from "../../../src/types/optics.js";
import { buildFacingFlatMirrorsLens, buildFoldedTirLens } from "./testLensFixtures.js";
import { LENS_CATALOG } from "../../../src/utils/catalog/lensCatalog.js";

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

function finalLegPoint(trace: EngineTraceResult<"hits" | "terminal">, z: number): Vec3 {
  const origin = trace.hits?.at(-1)?.point ?? trace.input.origin;
  const direction = trace.terminalDirection;
  const distance = (z - origin[2]) / direction[2];
  return [origin[0] + distance * direction[0], origin[1] + distance * direction[1], z];
}

function expectLanding(landing: { x: number; y: number; z?: number } | null, expected: Vec3): void {
  if (!landing || landing.z === undefined) throw new Error("Expected a three-dimensional image landing");
  expect(Math.hypot(landing.x - expected[0], landing.y - expected[1], landing.z - expected[2])).toBeLessThanOrEqual(
    1e-9,
  );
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

  it("classifies arrivals through the primary perforation as stray", () => {
    const data = structuredClone(cassegrainData);
    delete data.projection;
    const state = prepareRuntimeState(buildLens(data), 0, 0);
    const rho = annularStopZoneForState(state)!.referenceHeightMm;
    const path = prepareFoldedDesignPath(state)!;
    const trace = path.traceSlope(rho, -(rho - 5) / 100);
    expect(trace.reachedImagePlane).toBe(true);
    expect(trace.hits).toHaveLength(0);
    expect(path.classify(trace)).toBe("stray-path");
  });

  it.each([
    { hole: 17.08, mirrorsWin: true },
    { hole: 18, mirrorsWin: false },
  ])("selects the largest arriving area with a $hole mm Cassegrain hole", ({ hole, mirrorsWin }) => {
    const data = structuredClone(cassegrainData);
    data.surfaces[0].sd = 29;
    data.surfaces[3].innerSd = data.surfaces[4].innerSd = hole;
    // The secondary accepts the reflected beam out to 22.837239206 mm at
    // launch. The direct annulus from 8 mm to the hole takes 49.772% or 56.826%.
    const state = prepareRuntimeState(buildLens(data), 0, 0);
    const path = prepareFoldedDesignPath(state)!;
    expect(path.encounters.map(({ face }) => state.surfaces[face].label)).toEqual(mirrorsWin ? ["M1", "SEC"] : []);
    expect(path.classify(path.traceSlope(10, 0))).toBe(mirrorsWin ? "stray-path" : "transmitted");
    expect(path.classify(path.traceSlope(21, 0))).toBe(mirrorsWin ? "transmitted" : "stray-path");
  });

  it("requires agreement across the two signed scans for an unauthored tilted path", () => {
    const state = prepareRuntimeState(buildLens(newtonianData), 0, 0);
    expect(foldedDesignPathForState(state)?.encounters.map(({ face }) => state.surfaces[face].label)).toEqual([
      "M1",
      "SEC",
    ]);
    const data = structuredClone(newtonianData);
    data.surfaces[1].sd = data.surfaces[2].sd = 4;
    expect(foldedDesignPathForState(prepareRuntimeState(buildLens(data), 0, 0))).toBeNull();
  });

  it("refines a close signed scan before deciding whether the tilted paths agree", () => {
    const data = structuredClone(newtonianData);
    data.surfaces[1].sd = data.surfaces[2].sd = 5.4;
    data.opticalPath!.imagePlane!.y = 24.4;
    const state = prepareRuntimeState(buildLens(data), 0, 0);
    expect(foldedDesignPathForState(state)?.encounters.map(({ face }) => state.surfaces[face].label)).toEqual([
      "M1",
      "SEC",
    ]);
  });

  it("protects the cached design and axial pair against mutation through a returned encounter", () => {
    const state = prepareRuntimeState(buildLens(nikonReflex500NewData), 0, 0);
    const path = foldedDesignPathForState(state)!;
    expect(annularFieldReference(state, { fieldAngleDeg: 0 })?.whole).toBe(true);
    expect(Reflect.set(path.encounters[0], "enteredIndex", 7)).toBe(false);
    expect(path.encounters.every(Object.isFrozen)).toBe(true);
    expect(Object.isFrozen(path.encounters)).toBe(true);
    expect(Object.isFrozen(path)).toBe(true);
    expect(foldedDesignPathForState(state)).toBe(path);
    expect(annularFieldReference(state, { fieldAngleDeg: 0 })?.whole).toBe(true);
  });

  // Independent label scans at 0, half and full declared field. Each row counts
  // transmitted, obstructed, stray, vignetted, failed and split-face returns, respectively.
  it.each([
    {
      key: "reference-cassegrain-back-focus",
      counts: [
        [100, 53, 0, 48, 0, 0],
        [31, 53, 59, 58, 0, 0],
        [0, 53, 66, 82, 0, 0],
      ],
    },
    {
      key: "carl-zeiss-mirotar-500f45",
      counts: [
        [106, 90, 1, 4, 0, 0],
        [96, 91, 0, 14, 0, 0],
        [83, 90, 1, 27, 0, 0],
      ],
    },
    {
      key: "minolta-250mm-f56-rf",
      counts: [
        [92, 103, 6, 0, 0, 8],
        [74, 102, 15, 10, 0, 4],
        [31, 102, 36, 32, 0, 5],
      ],
    },
  ])("accepts only the design encounters in a 201-ordinate pupil scan on $key", ({ key, counts }) => {
    const request = analysisRequestAt(buildLens(CATALOG_CONSTRUCTION_FIXTURES[key]), {});
    const state = request.preparedGeometry;
    const field = computeFieldGeometry(state);
    const path = prepareFoldedDesignPath(state)!;
    const axial = solveAnnularReferenceRays(state, { fieldAngleDeg: 0 })!.upper;
    const designLabels = path.traceSlope(axial.yLaunch, 0).hits.map((hit) => hit.surfaceLabel);
    const equivalentLabel = (label: string) => (key === "minolta-250mm-f56-rf" && label === "M1F" ? "CF" : label);
    for (const [index, fraction] of [0, 0.5, 1].entries()) {
      const tally = { transmitted: 0, obstructed: 0, "stray-path": 0, vignetted: 0, failed: 0 };
      let splitFaceReturns = 0;
      const geometry = computeOffAxisFieldGeometry(state, fraction, field)!;
      const launch = prepareAimedPupilLaunch(request, sampleOrthogonalPupilFan(201, "tangential"), geometry)!;
      const trace = prepareAimedPupilHitTrace(state, launch);
      expect(launch.rays).toHaveLength(201);
      for (const ray of launch.rays) {
        expect(ray.status).toBe("aimed");
        if (ray.status !== "aimed") continue;
        const result = trace(ray);
        const classification = path.classify(result);
        tally[classification]++;
        if (classification !== "transmitted") continue;
        expect(result.reachedImagePlane).toBe(true);
        expect(path.encountersFor(result)).toEqual(path.encounters);
        const labels = result.hits.map((hit) => hit.surfaceLabel);
        expect(labels.map(equivalentLabel)).toEqual(designLabels.map(equivalentLabel));
        if (labels.some((label, index) => label !== designLabels[index])) splitFaceReturns++;
      }
      expect([...Object.values(tally), splitFaceReturns]).toEqual(counts[index]);
    }
  });

  it("re-lands the clear chief and samples on the shifted concentric focal sphere", () => {
    const request = analysisRequestAt(
      buildLens(CATALOG_CONSTRUCTION_FIXTURES["reference-concentric-mirror-curved-focus"]),
      {},
    );
    const state = request.preparedGeometry;
    const field = computeFieldGeometry(state);
    const path = prepareFoldedDesignPath(state)!;
    expect(path.encounters.filter((hit) => hit.interaction === "reflect")).toHaveLength(1);
    const geometry = computeOffAxisFieldGeometry(state, 0.5, field)!;
    const bundle = traceCircularOffAxisBundle(request, [1, 8, 16, 24], geometry)!;
    expect(bundle.validSampleCount).toBeGreaterThan(0);
    const theta = (geometry.fieldAngleDeg * Math.PI) / 180;
    expect(Math.abs(bundle.chiefRay.imagePoint.y + 100 * Math.sin(theta))).toBeLessThanOrEqual(1e-9);
    for (const ray of [bundle.chiefRay, ...bundle.samples]) {
      const { x, y, z } = ray.landAt!(0.5)!;
      expect(Math.abs(Math.hypot(x, y, z! - 0.5) - 100)).toBeLessThanOrEqual(1e-9);
    }
  });

  it("matches the final skew ray against independent line–sphere intersections at both shifts", () => {
    const state = prepareRuntimeState(
      buildLens(CATALOG_CONSTRUCTION_FIXTURES["reference-concentric-mirror-curved-focus"]),
      0,
      0,
    );
    const trace = traceEngineRay(
      state,
      { origin: [1, 4, -1], direction: [0.003, -0.01, 1] },
      { capture: "hits", checkSemiDiameter: true },
    );
    const origin = trace.hits.at(-1)?.point;
    if (!origin) throw new Error("Expected the spherical mirror hit");
    const [dx, dy, dz] = trace.terminalDirection;
    for (const shift of [-0.5, 0.5]) {
      // The authored sensor is the +z cap of a radius-100 sphere whose centre is z=0.
      const [x, y, z] = origin;
      const b = x * dx + y * dy + (z - shift) * dz;
      const c = x * x + y * y + (z - shift) ** 2 - 100 ** 2;
      const distance = -b - Math.sqrt(b * b - c);
      expect(distance).toBeGreaterThan(0);
      expectLanding(foldedImageLanding(state.traceGeometry, trace, shift), [
        x + distance * dx,
        y + distance * dy,
        z + distance * dz,
      ]);
    }
  });

  it("re-lands the final skew leg on both sides of a tilted image plane", () => {
    const state = prepareRuntimeState(
      buildLens(CATALOG_CONSTRUCTION_FIXTURES["reference-folded-diffractive-plate"]),
      0,
      0,
    );
    const imagePlane = { ...state.imagePlane, point: [0, -100, 120] as const, normal: [0, 0.8, 0.6] as const };
    const geometry = { ...state.traceGeometry, imagePlane };
    const trace = traceGeneralized(geometry, { origin: [1, 4, -1], direction: [0.003, -0.01, 1] }, { capture: "hits" });
    const origin = trace.hits.at(-1)?.point;
    if (!origin) throw new Error("Expected the fold mirror hit");
    const [dx, dy, dz] = trace.terminalDirection;
    for (const shift of [-0.5, 0.5]) {
      const vy = -100 + 0.8 * shift;
      const vz = 120 + 0.6 * shift;
      const distance = (0.8 * (vy - origin[1]) + 0.6 * (vz - origin[2])) / (0.8 * dy + 0.6 * dz);
      const y = origin[1] + distance * dy;
      const z = origin[2] + distance * dz;
      expect(distance).toBeGreaterThan(0);
      expectLanding(foldedImageLanding(geometry, trace, shift), [
        origin[0] + distance * dx,
        0.6 * (y - vy) - 0.8 * (z - vz),
        z,
      ]);
    }
  });

  it("keeps an authored primary path with an unused reflector behind it", () => {
    const state = prepareRuntimeState(buildLens(mirrorData), 0, 0);
    const primary = state.surfaces[1];
    const unused = { ...primary, z: 400, sd: 4, label: "UNUSED" };
    const traceGeometry = {
      ...state.traceGeometry,
      surfaces: [...state.surfaces, unused],
      z: [...state.z, unused.z],
    };
    const path = prepareFoldedDesignPath({ ...state, traceGeometry });
    expect(path?.source).toBe("authored");
    const trace = path?.traceSlope(10, 0);
    expect(trace?.hits.map((hit) => hit.surfaceLabel)).toEqual(["STO", "M1"]);
    if (!trace || !path) throw new Error("Expected an authored primary path");
    expect(path.classify(trace)).toBe("transmitted");
  });

  it("selects the auto branch with more pupil area even when the other mirror has more radial samples", () => {
    const state = prepareRuntimeState(buildLens(mirrorData), 0, 0);
    const wide = state.lens.constants.stopPhysSD;
    const primary = state.surfaces[1];
    const ring = { ...primary, innerSd: 0.6 * wide, sd: wide };
    const alternate = {
      ...primary,
      label: "ALTERNATE",
      z: primary.z + 20,
      sd: wide,
      profile: createSurfaceProfile({ R: Infinity }),
    };
    const surfaces = [state.surfaces[0], ring, alternate];
    const traceGeometry: TraceGeometry = {
      ...state.traceGeometry,
      surfaces,
      z: surfaces.map(({ z }) => z),
      pathPlan: { ...state.traceGeometry.pathPlan, mode: "auto", surfaceOrder: [0], maxInteractions: 8 },
    };
    const branchState = { ...state, surfaces, traceGeometry };
    const path = prepareFoldedDesignPath(branchState);
    if (!path) throw new Error("Expected a scanned imaging branch");
    expect(path.source).toBe("scan");
    const inner = path.traceSlope(wide / 2, 0);
    const outer = path.traceSlope(wide * 0.8, 0);
    expect(inner.hits.map((hit) => hit.surfaceLabel)).toContain("ALTERNATE");
    expect(inner.reachedImagePlane).toBe(true);
    expect(path.classify(inner)).toBe("stray-path");
    expect(path.classify(outer)).toBe("transmitted");
    expect(
      path.encounters.filter((hit) => hit.interaction === "reflect").map((hit) => surfaces[hit.face].label),
    ).toEqual(["M1"]);
    expect(foldedDesignPathForState(branchState)).toBe(
      foldedDesignPathForState(branchState, { wavelengthNm: DEFAULT_PHASE_WAVELENGTH_NM }),
    );
    const spectral = channelTraceOptions(branchState, "B");
    expect(foldedDesignPathForState(branchState, spectral)).not.toBe(foldedDesignPathForState(branchState));
    expect(foldedDesignPathForState(branchState, spectral)).toBe(
      foldedDesignPathForState(branchState, channelTraceOptions(branchState, "B")),
    );
  });

  it("finds a witness of the full authored order when the M1 reference goes through a hole", () => {
    const baseline = prepareRuntimeState(buildLens(mirrorData), 0, 0);
    const wide = baseline.lens.constants.stopPhysSD;
    const surfaces = baseline.surfaces.map((surface, index) =>
      index === 0 ? { ...surface, innerSd: 1 } : { ...surface, innerSd: 0.8 * wide },
    );
    const constructionSurfaces = baseline.lens.constructionSurfaces.map((surface, index) => ({
      ...surface,
      innerSd: surfaces[index].innerSd ?? undefined,
    }));
    const state = {
      ...baseline,
      surfaces,
      lens: { ...baseline.lens, constructionSurfaces },
      traceGeometry: { ...baseline.traceGeometry, surfaces },
    };
    const path = prepareFoldedDesignPath(state);
    if (!path) throw new Error("Expected an axial witness outside the primary hole");
    expect(path.source).toBe("authored");
    const rho = annularStopZoneForState(state)!.referenceHeightMm;
    expect(path.traceSlope(rho, 0).completedAuthoredOrder).toBeUndefined();
    expect(path.classify(path.traceSlope(0.9 * wide, 0))).toBe("transmitted");
    expect(annularFieldReference(state, { fieldAngleDeg: 0 })).toMatchObject({
      whole: false,
      rays: [null, null],
      imagePoint: null,
    });
    const impossible = {
      ...state,
      traceGeometry: { ...state.traceGeometry, pathPlan: { ...state.traceGeometry.pathPlan, maxInteractions: 1 } },
    };
    expect(foldedDesignPathForState(impossible)).toBeNull();
  });

  it("attributes a sideways return miss only when the skipped reflection would reach the next encounter", () => {
    const state = prepareRuntimeState(buildLens(mirrorData), 0, 0);
    const reflector = {
      ...state.surfaces[1],
      z: 110,
      label: "TILT",
      sd: 100,
      innerSd: 20,
      profile: createTiltedPlaneProfile({ y: 1, z: 1 }),
    };
    const target = { ...state.surfaces[0], z: 90, label: "NEXT", sd: 100 };
    const geometry: TraceGeometry = {
      ...state.traceGeometry,
      surfaces: [reflector, target],
      z: [110, 90],
      stopSurfaceIndex: 1,
      imagePlane: { ...state.imagePlane, point: [0, 0, 85] },
      pathPlan: { ...state.traceGeometry.pathPlan, surfaceOrder: [0, 1], maxInteractions: 4 },
    };
    const traceSide = (x: number, g = geometry) =>
      traceGeneralized(
        g,
        { origin: [x, 0, 100], direction: [0, 1, 0] },
        { capture: "hits", checkSemiDiameter: true, stopOnClip: true },
      );
    const design = prepareDesignPath(geometry, traceSide(25));
    if (!design) throw new Error("Expected the sideways design trace to reflect and land");
    const hole = traceSide(0);
    expect(hole.failureReason).toBe("noBracket");
    expect(design.classify(hole)).toBe("obstructed");
    const unreachable = traceSide(0, {
      ...geometry,
      surfaces: [reflector, { ...target, z: 105 }],
      z: [110, 105],
    });
    expect(unreachable.failureReason).toBe("noBracket");
    expect(design.classify(unreachable)).toBe("failed");
  });

  it("uses the vector chief policy when a folded annulus has a bounding-sphere field", () => {
    const data = structuredClone(mirrorData);
    data.projection = { kind: "fisheye-equidistant", focalLengthMm: 100, fullFieldDeg: 100 };
    const baseline = prepareRuntimeState(buildLens(data), 0, 0);
    // Supply an annulus to the reference caller while keeping the vector chief
    // unobstructed, so the fallback can be distinguished from a clipped chief.
    const constructionSurfaces = baseline.lens.constructionSurfaces.map((surface, index) =>
      index === 0 ? { ...surface, innerSd: 1 } : surface,
    );
    const state = { ...baseline, lens: { ...baseline.lens, constructionSurfaces } };
    const fieldAngleDeg = 1;
    expect(annularStopZoneForState(state)).not.toBeNull();
    expect(annularFieldReference(state, { fieldAngleDeg })).toBeNull();
    const chief = solvePreparedChiefRay(state, { fieldAngleDeg });
    if (!chief.vectorLaunch) throw new Error("Expected a bounding-sphere chief");
    const trace = traceEngineRay(state, chief.vectorLaunch, { checkSemiDiameter: true });
    expect(trace.reachedImagePlane).toBe(true);
    const height = chiefRayImageHeightAccurate(state, { fieldAngleDeg, zPos: state.z });
    expect(Number.isFinite(height)).toBe(true);
    expect(Math.abs(height - trace.terminalPoint[1])).toBeLessThanOrEqual(1e-9);
  });

  it("allows a mirrorless ring blocker to keep its clear centre", () => {
    const request = analysisRequestAt(buildLens(ringBlockerData), { currentPhysStopSD: 20, currentEPSD: 20 });
    const state = request.preparedGeometry;
    const path = prepareFoldedDesignPath(state, { stopSemiDiameter: 20 })!;
    // The wide-open half radius is 15 mm. Half the active radius (10 mm) hits the opaque ring.
    expect(path.classify(path.traceSlope(10, 0))).toBe("obstructed");
    expect(path.classify(path.traceSlope(0, 0))).toBe("transmitted");
    expect(traceOffAxisChiefRay(request, computeOffAxisFieldGeometry(state, 0)!)).not.toBeNull();
  });

  it("keeps the RF 250 mirror sequence when the active axial pair goes straight through the hole", () => {
    const stopSemiDiameterMm = 15.5;
    const request = analysisRequestAt(buildLens(CATALOG_CONSTRUCTION_FIXTURES["minolta-250mm-f56-rf"]), {
      currentPhysStopSD: stopSemiDiameterMm,
      currentEPSD: stopSemiDiameterMm,
    });
    const state = request.preparedGeometry;
    const geometry = computeOffAxisFieldGeometry(state, 0)!;
    const rho = annularStopZoneForState(state, stopSemiDiameterMm)!.referenceHeightMm;
    const path = prepareFoldedDesignPath(state, { stopSemiDiameter: stopSemiDiameterMm })!;
    const fan = sampleOrthogonalPupilFan(201, "tangential");
    const launch = prepareAimedPupilLaunch(request, fan, geometry)!;
    const trace = prepareAimedPupilHitTrace(state, launch);
    const arrivals = { direct: 0, reflected: 0 };
    for (const ray of launch.rays) {
      if (ray.status !== "aimed") throw new Error("Expected an aimed RF 250 ray");
      const result = trace(ray);
      if (!result.reachedImagePlane) continue;
      const mirrors = result.hits.filter((hit) => state.surfaces[hit.surfaceIndex].interaction.type === "reflect");
      if (mirrors.length === 0) {
        arrivals.direct++;
        expect(path.classify(result)).toBe("stray-path");
        expect(prepareDesignPath(state.traceGeometry, result)).toBeNull();
      } else {
        arrivals.reflected++;
        expect(mirrors.map((hit) => hit.surfaceLabel)).toEqual(["M1B", "M2B"]);
        expect(path.classify(result)).toBe("transmitted");
        const missingSecondary = { ...result, hits: result.hits.filter((hit) => hit.surfaceLabel !== "M2B") };
        expect(prepareDesignPath(state.traceGeometry, missingSecondary)).toBeNull();
      }
    }
    expect(arrivals).toEqual({ direct: 14, reflected: 4 });
    for (const h of [rho, -rho]) expect(path.classify(path.traceSlope(h, 0))).toBe("stray-path");
    const reference = annularFieldReference(state, { fieldAngleDeg: 0, stopSemiDiameterMm });
    expect(reference).toMatchObject({ whole: false, rays: [null, null], imagePoint: null });
    expect(traceOffAxisChiefRay(request, geometry)).toBeNull();
    expect(traceOffAxisBundleFromSamples(request, fan, geometry)).toBeNull();
  });

  it("attributes an impossible explicit return after a missed primary reflection to its hole", () => {
    const request = analysisRequestAt(buildLens(nikonReflex1000Data), {});
    const state = request.preparedGeometry;
    const path = prepareFoldedDesignPath(state)!;
    for (const h of [-18.6632, -18.208, 18.208, 18.6632]) {
      const ray = path.traceSlope(h, 0);
      expect(state.surfaces[ray.terminalSurfaceIndex].label).toBe("M1R");
      expect(Math.abs(ray.terminalPoint[1])).toBeLessThan(16.5);
      expect(ray.failureReason).toBe("noBracket");
      expect(path.classify(ray)).toBe("obstructed");
      expect(path.classify({ ...ray, endedInInnerHole: false })).toBe("failed");
      expect(path.classify({ ...ray, failureReason: "maxInteractions" })).toBe("failed");
    }
    const geometry = computeOffAxisFieldGeometry(state, 0)!;
    expect(traceOffAxisBundleFromSamples(request, sampleOrthogonalPupilFan(201, "tangential"), geometry)).toMatchObject(
      {
        validSampleCount: 116,
        obstructedSampleCount: 83,
        straySampleCount: 2,
        clippedSampleCount: 0,
      },
    );
  });

  it("retains bulk absorption for a sequential annular chief", () => {
    const data = structuredClone(CATALOG_CONSTRUCTION_FIXTURES["minolta-stf-135f28-t45"]);
    const stop = data.surfaces.find((surface) => surface.label === "STO")!;
    stop.sd = buildLens(CATALOG_CONSTRUCTION_FIXTURES[data.key]).stopPhysSD;
    stop.innerSd = 2;
    const request = analysisRequestAt(buildLens(data), {});
    const state = request.preparedGeometry;
    expect(state.traceGeometry.traversal.kind).toBe("sequential");
    const bundle = traceCircularOffAxisBundle(request, [1, 8, 16, 24], computeOffAxisFieldGeometry(state, 0)!)!;
    expect(bundle.chiefRay.reference).toBe("annulus-pair");
    expect(bundle.chiefRay.trace.transmission).toBeGreaterThan(0);
    expect(bundle.chiefRay.trace.transmission).toBeLessThan(1);
  });

  it("compares complete radial bands, physical sides, entered media and phase interactions", () => {
    const state = prepareRuntimeState(
      buildLens(CATALOG_CONSTRUCTION_FIXTURES["reference-folded-diffractive-plate"]),
      0,
      0,
    );
    const plate = state.surfaces[1];
    const phase = plate.diffractive!;
    const band = (innerSd: number, sd: number, overrides: Partial<typeof plate> = {}) => ({
      ...plate,
      innerSd,
      sd,
      diffractive: null,
      ...overrides,
    });
    const result = traceEngineRay(state, { origin: [0, 2, -2], direction: [0, 0, 1] }, { capture: "hits" });
    const hit = result.hits.find((h) => h.surfaceLabel === "PF")!;
    const crossing = (surfaceIndex: number, reverse = false) => ({
      ...result,
      hits: [
        {
          ...hit,
          surfaceIndex,
          incidentDirection: reverse ? ([0, 0, -1] as const) : hit.incidentDirection,
        },
      ],
    });
    const design = (...surfaces: (typeof plate)[]) =>
      prepareDesignPath(
        { ...state.traceGeometry, pathPlan: { ...state.traceGeometry.pathPlan, surfaceOrder: [0] }, surfaces },
        crossing(0),
      )!;
    const disk = band(0, 5);
    const ring = band(5, 10);
    const axial = createTiltedPlaneProfile({ z: 1, y: 0 });
    const tilted = createTiltedPlaneProfile({ z: 1, y: 1 });
    const path = design(disk, ring);
    expect(path.classify(crossing(1))).toBe("transmitted");
    expect(path.classify(crossing(1, true))).toBe("stray-path");
    expect(design(disk, { ...ring, nd: 1.5 }).classify(crossing(1))).toBe("stray-path");
    expect(design(disk, { ...ring, profile: axial }).classify(crossing(1))).toBe("transmitted");
    expect(design(disk, { ...ring, profile: tilted }).classify(crossing(1))).toBe("stray-path");
    expect(design(disk, band(2, 5), ring).classify(crossing(1))).toBe("stray-path");
    expect(design(disk, band(10, 15), ring).classify(crossing(1))).toBe("transmitted");
    expect(design(disk, { ...ring, diffractive: phase }).classify(crossing(1))).toBe("stray-path");
    const phaseDisk = { ...disk, diffractive: phase };
    expect(design(phaseDisk, { ...ring, diffractive: structuredClone(phase) }).classify(crossing(1))).toBe(
      "transmitted",
    );
    for (const changed of [
      { ...phase, diffractionOrder: 2 },
      { ...phase, referenceWavelengthNm: 500 },
      {
        ...phase,
        terms: phase.terms.map((term) => ({
          ...term,
          coefficient: term.coefficient * 2,
          derivativeCoefficient: term.derivativeCoefficient * 2,
        })),
      },
    ]) {
      expect(design(phaseDisk, { ...ring, diffractive: changed }).classify(crossing(1))).toBe("stray-path");
    }
  });

  it("forwards wavelength to a generalized stop downstream of the phase plate", () => {
    const data = structuredClone(CATALOG_CONSTRUCTION_FIXTURES["reference-folded-diffractive-plate"]);
    const [stop, plate, back, ...fold] = data.surfaces;
    // Place the stop 50 mm after the plate in air, keeping the 100 mm plate-to-fold distance.
    data.surfaces = [plate, { ...back, d: 49.5 }, { ...stop, d: 50 }, ...fold];
    data.opticalPath!.surfaceOrder = ["PF", "STO", "FOLD"];
    const state = prepareRuntimeState(buildLens(data), 0, 0);
    for (const wavelengthNm of [486.1, 656.3]) {
      const crossing = traceToStopViaGeneralized(
        state,
        { origin: [0, 5, -2], direction: [0, 0, 1] },
        state.lens.stop.surfaceIndex,
        { wavelengthNm },
      );
      // Tangential momentum from dW/dh = 2 C2 h, then a 50 mm drift in air.
      const dy = (-0.005 * 5 * wavelengthNm) / 587.6;
      expect(crossing.found).toBe(true);
      expect(Math.abs(crossing.y - (5 + (50 * dy) / Math.sqrt(1 - dy * dy)))).toBeLessThanOrEqual(1e-9);
    }
  });

  it("uses the active stop and an explicit spectral line for an annular field reference", () => {
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES["minolta-250mm-f56-rf"]);
    const state = prepareRuntimeState(L, 0, 0);
    const stopSemiDiameterMm = 24;
    const fieldAngleDeg = 0.5;
    const { wavelengthNm, indexAtSurface } = channelTraceOptions(state, "B");
    const explicit = annularFieldReference(state, {
      fieldAngleDeg,
      stopSemiDiameterMm,
      spectral: { wavelengthNm: wavelengthNm!, indexAtSurface: indexAtSurface! },
    })!;
    const channel = annularFieldReference(state, { fieldAngleDeg, stopSemiDiameterMm, channel: "B" })!;
    const wideOpen = annularFieldReference(state, { fieldAngleDeg, channel: "B" })!;
    expect(explicit.whole).toBe(true);
    expect(explicit.imagePoint).toEqual(channel.imagePoint);
    expect(Math.abs(explicit.heightMm - -2.18665977377436)).toBeLessThanOrEqual(1e-9);
    expect(explicit.imagePoint).not.toEqual(
      annularFieldReference(state, { fieldAngleDeg, stopSemiDiameterMm })!.imagePoint,
    );
    expect(explicit.imagePoint).not.toEqual(wideOpen.imagePoint);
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

    it("averages the two closed-form landings on the nominal and shifted image planes", () => {
      const state = prepareRuntimeState(obstructedConcentricMirror(), 0, 0);
      const rho = annularStopZoneForState(state)!.referenceHeightMm;
      for (const fieldAngleDeg of [0.5, 1, 2]) {
        const slope = -Math.tan((fieldAngleDeg * Math.PI) / 180);
        const expected = (shift: number) =>
          (mirrorLandingHeight(rho, slope, 200, 100 + shift) + mirrorLandingHeight(-rho, slope, 200, 100 + shift)) / 2;
        const reference = annularFieldReference(state, { fieldAngleDeg })!;
        expect(reference.whole).toBe(true);
        expect(reference.partial).toBe(false);
        const theta = (fieldAngleDeg * Math.PI) / 180;
        expect(Math.abs(Math.hypot(...reference.direction!) - 1)).toBeLessThanOrEqual(1e-12);
        const [dx, dy, dz] = reference.direction!;
        expect(Math.hypot(dx, dy - Math.sin(theta), dz + Math.cos(theta))).toBeLessThanOrEqual(1e-12);
        expect(Math.abs(reference.heightMm - expected(0))).toBeLessThanOrEqual(1e-6);
        expect(reference.landAt(0)).toEqual(reference.imagePoint);
        for (const shift of [-0.5, 0.5]) {
          expect(Math.abs(reference.landAt(shift)!.y - expected(shift))).toBeLessThanOrEqual(1e-6);
        }
      }
    });

    it("uses a whole annular pair for the chief and counts obstructed samples separately", () => {
      const request = analysisRequestAt(obstructedConcentricMirror(), {});
      const state = request.preparedGeometry;
      const geometry = computeOffAxisFieldGeometry(state, 0.5, { ...computeFieldGeometry(state), halfFieldDeg: 2 })!;
      const reference = annularFieldReference(state, { fieldAngleDeg: 1 })!;
      const bundle = traceOffAxisBundleFromSamples(request, sampleCircularPupil([1, 8, 16, 24]), geometry)!;
      const { chiefRay } = bundle;
      expect(chiefRay.reference).toBe("annulus-pair");
      const chief = traceOffAxisChiefRay(request, geometry)!;
      expect(chief).toMatchObject({
        trace: chiefRay.trace,
        imagePoint: chiefRay.imagePoint,
        reference: chiefRay.reference,
      });
      expect(chief.landAt!(0.5)).toEqual(reference.landAt(0.5));
      expect(
        Math.hypot(chiefRay.imagePoint.x - reference.imagePoint!.x, chiefRay.imagePoint.y - reference.imagePoint!.y),
      ).toBeLessThanOrEqual(1e-9);
      expect(bundle.validSampleCount).toBe(48);
      expect(bundle.obstructedSampleCount).toBe(1);
      expect(bundle.straySampleCount).toBe(0);
      expect(
        bundle.validSampleCount +
          bundle.obstructedSampleCount +
          bundle.straySampleCount +
          bundle.clippedSampleCount +
          bundle.blockedSampleCount +
          bundle.unaimedSampleCount,
      ).toBe(bundle.sampleCount);
    });

    it("measures the defocused spot from the two shifted sphere landings", () => {
      const request = analysisRequestAt(obstructedConcentricMirror(), {});
      const rho = 62 / 3;
      for (const shift of [-0.5, 0.5]) {
        const z = 100 + shift;
        const tile = computeBokehFieldFootprint(request, 0.1, z)!;
        const slope = -Math.tan((tile.fieldAngleDeg * Math.PI) / 180);
        const center = (mirrorLandingHeight(rho, slope, 200, z) + mirrorLandingHeight(-rho, slope, 200, z)) / 2;
        const meridional = tile.points.filter((p) => Math.abs(Math.cos(p.pupilAzimuth)) < 1e-12);
        expect(meridional.length).toBeGreaterThan(0);
        for (const point of meridional) {
          const h = point.pupilRadius * 30 * Math.sin(point.pupilAzimuth);
          const expected = mirrorLandingHeight(h, slope, 200, z) - center;
          expect(Math.abs(point.tangentialOffset - expected)).toBeLessThanOrEqual(1e-6);
        }
      }
    });

    it("places a concentric mirror's exit pupil at its stop although the chief ray is blocked", () => {
      const L = obstructedConcentricMirror();
      const fieldGeometry = { ...computeFieldGeometryAtState(0, 0, L), halfFieldDeg: 2 };
      const request = analysisRequestAt(L, { fieldGeometry, sampling: { pupilAberrationSampleCount: 5 } });
      const profiles = computeBothPupilAberrationProfiles(request);
      const annular = prepareAnnularExitPupil(request.preparedGeometry, fieldGeometry);

      /* The pair bisects through the stop at the centre of curvature for every field. The stop is at −100 mm
       * in global z relative to the image plane. The returning beam travels along −z, so the profile reports +100 mm. */
      expect(annular?.baseline?.position).toBeCloseTo(-100, 6);
      expect(annular?.at(2)?.position).toBeCloseTo(-100, 6);
      expect(profiles.xp.paraxialXpZRelLastSurf).toBeCloseTo(100, 6);
      expect(profiles.maxAbsXpShiftMm).toBeLessThan(1e-6);
      expect(profiles.xp.samples.at(-1)!.xpZRelLastSurf).toBeCloseTo(100, 6);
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

  // Independent terminal-coordinate transfer at the existing zero-focus infinity preview datum.
  it.each([
    ["carl-zeiss-mirotar-500f45", 0.004769404273244203],
    ["minolta-250mm-f56-rf", 0.0013514136861589021],
    ["minolta-af-reflex-500mm-f8", 0.001466034664834571],
    ["nikon-reflex-nikkor-1000mm-f11", 0.0001231072252606944],
    ["nikon-reflex-nikkor-500mm-f8-new", 0.002630217259901164],
    ["nikon-reflex-nikkor-c-500mm-f8", 0.0005143305137946688],
    ["vivitar-s1-450-f45", 0.05615394118661821],
  ] as const)("re-lands the infinity bokeh rays of %s exactly once", (key, expected) => {
    const request = analysisRequestAt(buildLens(CATALOG_CONSTRUCTION_FIXTURES[key]), {});
    const tile = computeBokehPreviewPair(request).infinity!.fields[0];
    expect(tile.usable).toBe(true);
    expect(Math.abs(tile.rmsRadiusMm - expected)).toBeLessThanOrEqual(1e-9);
  });

  it("finds the authored Gregorian order even with its former 30 mm stop and an unavailable reference", () => {
    const data = structuredClone(gregorianData);
    data.surfaces[0].sd = 30;
    const request = analysisRequestAt(buildLens(data), { currentPhysStopSD: 16, currentEPSD: 16 });
    const state = request.preparedGeometry;
    expect(foldedDesignPathForState(state)?.source).toBe("authored");
    expect(annularFieldReference(state, { fieldAngleDeg: 0 })).toMatchObject({ whole: false, rays: [null, null] });
    expect(annularFieldReference(state, { fieldAngleDeg: 1, stopSemiDiameterMm: 16 })?.whole).toBe(true);
    expect(
      traceCircularOffAxisBundle(request, [1, 8, 16, 24], computeOffAxisFieldGeometry(state, 0.25)!),
    ).not.toBeNull();
  });

  it("lands off-axis Gregorian samples at their terminal points", () => {
    const request = analysisRequestAt(buildLens(gregorianData), {});
    const state = request.preparedGeometry;
    const geometry = computeOffAxisFieldGeometry(state, 0.25)!;
    expect(geometry.imagePlaneZ).toBe(110);
    const bundle = traceCircularOffAxisBundle(request, [1, 8, 16, 24], geometry)!;
    expect(bundle.samples).toHaveLength(25);
    const reference = annularFieldReference(state, { fieldAngleDeg: 1 });
    if (!reference?.whole) throw new Error("Expected the authored Gregorian annular reference to land");
    const [upper, lower] = reference.rays;
    const lostUpperShift = (upper.hits?.at(-1)?.point[2] ?? 0) - state.imgZ;
    const lostLowerShift = (lower.hits?.at(-1)?.point[2] ?? 0) - state.imgZ;
    const shift = (lostUpperShift + lostLowerShift) / 2;
    const landings = [upper, lower].map((ray) => foldedImageLanding(state.traceGeometry, ray, shift));
    expect(landings.filter(Boolean)).toHaveLength(1);
    expect(reference.landAt(shift)).toBeNull();
    expect(bundle.chiefRay.landAt!(shift)).toBeNull();
    for (const sample of bundle.samples) {
      const ray = bundle.launch.rays[sample.sourceSampleIndex];
      if (ray.status !== "aimed") throw new Error("A surviving sample must have an aimed ray");
      const trace = traceEngineRay(state, ray, {
        checkSemiDiameter: true,
        stopSemiDiameter: bundle.launch.clipSemiDiameterMm,
      });
      expect(trace.reachedImagePlane).toBe(true);
      expect(
        Math.hypot(
          sample.imagePoint.x - trace.terminalPoint[0],
          sample.imagePoint.y - trace.terminalPoint[1],
          sample.imagePoint.z! - trace.terminalPoint[2],
        ),
      ).toBeLessThanOrEqual(1e-9);
    }
  });

  it("requires a whole annular reference before forming a Gregorian bundle", () => {
    const request = analysisRequestAt(buildLens(gregorianData), { currentPhysStopSD: 12, currentEPSD: 12 });
    const state = request.preparedGeometry;
    const geometry = computeOffAxisFieldGeometry(state, 0.25)!;
    const reference = annularFieldReference(state, { fieldAngleDeg: 1, stopSemiDiameterMm: 12 })!;
    expect(reference.partial).toBe(true);
    expect(reference.direction).toBeNull();
    expect(traceOffAxisChiefRay(request, geometry)).toBeNull();
    expect(traceCircularOffAxisBundle(request, [1, 8, 16, 24], geometry)).toBeNull();
  });

  it.each([gregorianData, maksutovData])(
    "keeps the authored fixture $key at f/4 with a whole small-field pair",
    (data) => {
      const lens = buildLens(data);
      const state = prepareRuntimeState(lens, 0, 0);
      expect(lens.EFL / (2 * lens.EP.epSD)).toBe(4);
      expect(lens.EP.epSD).toBe(lens.stopPhysSD);
      expect(foldedDesignPathForState(state)?.source).toBe("authored");
      for (const angle of [0, 0.5, 1]) {
        const reference = annularFieldReference(state, { fieldAngleDeg: angle });
        if (!reference?.whole) throw new Error("Expected both wide-open reference rays to land");
        for (const ray of reference.rays) expect(ray.terminalPoint[2]).toBe(lens.imagePlane.z);
      }
    },
  );

  it("checks the Maksutov secondary on entry and reflects only on return", () => {
    const lens = buildLens(maksutovData);
    const state = prepareRuntimeState(lens, 0, 0);
    const { SEC, SECB } = lens.labelIdx;
    expect(lens.opticalPath.surfaceLabels).toEqual(["MEN1", "MEN2", "SEC", "M1", "SEC"]);
    const { traceSlope } = prepareFoldedDesignPath(state)!;
    const core = traceSlope(8, 0);
    expect(core.hits.at(-1)).toMatchObject({ surfaceLabel: "SEC", clipReason: "inactive-side-block" });
    const grazing = traceSlope(10.046156, -Math.tan(Math.PI / 180));
    expect(grazing.reachedImagePlane).toBe(false);
    expect(grazing.hits.at(-1)).toMatchObject({ surfaceLabel: "SEC", clipReason: "inactive-side-block" });
    for (const fNumber of maksutovData.fstopSeries) {
      const stopSemiDiameter = lens.EFL / (2 * fNumber);
      const stopped = prepareFoldedDesignPath(state, { stopSemiDiameter })!;
      expect(stopped.classify(stopped.traceSlope(stopSemiDiameter, 0))).toBe("transmitted");
    }
    // Independent circle intersections and Snell refractions at ±ρ, in mm at z = 135.
    for (const [fieldAngleDeg, upper, lower] of [
      [0, -0.01241061341063, 0.01241061341064],
      [0.5, -0.88946131992545, -0.86498119078715],
      [1, -1.76615512724228, -1.74269843001714],
    ]) {
      const pair = annularFieldReference(state, { fieldAngleDeg });
      if (!pair?.whole) throw new Error("Expected both Maksutov rays");
      for (const [i, ray] of pair.rays.entries()) {
        const exit = ray.hits!.find((hit) => hit.surfaceLabel === "MEN2")!;
        const [, dy, dz] = exit.outgoingDirection!;
        for (const surface of [SEC, SECB]) {
          const incomingY = exit.point[1] + ((state.z[surface] - exit.point[2]) * dy) / dz;
          expect(Math.abs(incomingY)).toBeGreaterThan(lens.S[surface].sd);
        }
        const returning = ray.hits!.at(-1)!;
        expect(returning.surfaceIndex).toBe(SEC);
        expect(returning.radius).toBeLessThan(lens.S[SEC].sd);
        expect(ray.completedAuthoredOrder).toBe(true);
        expect(Math.abs(ray.terminalPoint[1] - [upper, lower][i])).toBeLessThanOrEqual(1e-9);
      }
    }
  });

  it("keeps the corrected Maksutov first-order focus on its authored image plane", () => {
    const L = buildLens(maksutovData);
    const { z } = doLayout(0, 0, L);
    const { MEN1, MEN2, M1, SEC } = L.labelIdx;
    const n = L.S[MEN1].nd;
    const u1 = (1 - n) / (L.S[MEN1].R * n);
    const h2 = 1 + (z[MEN2] - z[MEN1]) * u1;
    const u2 = n * u1 + (h2 * (n - 1)) / L.S[MEN2].R;
    const hPrimary = h2 + (z[M1] - z[MEN2]) * u2;
    const unfoldedSlope = u2 + (2 * hPrimary) / L.S[M1].R;
    const unfoldedFocus = -hPrimary / unfoldedSlope;
    expect(Math.abs(-1 / u2 - L.elements[0].fl!)).toBeLessThanOrEqual(1e-9);
    expect(L.elements[2].fl).toBe(-L.S[M1].R / 2);
    expect(Math.abs(-1 / unfoldedSlope - L.EFL)).toBeLessThanOrEqual(1e-9);
    expect(Math.abs(z[SEC] + unfoldedFocus - (z[M1] - z[SEC]) - L.imagePlane.z)).toBeLessThanOrEqual(1e-9);
  });

  it("builds the moving Nikon near-focus grid from focus-1 final legs at the view-focus sensor", () => {
    const lens = buildLens(CATALOG_CONSTRUCTION_FIXTURES["nikon-reflex-nikkor-500mm-f8-new"]);
    const focusT = 0.35;
    const at = (focus: number) => analysisRequestAt(lens, { focusT: focus });
    const view = at(focusT);
    const near = at(1);
    const state = near.preparedGeometry;
    expect(state.z).not.toEqual(view.preparedGeometry.z);
    const infinity = at(0);
    const conjugate = at(1 - focusT);
    const sensorZ =
      computeBestFocusZ(near) +
      conjugate.preparedGeometry.imgZ -
      infinity.preparedGeometry.imgZ +
      computeBestFocusZ(infinity) -
      computeBestFocusZ(conjugate);
    const tile = computeBokehPreviewPair(view).nearFocus!.fields[0];
    expect(tile.usable).toBe(true);
    const geometry = computeOffAxisFieldGeometry(state, 0)!;
    const bundle = traceCircularOffAxisBundle(near, BOKEH_CIRCULAR_PUPIL_RING_SAMPLES, geometry)!;
    const trace = prepareAimedPupilHitTrace(state, bundle.launch);
    const reference = annularFieldReference(state, {
      fieldAngleDeg: 0,
      stopSemiDiameterMm: near.aperture.stopSemiDiameterMm,
    });
    if (!reference?.whole) throw new Error("Expected the Nikon near-focus reference pair");
    // Prepared generalized reference rays always have their final encounter history.
    const [upper, lower] = reference.rays.map((ray) => finalLegPoint(ray, sensorZ));
    expect(tile.points).toHaveLength(bundle.samples.length);
    for (const [index, sample] of bundle.samples.entries()) {
      const aimed = bundle.launch.rays[sample.sourceSampleIndex];
      if (aimed.status !== "aimed") throw new Error("Expected an aimed near-focus sample");
      const [x, y] = finalLegPoint(trace(aimed), sensorZ);
      expect(
        Math.hypot(
          x - (upper[0] + lower[0]) / 2 - tile.points[index].sagittalOffset,
          y - (upper[1] + lower[1]) / 2 - tile.points[index].tangentialOffset,
        ),
      ).toBeLessThanOrEqual(1e-9);
    }
  });

  it("derives both spherical-blur profiles from the final legs of a returning beam", () => {
    const data = structuredClone(CATALOG_CONSTRUCTION_FIXTURES["reference-concentric-mirror-curved-focus"]);
    delete data.imageSurface;
    const request = analysisRequestAt(buildLens(data), {});
    const state = request.preparedGeometry;
    const blur = computeSphericalAberrationBlurCharacter(request, { bestFocusZ: state.imgZ, longitudinalSaMm: 1 });
    if (!blur || "unavailableReason" in blur) throw new Error("Expected front and rear blur profiles");
    const bundle = traceCircularOffAxisBundle(
      request,
      BOKEH_CIRCULAR_PUPIL_RING_SAMPLES,
      computeOffAxisFieldGeometry(state, 0)!,
    )!;
    const trace = prepareAimedPupilHitTrace(state, bundle.launch);
    for (const [side, sign] of [
      // This beam travels toward −z, so upstream (front) lies at larger z.
      ["frontDefocus", 1],
      ["rearDefocus", -1],
    ] as const) {
      const points = bundle.samples.map((sample) => {
        const aimed = bundle.launch.rays[sample.sourceSampleIndex];
        if (aimed.status !== "aimed") throw new Error("Expected an aimed spherical-blur sample");
        const [x, y] = finalLegPoint(trace(aimed), state.imgZ + sign * blur.defocusOffsetMm);
        return {
          index: sample.index,
          sagittalOffset: x,
          tangentialOffset: y,
          pupilRadius: sample.radiusFraction ?? 0,
          pupilAzimuth: sample.azimuthRad ?? 0,
          weight: sample.weight ?? 0,
        };
      });
      const sum = points.reduce((total, point) => total + point.weight, 0);
      const x = points.reduce((total, point) => total + point.sagittalOffset * point.weight, 0) / sum;
      const y = points.reduce((total, point) => total + point.tangentialOffset * point.weight, 0) / sum;
      const expected = buildBokehRadialProfile(points, x, y);
      const actual = blur[side].radialProfile;
      expect(actual.bins).toHaveLength(expected.bins.length);
      expect(Math.abs(actual.centerDensity - expected.centerDensity)).toBeLessThanOrEqual(1e-9);
      expect(Math.abs(actual.rimDensity - expected.rimDensity)).toBeLessThanOrEqual(1e-9);
      for (const [index, bin] of expected.bins.entries()) {
        for (const key of Object.keys(bin) as (keyof typeof bin)[]) {
          expect(Math.abs(actual.bins[index][key] - bin[key])).toBeLessThanOrEqual(1e-9);
        }
      }
    }
  });

  it.each([
    "reference-spherical-primary-mirror",
    "reference-concentric-mirror-curved-focus",
    "reference-mangin-second-surface-mirror",
  ])("solves clear-stop longitudinal field and chromatic focus on %s", (key) => {
    const request = analysisRequestAt(buildLens(CATALOG_CONSTRUCTION_FIXTURES[key]), {});
    const result = computeFieldCurvatureBundle(request);
    expect(result.fieldCurvature?.reference).toBe("folded-parabasal");
    expect(result.fieldCurvature?.curveFields.at(-1)?.usable).toBe(true);
    expect(result.chromaticFieldCurvature?.reference).toBe("folded-parabasal");
    expect(computeFieldCurvature(request)).toEqual(result.fieldCurvature);
    expect(computeFieldCurvature(request, true)).toEqual(result.chromaticFieldCurvature);
    expect(summarizeChromaticFieldFocus(result.chromaticFieldCurvature)?.edgeFocusSpreadMm).toBeTypeOf("number");
  });

  it.each(["reference-folded-diffractive-plate", "reference-annular-ring-blocker"])(
    "withholds longitudinal field and chromatic focus on %s",
    (key) => {
      const request = analysisRequestAt(buildLens(CATALOG_CONSTRUCTION_FIXTURES[key]), {});
      const result = computeFieldCurvatureBundle(request);
      expect(result).toEqual({ fieldCurvature: null, chromaticFieldCurvature: null });
      expect(computeFieldCurvature(request)).toBeNull();
      expect(computeFieldCurvature(request, true)).toBeNull();
      expect(summarizeChromaticFieldFocus(result.chromaticFieldCurvature)).toBeNull();
    },
  );

  it("preserves the sequential Planar's off-axis bundle", () => {
    const request = analysisRequestAt(buildLens(planarData), {});
    const geometry = computeOffAxisFieldGeometry(request.preparedGeometry, 0.75)!;
    const bundle = traceCircularOffAxisBundle(request, [1, 8, 16, 24], geometry)!;
    expect(bundle).toMatchObject({
      validSampleCount: 20,
      clippedSampleCount: 23,
      blockedSampleCount: 6,
      unaimedSampleCount: 0,
      obstructedSampleCount: 0,
      straySampleCount: 0,
      chiefRay: { imagePoint: { x: 0, y: -17.336667746022435 } },
    });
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

  it("ends an undeclared field at the first blocked interval even when the same ray passes farther out", () => {
    const data = structuredClone(ringBlockerData);
    delete data.projection;
    data.surfaces = data.surfaces.map((surface) =>
      surface.label === "STO" ? surface : { ...surface, innerSd: 3, sd: 3.2 },
    );
    expect(validateLensData(data)).toEqual([]);
    const L = buildLens(data);
    const state = prepareRuntimeState(L, 0, 0);
    const path = prepareFoldedDesignPath(state)!;
    const rayStatus = (angle: number) => {
      const { uField } = projectionLaunchSlopeForField({ projection: state.lens.projection.config }, angle);
      return path.classify(path.traceSlope(0, uField));
    };
    expect(rayStatus(5.96)).toBe("transmitted");
    expect(rayStatus(7)).toBe("obstructed");
    expect(rayStatus(7.45)).toBe("transmitted");
    const firstRingEdgeDeg = (Math.atan(3 / 25) * 180) / Math.PI;
    expect(computeFieldGeometry(state).halfFieldDeg).toBeCloseTo(firstRingEdgeDeg, 6);
    expect(computeAnalysisFieldGeometryAtState(0, 0, L).halfFieldDeg).toBeCloseTo(firstRingEdgeDeg, 6);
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

describe("folded moving-state fixture", () => {
  const focusStates = [0, 0.5, 1];

  function movingLens(mode: "sequential" | "auto") {
    const data = LENS_CATALOG["reference-cassegrain-moving-focus"];
    if (!data) throw new Error("Expected the hidden moving-focus Cassegrain prescription");
    return buildLens(
      mode === "sequential"
        ? data
        : { ...data, opticalPath: { ...data.opticalPath, mode: "auto", surfaceOrder: ["STO"] } },
    );
  }

  it.each(["sequential", "auto"] as const)("clips the %s rays at the obstruction and stop boundaries", (mode) => {
    const L = movingLens(mode);
    const state = prepareRuntimeState(L, 0, 0);
    const wideOpen = prepareFoldedDesignPath(state)!;
    for (const height of [4, 5.99]) {
      expect
        .soft(wideOpen.classify(wideOpen.traceSlope(height, 0)), `on-axis launch at ${height} mm`)
        .toBe("obstructed");
    }
    expect(wideOpen.classify(wideOpen.traceSlope(6.01, 0))).toBe("transmitted");

    const reducedStop = prepareFoldedDesignPath(state, { stopSemiDiameter: 12.25 })!;
    const rimRay = reducedStop.traceSlope(12.49, 0);
    expect.soft(reducedStop.classify(rimRay)).toBe("vignetted");
    expect.soft(rimRay.hits.at(-1)).toMatchObject({ surfaceIndex: L.stopIdx, clipReason: "semi-diameter" });

    // This ray clears the stop's inner rim but slopes inward into the back of the secondary.
    const { uField } = projectionLaunchSlopeForField(L, 0.5);
    const grazingRay = wideOpen.traceSlope(6.05, uField);
    expect.soft(wideOpen.classify(grazingRay)).toBe("obstructed");
    expect(grazingRay.hits.at(-1)).toMatchObject({ surfaceIndex: L.labelIdx.SEC, clipReason: "inactive-side-block" });
  });

  it.each(["sequential", "auto"] as const)("excludes the obstruction from the %s f/8 Bokeh pupil", (mode) => {
    const L = movingLens(mode);
    const request = analysisRequestAt(L, {});
    const tile = computeBokehPreviewPair(request).infinity?.fields[0];
    expect(tile?.usable).toBe(true);
    const pupil = tile!.pupilFootprint;
    const minimumLaunchRadiusMm = Math.min(...pupil.samples.map((sample) => sample.pupilRadius * L.stopPhysSD));
    expect(minimumLaunchRadiusMm).toBeGreaterThanOrEqual(6);
  });

  it.each(["sequential", "auto"] as const)("holds the %s design path across moving focus states", (mode) => {
    const L = movingLens(mode);
    for (const focusT of focusStates) {
      const state = prepareRuntimeState(L, focusT, 0);
      const design = foldedDesignPathForState(state);
      expect(design?.source).toBe(mode === "auto" ? "scan" : "authored");
      expect(design?.encounters).toEqual([
        { face: L.labelIdx.STO, interaction: "refract", side: "front", enteredIndex: 1 },
        { face: L.labelIdx.M1, interaction: "reflect", side: "front", enteredIndex: 1 },
        { face: L.labelIdx.SEC, interaction: "reflect", side: "rear", enteredIndex: 1 },
      ]);
      const wideOpen = prepareFoldedDesignPath(state)!;
      const { blockedSemiDiameterMm, stopSemiDiameterMm } = annularStopZoneForState(state)!;
      expect(wideOpen.classify(wideOpen.traceSlope(0, 0))).toBe("obstructed");
      for (const height of [blockedSemiDiameterMm + 0.01, stopSemiDiameterMm - 0.01]) {
        expect(wideOpen.classify(wideOpen.traceSlope(height, 0))).toBe("transmitted");
      }
      for (const stopScale of [0.98, 1, 1.02]) {
        const stopSemiDiameterMm = L.stopPhysSD * stopScale;
        const request = { fieldAngleDeg: 0, stopSemiDiameterMm };
        const context = `${mode}, focusT=${focusT}, stop scale=${stopScale}`;
        const reference = annularFieldReference(state, request, design ?? undefined);
        expect(reference?.whole, context).toBe(true);
        for (const ray of reference!.rays) {
          expect(ray?.reachedImagePlane, context).toBe(true);
        }
        const zone = annularStopZoneForState(state, stopSemiDiameterMm)!;
        const path = prepareFoldedDesignPath(state, { stopSemiDiameter: stopSemiDiameterMm })!;
        for (const side of [-1, 1]) {
          for (const yOffset of [-0.15, 0, 0.15]) {
            const ray = path.traceSlope(side * zone.referenceHeightMm + yOffset, 0);
            expect(ray.reachedImagePlane, context).toBe(true);
            expect(path.classify(ray), context).toBe("transmitted");
          }
        }
      }
    }
  });

  it.each(["sequential", "auto"] as const)(
    "moves the %s secondary by the authored travel and agrees with runtime layout",
    (mode) => {
      const L = movingLens(mode);
      const far = prepareRuntimeState(L, 0, 0);
      const near = prepareRuntimeState(L, 1, 0);
      const [farGap, nearGap] = L.source.gaps.find((gap) => gap.surface === "STO")!.values[0];
      const travel = nearGap - farGap;
      expect(travel).toBeLessThan(0);
      expect(Math.abs(near.surfaces[L.stopIdx].d - far.surfaces[L.stopIdx].d - travel)).toBeLessThanOrEqual(1e-9);
      for (const index of [L.labelIdx.SEC, L.labelIdx.SECB]) {
        expect(Math.abs(near.z[index] - far.z[index] - travel)).toBeLessThanOrEqual(1e-9);
      }
      for (const focusT of focusStates) {
        const state = prepareRuntimeState(L, focusT, 0);
        const runtime = doRuntimeLayout(focusT, 0, L);
        state.z.forEach((z, i) => expect(Math.abs(z - runtime.z[i])).toBeLessThanOrEqual(1e-9));
        expect(Math.abs(state.imgZ - runtime.imgZ)).toBeLessThanOrEqual(1e-9);
        expect(Math.abs(state.imgZ - far.imgZ)).toBeLessThanOrEqual(1e-9);
        expect(Math.abs(state.z[L.labelIdx.M1] - far.z[L.labelIdx.M1])).toBeLessThanOrEqual(1e-9);
      }
    },
  );

  it.each(["sequential", "auto"] as const)("focuses %s annulus rays at infinity and at the near object", (mode) => {
    const L = movingLens(mode);
    const far = prepareRuntimeState(L, 0, 0);
    const near = prepareRuntimeState(L, 1, 0);
    const farReference = annularFieldReference(far, { fieldAngleDeg: 0 });
    expect(farReference?.whole).toBe(true);
    const nearZone = annularStopZoneForState(near)!;
    const design = foldedDesignPathForState(near)!;
    // closeFocusM is measured from the axial object to the fixed image plane, toward +z.
    const objectZ = near.imgZ - L.closeFocusM * 1000;
    const stopDistance = near.z[L.stopIdx] - objectZ;
    const nearRays = [-1, 1].map((side) =>
      traceGeneralized(
        near.traceGeometry,
        { origin: [0, 0, objectZ], direction: [0, side * nearZone.referenceHeightMm, stopDistance] },
        { capture: "hits", checkSemiDiameter: true, stopOnClip: true, stopSemiDiameter: L.stopPhysSD },
      ),
    );
    for (const ray of nearRays) expect(design.classify(ray)).toBe("transmitted");
    for (const ray of [...farReference!.rays, ...nearRays]) {
      expect(ray?.reachedImagePlane).toBe(true);
      const [, y, z] = ray!.terminalPoint;
      const [, dy, dz] = ray!.terminalDirection;
      expect(dz).toBeGreaterThan(0);
      // Reconstruct the axial crossing from each final leg, since the mean of the pair lands on axis even in defocus.
      const crossingZ = z - (y * dz) / dy;
      expect(Math.abs(crossingZ - far.imgZ)).toBeLessThanOrEqual(0.02);
    }
  });
});

describe("exit-pupil marker at an obstructed stop", () => {
  it("puts the pupil at the concentric stop and matches the reflected annulus cone", () => {
    const L = obstructedConcentricMirror();
    const geometry = computeAnalysisFieldGeometryAtState(0, 0, L);
    const mirrorRadius = 200;
    const stopRadius = 30;
    const blockerRadius = 6;
    const rho = ((2 / 3) * (stopRadius ** 3 - blockerRadius ** 3)) / (stopRadius ** 2 - blockerRadius ** 2);
    const angleRad = (geometry.halfFieldDeg * 0.01 * Math.PI) / 180;
    const [dy, dz] = [-Math.sin(angleRad), Math.cos(angleRad)];
    function reflectedHeightAtStop(stopHeight: number): number {
      // The stop is on the sphere's centre plane. Use the forward root of the line–sphere intersection.
      const along = stopHeight * dy;
      const distance = -along + Math.sqrt(along ** 2 + mirrorRadius ** 2 - stopHeight ** 2);
      const hitY = stopHeight + distance * dy;
      const hitZ = distance * dz;
      const [outY, outZ] = reflectYz(dy, dz, hitY / mirrorRadius, hitZ / mirrorRadius);
      return hitY - (hitZ * outY) / outZ;
    }
    const expectedRadius =
      (Math.abs(reflectedHeightAtStop(rho) - reflectedHeightAtStop(-rho)) / 2) * (stopRadius / rho);
    const pupil = annularExitPupilAtState(0, 0, L);

    expect(pupil).not.toBeNull();
    expect(Math.abs(pupil!.zMm), `pupil z: ${pupil!.zMm} mm`).toBeLessThanOrEqual(1e-6);
    expect(
      Math.abs(pupil!.radiusMm - expectedRadius),
      `pupil radius: ${pupil!.radiusMm} mm, closed-form radius: ${expectedRadius} mm`,
    ).toBeLessThanOrEqual(1e-6);
  });
});

describe("classification after departing the design prefix", () => {
  const state = prepareRuntimeState(buildLens(mirrorData), 0, 0);
  const path = prepareFoldedDesignPath(state)!;

  it("keeps an unresolved intersection on the design prefix failed", () => {
    const designRay = path.traceSlope(10, 0);
    expect(path.classify(designRay)).toBe("transmitted");
    const trace = traceGeneralized(
      {
        ...state.traceGeometry,
        pathPlan: { ...state.traceGeometry.pathPlan, mode: "sequential", surfaceOrder: [0, 0] },
      },
      { origin: [0, 10, -1], direction: [0, 0, 1] },
      { capture: "hits" },
    );
    expect(trace.failureReason).toBe("noBracket");
    const prefix = path.encountersFor(trace);
    expect(prefix).toHaveLength(1);
    expect(prefix).toEqual(path.encounters.slice(0, prefix.length));
    expect(path.classify(trace)).toBe("failed");
  });

  it.each(["maxInteractions", "noBracket", "nonPropagatingDiffractionOrder", "totalInternalReflection", null] as const)(
    "keeps an extra physical encounter off-path when termination is %s",
    (failureReason) => {
      const designRay = path.traceSlope(10, 0);
      const trace: EngineTraceResult<"hits"> = {
        ...designRay,
        hits: [...designRay.hits, ...designRay.hits.slice(-1)],
        reachedImagePlane: false,
        status: failureReason ? "failed" : "ok",
        failureReason,
      };
      expect(path.encountersFor(trace)).toHaveLength(path.encounters.length + 1);
      expect(path.classify(trace)).toBe("stray-path");
    },
  );

  it("counts a completed loop-ending reflection as the first off-path encounter", () => {
    const data = structuredClone<LensDataV2Input>(CassegrainRaw);
    const [, secondary, secondaryBack, primary] = data.surfaces;
    const stationaryRadius = (30 * Math.sqrt(1450)) / 48;
    primary.R = "flat";
    secondary.R = 130;
    secondary.asphere = { K: -1, A4: -1 / (4 * 130 * stationaryRadius ** 2) };
    secondary.interaction = { ...secondary.interaction, type: "reflect", inactiveSide: "ignore" };
    secondary.sd = secondaryBack.sd = 30;
    secondary.d = 3;
    secondaryBack.d = 62;

    expect(validateCanonicalLens(canonicalInput(data))).toEqual([]);
    const lens = buildLens(data);
    const request = analysisRequestAt(lens, { currentEPSD: lens.EP.epSD, currentPhysStopSD: lens.stopPhysSD });
    const design = prepareFoldedDesignPath(request.preparedGeometry)!;
    const ray = design.traceSlope(stationaryRadius, 0);
    expect(ray.failureReason).toBe("loopDetected");
    expect(ray.hits.map((hit) => hit.surfaceLabel)).toEqual(["M1", "SEC", "M1"]);
    expect(ray.hits.at(-1)).toMatchObject({ clipped: true, clipReason: "loop-detected" });
    expect(design.encountersFor(ray).slice(0, 2)).toEqual(design.encounters);
    expect(design.classify(ray)).toBe("stray-path");

    const field = computeVignettingField(request, 0, 48);
    expect(field).toMatchObject({
      sampleCount: 1804,
      transmittedCount: 416,
      unaimedCount: 0,
      failedCount: 0,
      unavailableReason: null,
      designBeam: { offPathCount: 924, vignettedCount: 464, obstructedCount: 0, unresolvedNeighbourCount: 0 },
    });
    const loopCells = field.cells.filter(
      ({ cell }) => Math.abs(Math.hypot(cell.xFraction, cell.yFraction) * 30 - stationaryRadius) < 1e-10,
    );
    expect(loopCells).toHaveLength(24);
    expect(loopCells.every(({ rayClass }) => rayClass === "stray-path")).toBe(true);
  });
});
