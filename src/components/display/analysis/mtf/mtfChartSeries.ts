/**
 * MTF chart series: one result turned into the curves a chart draws, for the single-lens chart and the two-lens
 * overlay alike.
 *
 * Each series carries its values at every crosshair sample and the points actually drawn, which omit withheld
 * values and split off the spans beyond the converged band.
 */
import type { MtfSweepSample, MtfFieldResult, MtfResult } from "../../../../types/mtf.js";
import type { Theme } from "../../../../types/theme.js";
import { msg } from "../../../../i18n/viewerMsg.js";
import {
  MTF_CHART_FREQUENCIES,
  type MtfChartFrequency,
  type MtfChartView,
  type MtfFrequencyField,
} from "../../../../utils/state/mtfPreferences.js";
import {
  mtfFrequencyFields,
  mtfFrequencyFieldLabel,
  mtfLimitValue,
  mtfSweepField,
  mtfSweepX,
  mtfValueVisible,
} from "./mtfPresentation.js";
import type { ChartDomain, ChartPoint } from "../charts/chartMath.js";

export type MarkerShape = "circle" | "square" | "triangle" | "diamond" | "cross";
export const MARKERS: readonly MarkerShape[] = ["circle", "square", "triangle", "diamond", "cross"];

/** Values of one series at every x sample; null where the field or frequency has no value. */
export interface SeriesValues {
  sagittal: Array<number | null>;
  tangential: Array<number | null>;
}

export interface MtfSeries extends SeriesValues {
  key: string;
  label: string;
  color: string;
  /** Frequency-view series keep their field because the active sample indexes frequency. */
  field?: MtfFieldResult;
  sampleFields?: Array<MtfFieldResult | undefined>;
  marker?: MarkerShape;
  /** Drawn points; withheld values break the regular line. */
  sagittalPoints: ChartPoint[];
  tangentialPoints: ChartPoint[];
  /** Bridges across pending fields only, kept separate from computed spans. */
  sagittalProvisional?: ChartPoint[];
  tangentialProvisional?: ChartPoint[];
  /** Points beyond the converged band, drawn dimmed. */
  sagittalDim?: ChartPoint[];
  tangentialDim?: ChartPoint[];
}

/**
 * The x range a result occupies in one view, for charts that share an axis.
 *
 * @param result - the charted result
 * @param view - image height, frequency, aperture or zoom
 * @param sweepSamples - the sweep's stations, for the aperture and zoom views
 * @returns the range in the view's x units, or null for a sweep with no stations
 */
export function mtfChartDomain(
  result: MtfResult,
  view: MtfChartView,
  sweepSamples: readonly MtfSweepSample[] = [],
): ChartDomain | null {
  if (view === "aperture" || view === "zoom") {
    if (!sweepSamples.length) return null;
    return { min: mtfSweepX(sweepSamples[0]), max: mtfSweepX(sweepSamples.at(-1)!) };
  }
  if (view === "frequency") return { min: 0, max: Math.max(1, ...result.frequenciesPerMm) };
  const sensor = result.support.shiftedSensor;
  if (sensor) return { min: -sensor.halfHeightMm, max: sensor.halfHeightMm };
  const reference = result.geometry?.referenceHeightMm;
  return { min: 0, max: reference ?? Math.max(0.01, ...sortedFields(result).map((f) => fieldHeight(f) ?? 0)) };
}

/** An unavailable value resets the bridge, so it cannot be mistaken for a field still computing. */
export function pendingBridges(points: readonly ChartPoint[]): ChartPoint[] {
  const bridges: ChartPoint[] = [];
  let previous: NonNullable<ChartPoint> | null = null;
  let pending = false;
  for (const point of points) {
    if (point === undefined) pending = true;
    else {
      if (point && previous && pending) bridges.push(previous, point, null);
      previous = point;
      pending = false;
    }
  }
  return bridges;
}

/** Sample a few existing values inside each visible frequency band instead of crowding every point. */
export function frequencyMarkerPoints(points: readonly ChartPoint[]): NonNullable<ChartPoint>[] {
  const visible = points.filter((point): point is NonNullable<ChartPoint> => !!point);
  if (!visible.length) return [];
  const indices = new Set([0.25, 0.5, 0.75].map((fraction) => Math.round((visible.length - 1) * fraction)));
  return [...indices].map((i) => visible[i]);
}

