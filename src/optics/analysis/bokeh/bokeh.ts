/**
 * Request-based bokeh preview computation — pure functions, no React dependencies.
 *
 * Computes defocused point-source images (bokeh balls) at multiple field positions
 * for both infinity-source and near-source scenarios. The bokeh shape emerges naturally
 * from:
 *   – Circular pupil sampling (337 rays in concentric rings)
 *   – Vignetting/clipping by element apertures (cat's eye shapes off-axis)
 *   – Spherical aberration (brightness profile across the disk)
 *
 * Each traced ray preserves its pupil coordinates (radius, azimuth) to enable
 * future aperture-blade-shape masking (polygonal bokeh).
 */

import { assertFiniteFocusAnalysisAvailable } from "../analysisMovementSupport.js";
import { sampleCircularPupil } from "../sampling.js";
import type { CircularPupilSample } from "../sampling.js";
import { computeAnalysisFieldGeometryAtState } from "../../state/fieldAdapters.js";
import { annularStopZoneForState } from "../../field/geometry.js";
import type { FieldGeometryState } from "../../field/launch.js";
import { doLayout } from "../../state/layout.js";
import type { RuntimeLens } from "../../../types/optics.js";
import {
  computeOffAxisFieldGeometry,
  offAxisSensorIntercept,
  traceOffAxisBundleFromSamples,
} from "../aberration/offAxis.js";
import { foldedBrightnessProfile } from "./annularBrightness.js";
import type { BrightnessUncertainty } from "./annularBrightness.js";
import { computeBestFocusZFromLayout, foldedBokehFocus } from "../aberration/bestFocus.js";
import {
  buildBokehRadialProfile,
  classifyBokehBrightnessCharacter,
  emptyRadialProfile,
} from "../aberration/radialProfile.js";
import { createAnalysisRequest } from "../request.js";
import type { AnalysisRequest } from "../request.js";
import { prepareState } from "../../state/preparedGeometry.js";
import { runtimeView } from "../../prescription/runtimeView.js";
import { BOKEH_CIRCULAR_PUPIL_RING_SAMPLES, BOKEH_PREVIEW_FIELD_FRACTIONS } from "../aberration/types.js";
import type {
  BokehDensityCell,
  BokehFieldResult,
  BokehPoint,
  BokehPreviewResult,
  BokehPupilFootprint,
  BokehPupilSample,
} from "../aberration/types.js";
import type { AnalysisSamplingOptions } from "../analysisQuality.js";

/* ── Constants ── */

const BOKEH_FIELD_LABELS: Record<number, string> = {
  0: "Center",
  0.25: "25%",
  0.5: "50%",
  0.75: "75%",
};

/** Minimum number of surviving rays to consider a field position usable. */
const BOKEH_MIN_VALID_SAMPLES = 5;

/** Minimum shared half-range (mm) to prevent degenerate scaling on tiny spots. */
const BOKEH_MIN_SHARED_HALF_RANGE_MM = 0.001;

type BokehBrightnessUnavailableReason =
  | "reference-pair-incomplete"
  | "field-reference-unavailable"
  | "preview-plane-unreachable"
  | "too-few-profile-rays";

interface BokehPreviewField extends Omit<BokehFieldResult, "label" | "brightnessCharacter"> {
  // The worker projects the tile's display label as a whole.
  label:
    | string
    | {
        text: string;
        source?: "distant-at-close-focus" | "fixed-focus";
        ratioRange?: readonly [number, number];
      };
  brightnessCharacter:
    | BokehFieldResult["brightnessCharacter"]
    | BrightnessUncertainty
    | { unavailableReason: BokehBrightnessUnavailableReason };
}

interface BokehGridResult extends Omit<BokehPreviewResult, "fields"> {
  fields: BokehPreviewField[];
}

interface BokehGridPair {
  infinity: BokehGridResult | null;
  nearFocus: BokehGridResult | null;
}

interface BokehTraceContext {
  request: AnalysisRequest;
  layout: { imgZ: number };
  direction?: number;
  focusFitAvailable?: boolean;
  previewMode?: "direct" | "close-focus";
  bestFocusZ: number;
  fieldGeometryState: FieldGeometryState;
  circularPupilSamples: CircularPupilSample[];
}

