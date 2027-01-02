// Figure 9 of the diffractive-optics series: three ways a diffractive element sends light
// astray. Unwanted orders focus ahead of or behind the sensor, oblique light meets the
// step walls, and light reflects between the layers of a separated element.

import { memo } from "react";
import type { ReactNode } from "react";
import {
  DoFigure,
  DO_SMALL as SMALL,
  doColors,
  arrow,
  head,
  line,
  path,
  poly,
  rect,
  text,
  zoneTeeth,
} from "./doDiagramShared.js";
import type { Point } from "./doDiagramShared.js";

const StrayLightMechanismsDiagram = memo(function StrayLightMechanismsDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);
  const out: ReactNode[] = [];
  for (const x of [215, 425]) out.push(line(x, 44, x, 314, c.grid));
  const header = (cx: number, s: string) => out.push(text(cx, 58, s, c.label, { anchor: "middle" }));
  const footer = (cx: number, a: string, b: string) => {
    out.push(text(cx, 292, a, c.muted, { anchor: "middle", size: SMALL }));
    out.push(text(cx, 307, b, c.muted, { anchor: "middle", size: SMALL }));
  };

  // 1. Unwanted orders: same surface, wrong power.
  header(110, "1  unwanted orders");
  const y0 = 170;
  const px = 44;
  const sx = 186;
  out.push(line(24, y0, 204, y0, c.axis, { dash: "5,4" }));
  out.push(rect(px - 5, y0 - 62, 5, 124, { fill: c.lensFill, stroke: c.lensStroke, w: 1.2 }));
  out.push(path(poly(zoneTeeth(px, y0, 62, 7, 4, 1)), { stroke: c.lensStroke, w: 1.3, join: "round" }));
  out.push(line(sx, y0 - 66, sx, y0 + 66, c.label, { w: 1.5 }));
  out.push(text(sx, y0 + 82, "sensor", c.muted, { anchor: "middle", size: SMALL }));
  const hIn = 48;
  for (const s of [-1, 1]) {
    out.push(line(24, y0 + s * hIn, px, y0 + s * hIn, c.label, { w: 1.2 }));
    out.push(line(px + 2, y0 + s * hIn, sx, y0 + s * 22, c.violet, { w: 1.2, dash: "5,4" })); // zero order: too little power
    out.push(line(px + 2, y0 + s * hIn, sx, y0 - s * 30, c.warm, { w: 1.2, dash: "2,3" })); // second order: too much
    out.push(line(px + 2, y0 + s * hIn, sx, y0, c.accent, { w: 1.8 }));
  }
  out.push(text(104, y0 - 54, "m = 0", c.violet, { size: SMALL }));
  out.push(text(104, y0 + 62, "m = 2", c.warm, { size: SMALL }));
  footer(110, "light in other orders lands", "out of focus, as a broad patch");

  // 2. Step walls: a magnified relief with an oblique ray.
  header(320, "2  step walls");
  const wx = 262;
  const top = 86;
  const zone = 54;
  const depth = 26;
  const relief: Point[] = [];
  for (let k = 0; k < 3; k++) relief.push([wx + depth, top + k * zone], [wx, top + (k + 1) * zone]);
  out.push(
    path(poly([[wx - 40, top], [wx, top], ...relief, [wx - 40, top + 3 * zone]], true), {
      fill: c.lensFill,
      stroke: c.lensStroke,
      w: 1.3,
      join: "round",
    }),
  );
  // A ray that crosses a ramp normally, and an oblique one that meets a wall from inside the step.
  out.push(arrow(224, top + 30, 300, top + 30, c.accent, { w: 1.6 }));
  out.push(line(300, top + 30, 404, top + 24, c.accent, { w: 1.6 }));
  const hit: Point = [wx + 14, top + zone];
  out.push(arrow(224, hit[1] + 70, hit[0], hit[1], c.label, { w: 1.4 }));
  for (const a of [-70, -42, -14, 14]) {
    const rad = (a * Math.PI) / 180;
    out.push(
      arrow(hit[0], hit[1], hit[0] + 56 * Math.cos(rad), hit[1] + 56 * Math.sin(rad), c.warm, { dash: "3,3", size: 5 }),
    );
  }
  out.push(text(wx + depth + 6, top + 2 * zone + 4, "wall", c.muted, { size: SMALL }));
  out.push(line(wx + 12, top + 2 * zone, wx + depth + 3, top + 2 * zone, c.muted));
  out.push(text(226, top + 3 * zone - 8, "glass", c.muted, { size: SMALL }));
  footer(320, "oblique light meets the walls", "and is scattered or shadowed");

  // 3. Reflections between separated layers.
  header(530, "3  internal reflections");
  const ax = 494;
  const g = 30;
  const t3 = 86;
  const z3 = 54;
  const d3 = 12;
  const left: Point[] = [];
  const right: Point[] = [];
  for (let k = 0; k < 3; k++) {
    left.push([ax + d3, t3 + k * z3], [ax, t3 + (k + 1) * z3]);
    right.push([ax + g, t3 + k * z3], [ax + g + d3, t3 + (k + 1) * z3]);
  }
  out.push(
    path(poly([[ax - 28, t3], [ax, t3], ...left, [ax - 28, t3 + 3 * z3]], true), {
      fill: c.lensFill,
      stroke: c.lensStroke,
      w: 1.3,
      join: "round",
    }),
  );
  out.push(
    path(
      poly(
        [
          [ax + g + d3 + 28, t3],
          [ax + g, t3],
          ...right.slice(0, -1),
          [ax + g + d3, t3 + 3 * z3],
          [ax + g + d3 + 28, t3 + 3 * z3],
        ],
        true,
      ),
      { fill: c.lensFill, stroke: c.lensStroke, w: 1.3, join: "round" },
    ),
  );
  out.push(text(ax + g / 2 + 6, t3 + 3 * z3 + 14, "air gap", c.muted, { anchor: "middle", size: SMALL }));
  const ry = t3 + 68;
  out.push(arrow(444, ry, 478, ry, c.accent, { w: 1.6 }));
  out.push(line(478, ry, 612, ry, c.accent, { w: 1.6 }));
  const a1: Point = [ax + g + 3.5, ry];
  const a2: Point = [ax + 5.5, ry + 26];
  const a3: Point = [ax + g + 9.5, ry + 52];
  out.push(path(poly([a1, a2, a3, [612, ry + 66]]), { stroke: c.warm, w: 1.3, dash: "3,3" }));
  out.push(head(612, ry + 66, Math.atan2(14, 60), c.warm, 5));
  footer(530, "light reflects between the", "layers of a separated element");

  return (
    <DoFigure
      width={640}
      height={322}
      label="Three stray-light mechanisms: light in unwanted diffraction orders, oblique light meeting the step walls, and reflections between the layers of a separated element"
      colors={c}
      title="three ways a diffractive element sends light astray"
      marks={out}
    />
  );
});

export default StrayLightMechanismsDiagram;
