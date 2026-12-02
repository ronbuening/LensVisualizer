/**
 * DiagramLegend — Legend display showing color swatches, symbols, and ray
 * mode descriptions. Includes collapsible toggle for mobile and chromatic
 * aberration readouts.
 *
 * Extracted from LensDiagramPanel for separation of concerns.
 */

import { CHROMATIC_CHANNEL_ORDER } from "../../optics/chromatic.js";
import { closeFocusFieldAngleDegForRuntimeLens } from "../../optics/fieldGeometry.js";
import { formatDist, halfFieldAtZoom, isFiniteOnlyFocus, prepareRuntimeState } from "../../optics/optics.js";
import { summarizeDispersionQuality } from "../../optics/chromatic.js";
import { ENABLE_ASPH_DIAMOND_FILL, ENABLE_EDGE_PROJECTION } from "../../utils/featureFlags.js";
import { collapseBtn } from "../../utils/style/styles.js";
import CollapseButton from "../controls/CollapseButton.js";
import { formatChromaticZone, formatSpreadUmFromMm } from "./analysis/chromaticChartUtils.js";
import type { RuntimeLens, ChromaticRayFanSpread, ChromaticRayFanSpreadByAxis } from "../../types/optics.js";
import type { Theme } from "../../types/theme.js";
import { describeImageSurface } from "./imageSurfaceText.js";
import { finiteDiagramFieldAngle } from "../hooks/offAxisRayUtils.js";
import type { OffAxisMode } from "../../types/state.js";
import type { CSSProperties } from "react";

/** A spread's zone, stated in the legend only when a selected channel is left out of the comparison. */
function zoneNote(spread: ChromaticRayFanSpread, radius: "R" | "EP"): string {
  return spread.omittedChannels?.length ? ` (${formatChromaticZone(spread, radius)})` : "";
}

interface DiagramLegendProps {
  L: RuntimeLens;
  t: Theme;
  isWide: boolean;
  zoomT: number;
  /** Focus and aberration-control positions; the off-axis label follows the fan's focus-tracked field angle. */
  focusT?: number;
  aberrationT?: number;
  showOnAxis: boolean;
  showOffAxis: OffAxisMode;
  showChromatic: boolean;
  chromR: boolean;
  chromG: boolean;
  chromB: boolean;
  chromV: boolean;
  chromaticSpreadStale?: boolean;
  chromaticRayFanSpread: ChromaticRayFanSpread | null;
  chromaticRayFanSpreads?: ChromaticRayFanSpreadByAxis;
  rayTracksF: boolean;
  legendExpanded: boolean;
  onLegendExpandedChange?: (expanded: boolean) => void;
  onOpenAbbeDiagram?: () => void;
}