/* ── Best-focus helpers ── */

function buildBokehTraceContext(
  request: AnalysisRequest,
  focusT = request.preparedGeometry.focusT,
  sampling: AnalysisSamplingOptions = request.sampling,
  previewMode?: "direct",
): BokehTraceContext {
  const { zoomT, aberrationT } = request.preparedGeometry;
  const L = runtimeView(request.preparedGeometry.lens);
  const { entrancePupilSemiDiameterMm: currentEPSD, stopSemiDiameterMm: currentPhysStopSD } = request.aperture;
  if (request.preparedGeometry.traceGeometry.traversal.kind === "generalized") {
    const traceRequest = createAnalysisRequest({
      preparedState: prepareState(request.preparedGeometry.lens, focusT, zoomT, aberrationT),
      dynamicEFL: L.EFL,
      currentEPSD,
      currentPhysStopSD,
    });
    return {
      request: traceRequest,
      layout: traceRequest.preparedGeometry,
      ...foldedBokehFocus(traceRequest),
      previewMode,
      fieldGeometryState: computeAnalysisFieldGeometryAtState(focusT, zoomT, L, aberrationT),
      circularPupilSamples: sampleCircularPupil(sampling.bokehRingSamples ?? BOKEH_CIRCULAR_PUPIL_RING_SAMPLES),
    };
  }
  const layout = doLayout(focusT, zoomT, L, aberrationT);
  const traceRequest = createAnalysisRequest({
    preparedState: prepareState(request.preparedGeometry.lens, focusT, zoomT, aberrationT),
    dynamicEFL: L.EFL,
    currentEPSD,
    currentPhysStopSD,
  });
  return {
    request: traceRequest,
    layout,
    bestFocusZ: computeBestFocusZFromLayout(traceRequest, layout),
    fieldGeometryState: computeAnalysisFieldGeometryAtState(focusT, zoomT, L, aberrationT),
    circularPupilSamples: sampleCircularPupil(sampling.bokehRingSamples ?? BOKEH_CIRCULAR_PUPIL_RING_SAMPLES),
  };
}

function emptyPupilFootprint(transmission = 0): BokehPupilFootprint {
  return {
    samples: [],
    transmission,
    centroidSagittal: 0,
    centroidTangential: 0,
    spanSagittal: 0,
    spanTangential: 0,
    shiftRadius: 0,
    catEyeAspect: 0,
  };
}

function makeEmptyFieldResult(
  fieldFraction: number,
  fieldAngleDeg: number,
  totalRays: number,
  transmission = 0,
  unavailableReason?: BokehBrightnessUnavailableReason,
): BokehPreviewField {
  return {
    fieldFraction,
    label: BOKEH_FIELD_LABELS[fieldFraction] ?? `${(fieldFraction * 100).toFixed(0)}%`,
    fieldAngleDeg,
    totalRays,
    passedRays: 0,
    unaimedRays: 0,
    blockedRays: 0,
    points: [],
    centroidSagittal: 0,
    centroidTangential: 0,
    rmsRadiusMm: 0,
    maxRadiusMm: 0,
    transmission,
    pupilFootprint: emptyPupilFootprint(transmission),
    radialProfile: emptyRadialProfile(),
    brightnessCharacter: unavailableReason ? { unavailableReason } : "neutral",
    centerToRimRatio: unavailableReason ? NaN : 1,
    usable: false,
  };
}

