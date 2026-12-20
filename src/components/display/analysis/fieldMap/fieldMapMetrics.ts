/**
 * Field map measures: each one reads an existing analysis result and places its samples on the image plane.
 *
 * No function here computes an optical value. Every profile node is a value the measure's own tab charts, selected
 * with that tab's own selector, so the map and the tab cannot disagree.
 */

import {
  radialProfile,
  radialProfileRange,
  type AnalysisSectionId,
  type DistortionCurveResult,
  type FieldCurvatureResult,
  type LateralColorCurveResult,
  type RadialProfile,
  type RadialProfileNode,
  type VignettingCurve,
} from "../../../../optics/analysis.js";
import type { MtfResult } from "../../../../types/mtf.js";
import { astigmatismPlotFields, splitMagnitudeForMode } from "../AstigmatismPlot.js";
import { fieldCurvaturePlotFields } from "../FieldCurvaturePlot.js";
import { formatCompactTick, formatSignedCompactTick, niceStep, roundTick } from "../charts/chartMath.js";
import { curveValue, fieldHeight, sortedFields } from "../mtf/mtfChartSeries.js";
import type { FieldMapDetail, FieldMapMetricId, FieldMapScale } from "../../../../utils/state/fieldMapUrlState.js";
import { rampPosition } from "./fieldMapColor.js";

/** The analysis result a measure reads. */
export type FieldMapFamily = "mtf" | "fieldCurvature" | "vignetting" | "distortion" | "chromatic";

export interface FieldMapMetric {
  id: FieldMapMetricId;
  label: string;
  family: FieldMapFamily;
  /** Analysis section whose availability rules apply to the measure. */
  section: AnalysisSectionId;
  /** Signed measures use the diverging ramp, centred on zero. */
  signed: boolean;
  /** Value range the colour ramp spans; the profile's own range when omitted. */
  domain?: readonly [number, number];
  /** Multiplier from the result's unit to the displayed unit. */
  displayScale: number;
  unit: string;
}

export const FIELD_MAP_METRICS = [
  {
    id: "mtfSagittal",
    label: "MTF sagittal",
    family: "mtf",
    section: "mtf",
    signed: false,
    domain: [0, 1],
    displayScale: 1,
    unit: "",
  },
  {
    id: "mtfTangential",
    label: "MTF tangential",
    family: "mtf",
    section: "mtf",
    signed: false,
    domain: [0, 1],
    displayScale: 1,
    unit: "",
  },
  {
    id: "astigmatism",
    label: "Astigmatism (real-ray)",
    family: "fieldCurvature",
    section: "field-curvature",
    signed: false,
    displayScale: 1000,
    unit: "µm",
  },
  {
    id: "tangentialFocus",
    label: "Tangential focus shift",
    family: "fieldCurvature",
    section: "field-curvature",
    signed: true,
    displayScale: 1000,
    unit: "µm",
  },
  {
    id: "sagittalFocus",
    label: "Sagittal focus shift",
    family: "fieldCurvature",
    section: "field-curvature",
    signed: true,
    displayScale: 1000,
    unit: "µm",
  },
  {
    id: "illumination",
    label: "Relative illumination",
    family: "vignetting",
    section: "vignetting",
    signed: false,
    domain: [0, 1],
    displayScale: 100,
    unit: "%",
  },
  {
    id: "unvignetted",
    label: "Unvignetted share",
    family: "vignetting",
    section: "vignetting",
    signed: false,
    domain: [0, 1],
    displayScale: 100,
    unit: "%",
  },
  {
    id: "distortion",
    label: "Distortion",
    family: "distortion",
    section: "distortion",
    signed: true,
    displayScale: 1,
    unit: "%",
  },
  {
    id: "lateralColor",
    label: "Lateral color spread",
    family: "chromatic",
    section: "chromatic",
    signed: false,
    displayScale: 1,
    unit: "µm",
  },
] as const satisfies readonly FieldMapMetric[];

export type { FieldMapMetricId };

/**
 * @param id - measure id
 * @returns the measure's definition
 */
export function fieldMapMetric(id: FieldMapMetricId): FieldMapMetric {
  return FIELD_MAP_METRICS.find((metric) => metric.id === id)!;
}

