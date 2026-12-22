/**
 * Field-curvature analysis — computes sagittal/tangential best-focus surfaces across field height.
 *
 * Keeps parabasal focus, real-ray diagnostics and the Petzval reference distinct, with chromatic focus reductions.
 */

import { analysisSectionAvailability, assertFiniteFocusAnalysisAvailable } from "../analysisMovementSupport.js";
import { traceChiefRelativeSkewRay, traceChiefRelativeSkewRayChromatic } from "../../trace/chiefRelative.js";
import type { ChromaticChannel } from "../../../types/optics.js";
import type {
  ChromaticFieldShift,
  FieldCurvatureDiagnosticGap,
  FieldCurvatureFieldResult,
  FieldCurvatureResult,
} from "./types.js";
import {
  FIELD_CURVATURE_CURVE_FIELD_FRACTIONS,
  FIELD_CURVATURE_FIELD_FRACTIONS,
  MERIDIONAL_COMA_SAMPLE_COUNT,
} from "./types.js";
import { sampleOrthogonalPupilFan } from "../sampling.js";
import { computeAnalysisFieldGeometryAtState } from "../../state/fieldAdapters.js";
import type { FieldGeometryState } from "../../field/launch.js";
import { thick } from "../../state/layout.js";
import {
  bestFocusPlaneForDirection,
  computeOffAxisFieldGeometryScalar,
  traceOffAxisChiefRay,
  traceOffAxisBundleFromSamples,
} from "./offAxis.js";
import type { OffAxisBundle, OffAxisFieldGeometry } from "./offAxis.js";
import { bestRelativeFocusPlane } from "./shared.js";
import type { TransverseFocusHit } from "./shared.js";
import { CHROMATIC_CHANNEL_ORDER } from "../../chromatic/channels.js";
import { runtimeView } from "../../prescription/runtimeView.js";
import type { AnalysisRequest } from "../request.js";
import { annularStopZoneForState } from "../../field/geometry.js";
import { foldedPetzvalSumForState } from "../../first-order/lensConstants.js";
import { hasTwoSidedFieldCurvatureFan, solveFoldedFieldFocus, type FoldedFieldFocus } from "./foldedFieldFocus.js";

const FIELD_CURVATURE_MIN_SHARED_HALF_RANGE_MM = 0.1;
const FIELD_CURVATURE_PARABASAL_RAY_HEIGHT_MM = 0.01;
const FIELD_CURVATURE_PARABASAL_FRACTION_MIN = 1e-4;
const FIELD_CURVATURE_PARABASAL_FRACTION_MAX = 0.02;
const ANNULUS_ZONE_FIELD_FRACTIONS = [0, 0.0625, 0.25, 0.5, 0.75, 1] as const;

const FIELD_CURVATURE_FIELD_LABELS: Record<(typeof FIELD_CURVATURE_FIELD_FRACTIONS)[number], string> = {
  0: "Center",
  0.25: "25%",
  0.5: "50%",
  0.75: "75%",
  1: "100%",
};

const EMPTY_FIELD_GEOMETRY: FieldGeometryState = {
  halfFieldDeg: 0,
  yRatio: 0,
  b: 0,
  epRatio: 0,
};

interface FieldCurvatureFieldMeta {
  fieldFraction: number;
  label: string;
}

interface StandardizedFieldFocus {
  sampleCount: number;
  validSampleCount: number;
  clippedSampleCount: number;
  chiefImageHeight: number;
  tangentialBestFocusZ: number;
  sagittalBestFocusZ: number;
  tangentialShiftMm: number;
  sagittalShiftMm: number;
  astigmaticDifferenceMm: number;
  astigmaticDifferenceUm: number;
  imageSurfaceSagMm?: number;
  /** On a curved image surface, the chief landing's distance from the axis on the surface, where its sag is read. */
  chiefLateralHeightMm?: number;
}

interface DiagnosticFieldFocus {
  sampleCount: number;
  validSampleCount: number;
  clippedSampleCount: number;
  tangentialBestFocusZ: number;
  sagittalBestFocusZ: number;
  tangentialShiftMm: number;
  sagittalShiftMm: number;
  astigmaticDifferenceMm: number;
  astigmaticDifferenceUm: number;
}

/** Field-curvature result with the reference and sampling cutoff identified on folded paths. */
type CurrentFieldCurvatureResult = FieldCurvatureResult & {
  reference?: "annulus-zone" | "folded-parabasal";
  annulusZoneEndReason?: "incomplete-reference-pair" | "focus-unavailable";
};

/** Paired monochrome and chromatic field-curvature results for one current state. */
export interface FieldCurvatureBundleResult {
  fieldCurvature: CurrentFieldCurvatureResult | null;
  chromaticFieldCurvature: CurrentFieldCurvatureResult | null;
}

function labelForFieldFraction(fieldFraction: number): string {
  const standardLabel = FIELD_CURVATURE_FIELD_LABELS[fieldFraction as (typeof FIELD_CURVATURE_FIELD_FRACTIONS)[number]];
  if (standardLabel) return standardLabel;

  const percent = fieldFraction * 100;
  return `${Number(percent.toFixed(percent % 1 === 0 ? 0 : 2))}%`;
}

