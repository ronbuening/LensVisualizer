/**
 * Field focus on the final legs of folded rays. Clear stops retain chief-relative
 * focus fits; obstructed stops use the exact crossings of the annulus-zone rays.
 */

import type { ChromaticChannel } from "../../../types/optics.js";
import { annularFieldReference } from "../../field/annularFieldReference.js";
import { foldedDesignPathForState } from "../../field/geometry.js";
import { channelTraceOptions } from "../../field/chiefRaySolve.js";
import { foldedImageLanding } from "../../trace/foldedImageLanding.js";
import type { EngineTraceResult } from "../../trace/types.js";
import type { Vec3 } from "../../types.js";
import { prepareAimedPupilHitTrace, prepareAimedPupilLaunch } from "../pupils/aimedPupil.js";
import type { AimedPupilSampleInput } from "../pupils/aimedPupil.js";
import type { AnalysisRequest } from "../request.js";
import { sampleOrthogonalPupilFan } from "../sampling.js";
import type { TransverseFocusHit } from "./shared.js";
import type { OffAxisFieldGeometry } from "./offAxis.js";
import type { FieldCurvatureDiagnosticGap } from "./types.js";

const MIN_DIRECTION = 1e-12;
const SAGITTAL_PARTNER_TOLERANCE_MM = 1e-9;
// A one-sided sliver of a vignetted fan fits coma as defocus.
const MIN_FAN_HALF_SPAN = 0.25;

type TerminalRay = Pick<EngineTraceResult<"hits">, "terminalPoint" | "terminalDirection">;
type TransverseAxis = 0 | 1;
type TerminalLine = Required<TransverseFocusHit>;

interface FocusCoordinates {
  tangentialBestFocusZ: number;
  sagittalBestFocusZ: number;
  sampleCount: number;
  validSampleCount: number;
}

export interface FoldedFieldFocus extends FocusCoordinates {
  imageHeight: number;
  imageSagZ: number;
  lateralHeight: number;
  travelSign: number;
  diagnostic?: FocusCoordinates | FieldCurvatureDiagnosticGap;
}

function terminalLine(ray: TerminalRay, axis: TransverseAxis): TerminalLine | null {
  const [x, y, z] = ray.terminalDirection;
  return Math.abs(z) <= MIN_DIRECTION
    ? null
    : { coordinate: ray.terminalPoint[axis], slope: (axis === 0 ? x : y) / z, referenceZ: ray.terminalPoint[2] };
}

function crossingZ(first: TerminalLine, second: TerminalLine): number | null {
  const du = first.slope - second.slope;
  if (Math.abs(du) <= MIN_DIRECTION) return null;
  const dz = first.referenceZ - second.referenceZ;
  return first.referenceZ + (second.coordinate + second.slope * dz - first.coordinate) / du;
}

function relativeFocusZ(hits: TerminalLine[], chief: TerminalLine): number | null {
  if (hits.length === 1) return crossingZ(hits[0], chief);
  let denom = 0;
  let numer = 0;
  for (const hit of hits) {
    const du = hit.slope - chief.slope;
    const offset = hit.coordinate - hit.slope * hit.referenceZ - chief.coordinate + chief.slope * chief.referenceZ;
    denom += du * du;
    numer += offset * du;
  }
  // Minimize the squared transverse distance to the chief. Parallel rays leave z undetermined.
  return denom <= 1e-12 ? null : -numer / denom;
}

/**
 * Check that a real-ray field-curvature fan extends far enough on both sides of the chief to fit defocus.
 * @param fractions - normalized stop positions of the transmitted rays along the fan
 * @returns whether the rays reach at least one quarter of the stop radius on both sides
 */
export function hasTwoSidedFieldCurvatureFan(fractions: number[]): boolean {
  return Math.min(...fractions) <= -MIN_FAN_HALF_SPAN && Math.max(...fractions) >= MIN_FAN_HALF_SPAN;
}

function sagittalCrossing(ray: TerminalRay): Vec3 | null {
  const [dx, dy, dz] = ray.terminalDirection;
  if (Math.abs(dx) <= MIN_DIRECTION) return null;
  const t = -ray.terminalPoint[0] / dx;
  return [0, ray.terminalPoint[1] + dy * t, ray.terminalPoint[2] + dz * t];
}

/**
 * Solve a folded field in global z using the design-path rays' own terminal points.
 *
 * @param request - prepared optics and active aperture
 * @param geometry - scalar field launch and image vertex
 * @param fraction - normalized annulus radius or parabasal probe radius on the stop
 * @param annular - whether to use the annulus reference instead of the chief
 * @param diagnosticSampleCount - when supplied, also fit real-ray fans on a clear stop
 * @param channel - optional spectrum to aim and trace
 * @returns the focus and reference geometry, the annular pair failure, or null if the focus cannot be solved
 */
