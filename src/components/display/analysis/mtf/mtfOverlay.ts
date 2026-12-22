/**
 * MTF overlay model — two lenses' curves on one set of axes, and the value rows that pair them.
 *
 * Image height is drawn in millimetres while the lenses' reference heights agree; otherwise each lens is placed at
 * its percentage of its own reference height, so centre, mid-field and corner line up across formats.
 */
import type { MtfResult } from "../../../../types/mtf.js";
import type { Theme } from "../../../../types/theme.js";
import type { MtfChartFrequency, MtfFrequencyField } from "../../../../utils/state/mtfPreferences.js";
import type { ChartPoint } from "../charts/chartMath.js";
import {
  fieldHeight,
  fieldSeries,
  frequencySeries,
  mtfChartDomain,
  sortedFields,
  type MarkerShape,
  type MtfSeries,
} from "./mtfChartSeries.js";
import { mtfFrequencyFieldLabel } from "./mtfPresentation.js";

export type MtfOverlayView = "field" | "frequency";

export interface MtfOverlayLens {
  side: "a" | "b";
  name: string;
  result: MtfResult;
  /** Include this lens's unconverged estimates. */
  diagnostic: boolean;
  /** The result belongs to an earlier request. */
  stale: boolean;
}

export interface MtfOverlayCurve {
  lens: MtfOverlayLens;
  color: string;
  marker: MarkerShape;
  /** Chart x of every sample, aligned with each series' value arrays. */
  samples: Array<number | null>;
  /** What pairs a sample with the other lens's: its field fraction, or its frequency. */
  rowIds: number[];
  /** Image height of every sample in millimetres, for the image-height view. */
  heightsMm: Array<number | null>;
  referenceHeightMm: number | null;
  series: MtfSeries[];
}

export interface MtfOverlayModel {
  view: MtfOverlayView;
  /** x unit: millimetres, percent of each lens's reference height, or line pairs per millimetre. */
  unit: "mm" | "percent" | "lpmm";
  maxX: number;
  curves: MtfOverlayCurve[];
  /** Series drawn, in order: one per frequency, or one per field position. */
  keys: Array<{ key: string; label: string }>;
}

export interface MtfOverlayValue {
  sagittal: number | null;
  tangential: number | null;
}

export interface MtfOverlayRow {
  label: string;
  /** One entry per curve; null where the lens has no such sample. */
  values: Array<MtfOverlayValue | null>;
  /** Lens B minus lens A, null unless both have the value. */
  delta: MtfOverlayValue | null;
}

/** Reference heights within this fraction of each other share a millimetre axis. */
const SAME_FORMAT_TOLERANCE = 0.01;
/** Differences below the convergence tolerance are not a finding. */
export const MTF_OVERLAY_DELTA_FLOOR = 0.01;

/**
 * @param lenses - the lenses whose results may be shown, lens A first
 * @param view - image height or spatial frequency
 * @param frequencies - frequencies selected for the image-height view
 * @param frequencyField - field selected for the frequency view
 * @param t - theme, for the lens A and lens B colours
 * @returns every lens's curves on one x axis
 */