function fieldCurvatureFieldMeta(fieldFractions: readonly number[]): FieldCurvatureFieldMeta[] {
  return fieldFractions.map((fieldFraction) => ({
    fieldFraction,
    label: labelForFieldFraction(fieldFraction),
  }));
}

function emptyFieldCurvatureFieldResult({ fieldFraction, label }: FieldCurvatureFieldMeta): FieldCurvatureFieldResult {
  return {
    fieldFraction,
    label,
    fieldAngleDeg: 0,
    sampleCount: 4,
    validSampleCount: 0,
    clippedSampleCount: 4,
    chiefImageHeight: 0,
    tangentialBestFocusZ: 0,
    sagittalBestFocusZ: 0,
    petzvalBestFocusZ: 0,
    tangentialShiftMm: 0,
    sagittalShiftMm: 0,
    petzvalShiftMm: 0,
    astigmaticDifferenceMm: 0,
    astigmaticDifferenceUm: 0,
    chromaticFieldShifts: null,
    usable: false,
  };
}

function petzvalShiftAtImageHeight(imageHeight: number, petzvalSum: number): number | null {
  if (!isFinite(imageHeight) || !isFinite(petzvalSum)) return null;
  if (Math.abs(petzvalSum) < 1e-9) return 0;

  // The Petzval surface radius R_P = 1/P has its center of curvature on the
  // lens side of the image plane for a converging system (P > 0). The sag at
  // image height h is: shift = -(R_P - sign(R_P) * sqrt(R_P^2 - h^2)), which
  // gives negative shift (toward the lens) for P > 0.
  const radius = 1 / petzvalSum;
  const underRoot = radius * radius - imageHeight * imageHeight;
  if (underRoot <= 0) return null;

  return -(radius - Math.sign(radius) * Math.sqrt(underRoot));
}

const CHROMATIC_FIELD_CHANNELS: readonly ChromaticChannel[] = CHROMATIC_CHANNEL_ORDER;

// Unlike the full orthogonal fan, directional focus uses four near-chief probes at a bounded physical height.
function parabasalPupilFraction(entrancePupilSemiDiameter: number): number {
  if (!isFinite(entrancePupilSemiDiameter) || entrancePupilSemiDiameter <= 0) {
    return FIELD_CURVATURE_PARABASAL_FRACTION_MIN;
  }

  const fraction = FIELD_CURVATURE_PARABASAL_RAY_HEIGHT_MM / entrancePupilSemiDiameter;
  return Math.min(FIELD_CURVATURE_PARABASAL_FRACTION_MAX, Math.max(FIELD_CURVATURE_PARABASAL_FRACTION_MIN, fraction));
}

function focusPlaneFromRelativeHits(
  hits: TransverseFocusHit[],
  referenceHit: TransverseFocusHit,
  lastSurfZ: number,
): number | null {
  if (hits.length === 0) return null;
  if (hits.length === 1) {
    const dy = hits[0].coordinate - referenceHit.coordinate;
    const du = hits[0].slope - referenceHit.slope;
    if (Math.abs(du) <= 1e-12) return lastSurfZ;
    return lastSurfZ - dy / du;
  }

  return bestRelativeFocusPlane(hits, referenceHit, lastSurfZ);
}

