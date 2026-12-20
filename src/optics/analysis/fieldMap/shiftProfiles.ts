/**
 * Field map profiles for a shifted lens.
 *
 * A shifted lens is still rotationally symmetric about its own axis, which now lands off the frame centre. The moved
 * analysis tabs sample the fixed sensor along its vertical centre line; those samples, placed by their distance from
 * the axis landing point, are the profile. The far frame corners lie further from the axis than that line reaches, so
 * each family is asked for a few more sensor points on the way to the farthest corner, through the same function and
 * sampling plan the tab uses. Focus and colour samples on the format boundary are left out (see
 * `FIELD_MAP_SHIFT_EDGE_INSET`). Tilt breaks the symmetry and has no profile.
 */

import { computePerspectiveChromaticAnalysis } from "../../perspective/analysis/chromatic.js";
import { computePerspectiveFieldAberrations } from "../../perspective/analysis/fieldAberrations.js";
import { computePerspectiveVignettingAnalysis } from "../../perspective/analysis/vignetting.js";
import {
  createFieldPlaneFrame,
  requirePerspectiveImageFormatMetadata,
  sensorUvForPoint,
  type SensorUv,
} from "../../perspective/fieldGeometry.js";
import type { PerspectiveTraceContext } from "../../perspective/trace.js";
import { perspectiveAnalysisSamplingPlan } from "../perspectiveAnalysisSampling.js";
import type { AnalysisRequest } from "../request.js";

/** Sensor points added between the vertical line's reach and the farthest frame corner. */
export const FIELD_MAP_SHIFT_EXTENSION_SAMPLES = 6;
/**
 * How far inside the format boundary, as a fraction of the half-size, a focus or colour sample must sit.
 *
 * Those analyses keep only the rays and channels that land inside the format, so a sample on the boundary is measured
 * from a clipped fan and is not a value of its radius: at 3 mm of shift the PC NIKKOR 19mm's tangential focus reads
 * 0.026 mm at the top edge and 0.079 mm at the same radius below the axis. 2 % is far more than any blur in the
 * catalog and leaves the corner within half a millimetre.
 */
export const FIELD_MAP_SHIFT_EDGE_INSET = 0.02;
const TILT_EPSILON_DEG = 1e-9;

/** Where a shifted lens's axis meets the fixed sensor. */
export interface FieldMapShiftGeometry {
  /** Axis landing point relative to the frame centre in mm: x along the long side, y down the short side. */
  axis: { xMm: number; yMm: number };
  halfWidthMm: number;
  halfHeightMm: number;
}

/** One sensor sample of a moved analysis, placed by its distance from the axis landing point. */
export interface FieldMapShiftNode<Measure extends string> {
  radiusMm: number;
  sensorUv: SensorUv;
  fieldAngleDeg: number | null;
  /** The moved analysis's own values at this sensor point; null where it has none. */
  values: Record<Measure, number | null>;
}

export interface FieldMapShiftProfile<Measure extends string> {
  geometry: FieldMapShiftGeometry;
  nodes: FieldMapShiftNode<Measure>[];
}

export type FieldMapShiftVignetting = FieldMapShiftProfile<"illumination" | "unvignetted">;
export type FieldMapShiftFieldCurvature = FieldMapShiftProfile<"astigmatism" | "tangentialFocus" | "sagittalFocus">;
export type FieldMapShiftChromatic = FieldMapShiftProfile<"lateralColor">;

/**
 * Locate the optical axis on the fixed sensor for a pure shift.
 *
 * @param context - perspective trace context of the request
 * @returns axis landing point and frame half-sizes; null with tilt applied, where the field is not radial
 */
