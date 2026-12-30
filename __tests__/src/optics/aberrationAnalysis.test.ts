import { CATALOG_CONSTRUCTION_FIXTURES, constructionFixtureData } from "./constructionFixtures.js";
import { buildCurvedImageLens } from "./testLensFixtures.js";
import { analysisRequestForLens } from "./testLensFixtures.js";
import { analysisRequestAt } from "./testLensFixtures.js";
import { registerRuntimeFixture } from "./testLensFixtures.js";
import * as axial from "../../../src/optics/analysis/aberration/shared.js";
import { describe, it, expect, vi, onTestFinished } from "vitest";
import {
  COMA_PREVIEW_CIRCULAR_PUPIL_RING_SAMPLES,
  COMA_PREVIEW_FIELD_FRACTIONS,
  COMA_PREVIEW_POINT_CLOUD_SAMPLE_COUNT,
  FIELD_CURVATURE_CURVE_FIELD_FRACTIONS,
  FIELD_CURVATURE_FIELD_FRACTIONS,
  MERIDIONAL_COMA_SAMPLE_COUNT,
  NEAR_AXIS_REAL_FRAC,
} from "../../../src/optics/analysis/aberration/types.js";
import {
  computeComaPointCloudPreview,
  computeComaPreview,
  computeComaAnalysis,
  computeMeridionalComa,
  computeSagittalComa,
} from "../../../src/optics/analysis/aberration/coma.js";
import {
  computeFieldCurvature,
  computeFieldCurvatureBundle,
} from "../../../src/optics/analysis/aberration/fieldCurvature.js";
import {
  computeSphericalAberration,
  computeSphericalAberrationBlurCharacter,
  computeSAProfile,
} from "../../../src/optics/analysis/aberration/spherical.js";
import {
  bestFocusPlaneForDirection,
  computeOffAxisFieldGeometryScalar,
  computeOffAxisFieldGeometry,
  traceOffAxisChiefRay,
  traceCircularOffAxisBundle,
  traceOrthogonalOffAxisBundle,
} from "../../../src/optics/analysis/aberration/offAxis.js";
import { analysisSectionAvailability } from "../../../src/optics/analysis/analysisMovementSupport.js";
import { annularFieldReference } from "../../../src/optics/field/annularFieldReference.js";
import { annularReferenceImageHeight } from "../../../src/optics/field/imageHeight.js";
import { foldedDesignPathForState } from "../../../src/optics/field/geometry.js";
import { prepareAimedPupilHitTrace, prepareAimedPupilLaunch } from "../../../src/optics/analysis/pupils/aimedPupil.js";
import { computeAnalysisFieldGeometryAtState, entrancePupilAtState } from "../../../src/optics/state/fieldAdapters.js";
import {
  doLayoutForRuntimeLens as doLayout,
  epAtZoomClamped as epAtZoom,
} from "../../../src/optics/state/runtimeAdapters.js";
import { traceChiefRelativeSkewRay } from "../../../src/optics/trace/chiefRelative.js";
import { traceEngineRay, traceRay } from "../../../src/optics/trace/rayAdapters.js";
import ApoLantharRaw from "../../../src/lens-data/voigtlander/VoigtlanderApoLanthar50f2.data.js";
import Sonnar50f15Raw from "../../../src/lens-data/carl-zeiss-jena/ZeissSonnar50f15.data.js";
import NikonAF28f14DRaw from "../../../src/lens-data/nikon/NikonAF28f14D.data.js";
import type { RuntimeLens, LensData } from "../../../src/types/optics.js";
import type { OffAxisFieldGeometry } from "../../../src/optics/analysis/aberration/offAxis.js";
import type { AnalysisRequest } from "../../../src/optics/analysis/request.js";
import { bestRelativeFocusPlane } from "../../../src/optics/analysis/aberration/shared.js";
import {
  apertureAt,
  build,
  buildSimplePositiveElementLens,
  sharedApoLanthar50f2,
  sharedNikkorZ70200,
  sharedSonnar50f15,
} from "./testLensFixtures.js";

import { buildLens } from "../../../src/optics/buildLens.js";
import Planar50f14 from "../../../src/lens-data/carl-zeiss-oberkochen/CarlZeissPlanarT50mmf14.data.js";
import Mirotar500 from "../../../src/lens-data/carl-zeiss-oberkochen/ZeissMirotarf45500mm.data.js";
import Minolta250 from "../../../src/lens-data/minolta/Minolta250mmf56RF.data.js";
import Minolta500 from "../../../src/lens-data/minolta/MinoltaAFReflex500mmf8.data.js";
import Nikon1000 from "../../../src/lens-data/nikon/NikonReflexNikkor1000mmf11.data.js";
import Nikon500C from "../../../src/lens-data/nikon/NikonReflexNikkorC500mmf8.data.js";
import Nikon500New from "../../../src/lens-data/nikon/NikonReflexNikkor500mmf8New.data.js";
import FoldedDiffractivePlate from "../../../src/lens-data/reference/ReferenceFoldedDiffractivePlate.data.js";
import RingBlocker from "../../../src/lens-data/reference/ReferenceAnnularRingBlocker.data.js";
import Maksutov from "../../../src/lens-data/reference/ReferenceMaksutovCassegrainMeniscus.data.js";
import Newtonian from "../../../src/lens-data/reference/ReferenceNewtonianSideFocus.data.js";
import {
  createAnalysisComputationContext,
  computeBestFocusZ,
  computeBokehPreview,
  computeBokehPreviewPair,
  bokehDefocusSide,
} from "../../../src/optics/analysis.js";
import CurvedMirror from "../../../src/lens-data/reference/ReferenceConcentricMirrorCurvedFocus.data.js";
import Mangin from "../../../src/lens-data/reference/ReferenceManginSecondSurfaceMirror.data.js";
import Cassegrain from "../../../src/lens-data/reference/ReferenceCassegrainBackFocus.data.js";
import SphericalMirror from "../../../src/lens-data/reference/ReferenceSphericalPrimaryMirror.data.js";
import Vivitar450 from "../../../src/lens-data/vivitar/VivitarSeries1450mmf45.data.js";

function obstructedConcentricMirror() {
  const [stop, ...mirror] = SphericalMirror.surfaces;
  return buildLens({
    ...SphericalMirror,
    key: "obstructed-concentric-sa-mirror",
    projection: undefined,
    surfaces: [{ ...stop, d: 1 }, { ...stop, label: "OBS", d: 199, sd: 6, interaction: { type: "block" } }, ...mirror],
    opticalPath: {
      ...SphericalMirror.opticalPath,
      surfaceOrder: ["STO", "OBS", "M1"],
      imagePlane: { z: 100, label: "IMG" },
      maxInteractions: 4,
    },
  });
}

/* ── Helpers ── */

function withoutSurfaces(request: AnalysisRequest): AnalysisRequest {
  // A runtime view may be reclaimed and rebuilt, so the compiled fixture must also have no surfaces.
  const lens = { ...request.preparedGeometry.lens, surfaces: [], constructionSurfaces: [] };
  return { ...request, preparedGeometry: { ...request.preparedGeometry, lens } };
}

function withImageFormat(L: RuntimeLens, imageFormat: LensData["imageFormat"]): RuntimeLens {
  return registerRuntimeFixture({
    ...L,
    data: {
      ...constructionFixtureData(L),
      imageFormat,
    },
  } as RuntimeLens);
}

function axialIntercept(y: number, u: number, lastSurfZ: number): number {
  return lastSurfZ - y / u;
}

function standardizedParabasalFraction(currentEPSD: number): number {
  return Math.min(0.02, Math.max(1e-4, 0.01 / currentEPSD));
}

function standardizedFieldFocusAt(
  L: RuntimeLens,
  geometry: OffAxisFieldGeometry,
  focusT: number,
  zoomT: number,
  currentEPSD: number,
  currentPhysStopSD: number,
) {
  const chiefRay = traceOffAxisChiefRay(
    analysisRequestAt(L, {
      focusT: focusT,
      zoomT: zoomT,
      currentEPSD: currentEPSD,
      currentPhysStopSD: currentPhysStopSD,
      aberrationT: undefined,
    }),
    geometry,
  );
  expect(chiefRay).not.toBeNull();

  const parabasalFraction = standardizedParabasalFraction(currentEPSD);
  const traceRelativeHit = (direction: "tangential" | "sagittal", sign: -1 | 1) => {
    const trace = traceChiefRelativeSkewRay(
      direction === "sagittal" ? sign * parabasalFraction : 0,
      direction === "tangential" ? sign * parabasalFraction : 0,
      geometry.yChief,
      geometry.uField,
      currentEPSD,
      focusT,
      zoomT,
      currentPhysStopSD,
      true,
      L,
    );
    if (trace.clipped) return null;
    return direction === "tangential"
      ? { coordinate: trace.y, slope: trace.uy }
      : { coordinate: trace.x, slope: trace.ux };
  };

  const tangentialHits = ([-1, 1] as const)
    .map((sign) => traceRelativeHit("tangential", sign))
    .filter((hit): hit is { coordinate: number; slope: number } => hit !== null);
  const sagittalHits = ([-1, 1] as const)
    .map((sign) => traceRelativeHit("sagittal", sign))
    .filter((hit): hit is { coordinate: number; slope: number } => hit !== null);

  expect(tangentialHits.length).toBeGreaterThan(0);
  expect(sagittalHits.length).toBeGreaterThan(0);

  return {
    chiefImageHeight: chiefRay!.imagePoint.y,
    tangentialBestFocusZ: bestRelativeFocusPlane(
      tangentialHits,
      { coordinate: chiefRay!.trace.y, slope: chiefRay!.trace.uy },
      geometry.lastSurfZ,
    ),
    sagittalBestFocusZ: bestRelativeFocusPlane(
      sagittalHits,
      { coordinate: chiefRay!.trace.x, slope: chiefRay!.trace.ux },
      geometry.lastSurfZ,
    ),
    validSampleCount: tangentialHits.length + sagittalHits.length,
  };
}

function mkSingleElement(): RuntimeLens {
  return buildSimplePositiveElementLens("test-aberration-single-element");
}

/** The singlet with element rims narrower than its stop, so they vignette what the stop admits. */
function mkVignettedSingleElement(elementSd: number): RuntimeLens {
  return buildSimplePositiveElementLens(`test-aberration-vignetted-single-element-${Math.round(elementSd * 100)}`, {
    elementSd,
  });
}