function computeStandardizedFieldFocus(
  request: AnalysisRequest,
  geometry: OffAxisFieldGeometry,
  channel?: ChromaticChannel,
): StandardizedFieldFocus | null {
  const L = runtimeView(request.preparedGeometry.lens);
  const focusT = request.preparedGeometry.focusT;
  const zoomT = request.preparedGeometry.zoomT;
  const currentEPSD = request.aperture.entrancePupilSemiDiameterMm;
  const currentPhysStopSD = request.aperture.stopSemiDiameterMm;
  const aberrationT = request.preparedGeometry.aberrationT;

  const chiefRay = traceOffAxisChiefRay(request, geometry, channel);
  if (chiefRay === null) return null;

  const parabasalFraction = parabasalPupilFraction(currentEPSD);
  const traceRelativeRay = (direction: "tangential" | "sagittal", sign: -1 | 1): TransverseFocusHit | null => {
    const xFraction = direction === "sagittal" ? sign * parabasalFraction : 0;
    const yFraction = direction === "tangential" ? sign * parabasalFraction : 0;
    const trace = channel
      ? traceChiefRelativeSkewRayChromatic(
          xFraction,
          yFraction,
          geometry.yChief,
          geometry.uField,
          currentEPSD,
          focusT,
          zoomT,
          currentPhysStopSD,
          true,
          L,
          channel,
          aberrationT,
        )
      : traceChiefRelativeSkewRay(
          xFraction,
          yFraction,
          geometry.yChief,
          geometry.uField,
          currentEPSD,
          focusT,
          zoomT,
          currentPhysStopSD,
          true,
          L,
          aberrationT,
        );
    if (trace.clipped) return null;

    return direction === "tangential"
      ? { coordinate: trace.y, slope: trace.uy }
      : { coordinate: trace.x, slope: trace.ux };
  };

  const tangentialHits = ([-1, 1] as const)
    .map((sign) => traceRelativeRay("tangential", sign))
    .filter((hit): hit is TransverseFocusHit => hit !== null);
  const sagittalHits = ([-1, 1] as const)
    .map((sign) => traceRelativeRay("sagittal", sign))
    .filter((hit): hit is TransverseFocusHit => hit !== null);
  const tangentialReferenceHit = { coordinate: chiefRay.trace.y, slope: chiefRay.trace.uy };
  const sagittalReferenceHit = { coordinate: chiefRay.trace.x, slope: chiefRay.trace.ux };

  const tangentialBestFocusZ = focusPlaneFromRelativeHits(tangentialHits, tangentialReferenceHit, geometry.lastSurfZ);
  const sagittalBestFocusZ = focusPlaneFromRelativeHits(sagittalHits, sagittalReferenceHit, geometry.lastSurfZ);
  if (tangentialBestFocusZ === null || sagittalBestFocusZ === null) return null;

  /* On a curved image surface the shifts are measured from it where the chief ray lands. */
  const imageZ = chiefRay.imagePoint.z ?? geometry.imagePlaneZ;
  const tangentialShiftMm = tangentialBestFocusZ - imageZ;
  const sagittalShiftMm = sagittalBestFocusZ - imageZ;
  const astigmaticDifferenceMm = sagittalBestFocusZ - tangentialBestFocusZ;
  const validSampleCount = tangentialHits.length + sagittalHits.length;

  return {
    sampleCount: 4,
    validSampleCount,
    clippedSampleCount: 4 - validSampleCount,
    chiefImageHeight: chiefRay.imagePoint.y,
    tangentialBestFocusZ,
    sagittalBestFocusZ,
    tangentialShiftMm,
    sagittalShiftMm,
    astigmaticDifferenceMm,
    astigmaticDifferenceUm: astigmaticDifferenceMm * 1000,
    ...(chiefRay.imagePoint.z === undefined
      ? {}
      : {
          imageSurfaceSagMm: chiefRay.imagePoint.z - geometry.imagePlaneZ,
          chiefLateralHeightMm: Math.hypot(
            ...L.imageSurface!.fromImageCoordinates(chiefRay.imagePoint.x, chiefRay.imagePoint.y),
          ),
        }),
  };
}

/** Why a traced fan cannot give a real-ray focus, or null when it can. */
function fanGap(bundle: OffAxisBundle): FieldCurvatureDiagnosticGap | null {
  if (bundle.validSampleCount < 3) return "too-few-rays";
  const fractions = bundle.samples.map((sample) => sample.pupilFraction ?? 0);
  return hasTwoSidedFieldCurvatureFan(fractions) ? null : "one-sided-fan";
}

function computeDiagnosticFieldFocus(
  request: AnalysisRequest,
  geometry: OffAxisFieldGeometry,
  sampleCount = MERIDIONAL_COMA_SAMPLE_COUNT,
): DiagnosticFieldFocus | FieldCurvatureDiagnosticGap {
  const tangentialBundle = traceOffAxisBundleFromSamples(
    request,
    sampleOrthogonalPupilFan(sampleCount, "tangential"),
    geometry,
    undefined,
  );
  const sagittalBundle = traceOffAxisBundleFromSamples(
    request,
    sampleOrthogonalPupilFan(sampleCount, "sagittal"),
    geometry,
    undefined,
  );
  if (tangentialBundle === null || sagittalBundle === null) return "trace-failed";
  const gap = fanGap(tangentialBundle) ?? fanGap(sagittalBundle);
  if (gap) return gap;

  const tangentialBestFocusZ = bestFocusPlaneForDirection(tangentialBundle, "tangential");
  const sagittalBestFocusZ = bestFocusPlaneForDirection(sagittalBundle, "sagittal");
  const imageZ = tangentialBundle.chiefRay.imagePoint.z ?? geometry.imagePlaneZ;
  const tangentialShiftMm = tangentialBestFocusZ - imageZ;
  const sagittalShiftMm = sagittalBestFocusZ - imageZ;
  const astigmaticDifferenceMm = sagittalBestFocusZ - tangentialBestFocusZ;
  const validSampleCount = Math.min(tangentialBundle.validSampleCount, sagittalBundle.validSampleCount);

  return {
    sampleCount,
    validSampleCount,
    clippedSampleCount: sampleCount - validSampleCount,
    tangentialBestFocusZ,
    sagittalBestFocusZ,
    tangentialShiftMm,
    sagittalShiftMm,
    astigmaticDifferenceMm,
    astigmaticDifferenceUm: astigmaticDifferenceMm * 1000,
  };
}

function computeChromaticFieldShifts(
  request: AnalysisRequest,
  geometry: OffAxisFieldGeometry,
): ChromaticFieldShift[] | null {
  const shifts: ChromaticFieldShift[] = [];

  for (const channel of CHROMATIC_FIELD_CHANNELS) {
    const fieldFocus = computeStandardizedFieldFocus(request, geometry, channel);
    if (fieldFocus === null) return null;

    shifts.push({
      channel,
      tangentialShiftMm: fieldFocus.tangentialShiftMm,
      sagittalShiftMm: fieldFocus.sagittalShiftMm,
    });
  }

  return shifts;
}

