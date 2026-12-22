/**
 * Comparison scorecard rows — the Summary tab's metrics for two lenses at the shared slider state.
 *
 * Every delta is lens B minus lens A, in the metric's own unit. A side that has no value (not defined for the
 * lens, guarded, or not computed yet) is null, and so is its row's delta. All optics come from the analysis
 * results passed in; nothing is computed here.
 */
import { vignettingEdgeReason } from "../../components/display/analysis/vignettingCoverage.js";
import type { AnalysisResult } from "../../components/hooks/analysisWorkerClient.js";
import { FINITE_LAUNCH_UNAVAILABLE, type OpticalSummaryMetrics } from "../../optics/analysis.js";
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

/** One lens's side of a row: a value, a reason it has none, or undefined while it is being computed. */
export type ScorecardMetric = { value: number | null; reason?: string; annularRange?: string } | undefined;

/** The analyses behind the heavier rows, read only once those rows are shown. */
export interface ScorecardHeavyInputs {
  isFoldedOptics?: boolean;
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
                workingFNumber.status === "unavailable" && workingFNumber.reason === FINITE_LAUNCH_UNAVAILABLE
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
  return result?.reference === "annulus-zone"
    ? { ...metric, annularRange: `${result.innerStopHeightMm.toFixed(2)}–${result.outerStopHeightMm.toFixed(2)} mm` }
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
    pair("sphericalAberration", ({ sphericalAberration, isFoldedOptics }) =>
      sphericalAberration === undefined
        ? undefined
        : sphericalAberrationMetric(
            sphericalAberration,
            isFoldedOptics ? "No result for this optical path yet." : "No marginal ray reaches the image.",
          ),
    ),
    "um",
  );
  return [
    buildScorecardRow(
      "edgeDistortion",
      [a, b].some((input) => input.distortion?.fieldReference?.kind === "annulus-pair")
        ? "Edge distortion (zone mean for obstructed stops)"
        : "Edge distortion",
      pair("edgeDistortion", ({ distortion }) => {
        if (!distortion) return undefined;
        const reached = distortionCornerAvailable(distortion);
        const edge = distortion.samples.at(-1);
        return reached && edge && distortion.samples.length > 1
          ? { value: edge.distortionPercent }
          : { value: null, reason: distortionCornerUnavailableReason(distortion) };
      }),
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
          : { value: value * 100 };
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
          : { value: coma.meridionalComa?.spanUm ?? null, reason: "No coma fan for this lens state." },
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
  return {
    id,
    label,
    a: valueA,
    b: valueB,
    delta,
    format,
    ...(digits === undefined ? {} : { digits }),
    ...(reasons.a || reasons.b ? { reasons } : {}),
    ...(a === undefined || b === undefined ? { pending: true } : {}),
  };
}
