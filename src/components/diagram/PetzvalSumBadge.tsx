/**
 * PetzvalSumBadge — Upper-left SVG overlay showing the Petzval sum and field radius.
 *
 * The Petzval sum P = Σ (n'−n)/(n'·n·R) quantifies field curvature; the Petzval
 * field radius R_ptz = 1/P gives a physical distance in mm. Both are displayed
 * as a compact badge in the upper-left corner of the diagram SVG.
 */
import { memo } from "react";
import type { RuntimeLens } from "../../types/optics.js";
import type { Theme } from "../../types/theme.js";
import { formatPetzvalRadius } from "../../optics/optics.js";
import { msg } from "../../i18n/viewerMsg.js";

interface PetzvalSumBadgeProps {
  L: RuntimeLens;
  t: Theme;
  onClick?: () => void;
}

const PetzvalSumBadge = memo(function PetzvalSumBadge({ L, t, onClick }: PetzvalSumBadgeProps) {
  // Folded Petzval is defined by the current imaging path, which this badge does not receive.
  if (L.isFoldedOptics) return null;
  const P = L.petzvalSum;
  const sign = P >= 0 ? "+" : "\u2212";
  const pStr = `${sign}${Math.abs(P).toFixed(4)} mm\u207b\u00b9`;
  const rStr = formatPetzvalRadius(P, false);

  const x = 8;
  const y = 8;
  const w = 94;
  const h = 52;

  return (
    <g
      onClick={onClick}
      role={onClick ? "button" : undefined}
      aria-label={onClick ? msg("diagram.petzval.open") : undefined}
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
      style={onClick ? { cursor: "pointer" } : { pointerEvents: "none" }}
    >
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={4}
        fill={t.panelBg}
        stroke={t.panelBorder}
        strokeWidth={0.6}
        opacity={0.94}
      />
      <text
        x={x + w / 2}
        y={y + 14}
        textAnchor="middle"
        fill={t.muted}
        fontSize={7.5}
        fontFamily="inherit"
        style={{ letterSpacing: "0.1em" }}
      >
        {msg("diagram.petzval")}
      </text>
      <text
        x={x + w / 2}
        y={y + 30}
        textAnchor="middle"
        fill={t.value}
        fontSize={10}
        fontFamily="inherit"
        fontWeight={600}
      >
        {pStr}
      </text>
      <text x={x + w / 2} y={y + 44} textAnchor="middle" fill={t.muted} fontSize={8.5} fontFamily="inherit">
        {rStr}
      </text>
    </g>
  );
});

export default PetzvalSumBadge;
