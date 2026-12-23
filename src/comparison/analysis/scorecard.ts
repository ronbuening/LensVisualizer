/**
 * Comparison scorecard rows — the Summary tab's metrics for two lenses at the shared slider state.
 *
 * Every delta is lens B minus lens A, in the metric's own unit. A side that has no value (not defined for the
 * lens, guarded, or not computed yet) is null, and so is its row's delta. Two values that cover different shares
 * of their lenses' fields, or are measured from different references, are compared over the range both cover or
 * not at all. All optics come from the analysis results passed in; nothing is computed here.
 */
import { vignettingEdgeReason } from "../../components/display/analysis/vignettingCoverage.js";
import type { AnalysisResult } from "../../components/hooks/analysisWorkerClient.js";
import type { ProjectionReferenceKind } from "../../optics/projection.js";
import {
  FINITE_LAUNCH_UNAVAILABLE,
  WORKING_F_NUMBER_AXIAL_PLANE_REASON,
  type OpticalSummaryMetrics,
} from "../../optics/analysis.js";
import {
  distortionCornerAvailable,
  distortionCornerUnavailableReason,
} from "../../components/display/analysis/distortionCorner.js";

/** `percent` is a signed change; `share` is a part of a whole. */
export type ScorecardFormat = "mm" | "fNumber" | "deg" | "percent" | "share" | "ratio" | "um";

export interface ScorecardRow {
  id: string;
  label: string;
  a: number | null;
  b: number | null;
  /** Lens B minus lens A; null unless both sides have a value. */
  delta: number | null;
  format: ScorecardFormat;
  /** Decimal places shown; the format's own when omitted. */
  digits?: number;
  digitsBySide?: { a?: number; b?: number };
  /** Why a side has no value, when there is a reason to give. */
  reasons?: { a?: string; b?: string };
  /** True while a side's value is still being computed. */
  pending?: boolean;
}

/**
 * How much of a lens's own half-field (or stop radius, or edge image height) a value describes. Two lenses whose
 * values cover different shares are not compared directly.
 */
export interface ScorecardFieldCoverage {
  /** Share of the lens's own extent, 0–1: the last sample a range value covers, or the one a value is read at. */
  fraction: number;
  /** What the share is of; the lens's half-field when omitted. */
  extent?: "stop radius" | "edge image height";
  /** True when the value is read at that one field rather than over the fields up to it. */
  single?: true;
  /** True when the row presents the value as the edge's: a shared reading short of the edge is named in the label. */
  edge?: true;
  /** The per-field magnitudes a maximum is taken over, so the maximum can be read again over a shorter range. */
  maxima?: ReadonlyArray<{ fraction: number; value: number }>;
}

/** One lens's side of a row: a value, a reason it has none, or undefined while it is being computed. */
export type ScorecardMetric =
  | {
      value: number | null;
      reason?: string;
      annularRange?: string;
      /** The field the value covers; rows whose sides differ here show no difference unless a common range exists. */
      coverage?: ScorecardFieldCoverage;
      /**
       * What the value is measured from, such as "zone mean", or several such parts; rows whose sides differ in any
       * part show no difference and name the parts that differ.
       */
      basis?: string | readonly string[];
    }
  | undefined;

/** The analyses behind the heavier rows, read only once those rows are shown. */
export interface ScorecardHeavyInputs {
  /** True for a centrally obstructed stop, whose spherical aberration is read across the open annulus. */
  annularStop?: boolean;
  /** Why a folded path has no spherical-aberration figure, when its own analysis gives a reason. */
  sphericalAberrationReason?: string;
  distortion?: AnalysisResult<"computeDistortionCurve">;
  vignetting?: AnalysisResult<"computeVignettingCurve">;
  sphericalAberration?: AnalysisResult<"computeSphericalAberration">;
  coma?: AnalysisResult<"computeComaAnalysis">;
  pupils?: AnalysisResult<"computeBothPupilAberrationProfiles">;
  /** Why a lens has none of these rows (folded path, finite-only focus, shift or tilt applied). */
  unavailable?: Partial<Record<ScorecardHeavyId, string>>;
}

export type ScorecardHeavyId =
  | "edgeDistortion"
  | "edgeIllumination"
  | "sphericalAberration"
  | "comaSpan"
  | "pupilShift";