describe("annular-zone spherical aberration", () => {
  const crossing = (heightMm: number) => 100 / Math.sqrt(1 - (heightMm / 200) ** 2);
  const profileFractions = [
    0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.88, 0.91, 0.93,
    0.95, 0.97,
  ];

  it("matches every longitudinal zone and the headline to the exact spherical reflection", () => {
    const request = analysisRequestForLens(obstructedConcentricMirror());
    const result = computeSphericalAberration(request);
    if (
      result?.reference !== "annulus-zone" ||
      result.datumFocusZ === null ||
      result.longitudinalSaMm === null ||
      result.bestFocusZ === null
    )
      throw new Error("Expected annular zonal SA");
    const rho = 62 / 3;
    expect(result.innerStopHeightMm).toBeCloseTo(6, 6);
    expect(result.outerStopHeightMm).toBeCloseTo(30, 6);
    expect(result.datumStopHeightMm).toBeCloseTo(rho, 10);
    expect(Math.abs(result.datumFocusZ - 100.538202853)).toBeLessThanOrEqual(1e-6);
    expect(Math.abs(result.longitudinalSaMm - (crossing(6) - crossing(30 * 0.97)))).toBeLessThanOrEqual(1e-6);
    expect(result.longitudinalSaMm).toBeLessThan(0);
    expect(result.validSampleCount).toBe(2 * profileFractions.length);
    expect(result.bestFocusShiftMm).toBeCloseTo(100 - result.bestFocusZ, 12);

    const profile = computeSAProfile(request);
    expect(profile).toHaveLength(profileFractions.length);
    for (const [index, point] of profile.entries()) {
      if (point.reference !== "annulus-zone") throw new Error("Expected a longitudinal zone");
      expect(Object.keys(point).sort()).toEqual(["fraction", "longitudinalSaMm", "reference"]);
      const height = 6 + 24 * profileFractions[index];
      expect(Math.abs(point.fraction * 30 - height)).toBeLessThanOrEqual(1e-6);
      expect(Math.abs(point.longitudinalSaMm - (crossing(rho) - crossing(height)))).toBeLessThanOrEqual(1e-6);
    }
    const blur = computeSphericalAberrationBlurCharacter(request, result);
    if (!blur || "unavailableReason" in blur) throw new Error("Expected annular blur");
    expect(blur.defocusOffsetMm).toBe(Math.abs(result.longitudinalSaMm) / 2);
    expect(blur.frontDefocus.brightnessCharacter).toBe("edge-bright");
    expect(blur.rearDefocus.brightnessCharacter).toBe("center-bright");
    const grid = computeBokehPreviewPair(request).infinity!;
    expect(grid.defocusDeltaMm).toBeCloseTo(0, 9);
    expect(bokehDefocusSide(grid.defocusDeltaMm)).toBe("focus");
  });

  it("keeps the classical definition on a clear returning mirror", () => {
    const request = analysisRequestForLens(buildLens(SphericalMirror));
    const result = computeSphericalAberration(request);
    expect(result?.reference).toBeUndefined();
    expect(result?.longitudinalSaMm).toBeCloseTo(crossing(30 * 0.1) - crossing(30 * 0.97), 6);
    expect(computeSAProfile(request)).toHaveLength(profileFractions.length);
  });

  it("returns no annular profile when the active stop closes over the obstruction", () => {
    const request = analysisRequestAt(obstructedConcentricMirror(), { currentPhysStopSD: 5 });
    expect(computeSphericalAberration(request)).toBeNull();
    expect(computeSAProfile(request)).toEqual([]);
  });

  it.each([2, 3])("enforces the three-pair minimum with %i surviving pairs", (count) => {
    const request = analysisRequestForLens(obstructedConcentricMirror());
    const zones = axial.prepareAxialFocusZones(request, request.preparedGeometry.imgZ)!;
    // Keep the actual reference, edge searches and marginal ray intact.
    const trace = vi.spyOn(axial, "prepareAxialFocusZones").mockReturnValue({
      ...zones,
      traceZones: (fractions) =>
        zones.traceZones(fractions).map((zone, i) => (i < count ? zone : { ...zone, hits: null })),
    });
    onTestFinished(() => {
      trace.mockRestore();
    });
    expect(computeSAProfile(request)).toHaveLength(count === 2 ? 0 : 3);
    const result = computeSphericalAberration(request);
    if (count === 2) expect(result).toBeNull();
    else expect(result?.validSampleCount).toBe(6);
  });

  it("retains physical crossings when a transverse landing fails", () => {
    const request = analysisRequestForLens(obstructedConcentricMirror());
    const profile = computeSAProfile(request);
    const zones = axial.prepareAxialFocusZones(request, request.preparedGeometry.imgZ)!;
    const tracer = vi.spyOn(axial, "prepareAxialFocusZones").mockReturnValue({
      ...zones,
      traceZones(fractions) {
        const samples = zones.traceZones(fractions);
        const ray = samples[0]?.hits?.[0];
        if (ray) ray.landAt = () => NaN;
        return samples;
      },
    });
    onTestFinished(() => {
      tracer.mockRestore();
    });
    const result = computeSphericalAberration(request);
    expect(result?.longitudinalSaMm).toBeCloseTo(crossing(6) - crossing(29.1), 6);
    expect(result?.bestFocusZ).toBeNull();
    expect(computeSAProfile(request)).toStrictEqual(profile);
    expect(computeSphericalAberrationBlurCharacter(request, result)).toMatchObject({
      unavailableReason: "best-focus-unreachable",
    });
  });

  it.each([Newtonian, FoldedDiffractivePlate])("refuses axial metrics on the side-facing plane of $key", (data) => {
    const request = analysisRequestForLens(buildLens(data));
    expect(computeSphericalAberration(request)).toBeNull();
    expect(computeSAProfile(request)).toEqual([]);
    expect(computeSphericalAberrationBlurCharacter(request)).toEqual({
      unavailableReason: "spherical-side-plane",
    });
  });

  it.each([0, 0.8])("shares the axial zones even if the M1 datum is blocked at stopdown %s", (stopdown) => {
    const lens = buildLens(Maksutov);
    const context = createAnalysisComputationContext(analysisRequestAt(lens, apertureAt(lens, 0, stopdown)));
    const tracer = vi.spyOn(axial, "prepareAxialFocusZones");
    onTestFinished(() => {
      tracer.mockRestore();
    });
    const profile = context.computeSAProfile();
    const result = context.computeSphericalAberration();
    if (stopdown) {
      expect(profile).toEqual([]);
      expect(result).toBeNull();
      expect(context.computeSphericalAberrationBlurCharacter()).toEqual({
        unavailableReason: "annulus-pair-blocked",
      });
    } else {
      expect(profile).toHaveLength(profileFractions.length);
      expect(result?.reference).toBe("annulus-zone");
    }
    expect(tracer).toHaveBeenCalledTimes(1);
  });

  it("keeps the side-facing Bokeh preview at the nominal plane", () => {
    const request = analysisRequestForLens(buildLens(FoldedDiffractivePlate));
    const preview = computeBokehPreview(request, request.preparedGeometry.imgZ, "Nominal");
    expect(preview?.defocusDeltaMm).toBe(0);
    expect(preview?.usableFieldCount).toBe(4);
    expect(
      preview?.fields.map(({ totalRays, passedRays, transmission }) => [totalRays, passedRays, transmission]),
    ).toEqual(Array.from({ length: 4 }, () => [337, 337, 1]));
    expect(computeBokehPreview(request, request.preparedGeometry.imgZ + 1, "Shifted")).toBeNull();
    expect(computeBokehPreviewPair(request).infinity).toBeNull();
  });

  // Independent meridional intersection, Snell/reflection and least-squares solve.
  it.each([
    [0, 143.216, 0.0030210065, 0.0048542323, -0.2984530378],
    [0.25, 145.2285, 0.0001334699, 0.0002979364, -35.9932757785],
    [0.5, 147.241, 0.0036642852, 0.0058621089, -56.4697301288],
  ])("re-lands the Nikon New at the moving image plane at focus %s", (focus, z, rms, peak, shift) => {
    const result = computeSphericalAberration(analysisRequestForLens(buildLens(Nikon500New), focus));
    if (!result || result.bestFocusZ === null) throw new Error("Expected physical best focus");
    expect(Math.abs(result.imagePlaneZ - z)).toBeLessThanOrEqual(1e-6);
    expect(Math.abs(result.bestFocusRmsMm - rms)).toBeLessThanOrEqual(1e-6);
    expect(Math.abs(result.bestFocusPeakMm - peak)).toBeLessThanOrEqual(1e-6);
    expect(Math.abs(result.bestFocusShiftMm - shift)).toBeLessThanOrEqual(1e-6);
  });

  it.each([0.75, 1])("refuses virtual crossings upstream of the last encounter at focus %s", (focus) => {
    const request = analysisRequestForLens(buildLens(Nikon500New), focus);
    const result = computeSphericalAberration(request);
    expect(result).toMatchObject({
      longitudinalSaMm: null,
      bestFocusZ: null,
      unavailableReason: "axial-focus-virtual",
    });
    expect(computeSAProfile(request)).toEqual([]);
    expect(computeSphericalAberrationBlurCharacter(request, result)).toMatchObject({
      unavailableReason: "axial-focus-virtual",
    });
  });

  it("explains a sub-threshold blur without losing the small longitudinal signal", () => {
    const request = analysisRequestForLens(buildLens(Nikon500New), 0.26);
    const result = computeSphericalAberration(request);
    expect(result?.longitudinalSaMm).toBeCloseTo(0.000176552, 8);
    expect(computeSphericalAberrationBlurCharacter(request, result)).toMatchObject({
      unavailableReason: "defocus-too-small",
    });
  });

  it("retains the longitudinal chart when no marginal candidate fits the narrow opening", () => {
    const lens = buildLens(Cassegrain);
    const request = analysisRequestAt(lens, apertureAt(lens, 0, 0.312));
    expect(computeSAProfile(request)).toHaveLength(22);
    expect(computeSphericalAberration(request)).toMatchObject({
      reference: "annulus-zone",
      longitudinalSaMm: null,
      unavailableReason: "no-open-marginal-zone",
    });
  });

  it.each([SphericalMirror, CurvedMirror, Mangin])("uses upstream front defocus on $key", (data) => {
    const request = analysisRequestForLens(buildLens(data));
    const blur = computeSphericalAberrationBlurCharacter(request);
    if (!blur || "unavailableReason" in blur) throw new Error("Expected returning blur");
    expect(blur.frontDefocus.centerToRimRatio).toBeCloseTo(0.1016414141, 6);
    expect(blur.rearDefocus.centerToRimRatio).toBeCloseTo(33.130952381, 6);
    const preview = computeBokehPreviewPair(request).infinity!;
    expect(preview.defocusDeltaMm).toBeCloseTo(0, 9);
    const bestFocusZ = computeBestFocusZ(request);
    for (const [sensorZ, label] of [
      [bestFocusZ + 0.5, "front"],
      [bestFocusZ - 0.5, "rear"],
    ] as const) {
      const side = computeBokehPreview(request, sensorZ, label);
      if (!side) throw new Error("Expected a physical defocus preview");
      expect(side.defocusDeltaMm).toBeCloseTo(bestFocusZ - sensorZ, 9);
      expect(bokehDefocusSide(side.defocusDeltaMm)).toBe(label);
    }
  });

  it("reports a physical Mangin plane downstream of best focus as rear defocus", () => {
    const request = analysisRequestForLens(buildLens(Mangin));
    const preview = computeBokehPreview(request, 35.05, "Probe");
    if (!preview) throw new Error("Expected a physical defocus preview");
    expect(preview.defocusDeltaMm).toBeCloseTo(0.08772654, 9);
    expect(bokehDefocusSide(preview.defocusDeltaMm)).toBe("rear");
  });

  it("keeps the nominal footprint without a focus fit for parallel design rays", () => {
    const request = analysisRequestForLens(buildLens(RingBlocker));
    const imageZ = request.preparedGeometry.imgZ;
    expect(computeSphericalAberration(request)).toBeNull();
    expect(computeSphericalAberrationBlurCharacter(request)).toEqual({
      unavailableReason: "axial-rays-parallel",
    });
    expect(computeBestFocusZ(request)).toBe(imageZ);
    for (const grid of Object.values(computeBokehPreviewPair(request))) {
      expect(grid?.usableFieldCount).toBe(4);
      expect(grid?.fields[0].passedRays).toBe(277);
      expect(grid?.defocusDeltaMm).toBeNaN();
      expect(bokehDefocusSide(grid!.defocusDeltaMm)).toBeNull();
    }
    expect(computeBokehPreview(request, imageZ + 1, "Shifted")?.defocusDeltaMm).toBeNaN();
  });

  it("excludes the Nikon New stray at 0.55 of the stop from the weighted Bokeh datum", () => {
    const request = analysisRequestForLens(buildLens(Nikon500New));
    expect(Math.abs(computeBestFocusZ(request) - 142.92041441733454)).toBeLessThanOrEqual(1e-9);
    const preview = computeBokehPreviewPair(request).infinity!;
    expect(preview.defocusDeltaMm).toBeCloseTo(0, 9);
    expect(bokehDefocusSide(preview.defocusDeltaMm)).toBe("focus");
    // Independent transfer from the last physical hit to the filtered datum.
    expect(Math.abs(preview.fields[0].rmsRadiusMm - 0.002630217259901164)).toBeLessThanOrEqual(1e-9);
    expect(preview.fields[0].points).toHaveLength(216);
    expect(preview.fields[0].brightnessCharacter).toBe("center-bright");
    expect(Math.abs(preview.fields[0].centerToRimRatio / 35.28 - 1)).toBeLessThanOrEqual(0.02);
  });

  it("resolves the Nikon 1000's off-axis brightness change between half and three-quarter field", () => {
    const request = analysisRequestForLens(buildLens(Nikon1000));
    expect(computeBokehPreviewPair(request).infinity?.fields.map((field) => field.brightnessCharacter)).toEqual([
      "center-bright",
      "center-bright",
      "center-bright",
      "edge-bright",
    ]);
  });

  // Equal-area integration with 32,768 radii independently resolved these central contributions.
  it.each([
    { data: Nikon500C, side: "rearDefocus", ratio: 2.48981 },
    { data: Nikon500New, side: "frontDefocus", ratio: 2.38058 },
    { data: Minolta250, side: "rearDefocus", ratio: 14.73711 },
    { data: Vivitar450, side: "rearDefocus", ratio: 1.24323 },
  ] as const)("resolves center-bright $side for $data.key", ({ data, side, ratio }) => {
    const blur = computeSphericalAberrationBlurCharacter(analysisRequestForLens(buildLens(data)));
    if (!blur || "unavailableReason" in blur) throw new Error("Expected annular blur");
    expect(blur[side].brightnessCharacter).toBe("center-bright");
    expect(Math.abs(blur[side].centerToRimRatio / ratio - 1)).toBeLessThanOrEqual(0.02);
  });

  it.each([Nikon1000, Nikon500C, Nikon500New, Minolta500, Minolta250, Mirotar500, Vivitar450])(
    "returns finite zonal SA and blur for $key",
    (data) => {
      const request = analysisRequestForLens(buildLens(data));
      const result = computeSphericalAberration(request);
      if (
        result?.reference !== "annulus-zone" ||
        result.datumFocusZ === null ||
        result.longitudinalSaMm === null ||
        result.bestFocusZ === null
      )
        throw new Error("Expected annular zonal SA");
      expect(
        Object.values(result)
          .filter((value) => typeof value === "number")
          .every(Number.isFinite),
      ).toBe(true);
      expect(result.outerStopHeightMm).toBeGreaterThan(result.innerStopHeightMm);
      const profile = computeSAProfile(request);
      expect(profile.length).toBeGreaterThanOrEqual(3);
      expect(
        profile.every((point) => point.reference === "annulus-zone" && Number.isFinite(point.longitudinalSaMm)),
      ).toBe(true);
      const blur = computeSphericalAberrationBlurCharacter(request, result);
      if (!blur || "unavailableReason" in blur) throw new Error("Expected annular blur");
      expect(blur.defocusOffsetMm).toBe(Math.abs(result.longitudinalSaMm) / 2);
      expect(Number.isFinite(blur.frontDefocus.centerToRimRatio)).toBe(true);
      expect(Number.isFinite(blur.rearDefocus.centerToRimRatio)).toBe(true);
    },
  );
});

