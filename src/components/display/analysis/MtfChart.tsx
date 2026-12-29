/**
 * MTF against image height, spatial frequency, aperture or zoom focal length.
 *
 * Each frequency keeps a fixed color slot, so hiding one never repaints the others. Sagittal
 * curves are solid and tangential (meridional) curves dashed, as on manufacturer charts; direct
 * end labels and marker shapes keep series identifiable without relying on color alone. A
 * crosshair (pointer or arrow keys) reads exact values, and an optional comparison result, such
 * as the lens at f/8, is drawn in the same slots with thin lines.
 */
import { useId, useState, type Ref } from "react";
import type { MtfSweepSample, MtfFieldResult, MtfResult } from "../../../types/mtf.js";
import type { Theme } from "../../../types/theme.js";
import { sentences } from "../../../i18n/lists.js";
import type { MessageKey } from "../../../i18n/types.js";
import { msg } from "../../../i18n/viewerMsg.js";
import {
  type MtfChartFrequency,
  type MtfChartView,
  type MtfFrequencyField,
  type MtfPixelPitch,
} from "../../../utils/state/mtfPreferences.js";
import {
  MTF_DIFFRACTION_LIMIT_LABEL,
  MTF_NYQUIST_NOTE,
  mtfFieldStatusLabel,
  mtfSweepX,
  mtfNyquistLabel,
  mtfStableThroughLabel,
  resolveMtfFrequencyField,
} from "./mtf/mtfPresentation.js";
import { mtfNotesText } from "./mtf/mtfNoteText.js";
import {
  endLabels,
  fieldHeight,
  fieldSeries,
  frequencyMarkerPoints,
  frequencySeries,
  mtfChartDomain,
  sortedFields,
  sweepSeries,
  type MarkerShape,
  type MtfSeries,
} from "./mtf/mtfChartSeries.js";
import {
  COMPARISON_OPACITY,
  DIM_OPACITY,
  LegendItem,
  Marker,
  ProvisionalCurves,
  TANGENTIAL_DASH,
} from "./mtf/MtfChartMarks.js";
import { STATION_COORDINATE_TOLERANCE } from "../../../optics/publishedStations.js";
import { formatFNumber } from "../../../optics/optics.js";
import { graphemes, textWidth, wrap } from "../../../utils/svgExport.js";
import { SvgChartFrame } from "./charts/SvgChartFrame.js";
import { useChartCrosshair } from "./charts/useChartCrosshair.js";
import { formatAnnulusCoverage } from "./vignettingCoverage.js";
import {
  createPlotArea,
  gapPath,
  linearScale,
  niceTicks,
  type ChartDomain,
  type ChartPoint,
} from "./charts/chartMath.js";

interface MtfChartProps {
  result: MtfResult;
  view: MtfChartView;
  sweepSamples?: readonly MtfSweepSample[];
  sweepFields?: readonly number[];
  sweepCaption?: string;
  currentZoomT?: number;
  /** Frequencies drawn in the image-height view. */
  frequencies: readonly MtfChartFrequency[];
  t: Theme;
  /** Dim curves that belong to an earlier request while a new one starts. */
  stale?: boolean;
  /** Second result drawn with thin lines in the same color slots, e.g. the lens stopped down to f/8. */
  comparison?: MtfResult | null;
  comparisonLabel?: string;
  /** Explicitly requested numerical estimates; never implied by a plotted line. */
  diagnostic?: boolean;
  /** Include field status and numerical stability in the crosshair readout. */
  advanced?: boolean;
  diffractionLimit?: boolean;
  frequencyField?: MtfFrequencyField;
  labelActualField?: boolean;
  obstructedStop?: boolean;
  pixelPitchUm?: MtfPixelPitch | null;
  /** Export adapters snapshot the rendered SVG and legend without rebuilding chart series. */
  exportRef?: Ref<HTMLElement>;
  /** Axis range shared with a chart beside this one; the chart's own range when omitted. */
  domain?: ChartDomain | null;
  /** Crosshair position reported by a chart beside this one, in this chart's x units. */
  crosshairX?: number | null;
  /** Reports this chart's own crosshair position, null when the pointer or focus leaves. */
  onCrosshairChange?: (x: number | null) => void;
}

