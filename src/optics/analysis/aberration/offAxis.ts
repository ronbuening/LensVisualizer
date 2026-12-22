/**
 * Off-axis aberration tracing — shared chief-ray-relative bundle construction and focus metrics.
 *
 * Supplies tangential, sagittal, circular, and state-aware field geometry helpers used by coma, bokeh,
 * field-curvature, distortion, and vignetting analysis.
 */

import type { PreparedGeometry, Vec3 } from "../../types.js";

import { runtimeView } from "../../prescription/runtimeView.js";
import type { AnalysisRequest } from "../request.js";

import type { RuntimeSkewRayTraceResult as SkewRayTraceResult } from "../../trace/runtimeRayResult.js";
import { sampleCircularPupil, sampleOrthogonalPupilFan } from "../sampling.js";
import type { CircularPupilSample, OrthogonalPupilSample } from "../sampling.js";
import { skewImagePlaneIntercept } from "../../trace/rayAdapters.js";
import type { SkewImagePlaneIntercept } from "../../trace/rayAdapters.js";
import { bAtZoom, halfFieldAtZoom, tracingHalfFieldAtZoom, yRatioAtZoom } from "../../state/stationTables.js";
import { thick } from "../../state/layout.js";
import {
  computeFieldGeometryAtState,
  solveChiefRayForRuntimeLens as solveChiefRay,
} from "../../state/fieldAdapters.js";
import { channelTraceOptions, solveChiefRay as solvePreparedChiefRay } from "../../field/chiefRaySolve.js";
import type { ChiefRaySolveResult } from "../../field/chiefRaySolve.js";
import type { FieldGeometryState, VectorFieldRayLaunch } from "../../field/launch.js";
import { prepareRayTrace } from "../../trace/rayAdapters.js";
import type { PreparedRayTrace } from "../../trace/rayAdapters.js";
import { isFisheyeProjection, projectionLaunchSlopeForField } from "../../field/projection.js";
import type { ChromaticChannel } from "../../../types/optics.js";
import { bestRelativeFocusPlane } from "./shared.js";
import type { TransverseFocusHit } from "./shared.js";
import { prepareAimedPupilHitTrace, prepareAimedPupilLaunch, prepareAimedPupilTrace } from "../pupils/aimedPupil.js";
import type { AimedPupilLaunch, AimedPupilUnaimedReason } from "../pupils/aimedPupil.js";

import { annularFieldReference } from "../../field/annularFieldReference.js";
import { annularStopZoneForState, foldedDesignPathForState } from "../../field/geometry.js";
import { foldedImageLanding } from "../../trace/foldedImageLanding.js";
import { engineTraceToRuntimeSkewResult } from "../../trace/runtimeRayResult.js";
import type { DesignPath } from "../../trace/designPath.js";
import type { EngineTraceResult } from "../../trace/types.js";
import { directionSlopes } from "../../trace/utils.js";

/** Orientation of an orthogonal off-axis pupil fan. */
export type OffAxisFanOrientation = "tangential" | "sagittal";
/** Image-coordinate direction whose best focus is being evaluated. */
export type OffAxisDirection = "tangential" | "sagittal";

type SkewBundleSourceSample = OrthogonalPupilSample | CircularPupilSample;

/** Scalar off-axis field geometry using object-plane slope launch. */
export interface OffAxisFieldGeometry {
  fieldFraction: number;
  fieldAngleDeg: number;
  uField: number;
  yChief: number;
  lastSurfZ: number;
  imagePlaneZ: number;
}

/** Vector off-axis field geometry for fisheye/past-cap bounding-sphere launches. */
export interface OffAxisVectorFieldGeometry {
  kind: "vector";
  fieldFraction: number;
  fieldAngleDeg: number;
  vectorLaunch: VectorFieldRayLaunch;
  zPos: number[];
  lastSurfZ: number;
  imagePlaneZ: number;
}

/** Off-axis geometry that may be scalar or vector depending on projection domain. */
export type ProjectionAwareOffAxisFieldGeometry = OffAxisFieldGeometry | OffAxisVectorFieldGeometry;

