/**
 * Spherical aberration analysis — axial real-ray focus shift and blur-character calculations.
 *
 * Samples pupil zones against the current image plane to describe longitudinal error, RMS blur, and edge/center bias.
 */

import { annularStopZoneForState } from "../../field/geometry.js";
import { prepareAimedPupilHitTrace } from "../pupils/aimedPupil.js";
import { assertFiniteFocusAnalysisAvailable } from "../analysisMovementSupport.js";
import { computeAnalysisFieldGeometryAtState } from "../../state/fieldAdapters.js";
import { thick } from "../../state/layout.js";
import { sampleCircularPupil, type CircularPupilSample } from "../sampling.js";
import { runtimeView } from "../../prescription/runtimeView.js";
import type { RuntimeLens } from "../../../types/optics.js";
import type { AnalysisRequest } from "../request.js";
import type {
  BokehPoint,
  SAProfilePoint,
  SphericalAberrationBlurCharacterResult,
  SphericalAberrationBlurCharacterSample,
  SphericalAberrationResult,
} from "./types.js";
import type { PreparedGeometry } from "../../types.js";
import { BOKEH_CIRCULAR_PUPIL_RING_SAMPLES } from "./types.js";
import { buildBokehRadialProfile, classifyBokehBrightnessCharacter } from "./radialProfile.js";
import { computeOffAxisFieldGeometryScalar, offAxisSensorIntercept, traceOffAxisBundleFromSamples } from "./offAxis.js";
import type { OffAxisBundle } from "./offAxis.js";
import { NEAR_AXIS_REAL_FRAC } from "./types.js";
import {
  type AxialFocusPair,
  MARGINAL_FRACS,
  PROFILE_FRACS,
  bestFocusPlane,
  computeRealRayHit,
  computeSymmetricRealSample,
  peakAtPlane,
  prepareAxialFocusZones,
  prepareAxialZoneLaunch,
  symmetricZoneFractions,
  rmsAtPlane,
  transverseCoordinateAtPlane,
} from "./shared.js";

// Absolute bracket width in stop space, independent of the relative aiming tolerance.
const ANNULUS_EDGE_TOLERANCE_MM = 1e-7;
const ANNULAR_BLUR_BANDS = 4096;
const VIRTUAL_CROSSING = "The axial focus is virtual, upstream of the final physical encounter.";
const PARALLEL_RAYS = "The transmitted rays are parallel, so there is no finite axial crossing.";
const TOO_FEW_PAIRS = "Too few paired rays follow the design path for spherical aberration.";
const SA_BLUR_CHARACTER_MIN_VALID_SAMPLES = 5;
const SA_BLUR_CHARACTER_MIN_LONGITUDINAL_MM = 5e-4;
const SA_BLUR_CHARACTER_DEFOCUS_SCALE = 0.5;

/** Every zone the SA section traces, as ± pairs: near-axis, marginal candidates and the profile. */
const SA_ZONE_FRACTIONS = [
  ...new Set(symmetricZoneFractions([NEAR_AXIS_REAL_FRAC, ...MARGINAL_FRACS, ...PROFILE_FRACS])),
];

/**
 * Sample special axial paths. For an annulus, start at the M1 datum and refine
 * each edge of the transmitted band in stop space. The inner
 * headline sample is the closest verified pair on the transmitting side.
 */
function sampleAxialFocus(request: AnalysisRequest, imagePlaneZ: number) {
  const state = request.preparedGeometry;
  if (Math.abs(state.imagePlane.normal[2]) !== 1)
    return { unavailableReason: "Spherical aberration is unsupported on a side-facing image plane." };
  const stopRadius = request.aperture.stopSemiDiameterMm;
  const annulus = annularStopZoneForState(state, stopRadius);
  if (!annulus && annularStopZoneForState(state)) return null;
  const axial = prepareAxialFocusZones(request, imagePlaneZ);
  if (!axial) return null;
  const { traceZones: trace } = axial;

  const datum = annulus ? axial.annularDatum(annulus.referenceHeightMm / stopRadius) : trace([NEAR_AXIS_REAL_FRAC])[0];
  if (annulus && !datum) return { unavailableReason: "The M1 annulus reference pair is blocked at this aperture." };
  if (!datum?.hits) return datum?.parallel ? { unavailableReason: PARALLEL_RAYS } : null;

  const edge = (limit: number) => {
    const [endpoint] = trace([limit]);
    if (endpoint?.hits) return { boundary: limit, sample: endpoint };
    let rejected = limit;
    let sample = datum;
    while (Math.abs(sample.fraction - rejected) * stopRadius > ANNULUS_EDGE_TOLERANCE_MM) {
      const [probe] = trace([(sample.fraction + rejected) / 2]);
      if (probe.hits) sample = probe;
      else rejected = probe.fraction;
    }
    return { boundary: (sample.fraction + rejected) / 2, sample };
  };

  const inner = annulus ? edge(0) : { boundary: 0, sample: datum };
  const outer = annulus ? edge(1).boundary : 1;
  const profile = trace(
    annulus ? PROFILE_FRACS.map((fraction) => inner.boundary + fraction * (outer - inner.boundary)) : PROFILE_FRACS,
  );
  const hits = profile.flatMap((zone) => zone.hits ?? []);
  if (hits.length < (annulus ? 6 : 4)) return null;

  return {
    datum,
    inner,
    outer,
    profile,
    hits,
    trace,
    annulus,
    direction: datum.direction,
  };
}