describe("computeSphericalAberration", () => {
  it("preserves the complete classical Planar 50 mm f/1.4 result", () => {
    expect(computeSphericalAberration(analysisRequestForLens(buildLens(Planar50f14)))).toStrictEqual({
      nearAxisFraction: 0.1,
      marginalFraction: 0.9,
      longitudinalSaMm: 0.005672429067033136,
      longitudinalSaUm: 5.672429067033136,
      currentPlaneRmsMm: 0.01467197271422124,
      currentPlaneRmsUm: 14.671972714221239,
      currentPlanePeakMm: 0.025215703631282338,
      currentPlanePeakUm: 25.215703631282338,
      bestFocusRmsMm: 0.006506774498746475,
      bestFocusRmsUm: 6.506774498746474,
      bestFocusPeakMm: 0.0171379656763353,
      bestFocusPeakUm: 17.1379656763353,
      nearAxisRealIntercept: 76.47565565622753,
      marginalRealIntercept: 76.48132808529456,
      nearAxisImageHeight: 0,
      imagePlaneZ: 76.481,
      bestFocusZ: 76.41547513735371,
      bestFocusShiftMm: -0.06552486264628499,
      validSampleCount: 36,
      unaimedZoneCount: 0,
      blockedZoneCount: 0,
    });
  });

  /* ── Nominal computation ── */

  it("returns a finite SA result for Sonnar 50/1.5 at infinity focus", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    // The exact tracer needs the Sonnar slightly stopped down for marginal-ray survival.
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0.3);

    const result = computeSphericalAberration(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(Number.isFinite(result!.longitudinalSaUm)).toBe(true);
    expect(Number.isFinite(result!.longitudinalSaMm)).toBe(true);
    expect(result?.reference === undefined && Number.isFinite(result?.nearAxisRealIntercept)).toBe(true);
    expect(Number.isFinite(result!.marginalRealIntercept)).toBe(true);
    expect(Number.isFinite(result!.currentPlaneRmsUm)).toBe(true);
    expect(Number.isFinite(result!.currentPlanePeakUm)).toBe(true);
    expect(Number.isFinite(result!.bestFocusRmsUm)).toBe(true);
    expect(Number.isFinite(result!.bestFocusPeakUm)).toBe(true);
  });

  it("returns a finite SA result for ApoLanthar 50/2 at infinity focus", () => {
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeSphericalAberration(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(Number.isFinite(result!.longitudinalSaUm)).toBe(true);
  });

  it("handles exact-mode Sonnar clipping as a graceful nullable SA result", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeSphericalAberration(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
        aberrationT: 0,
      }),
    );
    if (result === null) return;

    expect(Number.isFinite(result.longitudinalSaUm)).toBe(true);
    expect(result.validSampleCount).toBeGreaterThanOrEqual(4);
  });

  /* ── µm conversion consistency ── */

  it("longitudinalSaUm equals longitudinalSaMm × 1000", () => {
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeSphericalAberration(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    if (result?.longitudinalSaMm == null || result.bestFocusZ === null) throw new Error("Expected full SA metrics");
    expect(result.longitudinalSaUm).toBeCloseTo(result!.longitudinalSaMm * 1000, 6);
    expect(result!.currentPlaneRmsUm).toBeCloseTo(result!.currentPlaneRmsMm * 1000, 6);
    expect(result!.currentPlanePeakUm).toBeCloseTo(result!.currentPlanePeakMm * 1000, 6);
    expect(result!.bestFocusRmsUm).toBeCloseTo(result!.bestFocusRmsMm * 1000, 6);
    expect(result!.bestFocusPeakUm).toBeCloseTo(result!.bestFocusPeakMm * 1000, 6);
  });

  /* ── Sign convention: simple positive lens groups are undercorrected ── */

  it("Sonnar 50/1.5 shows non-zero SA at a stopped-down aperture", () => {
    // Exact tracing rejects the Sonnar's wide-open marginal rays; we sample at
    // a moderate stopdown where marginal rays survive but SA is still strong.
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0.3);

    const result = computeSphericalAberration(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    /* Fast lens should still have measurable SA at this stopdown */
    if (result?.longitudinalSaUm == null) throw new Error("Expected longitudinal SA");
    expect(Math.abs(result.longitudinalSaUm)).toBeGreaterThan(1);
  });

  it("simple positive element reports negative SA for undercorrected spherical aberration", () => {
    const L = mkSingleElement();
    const { z: zPos } = doLayout(0, 0, L);

    const result = computeSphericalAberration(
      analysisRequestAt(L, { zPos, focusT: 0, zoomT: 0, currentEPSD: 12, currentPhysStopSD: 15 }),
    );
    expect(result).not.toBeNull();
    expect(result!.longitudinalSaMm).toBeLessThan(0);
  });

  it("references a near-axis zone aimed at that fraction of the stop radius", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0.3);
    const lastSurfZ = zPos[L.N - 1];
    const request = analysisRequestAt(L, { zPos, focusT: 0, zoomT: 0, currentEPSD, currentPhysStopSD });
    const state = request.preparedGeometry;
    const lead = state.lens.constants.rayLead ?? 0;
    const stopHeight = (height: number) =>
      traceEngineRay(
        state,
        { origin: [0, height, state.z[0] - lead], direction: [0, 0, 1] },
        { stopAt: state.lens.stop.surfaceIndex + 1 },
      ).terminalPoint[1];
    // Independent of the analysis's Newton aim: bisect the launch height onto 0.1 R at the stop.
    let lo = 0;
    let hi = currentEPSD;
    for (let i = 0; i < 80; i++) {
      const mid = (lo + hi) / 2;
      if (stopHeight(mid) < NEAR_AXIS_REAL_FRAC * currentPhysStopSD) lo = mid;
      else hi = mid;
    }

    const nearAxisRay = traceRay(lo, 0, zPos, 0, 0, undefined, true, L, 0);
    expect(nearAxisRay.clipped).toBe(false);
    const nearAxisIntercept = axialIntercept(nearAxisRay.y, nearAxisRay.u, lastSurfZ);
    const result = computeSphericalAberration(request);
    expect(result).not.toBeNull();
    if (!result || result.reference !== undefined) throw new Error("Expected classical SA");
    expect(result.nearAxisFraction).toBe(NEAR_AXIS_REAL_FRAC);
    expect(result.nearAxisRealIntercept).toBeCloseTo(nearAxisIntercept, 6);
  });

  /* ── SA decreases with smaller aperture ── */

  it("SA magnitude decreases when stopped down (ApoLanthar)", () => {
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);

    const wideOpen = apertureAt(L, 0, 0);
    const saWide = computeSphericalAberration(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD: wideOpen.currentEPSD,
        currentPhysStopSD: wideOpen.currentPhysStopSD,
      }),
    );

    /* stopdownT = 0.7 → well stopped down, smaller pupil → less SA */
    const stoppedDown = apertureAt(L, 0, 0.7);
    const saStopped = computeSphericalAberration(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD: stoppedDown.currentEPSD,
        currentPhysStopSD: stoppedDown.currentPhysStopSD,
      }),
    );

    expect(saWide).not.toBeNull();
    expect(saStopped).not.toBeNull();
    if (
      saStopped?.longitudinalSaUm == null ||
      saWide?.longitudinalSaUm == null ||
      saWide.bestFocusZ === null ||
      saStopped.bestFocusZ === null
    )
      throw new Error("Expected full SA metrics");
    expect(Math.abs(saStopped!.longitudinalSaUm)).toBeLessThan(Math.abs(saWide!.longitudinalSaUm));
    expect(saStopped!.currentPlaneRmsUm).toBeLessThanOrEqual(saWide!.currentPlaneRmsUm);
    expect(saStopped!.currentPlanePeakUm).toBeLessThanOrEqual(saWide!.currentPlanePeakUm);
    expect(saStopped!.bestFocusRmsUm).toBeLessThanOrEqual(saWide!.bestFocusRmsUm);
    expect(saStopped!.bestFocusPeakUm).toBeLessThanOrEqual(saWide!.bestFocusPeakUm);
  });

  /* ── SA updates with focus change ── */

  it("returns a result at close focus", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0.5, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0.3);

    const result = computeSphericalAberration(
      analysisRequestAt(L, {
        zPos,
        focusT: 0.5,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(Number.isFinite(result!.longitudinalSaUm)).toBe(true);
  });

  it("longitudinal SA updates with focus changes", () => {
    const L = build(NikonAF28f14DRaw);
    const infinity = apertureAt(L, 0, 0);
    const close = apertureAt(L, 0, 0);
    const { z: zInfinity } = doLayout(0, 0, L);
    const { z: zClose } = doLayout(0.8, 0, L);

    const atInfinity = computeSphericalAberration(
      analysisRequestAt(L, {
        zPos: zInfinity,
        focusT: 0,
        zoomT: 0,
        currentEPSD: infinity.currentEPSD,
        currentPhysStopSD: infinity.currentPhysStopSD,
      }),
    );
    const atClose = computeSphericalAberration(
      analysisRequestAt(L, {
        zPos: zClose,
        focusT: 0.8,
        zoomT: 0,
        currentEPSD: close.currentEPSD,
        currentPhysStopSD: close.currentPhysStopSD,
      }),
    );

    expect(atInfinity).not.toBeNull();
    expect(atClose).not.toBeNull();
    if (atInfinity?.longitudinalSaMm == null || atClose?.longitudinalSaMm == null)
      throw new Error("Expected longitudinal SA");
    expect(atClose!.longitudinalSaMm).not.toBeCloseTo(atInfinity!.longitudinalSaMm, 6);
  });

  /* ── Zoom lens support ── */

  it("returns a result for zoom lens (Nikkor Z 70-200/2.8) at tele end", () => {
    const L = sharedNikkorZ70200();
    const { z: zPos } = doLayout(0, 1, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 1, 0);

    const result = computeSphericalAberration(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 1,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(Number.isFinite(result!.longitudinalSaUm)).toBe(true);
  });

  /* ── Symmetry: +Y and −Y averaging ── */

  it("near-axis and marginal real intercepts are distinct (non-trivial SA)", () => {
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeSphericalAberration(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    if (!result || result.reference !== undefined) throw new Error("Expected classical SA");
    if (result.marginalRealIntercept === null || result.nearAxisRealIntercept === null)
      throw new Error("Expected real crossings");
    expect(Math.abs(result.marginalRealIntercept - result.nearAxisRealIntercept)).toBeGreaterThan(1e-6);
  });

  it("current-plane spread metrics are finite for comparison lenses", () => {
    // Exact tracing on the f/1.5 Sonnar can clip enough marginal rays that the
    // SA solver returns null; that case is exercised separately and skipped here.
    for (const raw of [ApoLantharRaw, Sonnar50f15Raw, NikonAF28f14DRaw]) {
      const L = build(raw);
      const { z: zPos } = doLayout(0, 0, L);
      const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);
      const result = computeSphericalAberration(
        analysisRequestAt(L, {
          zPos,
          focusT: 0,
          zoomT: 0,
          currentEPSD,
          currentPhysStopSD,
        }),
      );
      if (result === null) continue;
      expect(Number.isFinite(result.currentPlaneRmsUm)).toBe(true);
      expect(Number.isFinite(result.currentPlanePeakUm)).toBe(true);
      expect(Number.isFinite(result.bestFocusRmsUm)).toBe(true);
      expect(Number.isFinite(result.bestFocusPeakUm)).toBe(true);
      expect(result.validSampleCount).toBeGreaterThanOrEqual(2);
    }
  });

  it("best-focus spread is no worse than current-plane spread", () => {
    for (const raw of [ApoLantharRaw, Sonnar50f15Raw, NikonAF28f14DRaw]) {
      const L = build(raw);
      const { z: zPos } = doLayout(0, 0, L);
      const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);
      const result = computeSphericalAberration(
        analysisRequestAt(L, {
          zPos,
          focusT: 0,
          zoomT: 0,
          currentEPSD,
          currentPhysStopSD,
        }),
      );
      if (result === null) continue;
      expect(result.bestFocusRmsUm).toBeLessThanOrEqual(result.currentPlaneRmsUm + 1e-6);
      expect(result.bestFocusPeakUm).toBeLessThanOrEqual(result.currentPlanePeakUm + 1e-6);
    }
  });

  /* ── Clipped ray handling ── */

  it("returns null when an element rim vignettes every marginal candidate", () => {
    // Zones are aimed inside the 12 mm stop, so only the 6 mm element rims can clip them: 0.1 R passes, 0.8 R does not.
    const L = mkVignettedSingleElement(6);
    const { z: zPos } = doLayout(0, 0, L);

    const result = computeSphericalAberration(
      analysisRequestAt(L, { zPos, focusT: 0, zoomT: 0, currentEPSD: 12, currentPhysStopSD: 12 }),
    );
    expect(result).toBeNull();
  });

  it("falls back to the next marginal candidate only when an element rim vignettes the first", () => {
    // 0.97 R = 11.64 mm clears neither rim edge; 0.95 R = 11.4 mm passes the 11.5 mm rims.
    const L = mkVignettedSingleElement(11.5);
    const { z: zPos } = doLayout(0, 0, L);

    const result = computeSphericalAberration(
      analysisRequestAt(L, { zPos, focusT: 0, zoomT: 0, currentEPSD: 12, currentPhysStopSD: 12 }),
    );
    expect(result?.marginalFraction).toBe(0.95);
  });
});

function classicalProfile(request: AnalysisRequest) {
  return computeSAProfile(request).map((point) => {
    if (point.reference !== undefined) throw new Error("Expected a transverse profile");
    return point;
  });
}

describe("computeSAProfile", () => {
  /* ── Nominal computation ── */

  it("returns ≥ 2 points for Sonnar 50/1.5 at infinity focus", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const profile = classicalProfile(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(profile.length).toBeGreaterThanOrEqual(2);
  });

  it("all fraction values are in (0, 1]", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const profile = classicalProfile(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    for (const { fraction } of profile) {
      expect(fraction).toBeGreaterThan(0);
      expect(fraction).toBeLessThanOrEqual(1);
    }
  });

  it("all signed transverse profile values are finite", () => {
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const profile = classicalProfile(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    for (const { transverseSaMm } of profile) {
      expect(isFinite(transverseSaMm)).toBe(true);
    }
  });

  it("handles exact-mode Sonnar clipping as a graceful nullable SA profile", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const profile = classicalProfile(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
        aberrationT: 0,
      }),
    );

    for (const { fraction, transverseSaMm } of profile) {
      expect(fraction).toBeGreaterThan(0);
      expect(fraction).toBeLessThanOrEqual(1);
      expect(isFinite(transverseSaMm)).toBe(true);
    }
  });

  it("profile values stay within twice the best-focus peak spread", () => {
    // ApoLanthar is a slower lens whose marginal rays survive exact tracing
    // cleanly, so the SA solver and profile are guaranteed to be non-null.
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeSphericalAberration(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    const profile = classicalProfile(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );

    expect(result).not.toBeNull();
    expect(profile.length).toBeGreaterThan(0);
    if (result?.bestFocusPeakUm == null) throw new Error("Expected best focus");
    const maxProfileHeight = Math.max(...profile.map((point) => Math.abs(point.transverseSaMm * 1000)));
    expect(maxProfileHeight).toBeLessThanOrEqual(result!.bestFocusPeakUm * 2 + 1e-6);
  });

  it("near-axis profile sample is close to zero at best focus", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const profile = classicalProfile(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(profile.length).toBeGreaterThan(0);
    const nearAxisSample = profile.find((p) => p.fraction === NEAR_AXIS_REAL_FRAC);
    expect(nearAxisSample).toBeDefined();
    expect(Math.abs(nearAxisSample!.transverseSaMm)).toBeLessThan(0.01);
  });

  it("simple positive element profile goes negative toward the margin", () => {
    const L = mkSingleElement();
    const { z: zPos } = doLayout(0, 0, L);

    const profile = classicalProfile(
      analysisRequestAt(L, { zPos, focusT: 0, zoomT: 0, currentEPSD: 12, currentPhysStopSD: 15 }),
    );
    expect(profile.length).toBeGreaterThan(1);
    const nearAxisSample = profile.find((p) => p.fraction === NEAR_AXIS_REAL_FRAC);
    expect(nearAxisSample).toBeDefined();
    expect(Math.abs(nearAxisSample!.transverseSaMm)).toBeLessThan(0.01);
    expect(profile[profile.length - 1].transverseSaMm).toBeLessThan(0);
  });

  it("profile marginal value matches the spherical aberration sign convention", () => {
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeSphericalAberration(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    const profile = classicalProfile(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );

    expect(result).not.toBeNull();
    expect(profile.length).toBeGreaterThan(0);
    if (result?.longitudinalSaMm == null) throw new Error("Expected longitudinal SA");
    const marginalPoint = profile[profile.length - 1];
    expect(Math.sign(marginalPoint.transverseSaMm)).toBe(Math.sign(result!.longitudinalSaMm));
  });

  /* ── Edge cases ── */

  it("returns empty array when fewer than two zone samples survive vignetting", () => {
    // Every profile zone (from 0.05 R = 0.6 mm) lies outside the 0.5 mm element rims.
    const L = mkVignettedSingleElement(0.5);
    const { z: zPos } = doLayout(0, 0, L);

    const profile = classicalProfile(
      analysisRequestAt(L, { zPos, focusT: 0, zoomT: 0, currentEPSD: 12, currentPhysStopSD: 12 }),
    );
    expect(profile).toEqual([]);
  });

  /* ── Aperture sensitivity ── */

  it("keeps stopped-down profile samples finite when the current pupil shrinks", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);

    const wideOpen = apertureAt(L, 0, 0);
    const stoppedDown = apertureAt(L, 0, 0.8);

    const stoppedProfile = classicalProfile(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD: stoppedDown.currentEPSD,
        currentPhysStopSD: stoppedDown.currentPhysStopSD,
      }),
    );

    expect(stoppedDown.currentEPSD).toBeLessThan(wideOpen.currentEPSD);
    expect(stoppedProfile.length).toBeGreaterThan(0);
    for (const point of stoppedProfile) {
      expect(point.fraction).toBeGreaterThan(0);
      expect(point.fraction).toBeLessThanOrEqual(1);
      expect(isFinite(point.transverseSaMm)).toBe(true);
    }
  });

  /* ── Zoom lens ── */

  it("returns ≥ 2 points for zoom lens (Nikkor Z 70-200/2.8) at tele end", () => {
    const L = sharedNikkorZ70200();
    const { z: zPos } = doLayout(0, 1, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 1, 0);

    const profile = classicalProfile(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 1,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(profile.length).toBeGreaterThanOrEqual(2);
  });
});