interface OffAxisLanding {
  trace: SkewRayTraceResult;
  imagePoint: SkewImagePlaneIntercept;
  /** Folded rays and annular references re-land along the image normal, in mm. */
  landAt?: (shiftMm: number) => SkewImagePlaneIntercept | null;
}

/** Traced chief-ray sample or whole annulus pair and its nominal intercept. */
export interface OffAxisChiefRaySample extends OffAxisLanding {
  reference?: "annulus-pair";
  trace: SkewRayTraceResult & { terminalDirection?: Vec3 };
}

/** One traced pupil sample relative to an off-axis chief ray. */
export interface OffAxisTracedSample extends OffAxisLanding {
  index: number;
  sourceSampleIndex: number;
  xFraction: number;
  yFraction: number;
  pupilFraction: number | null;
  radiusFraction: number | null;
  azimuthRad: number | null;
  weight: number | null;
  launchX: number;
  launchY: number;
}

/** A pupil sample no ray could be aimed at; it is reported, never traced. */
export interface OffAxisUnaimedSample {
  sourceSampleIndex: number;
  reason: AimedPupilUnaimedReason;
}

/** Complete off-axis bundle with chief ray and surviving pupil samples. */
export interface OffAxisBundle {
  geometry: ProjectionAwareOffAxisFieldGeometry;
  chiefRay: OffAxisChiefRaySample;
  sampleCount: number;
  validSampleCount: number;
  /** Aimed samples a rim behind the stop vignetted, or whose image point failed. */
  clippedSampleCount: number;
  /** Generalized rays stopped by a central obstruction. */
  obstructedSampleCount: number;
  /** Generalized rays that reached the sensor by another optical path. */
  straySampleCount: number;
  /** Samples whose target only rays already outside a clear aperture ahead of the stop could reach (vignetted there). */
  blockedSampleCount: number;
  /** Samples with no aimed ray, which are neither traced nor counted as clipped. */
  unaimedSampleCount: number;
  unaimedSamples: OffAxisUnaimedSample[];
  /** The aimed launch whose rays were traced, one per requested sample in request order. */
  launch: AimedPupilLaunch;
  samples: OffAxisTracedSample[];
}

function mapTracedSample(
  sample: SkewBundleSourceSample,
  trace: SkewRayTraceResult,
  imagePoint: SkewImagePlaneIntercept,
  launchX: number,
  launchY: number,
): OffAxisTracedSample {
  return {
    index: sample.index,
    sourceSampleIndex: sample.index,
    xFraction: sample.xFraction,
    yFraction: sample.yFraction,
    pupilFraction: "pupilFraction" in sample ? sample.pupilFraction : null,
    radiusFraction: "radiusFraction" in sample ? sample.radiusFraction : null,
    azimuthRad: "azimuthRad" in sample ? sample.azimuthRad : null,
    weight: "weight" in sample ? sample.weight : null,
    launchX,
    launchY,
    trace,
    imagePoint,
  };
}

/**
 * Type guard for projection-aware vector off-axis geometry.
 *
 * @param geometry - scalar or vector off-axis geometry
 * @returns true when the geometry uses a bounding-sphere vector launch
 */
export function isOffAxisVectorFieldGeometry(
  geometry: ProjectionAwareOffAxisFieldGeometry,
): geometry is OffAxisVectorFieldGeometry {
  return "kind" in geometry && geometry.kind === "vector";
}

/**
 * Compute first-order off-axis field geometry from cached RuntimeLens zoom values.
 *
 * This compatibility helper ignores focus-dependent pupil aberration. New analysis
 * paths should prefer the state-aware/projection-aware helpers below.
 *
 * @param state - prepared geometry
 * @param fieldFraction - fraction of half field in `[0, 1]`
 * @returns scalar off-axis launch geometry, or null outside the numeric domain
 */
