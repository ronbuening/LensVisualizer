/**
 * ChromaticOverlayContent — Enlarged chromatic aberration visualization.
 *
 * Renders standalone charts for axial color and displayed off-axis ray-fan spread.
 * Used inside PanelOverlay.
 */

import { memo } from "react";
import type { CSSProperties } from "react";
import type {
  ChromaticChannel,
  ChromaticRayFanSpread,
  ChromaticRayFanSpreadByAxis,
  RefractiveIndexReferenceLine,
} from "../../types/optics.js";
import type { Theme } from "../../types/theme.js";
import type { DispersionQuality } from "../../optics/chromatic.js";
import { chromaticChannelDescription, chromaticChannelWavelengthLabel } from "../../optics/chromatic.js";
import { formatChromaticZone, formatSpreadUmFromMm } from "../display/analysis/chromaticChartUtils.js";
import LocaInsetWidget from "./LocaInsetWidget.js";
import ChromaticFanSpreadWidget from "./ChromaticFanSpreadWidget.js";
import { textRun } from "../../utils/text.js";

interface ChromaticOverlayContentProps {
  chromaticSpreadStale?: boolean;
  chromaticRayFanSpread: ChromaticRayFanSpread | null;
  chromaticRayFanSpreads?: ChromaticRayFanSpreadByAxis;
  effectiveSC: number;
  IMG_MM: number;
  t: Theme;
  dispersionQuality?: DispersionQuality;
  isFoldedOptics?: boolean;
  /** Lines the lens's channels are traced at; "e" names C′/e/F′ in the caption. */
  channelReference?: RefractiveIndexReferenceLine;
}

const SINGLE_SVG_W = 340;
const SINGLE_SVG_H = 280;
const MARGIN = 12;
const CHART_COLUMN_STYLE = { flex: `0 1 ${SINGLE_SVG_W}px`, width: SINGLE_SVG_W, maxWidth: "100%", minWidth: 0 };
const CHART_SVG_STYLE = { width: "100%", height: "auto", display: "block" };
const CHART_CAPTION_STYLE: CSSProperties = { fontSize: 11, lineHeight: 1.45, marginTop: 8, textAlign: "center" };
const PANEL_TITLE_STYLE: CSSProperties = {
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  textAlign: "center",
  marginBottom: 8,
};
const overlayCenterY = (): number => SINGLE_SVG_H / 2;