/** Markers stay readable up to this many fields (5 % steps). */
const MAX_MARKED_FIELDS = 21;
const HATCH_LINE_HEIGHT = 10;
// A 7.5px monospace column plus a small allowance for font variation.
const HATCH_COLUMN_WIDTH = 4.65;

const VIEW_NAME: Record<MtfChartView, string> = {
  field: msg("mtf.overField"),
  frequency: msg("mtf.overFrequency"),
  aperture: msg("mtf.overAperture"),
  zoom: msg("mtf.overZoom"),
};
const AXIS_LABEL: Record<MtfChartView, string> = {
  field: msg("mtf.axis.field"),
  frequency: msg("mtf.axis.frequency"),
  aperture: msg("mtf.axis.aperture"),
  zoom: msg("mtf.axis.zoom"),
};
/** Legend entry of a series, naming its marker. */
const MARKER_LEGEND = {
  circle: "mtf.marker.circle",
  square: "mtf.marker.square",
  triangle: "mtf.marker.triangle",
  diamond: "mtf.marker.diamond",
  cross: "mtf.marker.cross",
} as const satisfies Record<MarkerShape, MessageKey>;

interface LimitCurvesProps {
  series: readonly MtfSeries[];
  xScale: (value: number) => number;
  yScale: (value: number) => number;
  markSamples?: boolean;
}

