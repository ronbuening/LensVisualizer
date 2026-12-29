/**
 * ComparisonLineChart — two lenses' curves on one set of axes, for any analysis drawn as lines against one x value.
 *
 * Color and marker shape identify the lens (A round, B square), as in the comparison column headers. A lens's
 * series are told apart by dash pattern and labelled where they end. One crosshair reads both lenses.
 */
import type { Theme } from "../../../../types/theme.js";
import { LegendItem, Marker } from "../mtf/MtfChartMarks.js";
import {
  createPlotArea,
  formatCompactTick,
  formatSignedCompactTick,
  gapPath,
  linearScale,
  nearestSampleIndex,
  niceTicks,
  symmetricDomain,
  type ChartPoint,
} from "./chartMath.js";
import { msg } from "../../../../i18n/viewerMsg.js";
import { SvgChartFrame } from "./SvgChartFrame.js";
import { useChartCrosshair } from "./useChartCrosshair.js";

export interface ComparisonLineSeries {
  key: string;
  label: string;
  /** Short name at the curve's end, where a chart draws several curves for one lens; `label` when omitted. */
  endLabel?: string;
  /** Points in ascending x; null breaks the line where a sample has no value. */
  points: ChartPoint[];
}

export interface ComparisonLineLens {
  side: "a" | "b";
  name: string;
  series: readonly ComparisonLineSeries[];
}

export interface ComparisonLineAxes {
  title: string;
  xLabel: string;
  yLabel: string;
  xFormat: (x: number) => string;
  yFormat: (y: number) => string;
  /** `from-zero` starts the y axis at zero; `symmetric` centres it on zero and draws the zero line. */
  yRange: "from-zero" | "symmetric";
  /** Smallest y extent drawn: the top of a from-zero axis, or the half range of a symmetric one. */
  yExtent?: number;
  /** A sentence under the chart on what the x axis means across two lenses. */
  caption?: string;
}

interface ComparisonLineChartProps extends ComparisonLineAxes {
  lenses: readonly ComparisonLineLens[];
  t: Theme;
}

const AREA = createPlotArea(560, 280, { top: 16, right: 88, bottom: 36, left: 48 });
/** Dash patterns for a lens's first, second, third and fourth series. */
const DASHES = [undefined, "5,3", "1,3", "8,3,1,3"];
/** Every sample is marked up to this many per curve. */
const MAX_MARKED_SAMPLES = 25;