export function computeOffAxisFieldGeometryParaxial(
  state: PreparedGeometry,
  fieldFraction: number,
): OffAxisFieldGeometry | null {
  const L = runtimeView(state.lens);
  const zPos = state.z as number[];
  const zoomT = state.zoomT;

  if (L.N < 1) return null;
  if (!isFinite(fieldFraction) || fieldFraction < 0 || fieldFraction > 1) return null;

  const halfFieldDeg = halfFieldAtZoom(zoomT, L);
  if (!isFinite(halfFieldDeg) || halfFieldDeg < 0) return null;

  const yRatio = yRatioAtZoom(zoomT, L);
  if (!isFinite(yRatio) || Math.abs(yRatio) < 1e-12) return null;

  const fieldAngleDeg = halfFieldDeg * fieldFraction;
  if (!isFinite(fieldAngleDeg) || fieldAngleDeg < 0) return null;

  const launch = projectionLaunchSlopeForField(L, fieldAngleDeg);
  if (launch.status === "out-of-domain") return null;
  const uField = launch.uField;
  const yChief = -(bAtZoom(zoomT, L) / yRatio) * uField;
  const lastSurfZ = zPos[L.N - 1];
  const imagePlaneZ = L.isFoldedOptics ? state.imgZ : lastSurfZ + (L.S[L.N - 1]?.d ?? 0);
  if (!isFinite(uField) || !isFinite(yChief) || !isFinite(imagePlaneZ)) return null;

  return {
    fieldFraction,
    fieldAngleDeg,
    uField,
    yChief,
    lastSurfZ,
    imagePlaneZ,
  };
}

/**
 * Compute current-state scalar off-axis field geometry.
 *
 * Uses solved chief-ray launch height so pupil aberration, focus, zoom, and
 * aberration-control spacing match the visible off-axis ray convention.
 *
 * @param state - prepared geometry
 * @param fieldFraction - fraction of half field in `[0, 1]`
 * @param stateGeometry - optional precomputed field-geometry state
 * @returns scalar off-axis launch geometry, or null outside the numeric domain
 */
export function computeOffAxisFieldGeometryScalar(
  state: PreparedGeometry,
  fieldFraction: number,
  stateGeometry?: FieldGeometryState,
): OffAxisFieldGeometry | null {
  const L = runtimeView(state.lens);
  const zPos = state.z as number[];
  const focusT = state.focusT;
  const zoomT = state.zoomT;
  const aberrationT = state.aberrationT;

  if (L.N < 1) return null;
  if (!isFinite(fieldFraction) || fieldFraction < 0 || fieldFraction > 1) return null;

  const geometry = stateGeometry ?? computeFieldGeometryAtState(focusT, zoomT, L, aberrationT);
  if (!isFinite(geometry.halfFieldDeg) || geometry.halfFieldDeg < 0) return null;

  const fieldAngleDeg = geometry.halfFieldDeg * fieldFraction;
  if (!isFinite(fieldAngleDeg) || fieldAngleDeg < 0) return null;

  const launch = projectionLaunchSlopeForField(L, fieldAngleDeg);
  if (launch.status === "out-of-domain") return null;
  const uField = launch.uField;
  const yChief = solveChiefRay(fieldAngleDeg, focusT, zoomT, L, geometry, aberrationT).yLaunch;
  const lastSurfZ = zPos[L.N - 1];
  const imagePlaneZ = L.isFoldedOptics ? state.imgZ : lastSurfZ + thick(L.N - 1, focusT, zoomT, L, aberrationT);
  if (!isFinite(uField) || !isFinite(yChief) || !isFinite(imagePlaneZ)) return null;

  return {
    fieldFraction,
    fieldAngleDeg,
    uField,
    yChief,
    lastSurfZ,
    imagePlaneZ,
  };
}

function shouldUseVectorOffAxisGeometry(state: PreparedGeometry, fieldAngleDeg: number): boolean {
  const L = runtimeView(state.lens);
  const zoomT = state.zoomT;

  if (fieldAngleDeg <= 0) return false;
  if (isFisheyeProjection(L.projection)) {
    const tracingHalfFieldDeg = tracingHalfFieldAtZoom(zoomT, L);
    return !isFinite(tracingHalfFieldDeg) || fieldAngleDeg > tracingHalfFieldDeg;
  }
  return false;
}