/** Differences smaller than these are drawn muted: they are below what the row's own rounding can show reliably. */
export const SCORECARD_THRESHOLDS: Record<ScorecardFormat, number> = {
  mm: 0.1,
  fNumber: 0.01,
  deg: 0.1,
  percent: 0.1,
  share: 0.1,
  ratio: 0.01,
  um: 1,
};

const DIGITS: Record<ScorecardFormat, number> = { mm: 1, fNumber: 2, deg: 1, percent: 1, share: 1, ratio: 2, um: 1 };

/**
 * @param a - lens A's summary, or null while it is unavailable
 * @param b - lens B's summary
 * @returns the rows that cost nothing beyond the summary each lens already computes
 */
export function buildScorecardRows(a: OpticalSummaryMetrics | null, b: OpticalSummaryMetrics | null): ScorecardRow[] {
  const pair = (read: (summary: OpticalSummaryMetrics) => ScorecardMetric) =>
    [a, b].map((summary) => (summary ? read(summary) : undefined)) as [ScorecardMetric, ScorecardMetric];
  const plain = (key: NumericSummaryKey) => pair((summary) => ({ value: summary[key] ?? null }));
  const focal = buildScorecardRow("currentEfl", "Focal length", plain("currentEFLMm"), "mm");
  const foldedA = a?.opticalPath === "folded";
  const foldedB = b?.opticalPath === "folded";
  if (foldedA || foldedB) {
    focal.digitsBySide = { a: foldedA ? 2 : undefined, b: foldedB ? 2 : undefined };
  }
  return [
    focal,
    buildScorecardRow("imageSpaceFNumber", "Image-space f/#", plain("imageSpaceFNumber"), "fNumber"),
    buildScorecardRow(
      "workingFNumber",
      "Working f/#",
      pair(({ workingFNumber }) =>
        workingFNumber.status === "traced"
          ? { value: workingFNumber.value }
          : {
              value: null,
              reason:
                workingFNumber.status === "unavailable" &&
                (workingFNumber.reason === FINITE_LAUNCH_UNAVAILABLE ||
                  workingFNumber.reason === WORKING_F_NUMBER_AXIAL_PLANE_REASON)
                  ? workingFNumber.reason
                  : WORKING_F_NUMBER_REASONS[workingFNumber.status],
            },
      ),
      "fNumber",
    ),
    buildScorecardRow("entrancePupil", "Entrance pupil", plain("entrancePupilDiameterMm"), "mm"),
    buildScorecardRow("halfField", "Half field", plain("halfFieldDeg"), "deg"),
    buildScorecardRow(
      "breathing",
      "Focus breathing",
      pair((summary) => ({ value: summary.breathingPercent, reason: summary.breathingUnavailableReason })),
      "percent",
    ),
    buildScorecardRow("totalTrack", "Total track", plain("totalTrackMm"), "mm"),
    buildScorecardRow("backFocus", "Back focal distance", plain("bfdMm"), "mm"),
    buildScorecardRow(
      "telephotoRatio",
      "Telephoto ratio",
      pair((summary) => ({
        value: summary.telephotoRatio,
        reason: summary.opticalPath === "folded" ? "Not defined on a folded path." : undefined,
      })),
      "ratio",
    ),
  ];
}

/**
 * Keep the Summary and Aberrations tables on the same longitudinal definition.
 *
 * @param result - axial diagnostic for one lens
 * @param reason - fallback for a missing measurement
 * @returns the signed figure in µm and, for zonal SA, the transmitted radii
 */
export function sphericalAberrationMetric(
  result: AnalysisResult<"computeSphericalAberration">,
  reason: string,
): ScorecardMetric {
  const metric = { value: result?.longitudinalSaUm ?? null, reason: result?.unavailableReason ?? reason };
  if (result?.reference === "annulus-zone") {
    return {
      ...metric,
      annularRange: `${result.innerStopHeightMm.toFixed(2)}–${result.outerStopHeightMm.toFixed(2)} mm`,
    };
  }
  // A classical figure is read at one marginal zone of the stop.
  return metric.value !== null && typeof result?.marginalFraction === "number"
    ? { ...metric, coverage: { fraction: result.marginalFraction, single: true, extent: "stop radius" } }
    : metric;
}

/**
 * @param a - lens A's heavier analyses, with any the lens cannot have
 * @param b - lens B's
 * @returns the rows read from each tab's own analysis: edge distortion, edge illumination, spherical aberration,
 *   coma span and entrance-pupil shift
 */