describe("computeSphericalAberrationBlurCharacter", () => {
  it("derives opposite front/rear blur bias for an undercorrected simple positive element", () => {
    const L = mkSingleElement();
    const { z: zPos } = doLayout(0, 0, L);
    const baseResult = computeSphericalAberration(
      analysisRequestAt(L, { zPos, focusT: 0, zoomT: 0, currentEPSD: 12, currentPhysStopSD: 15 }),
    );
    const blurCharacter = computeSphericalAberrationBlurCharacter(
      analysisRequestAt(L, { zPos, focusT: 0, zoomT: 0, currentEPSD: 12, currentPhysStopSD: 15, aberrationT: 0 }),
      baseResult,
    );

    expect(baseResult).not.toBeNull();
    expect(blurCharacter).not.toBeNull();
    if (!blurCharacter || "unavailableReason" in blurCharacter) throw new Error("Expected front/rear blur");
    expect(blurCharacter.defocusOffsetMm).toBeGreaterThan(0);
    expect(blurCharacter!.frontDefocus.centerToRimRatio).toBeLessThan(1);
    expect(blurCharacter!.rearDefocus.centerToRimRatio).toBeGreaterThan(1);
    expect(blurCharacter!.frontDefocus.brightnessCharacter).toBe("edge-bright");
    expect(blurCharacter!.rearDefocus.brightnessCharacter).toBe("center-bright");
  });
});

describe("aperture-closed and degenerate-lens guards", () => {
  const L = sharedSonnar50f15();
  const { z: zPos } = doLayout(0, 0, L);
  const emptyRequest = withoutSurfaces(analysisRequestForLens(L));

  it.each([
    [
      "computeSphericalAberration",
      (epSD: number) =>
        computeSphericalAberration(
          analysisRequestAt(L, { zPos, focusT: 0, zoomT: 0, currentEPSD: epSD, currentPhysStopSD: 1 }),
        ),
      null,
    ],
    [
      "computeSAProfile",
      (epSD: number) =>
        computeSAProfile(analysisRequestAt(L, { zPos, focusT: 0, zoomT: 0, currentEPSD: epSD, currentPhysStopSD: 1 })),
      [],
    ],
    [
      "computeSphericalAberrationBlurCharacter",
      (epSD: number) =>
        computeSphericalAberrationBlurCharacter(
          analysisRequestAt(L, {
            zPos,
            focusT: 0,
            zoomT: 0,
            currentEPSD: epSD,
            currentPhysStopSD: 0,
            aberrationT: 0,
          }),
        ),
      null,
    ],
    [
      "computeSagittalComa",
      (epSD: number) =>
        computeSagittalComa(
          analysisRequestAt(L, { zPos, focusT: 0, zoomT: 0, currentEPSD: epSD, currentPhysStopSD: 0 }),
        ),
      null,
    ],
  ])("%s returns null/empty when currentEPSD is zero or negative", (_name, run, expectedEmpty) => {
    expect(run(0)).toEqual(expectedEmpty);
    expect(run(-1)).toEqual(expectedEmpty);
  });

  it.each([
    ["computeSphericalAberration", () => computeSphericalAberration(emptyRequest), null],
    ["computeSAProfile", () => computeSAProfile(emptyRequest), []],
  ])("%s returns null/empty for a degenerate lens with no surfaces", (_name, run, expectedEmpty) => {
    expect(run()).toEqual(expectedEmpty);
  });
});

describe("folded coma", () => {
  const mirrorData = CATALOG_CONSTRUCTION_FIXTURES["reference-spherical-primary-mirror"];
  // Spot obstruction and off-path counts independently measured at 0/25/50/75/100%.
  // A null entry means the annulus reference is incomplete.
  const reflexFields = [
    [
      "nikon-reflex-nikkor-1000mm-f11",
      [
        [25, 0],
        [25, 0],
        [25, 0],
        [25, 0],
        [25, 0],
      ],
    ],
    // 25 of these samples leave the design sequence before a rim stops them, so they are off-path, not obstructed.
    ["nikon-reflex-nikkor-c-500mm-f8", [[24, 25], [24, 25], [24, 25], [24, 30], null]],
    [
      "nikon-reflex-nikkor-500mm-f8-new",
      [
        [25, 24],
        [31, 18],
        [33, 12],
        [35, 6],
        [35, 4],
      ],
    ],
    ["minolta-af-reflex-500mm-f8", [[9, 16], [9, 11], [14, 4], null, null]],
    ["minolta-250mm-f56-rf", [[25, 0], [25, 10], [25, 16], null, null]],
    ["carl-zeiss-mirotar-500f45", [[24, 1], [25, 0], [25, 0], [25, 0], null]],
    [
      "vivitar-s1-450-f45",
      [
        [49, 0],
        [49, 0],
        [49, 0],
        [49, 0],
        [49, 6],
      ],
    ],
  ] as const;

  function obstructedConcentricMirror() {
    const [stop, ...mirror] = mirrorData.surfaces;
    return build({
      ...mirrorData,
      projection: undefined,
      surfaces: [
        { ...stop, d: 1 },
        { ...stop, label: "OBS", d: 199, sd: 6, interaction: { type: "block" } },
        ...mirror,
      ],
      opticalPath: {
        surfaceOrder: ["STO", "OBS", "M1"],
        imagePlane: { z: 100, label: "IMG" },
        maxInteractions: 4,
      },
    });
  }

  // Positive object field launches toward negative y. The reflected ray travels back toward decreasing z.
  function concentricLanding(h: number, fieldDeg: number) {
    const theta = (fieldDeg * Math.PI) / 180;
    const delta = Math.asin((h * Math.cos(theta)) / 200);
    const phi = delta - theta;
    return 200 * Math.sin(phi) + (100 - 200 * Math.cos(phi)) * Math.tan(2 * delta - theta);
  }

  it("lands each usable meridional ray on the folded image and mirrors it under field reversal", () => {
    const lens = obstructedConcentricMirror();
    const fieldGeometry = { ...computeAnalysisFieldGeometryAtState(0, 0, lens), halfFieldDeg: 2 };
    const request = analysisRequestAt(lens, { fieldGeometry, sampling: { comaDetailFieldFraction: 1 } });
    const fan = computeMeridionalComa(request)!;
    const state = request.preparedGeometry;
    const geometry = computeOffAxisFieldGeometry(state, 1, fieldGeometry)! as OffAxisFieldGeometry;
    // The public coma field control is a nonnegative radius. Reflect the same aimed fan's scalar field launch.
    const reverse = traceOrthogonalOffAxisBundle(request, "tangential", fan.sampleCount, {
      ...geometry,
      fieldAngleDeg: -geometry.fieldAngleDeg,
      uField: -geometry.uField,
      yChief: -geometry.yChief,
    })!;
    expect(fan.validSampleCount).toBe(35);
    expect(reverse.validSampleCount).toBe(fan.validSampleCount);
    expect(Math.abs(fan.centerIntercept + reverse.chiefRay.imagePoint.y)).toBeLessThanOrEqual(1e-9);
    for (const sample of fan.samples) {
      if (sample.imageHeight === null) continue;
      const h = sample.pupilFraction * lens.stopPhysSD;
      const reflected = reverse.samples.find((ray) => ray.sourceSampleIndex === fan.sampleCount - 1 - sample.index)!;
      expect(Math.abs(sample.imageHeight - concentricLanding(h, 2))).toBeLessThanOrEqual(1e-6);
      expect(Math.abs(sample.imageHeight + reflected.imagePoint.y)).toBeLessThanOrEqual(1e-9);
    }
    expect(analysisSectionAvailability("coma", null, lens).available).toBe(true);
  });

  it("reports the even tangential component against the annulus pair mean", () => {
    const lens = obstructedConcentricMirror();
    const fieldGeometry = { ...computeAnalysisFieldGeometryAtState(0, 0, lens), halfFieldDeg: 2 };
    const request = analysisRequestAt(lens, { fieldGeometry, sampling: { comaDetailFieldFraction: 1 } });
    const fan = computeMeridionalComa(request)!;
    const rho = 62 / 3;
    const center = (concentricLanding(rho, 2) + concentricLanding(-rho, 2)) / 2;
    const h = 22.8;
    const lower = concentricLanding(-h, 2);
    const upper = concentricLanding(h, 2);
    const expected = (lower + upper) / 2 - center;
    expect(fan.outerPairPupilFraction! * lens.stopPhysSD).toBeCloseTo(h, 12);
    expect(Math.abs(fan.signedOuterDeltaMm! - (upper - lower))).toBeLessThanOrEqual(1e-6);
    expect(Math.abs(fan.centerIntercept - center)).toBeLessThanOrEqual(1e-6);
    expect(Math.abs(expected)).toBeGreaterThan(1e-6);
    expect(fan.reference).toBe("annulus-pair");
    expect(Math.abs(fan.evenOuterDeltaMm! - expected)).toBeLessThanOrEqual(1e-6);
  });

  it("reaches the Seidel tangential coma limit for a clear spherical mirror with a shifted stop", () => {
    const radius = 200;
    const stopDistance = 150;
    const h = 2;
    const fieldDeg = 0.2;
    const [stop, mirror, backing] = mirrorData.surfaces;
    const lens = build({
      ...mirrorData,
      surfaces: [{ ...stop, d: stopDistance, sd: h }, mirror, backing],
      opticalPath: { ...mirrorData.opticalPath!, imagePlane: { z: stopDistance - radius / 2, label: "IMG" } },
    });
    const fieldGeometry = { ...computeAnalysisFieldGeometryAtState(0, 0, lens), halfFieldDeg: fieldDeg };
    const fan = computeMeridionalComa(
      analysisRequestAt(lens, {
        currentPhysStopSD: h,
        currentEPSD: h,
        fieldGeometry,
        sampling: { comaDetailFieldFraction: 1 },
      }),
    )!;
    // Shaw, Reflector Telescopes, slide 39 (Smith ch. 10): tangential coma is 3 times CC*.
    // https://www.montana.edu/jshaw/documents/17a%20EELE582_S15_TelescopeDesign.pdf#page=39
    const expected = (-3 * h ** 2 * (radius - stopDistance) * ((fieldDeg * Math.PI) / 180)) / (2 * radius ** 2);
    const traced = (fan.lowerRelativeIntercept + fan.upperRelativeIntercept) / 2;
    expect(Math.abs(traced / expected - 1)).toBeLessThanOrEqual(0.02);
    expect(fan.samples.find((sample) => sample.pupilFraction === 0)!.imageHeight).toBe(fan.centerIntercept);
    expect(analysisSectionAvailability("coma", null, lens).available).toBe(true);
  });

  it("keeps side-focus folded coma outside the axial analysis", () => {
    const lens = build(CATALOG_CONSTRUCTION_FIXTURES["reference-newtonian-side-focus"]);
    expect(analysisSectionAvailability("coma", null, lens)).toMatchObject({
      available: false,
      reason: "axial-plane-coma",
    });
  });

  it("uses equal radii for both outer components when the Mirotar fan clips asymmetrically", () => {
    const lens = build(CATALOG_CONSTRUCTION_FIXTURES["carl-zeiss-mirotar-500f45"]);
    const request = analysisRequestAt(lens, { sampling: { comaDetailFieldFraction: 0.5 } });
    const fan = computeMeridionalComa(request)!;
    const surviving = fan.samples.filter((sample) => sample.imageHeight !== null && !sample.clipped);
    expect(surviving[0].pupilFraction).toBeCloseTo(-0.84, 12);
    expect(surviving.at(-1)?.pupilFraction).toBe(1);
    expect(fan.outerPairPupilFraction).toBeCloseTo(0.84, 12);
    expect(fan.signedOuterDeltaMm).toBeCloseTo(0.10257, 6);
    const lower = surviving[0].imageHeight!;
    const upper = surviving.find((sample) => Math.abs(sample.pupilFraction - 0.84) < 1e-12)!.imageHeight!;
    expect(fan.evenOuterDeltaMm).toBeCloseTo((lower + upper) / 2 - fan.centerIntercept, 12);
  });

  it.each(reflexFields)("pins the production annulus reference and spot accounting on %s", (key, counts) => {
    const lens = build(CATALOG_CONSTRUCTION_FIXTURES[key]);
    const fieldGeometry = computeAnalysisFieldGeometryAtState(0, 0, lens);
    const fields = [0, 0.25, 0.5, 0.75, 1];
    const request = analysisRequestAt(lens, { fieldGeometry, sampling: { comaFieldFractions: fields } });
    const preview = computeComaPointCloudPreview(request)!;
    fields.forEach((fieldFraction, index) => {
      const fieldAngleDeg = fieldFraction * fieldGeometry.halfFieldDeg;
      const reference = annularFieldReference(request.preparedGeometry, { fieldAngleDeg });
      const detailRequest = analysisRequestAt(lens, {
        fieldGeometry,
        sampling: { comaDetailFieldFraction: fieldFraction },
      });
      const meridional = computeMeridionalComa(detailRequest);
      const sagittal = computeSagittalComa(detailRequest);
      const spot = preview.fields[index];
      const expected = counts[index];
      expect(reference?.whole).toBe(expected !== null);
      expect(spot.usable).toBe(expected !== null);
      if (expected === null) {
        expect(meridional).toBeNull();
        expect(sagittal).toBeNull();
        return;
      }
      expect(spot.obstructedSampleCount).toBe(expected[0]);
      expect(spot.straySampleCount).toBe(expected[1]);
      const height = annularReferenceImageHeight(request.preparedGeometry, { fieldAngleDeg })!.heightMm;
      expect(spot.chiefIntercept).toBe(height);
      if (fieldFraction === 0) {
        expect(meridional).toBeNull();
        expect(sagittal).toBeNull();
      } else {
        expect(meridional?.centerIntercept).toBe(height);
        expect(sagittal!.centerIntercept).toBe(reference!.imagePoint!.x);
      }
      for (const bundle of [meridional, sagittal, spot]) {
        if (!bundle) continue;
        expect(
          bundle.validSampleCount +
            bundle.clippedSampleCount +
            bundle.unaimedSampleCount +
            bundle.blockedSampleCount +
            bundle.obstructedSampleCount! +
            bundle.straySampleCount!,
        ).toBe(bundle.sampleCount);
      }
    });
  });
});