export default function DiagramLegend({
  L,
  t,
  isWide,
  zoomT,
  focusT = 0,
  aberrationT = 0,
  showOnAxis,
  showOffAxis,
  showChromatic,
  chromR,
  chromG,
  chromB,
  chromV,
  chromaticSpreadStale,
  chromaticRayFanSpread,
  chromaticRayFanSpreads,
  rayTracksF,
  legendExpanded,
  onLegendExpandedChange,
  onOpenAbbeDiagram,
}: DiagramLegendProps) {
  const missingDispersion = summarizeDispersionQuality(L) === "constant";
  const hasAbbeData = L.elements.some((e) => e.vd != null);
  const mirrorKinds = new Set(
    L.S?.filter((surface) => surface.interaction?.type === "reflect").map(
      (surface) => surface.interaction?.mirrorKind ?? "first-surface",
    ),
  );
  const hasDiffractiveSurface = L.S?.some((surface) => surface.diffractive !== undefined) ?? false;
  const axisSpreads = chromaticRayFanSpreads ?? { onAxis: chromaticRayFanSpread, offAxis: null };
  const activeChannelCount = [chromR, chromG, chromB, chromV].filter(Boolean).length;
  const hasMetricAxis = showOnAxis || showOffAxis !== "off";
  const finiteOnly = isFiniteOnlyFocus(L);
  const finiteAngle =
    finiteOnly && showOffAxis !== "off" && !showChromatic
      ? finiteDiagramFieldAngle(L, prepareRuntimeState(L, focusT, zoomT, aberrationT))
      : null;
  const raySource = finiteOnly
    ? `from object at ${formatDist(focusT, L, zoomT)}`
    : rayTracksF
      ? "tracks focus"
      : "from \u221e";
  return (
    <div style={{ padding: "6px 0" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: !isWide && !legendExpanded ? 0 : 8,
        }}
      >
        <span style={{ fontSize: 10.5, color: t.muted, transition: "color 0.3s" }}>
          {`${isWide ? "Hover" : "Tap"} an element for optical details`}
        </span>
        {!isWide && (
          <CollapseButton
            expanded={legendExpanded}
            onToggle={() => onLegendExpandedChange?.(!legendExpanded)}
            theme={t}
            label="LEGEND"
            style={{ marginLeft: "auto" }}
          />
        )}
      </div>
      {(isWide || legendExpanded) && (
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", fontSize: 9.5 }}>
          {t.legendSwatches.map(([bg, bd, lb]) => (
            <div key={lb} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <div
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: 2,
                  background: bg,
                  border: `1px solid ${bd}`,
                  transition: "all 0.3s",
                }}
              />
              <span style={{ color: t.legendText, transition: "color 0.3s" }}>{lb}</span>
            </div>
          ))}
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <svg width="11" height="11" viewBox="0 0 11 11">
              {ENABLE_ASPH_DIAMOND_FILL && (
                <>
                  <defs>
                    <pattern id="legend-asph-dm" width="4" height="4" patternUnits="userSpaceOnUse">
                      <polygon points="2,0.5 3.5,2 2,3.5 0.5,2" fill={t.asphDiamondFill} />
                    </pattern>
                  </defs>
                  <rect x="5" y="0" width="6" height="11" fill="url(#legend-asph-dm)" />
                </>
              )}
              <path d="M5,1 Q2,5.5 5,10" fill="none" stroke={t.asphStroke} strokeWidth={1.6} strokeLinecap="round" />
            </svg>
            <span style={{ color: t.legendText }}>Aspheric surface</span>
          </div>
          {[...mirrorKinds].map((kind) => (
            <div key={kind} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true">
                <path
                  d="M5,1 Q2,5.5 5,10"
                  fill="none"
                  stroke={t.silveredSurfaceStroke}
                  strokeWidth={1.6}
                  strokeDasharray={kind === "second-surface" ? "3,2" : undefined}
                />
              </svg>
              <span style={{ color: t.legendText }}>
                {kind === "second-surface" ? "S: silvered rear surface" : "M: reflecting surface"}
              </span>
            </div>
          ))}
          {hasDiffractiveSurface && (
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true">
                <path
                  d="M5,1 Q2,5.5 5,10"
                  fill="none"
                  stroke={t.asphStroke}
                  strokeWidth={1.6}
                  strokeDasharray="1,3"
                  strokeLinecap="round"
                />
              </svg>
              <span style={{ color: t.legendText }}>Diffractive phase surface</span>
            </div>
          )}
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <div style={{ width: 3, height: 11, background: t.stop, borderRadius: 1 }} />
            <span style={{ color: t.legendText }}>Stop</span>
          </div>
          {L.imageSurface ? (
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <svg width="11" height="11" viewBox="0 0 11 11">
                <path d="M7,0.5 Q2,5.5 7,10.5" fill="none" stroke={t.imgLine} strokeWidth="1" />
              </svg>
              <span
                style={{ color: t.legendText }}
              >{`Image surface (fixed, ${describeImageSurface(L.imageSurface)})`}</span>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <div style={{ width: 11, height: 1, background: t.imgLine }} />
              <span style={{ color: t.legendText }}>Image plane (fixed)</span>
            </div>
          )}
          {showOnAxis && (
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <svg width="14" height="10" viewBox="0 0 14 10">
                <line x1="0" y1="3" x2="14" y2="3" stroke={t.rayWarm} strokeWidth="1.5" />
                <line x1="0" y1="7" x2="14" y2="7" stroke={t.rayCool} strokeWidth="1.5" />
              </svg>
              <span style={{ color: t.legendText }}>{`On-axis rays (${raySource})`}</span>
            </div>
          )}
          {showOffAxis !== "off" && (
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <svg width="14" height="10" viewBox="0 0 14 10">
                <line
                  x1="0"
                  y1="3"
                  x2="14"
                  y2="3"
                  stroke={t.rayOffWarm}
                  strokeWidth="1.5"
                  strokeDasharray={t.rayOffDash || "none"}
                />
                <line
                  x1="0"
                  y1="7"
                  x2="14"
                  y2="7"
                  stroke={t.rayOffCool}
                  strokeWidth="1.5"
                  strokeDasharray={t.rayOffDash || "none"}
                />
              </svg>
              <span style={{ color: t.legendText }}>
                {finiteOnly && finiteAngle === null
                  ? `Off-axis rays (${raySource})`
                  : `Off-axis rays (${(finiteAngle ?? closeFocusFieldAngleDegForRuntimeLens(halfFieldAtZoom(zoomT, L) * L.offAxisFieldFrac, focusT, zoomT, L, aberrationT)).toFixed(1)}\u00b0${ENABLE_EDGE_PROJECTION && showOffAxis === "edge" ? ", edge proj" : ""}) ${raySource}`}
              </span>
            </div>
          )}
          {showOffAxis !== "off" && (
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <svg width="14" height="10" viewBox="0 0 14 10">
                <line
                  x1="0"
                  y1="5"
                  x2="14"
                  y2="5"
                  stroke={t.rayOffWarm}
                  strokeWidth="0.8"
                  strokeDasharray="3,4"
                  opacity="0.35"
                />
              </svg>
              <span style={{ color: t.legendText }}>Vignetted (ghost)</span>
            </div>
          )}
          {showChromatic &&
            (() => {
              const active = { R: chromR, G: chromG, B: chromB, V: chromV };
              const activeCh = CHROMATIC_CHANNEL_ORDER.filter((channel) => active[channel]);
              const chromLabel = activeCh.length > 0 ? `Chromatic (${activeCh.join("/")})` : "Chromatic (none)";
              const axial = !missingDispersion && showOnAxis && axisSpreads.onAxis;
              const fan = !missingDispersion && showOffAxis !== "off" && axisSpreads.offAxis;
              return (
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <svg width="22" height="17" viewBox="0 0 22 17">
                    {chromR && <line x1="0" y1="3" x2="22" y2="3" stroke={t.rayChromR} strokeWidth="1.8" />}
                    {chromG && <line x1="0" y1="7" x2="22" y2="7" stroke={t.rayChromG} strokeWidth="1.8" />}
                    {chromB && <line x1="0" y1="11" x2="22" y2="11" stroke={t.rayChromB} strokeWidth="1.8" />}
                    {chromV && <line x1="0" y1="15" x2="22" y2="15" stroke={t.rayChromV} strokeWidth="1.8" />}
                  </svg>
                  <span style={{ color: t.legendText }}>
                    <span>{missingDispersion ? `${chromLabel} · No dispersion data` : chromLabel}</span>
                    {axial && (
                      <span
                        aria-busy={chromaticSpreadStale || undefined}
                        style={{ opacity: chromaticSpreadStale ? 0.65 : undefined }}
                      >
                        {` · LoCA ${formatSpreadUmFromMm(axial.axialInterceptSpreadMm)}${zoneNote(axial, "R")}`}
                      </span>
                    )}
                    {fan && (
                      <span>{`${axial ? " / " : " · "}off-axis fan spread ${formatSpreadUmFromMm(fan.imagePlaneHeightSpreadMm)}${zoneNote(fan, "EP")}`}</span>
                    )}
                  </span>
                </div>
              );
            })()}
          {onOpenAbbeDiagram && hasAbbeData && (
            <button
              onClick={onOpenAbbeDiagram}
              style={{ ...collapseBtn(t), marginLeft: "auto" } as CSSProperties}
              title="Open Abbe glass map"
            >
              Abbe ↗
            </button>
          )}
          {showChromatic && hasMetricAxis && !missingDispersion && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginTop: 4,
                flexBasis: "100%",
                flexWrap: "wrap",
              }}
            >
              {showOnAxis && (
                <>
                  <span style={{ fontSize: 10, color: t.label, letterSpacing: "0.1em" }}>LoCA / Axial color</span>
                  <span
                    aria-busy={chromaticSpreadStale || undefined}
                    style={{
                      opacity: chromaticSpreadStale ? 0.65 : undefined,
                      fontSize: 13,
                      fontWeight: 600,
                      color: t.value,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {axisSpreads.onAxis
                      ? formatSpreadUmFromMm(axisSpreads.onAxis.axialInterceptSpreadMm)
                      : chromaticSpreadStale
                        ? "pending"
                        : activeChannelCount >= 2
                          ? "unavailable"
                          : "need 2 channels"}
                  </span>
                  {axisSpreads.onAxis?.omittedChannels?.length ? (
                    <span
                      aria-busy={chromaticSpreadStale || undefined}
                      style={{ fontSize: 10, color: t.muted, opacity: chromaticSpreadStale ? 0.65 : undefined }}
                    >
                      {formatChromaticZone(axisSpreads.onAxis)}
                    </span>
                  ) : null}
                </>
              )}
              {showOffAxis !== "off" && (
                <>
                  <span style={{ fontSize: 10, color: t.label, letterSpacing: "0.1em", marginLeft: 6 }}>
                    Off-axis fan spread
                  </span>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: t.value,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {axisSpreads.offAxis
                      ? formatSpreadUmFromMm(axisSpreads.offAxis.imagePlaneHeightSpreadMm)
                      : activeChannelCount >= 2
                        ? "unavailable"
                        : "need 2 channels"}
                  </span>
                  {axisSpreads.offAxis?.omittedChannels?.length ? (
                    <span style={{ fontSize: 10, color: t.muted }}>
                      {formatChromaticZone(axisSpreads.offAxis, "EP")}
                    </span>
                  ) : null}
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
