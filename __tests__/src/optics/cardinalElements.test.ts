import { runtimeFixtureView } from "./constructionFixtures.js";
import { CATALOG_CONSTRUCTION_FIXTURES } from "./constructionFixtures.js";
import { registerRuntimeFixture } from "./testLensFixtures.js";
import { describe, expect, it } from "vitest";
import { buildFixtureLens as buildLens } from "./constructionFixtures.js";
import { computeCardinalElements } from "../../../src/optics/analysis/summary/cardinals.js";
import { analysisRequestForLens } from "./testLensFixtures.js";
import { thickLensFocalLength } from "../../../src/optics/first-order/thickLens.js";
import { doLayoutForRuntimeLens as doLayout } from "../../../src/optics/state/runtimeAdapters.js";
import type { RuntimeLens, SurfaceData } from "../../../src/types/optics.js";

function cardinalsFor(L: RuntimeLens, focusT = 0, zoomT = 0) {
  const layout = doLayout(focusT, zoomT, L);
  return computeCardinalElements(analysisRequestForLens(L, focusT, zoomT, 0), {
    zPos: layout.z,
    imagePlaneZ: layout.imgZ,
  });
}

function minimalCardinalLens(surfaces: SurfaceData[]): RuntimeLens {
  const imageZ = surfaces.reduce((sum, surface) => sum + surface.d, 0);
  return registerRuntimeFixture({
    ...runtimeFixtureView({
      key: "cardinal-fixture",
      name: "Cardinal fixture",
      closeFocusM: 0.5,
      focusStep: 0.004,
      maxFstop: 16,
      apertureStep: 0.004,
      fstopSeries: [2, 2.8, 4, 5.6, 8, 11, 16],
      elements: [],
      surfaces,
      svgW: 800,
      svgH: 400,
      scFill: 0.55,
      yScFill: 0.55,
      maxRimAngleDeg: 64,
      gapSagFrac: 0.9,
      maxAspectRatio: 1.6,
      rayFractions: [-0.5, 0, 0.5],
      rayLeadFrac: 0.35,
      offAxisFieldFrac: 0.6,
      offAxisFractions: [-0.5, 0, 0.5],
      nominalFno: 2,
    }),
    S: surfaces,
    N: surfaces.length,
    ES: [],
    elements: [],
    asphByIdx: {},
    varByIdx: {},
    vdByIdx: {},
    spectralByIdx: {},
    indexByIdx: {},
    varLabels: [],
    groups: [],
    doublets: [],
    perspectiveControl: null,
    aberrationControl: null,
    projection: { kind: "rectilinear" },
    opticalPath: { mode: "sequential", surfaceOrder: null, surfaceLabels: null, maxInteractions: surfaces.length + 1 },
    imagePlane: { z: imageZ, y: 0, normal: { z: 1, y: 0 }, label: "IMG" },
    isFoldedOptics: false,
    stopIdx: 0,
    stopPhysSD: surfaces[0]?.sd ?? 1,
    isZoom: false,
    zoomPositions: null,
    zoomLabels: null,
    zoomStep: 0.01,
    rayFractions: [-0.5, 0, 0.5],
    offAxisFractions: [-0.5, 0, 0.5],
    offAxisFieldFrac: 0.6,
  } as unknown as RuntimeLens);
}