describe("computeMeridionalComa", () => {
  it("returns a dense sampled coma result for Sonnar 50/1.5", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeMeridionalComa(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.sampleCount).toBe(MERIDIONAL_COMA_SAMPLE_COUNT);
    expect(result!.samples.length).toBe(MERIDIONAL_COMA_SAMPLE_COUNT);
    expect(result!.validSampleCount).toBeGreaterThanOrEqual(3);
    expect(result!.fieldAngleDeg).toBeGreaterThan(0);
    expect(isFinite(result!.centerIntercept)).toBe(true);
    expect(isFinite(result!.minIntercept)).toBe(true);
    expect(isFinite(result!.maxIntercept)).toBe(true);
    expect(isFinite(result!.spanMm)).toBe(true);
    expect(isFinite(result!.spanUm)).toBe(true);
  });

  it("uses dense sampling rather than the sparse display ray fractions", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeMeridionalComa(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.sampleCount).toBeGreaterThan(L.offAxisFractions.length);
  });

  it("returns a valid result at wide-open aperture", () => {
    const L = sharedApoLanthar50f2();
    const layout = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);
    const result = computeMeridionalComa(
      analysisRequestAt(L, {
        zPos: layout.z,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.validSampleCount).toBeGreaterThanOrEqual(3);
    expect(isFinite(result!.spanMm)).toBe(true);
  });

  it("falls back to outermost valid samples when marginal rays clip", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD } = apertureAt(L, 0, 0);
    const clippedStop = currentEPSD * 0.85;

    const result = computeMeridionalComa(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD: clippedStop,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.clippedSampleCount).toBeGreaterThan(0);
    // The fan ends trace no image point: vignetted, or (past a rim's edge the tracer cannot follow) not aimed.
    for (const end of [result!.samples[0], result!.samples[result!.samples.length - 1]]) {
      expect(end.imageHeight).toBeNull();
      expect(end.clipped || end.unaimedReason !== null).toBe(true);
    }
    expect(result!.lowerIntercept).toBeGreaterThanOrEqual(result!.minIntercept);
    expect(result!.upperIntercept).toBeLessThanOrEqual(result!.maxIntercept);
    expect(result!.signedOuterDeltaMm).toBeCloseTo(result!.upperRelativeIntercept - result!.lowerRelativeIntercept, 8);
    expect(result!.spanMm).toBeCloseTo(result!.maxRelativeIntercept - result!.minRelativeIntercept, 8);
  });

  it("returns null when vignetting leaves the fan too few rays", () => {
    const L = mkVignettedSingleElement(0.05);
    const { z: zPos } = doLayout(0, 0, L);

    const result = computeMeridionalComa(
      analysisRequestAt(L, { zPos, focusT: 0, zoomT: 0, currentEPSD: 12, currentPhysStopSD: 12 }),
    );
    expect(result).toBeNull();
  });

  it("updates with stopdown changes", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);

    const wideOpen = apertureAt(L, 0, 0);
    const stoppedDown = apertureAt(L, 0, 0.7);

    const wide = computeMeridionalComa(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD: wideOpen.currentEPSD,
        currentPhysStopSD: wideOpen.currentPhysStopSD,
      }),
    );
    const stopped = computeMeridionalComa(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD: stoppedDown.currentEPSD,
        currentPhysStopSD: stoppedDown.currentPhysStopSD,
      }),
    );

    expect(wide).not.toBeNull();
    expect(stopped).not.toBeNull();
    expect(stopped!.spanMm).not.toBeCloseTo(wide!.spanMm, 6);
  });

  it("updates with focus changes", () => {
    const L = build(NikonAF28f14DRaw);
    const infinity = apertureAt(L, 0, 0);
    const close = apertureAt(L, 0, 0);
    const { z: zInfinity } = doLayout(0, 0, L);
    const { z: zClose } = doLayout(0.8, 0, L);

    const atInfinity = computeMeridionalComa(
      analysisRequestAt(L, {
        zPos: zInfinity,
        focusT: 0,
        zoomT: 0,
        currentEPSD: infinity.currentEPSD,
        currentPhysStopSD: infinity.currentPhysStopSD,
      }),
    );
    const atClose = computeMeridionalComa(
      analysisRequestAt(L, {
        zPos: zClose,
        focusT: 0.8,
        zoomT: 0,
        currentEPSD: close.currentEPSD,
        currentPhysStopSD: close.currentPhysStopSD,
      }),
    );

    expect(atInfinity).not.toBeNull();
    expect(atClose).not.toBeNull();
    expect(atClose!.spanMm).not.toBeCloseTo(atInfinity!.spanMm, 6);
  });

  it("preserves the configured off-axis field fraction after the helper refactor", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeMeridionalComa(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    const fieldGeometry = computeAnalysisFieldGeometryAtState(0, 0, L);
    const geometry = computeOffAxisFieldGeometryScalar(
      analysisRequestAt(L, { zPos: zPos, focusT: 0, zoomT: 0, aberrationT: undefined }).preparedGeometry,
      L.offAxisFieldFrac,
      fieldGeometry,
    );
    expect(geometry).not.toBeNull();
    expect(result!.fieldAngleDeg).toBeCloseTo(geometry!.fieldAngleDeg, 8);
    expect(result!.fieldFraction).toBeCloseTo(L.offAxisFieldFrac, 8);
  });

  it("allows the detailed coma fan field fraction to be selected", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);
    const fieldGeometry = computeAnalysisFieldGeometryAtState(0, 0, L);

    const result = computeComaAnalysis(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
        aberrationT: 0,
        fieldGeometry,
        sampling: {
          comaDetailFieldFraction: 1,
        },
      }),
    );

    expect(result.meridionalComa).not.toBeNull();
    expect(result.sagittalComa).not.toBeNull();
    expect(result.meridionalComa!.fieldFraction).toBe(1);
    expect(result.sagittalComa!.fieldFraction).toBe(1);
    expect(result.meridionalComa!.fieldAngleDeg).toBeCloseTo(fieldGeometry.halfFieldDeg, 8);
  });

  it("matches the shared tangential bundle trace at the configured field", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeMeridionalComa(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();

    const fieldGeometry = computeAnalysisFieldGeometryAtState(0, 0, L);
    const geometry = computeOffAxisFieldGeometryScalar(
      analysisRequestAt(L, { zPos: zPos, focusT: 0, zoomT: 0, aberrationT: undefined }).preparedGeometry,
      L.offAxisFieldFrac,
      fieldGeometry,
    );
    expect(geometry).not.toBeNull();

    const bundle = traceOrthogonalOffAxisBundle(
      analysisRequestAt(L, {
        focusT: 0,
        zoomT: 0,
        currentEPSD: currentEPSD,
        currentPhysStopSD: currentPhysStopSD,
        aberrationT: undefined,
      }),
      "tangential",
      MERIDIONAL_COMA_SAMPLE_COUNT,
      geometry!,
    );
    expect(bundle).not.toBeNull();
    expect(result!.centerIntercept).toBeCloseTo(bundle!.chiefRay.imagePoint.y, 8);

    const tracedSamplesByIndex = new Map(bundle!.samples.map((sample) => [sample.sourceSampleIndex, sample]));
    for (const sample of result!.samples) {
      const traced = tracedSamplesByIndex.get(sample.index);
      if (sample.clipped) {
        expect(traced).toBeUndefined();
      } else {
        expect(traced).toBeDefined();
        expect(sample.imageHeight).toBeCloseTo(traced!.imagePoint.y, 8);
      }
    }
  });
});

describe("computeComaPreview", () => {
  it("returns four ordered preview fields for the current lens state", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeComaPreview(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.fieldFractions).toEqual(COMA_PREVIEW_FIELD_FRACTIONS);
    expect(result!.fields.map((field) => field.fieldFraction)).toEqual([0, 0.25, 0.5, 0.75]);
    expect(result!.fields.map((field) => field.label)).toEqual(["Center", "25%", "50%", "75%"]);
    expect(result!.fields).toHaveLength(4);
  });

  it("uses the analysis-limited image-format field angle", () => {
    const L = withImageFormat(sharedApoLanthar50f2(), "aps-c");
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);
    const geometry = computeAnalysisFieldGeometryAtState(0, 0, L);

    const result = computeComaPreview(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    const field = result!.fields.find((sample) => sample.fieldFraction === 0.75);
    expect(field).toBeDefined();
    expect(field!.usable).toBe(true);
    expect(field!.fieldAngleDeg).toBeCloseTo(geometry.halfFieldDeg * 0.75, 8);
  });

  it("returns dense samples for each usable preview tile", () => {
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeComaPreview(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.usableFieldCount).toBeGreaterThanOrEqual(2);

    for (const field of result!.fields.filter((sample) => sample.usable)) {
      expect(field.samples).toHaveLength(MERIDIONAL_COMA_SAMPLE_COUNT);
      expect(field.validSampleCount).toBeGreaterThanOrEqual(3);
      expect(field.fieldAngleDeg).toBeGreaterThanOrEqual(0);
    }
  });

  it("keeps the center field finite and chief-ray centered", () => {
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeComaPreview(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();

    const centerField = result!.fields[0];
    expect(centerField.fieldFraction).toBe(0);
    expect(centerField.usable).toBe(true);
    expect(centerField.fieldAngleDeg).toBeCloseTo(0, 8);
    expect(isFinite(centerField.chiefIntercept)).toBe(true);

    const chiefSample = centerField.samples.find((sample) => Math.abs(sample.pupilFraction) < 1e-9) ?? null;
    expect(chiefSample).not.toBeNull();
    expect(chiefSample!.relativeImageHeight).toBeCloseTo(0, 8);
  });

  it("exposes a shared normalization range across usable tiles", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeComaPreview(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.sharedRelativeHalfRangeMm).toBeGreaterThan(0);

    for (const field of result!.fields.filter((sample) => sample.usable)) {
      expect(Math.abs(field.minRelativeIntercept)).toBeLessThanOrEqual(result!.sharedRelativeHalfRangeMm + 1e-9);
      expect(Math.abs(field.maxRelativeIntercept)).toBeLessThanOrEqual(result!.sharedRelativeHalfRangeMm + 1e-9);
    }
  });

  it("returns null when fewer than two preview tiles are usable", () => {
    const L = mkVignettedSingleElement(0.2);
    const { z: zPos } = doLayout(0, 0, L);

    const result = computeComaPreview(
      analysisRequestAt(L, { zPos, focusT: 0, zoomT: 0, currentEPSD: 12, currentPhysStopSD: 12 }),
    );
    expect(result).toBeNull();
  });
});

describe("computeComaPointCloudPreview", () => {
  it("returns four ordered preview fields and preserves usable field count", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeComaPointCloudPreview(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.fieldFractions).toEqual(COMA_PREVIEW_FIELD_FRACTIONS);
    expect(result!.fields.map((field) => field.fieldFraction)).toEqual([0, 0.25, 0.5, 0.75]);
    expect(result!.fields.map((field) => field.label)).toEqual(["Center", "25%", "50%", "75%"]);
    expect(result!.usableFieldCount).toBe(result!.fields.filter((field) => field.usable).length);
    expect(result!.fields.filter((field) => field.usable).every((field) => field.points.length > 0)).toBe(true);
  });

  it("matches the shared circular bundle trace at an off-axis field", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeComaPointCloudPreview(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();

    const field = result!.fields.find((sample) => sample.fieldFraction === 0.5);
    expect(field).toBeDefined();
    expect(field!.usable).toBe(true);

    const fieldGeometry = computeAnalysisFieldGeometryAtState(0, 0, L);
    const geometry = computeOffAxisFieldGeometryScalar(
      analysisRequestAt(L, { zPos: zPos, focusT: 0, zoomT: 0, aberrationT: undefined }).preparedGeometry,
      field!.fieldFraction,
      fieldGeometry,
    );
    expect(geometry).not.toBeNull();

    const bundle = traceCircularOffAxisBundle(
      analysisRequestAt(L, {
        focusT: 0,
        zoomT: 0,
        currentEPSD: currentEPSD,
        currentPhysStopSD: currentPhysStopSD,
        aberrationT: undefined,
      }),
      COMA_PREVIEW_CIRCULAR_PUPIL_RING_SAMPLES,
      geometry!,
    );
    expect(bundle).not.toBeNull();
    expect(field!.validSampleCount).toBe(bundle!.validSampleCount);
    expect(field!.chiefIntercept).toBeCloseTo(bundle!.chiefRay.imagePoint.y, 8);

    const pointsBySourceIndex = new Map(field!.points.map((point) => [point.sourceSampleIndex, point]));
    for (const sample of bundle!.samples) {
      const point = pointsBySourceIndex.get(sample.sourceSampleIndex);
      expect(point).toBeDefined();
      expect(point!.tangentialImageHeight).toBeCloseTo(sample.imagePoint.y - bundle!.chiefRay.imagePoint.y, 8);
      expect(point!.sagittalImageHeight).toBeCloseTo(sample.imagePoint.x - bundle!.chiefRay.imagePoint.x, 8);
    }
  });

  it("keeps the center field centered and sagittally symmetric", () => {
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeComaPointCloudPreview(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();

    const centerField = result!.fields[0];
    expect(centerField.fieldFraction).toBe(0);
    expect(centerField.usable).toBe(true);

    const chiefPoint = centerField.points.find((point) => point.sourceSampleIndex === 0);
    expect(chiefPoint).toBeDefined();
    expect(chiefPoint!.tangentialImageHeight).toBeCloseTo(0, 8);
    expect(chiefPoint!.sagittalImageHeight).toBeCloseTo(0, 8);

    const mirroredPointPairs = centerField.points
      .filter((point) => point.sagittalImageHeight < 0)
      .map((point) => ({
        point,
        mirrored: centerField.points.find(
          (candidate) =>
            candidate.sourceSampleIndex !== point.sourceSampleIndex &&
            candidate.tangentialImageHeight === point.tangentialImageHeight &&
            candidate.sagittalImageHeight === -point.sagittalImageHeight,
        ),
      }));
    expect(mirroredPointPairs.some(({ mirrored }) => mirrored !== undefined)).toBe(true);

    const sagittalAverage =
      centerField.points.reduce((sum, point) => sum + point.sagittalImageHeight * point.weight, 0) /
      centerField.points.reduce((sum, point) => sum + point.weight, 0);
    expect(sagittalAverage).toBeCloseTo(0, 8);
  });

  it("survives clipped outer rays when enough valid samples remain", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD } = apertureAt(L, 0, 0);
    const clippedStop = currentEPSD * 0.85;

    const result = computeComaPointCloudPreview(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD: clippedStop,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.usableFieldCount).toBeGreaterThanOrEqual(2);
    expect(result!.fields.some((field) => field.clippedSampleCount > 0 && field.points.length > 0)).toBe(true);
  });

  it("returns null when fewer than two point-cloud preview tiles are usable", () => {
    const L = mkVignettedSingleElement(0.2);
    const { z: zPos } = doLayout(0, 0, L);

    const result = computeComaPointCloudPreview(
      analysisRequestAt(L, { zPos, focusT: 0, zoomT: 0, currentEPSD: 12, currentPhysStopSD: 12 }),
    );
    expect(result).toBeNull();
  });

  it("tracks tangential spread changes in the same direction as the meridional preview", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);

    const wideOpen = apertureAt(L, 0, 0);
    const stoppedDown = apertureAt(L, 0, 0.7);

    const wideMeridional = computeComaPreview(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD: wideOpen.currentEPSD,
        currentPhysStopSD: wideOpen.currentPhysStopSD,
      }),
    );
    const stoppedMeridional = computeComaPreview(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD: stoppedDown.currentEPSD,
        currentPhysStopSD: stoppedDown.currentPhysStopSD,
      }),
    );
    const widePointCloud = computeComaPointCloudPreview(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD: wideOpen.currentEPSD,
        currentPhysStopSD: wideOpen.currentPhysStopSD,
      }),
    );
    const stoppedPointCloud = computeComaPointCloudPreview(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD: stoppedDown.currentEPSD,
        currentPhysStopSD: stoppedDown.currentPhysStopSD,
      }),
    );

    expect(wideMeridional).not.toBeNull();
    expect(stoppedMeridional).not.toBeNull();
    expect(widePointCloud).not.toBeNull();
    expect(stoppedPointCloud).not.toBeNull();

    const meridionalDelta = stoppedMeridional!.sharedRelativeHalfRangeMm - wideMeridional!.sharedRelativeHalfRangeMm;
    const pointCloudDelta =
      stoppedPointCloud!.sharedTangentialHalfRangeMm - widePointCloud!.sharedTangentialHalfRangeMm;
    expect(Math.sign(pointCloudDelta)).toBe(Math.sign(meridionalDelta));
    expect(Math.abs(pointCloudDelta)).toBeGreaterThan(1e-6);
    expect(widePointCloud!.sharedTangentialHalfRangeMm).toBeGreaterThan(0);
    expect(stoppedPointCloud!.sharedTangentialHalfRangeMm).toBeGreaterThan(0);
  });

  it("responds to focus changes", () => {
    const L = build(NikonAF28f14DRaw);
    const infinity = apertureAt(L, 0, 0);
    const close = apertureAt(L, 0, 0);
    const { z: zInfinity } = doLayout(0, 0, L);
    const { z: zClose } = doLayout(0.8, 0, L);

    const atInfinity = computeComaPointCloudPreview(
      analysisRequestAt(L, {
        zPos: zInfinity,
        focusT: 0,
        zoomT: 0,
        currentEPSD: infinity.currentEPSD,
        currentPhysStopSD: infinity.currentPhysStopSD,
      }),
    );
    const atClose = computeComaPointCloudPreview(
      analysisRequestAt(L, {
        zPos: zClose,
        focusT: 0.8,
        zoomT: 0,
        currentEPSD: close.currentEPSD,
        currentPhysStopSD: close.currentPhysStopSD,
      }),
    );

    expect(atInfinity).not.toBeNull();
    expect(atClose).not.toBeNull();
    expect(atClose!.sharedTangentialHalfRangeMm).not.toBeCloseTo(atInfinity!.sharedTangentialHalfRangeMm, 6);
  });

  it("uses the fixed circular pupil pattern for sample counts", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeComaPointCloudPreview(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.fields.every((field) => field.sampleCount === COMA_PREVIEW_POINT_CLOUD_SAMPLE_COUNT)).toBe(true);
  });

  it("exposes positive finite shared sagittal and tangential half-ranges", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeComaPointCloudPreview(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.sharedTangentialHalfRangeMm).toBeGreaterThan(0);
    expect(result!.sharedSagittalHalfRangeMm).toBeGreaterThan(0);
    expect(result!.sharedSpotHalfRangeMm).toBe(
      Math.max(result!.sharedTangentialHalfRangeMm, result!.sharedSagittalHalfRangeMm),
    );
    expect(isFinite(result!.sharedTangentialHalfRangeMm)).toBe(true);
    expect(isFinite(result!.sharedSagittalHalfRangeMm)).toBe(true);
    expect(isFinite(result!.sharedSpotHalfRangeMm)).toBe(true);
  });

  it("records the weighted centroid and RMS spot radius for each usable field", () => {
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeComaPointCloudPreview(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();

    const centerField = result!.fields[0];
    expect(centerField.usable).toBe(true);

    const totalWeight = centerField.points.reduce((sum, point) => sum + point.weight, 0);
    const tangentialCentroid =
      centerField.points.reduce((sum, point) => sum + point.tangentialImageHeight * point.weight, 0) / totalWeight;
    const sagittalCentroid =
      centerField.points.reduce((sum, point) => sum + point.sagittalImageHeight * point.weight, 0) / totalWeight;
    const rmsRadius = Math.sqrt(
      centerField.points.reduce((sum, point) => {
        const dx = point.tangentialImageHeight - tangentialCentroid;
        const dy = point.sagittalImageHeight - sagittalCentroid;
        return sum + point.weight * (dx * dx + dy * dy);
      }, 0) / totalWeight,
    );

    expect(centerField.centroidTangentialImageHeight).toBeCloseTo(tangentialCentroid, 8);
    expect(centerField.centroidSagittalImageHeight).toBeCloseTo(sagittalCentroid, 8);
    expect(centerField.rmsRadiusMm).toBeCloseTo(rmsRadius, 8);
    expect(centerField.rmsRadiusUm).toBeCloseTo(rmsRadius * 1000, 8);
    expect(centerField.centroidTangentialImageHeight).toBeCloseTo(0, 8);

    /* The enclosed-energy radii order themselves and stay inside the farthest ray. */
    const farthestUm =
      1000 *
      Math.max(
        ...centerField.points.map((point) =>
          Math.hypot(point.tangentialImageHeight - tangentialCentroid, point.sagittalImageHeight - sagittalCentroid),
        ),
      );
    expect(centerField.ee50RadiusUm).toBeGreaterThan(0);
    expect(centerField.ee80RadiusUm!).toBeGreaterThanOrEqual(centerField.ee50RadiusUm!);
    expect(centerField.ee80RadiusUm!).toBeLessThanOrEqual(farthestUm);
  });
});