/**
 * Format a measure's value in its displayed unit.
 *
 * @param metric - measure the value belongs to
 * @param value - value in the result's own unit
 * @param withUnit - append the unit
 * @returns display text
 */
export function formatFieldMapValue(metric: FieldMapMetric, value: number, withUnit = false): string {
  const shown = roundTick(value * metric.displayScale);
  const text = metric.signed ? formatSignedCompactTick(shown) : formatCompactTick(shown);
  return withUnit && metric.unit ? `${text}${metric.unit === "%" ? "" : " "}${metric.unit}` : text;
}

/**
 * MTF across image height at one frequency, as the MTF tab's image-height chart draws it.
 *
 * @param result - the tab's charted MTF result
 * @param frequency - spatial frequency in lp/mm; no profile when the result lacks it
 * @param axis - sagittal or tangential response
 * @returns profile over the fields' image heights; a withheld or pending field breaks it
 */
export function mtfFieldMapProfile(
  result: MtfResult,
  frequency: number,
  axis: "sagittal" | "tangential",
): RadialProfile {
  const index = result.frequenciesPerMm.indexOf(frequency);
  return radialProfile(
    sortedFields(result).flatMap((field): RadialProfileNode[] => {
      const height = fieldHeight(field);
      if (height === null) return [];
      return [
        {
          radiusMm: Math.abs(height),
          value: curveValue(field, field[axis], index, frequency, false),
          fieldAngleDeg: field.fieldAngleDeg,
        },
      ];
    }),
  );
}

/**
 * Real-ray astigmatism or focus shift across the field, from the fields the Aberrations tab plots.
 *
 * @param result - the tab's field-curvature result
 * @param measure - astigmatic split, or the tangential or sagittal best-focus shift
 * @returns profile over the fields' chief-ray image heights, in mm
 */
export function fieldCurvatureFieldMapProfile(
  result: FieldCurvatureResult,
  measure: "astigmatism" | "tangentialFocus" | "sagittalFocus",
): RadialProfile {
  if (measure === "astigmatism") {
    return radialProfile(
      astigmatismPlotFields(result, "realRay").plotFields.map((field) => ({
        radiusMm: Math.abs(field.chiefImageHeight),
        value: splitMagnitudeForMode(field, "realRay"),
        fieldAngleDeg: field.fieldAngleDeg,
      })),
    );
  }
  const { measuredPlotFields, tangentialShift, sagittalShift } = fieldCurvaturePlotFields(result, "diagnostic");
  const shift = measure === "tangentialFocus" ? tangentialShift : sagittalShift;
  return radialProfile(
    measuredPlotFields.map((field) => ({
      radiusMm: Math.abs(field.chiefImageHeight),
      value: shift(field),
      fieldAngleDeg: field.fieldAngleDeg,
    })),
  );
}

/**
 * Image height of a field angle, from the distortion curve's traced chief rays.
 *
 * @param distortion - the Distortion tab's curve
 * @param fieldAngleDeg - object-space field angle in degrees
 * @returns image height in mm, or null beyond the traced angles
 */
export function imageHeightAtFieldAngle(distortion: DistortionCurveResult, fieldAngleDeg: number): number | null {
  const { samples } = distortion;
  for (let i = 0; i < samples.length; i++) {
    const a = samples[i];
    if (a.fieldAngleDeg === fieldAngleDeg) return Math.abs(a.realHeight);
    const b = samples[i + 1];
    if (!b || fieldAngleDeg < a.fieldAngleDeg || fieldAngleDeg > b.fieldAngleDeg) continue;
    const k = (fieldAngleDeg - a.fieldAngleDeg) / (b.fieldAngleDeg - a.fieldAngleDeg);
    return Math.abs(a.realHeight) + (Math.abs(b.realHeight) - Math.abs(a.realHeight)) * k;
  }
  return null;
}

