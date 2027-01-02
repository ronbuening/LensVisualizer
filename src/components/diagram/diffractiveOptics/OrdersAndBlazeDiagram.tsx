// Figure 3 of the diffractive-optics series: one ray meets a zone pattern and leaves in
// orders -1, 0, 1 and 2; bar charts show how a two-level profile and an ideal blaze
// divide the transmitted light among those orders.

import { memo } from "react";
import type { ReactNode } from "react";
import { DoFigure, DO_SMALL as SMALL, doColors, arrow, line, path, poly, r2, text } from "./doDiagramShared.js";
import type { Point } from "./doDiagramShared.js";

const OrdersAndBlazeDiagram = memo(function OrdersAndBlazeDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);
  const out: ReactNode[] = [];
  out.push(line(408, 44, 408, 312, c.grid));

  // Left: one ray meeting a zone pattern.
  const gx = 120;
  const oy = 178;
  const teeth: Point[] = [];
  const period = 14;
  for (let y = 76; y < 280; y += period) teeth.push([gx, y], [gx + 6, y], [gx, y + period]);
  out.push(
    path(poly([[gx - 14, 76], ...teeth, [gx - 14, 76 + Math.ceil(204 / period) * period]], true), {
      fill: c.lensFill,
      stroke: c.lensStroke,
      w: 1.2,
      join: "round",
    }),
  );
  out.push(text(gx - 6, 304, "zone pattern", c.muted, { anchor: "middle", size: SMALL }));
  out.push(arrow(24, oy, 78, oy, c.label, { w: 1.5 }));
  out.push(line(78, oy, gx + 3, oy, c.label, { w: 1.5 }));
  out.push(text(24, oy - 10, "incident light", c.muted, { size: SMALL }));
  const O: Point = [gx + 3, oy];
  const len = 150;
  const ray = (sinT: number, stroke: string, o: Parameters<typeof arrow>[5]): Point => {
    const a = Math.asin(sinT);
    const end: Point = [O[0] + len * Math.cos(a), O[1] + len * Math.sin(a)];
    out.push(arrow(O[0], O[1], end[0], end[1], stroke, o));
    return end;
  };
  const s1 = 0.27;
  const eM = ray(-s1, c.muted, { dash: "5,4" });
  const e0 = ray(0, c.muted, { dash: "5,4" });
  const e2 = ray(2 * s1, c.violet, { dash: "5,4", w: 1.4 });
  const e1 = ray(s1, c.accent, { w: 2.2, size: 7 });
  const tag = (e: Point, a: string, b: string | null, fill: string) => {
    out.push(text(e[0] + 9, e[1] + 4, a, fill));
    if (b) out.push(text(e[0] + 9, e[1] + 18, b, c.muted, { size: SMALL }));
  };
  tag(eM, "m = −1", null, c.muted);
  tag(e0, "m = 0", "no deflection", c.label);
  tag(e1, "m = 1", "design order", c.accent);
  tag(e2, "m = 2", "twice the deflection", c.violet);

  // Right: how the light divides among the orders.
  out.push(text(514, 52, "share of light in each order", c.muted, { anchor: "middle", size: SMALL }));
  const xs = [446, 491, 536, 581];
  const names = ["−1", "0", "1", "2"];
  const chart = (base: number, heading: string, values: number[]) => {
    out.push(text(424, base - 62, heading, c.label));
    out.push(line(424, base, 604, base, c.axis));
    values.forEach((v, i) => {
      const h = 0.44 * v;
      const fill = i === 2 ? c.accent : c.other;
      if (v > 0)
        out.push(
          path(
            `M${xs[i] - 11},${base} L${xs[i] - 11},${r2(base - h + 3)} Q${xs[i] - 11},${r2(base - h)} ${xs[i] - 8},${r2(base - h)} L${xs[i] + 8},${r2(base - h)} Q${xs[i] + 11},${r2(base - h)} ${xs[i] + 11},${r2(base - h + 3)} L${xs[i] + 11},${base} Z`,
            { fill },
          ),
        );
      out.push(
        text(xs[i], base - h - 5, v === 0 ? "0" : `${v}%`, v === 0 ? c.muted : c.label, {
          anchor: "middle",
          size: SMALL,
        }),
      );
      out.push(text(xs[i], base + 14, names[i], c.muted, { anchor: "middle", size: SMALL }));
    });
  };
  chart(138, "two-level profile", [40.5, 0, 40.5, 0]);
  out.push(text(604, 170, "the rest: higher orders", c.muted, { anchor: "end", size: SMALL }));
  chart(266, "ideal blaze, design wavelength", [0, 0, 100, 0]);
  out.push(text(514, 298, "order m", c.muted, { anchor: "middle", size: SMALL }));

  return (
    <DoFigure
      width={640}
      height={322}
      label="One ray meeting a zone pattern and leaving in orders minus one, zero, one and two, with bar charts of the light in each order for a two-level profile and for an ideal blaze"
      colors={c}
      title="diffraction orders, and what the blaze does with the light"
      marks={out}
    />
  );
});

export default OrdersAndBlazeDiagram;
