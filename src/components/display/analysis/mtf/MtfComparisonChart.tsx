/**
 * MtfComparisonChart — both lenses' MTF on one set of axes.
 *
 * Color and marker shape identify the lens (A round, B square); solid and dashed lines are sagittal and tangential,
 * as on the single-lens chart. Each plot carries at most two series, the first drawn heavier, and further series get
 * a plot of their own. One crosshair runs through every plot and reads both lenses.
 */
import { useState } from "react";
import type { Theme } from "../../../../types/theme.js";
import { displayList } from "../../../../i18n/lists.js";
import { msg } from "../../../../i18n/viewerMsg.js";
import { createPlotArea, gapPath, linearScale, nearestSampleIndex, niceTicks } from "../charts/chartMath.js";
import { SvgChartFrame } from "../charts/SvgChartFrame.js";
import { useChartCrosshair } from "../charts/useChartCrosshair.js";
import { frequencyMarkerPoints } from "./mtfChartSeries.js";
import { DIM_OPACITY, LegendItem, Marker, ProvisionalCurves, TANGENTIAL_DASH } from "./MtfChartMarks.js";
import type { MtfOverlayCurve, MtfOverlayModel } from "./mtfOverlay.js";

interface MtfComparisonChartProps {
  model: MtfOverlayModel;
  t: Theme;
}

interface OverlayPlotProps extends MtfComparisonChartProps {
  keys: MtfOverlayModel["keys"];
  samples: readonly number[];
  linkedX: number | null;
  onCrosshairChange: (x: number | null) => void;
}

/** Two series stay legible by line weight; a third would not. */
const KEYS_PER_PLOT = 2;
const WEIGHTS = [2.2, 1.2];
/** Markers stay readable up to this many fields (5 % steps). */
const MAX_MARKED_FIELDS = 21;
const AREA = createPlotArea(560, 300, { top: 16, right: 52, bottom: 36, left: 40 });

const X_LABELS: Record<MtfOverlayModel["unit"], string> = {
  mm: msg("mtf.axis.field"),
  percent: msg("mtf.axis.fieldPercent"),
  lpmm: msg("mtf.axis.frequency"),
};

export default function MtfComparisonChart({ model, t }: MtfComparisonChartProps) {
  const [crosshair, setCrosshair] = useState<{ plot: number; x: number } | null>(null);
  const samples = [
    ...new Set(model.curves.flatMap((curve) => curve.samples.filter((x): x is number => x !== null))),
  ].sort((a, b) => a - b);
  const plots: Array<MtfOverlayModel["keys"]> = [];
  for (let i = 0; i < model.keys.length; i += KEYS_PER_PLOT) plots.push(model.keys.slice(i, i + KEYS_PER_PLOT));
  const heights = model.curves
    .map(({ lens, referenceHeightMm }) =>
      referenceHeightMm === null ? null : `${lens.side.toUpperCase()} ${referenceHeightMm.toFixed(1)} mm`,
    )
    .filter((text) => text !== null);

  return (
    <figure
      style={{ margin: "12px 0" }}
      aria-label={msg(model.view === "frequency" ? "mtf.bothOverFrequency" : "mtf.bothOverField")}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px" }}>
        {plots.map((keys, plot) => (
          <OverlayPlot
            key={keys.map(({ key }) => key).join("/")}
            model={model}
            t={t}
            keys={keys}
            samples={samples}
            linkedX={crosshair && crosshair.plot !== plot ? crosshair.x : null}
            onCrosshairChange={(x) =>
              setCrosshair((current) => (x === null ? (current?.plot === plot ? null : current) : { plot, x }))
            }
          />
        ))}
      </div>
      <div aria-live="polite" style={{ minHeight: 16, color: t.value, fontSize: 11, margin: "2px 0 4px" }}>
        {crosshair ? overlayReadout(model, crosshair.x) : null}
      </div>
      <figcaption style={{ color: t.muted, fontSize: 11, display: "flex", flexWrap: "wrap", gap: "4px 12px" }}>
        {model.curves.map(({ lens, color, marker }) => (
          <LegendItem
            key={lens.side}
            t={t}
            color={color}
            marker={marker}
            label={`${lens.side.toUpperCase()} · ${lens.name}`}
          />
        ))}
        <LegendItem t={t} color={t.value} label={msg("mtf.sagittal")} />
        <LegendItem t={t} color={t.value} dash={TANGENTIAL_DASH} label={msg("mtf.tangential")} />
        {model.unit === "percent" ? (
          <span>{msg("mtf.differentHeights", { heights: displayList(heights) })}</span>
        ) : null}
        <span>{msg("mtf.gaps")}</span>
      </figcaption>
    </figure>
  );
}