describe("computeComaAnalysis", () => {
  it("returns the shared coma bundle with current-field fans and preview descriptors", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeComaAnalysis(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );

    expect(result.meridionalComa).not.toBeNull();
    expect(result.sagittalComa).not.toBeNull();
    expect(result.pointCloudPreview).not.toBeNull();
    expect(result.pointCloudPreview!.usableFieldCount).toBeGreaterThanOrEqual(2);

    const outerField =
      result.pointCloudPreview!.fields.find((field) => field.fieldFraction === 0.75 && field.usable) ?? null;
    expect(outerField).not.toBeNull();
    expect(["toward-edge", "toward-center", "balanced"]).toContain(outerField!.tailDirection);
    expect(outerField!.tailSkewRatio).toBeGreaterThanOrEqual(1);
    expect(outerField!.sagittalToTangentialRatio).toBeGreaterThanOrEqual(0);
  });

  it("matches when using precomputed field geometry", () => {
    const L = sharedSonnar50f15();
    const focusT = 0.25;
    const zoomT = 0;
    const { z: zPos } = doLayout(focusT, zoomT, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, zoomT, 0);
    const geometry = computeAnalysisFieldGeometryAtState(focusT, zoomT, L);

    expect(
      computeComaAnalysis(
        analysisRequestAt(L, {
          zPos,
          focusT,
          zoomT,
          currentEPSD,
          currentPhysStopSD,
          aberrationT: 0,
          fieldGeometry: geometry,
        }),
      ),
    ).toEqual(
      computeComaAnalysis(
        analysisRequestAt(L, {
          zPos,
          focusT,
          zoomT,
          currentEPSD,
          currentPhysStopSD,
        }),
      ),
    );
  });
});

describe("computeSagittalComa", () => {
  it("returns a finite result for a real lens", () => {
    const L = build(NikonAF28f14DRaw);
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeSagittalComa(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.fieldAngleDeg).toBeGreaterThan(0);
    expect(result!.validSampleCount).toBeGreaterThanOrEqual(3);
    expect(isFinite(result!.spanMm)).toBe(true);
    expect(isFinite(result!.centerIntercept)).toBe(true);
    expect(result!.spanUm).toBeCloseTo(result!.spanMm * 1000, 8);
  });

  it("differs from meridional coma for an asymmetric off-axis field", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const sagittal = computeSagittalComa(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    const meridional = computeMeridionalComa(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );

    expect(sagittal).not.toBeNull();
    expect(meridional).not.toBeNull();
    // Sagittal and meridional spans should generally differ
    expect(sagittal!.spanMm).not.toBeCloseTo(meridional!.spanMm, 4);
  });

  it("returns null for zero field angle", () => {
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    // ApoLanthar has offAxisFieldFrac that should give a non-zero field angle,
    // but a lens with zero field angle should return null
    const emptyLens = registerRuntimeFixture({ ...L, offAxisFieldFrac: 0 } as RuntimeLens);
    const result = computeSagittalComa(
      analysisRequestAt(emptyLens, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    // At field fraction 0, fieldAngleDeg is 0, so it should return null
    expect(result).toBeNull();
  });

  it("returns valid result at wide-open aperture", () => {
    const L = sharedApoLanthar50f2();
    const layout = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);
    const result = computeSagittalComa(
      analysisRequestAt(L, {
        zPos: layout.z,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.validSampleCount).toBeGreaterThanOrEqual(3);
    expect(isFinite(result!.spanMm)).toBe(true);
  });

  it("extracts x-coordinate intercepts (not y)", () => {
    const L = build(NikonAF28f14DRaw);
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeSagittalComa(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();

    // The center intercept should be near zero for x (sagittal direction on-axis in x)
    // while meridional center intercept is the chief ray image height (non-zero)
    const meridional = computeMeridionalComa(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(meridional).not.toBeNull();
    expect(Math.abs(result!.centerIntercept)).toBeLessThan(Math.abs(meridional!.centerIntercept));
  });

  it("responds to aperture changes", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);

    const wideOpen = apertureAt(L, 0, 0);
    const stoppedDown = apertureAt(L, 0, 0.7);

    const wide = computeSagittalComa(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD: wideOpen.currentEPSD,
        currentPhysStopSD: wideOpen.currentPhysStopSD,
      }),
    );
    const stopped = computeSagittalComa(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD: stoppedDown.currentEPSD,
        currentPhysStopSD: stoppedDown.currentPhysStopSD,
      }),
    );

    expect(wide).not.toBeNull();
    expect(stopped).not.toBeNull();
    // Stopping down should reduce coma span
    expect(Math.abs(stopped!.spanMm)).toBeLessThan(Math.abs(wide!.spanMm));
  });
});

