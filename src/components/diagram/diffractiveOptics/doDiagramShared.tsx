// Shared palette, frame and drawing helpers for the diffractive-optics article figures.
// The static fallbacks in public/diagrams/diffractive-optics/*.svg are generated from these
// components by `npm run generate:do-figure-svgs`; the base colors match saDiagramShared.ts.

import { Fragment } from "react";
import type { ReactElement, ReactNode } from "react";

export interface DoColors {
  bg: string;
  border: string;
  axis: string;
  grid: string;
  tick: string;
  frame: string;
  label: string;
  muted: string;
  lensFill: string;
  lensStroke: string;
  accent: string;
  accentWash: string;
  warm: string;
  violet: string;
  other: string;
  /* Spectral lines: C 656 nm, d 588 nm, F 486 nm, g 436 nm. */
  lineC: string;
  lineD: string;
  lineF: string;
  lineG: string;
}

export const DO_DARK: DoColors = {
  bg: "#12151e",
  border: "rgba(150,170,210,0.18)",
  axis: "rgba(150,170,210,0.35)",
  grid: "rgba(80,100,140,0.18)",
  tick: "rgba(150,170,210,0.4)",
  frame: "rgba(150,170,210,0.50)",
  label: "#c8d8f0",
  /* Kept at >=4.5:1 against bg — muted text carries essential axis/state labels. */
  muted: "rgba(160,178,205,0.8)",
  lensFill: "rgba(70,130,180,0.22)",
  lensStroke: "rgba(120,170,220,0.80)",
  accent: "#28d8ff",
  accentWash: "rgba(40,216,255,0.08)",
  warm: "#ff8c20",
  violet: "rgba(200,160,255,0.90)",
  other: "rgba(150,170,210,0.78)",
  lineC: "#ff7066",
  lineD: "#f2c038",
  lineF: "#28d8ff",
  lineG: "#a06cf0",
};

export const DO_LIGHT: DoColors = {
  bg: "#eff2f8",
  border: "rgba(60,80,120,0.18)",
  axis: "rgba(60,80,120,0.32)",
  grid: "rgba(120,140,180,0.18)",
  tick: "rgba(60,80,120,0.35)",
  frame: "rgba(60,80,120,0.45)",
  label: "#1a2540",
  /* Kept at >=4.5:1 against bg — muted text carries essential axis/state labels. */
  muted: "rgba(55,72,105,0.85)",
  lensFill: "rgba(30,80,160,0.10)",
  lensStroke: "rgba(30,80,160,0.65)",
  accent: "#006878",
  accentWash: "rgba(0,104,120,0.08)",
  warm: "#c05000",
  violet: "rgba(90,40,180,0.90)",
  other: "rgba(60,80,120,0.78)",
  lineC: "#b02020",
  lineD: "#b07800",
  lineF: "#1f6fd6",
  lineG: "#7b1fa2",
};

export const DO_FONT = "'JetBrains Mono','SF Mono',monospace";

/** Size of the secondary labels; primary labels inherit 11 from the frame. */
export const DO_SMALL = 10.5;

export function doColors(isDark: boolean): DoColors {
  return isDark ? DO_DARK : DO_LIGHT;
}

interface DoFigureProps {
  width: number;
  height: number;
  label: string;
  colors: DoColors;
  /** One-line heading drawn at the top of the figure. */
  title?: string;
  /** Marks built as a list in code, singly or in small groups; they are given keys here. */
  marks?: (ReactNode | ReactNode[])[];
  children?: ReactNode;
}

/** The series' common frame: root <svg>, background card, optional heading, and the shared type settings. */
export function DoFigure({ width, height, label, colors: c, title, marks, children }: DoFigureProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      role="img"
      aria-label={label}
    >
      <g fontFamily={DO_FONT} fontSize={11}>
        <rect width={width} height={height} rx="6" fill={c.bg} />
        <rect width={width} height={height} rx="6" fill="none" stroke={c.border} strokeWidth={1} />
        {title ? (
          <text x={width / 2} y="26" fill={c.muted} textAnchor="middle">
            {title}
          </text>
        ) : null}
        {marks
          ? marks.flat().map((mark, index) => (
              // The list is built in a fixed order on every render, so its position is a stable key.
              <Fragment key={index}>{mark}</Fragment>
            ))
          : children}
      </g>
    </svg>
  );
}

/** Round a coordinate to two decimals, so the static fallbacks stay compact and stable. */
export function r2(value: number): number {
  const rounded = Math.round(value * 100) / 100;
  return Object.is(rounded, -0) ? 0 : rounded;
}

export type Point = readonly [number, number];

interface TextOptions {
  size?: number;
  anchor?: "start" | "middle" | "end";
  italic?: boolean;
}

interface StrokeOptions {
  /** Stroke width; 1 when omitted. */
  w?: number;
  dash?: string;
  cap?: "round" | "butt";
  opacity?: number;
}

export interface ShapeStyle extends StrokeOptions {
  fill?: string;
  fillOpacity?: number;
  stroke?: string;
  join?: "round" | "miter";
  rx?: number;
}