function physicalCrossing([upper, lower]: AxialFocusPair) {
  return upper.virtual || lower.virtual ? null : (upper.intercept + lower.intercept) / 2;
}

/**
 * @param request - coaxial folded lens at the preview aperture
 * @returns transmitted radial span in stop fractions, when the axial solve resolves both edges
 */
export function transmittedAnnulus(request: AnalysisRequest) {
  const zones = sampleAxialFocus(request, request.preparedGeometry.imgZ);
  return zones?.annulus ? { inner: zones.inner.boundary, outer: zones.outer } : null;
}

function computeAxialPathSphericalAberration(
  request: AnalysisRequest,
  imagePlaneZ: number,
  samples = sampleAxialFocus(request, imagePlaneZ),
): SphericalAberrationResult | null {
  if (!samples || "unavailableReason" in samples || samples.direction === 0) return null;
  const { annulus, datum, direction, inner, outer, hits, profile, trace } = samples;
  let marginal = null;
  for (const fraction of MARGINAL_FRACS) {
    if (fraction * outer <= inner.boundary) break;
    const [candidate] = trace([fraction * outer]);
    if (candidate?.hits) {
      marginal = candidate;
      break;
    }
    if (!annulus && candidate?.unaimed) break;
  }

  const innerPair = inner.sample.hits;
  const datumPair = datum.hits;
  if (!innerPair || !datumPair) return null;
  const datumFocusZ = physicalCrossing(datumPair);
  const innerZoneFocusZ = physicalCrossing(innerPair);
  const marginalRealIntercept = marginal?.hits ? physicalCrossing(marginal.hits) : null;
  const longitudinalSaMm =
    marginalRealIntercept !== null && innerZoneFocusZ !== null && datumFocusZ !== null
      ? direction * (marginalRealIntercept - innerZoneFocusZ)
      : null;

  const bestFocusZ = bestFocusPlane(hits, imagePlaneZ);
  const currentHeights = hits.map((hit) => hit.imageHeight);
  const bestHeights = hits.map((hit) => hit.landAt(bestFocusZ));
  const rms = (heights: number[]) => Math.sqrt(heights.reduce((sum, y) => sum + y * y, 0) / heights.length);
  const peak = (heights: number[]) => Math.max(...heights.map(Math.abs));
  const currentPlaneRmsMm = rms(currentHeights);
  const currentPlanePeakMm = peak(currentHeights);
  const landed = bestHeights.every(Number.isFinite);
  const bestFocusRmsMm = landed ? rms(bestHeights) : null;
  const bestFocusPeakMm = landed ? peak(bestHeights) : null;

  const stopRadius = request.aperture.stopSemiDiameterMm;
  return {
    ...(annulus
      ? {
          reference: "annulus-zone" as const,
          innerStopHeightMm: inner.boundary * stopRadius,
          outerStopHeightMm: outer * stopRadius,
          datumStopHeightMm: annulus.referenceHeightMm,
          datumFocusZ,
          innerZoneFocusZ,
        }
      : {
          nearAxisFraction: NEAR_AXIS_REAL_FRAC,
          nearAxisRealIntercept: datumFocusZ,
          nearAxisImageHeight: (datumPair[0].imageHeight + datumPair[1].imageHeight) / 2,
        }),
    ...(longitudinalSaMm !== null && marginal && marginalRealIntercept !== null
      ? {
          marginalFraction: marginal.fraction,
          marginalRealIntercept,
          longitudinalSaMm,
          longitudinalSaUm: longitudinalSaMm * 1000,
        }
      : {
          marginalFraction: null,
          marginalRealIntercept: null,
          longitudinalSaMm: null,
          longitudinalSaUm: null,
          unavailableReason:
            marginal || datumFocusZ === null || innerZoneFocusZ === null
              ? VIRTUAL_CROSSING
              : annulus
                ? "No marginal candidate transmits through the open annulus."
                : "No marginal pair follows the design path.",
        }),
    currentPlaneRmsMm,
    currentPlaneRmsUm: currentPlaneRmsMm * 1000,
    currentPlanePeakMm,
    currentPlanePeakUm: currentPlanePeakMm * 1000,
    imagePlaneZ,
    ...(bestFocusRmsMm !== null && bestFocusPeakMm !== null
      ? {
          bestFocusZ,
          bestFocusShiftMm: direction * (bestFocusZ - imagePlaneZ),
          bestFocusRmsMm,
          bestFocusRmsUm: bestFocusRmsMm * 1000,
          bestFocusPeakMm,
          bestFocusPeakUm: bestFocusPeakMm * 1000,
        }
      : {
          bestFocusZ: null,
          bestFocusShiftMm: null,
          bestFocusRmsMm: null,
          bestFocusRmsUm: null,
          bestFocusPeakMm: null,
          bestFocusPeakUm: null,
          bestFocusUnavailableReason:
            "The sampled rays cannot all reach the best-focus plane after their final encounter.",
        }),
    validSampleCount: hits.length,
    unaimedZoneCount: profile.filter((zone) => zone.unaimed).length,
    blockedZoneCount: profile.filter((zone) => zone.blocked).length,
  };
}

