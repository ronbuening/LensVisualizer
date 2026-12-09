/** Marks shared by the MTF charts: series markers, legend entries and the bridge across fields still computing. */
import type { Theme } from "../../../../types/theme.js";
import { gapPath } from "../charts/chartMath.js";
import type { MarkerShape, MtfSeries } from "./mtfChartSeries.js";

interface ProvisionalCurvesProps {
  series: MtfSeries;
  xScale: (value: number) => number;
  yScale: (value: number) => number;
  strokeWidth: number;
}

export const TANGENTIAL_DASH = "5,3";
export const DIM_OPACITY = 0.35;
export const COMPARISON_OPACITY = 0.6;

/** Pending spans use the same provisional cue for the main aperture, comparison and pupil limit. */
export function ProvisionalCurves({ series, xScale, yScale, strokeWidth }: ProvisionalCurvesProps) {
  if (!series.sagittalProvisional?.length && !series.tangentialProvisional?.length) return null;
  return (
    <g data-testid="mtf-provisional" opacity={DIM_OPACITY}>
      {[series.sagittalProvisional, series.tangentialProvisional].map((points, axis) => (
        <path
          key={axis}
          d={gapPath(points ?? [], xScale, yScale)}
          fill="none"
          stroke={series.color}
          strokeWidth={strokeWidth}
          strokeDasharray="1,3"
        />
      ))}
    </g>
  );
}

export function Marker({
  shape,
  x,
  y,
  color,
  ring,
  hollow = false,
}: {
  shape: MarkerShape;
  x: number;
  y: number;
  color: string;
  ring: string;
  hollow?: boolean;
}) {
  const common = { fill: hollow ? "none" : color, stroke: hollow ? color : ring, strokeWidth: hollow ? 0.9 : 1 };
  switch (shape) {
    case "circle":
      return <circle cx={x} cy={y} r={2.8} {...common} />;
    case "square":
      return <rect x={x - 2.5} y={y - 2.5} width={5} height={5} {...common} />;
    case "triangle":
      return <path d={`M${x},${y - 3.2}L${x + 3},${y + 2.2}L${x - 3},${y + 2.2}Z`} {...common} />;
    case "diamond":
      return <path d={`M${x},${y - 3.4}L${x + 3.4},${y}L${x},${y + 3.4}L${x - 3.4},${y}Z`} {...common} />;
    case "cross":
      return (
        <path
          d={`M${x - 2.8},${y - 2.8}L${x + 2.8},${y + 2.8}M${x - 2.8},${y + 2.8}L${x + 2.8},${y - 2.8}`}
          stroke={color}
          strokeWidth={hollow ? 0.9 : 1.6}
        />
      );
  }
}

export function LegendItem({
  t,
  color,
  label,
  dash,
  marker,
  hatch = false,
  thin = false,
}: {
  t: Theme;
  color: string;
  label: string;
  dash?: string;
  marker?: MarkerShape;
  hatch?: boolean;
  thin?: boolean;
}) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: t.muted }}>
      <svg width={20} height={10} aria-hidden="true">
        {hatch ? (
          <g stroke={color} strokeWidth={1} opacity={0.6}>
            <line x1={2} y1={10} x2={10} y2={0} />
            <line x1={8} y1={10} x2={16} y2={0} />
            <line x1={14} y1={10} x2={20} y2={2} />
          </g>
        ) : (
          <line
            x1={1}
            y1={5}
            x2={19}
            y2={5}
            stroke={color}
            strokeWidth={thin ? 1.1 : 2}
            strokeDasharray={dash}
            opacity={thin ? COMPARISON_OPACITY : 1}
          />
        )}
        {marker ? <Marker shape={marker} x={10} y={5} color={color} ring={t.panelBg} /> : null}
      </svg>
      <span>{label}</span>
    </span>
  );
}