/**
 * Compute scalar or vector off-axis field geometry for the current projection.
 *
 * Fisheye fields beyond the trace-safe scalar half field promote to vector
 * bounding-sphere launch using the chief-ray solver's vector result.
 *
 * @param state - prepared geometry
 * @param fieldFraction - fraction of half field in `[0, 1]`
 * @param stateGeometry - optional precomputed field-geometry state
 * @returns projection-aware off-axis launch geometry, or null when unsupported
 */
export function computeOffAxisFieldGeometry(
  state: PreparedGeometry,
  fieldFraction: number,
  stateGeometry?: FieldGeometryState,
): ProjectionAwareOffAxisFieldGeometry | null {
  return offAxisFieldGeometry(state, fieldFraction, stateGeometry, (fieldAngleDeg, geometry) =>
    solveChiefRay(fieldAngleDeg, state.focusT, state.zoomT, runtimeView(state.lens), geometry, state.aberrationT),
  );
}

/**
 * Off-axis field geometry whose chief ray passes through the stop's centre at one chromatic channel.
 *
 * Lateral colour compares each wavelength's own chief ray, so each channel solves its launch at that channel's indices
 * and wavelength; the field angle stays the one every channel shares. Every other caller uses the channel-less
 * `computeOffAxisFieldGeometry`.
 *
 * @param state - prepared geometry
 * @param fieldFraction - fraction of half field in `[0, 1]`
 * @param channel - chromatic channel the chief ray is solved at
 * @param stateGeometry - optional precomputed field-geometry state
 * @returns projection-aware off-axis launch geometry for that channel, or null when unsupported
 */
export function computeOffAxisChannelFieldGeometry(
  state: PreparedGeometry,
  fieldFraction: number,
  channel: ChromaticChannel,
  stateGeometry?: FieldGeometryState,
): ProjectionAwareOffAxisFieldGeometry | null {
  return offAxisFieldGeometry(state, fieldFraction, stateGeometry, (fieldAngleDeg, geometry) =>
    solvePreparedChiefRay(state, { fieldAngleDeg, geometry, channel }),
  );
}

function offAxisFieldGeometry(
  state: PreparedGeometry,
  fieldFraction: number,
  stateGeometry: FieldGeometryState | undefined,
  solveAt: (fieldAngleDeg: number, geometry: FieldGeometryState) => ChiefRaySolveResult,
): ProjectionAwareOffAxisFieldGeometry | null {
  const L = runtimeView(state.lens);
  const zPos = state.z as number[];
  const focusT = state.focusT;
  const zoomT = state.zoomT;
  const aberrationT = state.aberrationT;

  if (L.N < 1) return null;
  if (!isFinite(fieldFraction) || fieldFraction < 0 || fieldFraction > 1) return null;

  const geometry = stateGeometry ?? computeFieldGeometryAtState(focusT, zoomT, L, aberrationT);
  if (!isFinite(geometry.halfFieldDeg) || geometry.halfFieldDeg < 0) return null;

  const fieldAngleDeg = geometry.halfFieldDeg * fieldFraction;
  if (!isFinite(fieldAngleDeg) || fieldAngleDeg < 0) return null;

  const lastSurfZ = zPos[L.N - 1];
  const imagePlaneZ = L.isFoldedOptics ? state.imgZ : lastSurfZ + thick(L.N - 1, focusT, zoomT, L, aberrationT);
  if (!isFinite(imagePlaneZ)) return null;

  const launch = projectionLaunchSlopeForField(L, fieldAngleDeg);
  const solve = solveAt(fieldAngleDeg, geometry);
  if (
    solve.vectorLaunch &&
    (launch.status === "out-of-domain" || shouldUseVectorOffAxisGeometry(state, fieldAngleDeg))
  ) {
    return {
      kind: "vector",
      fieldFraction,
      fieldAngleDeg,
      vectorLaunch: solve.vectorLaunch,
      zPos,
      lastSurfZ,
      imagePlaneZ,
    };
  }

  if (launch.status === "out-of-domain") return null;
  const uField = launch.uField;
  const yChief = solve.yLaunch;
  if (!isFinite(uField) || !isFinite(yChief)) return null;

  return {
    fieldFraction,
    fieldAngleDeg,
    uField,
    yChief,
    lastSurfZ,
    imagePlaneZ,
  };
}

