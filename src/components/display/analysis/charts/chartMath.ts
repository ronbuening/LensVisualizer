export interface ChartMargin {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface PlotArea {
  width: number;
  height: number;
  margin: ChartMargin;
  plotW: number;
  plotH: number;
}

export const DEFAULT_ANALYSIS_CHART_MARGIN: ChartMargin = { top: 24, right: 20, bottom: 36, left: 48 };

const DEFAULT_NICE_STEPS = [1, 2, 5, 10] as const;

export function createPlotArea(
  width: number,
  height: number,
  margin: ChartMargin = DEFAULT_ANALYSIS_CHART_MARGIN,
): PlotArea {
  return {
    width,
    height,
    margin,
    plotW: width - margin.left - margin.right,
    plotH: height - margin.top - margin.bottom,
  };
}

export function linearScale(domainMin: number, domainMax: number, rangeMin: number, rangeMax: number) {
  const domainSpan = domainMax - domainMin;
  if (Math.abs(domainSpan) < 1e-12 || !isFinite(domainSpan)) {
    const midpoint = (rangeMin + rangeMax) / 2;
    return () => midpoint;
  }
  return (value: number) => rangeMin + ((value - domainMin) / domainSpan) * (rangeMax - rangeMin);
}

export function symmetricDomain(maxAbsValue: number, padding = 1.2, minHalfRange = 0.5): [number, number] {
  const halfRange = Math.max(Math.abs(maxAbsValue) * padding, minHalfRange);
  return [-halfRange, halfRange];
}

/**
 * The round step `niceTicks` spaces its ticks by.
 *
 * @param min - range start
 * @param max - range end, above `min`
 * @param targetCount - ticks aimed for across the range
 * @param niceSteps - allowed leading digits of the step
 * @returns step in the range's unit
 */
export function niceStep(
  min: number,
  max: number,
  targetCount = 6,
  niceSteps: readonly number[] = DEFAULT_NICE_STEPS,
): number {
  const rawStep = (max - min) / Math.max(targetCount, 1);
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
  return (
    (niceSteps.find((candidate) => candidate * magnitude >= rawStep) ?? niceSteps[niceSteps.length - 1]) * magnitude
  );
}

export function niceTicks(
  min: number,
  max: number,
  targetCount = 6,
  niceSteps: readonly number[] = DEFAULT_NICE_STEPS,
): number[] {
  if (!isFinite(min) || !isFinite(max) || max < min) return [];
  if (Math.abs(max - min) < 1e-12) return [roundTick(min)];

  const step = niceStep(min, max, targetCount, niceSteps);

  const ticks: number[] = [];
  const first = Math.ceil(min / step) * step;
  for (let value = first; value <= max + step * 0.01; value += step) {
    const rounded = roundTick(value);
    if (rounded >= min - 1e-9 && rounded <= max + 1e-9) ticks.push(rounded);
  }
  return ticks;
}

export function angleTicks(maxAngle: number, targetCount = 5): number[] {
  if (!isFinite(maxAngle) || maxAngle <= 0) return [0];
  return niceTicks(0, maxAngle, targetCount, DEFAULT_NICE_STEPS).filter((tick) => tick >= 0);
}

export function imageHeightPercentTicks(): number[] {
  return [0, 20, 40, 60, 80, 100];
}

export function fieldFractionTicks(): number[] {
  return [0, 0.25, 0.5, 0.75, 1];
}

export function formatFieldFractionTick(value: number): string {
  return Math.abs(value) < 1e-12 ? "C" : `${Math.round(value * 100)}%`;
}

export function formatMmTick(value: number): string {
  if (Math.abs(value) < 1e-9) return "0";
  if (Math.abs(value) >= 1) return value.toFixed(1);
  return value.toFixed(2);
}

export function symmetricMmTicks(halfRange: number): number[] {
  const tickMm = halfRange >= 2 ? 1 : halfRange >= 1 ? 0.5 : halfRange >= 0.4 ? 0.2 : halfRange >= 0.05 ? 0.05 : 0.01;
  return Array.from(new Set([-halfRange, -tickMm, 0, tickMm, halfRange]));
}

export function positiveMmTicks(max: number, count = 5): number[] {
  return Array.from({ length: count }, (_, index) => (max * index) / Math.max(count - 1, 1));
}

export function fieldFractionScale(plotLeft: number, plotWidth: number) {
  return (fieldFraction: number) => plotLeft + fieldFraction * plotWidth;
}

export function centeredMmScale(plotTop: number, plotHeight: number, halfRange: number) {
  return (shiftMm: number) => plotTop + plotHeight / 2 - (shiftMm / halfRange) * (plotHeight / 2);
}

export function positiveMmScale(plotTop: number, plotHeight: number, max: number) {
  return (value: number) => plotTop + plotHeight - (value / max) * plotHeight;
}

export function svgPath<T>(items: readonly T[], x: (item: T) => number, y: (item: T) => number): string {
  return items.map((item, index) => `${index === 0 ? "M" : "L"}${x(item).toFixed(1)},${y(item).toFixed(1)}`).join(" ");
}

/** Chart point: a value, `null` to break the line there, or `undefined` to skip it and connect its neighbors. */
export type ChartPoint = { x: number; y: number } | null | undefined;

/**
 * SVG path through points that may break or skip.
 *
 * @param points - ordered points; `null` breaks the line, `undefined` is skipped
 * @param xScale - data-to-pixel x mapping
 * @param yScale - data-to-pixel y mapping
 * @returns path data, empty when no point is drawable
 */
export function gapPath(
  points: readonly ChartPoint[],
  xScale: (value: number) => number,
  yScale: (value: number) => number,
): string {
  let open = false;
  const segments: string[] = [];
  for (const point of points) {
    if (point === undefined) continue;
    if (point === null) {
      open = false;
      continue;
    }
    segments.push(`${open ? "L" : "M"}${xScale(point.x).toFixed(1)},${yScale(point.y).toFixed(1)}`);
    open = true;
  }
  return segments.join(" ");
}

export function svgPoints<T>(items: readonly T[], x: (item: T) => number, y: (item: T) => number): string {
  return items.map((item) => `${x(item).toFixed(1)},${y(item).toFixed(1)}`).join(" ");
}

export function formatCompactTick(value: number): string {
  if (Number.isInteger(value)) return value.toString();
  if (Math.abs(value) >= 1) return value.toFixed(1);
  return value.toFixed(2);
}

export function formatSignedCompactTick(value: number): string {
  if (Math.abs(value) < 1e-12) return "0";
  return `${value > 0 ? "+" : ""}${formatCompactTick(value)}`;
}

export function formatShiftTick(value: number): string {
  if (Math.abs(value) < 1e-12) return "0";
  const abs = Math.abs(value);
  if (abs >= 10) return value.toFixed(0);
  if (abs >= 1) return value.toFixed(1);
  return value.toFixed(2);
}

/** Format a tick with enough decimals for its spacing, which is rounded to the chart's tick grid. */
export function formatTickAtSpacing(value: number, spacing: number): string {
  const decimals = roundTick(spacing).toString().split(".")[1]?.length ?? 0;
  return value === 0 ? "0" : value.toFixed(decimals);
}

/** Keep existing labels when they already distinguish every tick. */
export function distinctTickFormatter(
  ticks: readonly number[],
  spacing: number,
  compact: (tick: number) => string,
): (tick: number) => string {
  const values = new Set(ticks.map((tick) => Number(compact(tick))));
  return values.size === ticks.length ? compact : (tick) => formatTickAtSpacing(tick, spacing);
}

export function formatUnitIntervalTick(value: number): string {
  if (Math.abs(value) < 1e-12) return "0";
  if (Math.abs(value - 1) < 1e-12) return "1.0";
  return value.toFixed(2);
}

export function roundTick(value: number): number {
  return Math.round(value * 1e6) / 1e6;
}

/** The x or y range a chart draws. */
export interface ChartDomain {
  min: number;
  max: number;
}

/**
 * The smallest range covering every given range, so charts side by side share an axis.
 *
 * @param domains - each chart's own range; charts with nothing to draw pass null
 * @returns the covering range, or null when no chart has one
 */
export function unionDomains(domains: ReadonlyArray<ChartDomain | null | undefined>): ChartDomain | null {
  const present = domains.filter((domain): domain is ChartDomain => !!domain);
  if (!present.length) return null;
  return {
    min: Math.min(...present.map((domain) => domain.min)),
    max: Math.max(...present.map((domain) => domain.max)),
  };
}

/**
 * The sample a crosshair at `x` reads, for a crosshair driven from another chart.
 *
 * @param samples - x of every sample in ascending order; null where a sample has no position
 * @param x - position in the same units
 * @returns the nearest sample's index, or null when `x` lies more than half a sample step outside the samples
 */
export function nearestSampleIndex(samples: ReadonlyArray<number | null | undefined>, x: number): number | null {
  const placed = samples.flatMap((sample, index) => (typeof sample === "number" ? [{ sample, index }] : []));
  if (!placed.length || !Number.isFinite(x)) return null;
  let best = 0;
  placed.forEach(({ sample }, i) => {
    if (Math.abs(sample - x) < Math.abs(placed[best].sample - x)) best = i;
  });
  const toward =
    placed[best + (x >= placed[best].sample ? 1 : -1)] ?? placed[best + (x >= placed[best].sample ? -1 : 1)];
  const step = toward ? Math.abs(toward.sample - placed[best].sample) : 0;
  return Math.abs(placed[best].sample - x) <= step / 2 + 1e-9 ? placed[best].index : null;
}