function buildPupilFootprint(samples: readonly BokehPupilSample[], totalRays: number): BokehPupilFootprint {
  if (samples.length === 0 || totalRays <= 0) return emptyPupilFootprint(0);

  const totalWeight = samples.reduce((sum, sample) => sum + sample.weight, 0);
  if (!Number.isFinite(totalWeight) || totalWeight <= 0) return emptyPupilFootprint(samples.length / totalRays);
  const centroidSagittal = samples.reduce((sum, sample) => sum + sample.xFraction * sample.weight, 0) / totalWeight;
  const centroidTangential = samples.reduce((sum, sample) => sum + sample.yFraction * sample.weight, 0) / totalWeight;
  const xs = samples.map((sample) => sample.xFraction);
  const ys = samples.map((sample) => sample.yFraction);
  const spanSagittal = Math.max(...xs) - Math.min(...xs);
  const spanTangential = Math.max(...ys) - Math.min(...ys);
  const maxSpan = Math.max(spanSagittal, spanTangential);

  return {
    samples: [...samples],
    transmission: samples.length / totalRays,
    centroidSagittal,
    centroidTangential,
    spanSagittal,
    spanTangential,
    shiftRadius: Math.sqrt(centroidSagittal * centroidSagittal + centroidTangential * centroidTangential),
    catEyeAspect: maxSpan > 1e-9 ? Math.min(spanSagittal, spanTangential) / maxSpan : 0,
  };
}

/* ── Per-field footprint ── */

/**
 * Compute a single bokeh ball at a given field position.
 *
 * Traces a dense circular pupil bundle through the lens at `traceFocusT` optics,
 * then re-intercepts each surviving ray at `sensorZ` — the absolute Z position
 * of the sensor vertex. A curved sensor retains its shape and translates as a
 * whole to that vertex. This avoids reliance on `geometry.imagePlaneZ` (which
 * uses the nominal last-gap thickness and is wrong when that gap is variable).
 *
 * @param traceFocusT Focus setting at which rays are traced (defines variable gaps)
 * @param sensorZ     Absolute Z position of the sensor vertex (image plane at current focus)
 */