/**
 * Relative illumination or the unvignetted share across the field, from the Vignetting tab's curve.
 *
 * The curve is sampled by field angle and carries no image height, so each sample is placed at the height the
 * distortion curve's chief ray reaches for that angle. A sample beyond the distortion curve's angles is left out.
 *
 * @param curve - the tab's vignetting curve
 * @param distortion - the Distortion tab's curve, for the angle-to-height mapping
 * @param measure - which of the tab's two curves to read
 * @returns profile over image height, as a fraction of the axis
 */
export function vignettingFieldMapProfile(
  curve: VignettingCurve,
  distortion: DistortionCurveResult,
  measure: "relativeIllumination" | "unvignettedFraction",
): RadialProfile {
  return radialProfile(
    curve.samples.flatMap((sample): RadialProfileNode[] => {
      const radiusMm = imageHeightAtFieldAngle(distortion, sample.fieldAngleDeg);
      return radiusMm === null ? [] : [{ radiusMm, value: sample[measure], fieldAngleDeg: sample.fieldAngleDeg }];
    }),
  );
}

/**
 * Distortion across the field, from the Distortion tab's curve.
 *
 * @param distortion - the tab's distortion curve
 * @returns profile over the traced chief-ray image heights, in percent
 */
export function distortionFieldMapProfile(distortion: DistortionCurveResult): RadialProfile {
  return radialProfile(
    distortion.samples.map((sample) => ({
      radiusMm: Math.abs(sample.realHeight),
      value: sample.distortionPercent,
      fieldAngleDeg: sample.fieldAngleDeg,
    })),
  );
}

/**
 * Lateral colour spread across the field, from the Chromatic tab's lateral-colour result.
 *
 * A field that lost a channel's chief ray compares fewer channels than the rest; it breaks the profile, as the tab
 * leaves it out of its maximum.
 *
 * @param lateral - the tab's lateral-colour curve
 * @returns profile over the reference channel's image heights, in µm
 */
export function lateralColorFieldMapProfile(lateral: LateralColorCurveResult): RadialProfile {
  return radialProfile(
    lateral.fields.flatMap((field): RadialProfileNode[] =>
      field.referenceImageHeightMm === null
        ? []
        : [
            {
              radiusMm: Math.abs(field.referenceImageHeightMm),
              value: field.usable && field.omittedChannels.length === 0 ? field.lateralSpreadUm : null,
              fieldAngleDeg: field.fieldAngleDeg,
            },
          ],
    ),
  );
}

/**
 * The value range a measure's colour ramp spans.
 *
 * @param metric - measure definition
 * @param profile - the measure's profile
 * @param scale - `fit` spans a bounded measure over the profile's own range and not its full scale
 * @returns range in the result's unit, or null when the profile has no values
 */
export function fieldMapDomain(
  metric: FieldMapMetric,
  profile: RadialProfile,
  scale: FieldMapScale = "full",
): { min: number; max: number } | null {
  if (metric.domain && scale === "full") return { min: metric.domain[0], max: metric.domain[1] };
  const range = radialProfileRange(profile);
  if (!range) return null;
  if (!metric.signed) return range;
  const reach = Math.max(Math.abs(range.min), Math.abs(range.max));
  return { min: -reach, max: reach };
}

/** One contour line: its value, and whether it is a labelled index line or a finer line between two of them. */
export interface FieldMapContourLevel {
  level: number;
  index: boolean;
}

export interface FieldMapContours {
  /** Levels in the result's unit, ascending. */
  levels: FieldMapContourLevel[];
  /** Spacing of the labelled index lines, in the displayed unit. */
  indexStep: number;
  /** Spacing of every line, in the displayed unit; equal to `indexStep` when no finer lines are drawn. */
  lineStep: number;
}

/** Index lines aimed for across a profile's range, and how many lines each index interval is split into. */
const CONTOUR_DETAIL: Record<FieldMapDetail, { target: number; split: (leadingDigit: number) => number }> = {
  coarse: { target: 3, split: () => 1 },
  standard: { target: 6, split: () => 1 },
  // A step of 2 splits into four so the finer lines stay on round values (0.5, not 0.4).
  fine: { target: 6, split: (digit) => (digit === 2 ? 4 : 5) },
  finest: { target: 6, split: () => 10 },
};