export function sortedFields(result: MtfResult): MtfFieldResult[] {
  return [...result.fields].sort((a, b) => a.fieldFraction - b.fieldFraction);
}

export function fieldHeight(field: MtfFieldResult | undefined): number | null {
  return field?.sensorHeightMm ?? field?.imageHeightMm ?? field?.targetImageHeightMm ?? null;
}

/** A charted value, or null where the field's result is withheld at that frequency. */
export function curveValue(
  field: MtfFieldResult,
  values: readonly number[],
  index: number,
  frequency: number,
  diagnostic: boolean,
): number | null {
  return mtfValueVisible(field, frequency, diagnostic) && index >= 0 ? (values[index] ?? null) : null;
}

/** One series per selected frequency across image height, in fixed color slots. */
export function fieldSeries(
  fields: readonly MtfFieldResult[],
  result: MtfResult,
  frequencies: readonly MtfChartFrequency[],
  t: Theme,
  diagnostic: boolean,
  limit: boolean,
): MtfSeries[] {
  return MTF_CHART_FREQUENCIES.flatMap((frequency, slot) => {
    const j = result.frequenciesPerMm.indexOf(frequency);
    if (!frequencies.includes(frequency) || j < 0) return [];
    const values = (axis: "sagittal" | "tangential") =>
      fields.map((field) =>
        limit
          ? mtfLimitValue(field, axis, j, frequency, diagnostic)
          : curveValue(field, field[axis], j, frequency, diagnostic),
      );
    const points = (axis: "sagittal" | "tangential") => {
      const curve = values(axis);
      return fields.map((field, i) => fieldPoint(field, curve[i] ?? undefined));
    };
    const sagittalPoints = points("sagittal");
    const tangentialPoints = points("tangential");
    return [
      {
        key: `f${frequency}`,
        label: `${frequency} lp/mm`,
        color: t.chartSeries[slot],
        marker: MARKERS[slot],
        sagittal: values("sagittal"),
        tangential: values("tangential"),
        sagittalPoints: sagittalPoints.map((point) => point ?? null),
        tangentialPoints: tangentialPoints.map((point) => point ?? null),
        sagittalProvisional: pendingBridges(sagittalPoints),
        tangentialProvisional: pendingBridges(tangentialPoints),
      },
    ];
  });
}

/** Undefined reserves a pending field for provisional bridging; null breaks every curve. */
function fieldPoint(field: MtfFieldResult, value: number | undefined): ChartPoint {
  if (field.status === "pending") return undefined;
  const x = fieldHeight(field);
  return field.status === "unavailable" || x === null || value === undefined ? null : { x, y: value };
}

/** One selected field, or the center/half-height/outermost overview, against frequency. */
export function frequencySeries(
  fields: readonly MtfFieldResult[],
  result: MtfResult,
  t: Theme,
  diagnostic: boolean,
  selectedField: MtfFrequencyField,
  limit: boolean,
  labelActualField = false,
): MtfSeries[] {
  return mtfFrequencyFields(fields, selectedField).flatMap((field, slot) => {
    if (!field) return [];
    const name =
      result.support.shiftedSensor && selectedField === "overview"
        ? [msg("mtf.top"), msg("charts.center"), msg("mtf.bottom")][slot]
        : selectedField === "overview" && slot === 2 && !labelActualField
          ? msg("mtf.edge")
          : mtfFrequencyFieldLabel(field.fieldFraction, selectedField === "overview");
    const value = (axis: "sagittal" | "tangential", i: number) =>
      limit
        ? mtfLimitValue(field, axis, i, result.frequenciesPerMm[i], diagnostic)
        : curveValue(field, field[axis], i, result.frequenciesPerMm[i], diagnostic);
    const through = field.convergedThroughLpMm ?? -Infinity;
    const split = (axis: "sagittal" | "tangential", dim: boolean) =>
      result.frequenciesPerMm.map((x, i) => {
        const inBand = x <= through;
        // Adjacent segments share the boundary point so the curve stays continuous.
        const keep = dim ? diagnostic && (!inBand || result.frequenciesPerMm[i + 1] > through) : inBand;
        const y = value(axis, i);
        return keep && y !== null ? { x, y } : null;
      });
    const mm = field.sensorHeightMm ?? field.imageHeightMm;
    const height = mm !== null ? ` · ${mm.toFixed(1)} mm` : "";
    return [
      {
        key: labelActualField ? String(field.fieldFraction) : name,
        label: `${name}${height}`,
        color: t.chartSeries[slot],
        field,
        marker: MARKERS[slot],
        sagittal: result.frequenciesPerMm.map((_, i) => value("sagittal", i)),
        tangential: result.frequenciesPerMm.map((_, i) => value("tangential", i)),
        sagittalPoints: split("sagittal", false),
        tangentialPoints: split("tangential", false),
        sagittalDim: split("sagittal", true),
        tangentialDim: split("tangential", true),
      },
    ];
  });
}