function computeFieldCurvatureField(
  request: AnalysisRequest,
  meta: FieldCurvatureFieldMeta,
  chromatic: boolean,
  stateGeometry: FieldGeometryState,
): FieldCurvatureFieldResult {
  const sampling = request.sampling;
  const L = runtimeView(request.preparedGeometry.lens);
  const currentEPSD = request.aperture.entrancePupilSemiDiameterMm;

  if (currentEPSD <= 0 || L.N < 1) return emptyFieldCurvatureFieldResult(meta);

  const geometry = computeOffAxisFieldGeometryScalar(request.preparedGeometry, meta.fieldFraction, stateGeometry);
  if (geometry === null) return emptyFieldCurvatureFieldResult(meta);

  const standardizedFieldFocus = computeStandardizedFieldFocus(request, geometry, undefined);
  if (standardizedFieldFocus === null) return emptyFieldCurvatureFieldResult(meta);

  const diagnostic = computeDiagnosticFieldFocus(request, geometry, sampling.fieldCurvatureDiagnosticSampleCount);
  const diagnosticFieldFocus = typeof diagnostic === "string" ? null : diagnostic;
  const chiefImageHeight = standardizedFieldFocus.chiefImageHeight;
  /* The Petzval sphere and the image surface are compared at the same point, where the chief lands on the surface. */
  const petzvalSagMm =
    petzvalShiftAtImageHeight(standardizedFieldFocus.chiefLateralHeightMm ?? chiefImageHeight, L.petzvalSum) ?? 0;
  const imageSurfaceSagMm = standardizedFieldFocus.imageSurfaceSagMm;
  const petzvalShiftMm = imageSurfaceSagMm === undefined ? petzvalSagMm : petzvalSagMm - imageSurfaceSagMm;
  const petzvalBestFocusZ = geometry.imagePlaneZ + petzvalSagMm;

  return {
    fieldFraction: meta.fieldFraction,
    label: meta.label,
    fieldAngleDeg: geometry.fieldAngleDeg,
    sampleCount: standardizedFieldFocus.sampleCount,
    validSampleCount: standardizedFieldFocus.validSampleCount,
    clippedSampleCount: standardizedFieldFocus.clippedSampleCount,
    chiefImageHeight,
    tangentialBestFocusZ: standardizedFieldFocus.tangentialBestFocusZ,
    sagittalBestFocusZ: standardizedFieldFocus.sagittalBestFocusZ,
    petzvalBestFocusZ,
    tangentialShiftMm: standardizedFieldFocus.tangentialShiftMm,
    sagittalShiftMm: standardizedFieldFocus.sagittalShiftMm,
    petzvalShiftMm,
    astigmaticDifferenceMm: standardizedFieldFocus.astigmaticDifferenceMm,
    astigmaticDifferenceUm: standardizedFieldFocus.astigmaticDifferenceUm,
    ...(imageSurfaceSagMm === undefined ? {} : { imageSurfaceSagMm }),
    diagnosticTangentialBestFocusZ: diagnosticFieldFocus?.tangentialBestFocusZ,
    diagnosticSagittalBestFocusZ: diagnosticFieldFocus?.sagittalBestFocusZ,
    diagnosticTangentialShiftMm: diagnosticFieldFocus?.tangentialShiftMm,
    diagnosticSagittalShiftMm: diagnosticFieldFocus?.sagittalShiftMm,
    diagnosticAstigmaticDifferenceMm: diagnosticFieldFocus?.astigmaticDifferenceMm,
    diagnosticAstigmaticDifferenceUm: diagnosticFieldFocus?.astigmaticDifferenceUm,
    ...(typeof diagnostic === "string" ? { diagnosticUnavailableReason: diagnostic } : {}),
    chromaticFieldShifts: chromatic ? computeChromaticFieldShifts(request, geometry) : null,
    usable: true,
  };
}