export function text(x: number, y: number, content: string, fill: string, o: TextOptions = {}): ReactElement {
  return (
    <text
      x={r2(x)}
      y={r2(y)}
      fill={fill}
      fontSize={o.size}
      textAnchor={o.anchor}
      fontStyle={o.italic ? "italic" : undefined}
    >
      {content}
    </text>
  );
}

export function line(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  stroke: string,
  o: StrokeOptions = {},
): ReactElement {
  return (
    <line
      x1={r2(x1)}
      y1={r2(y1)}
      x2={r2(x2)}
      y2={r2(y2)}
      stroke={stroke}
      strokeWidth={o.w ?? 1}
      strokeDasharray={o.dash}
      strokeLinecap={o.cap}
      strokeOpacity={o.opacity}
    />
  );
}

export function path(d: string, o: ShapeStyle = {}): ReactElement {
  return (
    <path
      d={d}
      fill={o.fill ?? "none"}
      fillOpacity={o.fillOpacity}
      stroke={o.stroke}
      strokeWidth={o.stroke ? (o.w ?? 1) : undefined}
      strokeDasharray={o.dash}
      strokeLinecap={o.cap}
      strokeLinejoin={o.join}
      strokeOpacity={o.opacity}
    />
  );
}

export function rect(x: number, y: number, width: number, height: number, o: ShapeStyle = {}): ReactElement {
  return (
    <rect
      x={r2(x)}
      y={r2(y)}
      width={r2(width)}
      height={r2(height)}
      rx={o.rx}
      fill={o.fill ?? "none"}
      fillOpacity={o.fillOpacity}
      stroke={o.stroke}
      strokeWidth={o.stroke ? (o.w ?? 1) : undefined}
      strokeDasharray={o.dash}
    />
  );
}

export function circle(cx: number, cy: number, r: number, o: ShapeStyle = {}): ReactElement {
  return (
    <circle
      cx={r2(cx)}
      cy={r2(cy)}
      r={r}
      fill={o.fill ?? "none"}
      fillOpacity={o.fillOpacity}
      stroke={o.stroke}
      strokeWidth={o.stroke ? (o.w ?? 1) : undefined}
    />
  );
}

/** Polyline path data through the points, closed when asked. */
export function poly(points: readonly Point[], close = false): string {
  return points.map(([x, y], i) => `${i ? "L" : "M"}${r2(x)},${r2(y)}`).join(" ") + (close ? " Z" : "");
}

/** Filled arrowhead with its tip at (x, y), pointing along `angle` (radians, SVG axes). */
export function head(x: number, y: number, angle: number, fill: string, size = 6): ReactElement {
  const back = (along: number, across: number): Point => [
    x - along * Math.cos(angle) + across * Math.sin(angle),
    y - along * Math.sin(angle) - across * Math.cos(angle),
  ];
  return path(poly([[x, y], back(size, size * 0.42), back(size, -size * 0.42)], true), { fill });
}

export function arrow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  stroke: string,
  o: StrokeOptions & { size?: number } = {},
): ReactElement[] {
  return [line(x1, y1, x2, y2, stroke, o), head(x2, y2, Math.atan2(y2 - y1, x2 - x1), stroke, o.size ?? 6)];
}

/** Outline of a simple lens centred at (x, y0): `bulge` > 0 draws it convex, < 0 concave. */
export function lensShape(x: number, y0: number, half: number, edge: number, bulge: number): string {
  const xl = x - edge / 2;
  const xr = x + edge / 2;
  return (
    `M${r2(xl)},${r2(y0 - half)} Q${r2(xl - 2 * bulge)},${r2(y0)} ${r2(xl)},${r2(y0 + half)} ` +
    `L${r2(xr)},${r2(y0 + half)} Q${r2(xr + 2 * bulge)},${r2(y0)} ${r2(xr)},${r2(y0 - half)} Z`
  );
}

/** Zone boundaries of a diffractive lens: r_j = R·sqrt(j / n) for j = 0..n. */
export function zoneRadii(R: number, n: number): number[] {
  return Array.from({ length: n + 1 }, (_, j) => R * Math.sqrt(j / n));
}

/**
 * Sawtooth relief along a vertical line at x, symmetric about y0, with zones that crowd toward the edge.
 * Each zone is deepest at its inner edge and falls to zero at its outer edge.
 *
 * @param dir - +1 puts the teeth to the right of the line, -1 to the left
 * @returns an open polyline from the top edge to the bottom edge
 */
export function zoneTeeth(x: number, y0: number, R: number, n: number, depth: number, dir = 1): Point[] {
  const radii = zoneRadii(R, n);
  const half: Point[] = [];
  for (let j = 1; j <= n; j++) {
    const steps = 6;
    for (let k = 0; k <= steps; k++) {
      const r = radii[j - 1] + ((radii[j] - radii[j - 1]) * k) / steps;
      half.push([r, 1 - (r * r - radii[j - 1] ** 2) / (radii[j] ** 2 - radii[j - 1] ** 2)]);
    }
  }
  const top = [...half].reverse().map(([r, v]): Point => [x + dir * depth * v, y0 - r]);
  const bottom = half.map(([r, v]): Point => [x + dir * depth * v, y0 + r]);
  return [...top, ...bottom];
}