/** One plot: up to two series, each drawn for every lens. */
function OverlayPlot({ model, t, keys, samples, linkedX, onCrosshairChange }: OverlayPlotProps) {
  const plotLeft = AREA.margin.left;
  const plotRight = plotLeft + AREA.plotW;
  const plotTop = AREA.margin.top;
  const plotBottom = plotTop + AREA.plotH;
  const xScale = linearScale(0, model.maxX, plotLeft, plotRight);
  const yScale = linearScale(0, 1, plotBottom, plotTop);
  const { active, handlers } = useChartCrosshair({
    samples,
    area: AREA,
    locate: (fraction) => fraction * model.maxX,
    linkedX,
    onChange: onCrosshairChange,
  });
  const activeX = active === null ? null : samples[active];
  const drawn = keys.flatMap(({ key, label }, weight) =>
    model.curves.flatMap((curve) => {
      const series = curve.series.find((item) => item.key === key);
      return series ? [{ key, label, curve, series, strokeWidth: WEIGHTS[weight] }] : [];
    }),
  );
  const labels = endLabels(drawn, xScale, yScale, plotTop, plotBottom);
  const title = keys.map(({ label }, weight) =>
    keys.length > 1 ? msg(weight ? "mtf.lightLines" : "mtf.heavyLines", { label }) : label,
  );

  return (
    <div style={{ flex: "1 1 420px", minWidth: 0, maxWidth: AREA.width }}>
      <div style={{ color: t.value, fontSize: 11, fontWeight: 600 }}>{title.join(" · ")}</div>
      <div
        tabIndex={0}
        role="group"
        aria-label={
          keys.length > 1
            ? msg("mtf.chartValuesForTwo", { first: keys[0].label, second: keys[1].label })
            : msg("mtf.chartValuesFor", { series: keys[0].label })
        }
        {...handlers}
        style={{ outlineOffset: 2, touchAction: "pan-y" }}
      >
        <SvgChartFrame
          area={AREA}
          t={t}
          xTicks={niceTicks(0, model.maxX, 5)}
          yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
          xScale={xScale}
          yScale={yScale}
          xTickLabel={(v) => (Number.isInteger(v) ? String(v) : v.toFixed(1))}
          yTickLabel={(v) => v.toFixed(1)}
          xLabel={X_LABELS[model.unit]}
          yLabel="MTF"
        >
          {drawn.map(({ key, label, curve, series, strokeWidth }) => {
            const marked =
              model.view === "frequency"
                ? [...frequencyMarkerPoints(series.sagittalPoints), ...frequencyMarkerPoints(series.tangentialPoints)]
                : curve.samples.length <= MAX_MARKED_FIELDS
                  ? [...series.sagittalPoints, ...series.tangentialPoints]
                  : [];
            return (
              <g
                key={`${key}/${curve.lens.side}`}
                data-testid="mtf-overlay-curve"
                data-lens={curve.lens.side}
                data-series={model.view === "frequency" ? label : key}
                opacity={curve.lens.stale ? 0.45 : 1}
              >
                <path
                  d={gapPath(series.sagittalPoints, xScale, yScale)}
                  fill="none"
                  stroke={curve.color}
                  strokeWidth={strokeWidth}
                />
                <path
                  d={gapPath(series.tangentialPoints, xScale, yScale)}
                  fill="none"
                  stroke={curve.color}
                  strokeWidth={strokeWidth}
                  strokeDasharray={TANGENTIAL_DASH}
                />
                <ProvisionalCurves
                  series={{ ...series, color: curve.color }}
                  xScale={xScale}
                  yScale={yScale}
                  strokeWidth={strokeWidth}
                />
                {series.sagittalDim ? (
                  <g opacity={DIM_OPACITY}>
                    <path
                      d={gapPath(series.sagittalDim, xScale, yScale)}
                      fill="none"
                      stroke={curve.color}
                      strokeWidth={strokeWidth}
                    />
                    <path
                      d={gapPath(series.tangentialDim ?? [], xScale, yScale)}
                      fill="none"
                      stroke={curve.color}
                      strokeWidth={strokeWidth}
                      strokeDasharray={TANGENTIAL_DASH}
                    />
                  </g>
                ) : null}
                {marked.map((point, i) =>
                  point ? (
                    <Marker
                      key={i}
                      shape={curve.marker}
                      x={xScale(point.x)}
                      y={yScale(point.y)}
                      color={curve.color}
                      ring={t.panelBg}
                    />
                  ) : null,
                )}
              </g>
            );
          })}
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
            <g pointerEvents="none" data-testid="mtf-overlay-crosshair">
              <line
                x1={xScale(activeX)}
                y1={plotTop}
                x2={xScale(activeX)}
                y2={plotBottom}
                stroke={t.value}
                strokeWidth={0.8}
                opacity={0.6}
              />
              {drawn.flatMap(({ key, curve, series }) => {
                const index = nearestSampleIndex(curve.samples, activeX);
                const x = index === null ? null : curve.samples[index];
                if (index === null || typeof x !== "number") return [];
                return (["sagittal", "tangential"] as const).map((axis) => {
                  const value = series[axis][index];
                  return typeof value === "number" ? (
                    <circle
                      key={`${key}/${curve.lens.side}/${axis}`}
                      cx={xScale(x)}
                      cy={yScale(value)}
                      r={3}
                      fill={axis === "sagittal" ? curve.color : t.panelBg}
                      stroke={curve.color}
                      strokeWidth={1.4}
                    />
                  ) : null;
                });
              })}
            </g>
          ) : null}
        </SvgChartFrame>
      </div>
    </div>
  );
}