function buildFieldCurvatureResult(
  fields: FieldCurvatureFieldResult[],
  curveFields: FieldCurvatureFieldResult[],
  imagePlaneZ: number,
  chromatic: boolean,
): FieldCurvatureResult | null {
  const usableFields = fields.filter((field) => field.usable);
  const usableCurveFields = curveFields.filter((field) => field.usable);
  if (usableFields.length < 2) return null;

  const maxAstigmaticDifferenceMm = Math.max(
    ...(usableCurveFields.length > 0 ? usableCurveFields : usableFields).map((field) =>
      Math.abs(field.astigmaticDifferenceMm),
    ),
  );
  const sharedFocusShiftHalfRangeMm = Math.max(
    FIELD_CURVATURE_MIN_SHARED_HALF_RANGE_MM,
    ...(usableCurveFields.length > 0 ? usableCurveFields : usableFields).map((field) =>
      Math.max(
        Math.abs(field.tangentialShiftMm),
        Math.abs(field.sagittalShiftMm),
        Math.abs(field.petzvalShiftMm),
        Math.abs(field.diagnosticTangentialShiftMm ?? 0),
        Math.abs(field.diagnosticSagittalShiftMm ?? 0),
        Math.abs(field.imageSurfaceSagMm ?? 0),
      ),
    ),
  );

  const edgeField = [...usableFields].reverse()[0];

  // Compute max chromatic focus spread across all usable fields
  let chromaticFocusSpreadMm: number | null = null;
  if (chromatic) {
    const spreads = (usableCurveFields.length > 0 ? usableCurveFields : usableFields)
      .map((field) => {
        if (!field.chromaticFieldShifts) return null;
        const tShifts = field.chromaticFieldShifts.map((s) => s.tangentialShiftMm);
        const sShifts = field.chromaticFieldShifts.map((s) => s.sagittalShiftMm);
        const tSpread = Math.max(...tShifts) - Math.min(...tShifts);
        const sSpread = Math.max(...sShifts) - Math.min(...sShifts);
        return Math.max(tSpread, sSpread);
      })
      .filter((s): s is number => s !== null);
    if (spreads.length > 0) chromaticFocusSpreadMm = Math.max(...spreads);
  }

  return {
    fieldFractions: fields.map((field) => field.fieldFraction),
    curveFieldFractions: curveFields.map((field) => field.fieldFraction),
    fields,
    curveFields,
    usableFieldCount: usableFields.length,
    imagePlaneZ,
    sharedFocusShiftHalfRangeMm,
    maxAstigmaticDifferenceMm,
    maxAstigmaticDifferenceUm: maxAstigmaticDifferenceMm * 1000,
    edgeTangentialShiftMm: edgeField?.tangentialShiftMm ?? 0,
    edgeSagittalShiftMm: edgeField?.sagittalShiftMm ?? 0,
    chromaticFocusSpreadMm,
  };
}

interface FoldedFocusDatum {
  z: number;
  sign: number;
  petzvalSum: number;
  pupilFraction: number;
  annular: boolean;
}

function computeFoldedFieldCurvature(
  request: AnalysisRequest,
  stateGeometry: FieldGeometryState,
  imagePlaneZ: number,
): { result: CurrentFieldCurvatureResult | null; datum?: FoldedFocusDatum } {
  const state = request.preparedGeometry;
  if (!analysisSectionAvailability("field-curvature", null, state.lens).available) return { result: null };
  const petzvalSum = foldedPetzvalSumForState(state);
  if (petzvalSum === null) return { result: null };
  const stopRadius = request.aperture.stopSemiDiameterMm;
  const annular = annularStopZoneForState(state) !== null;
  const zone = annular ? annularStopZoneForState(state, stopRadius) : null;
  if (annular && !zone) return { result: null };
  const pupilFraction = zone
    ? zone.referenceHeightMm / stopRadius
    : parabasalPupilFraction(request.aperture.entrancePupilSemiDiameterMm);
  const sampledFields =
    request.sampling.fieldCurvatureFieldFractions ??
    (annular ? ANNULUS_ZONE_FIELD_FRACTIONS : FIELD_CURVATURE_FIELD_FRACTIONS);
  const curveFractions = request.sampling.fieldCurvatureCurveFieldFractions ?? FIELD_CURVATURE_CURVE_FIELD_FRACTIONS;
  const diagnosticSampleCount = annular
    ? undefined
    : (request.sampling.fieldCurvatureDiagnosticSampleCount ?? MERIDIONAL_COMA_SAMPLE_COUNT);
  const solve = (fieldFraction: number, diagnosticSampleCount?: number) => {
    const geometry = computeOffAxisFieldGeometryScalar(state, fieldFraction, stateGeometry);
    return geometry && solveFoldedFieldFocus(request, geometry, pupilFraction, annular, diagnosticSampleCount);
  };
  const axial = solve(0, sampledFields.includes(0) || curveFractions.includes(0) ? diagnosticSampleCount : undefined);
  if (!axial || axial === "incomplete-reference-pair") return { result: null };
  const datum = {
    z: annular ? axial.tangentialBestFocusZ : imagePlaneZ,
    sign: axial.travelSign,
    petzvalSum,
    pupilFraction,
    annular,
  };
  let annularLimit = Infinity;
  let annulusZoneEndReason: CurrentFieldCurvatureResult["annulusZoneEndReason"];
  const computeField = (meta: FieldCurvatureFieldMeta): FieldCurvatureFieldResult => {
    const fieldAngleDeg = stateGeometry.halfFieldDeg * meta.fieldFraction;
    const empty = { ...emptyFieldCurvatureFieldResult(meta), fieldAngleDeg };
    if (meta.fieldFraction >= annularLimit) return empty;
    const focus = meta.fieldFraction === 0 ? axial : solve(meta.fieldFraction, diagnosticSampleCount);
    if (!focus || focus === "incomplete-reference-pair" || focus.travelSign !== datum.sign) {
      if (annular) {
        annularLimit = meta.fieldFraction;
        annulusZoneEndReason = focus === "incomplete-reference-pair" ? focus : "focus-unavailable";
      }
      return empty;
    }
    return foldedFieldResult(meta, fieldAngleDeg, focus, datum, state.lens.imageSurface !== null);
  };
  const byFraction = new Map(
    fieldCurvatureFieldMeta([...new Set([...sampledFields, ...curveFractions])].sort((a, b) => a - b)).map((meta) => [
      meta.fieldFraction,
      computeField(meta),
    ]),
  );
  const fields = sampledFields.map((fraction) => byFraction.get(fraction)!);
  const curveFields = curveFractions.map((fraction) => byFraction.get(fraction)!);
  const result = buildFieldCurvatureResult(fields, curveFields, imagePlaneZ, false);
  const edge = byFraction.get(1);
  return {
    result: result && {
      ...result,
      edgeTangentialShiftMm: edge?.usable ? edge.tangentialShiftMm : null,
      edgeSagittalShiftMm: edge?.usable ? edge.sagittalShiftMm : null,
      reference: annular ? "annulus-zone" : "folded-parabasal",
      ...(annulusZoneEndReason && { annulusZoneEndReason }),
    },
    datum,
  };
}