describe("computeFieldCurvature", () => {
  it("measures shifts from a curved image surface where the chief ray lands", () => {
    const flat = buildCurvedImageLens(null);
    const curved = buildCurvedImageLens({ R: -1 / flat.petzvalSum, sd: 30 });
    /* One field sweep for both: on the curved surface a field's lateral height is smaller, which would move the
     * format-limited half-field. */
    const fieldGeometry = computeAnalysisFieldGeometryAtState(0, 0, flat);
    const flatResult = computeFieldCurvature(analysisRequestAt(flat, { fieldGeometry }))!;
    const curvedResult = computeFieldCurvature(analysisRequestAt(curved, { fieldGeometry }))!;
    expect(flatResult.fields.every((field) => field.imageSurfaceSagMm === undefined)).toBe(true);

    const fields = curvedResult.fields.filter((field) => field.usable && field.fieldFraction > 0);
    expect(fields.length).toBeGreaterThan(1);
    for (const field of fields) {
      const twin = flatResult.fields.find((candidate) => candidate.fieldFraction === field.fieldFraction)!;
      const sag = field.imageSurfaceSagMm!;
      /* The same rays focus at the same z; only the surface they are measured from moves, by its sag there. */
      expect(sag).toBeLessThan(0);
      expect(field.tangentialBestFocusZ).toBeCloseTo(twin.tangentialBestFocusZ, 9);
      expect(field.tangentialShiftMm).toBeCloseTo(twin.tangentialShiftMm - sag, 9);
      expect(field.sagittalShiftMm).toBeCloseTo(twin.sagittalShiftMm - sag, 9);
      /* A sensor curved to the Petzval radius lies on the Petzval surface. */
      expect(Math.abs(field.petzvalShiftMm)).toBeLessThan(1e-9);
    }
  });

  it("returns an ordered field sweep for a representative prime lens", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.fieldFractions).toEqual(FIELD_CURVATURE_FIELD_FRACTIONS);
    expect(result!.curveFieldFractions).toEqual(FIELD_CURVATURE_CURVE_FIELD_FRACTIONS);
    expect(result!.fields.map((field) => field.fieldFraction)).toEqual([0, 0.25, 0.5, 0.75, 1]);
    expect(result!.curveFields.map((field) => field.fieldFraction)).toEqual(FIELD_CURVATURE_CURVE_FIELD_FRACTIONS);
    expect(result!.fields.map((field) => field.label)).toEqual(["Center", "25%", "50%", "75%", "100%"]);
    expect(result!.curveFields[0]?.label).toBe("Center");
    expect(result!.curveFields[result!.curveFields.length - 1]?.label).toBe("100%");
    expect(result!.usableFieldCount).toBeGreaterThanOrEqual(2);
    expect(result!.sharedFocusShiftHalfRangeMm).toBeGreaterThan(0);
  });

  it("matches when using precomputed field geometry", () => {
    const L = sharedSonnar50f15();
    const focusT = 0.25;
    const zoomT = 0;
    const { z: zPos } = doLayout(focusT, zoomT, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, zoomT, 0);
    const geometry = computeAnalysisFieldGeometryAtState(focusT, zoomT, L);

    expect(
      computeFieldCurvature(
        analysisRequestAt(L, {
          zPos,
          focusT,
          zoomT,
          currentEPSD,
          currentPhysStopSD,
          aberrationT: 0,
          fieldGeometry: geometry,
        }),
        false,
      ),
    ).toEqual(
      computeFieldCurvature(
        analysisRequestAt(L, {
          zPos,
          focusT,
          zoomT,
          currentEPSD,
          currentPhysStopSD,
        }),
      ),
    );
    expect(
      computeFieldCurvature(
        analysisRequestAt(L, {
          zPos,
          focusT,
          zoomT,
          currentEPSD,
          currentPhysStopSD,
          aberrationT: 0,
          fieldGeometry: geometry,
        }),
        true,
      ),
    ).toEqual(
      computeFieldCurvature(
        analysisRequestAt(L, {
          zPos,
          focusT,
          zoomT,
          currentEPSD,
          currentPhysStopSD,
        }),
        true,
      ),
    );
  });

  it("computes a bundled monochrome and chromatic result equal to separate calls", () => {
    const L = sharedNikkorZ70200();
    const focusT = 0.25;
    const zoomT = 1;
    const { z: zPos } = doLayout(focusT, zoomT, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, zoomT, 0);
    const geometry = computeAnalysisFieldGeometryAtState(focusT, zoomT, L);

    const bundle = computeFieldCurvatureBundle(
      analysisRequestAt(L, {
        zPos,
        focusT,
        zoomT,
        currentEPSD,
        currentPhysStopSD,
        aberrationT: 0,
        fieldGeometry: geometry,
      }),
    );

    expect(bundle.fieldCurvature).toEqual(
      computeFieldCurvature(
        analysisRequestAt(L, {
          zPos,
          focusT,
          zoomT,
          currentEPSD,
          currentPhysStopSD,
          aberrationT: 0,
          fieldGeometry: geometry,
        }),
        false,
      ),
    );
    expect(bundle.chromaticFieldCurvature).toEqual(
      computeFieldCurvature(
        analysisRequestAt(L, {
          zPos,
          focusT,
          zoomT,
          currentEPSD,
          currentPhysStopSD,
          aberrationT: 0,
          fieldGeometry: geometry,
        }),
        true,
      ),
    );
  });

  it("uses the analysis-limited image-format edge for the 100% field", () => {
    const L = withImageFormat(sharedApoLanthar50f2(), "aps-c");
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);
    const geometry = computeAnalysisFieldGeometryAtState(0, 0, L);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    const edgeField = result!.fields.find((field) => field.fieldFraction === 1);
    expect(edgeField).toBeDefined();
    expect(edgeField!.usable).toBe(true);
    expect(edgeField!.fieldAngleDeg).toBeCloseTo(geometry.halfFieldDeg, 8);
  });

  it("keeps the dense curve sweep aligned with the standard checkpoint fields", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.curveFields.length).toBeGreaterThan(result!.fields.length);

    for (const checkpoint of result!.fields) {
      const curveField = result!.curveFields.find((field) => field.fieldFraction === checkpoint.fieldFraction);
      expect(curveField).toBeDefined();
      expect(curveField!.label).toBe(checkpoint.label);
      expect(curveField!.tangentialBestFocusZ).toBeCloseTo(checkpoint.tangentialBestFocusZ, 10);
      expect(curveField!.sagittalBestFocusZ).toBeCloseTo(checkpoint.sagittalBestFocusZ, 10);
      expect(curveField!.petzvalBestFocusZ).toBeCloseTo(checkpoint.petzvalBestFocusZ, 10);
      expect(curveField!.tangentialShiftMm).toBeCloseTo(checkpoint.tangentialShiftMm, 10);
      expect(curveField!.sagittalShiftMm).toBeCloseTo(checkpoint.sagittalShiftMm, 10);
      expect(curveField!.astigmaticDifferenceMm).toBeCloseTo(checkpoint.astigmaticDifferenceMm, 10);
    }
  });

  it("returns a finite result for a zoom lens at the tele end", () => {
    const L = sharedNikkorZ70200();
    const { z: zPos } = doLayout(0, 1, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 1, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 1,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(isFinite(result!.maxAstigmaticDifferenceUm)).toBe(true);
    expect(Number.isFinite(result!.edgeTangentialShiftMm)).toBe(true);
    expect(Number.isFinite(result!.edgeSagittalShiftMm)).toBe(true);
  });

  it("matches the standardized parabasal solve at an off-axis field and keeps the dense real-ray solve as a diagnostic", () => {
    const L = build(NikonAF28f14DRaw);
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();

    const field = result!.fields.find((sample) => sample.fieldFraction === 0.75);
    expect(field).toBeDefined();
    expect(field!.usable).toBe(true);

    const stateGeometry = computeAnalysisFieldGeometryAtState(0, 0, L);
    const geometry = computeOffAxisFieldGeometryScalar(
      analysisRequestAt(L, { zPos: zPos, focusT: 0, zoomT: 0, aberrationT: undefined }).preparedGeometry,
      field!.fieldFraction,
      stateGeometry,
    );
    expect(geometry).not.toBeNull();
    const standardizedField = standardizedFieldFocusAt(L, geometry!, 0, 0, currentEPSD, currentPhysStopSD);

    const tangentialBundle = traceOrthogonalOffAxisBundle(
      analysisRequestAt(L, {
        focusT: 0,
        zoomT: 0,
        currentEPSD: currentEPSD,
        currentPhysStopSD: currentPhysStopSD,
        aberrationT: undefined,
      }),
      "tangential",
      MERIDIONAL_COMA_SAMPLE_COUNT,
      geometry!,
    );
    const sagittalBundle = traceOrthogonalOffAxisBundle(
      analysisRequestAt(L, {
        focusT: 0,
        zoomT: 0,
        currentEPSD: currentEPSD,
        currentPhysStopSD: currentPhysStopSD,
        aberrationT: undefined,
      }),
      "sagittal",
      MERIDIONAL_COMA_SAMPLE_COUNT,
      geometry!,
    );

    expect(tangentialBundle).not.toBeNull();
    expect(sagittalBundle).not.toBeNull();
    expect(field!.tangentialBestFocusZ).toBeCloseTo(standardizedField.tangentialBestFocusZ, 8);
    expect(field!.sagittalBestFocusZ).toBeCloseTo(standardizedField.sagittalBestFocusZ, 8);
    expect(field!.chiefImageHeight).toBeCloseTo(standardizedField.chiefImageHeight, 8);
    expect(field!.validSampleCount).toBe(standardizedField.validSampleCount);
    expect(field!.diagnosticTangentialBestFocusZ).toBeCloseTo(
      bestFocusPlaneForDirection(tangentialBundle!, "tangential"),
      8,
    );
    expect(field!.diagnosticSagittalBestFocusZ).toBeCloseTo(bestFocusPlaneForDirection(sagittalBundle!, "sagittal"), 8);
  });

  it("keeps the center-field astigmatic difference at zero", () => {
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.fields[0].fieldFraction).toBe(0);
    expect(result!.fields[0].astigmaticDifferenceUm).toBeCloseTo(0, 8);
  });

  it("keeps the center-field standardized curves coincident and preserves the dense real-ray diagnostic", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();

    const centerField = result!.fields[0];
    expect(centerField.usable).toBe(true);
    expect(centerField.tangentialBestFocusZ).toBeCloseTo(centerField.sagittalBestFocusZ, 6);
    expect(centerField.diagnosticTangentialBestFocusZ).toBeDefined();
    expect(centerField.diagnosticSagittalBestFocusZ).toBeDefined();
    expect(centerField.diagnosticTangentialBestFocusZ).toBeCloseTo(centerField.diagnosticSagittalBestFocusZ!, 6);
  });

  it("keeps the standardized off-axis field curve distinct from the dense real-ray diagnostic", () => {
    const L = build(NikonAF28f14DRaw);
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();

    const offAxisField = result!.fields.find((field) => field.usable && field.fieldFraction === 0.75);
    expect(offAxisField).toBeDefined();
    expect(offAxisField!.diagnosticTangentialShiftMm).toBeDefined();
    expect(offAxisField!.diagnosticSagittalShiftMm).toBeDefined();
    expect(offAxisField!.tangentialShiftMm).not.toBeCloseTo(offAxisField!.diagnosticTangentialShiftMm!, 5);
    expect(offAxisField!.sagittalShiftMm).not.toBeCloseTo(offAxisField!.diagnosticSagittalShiftMm!, 5);
  });

  it("leaves out a real-ray field focus whose surviving fan is one-sided", () => {
    // 3 mm rims 20 mm ahead of the stop cut the full field's tangential fan to −1…0 of the stop radius. A fit to one
    // side reads coma as defocus, so that field has no real-ray focus; at 0.75 the fan still reaches past 0.25.
    const base = buildSimplePositiveElementLens();
    const L = build({
      ...constructionFixtureData(base),
      key: "test-field-curve-one-sided-fan",
      surfaces: [
        { label: "1", R: 50, nd: 1.5168, sd: 3, d: 5, elemId: 1 },
        { label: "2", R: 1e15, nd: 1, sd: 3, d: 20, elemId: 0 },
        { label: "STO", R: 1e15, nd: 1, sd: 2, d: 40, elemId: 0 },
      ],
    });
    const request = analysisRequestAt(L, { currentEPSD: 3, currentPhysStopSD: 2 });
    const result = computeFieldCurvature(request)!;
    const stateGeometry = computeAnalysisFieldGeometryAtState(0, 0, L, 0);
    const tangentialReach = (fieldFraction: number) => {
      const geometry = computeOffAxisFieldGeometryScalar(request.preparedGeometry, fieldFraction, stateGeometry)!;
      const bundle = traceOrthogonalOffAxisBundle(request, "tangential", MERIDIONAL_COMA_SAMPLE_COUNT, geometry)!;
      return Math.max(...bundle.samples.map((sample) => sample.pupilFraction ?? 0));
    };
    const at = (fieldFraction: number) => result.fields.find((field) => field.fieldFraction === fieldFraction)!;
    expect(tangentialReach(1)).toBeLessThan(0.25);
    expect(at(1).usable).toBe(true);
    expect(at(1).diagnosticTangentialShiftMm).toBeUndefined();
    expect(at(1).diagnosticSagittalShiftMm).toBeUndefined();
    expect(at(1).diagnosticUnavailableReason).toBe("one-sided-fan");
    expect(tangentialReach(0.75)).toBeGreaterThanOrEqual(0.25);
    expect(at(0.75).diagnosticTangentialShiftMm).toBeDefined();
    expect(at(0.75).diagnosticUnavailableReason).toBeUndefined();
  });

  it("shows measurable astigmatic separation away from center", () => {
    const L = build(NikonAF28f14DRaw);
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();

    const offAxisFields = result!.fields.filter((field) => field.usable && field.fieldFraction > 0);
    expect(offAxisFields.length).toBeGreaterThan(0);
    expect(offAxisFields.some((field) => Math.abs(field.astigmaticDifferenceUm) > 1)).toBe(true);
  });

  it("does not fall back to mirroring the tangential solve about the Petzval mean", () => {
    const L = build(NikonAF28f14DRaw);
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();

    const offAxisField = [...result!.fields].reverse().find((field) => field.usable && field.fieldFraction > 0);
    expect(offAxisField).toBeDefined();

    const mirroredSagittal = 2 * offAxisField!.petzvalBestFocusZ - offAxisField!.tangentialBestFocusZ;
    expect(offAxisField!.sagittalBestFocusZ).not.toBeCloseTo(mirroredSagittal, 6);
  });

  it("changes with focus", () => {
    const L = build(NikonAF28f14DRaw);
    const infinity = apertureAt(L, 0, 0);
    const close = apertureAt(L, 0, 0);
    const { z: zInfinity } = doLayout(0, 0, L);
    const { z: zClose } = doLayout(0.8, 0, L);

    const atInfinity = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos: zInfinity,
        focusT: 0,
        zoomT: 0,
        currentEPSD: infinity.currentEPSD,
        currentPhysStopSD: infinity.currentPhysStopSD,
      }),
    );
    const atClose = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos: zClose,
        focusT: 0.8,
        zoomT: 0,
        currentEPSD: close.currentEPSD,
        currentPhysStopSD: close.currentPhysStopSD,
      }),
    );

    expect(atInfinity).not.toBeNull();
    expect(atClose).not.toBeNull();
    expect(atClose!.edgeTangentialShiftMm).not.toBeCloseTo(atInfinity!.edgeTangentialShiftMm!, 6);
  });

  it("changes with zoom", () => {
    const L = sharedNikkorZ70200();
    const wide = apertureAt(L, 0, 0);
    const tele = apertureAt(L, 1, 0);
    const { z: zWide } = doLayout(0, 0, L);
    const { z: zTele } = doLayout(0, 1, L);

    const atWide = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos: zWide,
        focusT: 0,
        zoomT: 0,
        currentEPSD: wide.currentEPSD,
        currentPhysStopSD: wide.currentPhysStopSD,
      }),
    );
    const atTele = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos: zTele,
        focusT: 0,
        zoomT: 1,
        currentEPSD: tele.currentEPSD,
        currentPhysStopSD: tele.currentPhysStopSD,
      }),
    );

    expect(atWide).not.toBeNull();
    expect(atTele).not.toBeNull();
    expect(atTele!.edgeTangentialShiftMm).not.toBeCloseTo(atWide!.edgeTangentialShiftMm!, 6);
  });

  it("returns null for invalid inputs", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);

    expect(
      computeFieldCurvature(analysisRequestAt(L, { zPos, focusT: 0, zoomT: 0, currentEPSD: 0, currentPhysStopSD: 0 })),
    ).toBeNull();
    expect(computeFieldCurvature(withoutSurfaces(analysisRequestForLens(L)))).toBeNull();
  });

  it("returns zero astigmatism at center for a second lens (Sonnar 50/1.5)", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.fields[0].astigmaticDifferenceMm).toBeCloseTo(0, 8);
    expect(result!.fields[0].astigmaticDifferenceUm).toBeCloseTo(0, 8);
  });

  it("produces non-zero Petzval shift at off-axis fields for a lens with finite Petzval sum", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();

    const offAxisFields = result!.fields.filter((field) => field.usable && field.fieldFraction > 0);
    expect(offAxisFields.length).toBeGreaterThan(0);
    // Petzval shift should be non-zero for off-axis fields when petzvalSum is finite
    expect(offAxisFields.some((field) => Math.abs(field.petzvalShiftMm) > 1e-6)).toBe(true);
  });

  it("keeps Petzval shift proportional to image height squared (small-angle regime)", () => {
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();

    // Compare 25% and 50% fields: at small angles, Petzval shift ~ h^2
    const f25 = result!.fields.find((f) => f.fieldFraction === 0.25);
    const f50 = result!.fields.find((f) => f.fieldFraction === 0.5);
    if (f25 && f50 && f25.usable && f50.usable && Math.abs(f25.petzvalShiftMm) > 1e-6) {
      const ratio = f50.petzvalShiftMm / f25.petzvalShiftMm;
      // Image height ratio ~ 2, so shift ratio should be ~ 4 (h^2 dependence)
      // Allow generous tolerance since this is only approximate
      expect(ratio).toBeGreaterThan(2);
      expect(ratio).toBeLessThan(6);
    }
  });

  it("places positive-Petzval curvature toward the lens independently of astigmatic focus", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    // Converging system should have positive petzvalSum
    expect(L.petzvalSum).toBeGreaterThan(0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();

    // Check the 50% field — all three curves should shift in the same direction
    const f50 = result!.fields.find((f) => f.fieldFraction === 0.5);
    expect(f50).toBeDefined();
    expect(f50!.usable).toBe(true);

    // A positive Petzval sum fixes the curvature direction; astigmatism can
    // put tangential or sagittal best focus on the other side of the image plane.
    const pShift = f50!.petzvalShiftMm;
    expect(pShift).toBeLessThan(-0.01);
    const radius = 1 / L.petzvalSum;
    // The shifted point lies on the Petzval circle centered at z = -radius.
    expect((radius + pShift) ** 2 + f50!.chiefImageHeight ** 2).toBeCloseTo(radius ** 2, 8);
  });

  it("produces astigmatic difference as S minus T (signed convention)", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();

    const offAxisFields = result!.fields.filter((f) => f.usable && f.fieldFraction > 0);
    for (const field of offAxisFields) {
      const expected = field.sagittalBestFocusZ - field.tangentialBestFocusZ;
      expect(field.astigmaticDifferenceMm).toBeCloseTo(expected, 10);
      expect(field.astigmaticDifferenceUm).toBeCloseTo(field.astigmaticDifferenceMm * 1000, 6);
    }
  });

  it("includes diagnostic shifts in sharedFocusShiftHalfRangeMm", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();

    // The shared range should cover all diagnostic shifts
    const allFields = [...result!.fields, ...result!.curveFields].filter((f) => f.usable);
    for (const field of allFields) {
      const diagnosticT = Math.abs(field.diagnosticTangentialShiftMm ?? 0);
      const diagnosticS = Math.abs(field.diagnosticSagittalShiftMm ?? 0);
      expect(result!.sharedFocusShiftHalfRangeMm).toBeGreaterThanOrEqual(diagnosticT - 1e-9);
      expect(result!.sharedFocusShiftHalfRangeMm).toBeGreaterThanOrEqual(diagnosticS - 1e-9);
    }
  });

  it("produces both parabasal and real-ray results at off-axis fields", () => {
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();

    // Off-axis fields should have both parabasal and diagnostic values
    const offAxisFields = result!.fields.filter((f) => f.usable && f.fieldFraction > 0);
    expect(offAxisFields.length).toBeGreaterThan(0);
    for (const field of offAxisFields) {
      expect(isFinite(field.tangentialShiftMm)).toBe(true);
      expect(isFinite(field.sagittalShiftMm)).toBe(true);
      // Diagnostic values should be present (may be undefined only if tracing fails)
      if (field.diagnosticTangentialShiftMm !== undefined) {
        expect(isFinite(field.diagnosticTangentialShiftMm)).toBe(true);
        expect(isFinite(field.diagnosticSagittalShiftMm!)).toBe(true);
      }
    }
  });

  it("computes non-null chromatic field shifts for a dispersive lens", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
      true,
    );
    expect(result).not.toBeNull();
    expect(result!.chromaticFocusSpreadMm).not.toBeNull();
    expect(result!.chromaticFocusSpreadMm).toBeGreaterThan(0);

    // At least one usable off-axis field should have chromatic shifts
    const usableFields = result!.fields.filter((f) => f.usable && f.fieldFraction > 0);
    expect(usableFields.length).toBeGreaterThan(0);
    const withShifts = usableFields.filter((f) => f.chromaticFieldShifts !== null);
    expect(withShifts.length).toBeGreaterThan(0);

    // R and B should have different tangential shifts at off-axis fields
    for (const field of withShifts) {
      const rShift = field.chromaticFieldShifts!.find((s) => s.channel === "R");
      const bShift = field.chromaticFieldShifts!.find((s) => s.channel === "B");
      expect(rShift).toBeDefined();
      expect(bShift).toBeDefined();
      expect(rShift!.tangentialShiftMm).not.toBeCloseTo(bShift!.tangentialShiftMm, 4);
    }
  });

  it("returns null chromatic data when chromatic flag is false", () => {
    const L = sharedSonnar50f15();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    );
    expect(result).not.toBeNull();
    expect(result!.chromaticFocusSpreadMm).toBeNull();
    for (const field of result!.fields) {
      expect(field.chromaticFieldShifts).toBeNull();
    }
  });

  it("includes all four spectral channels (R, G, B, V) in chromatic shifts", () => {
    const L = sharedApoLanthar50f2();
    const { z: zPos } = doLayout(0, 0, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, 0, 0);

    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos,
        focusT: 0,
        zoomT: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
      true,
    );
    expect(result).not.toBeNull();

    const usableFields = result!.fields.filter((f) => f.usable && f.chromaticFieldShifts !== null);
    for (const field of usableFields) {
      const channels = field.chromaticFieldShifts!.map((s) => s.channel);
      expect(channels).toEqual(["R", "G", "B", "V"]);
    }
  });
});