function prepareOffAxisTrace(
  request: AnalysisRequest,
  geometry: ProjectionAwareOffAxisFieldGeometry,
  channel: ChromaticChannel | undefined,
): PreparedRayTrace {
  const L = runtimeView(request.preparedGeometry.lens);
  const focusT = request.preparedGeometry.focusT;
  const zoomT = request.preparedGeometry.zoomT;
  const stopSD = request.aperture.stopSemiDiameterMm;
  const aberrationT = request.preparedGeometry.aberrationT;

  const vector = isOffAxisVectorFieldGeometry(geometry) ? geometry : undefined;
  return prepareRayTrace(L, {
    focusT,
    zoomT,
    stopSD,
    channel,
    aberrationT,
    ghost: true,
    zPos: vector?.zPos,
    launchBoundT: vector?.vectorLaunch.launchBoundT,
  });
}

function annularChiefRay(
  request: AnalysisRequest,
  geometry: ProjectionAwareOffAxisFieldGeometry,
  channel?: ChromaticChannel,
  design?: DesignPath,
): OffAxisChiefRaySample | null {
  const state = request.preparedGeometry;
  const reference = annularFieldReference(
    state,
    {
      fieldAngleDeg: geometry.fieldAngleDeg,
      geometry: request.fieldGeometry ?? undefined,
      stopSemiDiameterMm: request.aperture.stopSemiDiameterMm,
      channel,
    },
    design,
  );
  if (!reference?.whole || !reference.direction) return null;
  const { imagePoint, direction } = reference;
  const transmission =
    reference.rays.reduce((sum, ray) => sum + engineTraceToRuntimeSkewResult(ray, state.lens).transmission, 0) / 2;
  return {
    reference: "annulus-pair",
    imagePoint,
    landAt: reference.landAt,
    trace: {
      x: imagePoint.x,
      y: imagePoint.y,
      ...directionSlopes(direction),
      terminalDirection: direction,
      clipped: false,
      transmission,
    },
  };
}

function offAxisDesignPath(request: AnalysisRequest, channel?: ChromaticChannel): DesignPath | null {
  const state = request.preparedGeometry;
  return foldedDesignPathForState(state, channelTraceOptions(state, channel));
}

function foldedOffAxisRay(state: PreparedGeometry, ray: EngineTraceResult<"hits">): OffAxisChiefRaySample | null {
  const landAt = (shiftMm: number) => foldedImageLanding(state.traceGeometry, ray, shiftMm);
  const imagePoint = landAt(0);
  return imagePoint ? { imagePoint, landAt, trace: engineTraceToRuntimeSkewResult(ray, state.lens) } : null;
}

/**
 * Intercept a bundle ray at a sensor vertex specified in global z.
 * A folded ray already ends on the sensor. An annular reference must move
 * both rays independently because the bisector does not track their mean.
 *
 * @param sample - surviving pupil ray or field reference
 * @param geometry - nominal field and vertex coordinates
 * @param state - prepared sensor surface and unit normal
 * @param sensorZ - requested vertex z in mm
 * @returns image coordinates in mm, or null without a forward landing
 */
export function offAxisSensorIntercept(
  sample: OffAxisLanding,
  geometry: ProjectionAwareOffAxisFieldGeometry,
  state: PreparedGeometry,
  sensorZ: number,
): SkewImagePlaneIntercept | null {
  if (sample.landAt) {
    const dz = sensorZ - geometry.imagePlaneZ;
    // A side-facing plane cannot move to a different z along its normal.
    return sample.landAt(dz === 0 ? 0 : dz / state.imagePlane.normal[2]);
  }
  const { trace } = sample;
  return skewImagePlaneIntercept(
    trace.x,
    trace.y,
    trace.ux,
    trace.uy,
    geometry.lastSurfZ,
    sensorZ,
    state.lens.imageSurface,
  );
}