function computeBokehFieldFootprintFromContext(
  L: RuntimeLens,
  context: BokehTraceContext,
  currentEPSD: number,
  currentPhysStopSD: number,
  fieldFraction: number,
  sensorZ: number,
): BokehPreviewField | null {
  if (currentEPSD <= 0 || L.N < 1) return null;
  if (
    context.request.preparedGeometry.traceGeometry.traversal.kind === "generalized" &&
    context.fieldGeometryState.yRatio === 0
  )
    return null;

  const geometry = computeOffAxisFieldGeometry(
    context.request.preparedGeometry,
    fieldFraction,
    context.fieldGeometryState,
  );
  if (geometry === null) return null;

  const bundle = traceOffAxisBundleFromSamples(context.request, context.circularPupilSamples, geometry, undefined);
  if (bundle === null) {
    if (!L.isFoldedOptics) return null;
    const hasAnnularStop = annularStopZoneForState(context.request.preparedGeometry) !== null;
    return makeEmptyFieldResult(
      fieldFraction,
      geometry.fieldAngleDeg,
      context.circularPupilSamples.length,
      0,
      hasAnnularStop ? "reference-pair-incomplete" : "field-reference-unavailable",
    );
  }

  const state = context.request.preparedGeometry;
  const chiefDefocused = offAxisSensorIntercept(bundle.chiefRay, geometry, state, sensorZ);
  if (chiefDefocused === null) {
    if (!L.isFoldedOptics) return null;
    return makeEmptyFieldResult(
      fieldFraction,
      geometry.fieldAngleDeg,
      context.circularPupilSamples.length,
      0,
      "preview-plane-unreachable",
    );
  }

  const acceptedPupilSamples: BokehPupilSample[] = bundle.samples.map((sample) => ({
    index: sample.index,
    xFraction: sample.xFraction,
    yFraction: sample.yFraction,
    pupilRadius: sample.radiusFraction ?? 0,
    pupilAzimuth: sample.azimuthRad ?? 0,
    weight: sample.weight ?? 1,
  }));
  // Transmission is over the rays that have a launch: unaimed ones are left out, and the field carries their count.
  const pupilFootprint = buildPupilFootprint(acceptedPupilSamples, bundle.sampleCount - bundle.unaimedSampleCount);

  const points: BokehPoint[] = [];
  for (let i = 0; i < bundle.samples.length; i++) {
    const sample = bundle.samples[i];
    const intercept = offAxisSensorIntercept(sample, geometry, state, sensorZ);
    if (intercept === null) continue;

    points.push({
      index: i,
      sagittalOffset: intercept.x - chiefDefocused.x,
      tangentialOffset: intercept.y - chiefDefocused.y,
      pupilRadius: sample.radiusFraction ?? 0,
      pupilAzimuth: sample.azimuthRad ?? 0,
      weight: (sample.weight ?? 1) * (sample.trace.transmission ?? 1),
    });
  }

  if (points.length < BOKEH_MIN_VALID_SAMPLES) {
    return {
      ...makeEmptyFieldResult(
        fieldFraction,
        geometry.fieldAngleDeg,
        bundle.sampleCount,
        pupilFootprint.transmission,
        L.isFoldedOptics ? "too-few-profile-rays" : undefined,
      ),
      unaimedRays: bundle.unaimedSampleCount,
      blockedRays: bundle.blockedSampleCount,
      pupilFootprint,
    };
  }

  const totalWeight = points.reduce((sum, point) => sum + point.weight, 0);
  if (!Number.isFinite(totalWeight) || totalWeight <= 0) {
    return {
      ...makeEmptyFieldResult(
        fieldFraction,
        geometry.fieldAngleDeg,
        bundle.sampleCount,
        pupilFootprint.transmission,
        L.isFoldedOptics ? "too-few-profile-rays" : undefined,
      ),
      unaimedRays: bundle.unaimedSampleCount,
      blockedRays: bundle.blockedSampleCount,
      pupilFootprint,
    };
  }
  const centroidSagittal = points.reduce((sum, point) => sum + point.sagittalOffset * point.weight, 0) / totalWeight;
  const centroidTangential =
    points.reduce((sum, point) => sum + point.tangentialOffset * point.weight, 0) / totalWeight;

  const rmsRadiusMm = Math.sqrt(
    points.reduce((sum, point) => {
      const dx = point.sagittalOffset - centroidSagittal;
      const dy = point.tangentialOffset - centroidTangential;
      return sum + point.weight * (dx * dx + dy * dy);
    }, 0) / totalWeight,
  );
  const maxRadiusMm = Math.max(
    ...points.map((point) => {
      const dx = point.sagittalOffset - centroidSagittal;
      const dy = point.tangentialOffset - centroidTangential;
      return Math.sqrt(dx * dx + dy * dy);
    }),
  );
  const { radialProfile, unavailable, ratioRange } =
    state.traceGeometry.traversal.kind === "generalized"
      ? foldedBrightnessProfile(context.request, geometry, sensorZ, BOKEH_MIN_VALID_SAMPLES)
      : { radialProfile: buildBokehRadialProfile(points, centroidSagittal, centroidTangential) };
  const brightness = unavailable
    ? { brightnessCharacter: unavailable, centerToRimRatio: NaN }
    : classifyBokehBrightnessCharacter(radialProfile);

  const text = BOKEH_FIELD_LABELS[fieldFraction] ?? `${(fieldFraction * 100).toFixed(0)}%`;
  return {
    fieldFraction,
    label: ratioRange ? { text, ratioRange } : text,
    fieldAngleDeg: geometry.fieldAngleDeg,
    totalRays: bundle.sampleCount,
    passedRays: points.length,
    unaimedRays: bundle.unaimedSampleCount,
    blockedRays: bundle.blockedSampleCount,
    points,
    centroidSagittal,
    centroidTangential,
    rmsRadiusMm,
    maxRadiusMm,
    transmission: pupilFootprint.transmission,
    pupilFootprint,
    radialProfile,
    ...brightness,
    usable: true,
  };
}

/**
 * Compute one field tile of a defocused bokeh footprint.
 *
 * Rays are traced at the request focus and intercepted at `sensorZ`. The returned
 * offsets are chief-ray centered in sagittal/tangential millimeters, with pupil
 * footprint data preserving transmission/clipping shape.
 *
 * @param request - trace focus/zoom/aberration and aperture snapshot; field geometry
 *   is recomputed at that focus, with default pupil sampling as before
 * @param fieldFraction - fraction of half field in `[0, 1]`
 * @param sensorZ - defocused sensor vertex z coordinate in mm; curved shape is retained
 * @returns bokeh footprint for the field, or null when tracing is unusable
 */
