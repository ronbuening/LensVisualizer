// Figure 1 of the diffractive-optics series: three ideas that share a vocabulary.
// Light spreading at an aperture stop, a refractive Fresnel lens whose rings are small
// prisms, and a diffractive surface whose ring spacing sets its power.

import { memo } from "react";
import type { ReactNode } from "react";
import {
  DoFigure,
  DO_SMALL as SMALL,
  doColors,
  circle,
  line,
  path,
  poly,
  r2,
  text,
  zoneTeeth,
} from "./doDiagramShared.js";
import type { Point } from "./doDiagramShared.js";

const ThreeMeaningsDiagram = memo(function ThreeMeaningsDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);
  const out: ReactNode[] = [];
  const y0 = 150;
  for (const x of [215, 425]) out.push(line(x, 44, x, 284, c.grid));
  const header = (cx: number, s: string) => out.push(text(cx, 58, s, c.label, { anchor: "middle" }));
  const footer = (cx: number, a: string, b: string) => {
    out.push(text(cx, 262, a, c.muted, { anchor: "middle", size: SMALL }));
    out.push(text(cx, 277, b, c.muted, { anchor: "middle", size: SMALL }));
  };

  // A: aperture diffraction.
  header(110, "aperture diffraction");
  out.push(line(24, y0, 200, y0, c.axis, { dash: "5,4" }));
  for (const x of [38, 50, 62, 74]) out.push(line(x, y0 - 46, x, y0 + 46, c.accent, { w: 1.2, opacity: 0.75 }));
  const sx = 88;
  const gap = 11;
  out.push(line(sx, y0 - 62, sx, y0 - gap, c.warm, { w: 3, cap: "round" }));
  out.push(line(sx, y0 + gap, sx, y0 + 62, c.warm, { w: 3, cap: "round" }));
  out.push(text(sx, y0 - 70, "stop", c.warm, { anchor: "middle", size: SMALL }));
  for (const [i, r] of [14, 26, 38, 50, 62, 74, 86, 98].entries()) {
    const a = (Math.min(58, 30 + i * 5) * Math.PI) / 180;
    const xa = sx + r * Math.cos(a);
    const dy = r * Math.sin(a);
    out.push(
      path(`M${r2(xa)},${r2(y0 - dy)} A${r},${r} 0 0 1 ${r2(xa)},${r2(y0 + dy)}`, {
        stroke: c.accent,
        w: 1.2,
        opacity: 0.75,
      }),
    );
  }
  for (const s of [-1, 1]) {
    out.push(
      line(sx, y0 + s * gap, sx + 100, y0 + s * (gap + 100 * Math.tan((34 * Math.PI) / 180)), c.muted, { dash: "4,4" }),
    );
  }
  footer(110, "light spreads at the stop", "and limits resolution");

  // B: refractive Fresnel lens. Equal ring widths, facets steepening outward.
  header(320, "refractive Fresnel lens");
  const bx = 262;
  const ring = 12;
  const rings = 5;
  const base = 4;
  const curv = 45;
  const thickB = (r: number) => {
    const k = Math.min(rings - 1, Math.floor(r / ring));
    const outer = ring * (k + 1);
    return base + (outer * outer - r * r) / (2 * curv);
  };
  const profileB: Point[] = [];
  for (let k = rings - 1; k >= 0; k--) {
    for (let i = 0; i <= 6; i++) {
      const r = ring * (k + 1) - (ring * i) / 6;
      profileB.push([r === ring * (k + 1) ? base : thickB(Math.min(r, ring * (k + 1) - 1e-9)), r]);
    }
  }
  const rightB: Point[] = [
    ...profileB.map(([t, r]): Point => [bx + t, y0 - r]),
    ...[...profileB].reverse().map(([t, r]): Point => [bx + t, y0 + r]),
  ];
  out.push(line(232, y0, 412, y0, c.axis, { dash: "5,4" }));
  out.push(
    path(poly([[bx, y0 - 60], ...rightB, [bx, y0 + 60]], true), {
      fill: c.lensFill,
      stroke: c.lensStroke,
      w: 1.3,
      join: "round",
    }),
  );
  const focusB: Point = [400, y0];
  for (const h of [18, 30, 42, 54]) {
    for (const s of [-1, 1]) {
      const xe = bx + thickB(h);
      out.push(path(poly([[232, y0 + s * h], [xe, y0 + s * h], focusB]), { stroke: c.accent, w: 1, opacity: 0.8 }));
    }
  }
  out.push(circle(...focusB, 2.6, { fill: c.accent }));
  footer(320, "each ring is a small prism;", "its spacing is a convenience");

  // C: diffractive surface. Equal step depth, zones crowding outward.
  header(530, "diffractive surface");
  const cx0 = 472;
  out.push(line(442, y0, 622, y0, c.axis, { dash: "5,4" }));
  const teeth = zoneTeeth(cx0 + 5, y0, 60, 8, 5, 1);
  out.push(
    path(poly([[cx0, y0 - 60], ...teeth, [cx0, y0 + 60]], true), {
      fill: c.lensFill,
      stroke: c.lensStroke,
      w: 1.3,
      join: "round",
    }),
  );
  const focusC: Point = [610, y0];
  for (const h of [18, 30, 42, 54]) {
    for (const s of [-1, 1]) {
      out.push(
        path(poly([[442, y0 + s * h], [cx0 + 6, y0 + s * h], focusC]), { stroke: c.accent, w: 1, opacity: 0.8 }),
      );
    }
  }
  out.push(circle(...focusC, 2.6, { fill: c.accent }));
  footer(530, "ring spacing sets the power:", "one wave of path per ring");

  return (
    <DoFigure
      width={640}
      height={296}
      label="Three ideas compared: light spreading at an aperture stop, a refractive Fresnel lens whose rings act as prisms, and a diffractive surface whose ring spacing sets its power"
      colors={c}
      title="three ideas that share a vocabulary"
      marks={out}
    />
  );
});

export default ThreeMeaningsDiagram;