export function fieldMapShiftGeometry(context: PerspectiveTraceContext): FieldMapShiftGeometry | null {
  if (Math.abs(context.pose.movement.tiltDeg) > TILT_EPSILON_DEG) return null;
  const frame = createFieldPlaneFrame(
    context.sensorPlane,
    requirePerspectiveImageFormatMetadata(context),
    context.sensorBasis,
  );
  // Without tilt the axis is normal to the sensor, so any point on it projects to the landing point.
  const uv = sensorUvForPoint(frame, context.pose.lensToCameraPoint([0, 0, 0]));
  return {
    axis: { xMm: uv.u * frame.halfWidthMm, yMm: uv.v * frame.halfHeightMm },
    halfWidthMm: frame.halfWidthMm,
    halfHeightMm: frame.halfHeightMm,
  };
}

/**
 * Sensor points from a given distance out to the farthest frame corner, on the line from the axis to that corner.
 *
 * @param geometry - axis landing point and frame half-sizes
 * @param fromMm - distance from the axis the caller's samples already reach
 * @param edgeInset - fraction of the half-size the last point stays inside the format boundary
 * @param count - points to add, evenly spaced in distance from the axis
 * @returns points inside the format, nearest the axis first; empty when `fromMm` already reaches the corner
 */
export function fieldMapShiftExtensionUvs(
  geometry: FieldMapShiftGeometry,
  fromMm: number,
  edgeInset = 0,
  count = FIELD_MAP_SHIFT_EXTENSION_SAMPLES,
): SensorUv[] {
  const { axis, halfWidthMm, halfHeightMm } = geometry;
  const u0 = axis.xMm / halfWidthMm;
  const v0 = axis.yMm / halfHeightMm;
  // The farthest corner is on the side of the frame away from the axis.
  const cornerU = (u0 > 0 ? -1 : 1) * (1 - edgeInset);
  const cornerV = (v0 > 0 ? -1 : 1) * (1 - edgeInset);
  const cornerMm = Math.hypot((cornerU - u0) * halfWidthMm, (cornerV - v0) * halfHeightMm);
  if (!(cornerMm > fromMm) || count < 1) return [];
  const start = Math.max(0, fromMm) / cornerMm;
  return Array.from({ length: count }, (_, i) => {
    const along = start + ((1 - start) * (i + 1)) / count;
    return { u: u0 + (cornerU - u0) * along, v: v0 + (cornerV - v0) * along };
  });
}

function shiftProfile<Sample extends { requestedSensorUv: SensorUv }, Measure extends string>(
  request: AnalysisRequest,
  sample: (sensorUvs?: readonly SensorUv[]) => readonly Sample[],
  read: (sample: Sample) => { fieldAngleDeg: number | null; values: Record<Measure, number | null> },
  edgeInset = 0,
): FieldMapShiftProfile<Measure> | null {
  const context = request.perspectiveTraceContext;
  const geometry = context ? fieldMapShiftGeometry(context) : null;
  if (!geometry) return null;
  const radiusMm = ({ u, v }: SensorUv) =>
    Math.hypot(u * geometry.halfWidthMm - geometry.axis.xMm, v * geometry.halfHeightMm - geometry.axis.yMm);
  const limit = 1 - edgeInset + 1e-12;
  const placed = (item: Sample) =>
    Math.max(Math.abs(item.requestedSensorUv.u), Math.abs(item.requestedSensorUv.v)) <= limit;
  const tabSamples = sample().filter(placed);
  const reachMm = Math.max(0, ...tabSamples.map((item) => radiusMm(item.requestedSensorUv)));
  const extension = fieldMapShiftExtensionUvs(geometry, reachMm, edgeInset);
  const samples = [...tabSamples, ...(extension.length ? sample(extension) : [])];
  const nodes = samples.map((item) => ({
    radiusMm: radiusMm(item.requestedSensorUv),
    sensorUv: { ...item.requestedSensorUv },
    ...read(item),
  }));
  return { geometry, nodes: nodes.sort((a, b) => a.radiusMm - b.radiusMm) };
}

