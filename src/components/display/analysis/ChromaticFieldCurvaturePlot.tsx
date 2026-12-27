/**
 * ChromaticFieldCurvaturePlot — SVG chart showing per-wavelength chromatic
 * tangential and sagittal parabasal field-curve shifts across the field.
 *
 * Renders tangential (solid) + sagittal (dashed) traces for each available
 * chromatic channel to visualize wavelength-dependent best-focus
 * shift at each field position. Lateral color is a separate image-height
 * metric and should not be inferred from this focus-shift chart.
 */

import type { FieldCurvatureBundleResult, FieldCurvatureResult } from "../../../optics/analysis.js";
import { CHROMATIC_CHANNEL_ORDER } from "../../../optics/chromatic.js";
import type { ChromaticChannel } from "../../../types/optics.js";
import type { Theme } from "../../../types/theme.js";
import {
  centeredMmScale,
  fieldFractionScale,
  fieldFractionTicks,
  formatFieldFractionTick,
  formatMmTick,
  symmetricMmTicks,
} from "./charts/chartMath.js";
import { chromaticChannelColor } from "./chromaticChartUtils.js";
import { msg } from "../../../i18n/viewerMsg.js";
import { displayList } from "../../../i18n/lists.js";

interface ChromaticFieldCurvaturePlotProps {
  result: NonNullable<FieldCurvatureBundleResult["chromaticFieldCurvature"]>;
  t: Theme;
}

const VB_W = 320;
const VB_H = 244;
const ML = 42;
const MR = 18;
const MT = 20;
const MB = 80;
const PW = VB_W - ML - MR;
const PH = VB_H - MT - MB;