function foldedFieldResult(
  meta: FieldCurvatureFieldMeta,
  fieldAngleDeg: number,
  focus: FoldedFieldFocus,
  datum: FoldedFocusDatum,
  curvedImage: boolean,
): FieldCurvatureFieldResult {
  const { tangentialBestFocusZ, sagittalBestFocusZ, validSampleCount, sampleCount, diagnostic } = focus;
  const shift = (z: number) => datum.sign * (z - datum.z - focus.imageSagZ);
  const split = (t: number, s: number) => datum.sign * (s - t);
  const astigmaticDifferenceMm = split(tangentialBestFocusZ, sagittalBestFocusZ);
  // With signed indices, the Petzval formula yields a sag along the final leg.
  const petzvalSag = petzvalShiftAtImageHeight(focus.lateralHeight, datum.petzvalSum) ?? 0;
  const petzvalBestFocusZ = datum.z + datum.sign * petzvalSag;
  return {
    ...meta,
    fieldAngleDeg,
    sampleCount,
    validSampleCount,
    clippedSampleCount: sampleCount - validSampleCount,
    chiefImageHeight: focus.imageHeight,
    tangentialBestFocusZ,
    sagittalBestFocusZ,
    petzvalBestFocusZ,
    tangentialShiftMm: shift(tangentialBestFocusZ),
    sagittalShiftMm: shift(sagittalBestFocusZ),
    petzvalShiftMm: petzvalSag - datum.sign * focus.imageSagZ,
    astigmaticDifferenceMm,
    astigmaticDifferenceUm: astigmaticDifferenceMm * 1000,
    ...(curvedImage ? { imageSurfaceSagMm: datum.sign * focus.imageSagZ } : {}),
    ...(typeof diagnostic === "string"
      ? { diagnosticUnavailableReason: diagnostic }
      : diagnostic && {
          diagnosticTangentialBestFocusZ: diagnostic.tangentialBestFocusZ,
          diagnosticSagittalBestFocusZ: diagnostic.sagittalBestFocusZ,
          diagnosticTangentialShiftMm: shift(diagnostic.tangentialBestFocusZ),
          diagnosticSagittalShiftMm: shift(diagnostic.sagittalBestFocusZ),
          diagnosticAstigmaticDifferenceMm: split(diagnostic.tangentialBestFocusZ, diagnostic.sagittalBestFocusZ),
          diagnosticAstigmaticDifferenceUm:
            1000 * split(diagnostic.tangentialBestFocusZ, diagnostic.sagittalBestFocusZ),
        }),
    chromaticFieldShifts: null,
    usable: true,
  };
}

function computeFieldCurvatureBase(request: AnalysisRequest): {
  result: CurrentFieldCurvatureResult | null;
  stateGeometry: FieldGeometryState;
  imagePlaneZ: number;
  datum?: FoldedFocusDatum;
} {
  assertFiniteFocusAnalysisAvailable("field-curvature", request.preparedGeometry.lens);
  const fieldGeometry = request.fieldGeometry ?? undefined;
  const sampling = request.sampling;
  const L = runtimeView(request.preparedGeometry.lens);
  const zPos = request.preparedGeometry.z as number[];
  const focusT = request.preparedGeometry.focusT;
  const zoomT = request.preparedGeometry.zoomT;
  const currentEPSD = request.aperture.entrancePupilSemiDiameterMm;
  const aberrationT = request.preparedGeometry.aberrationT;

  if (currentEPSD <= 0 || L.N < 1) {
    return {
      result: null,
      stateGeometry: fieldGeometry ?? EMPTY_FIELD_GEOMETRY,
      imagePlaneZ: 0,
    };
  }

  if (request.preparedGeometry.traceGeometry.traversal.kind === "generalized") {
    const imagePlaneZ = request.preparedGeometry.imgZ;
    const stateGeometry = fieldGeometry ?? computeAnalysisFieldGeometryAtState(focusT, zoomT, L, aberrationT);
    return { ...computeFoldedFieldCurvature(request, stateGeometry, imagePlaneZ), stateGeometry, imagePlaneZ };
  }

  const lastSurfZ = zPos[L.N - 1];
  const imagePlaneZ = lastSurfZ + thick(L.N - 1, focusT, zoomT, L, aberrationT);
  const stateGeometry = fieldGeometry ?? computeAnalysisFieldGeometryAtState(focusT, zoomT, L, aberrationT);
  if (!isFinite(imagePlaneZ)) return { result: null, stateGeometry, imagePlaneZ };

  const fieldFractions = sampling.fieldCurvatureFieldFractions ?? FIELD_CURVATURE_FIELD_FRACTIONS;
  const curveFieldFractions = sampling.fieldCurvatureCurveFieldFractions ?? FIELD_CURVATURE_CURVE_FIELD_FRACTIONS;
  const fields = fieldCurvatureFieldMeta(fieldFractions).map((meta) =>
    computeFieldCurvatureField(request, meta, false, stateGeometry),
  );
  const curveFields = fieldCurvatureFieldMeta(curveFieldFractions).map((meta) =>
    computeFieldCurvatureField(request, meta, false, stateGeometry),
  );

  return {
    result: buildFieldCurvatureResult(fields, curveFields, imagePlaneZ, false),
    stateGeometry,
    imagePlaneZ,
  };
}