describe("entrancePupilAtState", () => {
  it("scales linearly with the physical stop at a fixed optical state", () => {
    const L = sharedNikkorZ70200();

    const wideOpen = entrancePupilAtState(L.stopPhysSD, 0, 1, L);
    const halfStop = entrancePupilAtState(L.stopPhysSD * 0.5, 0, 1, L);

    expect(halfStop.epSD).toBeCloseTo(wideOpen.epSD * 0.5, 6);
  });

  it("changes with focus on a floating-focus design", () => {
    const L = build(NikonAF28f14DRaw);

    const atInfinity = entrancePupilAtState(L.stopPhysSD, 0, 0, L);
    const atCloseFocus = entrancePupilAtState(L.stopPhysSD, 0.8, 0, L);

    expect(Math.abs(atCloseFocus.epSD - atInfinity.epSD)).toBeGreaterThan(1e-4);
    expect(Math.abs(atCloseFocus.epSD - epAtZoom(0, L))).toBeGreaterThan(1e-4);
  });
});

describe("analytic chief-relative parabasal focus", () => {
  it.each([200, 4000])("matches a plano-convex Snell crossing with R=%s mm", (radius) => {
    const base = buildSimplePositiveElementLens();
    const n = 1.5;
    const L = build({
      ...constructionFixtureData(base),
      focalLengthDesign: 2 * radius,
      elements: [{ ...constructionFixtureData(base).elements[0], nd: n }],
      surfaces: [
        { label: "STO", R: 1e15, nd: 1, sd: 15, d: 1, elemId: 0 },
        { label: "1", R: radius, nd: n, sd: 15, d: 5, elemId: 1 },
        { label: "2", R: 1e15, nd: 1, sd: 15, d: 2 * radius, elemId: 0 },
      ],
    });
    const { z } = doLayout(0, 0, L);
    const result = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos: z,
        focusT: 0,
        zoomT: 0,
        currentEPSD: 1,
        currentPhysStopSD: 15,
        aberrationT: 0,
        fieldGeometry: { halfFieldDeg: 0.001, yRatio: 1, b: 1, epRatio: 1 },
        sampling: { fieldCurvatureFieldFractions: [0, 0.001], fieldCurvatureCurveFieldFractions: [0, 0.001] },
      }),
      true,
    );
    expect(result).not.toBeNull();
    const center = result!.fields[0];
    // Exact Snell refraction at a spherical entrance and a planar exit, independent of the tracer.
    const h = 0.01;
    const cosIncident = Math.sqrt(1 - (h / radius) ** 2);
    const cosGlass = Math.sqrt(1 - (h / (n * radius)) ** 2);
    const normalScale = cosIncident / n - cosGlass;
    const dy = (normalScale * h) / radius;
    const dz = 1 / n - normalScale * cosIncident;
    const frontZ = 1 + (h * h) / (radius * (1 + cosIncident));
    const rearHeight = h + (dy / dz) * (6 - frontZ);
    const exitDy = n * dy;
    const expected = 6 - (rearHeight * Math.sqrt(1 - exitDy * exitDy)) / exitDy;
    const budget = Math.max(1e-7, 1e-10 * Math.abs(expected));
    expect(center.usable).toBe(true);
    expect(center.validSampleCount).toBe(4);
    expect(center.clippedSampleCount).toBe(0);
    expect(Math.abs(center.tangentialBestFocusZ - expected)).toBeLessThanOrEqual(budget);
    expect(Math.abs(center.sagittalBestFocusZ - expected)).toBeLessThanOrEqual(budget);
    expect(center.sagittalBestFocusZ).toBe(center.tangentialBestFocusZ);
    expect(center.chromaticFieldShifts?.map(({ channel }) => channel)).toEqual(["R", "G", "B", "V"]);
    const clipped = computeFieldCurvature(
      analysisRequestAt(L, {
        zPos: z,
        focusT: 0,
        zoomT: 0,
        currentEPSD: 1,
        currentPhysStopSD: 0.005,
        aberrationT: 0,
        fieldGeometry: { halfFieldDeg: 0.001, yRatio: 1, b: 1, epRatio: 1 },
        sampling: { fieldCurvatureFieldFractions: [0, 0.001], fieldCurvatureCurveFieldFractions: [0, 0.001] },
      }),
      false,
    );
    expect(clipped).toBeNull();
  });
});

describe("folded field curvature and astigmatism", () => {
  const primaryData = CATALOG_CONSTRUCTION_FIXTURES["reference-spherical-primary-mirror"];
  const manginData = CATALOG_CONSTRUCTION_FIXTURES["reference-mangin-second-surface-mirror"];

  function requestAtField(lens: RuntimeLens, halfFieldDeg: number) {
    const fieldGeometry = { ...computeAnalysisFieldGeometryAtState(0, 0, lens), halfFieldDeg };
    return analysisRequestAt(lens, { fieldGeometry });
  }

  it("measures the concentric mirror's annulus-zone foci from the axial zone", () => {
    const [stop, ...mirror] = primaryData.surfaces;
    const lens = build({
      ...primaryData,
      surfaces: [
        { ...stop, d: 1 },
        { ...stop, label: "OBS", d: 199, sd: 6, interaction: { type: "block" } },
        ...mirror,
      ],
      opticalPath: {
        surfaceOrder: ["STO", "OBS", "M1"],
        imagePlane: { z: 100, label: "IMG" },
        maxInteractions: 4,
      },
    });
    const request = requestAtField(lens, 2);
    const bundle = computeFieldCurvatureBundle(request);
    expect(bundle.fieldCurvature).not.toBeNull();
    const [axial, ...fields] = bundle.fieldCurvature!.fields;
    const last = fields.at(-1)!;
    // In the incidence plane the entry and exit directions make equal angles with the sphere normal.
    // For impact parameter b the reflected line crosses the field axis at R/(2 cos(asin(b/R))).
    // A transverse stop offset projects perpendicular to the beam by cos(theta) only in the meridian.
    const rho = 62 / 3;
    const c = Math.cos(Math.PI / 90);
    const q = (b: number) => 100 / Math.sqrt(1 - (b / 200) ** 2);
    expect(Math.abs(axial.tangentialBestFocusZ - q(rho))).toBeLessThanOrEqual(1e-6);
    expect(Math.abs(last.tangentialBestFocusZ - c * q(rho * c))).toBeLessThanOrEqual(1e-6);
    expect(Math.abs(last.sagittalBestFocusZ - c * q(rho))).toBeLessThanOrEqual(1e-6);
    expect(Math.abs(last.tangentialShiftMm - (q(rho) - c * q(rho * c)))).toBeLessThanOrEqual(1e-6);
    expect(Math.abs(last.sagittalShiftMm - (q(rho) - c * q(rho)))).toBeLessThanOrEqual(1e-6);
    expect(last.astigmaticDifferenceUm).toBeCloseTo(-0.66041, 5);
    expect(last.diagnosticTangentialShiftMm).toBeUndefined();
    const state = request.preparedGeometry;
    const geometry = computeOffAxisFieldGeometryScalar(state, 1, request.fieldGeometry!)!;
    const fraction = rho / request.aperture.stopSemiDiameterMm;
    const launch = prepareAimedPupilLaunch(
      request,
      [
        { xFraction: -fraction, yFraction: 0 },
        { xFraction: fraction, yFraction: 0 },
      ],
      geometry,
    )!;
    const trace = prepareAimedPupilHitTrace(state, launch);
    const path = foldedDesignPathForState(state)!;
    const [minusX, plusX] = launch.rays.map((aimed) => {
      if (aimed.status !== "aimed") throw new Error("Expected an aimed sagittal probe");
      const ray = trace(aimed);
      expect(path.classify(ray)).toBe("transmitted");
      const [x, y, z] = ray.terminalPoint;
      const [dx, dy, dz] = ray.terminalDirection;
      const distance = -x / dx;
      return { y: y + distance * dy, z: z + distance * dz };
    });
    expect(Math.hypot(minusX.y - plusX.y, minusX.z - plusX.z)).toBeLessThanOrEqual(1e-9);
    expect(Math.abs(minusX.z - last.sagittalBestFocusZ)).toBeLessThanOrEqual(1e-9);
    for (const field of [axial, ...fields, ...bundle.fieldCurvature!.curveFields]) {
      expect(field.chiefImageHeight).toBe(
        annularReferenceImageHeight(request.preparedGeometry, { fieldAngleDeg: field.fieldAngleDeg })!.heightMm,
      );
    }
    expect(bundle.chromaticFieldCurvature?.chromaticFocusSpreadMm).toBeCloseTo(0, 9);
  });

  it.each([
    ["reference-spherical-primary-mirror", 2 / -200],
    ["reference-mangin-second-surface-mirror", 2 / (1.5 * -220)],
    ["reference-gregorian-secondary", 2 / -100 - 2 / 80],
  ])("sums the signed physical Petzval encounters on %s", async (key, expected) => {
    const { foldedPetzvalSumForState } = await import("../../../src/optics/first-order/lensConstants.js");
    const lens = build(CATALOG_CONSTRUCTION_FIXTURES[key]);
    expect(
      Math.abs(foldedPetzvalSumForState(requestAtField(lens, 2).preparedGeometry)! - expected),
    ).toBeLessThanOrEqual(1e-12);
  });

  it("finds zero parabasal shift across the concentric mirror's curved image", () => {
    const lens = build(CATALOG_CONSTRUCTION_FIXTURES["reference-concentric-mirror-curved-focus"]);
    const result = computeFieldCurvature(requestAtField(lens, 5));
    expect(result).not.toBeNull();
    for (const field of [...result!.fields, ...result!.curveFields]) {
      expect(field.usable).toBe(true);
      expect(Math.abs(field.tangentialShiftMm)).toBeLessThanOrEqual(1e-6);
      expect(Math.abs(field.sagittalShiftMm)).toBeLessThanOrEqual(1e-6);
    }
  });

  it.each([
    ["spherical primary", primaryData, 200, 100, 100, 1, -0.015243682, -0.045697691],
    ["Mangin", manginData, 220, 110, 100, 1.5, 33.331924323, 33.319631968],
  ] as const)("recovers the %s parabasal focus on axis and at 2°", (_, data, radius, mirrorZ, frontZ, n, t, s) => {
    const lens = build(data);
    const request = requestAtField(lens, 2);
    const result = computeFieldCurvature(request);
    expect(result).not.toBeNull();
    const axis = result!.fields[0];
    const edge = result!.fields.at(-1)!;
    expect(axis.usable).toBe(true);
    expect(edge.usable).toBe(true);
    expect(edge.fieldAngleDeg).toBe(2);
    // On axis the plane entrance has zero incidence. The sphere normal is tilted by asin(h/R),
    // then the returning ray bends at the plane exit according to sin(theta_air) = n sin(theta_glass).
    const h =
      standardizedParabasalFraction(request.aperture.entrancePupilSemiDiameterMm) * request.aperture.stopSemiDiameterMm;
    const alpha = Math.asin(h / radius);
    const hitZ = mirrorZ - radius * (1 - Math.cos(alpha));
    const exitHeight = h - (hitZ - frontZ) * Math.tan(2 * alpha);
    const focusZ = frontZ - exitHeight / Math.tan(Math.asin(n * Math.sin(2 * alpha)));
    expect(Math.abs(axis.tangentialBestFocusZ - focusZ)).toBeLessThanOrEqual(1e-6);
    expect(Math.abs(axis.sagittalBestFocusZ - focusZ)).toBeLessThanOrEqual(1e-6);
    // Independent global ray/normal trace, fitting each terminal line to the chief by least squares.
    expect(Math.abs(edge.tangentialBestFocusZ - t)).toBeLessThanOrEqual(1e-6);
    expect(Math.abs(edge.sagittalBestFocusZ - s)).toBeLessThanOrEqual(1e-6);
  });

  it("measures the dispersive Nikon's axial chromatic foci against one annulus-zone datum", () => {
    const lens = build(CATALOG_CONSTRUCTION_FIXTURES["nikon-reflex-nikkor-1000mm-f11"]);
    const result = computeFieldCurvature(requestAtField(lens, 2), true);
    const shifts = result?.fields[0].chromaticFieldShifts;
    expect(shifts?.map(({ channel }) => channel)).toEqual(["R", "G", "B", "V"]);
    // Independent axial crossings with each channel's glass indices, relative to the d-line zone focus.
    for (const [index, expected] of [0.030101, 0, 0.04255, 0.213752].entries()) {
      expect(Math.abs(shifts![index].tangentialShiftMm - expected)).toBeLessThanOrEqual(1e-6);
      expect(Math.abs(shifts![index].sagittalShiftMm - expected)).toBeLessThanOrEqual(1e-6);
    }
  });

  it("retains the back-focus Cassegrain's first two usable samples", () => {
    const lens = build(CATALOG_CONSTRUCTION_FIXTURES["reference-cassegrain-back-focus"]);
    const bundle = computeFieldCurvatureBundle(requestAtField(lens, 4));
    for (const result of [bundle.fieldCurvature, bundle.chromaticFieldCurvature]) {
      const usable = result?.fields.filter((field) => field.usable);
      expect(usable?.map((field) => field.fieldFraction)).toEqual([0, 0.0625]);
      expect(Math.abs(usable![1].tangentialShiftMm - 0.00023917)).toBeLessThanOrEqual(1e-6);
      expect(Math.abs(usable![1].sagittalShiftMm - 0.00071526)).toBeLessThanOrEqual(1e-6);
    }
  });

  it("refuses a side image plane in both monochrome and chromatic field focus", () => {
    const lens = build(CATALOG_CONSTRUCTION_FIXTURES["reference-newtonian-side-focus"]);
    expect(analysisSectionAvailability("field-curvature", null, lens).available).toBe(false);
    expect(computeFieldCurvatureBundle(requestAtField(lens, 2))).toEqual({
      fieldCurvature: null,
      chromaticFieldCurvature: null,
    });
  });
});