const ChromaticOverlayContent = memo(function ChromaticOverlayContent({
  chromaticSpreadStale,
  chromaticRayFanSpread,
  chromaticRayFanSpreads,
  effectiveSC,
  IMG_MM,
  t,
  dispersionQuality,
  isFoldedOptics,
  channelReference = "d",
}: ChromaticOverlayContentProps) {
  const channelName = (channel: ChromaticChannel): string =>
    `${chromaticChannelDescription(channel, channelReference)} (${chromaticChannelWavelengthLabel(channel, channelReference)})`;
  const onAxisSpread = chromaticRayFanSpreads ? chromaticRayFanSpreads.onAxis : chromaticRayFanSpread;
  const offAxisSpread = chromaticRayFanSpreads?.offAxis ?? null;
  const svgW = SINGLE_SVG_W;
  const svgH = SINGLE_SVG_H;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "8px 20px 20px" }}>
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          minHeight: 0,
          flexWrap: "wrap",
        }}
      >
        {onAxisSpread ? (
          <div style={CHART_COLUMN_STYLE}>
            <div style={{ ...PANEL_TITLE_STYLE, color: t.label }}>LoCA / Axial Color</div>
            <svg width={svgW} height={svgH} viewBox={`0 0 ${svgW} ${svgH}`} style={CHART_SVG_STYLE}>
              <LocaInsetWidget
                chromaticSpreadStale={chromaticSpreadStale}
                chromaticRayFanSpread={onAxisSpread}
                effectiveSC={effectiveSC}
                IMG_MM={IMG_MM}
                IX={0}
                svgW={svgW}
                sy={overlayCenterY}
                t={t}
                width={svgW - MARGIN * 2}
                height={svgH - MARGIN * 2}
                originX={MARGIN}
                originY={MARGIN}
                fontScale={2.8}
                dispersionQuality={dispersionQuality}
              />
            </svg>
            <div style={{ ...CHART_CAPTION_STYLE, color: t.muted }}>
              {isFoldedOptics
                ? "Longitudinal color is the axial focus spread from rays aimed separately at each wavelength at the reported stop zone."
                : "Longitudinal color is the wavelength focus spread along the optical axis for the active on-axis marginal trace."}
            </div>
          </div>
        ) : (
          <div
            aria-busy={chromaticSpreadStale || undefined}
            style={{ color: t.muted, fontSize: 12, lineHeight: 1.5, textAlign: "center", maxWidth: 320 }}
          >
            {chromaticSpreadStale
              ? "LoCA update pending."
              : "LoCA is unavailable for the active channel set or current ray state."}
          </div>
        )}
        {offAxisSpread && (
          <div style={CHART_COLUMN_STYLE}>
            <div style={{ ...PANEL_TITLE_STYLE, color: t.label }}>Off-Axis Fan</div>
            <svg width={svgW} height={svgH} viewBox={`0 0 ${svgW} ${svgH}`} style={CHART_SVG_STYLE}>
              <ChromaticFanSpreadWidget
                chromaticRayFanSpread={offAxisSpread}
                effectiveSC={effectiveSC}
                t={t}
                width={svgW - MARGIN * 2}
                height={svgH - MARGIN * 2}
                originX={MARGIN}
                originY={MARGIN}
                fontScale={2.8}
                dispersionQuality={dispersionQuality}
              />
            </svg>
            <div style={{ ...CHART_CAPTION_STYLE, color: t.muted }}>
              {isFoldedOptics
                ? "This follows the displayed off-axis fan and reports the spread of its image-plane landings at the reported fraction of the entrance-pupil radius (EP)."
                : "This follows the displayed off-axis marginal fan and reports wavelength endpoint spread at the image plane, at the outermost fan fraction (of the entrance-pupil radius, EP) every selected channel passes."}
            </div>
          </div>
        )}
      </div>
      {(chromaticRayFanSpreads?.onAxis || chromaticRayFanSpreads?.offAxis) && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            marginTop: 6,
            color: t.muted,
            fontSize: 10,
            letterSpacing: "0.08em",
          }}
        >
          {chromaticRayFanSpreads?.onAxis && (
            <span
              aria-busy={chromaticSpreadStale || undefined}
              style={{ opacity: chromaticSpreadStale ? 0.65 : undefined }}
            >
              {textRun(
                "LoCA / AXIAL COLOR ",
                formatSpreadUmFromMm(chromaticRayFanSpreads.onAxis.axialInterceptSpreadMm),
                " · ",
                formatChromaticZone(chromaticRayFanSpreads.onAxis),
              )}
            </span>
          )}
          {chromaticRayFanSpreads?.offAxis && (
            <span>
              {textRun(
                "OFF-AXIS FAN ",
                formatSpreadUmFromMm(chromaticRayFanSpreads.offAxis.imagePlaneHeightSpreadMm),
                " · ",
                formatChromaticZone(chromaticRayFanSpreads.offAxis, "EP"),
              )}
            </span>
          )}
        </div>
      )}
      <p
        style={{
          margin: "12px 0 0",
          fontSize: 13,
          lineHeight: 1.55,
          color: t.value,
          fontFamily: "inherit",
        }}
      >
        <strong>LoCA / axial color</strong>
        <span>
          {isFoldedOptics
            ? " measures the spread of axial focus positions. Each wavelength is aimed independently at a common stop zone, expressed as a fraction of the physical stop radius (R). The axial measurement uses its own rays independently of the displayed fan. "
            : " shows where the active on-axis marginal wavelengths focus along the optical axis: a real-ray zonal figure, each wavelength aimed at the outermost stop zone (a fraction of the stop radius R) every selected channel passes. If none passes them all, the first zone two pass is compared and the channels left out are named. OpticStudio's single axial-color figure, its Chromatic Focal Shift plot, is paraxial; its real-ray counterpart is the longitudinal aberration curve across zones. "}
        </span>
        <strong>Off-axis fan</strong>
        <span>
          {textRun(
            isFoldedOptics
              ? " measures the spread of the displayed off-axis rays at the image plane. The fan-zone readout gives the fraction of the entrance-pupil radius and the wavelengths compared. Both charts use the same selected spectral channels: "
              : " shows where the displayed off-axis marginal fan lands at the image plane, by the same rule: the outermost fan fraction every selected channel passes, else the first two pass, with the channels left out named. Both charts use the same selected spectral channels: ",
            channelName("R"),
            ", ",
            channelName("G"),
            ", ",
            channelName("B"),
            ", and, when enabled, ",
            channelName("V"),
            isFoldedOptics
              ? ". The Chromatic drawer measures lateral color (TCA) separately. For an obstructed stop, it compares mean image heights from an annulus pair at each wavelength. Both rays in each pair must reach the image plane."
              : ". These are geometric marginal-ray diagnostics for the displayed fan traces; lateral color/TCA remains a separate chief-ray image-height metric in the chromatic analysis drawer.",
          )}
        </span>
      </p>
    </div>
  );
});

export default ChromaticOverlayContent;