function addChromaticShiftsToField(
  request: AnalysisRequest,
  field: FieldCurvatureFieldResult,
  stateGeometry: FieldGeometryState,
): FieldCurvatureFieldResult {
  if (!field.usable) return { ...field, chromaticFieldShifts: null };
  const geometry = computeOffAxisFieldGeometryScalar(request.preparedGeometry, field.fieldFraction, stateGeometry);
  return {
    ...field,
    chromaticFieldShifts: geometry === null ? null : computeChromaticFieldShifts(request, geometry),
  };
}

function buildChromaticFieldCurvatureFromBase(
  request: AnalysisRequest,
  base: CurrentFieldCurvatureResult | null,
  stateGeometry: FieldGeometryState,
  datum?: FoldedFocusDatum,
): CurrentFieldCurvatureResult | null {
  if (base === null) return null;

  if (datum) {
    const channelsByField = new Map<number, ChromaticFieldShift[]>();
    const fields = [...new Set([...base.fields, ...base.curveFields])];
    if (datum.annular) fields.sort((a, b) => a.fieldFraction - b.fieldFraction);
    for (const { fieldFraction, usable } of fields) {
      if (!usable) {
        if (datum.annular) break;
        continue;
      }
      const geometry = computeOffAxisFieldGeometryScalar(request.preparedGeometry, fieldFraction, stateGeometry);
      const shifts =
        geometry &&
        CHROMATIC_FIELD_CHANNELS.flatMap((channel) => {
          const focus = solveFoldedFieldFocus(
            request,
            geometry,
            datum.pupilFraction,
            datum.annular,
            undefined,
            channel,
          );
          if (!focus || focus === "incomplete-reference-pair" || focus.travelSign !== datum.sign) return [];
          const shift = (z: number) => datum.sign * (z - datum.z - focus.imageSagZ);
          return [
            {
              channel,
              tangentialShiftMm: shift(focus.tangentialBestFocusZ),
              sagittalShiftMm: shift(focus.sagittalBestFocusZ),
            },
          ];
        });
      if (shifts?.length === CHROMATIC_FIELD_CHANNELS.length) channelsByField.set(fieldFraction, shifts);
      else if (datum.annular) break;
    }
    const addShifts = (field: FieldCurvatureFieldResult): FieldCurvatureFieldResult =>
      field.usable ? { ...field, chromaticFieldShifts: channelsByField.get(field.fieldFraction) ?? null } : field;
    const result = buildFieldCurvatureResult(
      base.fields.map(addShifts),
      base.curveFields.map(addShifts),
      base.imagePlaneZ,
      true,
    );
    return (
      result && {
        ...result,
        edgeTangentialShiftMm: base.edgeTangentialShiftMm,
        edgeSagittalShiftMm: base.edgeSagittalShiftMm,
        reference: base.reference,
        ...(base.annulusZoneEndReason && { annulusZoneEndReason: base.annulusZoneEndReason }),
      }
    );
  }

  const fields = base.fields.map((field) => addChromaticShiftsToField(request, field, stateGeometry));
  const curveFields = base.curveFields.map((field) => addChromaticShiftsToField(request, field, stateGeometry));

  return buildFieldCurvatureResult(fields, curveFields, base.imagePlaneZ, true);
}

/**
 * Compute monochrome and chromatic field-curvature results together.
 *
 * The monochrome result uses d-line tracing. The chromatic result reuses the
 * same base fields and adds R/G/B/V tangential and sagittal focus shifts.
 *
 * @param request - prepared geometry, current apertures, optional field geometry and sampling
 * @returns paired field-curvature results, each nullable when tracing is unusable
 */
export function computeFieldCurvatureBundle(request: AnalysisRequest): FieldCurvatureBundleResult {
  const base = computeFieldCurvatureBase(request);
  return {
    fieldCurvature: base.result,
    chromaticFieldCurvature: buildChromaticFieldCurvatureFromBase(request, base.result, base.stateGeometry, base.datum),
  };
}