/** Fixed frequency colors and field shapes identify every pair throughout either sweep. */
export function sweepSeries(
  samples: readonly MtfSweepSample[],
  fields: readonly number[],
  frequencies: readonly MtfChartFrequency[],
  t: Theme,
  diagnostic: boolean,
  limit: boolean,
): MtfSeries[] {
  const fieldName = (fraction: number) => {
    if (fraction === 0) return msg("charts.center");
    if (fraction === 1 && samples.some((sample) => sample.edgeOverview)) return msg("mtf.edgeEachStation");
    const percent = `${(fraction * 100).toFixed(0)} %`;
    return samples.some((sample) => sample.stationFieldReference) ? msg("mtf.shareOfStation", { percent }) : percent;
  };
  return MTF_CHART_FREQUENCIES.flatMap((frequency, slot) => {
    if (!frequencies.includes(frequency)) return [];
    return fields.map((fraction, fieldSlot) => {
      const sampleFields = samples.map((sample) => mtfSweepField(sample, fraction));
      const values = (axis: "sagittal" | "tangential") =>
        samples.map(({ result }, i) => {
          const field = sampleFields[i];
          const index = result?.frequenciesPerMm.indexOf(frequency) ?? -1;
          if (!field || index < 0) return null;
          return limit
            ? result?.method === "diffraction"
              ? mtfLimitValue(field, axis, index, frequency, diagnostic)
              : null
            : curveValue(field, field[axis], index, frequency, diagnostic);
        });
      const sagittal = values("sagittal");
      const tangential = values("tangential");
      const points = (curve: Array<number | null>) =>
        curve.map((y, i) => (y === null ? null : { x: mtfSweepX(samples[i]), y }));
      return {
        key: `${frequency}/${fraction}`,
        label: `${frequency} lp/mm · ${fieldName(fraction)}`,
        color: t.chartSeries[slot],
        marker: MARKERS[fieldSlot % MARKERS.length],
        sampleFields,
        sagittal,
        tangential,
        sagittalPoints: points(sagittal),
        tangentialPoints: points(tangential),
      };
    });
  });
}

/** Frequency labels at the end of each sagittal curve, nudged apart so they never overlap. */
export function endLabels(
  series: readonly MtfSeries[],
  xScale: (v: number) => number,
  yScale: (v: number) => number,
  top: number,
  bottom: number,
) {
  const labels = series.flatMap((s) => {
    const last = [...s.sagittalPoints].reverse().find((p): p is { x: number; y: number } => !!p);
    return last ? [{ key: s.key, text: s.label.split(" ")[0], x: xScale(last.x) + 5, y: yScale(last.y) }] : [];
  });
  labels.sort((a, b) => a.y - b.y);
  for (let i = 1; i < labels.length; i++) labels[i].y = Math.max(labels[i].y, labels[i - 1].y + 9);
  const overflow = (labels.at(-1)?.y ?? 0) - bottom;
  if (overflow > 0) labels.forEach((label) => (label.y = Math.max(top, label.y - overflow)));
  return labels;
}