/**
 * Relative illumination and unvignetted share about a shifted lens's axis, from the moved Vignetting tab's analysis.
 *
 * @param request - request carrying an active, untilted perspective context
 * @param tabAnalysis - the tab's own result for this request, when the caller already holds it
 * @returns profile nodes in increasing distance from the axis; null without a pure shift
 */
export function computeFieldMapShiftVignetting(
  request: AnalysisRequest,
  tabAnalysis?: ReturnType<typeof computePerspectiveVignettingAnalysis>,
): FieldMapShiftVignetting | null {
  const plan = perspectiveAnalysisSamplingPlan(request).vignetting;
  return shiftProfile(
    request,
    (sensorUvs) =>
      sensorUvs
        ? computePerspectiveVignettingAnalysis(request, { ...plan, sensorUvs }).samples
        : (tabAnalysis ?? computePerspectiveVignettingAnalysis(request, plan)).samples,
    (sample) => ({
      fieldAngleDeg: null,
      values: {
        illumination: sample.transmittedGeometricFactorNormalizedToZeroCenter,
        unvignetted: sample.throughput?.absoluteGeometricTransmission ?? null,
      },
    }),
  );
}

/**
 * Astigmatism and best-focus offsets about a shifted lens's axis, from the moved Aberrations tab's analysis.
 *
 * @param request - request carrying an active, untilted perspective context
 * @param tabAnalysis - the tab's own result for this request, when the caller already holds it
 * @returns profile nodes in mm, in increasing distance from the axis, without the samples on the format boundary;
 *   null without a pure shift
 */
export function computeFieldMapShiftFieldCurvature(
  request: AnalysisRequest,
  tabAnalysis?: ReturnType<typeof computePerspectiveFieldAberrations>,
): FieldMapShiftFieldCurvature | null {
  const plan = perspectiveAnalysisSamplingPlan(request).fieldAberrations;
  return shiftProfile(
    request,
    (sensorUvs) =>
      sensorUvs
        ? computePerspectiveFieldAberrations(request, { ...plan, sensorUvs }).fieldCurvature.samples
        : (tabAnalysis ?? computePerspectiveFieldAberrations(request, plan)).fieldCurvature.samples,
    (sample) => ({
      fieldAngleDeg: sample.fieldAngleDeg,
      values: {
        astigmatism: sample.astigmaticDifferenceMm === null ? null : Math.abs(sample.astigmaticDifferenceMm),
        tangentialFocus: sample.tangential.bestFocus?.normalOffsetMm ?? null,
        sagittalFocus: sample.sagittal.bestFocus?.normalOffsetMm ?? null,
      },
    }),
    FIELD_MAP_SHIFT_EDGE_INSET,
  );
}

/**
 * Lateral colour separation about a shifted lens's axis, from the moved Chromatic tab's analysis.
 *
 * @param request - request carrying an active, untilted perspective context
 * @param tabAnalysis - the tab's own result for this request, when the caller already holds it
 * @returns profile nodes in µm, in increasing distance from the axis, without the samples on the format boundary;
 *   null without a pure shift
 */
export function computeFieldMapShiftChromatic(
  request: AnalysisRequest,
  tabAnalysis?: ReturnType<typeof computePerspectiveChromaticAnalysis>,
): FieldMapShiftChromatic | null {
  const plan = perspectiveAnalysisSamplingPlan(request).chromatic;
  return shiftProfile(
    request,
    (sensorUvs) =>
      sensorUvs
        ? computePerspectiveChromaticAnalysis(request, { ...plan, sensorUvs }).samples
        : (tabAnalysis ?? computePerspectiveChromaticAnalysis(request, plan)).samples,
    (sample) => ({
      fieldAngleDeg: sample.fieldAngleDeg,
      values: {
        // The moved tab reports this separation in mm; the centred measure it stands in for is in µm.
        lateralColor: sample.maxTransverseSeparationMm === null ? null : sample.maxTransverseSeparationMm * 1000,
      },
    }),
    FIELD_MAP_SHIFT_EDGE_INSET,
  );
}