/**
 * Compute tangential/sagittal field curvature and astigmatism across the field.
 *
 * Positive shift is aft/toward the sensor; negative shift is fore/toward the lens.
 * Petzval shift is signed to match the tangential/sagittal longitudinal convention.
 *
 * @param request - prepared geometry, current apertures, optional field geometry and sampling
 * @param chromatic - when true, return the chromatic R/G/B/V variant
 * @returns field-curvature result, or null when off-axis tracing is unusable
 */
export function computeFieldCurvature(request: AnalysisRequest, chromatic = false): CurrentFieldCurvatureResult | null {
  const base = computeFieldCurvatureBase(request);
  if (!chromatic) return base.result;
  return buildChromaticFieldCurvatureFromBase(request, base.result, base.stateGeometry, base.datum);
}

export interface ChromaticChannelSpan {
  minChannel: ChromaticChannel;
  maxChannel: ChromaticChannel;
  minShiftMm: number;
  maxShiftMm: number;
  spreadMm: number;
  spreadUm: number;
}

export interface ChromaticFieldFocusFieldSummary {
  fieldFraction: number;
  label: string;
  fieldAngleDeg: number;
  tangential: ChromaticChannelSpan;
  sagittal: ChromaticChannelSpan;
  maxFocusSpreadMm: number;
  maxFocusSpreadUm: number;
}

export interface ChromaticFieldFocusSummary {
  source: "curve" | "fields";
  fields: ChromaticFieldFocusFieldSummary[];
  usableFieldCount: number;
  maxTangentialSpreadMm: number;
  maxSagittalSpreadMm: number;
  maxFocusSpreadMm: number;
  maxFocusFieldFraction: number;
  edgeFocusSpreadMm: number | null;
}

function channelSpan(
  shifts: NonNullable<FieldCurvatureFieldResult["chromaticFieldShifts"]>,
  direction: "tangentialShiftMm" | "sagittalShiftMm",
): ChromaticChannelSpan {
  const sorted = [...shifts].sort((a, b) => a[direction] - b[direction]);
  const min = sorted[0];
  const max = sorted[sorted.length - 1];
  const spreadMm = max[direction] - min[direction];
  return {
    minChannel: min.channel,
    maxChannel: max.channel,
    minShiftMm: min[direction],
    maxShiftMm: max[direction],
    spreadMm,
    spreadUm: spreadMm * 1000,
  };
}

function chromaticFieldSummary(field: FieldCurvatureFieldResult): ChromaticFieldFocusFieldSummary | null {
  const shifts = field.chromaticFieldShifts;
  // Every channel or none, as computeChromaticFieldShifts solves them: a field never compares fewer channels unsaid.
  const complete = shifts?.every((shift) => isFinite(shift.tangentialShiftMm) && isFinite(shift.sagittalShiftMm));
  if (!field.usable || !shifts || !complete || shifts.length < 2) return null;
  const tangential = channelSpan(shifts, "tangentialShiftMm");
  const sagittal = channelSpan(shifts, "sagittalShiftMm");
  const maxFocusSpreadMm = Math.max(tangential.spreadMm, sagittal.spreadMm);
  return {
    fieldFraction: field.fieldFraction,
    label: field.label,
    fieldAngleDeg: field.fieldAngleDeg,
    tangential,
    sagittal,
    maxFocusSpreadMm,
    maxFocusSpreadUm: maxFocusSpreadMm * 1000,
  };
}

/**
 * Summarize chromatic focus spreads, preferring usable curve samples over named fields.
 *
 * @param result - chromatic field-curvature result in mm, or an unavailable result
 * @returns ordered field spreads and their maximum, or null without usable channels
 */
export function summarizeChromaticFieldFocus(
  result: CurrentFieldCurvatureResult | null,
): ChromaticFieldFocusSummary | null {
  if (result === null) return null;

  const curveSummaries = result.curveFields
    .map(chromaticFieldSummary)
    .filter((field): field is ChromaticFieldFocusFieldSummary => field !== null);
  const fieldSummaries = result.fields
    .map(chromaticFieldSummary)
    .filter((field): field is ChromaticFieldFocusFieldSummary => field !== null);
  const source: ChromaticFieldFocusSummary["source"] = curveSummaries.length > 0 ? "curve" : "fields";
  const fields = source === "curve" ? curveSummaries : fieldSummaries;
  if (fields.length === 0) return null;

  const maxFocusField = fields.reduce((best, field) => (field.maxFocusSpreadMm > best.maxFocusSpreadMm ? field : best));
  const edgeFocusSpreadMm = result.reference
    ? (fields.find((field) => field.fieldFraction === 1)?.maxFocusSpreadMm ??
      fieldSummaries.find((field) => field.fieldFraction === 1)?.maxFocusSpreadMm ??
      null)
    : (fieldSummaries.at(-1)?.maxFocusSpreadMm ?? null);

  return {
    source,
    fields,
    usableFieldCount: fields.length,
    maxTangentialSpreadMm: Math.max(...fields.map((field) => field.tangential.spreadMm)),
    maxSagittalSpreadMm: Math.max(...fields.map((field) => field.sagittal.spreadMm)),
    maxFocusSpreadMm: maxFocusField.maxFocusSpreadMm,
    maxFocusFieldFraction: maxFocusField.fieldFraction,
    edgeFocusSpreadMm,
  };
}