/**
 * Contour lines for a profile: round values strictly inside its range, in the displayed unit.
 *
 * Index lines are the labelled round values; the finer details add unlabelled lines between them, as intermediate
 * contours sit between index contours on a topographic map. Every line is a level the profile is read at; none adds
 * a value.
 *
 * @param metric - measure definition
 * @param profile - the measure's profile
 * @param detail - line spacing
 * @returns lines in ascending order with their spacing; no lines for a flat or empty profile
 */
export function fieldMapContours(
  metric: FieldMapMetric,
  profile: RadialProfile,
  detail: FieldMapDetail = "standard",
): FieldMapContours {
  const range = radialProfileRange(profile);
  if (!range || !(range.max > range.min)) return { levels: [], indexStep: 0, lineStep: 0 };
  const scale = metric.displayScale;
  const min = range.min * scale;
  const max = range.max * scale;
  const { target, split } = CONTOUR_DETAIL[detail];
  const indexStep = niceStep(min, max, target);
  const leadingDigit = Math.round(indexStep / Math.pow(10, Math.floor(Math.log10(indexStep) + 1e-9)));
  const parts = split(leadingDigit);
  const lineStep = indexStep / parts;
  const levels: FieldMapContourLevel[] = [];
  for (let k = Math.ceil(min / lineStep - 1e-9); k * lineStep <= max + lineStep * 1e-9; k++) {
    const level = roundTick(k * lineStep) / scale;
    if (level > range.min && level < range.max) levels.push({ level, index: k % parts === 0 });
  }
  return { levels, indexStep: roundTick(indexStep), lineStep: roundTick(lineStep) };
}

/** One flat colour band: the values it covers and where its colour sits on the ramp. */
export interface FieldMapBand {
  min: number;
  max: number;
  /** Ramp position of the band's middle value, 0 to 1. */
  position: number;
}

export interface FieldMapBands {
  /** Bands across the measure's colour scale, ascending and touching. */
  bands: FieldMapBand[];
  /** Width of a full band in the displayed unit; 0 when the scale is flat. */
  step: number;
}

/** Bands aimed for across a measure's colour scale. */
const BAND_TARGET: Record<FieldMapDetail, number> = { coarse: 3, standard: 6, fine: 12, finest: 24 };

/**
 * Colour bands for a measure: its colour scale cut at round values of the displayed unit.
 *
 * Each band takes the smooth ramp's colour at its middle value, so a banded map and a smooth one agree on what a
 * colour means. The bands divide the colour scale, so a bounded measure at full scale keeps the same bands on every
 * lens.
 *
 * @param metric - measure definition
 * @param profile - the measure's profile
 * @param detail - band width
 * @param scale - what the colour scale spans
 * @returns bands with their width, or null when the profile has no values
 */
export function fieldMapBands(
  metric: FieldMapMetric,
  profile: RadialProfile,
  detail: FieldMapDetail = "standard",
  scale: FieldMapScale = "full",
): FieldMapBands | null {
  const domain = fieldMapDomain(metric, profile, scale);
  if (!domain) return null;
  if (!(domain.max > domain.min)) return { bands: [{ ...domain, position: 0.5 }], step: 0 };
  const unit = metric.displayScale;
  const step = niceStep(domain.min * unit, domain.max * unit, BAND_TARGET[detail]);
  const edges = [domain.min];
  for (let k = Math.floor((domain.min * unit) / step + 1e-9) + 1; k * step < domain.max * unit - step * 1e-9; k++) {
    edges.push(roundTick(k * step) / unit);
  }
  edges.push(domain.max);
  return {
    bands: edges
      .slice(1)
      .map((max, i) => ({ min: edges[i], max, position: rampPosition((edges[i] + max) / 2, domain) })),
    step: roundTick(step),
  };
}

/**
 * The band a value falls in. A value on an edge belongs to the band below it, so a measure that sits at the top of
 * its scale is not split from the values just under it.
 *
 * @param bands - bands from `fieldMapBands`
 * @param value - value in the result's unit
 * @returns the band; the nearest end band for a value outside the scale
 */
export function fieldMapBandAt(bands: readonly FieldMapBand[], value: number): FieldMapBand {
  return bands.find((band) => value <= band.max) ?? bands[bands.length - 1];
}
