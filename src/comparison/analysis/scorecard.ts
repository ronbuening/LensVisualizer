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
import { type OpticalSummaryMetrics } from "../../optics/analysis.js";
import {
  distortionCornerAvailable,
  distortionCornerUnavailableReason,
} from "../../components/display/analysis/distortionCorner.js";
import { analysisReasonText } from "../../components/display/analysis/analysisReasonText.js";
import { displayList } from "../../i18n/lists.js";
import type { MessageKey } from "../../i18n/types.js";
import { msg } from "../../i18n/viewerMsg.js";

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

/** What a value is measured from: a reference ray, or the projection a distortion is measured against. */
export type ScorecardBasis =
  | "zone-mean"
  | "chief-ray"
  | "annulus-bisector"
  | "rectilinear"
  | "equidistant"
  | "equisolid"
  | "infinity-object"
  | "focused-object";

/** What a coverage is a share of, on the lens's own scale. */
export type ScorecardExtent = "half-field" | "stop-radius" | "edge-height";

/**
 * How much of a lens's own half-field (or stop radius, or edge image height) a value describes. Two lenses whose
 * values cover different shares are not compared directly.
 */
export interface ScorecardFieldCoverage {
  /** Share of the lens's own extent, 0–1: the last sample a range value covers, or the one a value is read at. */
  fraction: number;
  /** What the share is of; the lens's half-field when omitted. */
  extent?: ScorecardExtent;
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
       * What the value is measured from, in one part or several; rows whose sides differ in any part show no
       * difference and name the parts that differ.
       */
      basis?: ScorecardBasis | readonly ScorecardBasis[];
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
  const focal = buildScorecardRow("currentEfl", msg("compare.metric.focalLength"), plain("currentEFLMm"), "mm");
  const foldedA = a?.opticalPath === "folded";
  const foldedB = b?.opticalPath === "folded";
  if (foldedA || foldedB) {
    focal.digitsBySide = { a: foldedA ? 2 : undefined, b: foldedB ? 2 : undefined };
  }
  return [
    focal,
    buildScorecardRow("imageSpaceFNumber", msg("summary.aperture.imageSpace"), plain("imageSpaceFNumber"), "fNumber"),
    buildScorecardRow(
      "workingFNumber",
      msg("summary.aperture.working"),
      pair(({ workingFNumber }) =>
        workingFNumber.status === "traced"
          ? { value: workingFNumber.value }
          : {
              value: null,
              reason:
                workingFNumber.status === "unavailable" &&
                (workingFNumber.reason === "finite-launch-not-modelled" ||
                  workingFNumber.reason === "axial-plane-working-f-number")
                  ? analysisReasonText(workingFNumber.reason)
                  : WORKING_F_NUMBER_REASONS[workingFNumber.status],
            },
      ),
      "fNumber",
    ),
    buildScorecardRow("entrancePupil", msg("summary.aperture.entrancePupil"), plain("entrancePupilDiameterMm"), "mm"),
    buildScorecardRow("halfField", msg("summary.aperture.halfField"), plain("halfFieldDeg"), "deg"),
    buildScorecardRow(
      "breathing",
      msg("compare.metric.focusBreathing"),
      pair((summary) => ({
        value: summary.breathingPercent,
        reason: summary.breathingUnavailableReason && analysisReasonText(summary.breathingUnavailableReason),
      })),
      "percent",
    ),
    buildScorecardRow("totalTrack", msg("summary.geometry.totalTrack"), plain("totalTrackMm"), "mm"),
    buildScorecardRow("backFocus", msg("compare.metric.backFocus"), plain("bfdMm"), "mm"),
    buildScorecardRow(
      "telephotoRatio",
      msg("summary.geometry.telephotoRatio"),
      pair((summary) => ({
        value: summary.telephotoRatio,
        reason: summary.opticalPath === "folded" ? msg("compare.reason.folded") : undefined,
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
  const metric = {
    value: result?.longitudinalSaUm ?? null,
    reason: result?.unavailableReason ? analysisReasonText(result.unavailableReason) : reason,
  };
  if (result?.reference === "annulus-zone") {
    return {
      ...metric,
      annularRange: `${result.innerStopHeightMm.toFixed(2)}–${result.outerStopHeightMm.toFixed(2)} mm`,
    };
  }
  // A classical figure is read at one marginal zone of the stop.
  return metric.value !== null && typeof result?.marginalFraction === "number"
    ? { ...metric, coverage: { fraction: result.marginalFraction, single: true, extent: "stop-radius" } }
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
    msg("compare.metric.longitudinalSa"),
    pair("sphericalAberration", ({ sphericalAberration, annularStop, sphericalAberrationReason }) =>
      sphericalAberration === undefined
        ? undefined
        : sphericalAberrationMetric(
            sphericalAberration,
            sphericalAberrationReason ?? msg(annularStop ? "reasons.noOpenMarginal" : "compare.reason.noMarginal"),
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
      msg("compare.metric.edgeIllumination"),
      pair("edgeIllumination", ({ vignetting }) => {
        if (!vignetting) return undefined;
        const value = vignetting.available ? (vignetting.samples.at(-1)?.relativeIllumination ?? null) : null;
        return value === null
          ? {
              value: null,
              reason:
                (vignetting.shareRelativeToAxis ? vignettingEdgeReason(vignetting) : undefined) ??
                msg("compare.reason.noIllumination"),
            }
          : { value: value * 100, basis: vignettingBasis(vignetting) };
      }),
      "share",
    ),
    saRow,
    buildScorecardRow(
      "comaSpan",
      msg("compare.metric.comaSpan"),
      pair("comaSpan", ({ coma }) =>
        coma === undefined
          ? undefined
          : {
              value: coma.meridionalComa?.spanUm ?? null,
              reason: msg("compare.reason.noComaFan"),
              ...(coma.meridionalComa && { coverage: { fraction: coma.meridionalComa.fieldFraction, single: true } }),
            },
      ),
      "um",
    ),
    buildScorecardRow(
      "pupilShift",
      msg("compare.metric.entranceShift"),
      pair("pupilShift", ({ pupils }) =>
        pupils === undefined
          ? undefined
          : pupils.ep.samples.length > 1
            ? { value: pupils.maxAbsEpShiftMm }
            : { value: null, reason: msg("compare.reason.collimated") },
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
  vignetted: msg("compare.reason.vignetted"),
  unaimed: msg("compare.reason.unaimed"),
  unavailable: msg("compare.reason.state"),
};

/** Row names that say how much of each lens a value describes. */
const EXTENT_LABEL = {
  "half-field": {
    through: "compare.through.halfField",
    at: "compare.at.halfField",
    differs: "compare.differs.halfField",
  },
  "stop-radius": {
    through: "compare.through.stopRadius",
    at: "compare.at.stopRadius",
    differs: "compare.differs.stopRadius",
  },
  "edge-height": {
    through: "compare.through.edgeHeight",
    at: "compare.at.edgeHeight",
    differs: "compare.differs.edgeHeight",
  },
} as const satisfies Record<ScorecardExtent, Record<"through" | "at" | "differs", MessageKey>>;

const BASIS_LABEL: Record<ScorecardBasis, string> = {
  "zone-mean": msg("compare.basis.zoneMean"),
  "chief-ray": msg("compare.basis.chiefRay"),
  "annulus-bisector": msg("compare.basis.annulusBisector"),
  rectilinear: msg("compare.basis.rectilinear"),
  equidistant: msg("compare.basis.equidistant"),
  equisolid: msg("compare.basis.equisolid"),
  "infinity-object": msg("compare.basis.infinityObject"),
  "focused-object": msg("compare.basis.focusedObject"),
};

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
    const ranges = [
      ...(a?.annularRange ? [`A ${a.annularRange}`] : []),
      ...(b?.annularRange ? [`B ${b.annularRange}`] : []),
    ];
    const classical = !a?.annularRange && valueA !== null ? "A" : !b?.annularRange && valueB !== null ? "B" : null;
    const zonal = msg("compare.zonalSa", { ranges: displayList(ranges) });
    label = classical ? msg("compare.zonalSaOther", { zonal, label, side: classical }) : zonal;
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
    const named = EXTENT_LABEL[extent];
    if (common) {
      [shownA, shownB] = common.values;
      delta = shownB - shownA;
      label = msg(named.through, { label, share: sharePercent(common.fraction) });
    } else if (basisDiffers || coverageDiffers) {
      const side = (metric: NonNullable<ScorecardMetric>) =>
        [
          ...differing.flatMap((i) => basisParts(metric)[i] ?? []).map((part) => BASIS_LABEL[part]),
          ...(coverageDiffers && metric.coverage
            ? [
                msg(metric.coverage.single ? "compare.readAt" : "compare.readTo", {
                  share: sharePercent(metric.coverage.fraction),
                }),
              ]
            : []),
        ].reduce((first, second) => (first ? msg("compare.readBoth", { first, second }) : second), "");
      label = msg(coverageDiffers ? named.differs : "compare.differs", { label, a: side(a), b: side(b) });
      delta = null;
    } else if (coverA?.edge && coverB?.edge && coverA.fraction < 1 - COVERAGE_TOLERANCE) {
      label = msg(named.at, { label, share: sharePercent(coverA.fraction) });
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
function basisParts(metric: ScorecardMetric): readonly ScorecardBasis[] {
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
  return msg(zoneMean && !named ? "compare.metric.edgeDistortionZone" : "compare.metric.edgeDistortion");
}

const PROJECTION_REFERENCE: Record<ProjectionReferenceKind, ScorecardBasis> = {
  rectilinear: "rectilinear",
  "fisheye-equidistant": "equidistant",
  "fisheye-equisolid": "equisolid",
};

/** @returns the ray a distortion curve measures and the projection it is measured against */
export function distortionBasis(
  curve: AnalysisResult<"computeDistortionCurve">,
): readonly [ScorecardBasis, ScorecardBasis] {
  return [
    curve.fieldReference?.kind === "annulus-pair" ? "zone-mean" : "chief-ray",
    PROJECTION_REFERENCE[curve.samples.at(-1)?.referenceKind ?? "rectilinear"],
  ];
}

/** @returns where a vignetting curve's rays start; curves traced from different objects show no difference */
export function vignettingBasis(curve: AnalysisResult<"computeVignettingCurve">): ScorecardBasis {
  return curve.infinityObjectReason ? "infinity-object" : "focused-object";
}

/** @returns the share of the edge image height the curve's last sample is read at */
export function distortionEdgeCoverage(curve: AnalysisResult<"computeDistortionCurve">): ScorecardFieldCoverage {
  return {
    fraction: curve.samples.at(-1)?.normalizedImageHeight ?? 0,
    single: true,
    edge: true,
    extent: "edge-height",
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