describe("request cardinals", () => {
  it("computes the full same-index cardinal set and marks H/N coincidence", () => {
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES["nokton-50f1"]);
    const result = cardinalsFor(L);

    expect(result).not.toBeNull();
    expect(result!.objectIndex).toBe(1);
    expect(result!.imageIndex).toBeCloseTo(1, 12);
    expect(result!.nodalPrincipalCoincident).toBe(true);
    expect(result!.points.frontNodal.z).toBeCloseTo(result!.points.frontPrincipal.z, 8);
    expect(result!.points.rearNodal.z).toBeCloseTo(result!.points.rearPrincipal.z, 8);
    expect(result!.distances.efl.valueMm).toBeCloseTo(L.EFL, 8);
  });

  it("preserves camera surface and image-plane overrides independently", () => {
    const L = minimalCardinalLens([
      { label: "1", R: 50, d: 5, nd: 1.5, elemId: 1, sd: 10 },
      { label: "2", R: -50, d: 80, nd: 1, elemId: 0, sd: 10 },
    ]);
    const request = analysisRequestForLens(L);
    const intrinsic = computeCardinalElements(request)!;
    const camera = computeCardinalElements(request, {
      zPos: request.preparedGeometry.z.map((z) => z - 7),
      imagePlaneZ: 123,
    })!;
    expect(camera.imagePlaneZ).toBe(123);
    expect(camera.frontVertexZ).toBe(intrinsic.frontVertexZ - 7);
    expect(camera.rearVertexZ).toBe(intrinsic.rearVertexZ - 7);
    expect(camera.points.rearFocal.z).toBe(intrinsic.points.rearFocal.z - 7);
    expect(camera.distances.totalTrack.valueMm).toBe(123 - camera.frontVertexZ);
    expect(request.preparedGeometry.imgZ).toBe(intrinsic.imagePlaneZ);
  });

  it("computes nodal points independently when image-side index differs", () => {
    const L = minimalCardinalLens([{ label: "1", R: 100, d: 0, nd: 1.5, elemId: 1, sd: 10 }]);

    const result = computeCardinalElements(analysisRequestForLens(L, 0, 0, 0), { zPos: [0], imagePlaneZ: 20 });

    expect(result).not.toBeNull();
    expect(result!.imageIndex).toBeCloseTo(1.5, 12);
    expect(result!.nodalPrincipalCoincident).toBe(false);
    expect(result!.points.frontPrincipal.z).toBeCloseTo(0, 10);
    expect(result!.points.rearPrincipal.z).toBeCloseTo(0, 10);
    expect(result!.points.frontNodal.z).toBeCloseTo(100, 10);
    expect(result!.points.rearNodal.z).toBeCloseTo(100, 10);
    expect(result!.distances.efl.valueMm).toBeCloseTo(300, 10);
  });

  it("reports signed axial distances with explicit endpoints", () => {
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES["nokton-50f1"]);
    const result = cardinalsFor(L)!;

    expect(result.distances.bfd.valueMm).toBeCloseTo(result.points.rearFocal.z - result.rearVertexZ, 10);
    expect(result.distances.ffd.valueMm).toBeCloseTo(result.frontVertexZ - result.points.frontFocal.z, 10);
    expect(result.distances.hiatus.valueMm).toBeCloseTo(
      result.points.frontPrincipal.z - result.points.rearPrincipal.z,
      10,
    );
    expect(result.distances.totalTrack.valueMm).toBeCloseTo(result.imagePlaneZ - result.frontVertexZ, 10);
  });

  it("updates with current focus state for variable-gap lenses", () => {
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES["sony-fe-90mm-f2p8-macro"]);
    const infinity = cardinalsFor(L, 0, 0)!;
    const close = cardinalsFor(L, 1, 0)!;

    expect(close.distances.efl.valueMm).not.toBeCloseTo(infinity.distances.efl.valueMm, 3);
    expect(close.points.rearPrincipal.z).not.toBeCloseTo(infinity.points.rearPrincipal.z, 3);
  });

  it("computes reflective cardinal elements for an axial folded primary mirror", () => {
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES["reference-spherical-primary-mirror"]);
    const result = cardinalsFor(L);

    expect(result).not.toBeNull();
    expect(result!.points.rearFocal.z).toBeCloseTo(L.imagePlane.z, 8);
    expect(Math.abs(result!.distances.efl.valueMm)).toBeCloseTo(L.EFL, 8);
    expect(result!.distances.efl.valueMm).toBeLessThan(0);
    /* One mirror's principal planes both sit at its vertex; the front plane needs the reflection's det = -1. */
    const vertexZ = doLayout(0, 0, L).z[L.labelIdx.M1];
    expect(result!.points.frontPrincipal.z).toBeCloseTo(vertexZ, 8);
    expect(result!.points.rearPrincipal.z).toBeCloseTo(vertexZ, 8);
  });

  it("infers the auto folded Cassegrain order and matches its closed-form focal geometry", () => {
    /* With no surfaceOrder, cardinals must discover the reflective hit order by real-ray sampling; central samples
     * are blocked by the secondary, so the search has to walk out to the annular pupil. A flat secondary leaves the
     * primary's f = |R|/2 (the authored L.EFL) unchanged, the second reflection restores a positive EFL, and F' folds
     * to 2·z_SEC − z_F1. Flat + spherical paraxial power is exact, so only float rounding is tolerated. */
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES["reference-cassegrain-back-focus"]);
    const layout = doLayout(0, 0, L);
    const primaryFocusZ = layout.z[L.labelIdx.M1] + L.S[L.labelIdx.M1].R / 2;
    const result = cardinalsFor(L);

    expect(L.opticalPath.mode).toBe("auto");
    expect(L.opticalPath.surfaceOrder).toBeNull();
    expect(result).not.toBeNull();
    expect(result!.distances.efl.valueMm).toBeCloseTo(L.EFL, 8);
    expect(result!.points.rearFocal.z).toBeCloseTo(2 * layout.z[L.labelIdx.SEC] - primaryFocusZ, 8);
  });

  it("reports the closed-form Gregorian first order through an explicit folded surface order", () => {
    /* The concave secondary sits s beyond the primary focus and relays it to s' = 1 / (1/f2 - 1/s); the intermediate
     * real image makes the system EFL -f1·s'/s (an erect final image). Paraxial power is exact for spherical mirrors. */
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES["reference-gregorian-secondary"]);
    const layout = doLayout(0, 0, L);
    const f1 = Math.abs(L.S[L.labelIdx.M1].R) / 2;
    const f2 = Math.abs(L.S[L.labelIdx.SEC].R) / 2;
    const secondaryZ = layout.z[L.labelIdx.SEC];
    const s = layout.z[L.labelIdx.M1] - f1 - secondaryZ;
    const sPrime = 1 / (1 / f2 - 1 / s);
    const result = cardinalsFor(L);

    expect(L.opticalPath.surfaceOrder).toEqual([L.labelIdx.M1, L.labelIdx.SEC]);
    expect(result).not.toBeNull();
    expect(result!.distances.efl.valueMm).toBeCloseTo((-f1 * sPrime) / s, 8);
    expect(result!.points.rearFocal.z).toBeCloseTo(secondaryZ + sPrime, 8);
    // The fixture is authored so that relay lands on its image plane with |EFL| equal to the design focal length.
    expect(result!.points.rearFocal.z).toBeCloseTo(L.imagePlane.z, 8);
    expect(Math.abs(result!.distances.efl.valueMm)).toBeCloseTo(L.EFL, 8);
  });

  it.each([
    { focusT: 0, efl: 200, bfd: 80 },
    { focusT: 1, efl: 196.02782128440887, bfd: 76.8222570275271 },
  ])("follows the two physical reflections of the moving Cassegrain at focus $focusT", ({ focusT, efl, bfd }) => {
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES["reference-cassegrain-moving-focus"]);
    const result = cardinalsFor(L, focusT);

    /* The primary's f1 = 100 mm reduces a unit parallel ray's height at the
     * secondary to A = 1 - d/100. The convex secondary (|R| = 160 mm) gives
     * outgoing slope C = -1/100 + A/80, so EFL = -1/C and BFD = -A/C.
     * The mirror separation d goes from 60 to 60.810533666 mm. */
    expect(result).not.toBeNull();
    expect.soft(Math.abs(result!.distances.efl.valueMm - efl)).toBeLessThanOrEqual(1e-6);
    expect(Math.abs(result!.distances.bfd.valueMm - bfd)).toBeLessThanOrEqual(1e-6);
  });

  it.each([
    { key: "reference-cassegrain-back-focus", efl: 100, bfd: 35 },
    { key: "reference-concentric-mirror-curved-focus", efl: -100, bfd: -100 },
    { key: "reference-gregorian-secondary", efl: -100, bfd: 120 },
    { key: "reference-spherical-primary-mirror", efl: -100, bfd: -100 },
  ])("preserves signed first-order distances for $key", ({ key, efl, bfd }) => {
    const result = cardinalsFor(buildLens(CATALOG_CONSTRUCTION_FIXTURES[key]));

    expect(result).not.toBeNull();
    expect(Math.abs(result!.distances.efl.valueMm - efl)).toBeLessThanOrEqual(1e-9);
    expect(Math.abs(result!.distances.bfd.valueMm - bfd)).toBeLessThanOrEqual(1e-9);
  });

  it.each(["reference-annular-obscured-mirror", "reference-maksutov-cassegrain-meniscus"])(
    "keeps folded cardinals unavailable for %s",
    (key) => {
      expect(cardinalsFor(buildLens(CATALOG_CONSTRUCTION_FIXTURES[key]))).toBeNull();
    },
  );

  it("keeps auto-ordered folded cardinals consistent with the lens EFL across the catalog", () => {
    /* Auto-mode lenses without a surfaceOrder (production catadioptrics included) all run the sampled hit-order
     * inference. It must never throw, and any EFL it yields must match L.EFL — for folded lenses the authored
     * focalLengthDesign that sizes the nominal pupil — within 1%: looser than patent focal-length rounding, far
     * tighter than a dropped curved reflection or a wrong hit order. */
    const swept: string[] = [];
    const offenders: string[] = [];
    let compared = 0;
    for (const [key, data] of Object.entries(CATALOG_CONSTRUCTION_FIXTURES)) {
      if (data.opticalPath?.mode !== "auto" || data.opticalPath.surfaceOrder?.length) continue;
      swept.push(key);
      try {
        const L = buildLens(data);
        const efl = cardinalsFor(L)?.distances.efl.valueMm;
        if (efl === undefined) continue;
        compared++;
        if (!Number.isFinite(efl) || Math.abs(Math.abs(efl) / L.EFL - 1) > 0.01) {
          offenders.push(`${key}: cardinal EFL ${efl} vs L.EFL ${L.EFL}`);
        }
      } catch (error) {
        offenders.push(`${key}: threw ${error instanceof Error ? error.message : String(error)}`);
      }
    }

    expect(swept.length).toBeGreaterThan(0);
    expect(compared).toBeGreaterThan(0);
    expect(offenders).toEqual([]);
  });

  it("keeps tilted image-plane folded systems out of first-order cardinal reporting", () => {
    const L = buildLens(CATALOG_CONSTRUCTION_FIXTURES["reference-newtonian-side-focus"]);

    expect(cardinalsFor(L)).toBeNull();
  });

  it("returns null for afocal or zero-power systems", () => {
    const L = minimalCardinalLens([{ label: "1", R: 1e15, d: 0, nd: 1, elemId: 0, sd: 10 }]);

    expect(computeCardinalElements(analysisRequestForLens(L, 0, 0, 0), { zPos: [0], imagePlaneZ: 10 })).toBeNull();
  });

  describe("thickLensFocalLength", () => {
    it("computes the focal length of a known thick biconvex lens in air", () => {
      // Known symmetric biconvex lens: R1 = 100 mm, R2 = -100 mm, d = 10 mm, n = 1.5 in air.
      // phi1 = (1.5 - 1) / 100 = 0.005 mm^-1
      // phi2 = (1 - 1.5) / -100 = 0.005 mm^-1
      // phi = 0.005 + 0.005 - (10 / 1.5) * 0.005 * 0.005 = 0.01 - 1/6000 = 59 / 6000 mm^-1
      // f = 6000 / 59 = 101.694915... mm (vs thin-lens f = 100 mm)
      const f = thickLensFocalLength(100, -100, 10, 1.5);
      expect(f).toBeCloseTo(6000 / 59, 10);
    });

    it("evaluates plano-convex lenses and flat plates", () => {
      // Plano-convex with flat rear: R1 = 100, R2 = "flat", d = 10, n = 1.5 -> f = 100 / (1.5 - 1) = 200 mm
      expect(thickLensFocalLength(100, "flat", 10, 1.5)).toBeCloseTo(200, 10);
      // Plano-convex with flat front: R1 = "flat", R2 = -100, d = 10, n = 1.5 -> f = 200 mm
      expect(thickLensFocalLength("flat", -100, 10, 1.5)).toBeCloseTo(200, 10);
      // Plane-parallel plate: R1 = "flat", R2 = "flat" -> f = Infinity
      expect(thickLensFocalLength("flat", "flat", 10, 1.5)).toBe(Infinity);
    });
  });
});
