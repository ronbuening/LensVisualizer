// Figure 2 of the diffractive-optics series: a smooth focusing delay, the same delay
// wrapped at each whole wave, a four-level staircase, a blazed relief, and the rings
// those zones make when seen from the front. All five share one radial scale.

import { memo } from "react";
import type { ReactNode } from "react";
import { DoFigure, DO_SMALL as SMALL, doColors, line, path, poly, r2, text, zoneRadii } from "./doDiagramShared.js";
import type { Point } from "./doDiagramShared.js";

const PhaseToZonesDiagram = memo(function PhaseToZonesDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);
  const out: ReactNode[] = [];
  const cx = 200;
  const R = 130;
  const N = 5;
  const wave = 15;
  const rs = zoneRadii(R, N);
  const lx = 372;
  const label = (y: number, a: string, b: string, b2?: string) => {
    out.push(text(lx, y, a, c.label));
    out.push(text(lx, y + 15, b, c.muted, { size: SMALL }));
    if (b2) out.push(text(lx, y + 29, b2, c.muted, { size: SMALL }));
  };

  // Guides at every zone boundary, running through all five drawings.
  for (const r of rs.slice(1)) {
    for (const s of [-1, 1]) out.push(line(cx + s * r, 132, cx + s * r, 312, c.grid, { dash: "3,3" }));
  }

  // 1. The continuous delay.
  const base1 = 132;
  for (let k = 1; k < N; k++) out.push(line(cx - R - 8, base1 - wave * k, cx + R + 8, base1 - wave * k, c.grid));
  const dome: Point[] = [];
  for (let i = 0; i <= 80; i++) {
    const x = -R + (2 * R * i) / 80;
    dome.push([cx + x, base1 - wave * N * (1 - (x * x) / (R * R))]);
  }
  out.push(path(poly(dome, true), { fill: c.lensFill, stroke: c.lensStroke, w: 1.4 }));
  out.push(line(cx - R - 8, base1, cx + R + 8, base1, c.axis));
  label(84, "ideal focusing delay", "a smooth dome, many waves high;", "each line is one more wave");

  // Zone value: 1 at the inner edge of a zone, 0 at its outer edge.
  const wrapped = (r: number) => {
    const j = Math.min(
      N,
      Math.max(
        1,
        rs.findIndex((b) => b >= r - 1e-9),
      ),
    );
    return 1 - (r * r - rs[j - 1] ** 2) / (rs[j] ** 2 - rs[j - 1] ** 2);
  };
  const sawHalf: Point[] = [];
  for (let j = 1; j <= N; j++) {
    for (let k = 0; k <= 8; k++) {
      const r = rs[j - 1] + ((rs[j] - rs[j - 1]) * k) / 8;
      sawHalf.push([r, k === 0 ? 1 : k === 8 ? 0 : wrapped(r)]);
    }
  }
  const saw = (base: number): Point[] => [
    ...[...sawHalf].reverse().map(([r, v]): Point => [cx - r, base - wave * v]),
    ...sawHalf.map(([r, v]): Point => [cx + r, base - wave * v]),
  ];

  // 2. Wrapped.
  const base2 = 176;
  out.push(line(cx - R - 8, base2, cx + R + 8, base2, c.axis));
  out.push(path(poly(saw(base2)), { stroke: c.accent, w: 1.6, join: "round" }));
  label(166, "wrapped", "start over at each whole wave");

  // 3. Multilevel staircase, four levels per zone.
  const base3 = 222;
  const LEVELS = 4;
  const stairHalf: Point[] = [];
  for (let j = 1; j <= N; j++) {
    for (let k = 0; k < LEVELS; k++) {
      const ra = Math.sqrt(rs[j - 1] ** 2 + (k / LEVELS) * (rs[j] ** 2 - rs[j - 1] ** 2));
      const rb = Math.sqrt(rs[j - 1] ** 2 + ((k + 1) / LEVELS) * (rs[j] ** 2 - rs[j - 1] ** 2));
      const v = (LEVELS - 1 - k) / LEVELS;
      stairHalf.push([ra, v], [rb, v]);
    }
  }
  const stairs: Point[] = [
    ...[...stairHalf].reverse().map(([r, v]): Point => [cx - r, base3 - wave * v]),
    ...stairHalf.map(([r, v]): Point => [cx + r, base3 - wave * v]),
  ];
  out.push(
    path(poly([[cx - R, base3 + 9], ...stairs, [cx + R, base3 + 9]], true), {
      fill: c.lensFill,
      stroke: c.lensStroke,
      w: 1.2,
      join: "miter",
    }),
  );
  label(212, "multilevel", "a staircase of four levels");

  // 4. Blazed relief.
  const base4 = 270;
  out.push(
    path(poly([[cx - R, base4 + 9], ...saw(base4), [cx + R, base4 + 9]], true), {
      fill: c.lensFill,
      stroke: c.lensStroke,
      w: 1.2,
      join: "round",
    }),
  );
  label(260, "blazed", "a smooth ramp in every zone");

  // 5. Front view, as a half disc on the same radial scale.
  const base5 = 312;
  out.push(path(`M${cx - R},${base5} A${R},${R} 0 0 0 ${cx + R},${base5} Z`, { fill: c.lensFill }));
  for (const r of rs.slice(1)) {
    out.push(
      path(`M${r2(cx - r)},${base5} A${r2(r)},${r2(r)} 0 0 0 ${r2(cx + r)},${base5}`, { stroke: c.lensStroke, w: 1.2 }),
    );
  }
  out.push(line(cx - R, base5, cx + R, base5, c.lensStroke, { w: 1.2 }));
  label(356, "seen from the front", "ring radii grow as the square root", "of the ring number: zones crowd");
  out.push(text(lx, 399, "together toward the edge", c.muted, { size: SMALL }));
  out.push(text(lx, 436, "relief greatly exaggerated", c.muted, { size: SMALL, italic: true }));

  return (
    <DoFigure
      width={640}
      height={452}
      label="A smooth focusing delay, the same delay wrapped at each whole wave, a four-level staircase, a blazed relief, and the resulting rings seen from the front"
      colors={c}
      title="from a smooth focusing delay to a ringed surface"
      marks={out}
    />
  );
});

export default PhaseToZonesDiagram;