function computeAxialPathSAProfile(
  samples: ReturnType<typeof sampleAxialFocus>,
  imagePlaneZ: number,
): SAProfilePoint[] {
  if (!samples || "unavailableReason" in samples || samples.direction === 0) return [];
  const { annulus, datum, direction, hits, profile } = samples;
  if (!datum.hits) return [];
  const points: SAProfilePoint[] = [];
  if (annulus) {
    // A longitudinal fan needs real crossings, independent of whether every
    // ray can be re-landed on a common best-fit plane.
    const reference = physicalCrossing(datum.hits);
    if (reference === null) return [];
    for (const zone of profile) {
      const crossing = zone.hits && physicalCrossing(zone.hits);
      if (crossing === null) continue;
      points.push({
        reference: "annulus-zone",
        fraction: zone.fraction,
        longitudinalSaMm: direction * (crossing - reference),
      });
    }
    return points.length >= 3 ? points : [];
  }

  const bestFocusZ = bestFocusPlane(hits, imagePlaneZ);
  const referenceHeight = datum.hits[0].landAt(bestFocusZ);
  for (const zone of profile) {
    if (!zone.hits) continue;
    const transverseSaMm = zone.hits[0].landAt(bestFocusZ) - referenceHeight;
    if (Number.isFinite(transverseSaMm)) points.push({ fraction: zone.fraction, transverseSaMm });
  }
  return points.length >= 2 ? points : [];
}

/**
 * Reduce one set of folded stop zones for the request context. Keep the
 * refusal alongside null results so blur need not trace again to explain it.
 *
 * @param request - fixed folded geometry and aperture
 * @returns headline, profile and any reason the axial solve failed
 */
export function computeAnnularSphericalAnalysis(request: AnalysisRequest) {
  const state = request.preparedGeometry;
  assertFiniteFocusAnalysisAvailable("spherical-aberration", state.lens);
  const closed = request.aperture.entrancePupilSemiDiameterMm <= 0 || !state.surfaces.length;
  const samples = !closed && isFinite(state.imgZ) ? sampleAxialFocus(request, state.imgZ) : null;
  const result = computeAxialPathSphericalAberration(request, state.imgZ, samples);
  return {
    result,
    profile: computeAxialPathSAProfile(samples, state.imgZ),
    refusal: result
      ? undefined
      : { unavailableReason: closed ? "The aperture is closed." : (samples?.unavailableReason ?? TOO_FEW_PAIRS) },
  };
}