/**
 * Trace a clear chief or the whole annular pair at the active aperture.
 *
 * @param request - prepared geometry and current apertures
 * @param geometry - scalar or vector off-axis field geometry
 * @param channel - optional chromatic channel
 * @param prepared - optional reusable sequential chief tracer
 * @returns nominal reference and landing, or null if the reference is incomplete
 */
export function traceOffAxisChiefRay(
  request: AnalysisRequest,
  geometry: ProjectionAwareOffAxisFieldGeometry,
  channel?: ChromaticChannel,
  prepared?: PreparedRayTrace,
): OffAxisChiefRaySample | null {
  const state = request.preparedGeometry;
  if (annularStopZoneForState(state)) return annularChiefRay(request, geometry, channel);
  if (state.traceGeometry.traversal.kind === "generalized") {
    const launch = prepareAimedPupilLaunch(request, [], geometry, channel);
    if (launch?.chief.status !== "aimed") return null;
    const path = offAxisDesignPath(request, channel);
    if (!path) return null;
    const ray = prepareAimedPupilHitTrace(state, launch, channel)(launch.chief);
    return path.classify(ray) === "transmitted" ? foldedOffAxisRay(state, ray) : null;
  }
  const entrancePupilSemiDiameter = request.aperture.entrancePupilSemiDiameterMm;

  const adapter = prepared ?? prepareOffAxisTrace(request, geometry, channel);
  if (isOffAxisVectorFieldGeometry(geometry)) {
    const trace = adapter.skewVector(geometry.vectorLaunch);
    if (trace.clipped) return null;

    const imagePoint = skewImagePlaneIntercept(
      trace.x,
      trace.y,
      trace.ux,
      trace.uy,
      geometry.lastSurfZ,
      geometry.imagePlaneZ,
      request.preparedGeometry.lens.imageSurface,
    );
    if (imagePoint === null) return null;

    return {
      trace,
      imagePoint,
    };
  }

  const trace = adapter.skew(
    0 * entrancePupilSemiDiameter,
    geometry.yChief + 0 * entrancePupilSemiDiameter,
    0,
    geometry.uField,
  );
  if (trace.clipped) return null;

  const imagePoint = skewImagePlaneIntercept(
    trace.x,
    trace.y,
    trace.ux,
    trace.uy,
    geometry.lastSurfZ,
    geometry.imagePlaneZ,
    request.preparedGeometry.lens.imageSurface,
  );
  if (imagePoint === null) return null;

  return {
    trace,
    imagePoint,
  };
}

/**
 * Trace an arbitrary set of pupil samples about an off-axis chief ray.
 *
 * Sample coordinates are positions on the real stop: each sample is aimed through `prepareAimedPupilLaunch` at
 * (px·R, py·R) on the stop, along the field's own launch (object-plane slope or bounding-sphere vector), and its
 * returned ray is traced through every aperture. Unaimed samples are counted with their reason and not traced.
 *
 * @param request - prepared geometry and current stop radius
 * @param samples - orthogonal or circular pupil samples
 * @param geometry - scalar or vector off-axis field geometry
 * @param channel - optional chromatic channel, aimed and traced at that wavelength
 * @returns chief ray plus surviving traced samples, or null when the chief ray fails
 */