/** Each curve's end is labelled with its series and lens, nudged apart so labels never overlap. */
function endLabels(
  drawn: ReadonlyArray<{ key: string; curve: MtfOverlayCurve; series: MtfOverlayCurve["series"][number] }>,
  xScale: (v: number) => number,
  yScale: (v: number) => number,
  top: number,
  bottom: number,
) {
  const labels = drawn.flatMap(({ key, curve, series }) => {
    const last = [...series.sagittalPoints].reverse().find((point): point is { x: number; y: number } => !!point);
    const name = series.label.split(" ")[0];
    return last
      ? [
          {
            key: `${key}/${curve.lens.side}`,
            text: `${name} ${curve.lens.side.toUpperCase()}`,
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

/** Crosshair text: each lens's nearest sample, then every series' sagittal and tangential values there. */
function overlayReadout(model: MtfOverlayModel, x: number): string {
  const at =
    model.unit === "lpmm" ? `${x} lp/mm` : model.unit === "percent" ? `${x.toFixed(0)} %` : `${x.toFixed(2)} mm`;
  const lenses = model.curves.map((curve) => {
    const index = nearestSampleIndex(curve.samples, x);
    const name = curve.lens.side.toUpperCase();
    if (index === null) return `${name} —`;
    const height = model.view === "field" ? curve.heightsMm[index] : null;
    const readings = curve.series.map((series) => {
      const sagittal = series.sagittal[index];
      const tangential = series.tangential[index];
      const label = model.keys.find(({ key }) => key === series.key)?.label ?? series.label;
      return typeof sagittal === "number" && typeof tangential === "number"
        ? `${label} S ${sagittal.toFixed(3)} T ${tangential.toFixed(3)}`
        : `${label} —`;
    });
    const values = readings.join(" · ");
    return model.unit === "percent" && typeof height === "number"
      ? msg("mtf.readout.valuesAt", { label: name, height: height.toFixed(2), values })
      : msg("mtf.readout.values", { label: name, values });
  });
  return `${at} — ${lenses.join(" | ")}`;
}