export function buildHeavyScorecardRows(a: ScorecardHeavyInputs, b: ScorecardHeavyInputs): ScorecardRow[] {
  const pair = (id: ScorecardHeavyId, read: (inputs: ScorecardHeavyInputs) => ScorecardMetric) =>
    [a, b].map((inputs) => {
      const reason = inputs.unavailable?.[id];
      return reason ? { value: null, reason } : read(inputs);
    }) as [ScorecardMetric, ScorecardMetric];
  const saRow = buildScorecardRow(
    "sphericalAberration",
    "Longitudinal spherical aberration",
    pair("sphericalAberration", ({ sphericalAberration, annularStop, sphericalAberrationReason }) =>
      sphericalAberration === undefined
        ? undefined
        : sphericalAberrationMetric(
            sphericalAberration,
            sphericalAberrationReason ??
              (annularStop
                ? "No marginal candidate transmits through the open annulus."
                : "No marginal ray reaches the image."),
          ),
    ),
    "um",
  );
  const edgeDistortion = pair("edgeDistortion", ({ distortion }) => {
    if (!distortion) return undefined;
    const reached = distortionCornerAvailable(distortion);
    const edge = distortion.samples.at(-1);
    return reached && edge && distortion.samples.length > 1
      ? {
          value: edge.distortionPercent,
          basis: distortionBasis(distortion),
          coverage: distortionEdgeCoverage(distortion),
        }
      : { value: null, reason: distortionCornerUnavailableReason(distortion) };
  });
  return [
    buildScorecardRow(
      "edgeDistortion",
      edgeDistortionLabel(
        [a, b].some((input) => input.distortion?.fieldReference?.kind === "annulus-pair"),
        edgeDistortion,
      ),
      edgeDistortion,
      "percent",
      2,
    ),
    buildScorecardRow(
      "edgeIllumination",
      "Edge relative illumination",
      pair("edgeIllumination", ({ vignetting }) => {
        if (!vignetting) return undefined;
        const value = vignetting.available ? (vignetting.samples.at(-1)?.relativeIllumination ?? null) : null;
        return value === null
          ? {
              value: null,
              reason:
                (vignetting.shareRelativeToAxis ? vignettingEdgeReason(vignetting) : undefined) ??
                "Relative illumination is not available for this lens state.",
            }
          : { value: value * 100, basis: vignettingBasis(vignetting) };
      }),
      "share",
    ),
    saRow,
    buildScorecardRow(
      "comaSpan",
      "Meridional coma span",
      pair("comaSpan", ({ coma }) =>
        coma === undefined
          ? undefined
          : {
              value: coma.meridionalComa?.spanUm ?? null,
              reason: "No coma fan for this lens state.",
              ...(coma.meridionalComa && { coverage: { fraction: coma.meridionalComa.fieldFraction, single: true } }),
            },
      ),
      "um",
    ),
    buildScorecardRow(
      "pupilShift",
      "Max entrance-pupil shift",
      pair("pupilShift", ({ pupils }) =>
        pupils === undefined
          ? undefined
          : pupils.ep.samples.length > 1
            ? { value: pupils.maxAbsEpShiftMm }
            : { value: null, reason: "Pupil shift needs a collimated object beam." },
      ),
      "mm",
      3,
    ),
  ];
}

/**
 * @param value - a row's value, or null
 * @param format - the row's unit
 * @param digits - decimal places
 * @returns the value with its unit, or a dash
 */
export function formatScorecardValue(value: number | null, format: ScorecardFormat, digits = DIGITS[format]): string {
  if (value === null || !Number.isFinite(value)) return "—";
  const number = value.toFixed(digits);
  switch (format) {
    case "mm":
      return `${number} mm`;
    case "um":
      return `${number} µm`;
    case "fNumber":
      return `f/${number}`;
    case "deg":
      return `${number}°`;
    case "percent":
      return `${value > 0 ? "+" : value < 0 ? "−" : ""}${Math.abs(value).toFixed(digits)}%`;
    case "share":
      return `${number}%`;
    case "ratio":
      return number;
  }
}

/**
 * @param row - a scorecard row
 * @returns lens B minus lens A with its sign and unit, or a dash
 */