export function traceOffAxisBundleFromSamples(
  request: AnalysisRequest,
  samples: readonly SkewBundleSourceSample[],
  geometry: ProjectionAwareOffAxisFieldGeometry,
  channel?: ChromaticChannel,
): OffAxisBundle | null {
  const L = runtimeView(request.preparedGeometry.lens);
  const entrancePupilSemiDiameter = request.aperture.entrancePupilSemiDiameterMm;

  if (entrancePupilSemiDiameter <= 0 || L.N < 1) return null;

  const state = request.preparedGeometry;
  const annular = annularStopZoneForState(state) !== null;
  const launch = prepareAimedPupilLaunch(request, samples, geometry, channel);
  if (launch === null || (!annular && launch.chief.status !== "aimed")) return null;
  const folded = state.traceGeometry.traversal.kind === "generalized";
  const designPath = folded ? offAxisDesignPath(request, channel) : null;
  if (folded && !designPath) return null;
  const tracing = designPath
    ? { kind: "generalized" as const, path: designPath, trace: prepareAimedPupilHitTrace(state, launch, channel) }
    : { kind: "sequential" as const, trace: prepareAimedPupilTrace(state, launch, channel) };
  const vector = isOffAxisVectorFieldGeometry(geometry);
  let chiefRay: OffAxisChiefRaySample | null;
  if (annular) {
    chiefRay = annularChiefRay(request, geometry, channel, designPath ?? undefined);
  } else if (launch.chief.status !== "aimed") {
    return null;
  } else if (tracing.kind === "generalized") {
    const ray = tracing.trace(launch.chief);
    chiefRay = tracing.path.classify(ray) === "transmitted" ? foldedOffAxisRay(state, ray) : null;
  } else {
    // The reference chief is the launch's own (0, 0) ray, re-aimed through the stop centre at the channel's indices.
    const chiefTrace = tracing.trace.skew(launch.chief);
    if (chiefTrace.clipped) return null;
    const chiefImagePoint = skewImagePlaneIntercept(
      chiefTrace.x,
      chiefTrace.y,
      chiefTrace.ux,
      chiefTrace.uy,
      geometry.lastSurfZ,
      geometry.imagePlaneZ,
      L.imageSurface,
    );
    chiefRay = chiefImagePoint === null ? null : { trace: chiefTrace, imagePoint: chiefImagePoint };
  }
  if (!chiefRay) return null;

  const traceAnnular =
    annular && tracing.kind === "sequential" ? prepareAimedPupilHitTrace(state, launch, channel) : null;
  const unaimedSamples: OffAxisUnaimedSample[] = [];
  let blockedSampleCount = 0;
  let obstructedSampleCount = 0;
  let straySampleCount = 0;
  const recordRejectedSample = (
    ray: Exclude<AimedPupilLaunch["rays"][number], { status: "aimed" }>,
    sample: SkewBundleSourceSample,
  ): [] => {
    if (ray.status === "unaimed") unaimedSamples.push({ sourceSampleIndex: sample.index, reason: ray.reason });
    else blockedSampleCount++;
    return [];
  };
  const tracedSamples = samples.flatMap(
    tracing.kind === "generalized"
      ? (sample, position) => {
          const ray = launch.rays[position];
          if (ray.status !== "aimed") return recordRejectedSample(ray, sample);
          const traced = tracing.trace(ray);
          const classification = tracing.path.classify(traced);
          if (classification === "obstructed") obstructedSampleCount++;
          if (classification === "stray-path") straySampleCount++;
          if (classification !== "transmitted") return [];
          const landing = foldedOffAxisRay(state, traced);
          if (!landing) return [];
          const [launchX, launchY] = vector ? ray.origin : ray.launch;
          const mapped = mapTracedSample(sample, landing.trace, landing.imagePoint, launchX, launchY);
          mapped.landAt = landing.landAt;
          return [mapped];
        }
      : (sample, position) => {
          const ray = launch.rays[position];
          if (ray.status !== "aimed") return recordRejectedSample(ray, sample);
          const result = traceAnnular?.(ray);
          if (result?.hits.some((hit) => hit.clipReason === "inner-hole")) {
            obstructedSampleCount++;
            return [];
          }
          const trace = result ? engineTraceToRuntimeSkewResult(result, state.lens) : tracing.trace.skew(ray);
          if (trace.clipped) return [];

          const imagePoint = skewImagePlaneIntercept(
            trace.x,
            trace.y,
            trace.ux,
            trace.uy,
            geometry.lastSurfZ,
            geometry.imagePlaneZ,
            L.imageSurface,
          );
          if (imagePoint === null) return [];

          // Scalar launches report their first-vertex-plane coordinates, vector launches their origin.
          const [launchX, launchY] = vector ? ray.origin : ray.launch;
          return [mapTracedSample(sample, trace, imagePoint, launchX, launchY)];
        },
  );

  return {
    geometry,
    chiefRay,
    sampleCount: samples.length,
    validSampleCount: tracedSamples.length,
    clippedSampleCount:
      samples.length -
      tracedSamples.length -
      unaimedSamples.length -
      blockedSampleCount -
      obstructedSampleCount -
      straySampleCount,
    obstructedSampleCount,
    straySampleCount,
    blockedSampleCount,
    unaimedSampleCount: unaimedSamples.length,
    unaimedSamples,
    launch,
    samples: tracedSamples,
  };
}