export function buildMtfOverlay(
  lenses: readonly MtfOverlayLens[],
  view: MtfOverlayView,
  frequencies: readonly MtfChartFrequency[],
  frequencyField: MtfFrequencyField,
  t: Theme,
): MtfOverlayModel {
  const references = lenses.map(({ result }) => mtfChartDomain(result, "field")?.max ?? null);
  const known = references.filter((value): value is number => value !== null && value > 0);
  const percent =
    view === "field" &&
    known.length > 1 &&
    Math.max(...known) - Math.min(...known) > SAME_FORMAT_TOLERANCE * Math.max(...known);
  const selected =
    typeof frequencyField === "number" &&
    !lenses.some(({ result }) => result.fields.some((field) => field.fieldFraction === frequencyField))
      ? "overview"
      : frequencyField;
  const curves = lenses.map((lens, index): MtfOverlayCurve => {
    const fields = sortedFields(lens.result);
    const reference = references[index];
    const scale = percent && reference ? 100 / reference : 1;
    const series =
      view === "frequency"
        ? frequencySeries(fields, lens.result, t, lens.diagnostic, selected, false, true)
        : fieldSeries(fields, lens.result, frequencies, t, lens.diagnostic, false);
    const heightsMm = fields.map((field) => fieldHeight(field));
    return {
      lens,
      color: t.compareSeries[lens.side === "a" ? 0 : 1],
      marker: lens.side === "a" ? "circle" : "square",
      samples:
        view === "frequency"
          ? [...lens.result.frequenciesPerMm]
          : heightsMm.map((height) => (height === null ? null : height * scale)),
      rowIds: view === "frequency" ? [...lens.result.frequenciesPerMm] : fields.map((field) => field.fieldFraction),
      heightsMm,
      referenceHeightMm: reference,
      series: scale === 1 ? series : series.map((item) => scaleSeries(item, scale)),
    };
  });
  const keys: MtfOverlayModel["keys"] = [];
  for (const curve of curves)
    for (const item of curve.series)
      if (!keys.some(({ key }) => key === item.key))
        keys.push({
          key: item.key,
          label: item.field ? mtfFrequencyFieldLabel(item.field.fieldFraction, selected === "overview") : item.label,
        });
  if (view === "frequency") keys.sort((a, b) => Number(a.key) - Number(b.key));
  return {
    view,
    unit: view === "frequency" ? "lpmm" : percent ? "percent" : "mm",
    maxX: percent ? 100 : Math.max(1e-6, ...lenses.map(({ result }) => mtfChartDomain(result, view)?.max ?? 0)),
    curves,
    keys,
  };
}

/**
 * @param model - the overlay's curves
 * @param key - one frequency (image-height view) or one field position (frequency view)
 * @returns one row per field or frequency, with each lens's values and lens B minus lens A
 */
export function mtfOverlayRows(model: MtfOverlayModel, key: string): MtfOverlayRow[] {
  const sameMethod = new Set(model.curves.map(({ lens }) => lens.result.method)).size === 1;
  const ids = [...new Set(model.curves.flatMap((curve) => curve.rowIds))].sort((a, b) => a - b);
  return ids.map((id) => {
    const values = model.curves.map((curve): MtfOverlayValue | null => {
      const series = curve.series.find((item) => item.key === key);
      const index = curve.rowIds.findIndex((rowId) => Math.abs(rowId - id) < 1e-9);
      return series && index >= 0
        ? { sagittal: series.sagittal[index] ?? null, tangential: series.tangential[index] ?? null }
        : null;
    });
    const [first, second] = [
      values[model.curves.findIndex((curve) => curve.lens.side === "a")],
      values[model.curves.findIndex((curve) => curve.lens.side === "b")],
    ];
    const difference = (axis: keyof MtfOverlayValue) =>
      typeof first?.[axis] === "number" && typeof second?.[axis] === "number" ? second[axis] - first[axis] : null;
    return {
      label: model.view === "frequency" ? `${id} lp/mm` : `${(id * 100).toFixed(0)} %`,
      values,
      delta:
        sameMethod && first && second
          ? { sagittal: difference("sagittal"), tangential: difference("tangential") }
          : null,
    };
  });
}

function scaleSeries(series: MtfSeries, scale: number): MtfSeries {
  const scaled = (points: ChartPoint[] | undefined) =>
    points?.map((point) => (point ? { x: point.x * scale, y: point.y } : point));
  return {
    ...series,
    sagittalPoints: scaled(series.sagittalPoints)!,
    tangentialPoints: scaled(series.tangentialPoints)!,
    sagittalProvisional: scaled(series.sagittalProvisional),
    tangentialProvisional: scaled(series.tangentialProvisional),
    sagittalDim: scaled(series.sagittalDim),
    tangentialDim: scaled(series.tangentialDim),
  };
}
