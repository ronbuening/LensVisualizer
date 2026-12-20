/**
 * Field map view state in the URL: which measures are drawn, how, and at which MTF frequency.
 *
 * Like the MTF settings bundle (`mtfUrlState`), this stays outside reducer state: the tab reads and writes its own
 * `fm` parameter, and lens-view URL synchronization carries a valid one through unchanged. The value is
 * `lines.colour.layout.frequency.detail.shading.palette.scale`, for example
 * `illumination.mtfSagittal.o.30.fine.bands.viridis.fit`; the default view writes no parameter, and any invalid part
 * rejects the whole value.
 */

import { MTF_CHART_FREQUENCIES, type MtfChartFrequency } from "./mtfPreferences.js";

export const FIELD_MAP_METRIC_IDS = [
  "mtfSagittal",
  "mtfTangential",
  "astigmatism",
  "tangentialFocus",
  "sagittalFocus",
  "illumination",
  "unvignetted",
  "distortion",
  "lateralColor",
] as const;

export type FieldMapMetricId = (typeof FIELD_MAP_METRIC_IDS)[number];
export type FieldMapLayout = "overlay" | "side";

/** How closely the contour lines are spaced, coarsest first. */
export const FIELD_MAP_DETAILS = ["coarse", "standard", "fine", "finest"] as const;
export type FieldMapDetail = (typeof FIELD_MAP_DETAILS)[number];

/** How the colour fill is drawn: a continuous ramp, or flat bands between round values. */
export const FIELD_MAP_SHADINGS = ["smooth", "bands"] as const;
export type FieldMapShading = (typeof FIELD_MAP_SHADINGS)[number];

/** Colours of the fill: the theme's own ramps, or one of the theme's alternative palettes. */
export const FIELD_MAP_PALETTES = ["theme", "viridis", "heat", "gray"] as const;
export type FieldMapPalette = (typeof FIELD_MAP_PALETTES)[number];

/**
 * What the colour scale of a bounded measure spans: its full scale, so lenses compare, or this lens's own range, so
 * the whole palette is spent on the variation across its field.
 */
export const FIELD_MAP_SCALES = ["full", "fit"] as const;
export type FieldMapScale = (typeof FIELD_MAP_SCALES)[number];

export interface FieldMapView {
  /** Measure drawn as contour rings; null for none. */
  lines: FieldMapMetricId | null;
  /** Measure drawn as the colour fill; null for none. */
  fill: FieldMapMetricId | null;
  layout: FieldMapLayout;
  /** Spatial frequency the MTF measures are read at, in lp/mm. */
  mtfFrequency: MtfChartFrequency;
  /** Contour line spacing, and the width of the colour bands. */
  detail: FieldMapDetail;
  shading: FieldMapShading;
  palette: FieldMapPalette;
  scale: FieldMapScale;
}

export const DEFAULT_FIELD_MAP_VIEW: FieldMapView = Object.freeze({
  lines: "illumination",
  fill: "mtfSagittal",
  layout: "overlay",
  mtfFrequency: 30,
  detail: "standard",
  shading: "smooth",
  palette: "theme",
  scale: "full",
});

export const FIELD_MAP_URL_PARAM = "fm";

const NONE = "none";
const LAYOUT_CODES: Record<FieldMapLayout, string> = { overlay: "o", side: "s" };

/**
 * @param value - a stored or URL value
 * @returns true for a registered measure id
 */
export function isFieldMapMetricId(value: unknown): value is FieldMapMetricId {
  return (FIELD_MAP_METRIC_IDS as readonly unknown[]).includes(value);
}

const encode = (view: FieldMapView) =>
  [
    view.lines ?? NONE,
    view.fill ?? NONE,
    LAYOUT_CODES[view.layout],
    view.mtfFrequency,
    view.detail,
    view.shading,
    view.palette,
    view.scale,
  ].join(".");

/**
 * @param view - field map view
 * @returns the `fm` value, or null for the default view, which is never written
 */
export function encodeFieldMapView(view: FieldMapView): string | null {
  const value = encode(view);
  return value === encode(DEFAULT_FIELD_MAP_VIEW) ? null : value;
}

/**
 * Read a field map view from a query string.
 *
 * @param search - location search, with or without the leading `?`
 * @returns the view; null when the parameter is absent, repeated, not under `v=1`, or invalid in any part
 */
export function parseFieldMapView(search: string): FieldMapView | null {
  const params = new URLSearchParams(search);
  const values = params.getAll(FIELD_MAP_URL_PARAM);
  if (params.get("v") !== "1" || values.length !== 1) return null;
  const parts = values[0].split(".");
  if (parts.length !== 8) return null;
  const [lines, fill, layoutCode, frequencyText, detailText, shadingText, paletteText, scaleText] = parts;
  const metric = (part: string) => (part === NONE ? null : isFieldMapMetricId(part) ? part : undefined);
  const layout = (Object.keys(LAYOUT_CODES) as FieldMapLayout[]).find((key) => LAYOUT_CODES[key] === layoutCode);
  const mtfFrequency = MTF_CHART_FREQUENCIES.find((frequency) => String(frequency) === frequencyText);
  const linesId = metric(lines);
  const fillId = metric(fill);
  const detail = FIELD_MAP_DETAILS.find((value) => value === detailText);
  const shading = FIELD_MAP_SHADINGS.find((value) => value === shadingText);
  if (linesId === undefined || fillId === undefined || !layout || mtfFrequency === undefined) return null;
  const palette = FIELD_MAP_PALETTES.find((value) => value === paletteText);
  const scale = FIELD_MAP_SCALES.find((value) => value === scaleText);
  if (!detail || !shading || !palette || !scale) return null;
  return { lines: linesId, fill: fillId, layout, mtfFrequency, detail, shading, palette, scale };
}

/**
 * Keep a valid field map view when a lens-view query is rebuilt from reducer state.
 *
 * @param currentSearch - query before synchronization or navigation
 * @param params - newly built lens-view query, mutated only for an existing valid view
 */
export function preserveFieldMapView(currentSearch: string, params: URLSearchParams): void {
  const view = parseFieldMapView(currentSearch);
  const value = view && encodeFieldMapView(view);
  if (!value) return;
  params.set("v", "1");
  params.set(FIELD_MAP_URL_PARAM, value);
}