export function computeBokehFieldFootprint(
  request: AnalysisRequest,
  fieldFraction: number,
  sensorZ: number,
): BokehPreviewField | null {
  assertFiniteFocusAnalysisAvailable("bokeh", request.preparedGeometry.lens);
  const L = runtimeView(request.preparedGeometry.lens);
  const { entrancePupilSemiDiameterMm: currentEPSD, stopSemiDiameterMm: currentPhysStopSD } = request.aperture;
  const context = buildBokehTraceContext(request, request.preparedGeometry.focusT, {});
  return computeBokehFieldFootprintFromContext(L, context, currentEPSD, currentPhysStopSD, fieldFraction, sensorZ);
}

/* ── Density heatmap ── */

/**
 * Bin a set of bokeh points into a 2D density grid.
 *
 * Returns only non-empty cells, normalised so the densest cell = 1.0.
 * This utility is intentionally generic: it can be reused for any future
 * point-cloud density visualisation (e.g., PSF maps).
 *
 * @param points    Array of points with sagittalOffset, tangentialOffset, weight.
 * @param halfRange Extent of the grid in each direction (mm). Grid covers ±halfRange.
 * @param gridSize  Number of bins per axis (e.g., 64 → 64×64 grid).
 * @returns non-empty cells in row/column order, normalized to peak density
 */
export function buildBokehDensityGrid(
  points: readonly BokehPoint[],
  halfRange: number,
  gridSize: number,
): BokehDensityCell[] {
  if (points.length === 0 || halfRange <= 0 || gridSize < 1) return [];

  const binSize = (2 * halfRange) / gridSize;
  const grid = new Float64Array(gridSize * gridSize);

  for (const p of points) {
    const col = Math.floor((p.sagittalOffset + halfRange) / binSize);
    const row = Math.floor((p.tangentialOffset + halfRange) / binSize);
    if (col >= 0 && col < gridSize && row >= 0 && row < gridSize) {
      grid[row * gridSize + col] += p.weight;
    }
  }

  /* Normalise to [0, 1] */
  let maxDensity = 0;
  for (let i = 0; i < grid.length; i++) {
    if (grid[i] > maxDensity) maxDensity = grid[i];
  }
  if (maxDensity <= 0) return [];

  const cells: BokehDensityCell[] = [];
  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      const density = grid[row * gridSize + col] / maxDensity;
      if (density > 0) {
        cells.push({
          x: -halfRange + (col + 0.5) * binSize,
          y: -halfRange + (row + 0.5) * binSize,
          density,
        });
      }
    }
  }

  return cells;
}

/* ── Single grid computation ── */

function computeBokehPreviewFromContext(
  L: RuntimeLens,
  context: BokehTraceContext,
  sensorZ: number,
  currentEPSD: number,
  currentPhysStopSD: number,
  label: string,
  sampling: AnalysisSamplingOptions = {},
): BokehGridResult | null {
  let defocusDelta: number;
  if (L.isFoldedOptics) {
    if (context.direction && !context.focusFitAvailable) {
      // A parallel beam can still form a footprint on the nominal sensor.
      defocusDelta = NaN;
    } else if (context.direction) {
      // Land at global z and sign only the displacement from best focus.
      const offset = sensorZ - context.bestFocusZ;
      defocusDelta = offset === 0 ? 0 : offset * context.direction;
    } else {
      const state = context.request.preparedGeometry;
      if (context.previewMode !== "direct" || sensorZ !== state.imgZ || Math.abs(state.imagePlane.normal[2]) === 1)
        return null;
      defocusDelta = 0;
    }
  } else {
    defocusDelta = sensorZ - context.layout.imgZ;
  }
  const fieldFractions = sampling.bokehFieldFractions ?? BOKEH_PREVIEW_FIELD_FRACTIONS;

  const fields = fieldFractions.map((fieldFraction) => {
    const result = computeBokehFieldFootprintFromContext(
      L,
      context,
      currentEPSD,
      currentPhysStopSD,
      fieldFraction,
      sensorZ,
    );
    if (result !== null) return result;
    return makeEmptyFieldResult(fieldFraction, 0, context.circularPupilSamples.length);
  });

  const usableFields = fields.filter((field) => field.usable);
  if (usableFields.length < 1 && context.previewMode !== "close-focus") return null;

  return {
    label,
    defocusDeltaMm: defocusDelta,
    fields,
    sharedHalfRangeMm: Math.max(BOKEH_MIN_SHARED_HALF_RANGE_MM, ...usableFields.map((field) => field.maxRadiusMm)),
    usableFieldCount: usableFields.length,
  };
}

