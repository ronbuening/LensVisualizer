/** Lens-group movement presentation samples the current request in a fixed camera frame. */

import usePreparedAnalysisState from "../analysis/usePreparedAnalysisState.js";
import { useMemo } from "react";
import {
  createAnalysisRequest,
  computeGroupMovementProfile,
  firstAvailableGroupMovementMode,
  isGroupMovementModeAvailable,
} from "../../../optics/analysis.js";
import type { GroupMovementPoint, GroupMovementProfile } from "../../../optics/analysis.js";
import { GROUP_MOVEMENT_MODES, type GroupMovementMode } from "../../../types/groupMovement.js";
import type { RuntimeLens } from "../../../types/optics.js";
import { isFiniteOnlyFocus } from "../../../optics/optics.js";
import type { Theme } from "../../../types/theme.js";
import { SvgChartFrame } from "../analysis/charts/SvgChartFrame.js";
import { createPlotArea, formatMmTick, linearScale, niceTicks, svgPath } from "../analysis/charts/chartMath.js";
import { AnalysisEmptyState, AnalysisMetricRow } from "../analysis/analysisUi.js";
import { msg } from "../../../i18n/viewerMsg.js";

interface LensGroupMovementOverlayProps {
  L: RuntimeLens;
  t: Theme;
  focusT: number;
  zoomT: number;
  aberrationT?: number;
  mode: GroupMovementMode;
  onModeChange: (mode: GroupMovementMode) => void;
}

const MODE_LABELS: Record<GroupMovementMode, string> = {
  focus: msg("diagram.movement.focus"),
  zoom: msg("diagram.movement.zoom"),
  combined: msg("diagram.movement.combined"),
};

/**
 * Group colors from the validated categorical slots. Each group owns a labeled row, so identity never
 * rests on color alone, and repeating the five slots down the rows keeps neighboring rows distinct.
 */
function movementColors(t: Theme): readonly string[] {
  return t.chartSeries;
}

function positionTicksForProfile(profile: GroupMovementProfile): number[] {
  const [min, max] = profile.positionDomain;
  return [...new Set([...niceTicks(min, max, 6, [1, 2, 5, 10, 20, 25, 50, 100]), 0])].sort((a, b) => a - b);
}

function groupPath(points: readonly GroupMovementPoint[], rowY: number, xScale: (value: number) => number): string {
  return svgPath(
    points,
    (point) => xScale(point.positionMm),
    () => rowY,
  );
}

function seriesPositionRange(series: GroupMovementProfile["series"][number]): [number, number] {
  const positions = [
    ...series.samples.map((point) => point.positionMm),
    ...(series.secondarySamples ?? []).map((point) => point.positionMm),
    series.currentPoint.positionMm,
  ];
  return [Math.min(...positions), Math.max(...positions)];
}

function LensGroupMovementChart({ profile, t }: { profile: GroupMovementProfile; t: Theme }) {
  // Eight-pixel monospace labels need room before the plot and the axis title.
  const labelMargin = Math.max(72, ...profile.series.map(({ group }) => group.label.length * 5 + 30));
  const width = Math.max(680, labelMargin + 500);
  const height = Math.max(250, profile.series.length * 34 + 76);
  const area = createPlotArea(width, height, { top: 28, right: 18, bottom: 38, left: labelMargin });
  const { margin, plotW, plotH } = area;
  const plotTop = margin.top;
  const plotBottom = margin.top + plotH;
  const xScale = linearScale(profile.positionDomain[0], profile.positionDomain[1], margin.left, margin.left + plotW);
  const yScale = linearScale(0, Math.max(profile.series.length - 1, 1), margin.top + 18, margin.top + plotH - 18);
  const xTicks = positionTicksForProfile(profile);
  const yTicks = profile.series.map((_, index) => index);
  const colors = movementColors(t);
  const focusPlaneX = xScale(0);

  return (
    <SvgChartFrame
      area={area}
      t={t}
      xTicks={xTicks}
      yTicks={yTicks}
      xScale={xScale}
      yScale={yScale}
      xTickLabel={formatMmTick}
      yTickLabel={(value) => profile.series[value]?.group.label ?? ""}
      xLabel={msg("diagram.movement.xAxis")}
      yLabel={msg("diagram.movement.yAxis")}
    >
      <line
        x1={focusPlaneX}
        y1={plotTop}
        x2={focusPlaneX}
        y2={plotBottom}
        stroke={t.sliderAccent}
        strokeWidth={1.1}
        strokeDasharray="4,3"
        opacity={0.85}
        data-testid="group-motion-focus-plane"
      />
      <text
        x={focusPlaneX - 5}
        y={plotTop - 8}
        textAnchor="end"
        fill={t.muted}
        fontSize={7.5}
        fontFamily="inherit"
        letterSpacing="0.06em"
      >
        {msg("diagram.movement.focusPlane")}
      </text>
      {profile.series.map((series, index) => {
        const color = colors[index % colors.length];
        const rowY = yScale(index);
        const primaryY = series.secondarySamples ? rowY - 4 : rowY;
        const secondaryY = rowY + 4;
        const primaryPath = groupPath(series.samples, primaryY, xScale);
        const secondaryPath = series.secondarySamples ? groupPath(series.secondarySamples, secondaryY, xScale) : null;
        const [rangeMin, rangeMax] = seriesPositionRange(series);
        const rangeX = xScale(rangeMin);
        const rangeWidth = Math.max(1, xScale(rangeMax) - rangeX);
        const startPoint = series.samples[0];
        const endPoint = series.samples[series.samples.length - 1];
        return (
          <g key={series.group.id} data-testid={`group-motion-row-${index + 1}`}>
            {series.secondarySamples ? (
              <rect x={rangeX} y={rowY - 9} width={rangeWidth} height={18} rx={3} fill={color} opacity={0.08} />
            ) : null}
            <path d={primaryPath} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" />
            {secondaryPath ? (
              <path
                d={secondaryPath}
                fill="none"
                stroke={color}
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeDasharray="4,3"
                opacity={0.85}
              />
            ) : null}
            {startPoint ? (
              <circle
                cx={xScale(startPoint.positionMm)}
                cy={primaryY}
                r={3}
                fill={t.panelBg}
                stroke={color}
                strokeWidth={1.2}
              />
            ) : null}
            {endPoint ? (
              <circle cx={xScale(endPoint.positionMm)} cy={primaryY} r={2.6} fill={color} opacity={0.7} />
            ) : null}
            <circle
              cx={xScale(series.currentPoint.positionMm)}
              cy={rowY}
              r={3.7}
              fill={color}
              stroke={t.value}
              strokeWidth={0.9}
            />
          </g>
        );
      })}
    </SvgChartFrame>
  );
}