export default function ChromaticFieldCurvaturePlot({ result, t }: ChromaticFieldCurvaturePlotProps) {
  const annular = result.reference === "annulus-zone";
  const markerFields = result.fields.filter(hasUsableChromaticShifts);
  const curved = result.fields.some((field) => field.imageSurfaceSagMm !== undefined);
  const curveFields = result.curveFields.filter(hasUsableChromaticShifts);
  const plotFields = curveFields.length > 0 ? curveFields : markerFields;
  if (plotFields.length < 2) return null;

  // Compute y-range from all chromatic shifts
  let maxShift = 0.1;
  for (const field of plotFields) {
    for (const shift of finiteChromaticShifts(field)) {
      maxShift = Math.max(maxShift, Math.abs(shift.tangentialShiftMm), Math.abs(shift.sagittalShiftMm));
    }
  }
  const yHalfRange = Math.max(0.1, maxShift * 1.1);

  const xScale = fieldFractionScale(ML, PW);
  const yScale = centeredMmScale(MT, PH, yHalfRange);
  const zeroY = yScale(0);
  const tickValues = symmetricMmTicks(yHalfRange);

  const channels = CHROMATIC_CHANNEL_ORDER.filter((channel) => hasChannelShift(plotFields, channel));
  if (channels.length < 2) return null;

  function buildPolyline(
    channel: ChromaticChannel,
    accessor: (s: { tangentialShiftMm: number; sagittalShiftMm: number }) => number,
  ) {
    return plotFields
      .map((field) => {
        const shift = finiteChromaticShifts(field).find((s) => s.channel === channel);
        if (!shift) return null;
        return `${xScale(field.fieldFraction).toFixed(1)},${yScale(accessor(shift)).toFixed(1)}`;
      })
      .filter(Boolean)
      .join(" ");
  }

  return (
    <svg viewBox={`0 0 ${VB_W} ${VB_H}`} style={{ display: "block", width: "100%", maxWidth: VB_W, height: "auto" }}>
      <title>
        {annular
          ? msg("aberrations.chroma.labelZone", { channels: displayList(channels) })
          : msg("aberrations.chroma.label", { channels: displayList(channels) })}
      </title>
      <rect x={ML} y={MT} width={PW} height={PH} rx={3} fill={t.panelBg} stroke={t.panelBorder} strokeWidth={0.75} />

      <line x1={ML} y1={zeroY} x2={ML + PW} y2={zeroY} stroke={t.axis} strokeWidth={0.75} strokeDasharray="3,3" />
      <text x={ML + PW - 4} y={zeroY - 5} textAnchor="end" fill={t.muted} fontSize={8} fontFamily="inherit">
        {annular ? msg("charts.axialZoneDatum") : curved ? msg("charts.imageSurface") : msg("charts.currentImagePlane")}
      </text>

      {tickValues.map((tick) => {
        const y = yScale(tick);
        return (
          <g key={tick}>
            <line x1={ML - 4} y1={y} x2={ML} y2={y} stroke={t.muted} strokeWidth={0.75} />
            <text x={ML - 7} y={y + 4} textAnchor="end" fill={t.muted} fontSize={9} fontFamily="inherit">
              {formatMmTick(tick)}
            </text>
          </g>
        );
      })}

      {fieldFractionTicks().map((tick) => {
        const x = xScale(tick);
        return (
          <g key={tick}>
            <line x1={x} y1={MT + PH} x2={x} y2={MT + PH + 4} stroke={t.muted} strokeWidth={0.75} />
            <text x={x} y={VB_H - 34} textAnchor="middle" fill={t.muted} fontSize={8} fontFamily="inherit">
              {formatFieldFractionTick(tick)}
            </text>
          </g>
        );
      })}

      <text
        textAnchor="middle"
        fill={t.muted}
        fontSize={9.5}
        fontFamily="inherit"
        transform={`rotate(-90) translate(${-(MT + PH / 2)}, 12)`}
      >
        {annular ? msg("charts.focusFromZone") : curved ? msg("charts.focusFromSurface") : msg("charts.focusFromPlane")}
      </text>
      <text x={ML + PW - 4} y={MT - 6} textAnchor="end" fill={t.muted} fontSize={8} fontFamily="inherit">
        {msg("charts.towardSensor")}
      </text>
      <text x={ML + PW - 4} y={MT + PH + 18} textAnchor="end" fill={t.muted} fontSize={8} fontFamily="inherit">
        {msg("charts.towardLens")}
      </text>
      <text x={ML + PW / 2} y={VB_H - 16} textAnchor="middle" fill={t.muted} fontSize={9.5} fontFamily="inherit">
        {msg("charts.fieldPosition")}
      </text>

      {/* Tangential traces (solid) and sagittal traces (dashed) per channel */}
      {channels.map((channel) => {
        const color = chromaticChannelColor(t, channel);
        const tangentialPts = buildPolyline(channel, (s) => s.tangentialShiftMm);
        const sagittalPts = buildPolyline(channel, (s) => s.sagittalShiftMm);
        return (
          <g key={channel}>
            {tangentialPts && (
              <polyline
                points={tangentialPts}
                fill="none"
                stroke={color}
                strokeWidth={1.8}
                strokeLinejoin="round"
                opacity={0.85}
              />
            )}
            {sagittalPts && (
              <polyline
                points={sagittalPts}
                fill="none"
                stroke={color}
                strokeWidth={1.8}
                strokeLinejoin="round"
                strokeDasharray="5,3"
                opacity={0.85}
              />
            )}
          </g>
        );
      })}

      {/* Data point markers per channel */}
      {channels.map((channel) => {
        const color = chromaticChannelColor(t, channel);
        return markerFields.map((field) => {
          const shift = finiteChromaticShifts(field).find((s) => s.channel === channel);
          if (!shift) return null;
          return (
            <g key={`${channel}-${field.fieldFraction}`}>
              <circle cx={xScale(field.fieldFraction)} cy={yScale(shift.tangentialShiftMm)} r={2} fill={color} />
              <rect
                x={xScale(field.fieldFraction) - 1.8}
                y={yScale(shift.sagittalShiftMm) - 1.8}
                width={3.6}
                height={3.6}
                fill={color}
                rx={0.6}
              />
            </g>
          );
        });
      })}

      {/* Legend */}
      <g transform={`translate(${ML + 6}, ${MT + 12})`}>
        {channels.map((channel, i) => {
          const color = chromaticChannelColor(t, channel);
          const xOff = i * 62;
          return (
            <g key={channel} transform={`translate(${xOff}, 0)`}>
              <line x1={0} y1={0} x2={12} y2={0} stroke={color} strokeWidth={1.8} />
              <circle cx={16} cy={0} r={2} fill={color} />
              <text x={22} y={3} fill={t.muted} fontSize={8} fontFamily="inherit">
                {channel} T/S
              </text>
            </g>
          );
        })}
      </g>

      <g transform={`translate(${ML + 6}, ${MT + 26})`}>
        <line x1={0} y1={0} x2={12} y2={0} stroke={t.muted} strokeWidth={1.5} />
        <text x={18} y={3} fill={t.muted} fontSize={8} fontFamily="inherit">
          {msg("aberrations.chroma.solid")}
        </text>
        <line x1={100} y1={0} x2={112} y2={0} stroke={t.muted} strokeWidth={1.5} strokeDasharray="5,3" />
        <text x={118} y={3} fill={t.muted} fontSize={8} fontFamily="inherit">
          {msg("aberrations.chroma.dashed")}
        </text>
      </g>
    </svg>
  );
}

function hasUsableChromaticShifts(field: FieldCurvatureResult["fields"][number]): boolean {
  return field.usable && finiteChromaticShifts(field).length >= 2;
}

function hasChannelShift(fields: FieldCurvatureResult["fields"], channel: ChromaticChannel): boolean {
  return fields.some((field) => finiteChromaticShifts(field).some((shift) => shift.channel === channel));
}

function finiteChromaticShifts(
  field: FieldCurvatureResult["fields"][number],
): NonNullable<FieldCurvatureResult["fields"][number]["chromaticFieldShifts"]> {
  return (
    field.chromaticFieldShifts?.filter(
      (shift) => isFinite(shift.tangentialShiftMm) && isFinite(shift.sagittalShiftMm),
    ) ?? []
  );
}