export default function MtfChart({
  result,
  view,
  frequencies,
  sweepSamples = [],
  sweepFields = [],
  sweepCaption,
  currentZoomT,
  t,
  stale = false,
  comparison = null,
  comparisonLabel = msg("mtf.comparison"),
  diagnostic = false,
  advanced = false,
  diffractionLimit = false,
  frequencyField = "overview",
  labelActualField = false,
  obstructedStop = false,
  pixelPitchUm = null,
  exportRef,
  domain = null,
  crosshairX = null,
  onCrosshairChange,
}: MtfChartProps) {
  // useId output contains characters that are not valid in url(#…) references.
  const patternId = `mtf-hatch-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const area = createPlotArea(380, 245, { top: 16, right: 30, bottom: 36, left: 40 });
  const plotLeft = area.margin.left;
  const plotRight = plotLeft + area.plotW;
  const plotTop = area.margin.top;
  const plotBottom = plotTop + area.plotH;
  const isSweep = view === "aperture" || view === "zoom";
  const ownDomain = mtfChartDomain(result, view, sweepSamples);
  /** This lens's own extent; a shared axis may run further. */
  const ownMaxX = ownDomain?.max ?? 1;
  const sensor = view === "field" ? result.support.shiftedSensor : undefined;
  // Only share a shaded region or cropped axis with an overlay on the same image plane.
  const samePlane = !comparison || comparison.focus?.appliedShiftMm === result.focus?.appliedShiftMm;
  const span = sensor && samePlane ? result.tiltedScan?.targetSpan : undefined;
  const [fitTarget, setFitTarget] = useState<boolean | null>(null);
  const canFit = !!span && !domain && !onCrosshairChange;
  // Start zoomed in when the real subject covers less than a tenth of the sensor.
  const narrow = span && span.max - span.min < 0.2 * ownMaxX;
  const fitted = canFit && (fitTarget ?? narrow);
  const chartFields = (source: MtfResult) => {
    const sorted = sortedFields(source);
    if (!fitted) return sorted;
    return sorted.filter(({ sensorHeightMm: y }) => y !== undefined && y >= span.min - 1e-9 && y <= span.max + 1e-9);
  };
  const fields = chartFields(result);
  const minX = fitted ? span.min : isSweep ? 0 : (domain?.min ?? ownDomain?.min ?? 0);
  const axis = result.tiltedScan?.axisHeightMm ?? -(sensor?.shiftMm ?? 0);
  const maxX = fitted ? span.max : isSweep ? ownMaxX : (domain?.max ?? ownMaxX);
  const tickDigits = fitted ? Math.max(2, Math.ceil(-Math.log10((maxX - minX) / 4))) : 1;
  const digits = Math.max(2, tickDigits);
  const sensorTicks = fitted
    ? Array.from({ length: 5 }, (_, i) => minX + (i / 4) * (maxX - minX))
    : [minX, minX / 2, 0, maxX / 2, maxX];
  const sweepDomain = isSweep ? (domain ?? ownDomain) : null;
  const apertureStart = sweepDomain?.min ?? 1;
  const apertureEnd = sweepDomain?.max ?? apertureStart;
  // Equal distances represent equal exposure stops: x = log2(N).
  const apertureScale = linearScale(
    Math.log2(apertureStart),
    Math.log2(apertureEnd > apertureStart ? apertureEnd : apertureStart * Math.SQRT2),
    plotLeft,
    plotRight,
  );
  const xScale = isSweep
    ? (value: number) => apertureScale(Math.log2(value))
    : linearScale(minX, maxX, plotLeft, plotRight);
  const yScale = linearScale(0, 1, plotBottom, plotTop);
  const selectedField = resolveMtfFrequencyField(result, frequencyField);
  const buildSeries = (source: MtfResult, limit = false) =>
    view === "frequency"
      ? frequencySeries(sortedFields(source), source, t, diagnostic, selectedField, limit, labelActualField)
      : fieldSeries(chartFields(source), source, frequencies, t, diagnostic, limit);
  const series = isSweep
    ? sweepSeries(sweepSamples, sweepFields, frequencies, t, diagnostic, false)
    : buildSeries(result);
  const compared = !isSweep && comparison ? buildSeries(comparison) : [];
  const limits =
    diffractionLimit && result.method === "diffraction"
      ? isSweep
        ? sweepSeries(sweepSamples, sweepFields, frequencies, t, diagnostic, true)
        : buildSeries(result, true)
      : [];
  const comparedLimits =
    !isSweep && diffractionLimit && comparison?.method === "diffraction" ? buildSeries(comparison, true) : [];
  const nyquist = view === "frequency" && pixelPitchUm !== null ? 500 / pixelPitchUm : null;
  const nyquistLabel = nyquist !== null ? mtfNyquistLabel(pixelPitchUm!) : null;
  // x of every sample the crosshair can visit, aligned with the series value arrays.
  const samples = isSweep
    ? sweepSamples.map(mtfSweepX)
    : view === "frequency"
      ? result.frequenciesPerMm
      : fields.map((f) => fieldHeight(f));
  const edge = view === "field" ? result.geometry?.modeledEdgeHeightMm : undefined;
  const noRealTarget =
    sensor &&
    samePlane &&
    result.support.tilt?.mode === "scheimpflug" &&
    fields.length > 0 &&
    fields.every((field) => field.message.some((note) => note.code === "target-unreachable"));
  const virtual = !!noRealTarget || (!!span && !fitted);
  let outside: number[][] = [];
  if (sensor && noRealTarget) outside = [[-sensor.halfHeightMm, sensor.halfHeightMm]];
  else if (sensor && span && !fitted) {
    if (span.min > -sensor.halfHeightMm) outside.push([-sensor.halfHeightMm, span.min]);
    if (span.max < sensor.halfHeightMm) outside.push([span.max, sensor.halfHeightMm]);
  } else if (edge !== undefined) {
    outside = [
      [ownDomain?.min ?? 0, Math.min(ownMaxX, axis - edge)],
      [Math.max(ownDomain?.min ?? 0, axis + edge), ownMaxX],
    ].filter(([from, to]) => to - from > 1e-6);
  }
  const hatched = outside.length > 0;
  const hatchLabel = msg(virtual ? "mtf.target.virtual" : "mtf.outside");
  // Keep the full wording in the legend even when the strip is too narrow for a word.
  const hatchBands = outside.map(([from, to]) => {
    const x = xScale(from);
    const width = xScale(to) - x;
    const columns = Math.floor((width - 4) / HATCH_COLUMN_WIDTH);
    const lines = width < 44 ? [] : virtual ? wrap(hatchLabel, columns, 0) : [hatchLabel];
    return { x, width, labelX: x + width / 2, lines };
  });
  const axisX = sensor && axis >= minX && axis <= maxX ? xScale(axis) : null;
  // Anchor by place in the visible range: a zoomed chart puts the lens axis on its edge.
  const axisPlace = (axis - minX) / (maxX - minX);
  const axisAnchor = axisPlace < 0.25 ? "start" : axisPlace > 0.75 ? "end" : "middle";
  // Leave the dashed line uninterrupted unless it would cross the label.
  const axisLabel =
    axisX === null
      ? undefined
      : hatchBands.find(({ labelX, lines }) =>
          lines.some((line) => Math.abs(labelX - axisX) < (textWidth(graphemes(line)) * HATCH_COLUMN_WIDTH) / 2 + 2),
        );
  let annularEdgeNote: string | null = null;
  if (hatched && result.geometry?.annularPlateScaleMm !== undefined) {
    const last = fields.findLast((_, i) =>
      series.some((curve) => curve.sagittalPoints[i] || curve.tangentialPoints[i]),
    );
    annularEdgeNote = formatAnnulusCoverage({
      lastMeasuredSampleDeg: last?.fieldAngleDeg ?? null,
      completePairLimitDeg: result.geometry.modeledEdgeAngleDeg,
    });
  }
  const hatchReason =
    edge === undefined
      ? msg("mtf.target.unreachable")
      : (annularEdgeNote ??
        msg(obstructedStop ? "mtf.outsideAnnulus" : "mtf.outsideAperture", { edge: edge.toFixed(1) }));
  const marked = view !== "field" || fields.length <= MAX_MARKED_FIELDS + (span ? 4 : 0);
  const pending =
    fields.some((field) => field.status === "pending") ||
    comparison?.fields.some((field) => field.status === "pending");
  const labels = view === "field" ? endLabels(series, xScale, yScale, plotTop, plotBottom) : [];
  const {
    active,
    own: ownActive,
    handlers,
  } = useChartCrosshair({
    samples,
    area,
    // Sweeps are spaced by log2(N), so the nearest station is found on the drawn scale.
    locate: (fraction) => (isSweep ? plotLeft + fraction * (plotRight - plotLeft) : minX + fraction * (maxX - minX)),
    position: isSweep ? xScale : undefined,
    linkedX: crosshairX,
    onChange: onCrosshairChange,
  });
  const activeX = active !== null ? samples[active] : null;
  return (
    <figure ref={exportRef} style={{ margin: "12px 0" }} aria-label={sensor ? msg("mtf.overSensor") : VIEW_NAME[view]}>
      {span ? (
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", fontSize: 11 }}>
          <span>
            {msg("mtf.target.span", {
              min: span.min.toFixed(digits).replace("-", "−"),
              max: span.max.toFixed(digits).replace("-", "−"),
            })}
          </span>
          {canFit ? (
            <button
              type="button"
              style={{
                background: "none",
                border: `1px solid ${t.panelBorder}`,
                borderRadius: 4,
                color: t.value,
                cursor: "pointer",
                font: "inherit",
                padding: "2px 8px",
              }}
              onClick={() => setFitTarget(!fitted)}
            >
              {msg(fitted ? "mtf.target.full" : "mtf.target.fit")}
            </button>
          ) : null}
        </div>
      ) : noRealTarget ? (
        <p style={{ fontSize: 11 }}>{msg("mtf.target.none")}</p>
      ) : null}
      <div
        tabIndex={0}
        role="group"
        aria-label={msg("mtf.chartValues")}
        {...handlers}
        style={{ outlineOffset: 2, touchAction: "pan-y" }}
      >
        <SvgChartFrame
          area={area}
          t={t}
          xTicks={isSweep ? sweepSamples.map(mtfSweepX) : sensor ? sensorTicks : niceTicks(minX, maxX, 5)}
          yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
          xScale={xScale}
          yScale={yScale}
          xTickLabel={(v) =>
            view === "aperture"
              ? formatFNumber(v)
              : view === "zoom"
                ? String(v)
                : Number.isInteger(v)
                  ? String(v)
                  : v.toFixed(tickDigits)
          }
          yTickLabel={(v) => v.toFixed(1)}
          xLabel={sensor ? msg("mtf.axis.sensor") : AXIS_LABEL[view]}
          yLabel="MTF"
        >
          {view === "zoom"
            ? sweepSamples
                .filter(
                  (s) => currentZoomT !== undefined && Math.abs(s.zoomT! - currentZoomT) < STATION_COORDINATE_TOLERANCE,
                )
                .map((sample) => (
                  <g key={sample.zoomT} data-testid="mtf-current-zoom">
                    <path d={`M${xScale(mtfSweepX(sample)) - 4},${plotBottom + 3}l8,0l-4,5Z`} fill={t.value} />
                    <title>{msg("mtf.currentZoom", { focal: mtfSweepX(sample) })}</title>
                  </g>
                ))
            : null}
          {hatched ? (
            <g>
              <defs>
                <pattern
                  id={patternId}
                  width={6}
                  height={6}
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(45)"
                >
                  <line x1={0} y1={0} x2={0} y2={6} stroke={t.muted} strokeWidth={1} opacity={0.45} />
                </pattern>
              </defs>
              {hatchBands.map(({ x, width, labelX, lines }) => (
                <g key={x}>
                  <rect x={x} y={plotTop} width={width} height={area.plotH} fill={`url(#${patternId})`}>
                    <title>{hatchReason}</title>
                  </rect>
                  {lines.length ? (
                    <text
                      aria-label={hatchLabel}
                      textAnchor="middle"
                      fill={t.muted}
                      stroke={t.panelBg}
                      strokeWidth={2}
                      paintOrder="stroke"
                      fontSize={7.5}
                      fontFamily="inherit"
                    >
                      {lines.map((line, i) => (
                        <tspan key={i} x={labelX} y={plotTop + (i + 1) * HATCH_LINE_HEIGHT}>
                          {line}
                        </tspan>
                      ))}
                    </text>
                  ) : null}
                </g>
              ))}
            </g>
          ) : null}
          {axisX !== null ? (
            <g>
              <line
                x1={axisX}
                x2={axisX}
                y1={plotTop + (axisLabel ? axisLabel.lines.length * HATCH_LINE_HEIGHT + 5 : 0)}
                y2={plotBottom}
                stroke={t.muted}
                strokeDasharray="2,3"
              />
              <text x={axisX} y={plotTop - 5} fontSize={8} textAnchor={axisAnchor} fill={t.muted}>
                {msg("mtf.axisMark")}
              </text>
            </g>
          ) : null}
          {nyquist !== null ? (
            <g aria-hidden="true" data-testid="mtf-nyquist">
              {nyquist <= maxX ? (
                <line
                  x1={xScale(nyquist)}
                  x2={xScale(nyquist)}
                  y1={plotTop}
                  y2={plotBottom}
                  stroke={t.muted}
                  strokeWidth={1}
                  strokeDasharray="3,3"
                />
              ) : null}
              <text
                x={xScale(Math.min(nyquist, maxX))}
                y={plotTop + 10}
                textAnchor="end"
                fill={t.muted}
                fontSize={8}
                fontFamily="inherit"
              >
                {`${nyquistLabel}${nyquist > maxX ? " →" : ""}`}
              </text>
            </g>
          ) : null}
          <g opacity={stale ? 0.45 : 1}>
            {limits.length ? (
              <LimitCurves series={limits} xScale={xScale} yScale={yScale} markSamples={isSweep} />
            ) : null}
            {comparedLimits.length ? (
              <g opacity={COMPARISON_OPACITY}>
                <LimitCurves series={comparedLimits} xScale={xScale} yScale={yScale} />
              </g>
            ) : null}
            {compared.map((s) => (
              <g key={`compare-${s.key}`} opacity={COMPARISON_OPACITY}>
                <path d={gapPath(s.sagittalPoints, xScale, yScale)} fill="none" stroke={s.color} strokeWidth={1.1} />
                <path
                  d={gapPath(s.tangentialPoints, xScale, yScale)}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={1.1}
                  strokeDasharray={TANGENTIAL_DASH}
                />
                <ProvisionalCurves series={s} xScale={xScale} yScale={yScale} strokeWidth={1.1} />
                {s.sagittalDim ? (
                  <g opacity={DIM_OPACITY}>
                    <path d={gapPath(s.sagittalDim, xScale, yScale)} fill="none" stroke={s.color} strokeWidth={1.1} />
                    <path
                      d={gapPath(s.tangentialDim ?? [], xScale, yScale)}
                      fill="none"
                      stroke={s.color}
                      strokeWidth={1.1}
                      strokeDasharray={TANGENTIAL_DASH}
                    />
                  </g>
                ) : null}
              </g>
            ))}
            {series.map((s) => (
              <g key={s.key}>
                <path d={gapPath(s.sagittalPoints, xScale, yScale)} fill="none" stroke={s.color} strokeWidth={2} />
                <path
                  d={gapPath(s.tangentialPoints, xScale, yScale)}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={2}
                  strokeDasharray={TANGENTIAL_DASH}
                />
                <ProvisionalCurves series={s} xScale={xScale} yScale={yScale} strokeWidth={2} />
                {s.sagittalDim ? (
                  <g opacity={DIM_OPACITY}>
                    <path d={gapPath(s.sagittalDim, xScale, yScale)} fill="none" stroke={s.color} strokeWidth={2} />
                    <path
                      d={gapPath(s.tangentialDim ?? [], xScale, yScale)}
                      fill="none"
                      stroke={s.color}
                      strokeWidth={2}
                      strokeDasharray={TANGENTIAL_DASH}
                    />
                  </g>
                ) : null}
                {view !== "field" && s.marker ? (
                  <g
                    data-testid={isSweep ? `mtf-${view}-markers` : "mtf-frequency-markers"}
                    data-field={view === "frequency" && labelActualField ? s.label.split(" · ")[0] : s.key}
                  >
                    {[s.sagittalPoints, s.tangentialPoints, s.sagittalDim ?? [], s.tangentialDim ?? []].map(
                      (points, axis) => (
                        <g key={axis} opacity={axis >= 2 ? DIM_OPACITY : 1}>
                          {(isSweep
                            ? points.filter((point): point is NonNullable<ChartPoint> => !!point)
                            : frequencyMarkerPoints(points)
                          ).map((point, i) => (
                            <Marker
                              key={i}
                              shape={s.marker!}
                              x={xScale(point.x)}
                              y={yScale(point.y)}
                              color={s.color}
                              ring={t.panelBg}
                            />
                          ))}
                        </g>
                      ),
                    )}
                  </g>
                ) : null}
                {view === "field" && marked && s.marker
                  ? [...s.sagittalPoints, ...s.tangentialPoints].map((point, i) =>
                      point ? (
                        <Marker
                          key={i}
                          shape={s.marker!}
                          x={xScale(point.x)}
                          y={yScale(point.y)}
                          color={s.color}
                          ring={t.panelBg}
                        />
                      ) : null,
                    )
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
          </g>
          {activeX !== null && activeX !== undefined ? (
            <g pointerEvents="none" data-testid="mtf-crosshair">
              <line
                x1={xScale(activeX)}
                y1={plotTop}
                x2={xScale(activeX)}
                y2={plotBottom}
                stroke={t.value}
                strokeWidth={0.8}
                opacity={0.6}
              />
              {series.flatMap((s) =>
                (["sagittal", "tangential"] as const).map((axis) => {
                  const value = s[axis][active!];
                  return typeof value === "number" ? (
                    <circle
                      key={`${s.key}-${axis}`}
                      cx={xScale(activeX)}
                      cy={yScale(value)}
                      r={3}
                      fill={axis === "sagittal" ? s.color : t.panelBg}
                      stroke={s.color}
                      strokeWidth={1.4}
                    />
                  ) : null;
                }),
              )}
            </g>
          ) : null}
        </SvgChartFrame>
      </div>
      {/* A crosshair driven from the chart beside this one is not announced a second time. */}
      <div
        aria-live={ownActive === null && crosshairX !== null ? "off" : "polite"}
        style={{ minHeight: 16, color: t.value, fontSize: 11, margin: "2px 0 4px" }}
      >
        {active !== null
          ? readout(
              view,
              samples[active],
              active,
              series,
              compared,
              comparisonLabel,
              fields[active],
              view === "field" && comparison ? fieldHeight(chartFields(comparison)[active]) : null,
              diagnostic,
              limits,
              comparedLimits,
              advanced,
            )
          : null}
      </div>
      <figcaption style={{ color: t.muted, fontSize: 11, display: "flex", flexWrap: "wrap", gap: "4px 12px" }}>
        {isSweep && sweepCaption ? <span>{sweepCaption}</span> : null}
        {series.map((s) => (
          <LegendItem
            key={s.key}
            t={t}
            color={s.color}
            marker={marked ? s.marker : undefined}
            label={view !== "field" && s.marker ? msg(MARKER_LEGEND[s.marker], { label: s.label }) : s.label}
          />
        ))}
        <LegendItem t={t} color={t.value} label={msg("mtf.sagittal")} />
        <LegendItem t={t} color={t.value} dash={TANGENTIAL_DASH} label={msg("mtf.tangential")} />
        {!isSweep && comparison ? (
          <LegendItem t={t} color={t.value} thin label={msg("mtf.thinLines", { label: comparisonLabel })} />
        ) : null}
        {limits.length || comparedLimits.length ? (
          <>
            <span>{MTF_DIFFRACTION_LIMIT_LABEL}</span>
            <LegendItem t={t} color={t.muted} thin dash="1,3" label={msg("mtf.limitS")} />
            <LegendItem t={t} color={t.muted} thin dash="5,3,1,3" label={msg("mtf.limitT")} />
          </>
        ) : null}
        {nyquistLabel ? (
          <span role="status">
            {sentences([
              msg("charts.sentence", {
                text: nyquist! > maxX ? msg("mtf.nyquistBeyond", { label: nyquistLabel }) : nyquistLabel,
              }),
              MTF_NYQUIST_NOTE,
            ])}
          </span>
        ) : null}
        {hatched ? <LegendItem t={t} color={t.muted} hatch label={hatchLabel} /> : null}
        {view === "frequency" && diagnostic ? <span>{msg("mtf.faded")}</span> : null}
        {view === "field" && pending ? <span>{msg("mtf.bridged")}</span> : null}
        <span>{msg(diagnostic ? "mtf.diagnosticNote" : "mtf.gaps")}</span>
      </figcaption>
    </figure>
  );
}

/** Thin reference strokes retain S/T dash patterns; hollow markers keep isolated aperture samples visible. */
function LimitCurves({ series, xScale, yScale, markSamples = false }: LimitCurvesProps) {
  return (
    <g data-testid="mtf-diffraction-limit" opacity={0.55}>
      {series.map((s) => (
        <g key={s.key}>
          {([false, true] as const).map((dim) => (
            <g key={String(dim)} opacity={dim ? DIM_OPACITY : 1}>
              <path
                d={gapPath((dim ? s.sagittalDim : s.sagittalPoints) ?? [], xScale, yScale)}
                fill="none"
                stroke={s.color}
                strokeWidth={0.9}
                strokeDasharray="1,3"
              />
              <path
                d={gapPath((dim ? s.tangentialDim : s.tangentialPoints) ?? [], xScale, yScale)}
                fill="none"
                stroke={s.color}
                strokeWidth={0.9}
                strokeDasharray="5,3,1,3"
              />
            </g>
          ))}
          {markSamples && s.marker ? (
            <g data-testid="mtf-aperture-limit-markers">
              {[...s.sagittalPoints, ...s.tangentialPoints].map((point, i) =>
                point ? (
                  <Marker
                    key={i}
                    shape={s.marker!}
                    x={xScale(point.x)}
                    y={yScale(point.y)}
                    color={s.color}
                    ring="none"
                    hollow
                  />
                ) : null,
              )}
            </g>
          ) : null}
          <ProvisionalCurves series={s} xScale={xScale} yScale={yScale} strokeWidth={0.9} />
        </g>
      ))}
    </g>
  );
}

/** Crosshair text: every series' sagittal and tangential values at one sample. */
function readout(
  view: MtfChartView,
  x: number | null | undefined,
  index: number,
  series: readonly MtfSeries[],
  compared: readonly MtfSeries[],
  comparisonLabel: string,
  field: MtfFieldResult | undefined,
  comparisonHeight: number | null,
  diagnostic: boolean,
  limits: readonly MtfSeries[],
  comparedLimits: readonly MtfSeries[],
  advanced: boolean,
): string {
  if (typeof x !== "number" || !Number.isFinite(x)) return "";
  const at =
    view === "zoom"
      ? `${x} mm`
      : view === "aperture"
        ? `f/${formatFNumber(x)}`
        : view === "frequency"
          ? `${x} lp/mm`
          : field?.sensorHeightMm !== undefined && field.targetImageHeightMm !== null
            ? `${x.toFixed(2)} mm · ${msg("fieldMap.read.distance", { distance: field.targetImageHeightMm.toFixed(2) })}`
            : `${x.toFixed(2)} mm`;
  /** Name a position or a series, with its field's status in the advanced view. */
  const detailed = (name: string, field: MtfFieldResult | undefined) =>
    (advanced || field?.partialConvergence) && field
      ? msg("mtf.readout.detail", { at: name, status: mtfFieldStatusLabel(field), band: mtfStableThroughLabel(field) })
      : name;
  if (view === "field" && field && field.status !== "converged" && field.status !== "unconverged")
    return msg("mtf.readout.state", {
      at: detailed(at, field),
      state: field.status === "pending" ? msg("mtf.readout.calculating") : mtfNotesText(field.message),
    });
  const format = (s: MtfSeries, name = s.label) => {
    const sagittal = s.sagittal[index];
    const tangential = s.tangential[index];
    return typeof sagittal !== "number" || typeof tangential !== "number"
      ? `${name} —`
      : `${name} S ${sagittal.toFixed(3)} T ${tangential.toFixed(3)}`;
  };
  const formatAll = (list: readonly MtfSeries[]) => list.map((s) => format(s)).join(" · ");
  const main = series
    .map((s) => {
      if (view === "field") return format(s);
      if (view === "frequency") return format(s, detailed(s.label, s.field));
      const sampled = s.sampleFields?.[index];
      const height = fieldHeight(sampled);
      const position =
        view === "zoom" && sampled
          ? ` (${(sampled.fieldFraction * 100).toFixed(0)} %${height !== null ? ` · ${height.toFixed(3)} mm` : ""})`
          : "";
      return format(s, detailed(`${s.label}${position}`, sampled));
    })
    .join(" · ");
  const parts = [main];
  if (compared.length) {
    const values = formatAll(compared);
    parts.push(
      view !== "field"
        ? msg("mtf.readout.values", { label: comparisonLabel, values })
        : comparisonHeight === null
          ? msg("mtf.readout.valuesUnknown", { label: comparisonLabel, values })
          : msg("mtf.readout.valuesAt", { label: comparisonLabel, height: comparisonHeight.toFixed(2), values }),
    );
  }
  if (limits.length) parts.push(msg("mtf.readout.limit", { values: formatAll(limits) }));
  if (comparedLimits.length)
    parts.push(msg("mtf.readout.limitOf", { label: comparisonLabel, values: formatAll(comparedLimits) }));
  const position =
    view !== "field"
      ? at
      : advanced || field?.partialConvergence
        ? detailed(at, field)
        : field?.status === "unconverged"
          ? msg("mtf.readout.unconverged", { at })
          : at;
  return `${diagnostic ? msg("mtf.readout.diagnostic", { at: position }) : position} — ${parts.join(" · ")}`;
}