/**
 * Compute on-axis longitudinal and transverse spherical aberration.
 *
 * Uses symmetric real-ray pairs aimed at near-axis and marginal fractions of the stop radius. The
 * headline longitudinal SA is marginal intercept minus near-axis intercept. On
 * an annulus it spans the transmitted inner and marginal zones instead. Blur
 * metrics are measured at the current and least-squares best-focus planes.
 *
 * @param request - current geometry, controls and aperture
 * @returns spherical-aberration metrics, or null when rays clip/degenerate
 */
export function computeSphericalAberration(request: AnalysisRequest): SphericalAberrationResult | null {
  assertFiniteFocusAnalysisAvailable("spherical-aberration", request.preparedGeometry.lens);
  const { preparedGeometry: state } = request;
  const { focusT, zoomT, aberrationT } = state;
  const L = runtimeView(state.lens);
  const zPos = state.z as number[];
  const { entrancePupilSemiDiameterMm: currentEPSD } = request.aperture;
  if (currentEPSD <= 0 || L.N < 1) return null;

  const lastSurfZ = zPos[L.N - 1];
  let imagePlaneZ: number;
  if (L.isFoldedOptics) {
    return isFinite(state.imgZ) ? computeAxialPathSphericalAberration(request, state.imgZ) : null;
  } else {
    imagePlaneZ = lastSurfZ + thick(L.N - 1, focusT, zoomT, L, aberrationT);
  }
  if (!isFinite(imagePlaneZ)) return null;

  const zones = prepareAxialZoneLaunch(request, SA_ZONE_FRACTIONS);
  if (zones === null) return null;
  const nearAxisSample = computeSymmetricRealSample(request, lastSurfZ, imagePlaneZ, NEAR_AXIS_REAL_FRAC, zones);
  if (nearAxisSample === null) return null;

  // The stop no longer clips an aimed zone: a later candidate stands in only when another aperture vignettes this one.
  let marginalSample = null;
  for (const fraction of MARGINAL_FRACS) {
    if (zones.unaimed(fraction)) break;
    marginalSample = computeSymmetricRealSample(request, lastSurfZ, imagePlaneZ, fraction, zones);
    if (marginalSample !== null) break;
  }
  if (marginalSample === null) return null;

  const hits = PROFILE_FRACS.flatMap((fraction) => {
    const plusHit = computeRealRayHit(request, lastSurfZ, imagePlaneZ, fraction, zones);
    const minusHit = computeRealRayHit(request, lastSurfZ, imagePlaneZ, -fraction, zones);
    if (plusHit === null || minusHit === null) return [];
    return [plusHit, minusHit];
  });

  if (hits.length < 4) return null;

  const currentPlaneRmsMm = rmsAtPlane(hits, lastSurfZ, imagePlaneZ, L.imageSurface);
  const currentPlanePeakMm = peakAtPlane(hits, lastSurfZ, imagePlaneZ, L.imageSurface);
  const bestFocusZ = bestFocusPlane(hits, lastSurfZ);
  const bestFocusRmsMm = rmsAtPlane(hits, lastSurfZ, bestFocusZ, L.imageSurface);
  const bestFocusPeakMm = peakAtPlane(hits, lastSurfZ, bestFocusZ, L.imageSurface);
  const longitudinalSaMm = marginalSample.intercept - nearAxisSample.intercept;

  return {
    nearAxisFraction: NEAR_AXIS_REAL_FRAC,
    marginalFraction: marginalSample.fraction,
    longitudinalSaMm,
    longitudinalSaUm: longitudinalSaMm * 1000,
    currentPlaneRmsMm,
    currentPlaneRmsUm: currentPlaneRmsMm * 1000,
    currentPlanePeakMm,
    currentPlanePeakUm: currentPlanePeakMm * 1000,
    bestFocusRmsMm,
    bestFocusRmsUm: bestFocusRmsMm * 1000,
    bestFocusPeakMm,
    bestFocusPeakUm: bestFocusPeakMm * 1000,
    nearAxisRealIntercept: nearAxisSample.intercept,
    marginalRealIntercept: marginalSample.intercept,
    nearAxisImageHeight: nearAxisSample.imageHeight,
    imagePlaneZ,
    bestFocusZ,
    bestFocusShiftMm: bestFocusZ - imagePlaneZ,
    validSampleCount: hits.length,
    unaimedZoneCount: PROFILE_FRACS.filter((fraction) => zones.unaimed(fraction)).length,
    blockedZoneCount: PROFILE_FRACS.filter(
      (fraction) => zones.ray(fraction)?.status === "blocked" || zones.ray(-fraction)?.status === "blocked",
    ).length,
  };
}