export function formatScorecardDelta({ delta, format, digits = DIGITS[format] }: ScorecardRow): string {
  if (delta === null || !Number.isFinite(delta)) return "—";
  const magnitude = Math.abs(delta).toFixed(digits);
  const unit = { mm: " mm", um: " µm", fNumber: "", deg: "°", percent: " pt", share: " pt", ratio: "" }[format];
  return `${delta >= 0 ? "+" : "−"}${magnitude}${unit}`;
}

/**
 * @param row - a scorecard row
 * @returns true when the two lenses differ by at least the row's threshold
 */
export function scorecardDeltaSignificant({ delta, format }: ScorecardRow): boolean {
  return delta !== null && Math.abs(delta) >= SCORECARD_THRESHOLDS[format];
}

type NumericSummaryKey = {
  [K in keyof OpticalSummaryMetrics]-?: OpticalSummaryMetrics[K] extends number | null | undefined ? K : never;
}[keyof OpticalSummaryMetrics];

const WORKING_F_NUMBER_REASONS = {
  vignetted: "The axial marginal ray is vignetted.",
  unaimed: "No marginal ray could be aimed at the stop rim.",
  unavailable: "Not available for this lens state.",
} as const;

/**
 * @param id - stable row id
 * @param label - the metric's name
 * @param sides - lens A's and lens B's value, reason or pending state
 * @param format - the metric's unit
 * @param digits - decimal places, when not the format's own
 * @returns one row with lens B minus lens A
 */
export function buildScorecardRow(
  id: string,
  label: string,
  [a, b]: [ScorecardMetric, ScorecardMetric],
  format: ScorecardFormat,
  digits?: number,
): ScorecardRow {
  const value = (metric: ScorecardMetric) =>
    metric && typeof metric.value === "number" && Number.isFinite(metric.value) ? metric.value : null;
  const [valueA, valueB] = [value(a), value(b)];
  const reason = (metric: ScorecardMetric, missing: boolean) => (missing ? metric?.reason : undefined);
  const reasons = { a: reason(a, valueA === null), b: reason(b, valueB === null) };
  let delta = valueA !== null && valueB !== null ? valueB - valueA : null;
  if (a?.annularRange || b?.annularRange) {
    const ranges = [a?.annularRange && `A ${a.annularRange}`, b?.annularRange && `B ${b.annularRange}`].filter(Boolean);
    const classical = !a?.annularRange && valueA !== null ? "A" : !b?.annularRange && valueB !== null ? "B" : null;
    label = `Zonal SA across the annulus (${ranges.join(", ")})` + (classical ? ` / ${label} (${classical})` : "");
    if (classical) delta = null;
  }
  let [shownA, shownB] = [valueA, valueB];
  if (a && b && valueA !== null && valueB !== null) {
    const [coverA, coverB] = [a.coverage, b.coverage];
    const [partsA, partsB] = [basisParts(a), basisParts(b)];
    const differing = [...Array(Math.max(partsA.length, partsB.length)).keys()].filter((i) => partsA[i] !== partsB[i]);
    const basisDiffers = differing.length > 0;
    // Two maxima that cover only the axis say nothing about the field.
    const axisOnly =
      !!coverA &&
      !!coverB &&
      !coverA.single &&
      !coverB.single &&
      Math.max(coverA.fraction, coverB.fraction) <= SAMPLE_TOLERANCE;
    const coverageDiffers =
      !!coverA && !!coverB && (axisOnly || Math.abs(coverA.fraction - coverB.fraction) > COVERAGE_TOLERANCE);
    const common = coverA && coverB && coverageDiffers && !basisDiffers ? commonRangeMaxima(coverA, coverB) : null;
    const extent = coverA?.extent ?? coverB?.extent ?? "half-field";
    if (common) {
      [shownA, shownB] = common.values;
      delta = shownB - shownA;
      label = `${label} through ${sharePercent(common.fraction)} of each lens's ${extent}`;
    } else if (basisDiffers || coverageDiffers) {
      const side = (metric: NonNullable<ScorecardMetric>) =>
        [
          ...differing.map((i) => basisParts(metric)[i]),
          coverageDiffers && metric.coverage
            ? `${metric.coverage.single ? "at" : "to"} ${sharePercent(metric.coverage.fraction)}`
            : undefined,
        ]
          .filter(Boolean)
          .join(" ");
      label = `${label} (A ${side(a)}, B ${side(b)}${coverageDiffers ? ` of its ${extent}` : ""})`;
      delta = null;
    } else if (coverA?.edge && coverB?.edge && coverA.fraction < 1 - COVERAGE_TOLERANCE) {
      label = `${label} at ${sharePercent(coverA.fraction)} of each lens's ${extent}`;
    }
  }
  return {
    id,
    label,
    a: shownA,
    b: shownB,
    delta,
    format,
    ...(digits === undefined ? {} : { digits }),
    ...(reasons.a || reasons.b ? { reasons } : {}),
    ...(a === undefined || b === undefined ? { pending: true } : {}),
  };
}