function ModeRail({
  activeMode,
  profile,
  t,
  onModeChange,
}: {
  activeMode: GroupMovementMode;
  profile: GroupMovementProfile;
  t: Theme;
  onModeChange: (mode: GroupMovementMode) => void;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={msg("diagram.movement.viewLabel")}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 6,
        minWidth: 96,
        borderRight: `1px solid ${t.panelDivider}`,
        paddingRight: 12,
      }}
    >
      {GROUP_MOVEMENT_MODES.map((mode) => {
        const enabled = isGroupMovementModeAvailable(profile.availability, mode);
        const active = activeMode === mode;
        return (
          <label
            key={mode}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              cursor: enabled ? "pointer" : "not-allowed",
              opacity: enabled ? 1 : 0.42,
              color: active ? t.value : t.muted,
              fontSize: 9,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              userSelect: "none",
            }}
          >
            <input
              type="radio"
              name="group-movement-mode"
              checked={active}
              disabled={!enabled}
              onChange={() => enabled && onModeChange(mode)}
              style={{ accentColor: t.sliderAccent }}
            />
            <span>{MODE_LABELS[mode]}</span>
          </label>
        );
      })}
    </div>
  );
}

export default function LensGroupMovementOverlay({
  L,
  t,
  focusT,
  zoomT,
  aberrationT = 0,
  mode,
  onModeChange,
}: LensGroupMovementOverlayProps) {
  const preparedState = usePreparedAnalysisState({ L, focusT, zoomT, aberrationT });
  const request = useMemo(
    () =>
      createAnalysisRequest({
        preparedState,
        dynamicEFL: L.EFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD: L.stopPhysSD,
      }),
    [preparedState, L],
  );
  const initialProfile = useMemo(() => computeGroupMovementProfile(request, mode), [request, mode]);
  const activeMode = isGroupMovementModeAvailable(initialProfile.availability, mode)
    ? mode
    : firstAvailableGroupMovementMode(initialProfile.availability);
  const profile = useMemo(
    () => (activeMode ? computeGroupMovementProfile(request, activeMode) : initialProfile),
    [request, activeMode, initialProfile],
  );
  const finiteOnly = isFiniteOnlyFocus(L);

  return (
    <div style={{ padding: "0 18px 18px", display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 16 }}>
        <div style={{ display: "grid", gap: 3 }}>
          <span style={{ color: t.value, fontSize: 14, fontWeight: 700 }}>{msg("diagram.movement.title")}</span>
          <span style={{ color: t.muted, fontSize: 9.5 }}>{msg("diagram.movement.intro")}</span>
        </div>
        <AnalysisMetricRow label={msg("diagram.movement.groups")} value={profile.groups.length} t={t} />
      </div>
      <div style={{ display: "flex", alignItems: "stretch", gap: 16, minHeight: 360 }}>
        <ModeRail activeMode={activeMode ?? mode} profile={profile} t={t} onModeChange={onModeChange} />
        <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }}>
          {!activeMode ? (
            <AnalysisEmptyState t={t}>{msg("diagram.movement.none")}</AnalysisEmptyState>
          ) : (
            <>
              <LensGroupMovementChart profile={profile} t={t} />
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px 12px",
                  color: t.muted,
                  fontSize: 9,
                  lineHeight: 1.4,
                }}
              >
                <span>
                  {finiteOnly && profile.mode === "focus"
                    ? msg("diagram.movement.openFar")
                    : msg("diagram.movement.openStart")}
                </span>
                <span>{msg("diagram.movement.filled")}</span>
                <span>{msg("diagram.movement.outlined")}</span>
                {finiteOnly && profile.mode === "combined" ? <span>{msg("diagram.movement.solid")}</span> : null}
                {profile.mode === "combined" ? <span>{msg("diagram.movement.dashed")}</span> : null}
              </div>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap", fontSize: 9.5 }}>
                <AnalysisMetricRow
                  label={msg("diagram.movement.maxTravel")}
                  value={`${profile.maxAbsShiftMm.toFixed(2)} mm`}
                  t={t}
                />
                <AnalysisMetricRow label={msg("diagram.movement.current")} value={MODE_LABELS[activeMode]} t={t} />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