/**
 * Build the spherical-aberration profile by stop zone.
 *
 * Clear pupils report transverse error relative to the near-axis ray at best
 * focus. Annular pupils report longitudinal error relative to the datum zone.
 *
 * @param request - current geometry, controls and aperture
 * @returns stop fractions with classical transverse or annular longitudinal SA in mm
 */
export function computeSAProfile(request: AnalysisRequest): SAProfilePoint[] {
  assertFiniteFocusAnalysisAvailable("spherical-aberration", request.preparedGeometry.lens);
  const { preparedGeometry: state } = request;
  const { focusT, zoomT, aberrationT } = state;
  const L = runtimeView(state.lens);
  const zPos = state.z as number[];
  const { entrancePupilSemiDiameterMm: currentEPSD } = request.aperture;
  if (currentEPSD <= 0 || L.N < 1) return [];

  const lastSurfZ = zPos[L.N - 1];
  let imagePlaneZ: number;
  if (L.isFoldedOptics) {
    return isFinite(state.imgZ) ? computeAxialPathSAProfile(sampleAxialFocus(request, state.imgZ), state.imgZ) : [];
  } else {
    imagePlaneZ = lastSurfZ + thick(L.N - 1, focusT, zoomT, L, aberrationT);
  }
  if (!isFinite(imagePlaneZ)) return [];

  const zones = prepareAxialZoneLaunch(request, symmetricZoneFractions(PROFILE_FRACS));
  if (zones === null) return [];
  const hits = PROFILE_FRACS.flatMap((fraction) => {
    const plusHit = computeRealRayHit(request, lastSurfZ, imagePlaneZ, fraction, zones);
    const minusHit = computeRealRayHit(request, lastSurfZ, imagePlaneZ, -fraction, zones);
    if (plusHit === null || minusHit === null) return [];
    return [plusHit, minusHit];
  });
  if (hits.length < 4) return [];

  const bestFocusZ = bestFocusPlane(hits, lastSurfZ);
  const nearAxisPlusHit = hits.find((hit) => hit.signedFraction === NEAR_AXIS_REAL_FRAC) ?? null;
  if (nearAxisPlusHit === null) return [];

  const nearAxisHeightAtBestFocus = transverseCoordinateAtPlane(nearAxisPlusHit, lastSurfZ, bestFocusZ, L.imageSurface);
  const points: SAProfilePoint[] = [];

  for (const fraction of PROFILE_FRACS) {
    const plusHit = hits.find((hit) => hit.signedFraction === fraction) ?? null;
    if (plusHit === null) continue;

    points.push({
      fraction,
      transverseSaMm:
        transverseCoordinateAtPlane(plusHit, lastSurfZ, bestFocusZ, L.imageSurface) - nearAxisHeightAtBestFocus,
    });
  }

  return points.length >= 2 ? points : [];
}

/** For a coaxial beam, opposite meridional samples represent a whole
 * annulus. Midpoints in radius squared carry equal area and resolve caustics
 * that fall between the few distinct radii of a circular preview grid. */
function annularBlurSamples(inner: number, outer: number): CircularPupilSample[] {
  const samples: CircularPupilSample[] = [];
  const areaStep = (outer * outer - inner * inner) / ANNULAR_BLUR_BANDS;
  const weight = 0.5 / ANNULAR_BLUR_BANDS;
  for (let i = 0; i < ANNULAR_BLUR_BANDS; i++) {
    const radiusFraction = Math.sqrt(inner * inner + (i + 0.5) * areaStep);
    for (const sign of [1, -1]) {
      samples.push({
        index: samples.length,
        xFraction: 0,
        yFraction: sign * radiusFraction,
        radiusFraction,
        azimuthRad: (sign * Math.PI) / 2,
        weight,
      });
    }
  }
  return samples;
}

function finalLegSign(bundle: OffAxisBundle, state: PreparedGeometry) {
  const direction = bundle.chiefRay.trace.terminalDirection;
  if (direction) return Math.sign(direction[2]);
  // The skew adapter drops direction. Reuse the already aimed, design-checked
  // clear chief to recover it without inferring travel from the sensor normal.
  const { chief } = bundle.launch;
  if (chief.status !== "aimed") return 0;
  return Math.sign(prepareAimedPupilHitTrace(state, bundle.launch)(chief).terminalDirection[2]);
}

