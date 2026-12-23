/**
 * LocaInsetWidget — Magnified inset showing longitudinal chromatic aberration.
 *
 * Displays where each wavelength's marginal ray crosses the axis relative to
 * the G/d-line reference. Uses a fixed reference scale so
 * lenses with worse CA show wider bars and well-corrected lenses show narrower
 * bars.  Accepts optional width/height for reuse in a future larger overlay.
 */
import { CHROMATIC_CHANNEL_ORDER } from "../../optics/chromatic.js";
import { memo } from "react";
import type { ChromaticRayFanSpread, ChromaticChannel } from "../../types/optics.js";
import type { Theme } from "../../types/theme.js";
import type { DispersionQuality } from "../../optics/chromatic.js";
import { computeLocaBarOffsets } from "../../optics/analysis.js";
import { ChromaticQualityBadge } from "./ChromaticQualityBadge.js";
import { formatChromaticZone, formatOmittedChannels } from "../display/analysis/chromaticChartUtils.js";
import { msg } from "../../i18n/viewerMsg.js";

function referenceIntercept(axialIntercepts: Partial<Record<ChromaticChannel, number>>, fallback: number): number {
  if (axialIntercepts.G !== undefined) return axialIntercepts.G;
  const values = Object.values(axialIntercepts);
  if (values.length === 0) return fallback;
  return (Math.min(...values) + Math.max(...values)) / 2;
}

interface LocaInsetWidgetProps {
  chromaticSpreadStale?: boolean;
  chromaticRayFanSpread: ChromaticRayFanSpread;
  effectiveSC: number;
  IMG_MM: number;
  IX: number;
  svgW: number;
  sy: (y: number) => number;
  t: Theme;
  /** Override default 90px width — for the larger overlay view. */
  width?: number;
  /** Override default 100px height — for the larger overlay view. */
  height?: number;
  /** Override computed X origin — for standalone SVG rendering. */
  originX?: number;
  /** Override computed Y origin — for standalone SVG rendering. */
  originY?: number;
  /** Click handler — used to open the enlarged overlay. */
  onClick?: () => void;
  /** Base font scale multiplier (default 1). */
  fontScale?: number;
  /** Aggregate dispersion-data quality across the lens (drives the small badge). */
  dispersionQuality?: DispersionQuality;
}

const LocaInsetWidget = memo(function LocaInsetWidget({
  chromaticSpreadStale,
  chromaticRayFanSpread,
  effectiveSC,
  IMG_MM,
  IX,
  svgW,
  sy,
  t,
  width,
  height,
  originX,
  originY,
  onClick,
  fontScale = 1,
  dispersionQuality,
}: LocaInsetWidgetProps) {
  const insetW = width ?? 110;
  const insetH = height ?? 100;
  const gRef = referenceIntercept(chromaticRayFanSpread.axialIntercepts, IMG_MM);
  const viewWidthPx = insetW - 24;
  const { barOffsets, mag } = computeLocaBarOffsets(
    chromaticRayFanSpread.axialIntercepts,
    gRef,
    viewWidthPx,
    effectiveSC,
  );
  const activeChans = CHROMATIC_CHANNEL_ORDER.filter((ch) => chromaticRayFanSpread.axialIntercepts[ch] !== undefined);
  // A selected channel the zone leaves out is named on the inset, never dropped silently.
  const omitted = formatOmittedChannels(chromaticRayFanSpread.omittedChannels);

  let insetX: number;
  let insetY: number;
  if (originX != null && originY != null) {
    insetX = originX;
    insetY = originY;
  } else {
    insetX = IX + 10;
    if (insetX + insetW > svgW - 4) insetX = IX - insetW - 10;
    insetY = sy(0) - 55;
  }
  const midX = insetX + insetW / 2;

  const fs = (base: number) => base * fontScale;

  // Y positions scale proportionally with insetH so the layout works at any size
  // (small 100px inset and large 256px overlay). Fractions match the original
  // fixed values: 14/100, 30/100, 40/100, 56/100, 67/100, 82/100, 95/100.
  const yTitle = insetY + insetH * 0.14;
  const yLineTop = insetY + insetH * 0.3;
  const yAxis = insetY + insetH * 0.4;
  const yLineBot = insetY + insetH * 0.56;
  const yLabel = insetY + insetH * 0.67;
  const yMagnitude = insetY + insetH * 0.82;
  const yMagScale = insetY + insetH * 0.95;

  return (
    <g
      aria-busy={chromaticSpreadStale || undefined}
      opacity={chromaticSpreadStale ? 0.65 : undefined}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      aria-label={onClick ? msg("diagram.loca.open") : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      style={onClick ? { cursor: "pointer" } : undefined}
    >
      <title>{msg("diagram.loca.at", { zone: formatChromaticZone(chromaticRayFanSpread) })}</title>
      <rect
        x={insetX}
        y={insetY}
        width={insetW}
        height={insetH}
        rx={4}
        fill={t.panelBg}
        stroke={t.panelBorder}
        strokeWidth={0.6}
        opacity={0.94}
      />
      <text
        x={midX}
        y={yTitle}
        textAnchor="middle"
        fill={t.muted}
        fontSize={fs(8.5)}
        fontFamily="inherit"
        style={{ letterSpacing: "0.1em" }}
      >
        LoCA
      </text>
      <line x1={insetX + 6} y1={yAxis} x2={insetX + insetW - 6} y2={yAxis} stroke={t.axis} strokeWidth={0.5} />
      {activeChans.map((ch) => {
        const offset = barOffsets[ch] ?? 0;
        const color = ch === "R" ? t.rayChromR : ch === "G" ? t.rayChromG : ch === "B" ? t.rayChromB : t.rayChromV;
        return (
          <g key={ch}>
            <line
              x1={midX + offset}
              y1={yLineTop}
              x2={midX + offset}
              y2={yLineBot}
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
            />
            <text
              x={midX + offset}
              y={yLabel}
              textAnchor="middle"
              fill={color}
              fontSize={fs(8.5)}
              fontFamily="inherit"
              fontWeight={600}
            >
              {ch}
            </text>
          </g>
        );
      })}
      <text
        x={midX}
        y={yMagnitude}
        textAnchor="middle"
        fill={t.value}
        fontSize={fs(10)}
        fontFamily="inherit"
        fontWeight={600}
      >
        {Math.abs(chromaticRayFanSpread.axialInterceptSpreadMm * 1000) >= 1
          ? `${Math.abs(chromaticRayFanSpread.axialInterceptSpreadMm * 1000).toFixed(0)} \u00b5m`
          : `${Math.abs(chromaticRayFanSpread.axialInterceptSpreadMm * 1000).toFixed(1)} \u00b5m`}
      </text>
      <text x={midX} y={yMagScale} textAnchor="middle" fill={t.muted} fontSize={fs(7.5)} fontFamily="inherit">
        {Math.round(mag)}
        {"\u00d7"}
        {omitted ? ` \u00b7 ${omitted}` : null}
      </text>
      <ChromaticQualityBadge
        dispersionQuality={dispersionQuality}
        x={midX}
        y={insetY + insetH * 0.21}
        t={t}
        fontSize={fs(6.5)}
      />
    </g>
  );
});

export default LocaInsetWidget;