/**
 * Trace a tangential or sagittal off-axis pupil fan.
 *
 * @param orientation - tangential or sagittal fan direction
 * @param sampleCount - requested fan sample count
 * @param geometry - scalar or vector off-axis field geometry
 * @param request - prepared geometry and current apertures
 * @param channel - optional chromatic channel
 * @returns traced off-axis bundle, or null when chief ray fails
 */
export function traceOrthogonalOffAxisBundle(
  request: AnalysisRequest,
  orientation: OffAxisFanOrientation,
  sampleCount: number,
  geometry: ProjectionAwareOffAxisFieldGeometry,
  channel?: ChromaticChannel,
): OffAxisBundle | null {
  return traceOffAxisBundleFromSamples(request, sampleOrthogonalPupilFan(sampleCount, orientation), geometry, channel);
}

/**
 * Trace a circular off-axis pupil bundle.
 *
 * @param ringSamples - number of samples per circular-pupil ring
 * @param geometry - scalar or vector off-axis field geometry
 * @param request - prepared geometry and current apertures
 * @param channel - optional chromatic channel
 * @returns traced off-axis bundle, or null when chief ray fails
 */
export function traceCircularOffAxisBundle(
  request: AnalysisRequest,
  ringSamples: readonly number[],
  geometry: ProjectionAwareOffAxisFieldGeometry,
  channel?: ChromaticChannel,
): OffAxisBundle | null {
  return traceOffAxisBundleFromSamples(request, sampleCircularPupil(ringSamples), geometry, channel);
}

/**
 * Extract transverse focus hits in tangential or sagittal direction.
 *
 * @param bundle - traced off-axis bundle
 * @param direction - image coordinate to analyze
 * @returns sample hits and chief-ray reference hit
 */
export function transverseFocusHitsForDirection(
  bundle: OffAxisBundle,
  direction: OffAxisDirection,
): { hits: TransverseFocusHit[]; referenceHit: TransverseFocusHit } {
  const hits = bundle.samples.map((sample) => ({
    coordinate: direction === "tangential" ? sample.trace.y : sample.trace.x,
    slope: direction === "tangential" ? sample.trace.uy : sample.trace.ux,
  }));
  const referenceHit = {
    coordinate: direction === "tangential" ? bundle.chiefRay.trace.y : bundle.chiefRay.trace.x,
    slope: direction === "tangential" ? bundle.chiefRay.trace.uy : bundle.chiefRay.trace.ux,
  };

  return { hits, referenceHit };
}

/**
 * Compute best-focus plane for an off-axis bundle direction.
 *
 * @param bundle - traced off-axis bundle
 * @param direction - tangential or sagittal focus direction
 * @returns least-squares best-focus z coordinate in mm
 */
export function bestFocusPlaneForDirection(bundle: OffAxisBundle, direction: OffAxisDirection): number {
  const { hits, referenceHit } = transverseFocusHitsForDirection(bundle, direction);
  return bestRelativeFocusPlane(hits, referenceHit, bundle.geometry.lastSurfZ);
}
