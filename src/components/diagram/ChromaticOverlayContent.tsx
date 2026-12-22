/**
 * ChromaticOverlayContent — Enlarged chromatic aberration visualization.
 *
 * Renders standalone charts for axial color and displayed off-axis ray-fan spread.
 * Used inside PanelOverlay.
 */

import { memo } from "react";
import type { CSSProperties } from "react";
import type {
  ChromaticRayFanSpread,
  ChromaticRayFanSpreadByAxis,
  RefractiveIndexReferenceLine,
} from "../../types/optics.js";
import type { Theme } from "../../types/theme.js";
import type { DispersionQuality } from "../../optics/chromatic.js";
import { chromaticChannelName } from "../display/chromaticChannelText.js";
import { formatChromaticZone, formatSpreadUmFromMm } from "../display/analysis/chromaticChartUtils.js";
import LocaInsetWidget from "./LocaInsetWidget.js";
import ChromaticFanSpreadWidget from "./ChromaticFanSpreadWidget.js";
import { msg } from "../../i18n/msg.js";
import { splitMsg } from "../../i18n/splitMsg.js";
import TermSentence from "./TermSentence.js";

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
            <div style={{ ...PANEL_TITLE_STYLE, color: t.label }}>{msg("diagram.color.locaHeading")}</div>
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
              {isFoldedOptics ? msg("diagram.color.locaCaptionFolded") : msg("diagram.color.locaCaption")}
            </div>
          </div>
        ) : (
          <div
            aria-busy={chromaticSpreadStale || undefined}
            style={{ color: t.muted, fontSize: 12, lineHeight: 1.5, textAlign: "center", maxWidth: 320 }}
          >
            {chromaticSpreadStale ? msg("diagram.color.locaPending") : msg("diagram.color.locaUnavailable")}
          </div>
        )}
        {offAxisSpread && (
          <div style={CHART_COLUMN_STYLE}>
            <div style={{ ...PANEL_TITLE_STYLE, color: t.label }}>{msg("diagram.color.fanHeading")}</div>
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
              {isFoldedOptics ? msg("diagram.color.fanCaptionFolded") : msg("diagram.color.fanCaption")}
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
              {msg("diagram.color.locaReadout", {
                spread: formatSpreadUmFromMm(chromaticRayFanSpreads.onAxis.axialInterceptSpreadMm),
                zone: formatChromaticZone(chromaticRayFanSpreads.onAxis),
              })}
            </span>
          )}
          {chromaticRayFanSpreads?.offAxis && (
            <span>
              {msg("diagram.color.fanReadout", {
                spread: formatSpreadUmFromMm(chromaticRayFanSpreads.offAxis.imagePlaneHeightSpreadMm),
                zone: formatChromaticZone(chromaticRayFanSpreads.offAxis, "EP"),
              })}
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
        <TermSentence
          parts={splitMsg(isFoldedOptics ? "diagram.color.locaTextFolded" : "diagram.color.locaText", "term", {})}
          term={msg("diagram.color.locaTerm")}
        />{" "}
        <TermSentence
          parts={splitMsg(isFoldedOptics ? "diagram.color.fanTextFolded" : "diagram.color.fanText", "term", {
            channels: msg("diagram.color.channels", {
              red: chromaticChannelName("R", channelReference),
              green: chromaticChannelName("G", channelReference),
              blue: chromaticChannelName("B", channelReference),
              violet: chromaticChannelName("V", channelReference),
            }),
          })}
          term={msg("diagram.color.fanTerm")}
        />
      </p>
    </div>
  );
});

export default ChromaticOverlayContent;