export default function ComparisonLineChart({
  title,
  xLabel,
  yLabel,
  xFormat,
  yFormat,
  yRange,
  yExtent = 0,
  caption,
  lenses,
  t,
}: ComparisonLineChartProps) {
  const plotLeft = AREA.margin.left;
  const plotRight = plotLeft + AREA.plotW;
  const plotTop = AREA.margin.top;
  const plotBottom = plotTop + AREA.plotH;
  const curves = lenses.flatMap((lens) =>
    lens.series.map((series, index) => ({
      lens,
      series,
      color: t.compareSeries[lens.side === "a" ? 0 : 1],
      marker: lens.side === "a" ? ("circle" as const) : ("square" as const),
      dash: DASHES[index % DASHES.length],
      drawn: series.points.filter((point): point is { x: number; y: number } => !!point),
    })),
  );
  const points = curves.flatMap((curve) => curve.drawn);
  const maxX = Math.max(1e-6, ...points.map((point) => point.x));
  const minX = Math.min(0, ...points.map((point) => point.x));
  const [minY, maxY] =
    yRange === "symmetric"
      ? symmetricDomain(Math.max(0, ...points.map((point) => Math.abs(point.y))), 1.2, yExtent || 1e-6)
      : [0, Math.max(yExtent, ...points.map((point) => point.y)) * 1.05 || 1];
  const xScale = linearScale(minX, maxX, plotLeft, plotRight);
  const yScale = linearScale(minY, maxY, plotBottom, plotTop);
  const samples = [...new Set(points.map((point) => point.x))].sort((a, b) => a - b);
  const { active, own, handlers } = useChartCrosshair({
    samples,
    area: AREA,
    locate: (fraction) => minX + fraction * (maxX - minX),
  });
  const activeX = active === null ? null : samples[active];
  /** The value each curve reads at the crosshair: its own nearest sample, when one is close enough. */
  const readings =
    typeof activeX === "number"
      ? curves.map((curve) => {
          const index = nearestSampleIndex(
            curve.drawn.map((point) => point.x),
            activeX,
          );
          return index === null ? null : curve.drawn[index];
        })
      : [];
  const seriesLabels = [...new Map(lenses.flatMap((lens) => lens.series.map((s, i) => [s.key, { ...s, i }]))).values()];
  const labels = endLabels(curves, seriesLabels.length > 1, xScale, yScale, plotTop, plotBottom);
  const plotted = lenses.filter((lens) => curves.some((curve) => curve.lens === lens && curve.drawn.length));
  const chartName =
    plotted.length === 2
      ? msg("compare.chart.both", { title })
      : plotted.length === 1
        ? msg("compare.chart.one", { title, lens: plotted[0].name })
        : title;

  return (
    <figure style={{ margin: "12px 0", maxWidth: AREA.width }} aria-label={chartName}>
      <div style={{ color: t.value, fontSize: 11, fontWeight: 600 }}>{title}</div>
      <div
        tabIndex={0}
        role="group"
        aria-label={msg("compare.chart.values", { title })}
        {...handlers}
        style={{ outlineOffset: 2, touchAction: "pan-y" }}
      >
        <SvgChartFrame
          area={AREA}
          t={t}
          xTicks={niceTicks(minX, maxX, 5)}
          yTicks={niceTicks(minY, maxY, 6)}
          xScale={xScale}
          yScale={yScale}
          xTickLabel={xFormat}
          /* Ticks stay bare numbers; the unit is in the axis label and the crosshair readout. */
          yTickLabel={yRange === "symmetric" ? formatSignedCompactTick : formatCompactTick}
          xLabel={xLabel}
          yLabel={yLabel}
          referenceLines={yRange === "symmetric" ? [{ value: 0, opacity: 0.5 }] : []}
        >
          {curves.map((curve) => (
            <g
              key={`${curve.lens.side}/${curve.series.key}`}
              data-testid="comparison-curve"
              data-lens={curve.lens.side}
              data-series={curve.series.key}
            >
              <path
                d={gapPath(curve.series.points, xScale, yScale)}
                fill="none"
                stroke={curve.color}
                strokeWidth={1.8}
                strokeLinejoin="round"
                strokeDasharray={curve.dash}
              />
              {curve.drawn.length <= MAX_MARKED_SAMPLES
                ? curve.drawn.map((point, i) => (
                    <Marker
                      key={i}
                      shape={curve.marker}
                      x={xScale(point.x)}
                      y={yScale(point.y)}
                      color={curve.color}
                      ring={t.panelBg}
                    />
                  ))
                : null}
            </g>
          ))}
          {labels.map((label) => (
            <text
              key={label.key}
              x={label.x}
              y={label.y}
              dominantBaseline="central"
              fill={t.value}
              fontSize={8}
              fontFamily="inherit"
            >
              {label.text}
            </text>
          ))}
          {typeof activeX === "number" ? (
            <g pointerEvents="none" data-testid="comparison-crosshair">
              <line
                x1={xScale(activeX)}
                y1={plotTop}
                x2={xScale(activeX)}
                y2={plotBottom}
                stroke={t.value}
                strokeWidth={0.8}
                opacity={0.6}
              />
              {readings.map((point, i) =>
                point ? (
                  <circle
                    key={i}
                    cx={xScale(point.x)}
                    cy={yScale(point.y)}
                    r={3}
                    fill={curves[i].color}
                    stroke={t.panelBg}
                    strokeWidth={1}
                  />
                ) : null,
              )}
            </g>
          ) : null}
        </SvgChartFrame>
      </div>
      <div
        aria-live={own !== null ? "polite" : "off"}
        style={{ minHeight: 16, color: t.value, fontSize: 11, margin: "2px 0 4px" }}
      >
        {typeof activeX === "number"
          ? `${xFormat(activeX)} — ${lenses
              .map((lens) => {
                const values = curves.flatMap((curve, i) => {
                  if (curve.lens !== lens) return [];
                  const point = readings[i];
                  if (!point) return [`${curve.series.label} —`];
                  /* A curve sampled elsewhere says where its value was read, not just what it is. */
                  const elsewhere = Math.abs(point.x - activeX) > 1e-6 * (maxX - minX);
                  const value = `${curve.series.label} ${yFormat(point.y)}`;
                  return [elsewhere ? msg("compare.chart.valueAt", { value, position: xFormat(point.x) }) : value];
                });
                return `${lens.side.toUpperCase()}: ${values.join(" · ")}`;
              })
              .join(" | ")}`
          : null}
      </div>
      <figcaption style={{ color: t.muted, fontSize: 11, display: "flex", flexWrap: "wrap", gap: "4px 12px" }}>
        {lenses.map((lens) => (
          <LegendItem
            key={lens.side}
            t={t}
            color={t.compareSeries[lens.side === "a" ? 0 : 1]}
            marker={lens.side === "a" ? "circle" : "square"}
            label={`${lens.side.toUpperCase()} · ${lens.name}`}
          />
        ))}
        {seriesLabels.length > 1
          ? seriesLabels.map((series) => (
              <LegendItem
                key={series.key}
                t={t}
                color={t.value}
                dash={DASHES[series.i % DASHES.length]}
                label={series.label}
              />
            ))
          : null}
        {caption ? <span>{caption}</span> : null}
      </figcaption>
    </figure>
  );
}

/** Each curve's end carries its lens, and its series when a lens draws more than one, nudged apart to stay legible. */
function endLabels(
  curves: ReadonlyArray<{
    lens: ComparisonLineLens;
    series: ComparisonLineSeries;
    drawn: Array<{ x: number; y: number }>;
  }>,
  named: boolean,
  xScale: (v: number) => number,
  yScale: (v: number) => number,
  top: number,
  bottom: number,
) {
  const labels = curves.flatMap(({ lens, series, drawn }) => {
    const last = drawn.at(-1);
    const side = lens.side.toUpperCase();
    return last
      ? [
          {
            key: `${lens.side}/${series.key}`,
            text: named ? `${series.endLabel ?? series.label} ${side}` : side,
            x: xScale(last.x) + 5,
            y: yScale(last.y),
          },
        ]
      : [];
  });
  labels.sort((a, b) => a.y - b.y);
  for (let i = 1; i < labels.length; i++) labels[i].y = Math.max(labels[i].y, labels[i - 1].y + 9);
  const overflow = (labels.at(-1)?.y ?? 0) - bottom;
  if (overflow > 0) labels.forEach((label) => (label.y = Math.max(top, label.y - overflow)));
  return labels;
}