/** @returns a side's basis as its parts; none when it states no basis */
function basisParts(metric: ScorecardMetric): readonly string[] {
  const basis = metric?.basis;
  return basis === undefined ? [] : typeof basis === "string" ? [basis] : basis;
}

/** Coverages closer than this describe the same extent. */
const COVERAGE_TOLERANCE = 0.005;
/** Sample positions closer than this are the same sample. */
const SAMPLE_TOLERANCE = 1e-6;

/** @returns a share as a whole or one-decimal percentage, such as "62.5%" */
function sharePercent(fraction: number): string {
  return `${Number((fraction * 100).toFixed(1))}%`;
}

/**
 * @param zoneMean - whether either lens's curve is a zone mean
 * @param sides - both lenses' edge distortion
 * @returns the row's name; a row that names each lens's reference needs no qualifier
 */
export function edgeDistortionLabel(zoneMean: boolean, [a, b]: [ScorecardMetric, ScorecardMetric]): string {
  // A row that names a zone mean beside a chief ray needs no general qualifier.
  const named = typeof a?.value === "number" && typeof b?.value === "number" && basisParts(a)[0] !== basisParts(b)[0];
  return zoneMean && !named ? "Edge distortion (zone mean for obstructed stops)" : "Edge distortion";
}

const PROJECTION_REFERENCE: Record<ProjectionReferenceKind, string> = {
  rectilinear: "rectilinear reference",
  "fisheye-equidistant": "equidistant reference",
  "fisheye-equisolid": "equisolid-angle reference",
};

/** @returns the ray a distortion curve measures and the projection it is measured against */
export function distortionBasis(curve: AnalysisResult<"computeDistortionCurve">): readonly [string, string] {
  return [
    curve.fieldReference?.kind === "annulus-pair" ? "zone mean" : "chief ray",
    PROJECTION_REFERENCE[curve.samples.at(-1)?.referenceKind ?? "rectilinear"],
  ];
}

/** @returns where a vignetting curve's rays start; curves traced from different objects show no difference */
export function vignettingBasis(curve: AnalysisResult<"computeVignettingCurve">): string {
  return curve.infinityObjectReason ? "object at infinity" : "object in focus";
}

/** @returns the share of the edge image height the curve's last sample is read at */
export function distortionEdgeCoverage(curve: AnalysisResult<"computeDistortionCurve">): ScorecardFieldCoverage {
  return {
    fraction: curve.samples.at(-1)?.normalizedImageHeight ?? 0,
    single: true,
    edge: true,
    extent: "edge image height",
  };
}

/**
 * @param a - lens A's coverage
 * @param b - lens B's coverage
 * @returns both lenses' maxima through the largest field both sampled and both cover, or null when either is not a
 *   maximum or they share no sampled field beyond the axis
 */
function commonRangeMaxima(
  a: ScorecardFieldCoverage,
  b: ScorecardFieldCoverage,
): { fraction: number; values: [number, number] } | null {
  if (a.single || b.single || !a.maxima || !b.maxima) return null;
  const bound = Math.min(a.fraction, b.fraction) + SAMPLE_TOLERANCE;
  const sampledByB = (fraction: number) =>
    b.maxima!.some((field) => Math.abs(field.fraction - fraction) <= SAMPLE_TOLERANCE);
  const shared = a.maxima.filter((field) => field.fraction <= bound && sampledByB(field.fraction));
  const fraction = Math.max(0, ...shared.map((field) => field.fraction));
  if (fraction <= SAMPLE_TOLERANCE) return null;
  const through = (maxima: NonNullable<ScorecardFieldCoverage["maxima"]>) =>
    Math.max(...maxima.filter((field) => field.fraction <= fraction + SAMPLE_TOLERANCE).map((field) => field.value));
  return { fraction, values: [through(a.maxima), through(b.maxima)] };
}