function computeOnAxisBlurCharacterAtPlane(
  bundle: OffAxisBundle,
  planeZ: number,
  state: PreparedGeometry,
): SphericalAberrationBlurCharacterSample | null {
  if (!isFinite(planeZ) || bundle.validSampleCount < SA_BLUR_CHARACTER_MIN_VALID_SAMPLES) return null;
  const { geometry } = bundle;

  const chiefPoint = offAxisSensorIntercept(bundle.chiefRay, geometry, state, planeZ);
  if (chiefPoint === null) return null;

  const points: BokehPoint[] = bundle.samples.flatMap((sample) => {
    const imagePoint = offAxisSensorIntercept(sample, geometry, state, planeZ);
    if (imagePoint === null) return [];

    return [
      {
        index: sample.index,
        sagittalOffset: imagePoint.x - chiefPoint.x,
        tangentialOffset: imagePoint.y - chiefPoint.y,
        pupilRadius: sample.radiusFraction ?? 0,
        pupilAzimuth: sample.azimuthRad ?? 0,
        weight: sample.weight ?? 1 / Math.max(1, bundle.validSampleCount),
      },
    ];
  });
  if (points.length < SA_BLUR_CHARACTER_MIN_VALID_SAMPLES) return null;

  const totalWeight = points.reduce((sum, point) => sum + point.weight, 0);
  if (totalWeight <= 1e-12) return null;

  const centroidSagittal = points.reduce((sum, point) => sum + point.sagittalOffset * point.weight, 0) / totalWeight;
  const centroidTangential =
    points.reduce((sum, point) => sum + point.tangentialOffset * point.weight, 0) / totalWeight;
  const radialProfile = buildBokehRadialProfile(points, centroidSagittal, centroidTangential);
  const { brightnessCharacter, centerToRimRatio } = classifyBokehBrightnessCharacter(radialProfile);

  return {
    radialProfile,
    brightnessCharacter,
    centerToRimRatio,
  };
}

/**
 * Classify foreground/background blur character implied by spherical aberration.
 *
 * The defocus planes are placed symmetrically around best focus by half the
 * absolute longitudinal SA. On-axis circular pupil samples are traced as a bokeh
 * footprint and reduced to center/rim brightness character.
 *
 * @param request - current geometry, controls, aperture and sampling
 * @param baseResult - optional matching spherical-aberration result
 * @returns front/rear blur, an explicit folded refusal, or null for unavailable classical blur
 */
export function computeSphericalAberrationBlurCharacter(
  request: AnalysisRequest,
  baseResult: SphericalBlurBase | null = null,
): SphericalAberrationBlurCharacterResult | null {
  assertFiniteFocusAnalysisAvailable("spherical-aberration", request.preparedGeometry.lens);
  const { preparedGeometry: state } = request;
  const { focusT, zoomT, aberrationT } = state;
  const L = runtimeView(state.lens);
  if (L.isFoldedOptics) return computeFoldedBlurCharacter(request, L, baseResult);

  const { entrancePupilSemiDiameterMm: currentEPSD } = request.aperture;
  const sampling = request.sampling;
  if (currentEPSD <= 0 || L.N < 1) return null;

  // The sequential path and a matching supplied result both have numeric focus and SA.
  const resolvedBase = (baseResult ?? computeSphericalAberration(request)) as ClassicalBlurBase | null;
  if (resolvedBase === null) return null;

  const defocusOffsetMm = Math.abs(resolvedBase.longitudinalSaMm) * SA_BLUR_CHARACTER_DEFOCUS_SCALE;
  if (!isFinite(defocusOffsetMm) || defocusOffsetMm < SA_BLUR_CHARACTER_MIN_LONGITUDINAL_MM) return null;

  const geometryState = computeAnalysisFieldGeometryAtState(focusT, zoomT, L, aberrationT);
  const geometry = computeOffAxisFieldGeometryScalar(request.preparedGeometry, 0, geometryState);
  if (geometry === null) return null;

  const bundle = traceOffAxisBundleFromSamples(
    request,
    sampleCircularPupil(sampling.sphericalBlurRingSamples ?? BOKEH_CIRCULAR_PUPIL_RING_SAMPLES),
    geometry,
    undefined,
  );
  if (bundle === null || bundle.validSampleCount < SA_BLUR_CHARACTER_MIN_VALID_SAMPLES) return null;

  const frontDefocus = computeOnAxisBlurCharacterAtPlane(bundle, resolvedBase.bestFocusZ - defocusOffsetMm, state);
  const rearDefocus = computeOnAxisBlurCharacterAtPlane(bundle, resolvedBase.bestFocusZ + defocusOffsetMm, state);
  if (frontDefocus === null || rearDefocus === null) return null;

  return { defocusOffsetMm, frontDefocus, rearDefocus };
}