function foldedConfigurationGrid(result: BokehGridResult | null, fixedFocus: boolean): BokehGridResult {
  const fields = result?.fields.length
    ? result.fields
    : [makeEmptyFieldResult(0, 0, 0, 0, "field-reference-unavailable")];
  return {
    defocusDeltaMm: NaN,
    sharedHalfRangeMm: BOKEH_MIN_SHARED_HALF_RANGE_MM,
    usableFieldCount: 0,
    ...result,
    label: fixedFocus ? "Identical to Infinity" : "Close Focus Configuration",
    fields: fields.map((field) => ({
      ...field,
      label: {
        ...(typeof field.label === "string" ? { text: field.label } : field.label),
        source: fixedFocus ? "fixed-focus" : "distant-at-close-focus",
      },
    })),
  };
}

/**
 * Tell which side of best focus a preview plane lies on.
 *
 * @param defocusDeltaMm - intercept plane offset in mm, positive along the final leg
 * @returns the side, `"focus"` at the focus plane, or null without a focus fit
 */
export function bokehDefocusSide(defocusDeltaMm: number): "front" | "focus" | "rear" | null {
  if (!Number.isFinite(defocusDeltaMm)) return null;
  if (Math.abs(defocusDeltaMm) < 1e-9) return "focus";
  return defocusDeltaMm > 0 ? "rear" : "front";
}

/**
 * Compute one bokeh preview grid (e.g., infinity-source or near-source).
 *
 * Rays are traced through the lens at the request focus and intercepted at the
 * supplied `sensorZ` — the absolute Z position of the sensor vertex. The
 * caller is responsible for computing a sensorZ that produces the correct
 * defocus for both unit-focus and internal-focus lens types.
 *
 * @param request - trace focus/zoom/aberration, apertures and preview sampling
 * @param sensorZ - absolute Z position of the sensor vertex in mm; curved shape is retained
 * @param label - display label for the grid ("Infinity" or "Near Focus")
 * @returns preview grid, or null when no fields are usable
 */
export function computeBokehPreview(request: AnalysisRequest, sensorZ: number, label: string): BokehGridResult | null {
  assertFiniteFocusAnalysisAvailable("bokeh", request.preparedGeometry.lens);
  const L = runtimeView(request.preparedGeometry.lens);
  const { entrancePupilSemiDiameterMm: currentEPSD, stopSemiDiameterMm: currentPhysStopSD } = request.aperture;
  return computeBokehPreviewFromContext(
    L,
    buildBokehTraceContext(request, undefined, undefined, "direct"),
    sensorZ,
    currentEPSD,
    currentPhysStopSD,
    label,
    request.sampling,
  );
}

/* ── Paired computation (main entry point) ── */

/**
 * Compute the paired bokeh preview grids. Both grids use a distant source
 * for folded optics, with the second traced through the close-focus layout.
 *
 * Each grid traces through its reference optical configuration (fT=0 for
 * infinity, fT=1 for near) to maintain consistent SA and vignetting. The
 * sensor vertex (sensorZ) is computed to give physically correct defocus
 * for both unit-focusing lenses (total track changes) and internal-focus
 * lenses (constant total track, variable EFL).
 * Best focus is axial, where image sag is zero; the same vertex arithmetic
 * therefore translates a curved sensor without a field-dependent correction.
 *
 * **Infinity grid** sensorZ combines layout shift and convergence shift:
 *   `sensorZ = conv(0) + imgZ(view) − imgZ(0) + conv(0) − conv(view)`
 *
 * **Near grid** uses the infinity grid's defocus at the complementary focus
 * position (1 − viewFocusT), applied around the near-focus convergence:
 *   `sensorZ = conv(1) + imgZ(1−view) − imgZ(0) + conv(0) − conv(1−view)`
 *
 * @param request - view controls, apertures and preview sampling; each source gets its own layout
 * @returns infinity and near-focus previews, with a diagnostic for an unavailable folded close-focus grid
 *
 * The two grids place their best-focus estimate at opposite ends of the
 * focus control. On a folded path a grid still requires forward landings.
 */
