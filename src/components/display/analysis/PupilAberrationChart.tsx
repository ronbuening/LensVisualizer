/**
 * PupilAberrationChart — SVG line chart showing entrance-pupil (EP) and exit-pupil (XP)
 * z-position shifts versus field angle.  Both curves are plotted on a shared symmetric
 * axis so the relative magnitudes are directly comparable.
 */

import type { Theme } from "../../../types/theme.js";
import type { BothPupilAberrationProfiles } from "../../../optics/analysis.js";
import { ChartLegend, SvgChartFrame } from "./charts/SvgChartFrame.js";
import {
  angleTicks,
  createPlotArea,
  distinctTickFormatter,
  formatShiftTick,
  gapPath,
  linearScale,
  niceTicks,
  svgPath,
  symmetricDomain,
} from "./charts/chartMath.js";
import { AnalysisEmptyState } from "./analysisUi.js";
import { msg } from "../../../i18n/viewerMsg.js";

interface PupilAberrationChartProps {
  profiles: BothPupilAberrationProfiles;
  obstructedStop: boolean;
  t: Theme;
  width?: number;
  height?: number;
}

export default function PupilAberrationChart({
  profiles,
  obstructedStop,
  t,
  width = 320,
  height = 220,
}: PupilAberrationChartProps) {
  const { ep, xp, halfFieldDeg, maxAbsEpShiftMm, maxAbsXpShiftMm } = profiles;

  if (ep.samples.length < 2) {
    return <AnalysisEmptyState t={t}>{msg("vignetting.pupils.noData")}</AnalysisEmptyState>;
  }

  const area = createPlotArea(width, height);
  const { margin, plotW, plotH } = area;

  /* ── Axis ranges ── */
  const telecentricXP = maxAbsXpShiftMm !== null && !isFinite(xp.paraxialXpZRelLastSurf);
  const rawMax = Math.max(maxAbsEpShiftMm, telecentricXP ? 0 : (maxAbsXpShiftMm ?? 0));
  const [yMin, yMax] = symmetricDomain(rawMax, 1.2, 0.01);

  /* ── Scale helpers ── */
  const xScale = linearScale(0, halfFieldDeg, margin.left, margin.left + plotW);
  const yScale = linearScale(yMin, yMax, margin.top + plotH, margin.top);

  /* ── Curve paths ── */
  const epPath = svgPath(
    ep.samples,
    (s) => xScale(s.fieldDeg),
    (s) => yScale(s.epShiftMm),
  );
  const xpPath = obstructedStop
    ? gapPath(
        xp.samples.map((s) => (s.xpShiftMm === null ? null : { x: s.fieldDeg, y: s.xpShiftMm })),
        xScale,
        yScale,
      )
    : svgPath(
        xp.samples,
        (s) => xScale(s.fieldDeg),
        (s) => yScale(s.xpShiftMm!),
      );
  const xpDot = (s: (typeof xp.samples)[number], i: number) => (
    <circle
      key={`xp-${i}`}
      cx={xScale(s.fieldDeg)}
      cy={yScale(s.xpShiftMm!)}
      r={2}
      fill={t.chartSeries[1]}
      opacity={0.8}
    />
  );

  /* ── Axis tick values ── */
  const yTicks = niceTicks(yMin, yMax, 6, [0.1, 0.2, 0.25, 0.5, 1, 2, 5, 10]);
  const yTickLabel = distinctTickFormatter(yTicks, (yTicks[1] ?? 0) - (yTicks[0] ?? 0), formatShiftTick);
  const xTicks = angleTicks(halfFieldDeg);
  const xInterval = xTicks[1] ?? 0;
  const xPrecision = xInterval > 0 ? Math.max(0, -Math.floor(Math.log10(xInterval))) : 0;

  /* ── Legend layout ── */
  const legendX = margin.left + plotW - 4;
  const legendY = margin.top + 8;

  return (
    <SvgChartFrame
      area={area}
      t={t}
      xTicks={xTicks}
      yTicks={yTicks}
      xScale={xScale}
      yScale={yScale}
      xTickLabel={(tick) => `${Number(tick.toFixed(xPrecision))}°`}
      yTickLabel={yTickLabel}
      xLabel={msg("charts.fieldAngle")}
      yLabel={msg("vignetting.pupils.yAxis")}
      referenceLines={[{ value: 0, opacity: 0.5 }]}
    >
      {/* ── EP shift curve (solid) ── */}
      <path d={epPath} fill="none" stroke={t.chartSeries[0]} strokeWidth={1.5} strokeLinejoin="round" />

      {/* ── XP shift curve (dashed) ── */}
      {!telecentricXP && xpPath && (
        <path
          d={xpPath}
          fill="none"
          stroke={t.chartSeries[1]}
          strokeWidth={1.5}
          strokeLinejoin="round"
          strokeDasharray="4,3"
        />
      )}

      {/* ── Sample dots — EP ── */}
      {ep.samples.map((s, i) => (
        <circle
          key={`ep-${i}`}
          cx={xScale(s.fieldDeg)}
          cy={yScale(s.epShiftMm)}
          r={2}
          fill={t.chartSeries[0]}
          opacity={0.8}
        />
      ))}

      {/* ── Sample dots — XP ── */}
      {!telecentricXP && xp.samples.map(obstructedStop ? (s, i) => (s.xpShiftMm === null ? null : xpDot(s, i)) : xpDot)}

      {/* ── Telecentric note ── */}
      {telecentricXP && (
        <text
          x={margin.left + plotW - 4}
          y={yScale(0) - 6}
          textAnchor="end"
          fill={t.muted}
          fontSize={7.5}
          fontFamily="inherit"
        >
          {msg("vignetting.pupils.xpTelecentric")}
        </text>
      )}

      {/* ── Legend ── */}
      <ChartLegend
        x={legendX}
        y={legendY}
        t={t}
        items={[
          { label: msg("vignetting.pupils.epShift"), color: t.chartSeries[0] },
          { label: msg("vignetting.pupils.xpShift"), color: t.chartSeries[1], dasharray: "4,3" },
        ]}
      />
    </SvgChartFrame>
  );
}