type ClassicalBlurBase = { bestFocusZ: number; longitudinalSaMm: number; reference?: undefined };
type SphericalBlurBase = SphericalAberrationResult | ClassicalBlurBase;

function computeFoldedBlurCharacter(request: AnalysisRequest, L: RuntimeLens, baseResult: SphericalBlurBase | null) {
  const { preparedGeometry: state } = request;
  const { focusT, zoomT, aberrationT } = state;

  const { entrancePupilSemiDiameterMm: currentEPSD } = request.aperture;
  const sampling = request.sampling;
  const unavailable = (unavailableReason: string) => ({ unavailableReason });
  if (currentEPSD <= 0 || L.N < 1) return unavailable("The aperture is closed.");

  const focus = !baseResult && isFinite(state.imgZ) ? sampleAxialFocus(request, state.imgZ) : null;
  const resolvedBase = baseResult ?? computeAxialPathSphericalAberration(request, state.imgZ, focus);
  if (!resolvedBase) return unavailable(focus?.unavailableReason ?? TOO_FEW_PAIRS);
  if (resolvedBase.longitudinalSaMm === null) return unavailable(resolvedBase.unavailableReason);
  if (resolvedBase.bestFocusZ === null) return unavailable(resolvedBase.bestFocusUnavailableReason);
  const defocusOffsetMm = Math.abs(resolvedBase.longitudinalSaMm) * SA_BLUR_CHARACTER_DEFOCUS_SCALE;
  if (!isFinite(defocusOffsetMm) || defocusOffsetMm < SA_BLUR_CHARACTER_MIN_LONGITUDINAL_MM)
    return unavailable("The defocus offset is too small to classify blur (minimum 0.5 µm).");

  const geometryState = computeAnalysisFieldGeometryAtState(focusT, zoomT, L, aberrationT);
  const geometry = computeOffAxisFieldGeometryScalar(state, 0, geometryState);
  if (geometry === null) return unavailable("No on-axis field geometry is available.");

  const stopRadius = request.aperture.stopSemiDiameterMm;
  let samples: CircularPupilSample[];
  if (resolvedBase.reference === "annulus-zone") {
    samples = annularBlurSamples(
      resolvedBase.innerStopHeightMm / stopRadius,
      resolvedBase.outerStopHeightMm / stopRadius,
    );
  } else if (!("imagePlaneZ" in resolvedBase) && annularStopZoneForState(state)) {
    // A caller may supply only a custom focus plane and SA amplitude.
    const zones = sampleAxialFocus(request, state.imgZ);
    if (!zones || "unavailableReason" in zones)
      return unavailable(zones?.unavailableReason ?? "No transmitted annulus is available at this aperture.");
    samples = annularBlurSamples(zones.inner.boundary, zones.outer);
  } else {
    samples = sampleCircularPupil(sampling.sphericalBlurRingSamples ?? BOKEH_CIRCULAR_PUPIL_RING_SAMPLES);
  }
  const bundle = traceOffAxisBundleFromSamples(request, samples, geometry);
  if (!bundle || bundle.validSampleCount < SA_BLUR_CHARACTER_MIN_VALID_SAMPLES)
    return unavailable("Too few design-path rays reach the image for blur classification.");

  const direction = finalLegSign(bundle, state);
  if (!direction) return unavailable("The final beam has no axial direction.");
  const frontDefocus = computeOnAxisBlurCharacterAtPlane(
    bundle,
    resolvedBase.bestFocusZ - direction * defocusOffsetMm,
    state,
  );
  const rearDefocus = computeOnAxisBlurCharacterAtPlane(
    bundle,
    resolvedBase.bestFocusZ + direction * defocusOffsetMm,
    state,
  );
  if (frontDefocus === null || rearDefocus === null)
    return unavailable("Too few rays reach both defocus planes after their final encounter.");

  return {
    defocusOffsetMm,
    frontDefocus,
    rearDefocus,
  };
}