export function computeBokehPreviewPair(request: AnalysisRequest): BokehGridPair {
  assertFiniteFocusAnalysisAvailable("bokeh", request.preparedGeometry.lens);
  const { focusT } = request.preparedGeometry;
  const L = runtimeView(request.preparedGeometry.lens);
  const { entrancePupilSemiDiameterMm: currentEPSD, stopSemiDiameterMm: currentPhysStopSD } = request.aperture;
  const sampling = request.sampling;
  const contextCache = new Map<number, BokehTraceContext>();
  const getContext = (contextFocusT: number): BokehTraceContext => {
    const cached = contextCache.get(contextFocusT);
    if (cached) return cached;
    const next = buildBokehTraceContext(request, contextFocusT);
    contextCache.set(contextFocusT, next);
    return next;
  };

  const infContext = getContext(0);
  const nearContext = getContext(1);
  const viewContext = getContext(focusT);

  /*
   * Infinity grid: sensorZ anchored at bf(0) (in-focus = minimum blur),
   * then shifted by layout extension and best-focus drift:
   *   sensorZ = bf(0) + [imgZ(view) − imgZ(0)] + [bf(0) − bf(view)]
   *
   * At fT=0 both shifts are zero → sensorZ = bf(0) → minimum RMS.
   * – Unit-focus: imgZ shift dominates → growing defocus
   * – Internal-focus: bf shift dominates → growing defocus
   */
  const infSensorZ =
    infContext.bestFocusZ +
    (viewContext.layout.imgZ - infContext.layout.imgZ) +
    (infContext.bestFocusZ - viewContext.bestFocusZ);
  const infinity = computeBokehPreviewFromContext(
    L,
    infContext,
    infSensorZ,
    currentEPSD,
    currentPhysStopSD,
    "Infinity",
    sampling,
  );

  /*
   * Near grid: applies the infinity grid's defocus curve at the complementary
   * focus position (1−view), anchored at bf(1).
   *   sensorZ = bf(1) + [imgZ(1−view) − imgZ(0)] + [bf(0) − bf(1−view)]
   * At fT=1 → complementary=0: shifts are zero → sensorZ = bf(1) → minimum RMS.
   * At fT=0 → complementary=1: shifts are maximal → large defocus.
   * Folded optics still launch a distant source through this layout.
   */
  const complementaryFocusT = 1 - focusT;
  const complementaryContext = getContext(complementaryFocusT);
  const nearSensorZ =
    nearContext.bestFocusZ +
    (complementaryContext.layout.imgZ - infContext.layout.imgZ) +
    (infContext.bestFocusZ - complementaryContext.bestFocusZ);
  // Single-configuration reflex prescriptions have identical pupils and
  // landings in both grids. Avoid a second integration at the same plane.
  if (L.isFoldedOptics && nearSensorZ === infSensorZ && Object.keys(L.varByIdx).length === 0) {
    return { infinity, nearFocus: foldedConfigurationGrid(infinity, true) };
  }
  const nearFocus = computeBokehPreviewFromContext(
    L,
    L.isFoldedOptics ? { ...nearContext, previewMode: "close-focus" } : nearContext,
    nearSensorZ,
    currentEPSD,
    currentPhysStopSD,
    "Near Focus",
    sampling,
  );

  return { infinity, nearFocus: L.isFoldedOptics ? foldedConfigurationGrid(nearFocus, false) : nearFocus };
}