export function solveFoldedFieldFocus(
  request: AnalysisRequest,
  geometry: OffAxisFieldGeometry,
  fraction: number,
  annular: boolean,
  diagnosticSampleCount?: number,
  channel?: ChromaticChannel,
): FoldedFieldFocus | "incomplete-reference-pair" | null {
  const state = request.preparedGeometry;
  const path = foldedDesignPathForState(state, channelTraceOptions(state, channel));
  if (!path) return null;
  const reference = annular
    ? annularFieldReference(
        state,
        { fieldAngleDeg: geometry.fieldAngleDeg, stopSemiDiameterMm: request.aperture.stopSemiDiameterMm, channel },
        path,
      )
    : null;
  if (annular && !reference?.whole) return "incomplete-reference-pair";

  const probes: AimedPupilSampleInput[] = [
    { xFraction: -fraction, yFraction: 0 },
    { xFraction: fraction, yFraction: 0 },
  ];
  if (!annular) probes.push({ xFraction: 0, yFraction: -fraction }, { xFraction: 0, yFraction: fraction });
  const tangentialFan = diagnosticSampleCount ? sampleOrthogonalPupilFan(diagnosticSampleCount, "tangential") : [];
  const sagittalFan = diagnosticSampleCount ? sampleOrthogonalPupilFan(diagnosticSampleCount, "sagittal") : [];
  const launch = prepareAimedPupilLaunch(request, [...probes, ...tangentialFan, ...sagittalFan], geometry, channel);
  if (!launch) return null;

  const trace = prepareAimedPupilHitTrace(state, launch, channel);
  const transmitted = (ray: typeof launch.chief) => {
    if (ray.status !== "aimed") return null;
    const result = trace(ray);
    return path.classify(result) === "transmitted" ? result : null;
  };
  const rays = launch.rays.map(transmitted);
  const imageZ = state.imagePlane.point[2];

  if (reference?.whole) {
    const upper = terminalLine(reference.rays[0], 1);
    const lower = terminalLine(reference.rays[1], 1);
    const left = rays[0] && sagittalCrossing(rays[0]);
    const right = rays[1] && sagittalCrossing(rays[1]);
    const tangentialBestFocusZ = upper && lower ? crossingZ(upper, lower) : null;
    if (
      tangentialBestFocusZ === null ||
      !left ||
      !right ||
      Math.hypot(left[1] - right[1], left[2] - right[2]) > SAGITTAL_PARTNER_TOLERANCE_MM
    )
      return null;
    const sag = state.lens.imageSurface?.sagAt(0, reference.heightMm) ?? 0;
    if (!Number.isFinite(sag)) return null;
    return {
      tangentialBestFocusZ,
      sagittalBestFocusZ: (left[2] + right[2]) / 2,
      sampleCount: 4,
      validSampleCount: 4,
      imageHeight: reference.heightMm,
      lateralHeight: Math.abs(reference.heightMm),
      imageSagZ: state.imagePlane.normal[2] * sag,
      travelSign: Math.sign(reference.rays[0].terminalDirection[2]),
    };
  }

  const chief = transmitted(launch.chief);
  const image = chief && foldedImageLanding(state.traceGeometry, chief);
  if (!chief || !image) return null;
  const fit = (fan: typeof rays, axis: TransverseAxis) => {
    const chiefLine = terminalLine(chief, axis);
    const hits = fan.flatMap((ray) => {
      const line = ray && terminalLine(ray, axis);
      return line ? [line] : [];
    });
    if (!chiefLine) return null;
    const z = relativeFocusZ(hits, chiefLine);
    return z !== null && Number.isFinite(z) ? { z, count: hits.length } : null;
  };
  const sagittal = fit(rays.slice(0, 2), 0);
  const tangential = fit(rays.slice(2, 4), 1);
  if (!sagittal || !tangential) return null;

  let diagnostic: FoldedFieldFocus["diagnostic"];
  if (diagnosticSampleCount) {
    const tRays = rays.slice(probes.length, probes.length + tangentialFan.length);
    const sRays = rays.slice(probes.length + tangentialFan.length);
    const fanGap = (fan: typeof rays, axis: TransverseAxis) => {
      const samples = axis === 0 ? sagittalFan : tangentialFan;
      const fractions = samples.flatMap((sample, i) =>
        fan[i] ? [axis === 0 ? sample.xFraction : sample.yFraction] : [],
      );
      if (fractions.length < 3) return "too-few-rays";
      return hasTwoSidedFieldCurvatureFan(fractions) ? null : "one-sided-fan";
    };
    const gap = fanGap(tRays, 1) ?? fanGap(sRays, 0);
    if (gap) diagnostic = gap;
    else {
      const t = fit(tRays, 1);
      const s = fit(sRays, 0);
      diagnostic =
        t && s
          ? {
              sampleCount: diagnosticSampleCount,
              validSampleCount: Math.min(t.count, s.count),
              tangentialBestFocusZ: t.z,
              sagittalBestFocusZ: s.z,
            }
          : "trace-failed";
    }
  }

  return {
    tangentialBestFocusZ: tangential.z,
    sagittalBestFocusZ: sagittal.z,
    sampleCount: probes.length,
    validSampleCount: tangential.count + sagittal.count,
    imageHeight: image.y,
    lateralHeight: Math.hypot(chief.terminalPoint[0], chief.terminalPoint[1]),
    imageSagZ: (image.z ?? imageZ) - imageZ,
    travelSign: Math.sign(chief.terminalDirection[2]),
    diagnostic,
  };
}
