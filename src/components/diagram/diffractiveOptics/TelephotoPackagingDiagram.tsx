// Figure 8 of the diffractive-optics series: three thin-lens telephotos of one focal length.
// Shortening the lens raises the rear group's magnification and with it the front group's
// color at the sensor; a diffractive surface in the front group offsets that color there.

import { memo } from "react";
import type { ReactNode } from "react";
import {
  DoFigure,
  DO_SMALL as SMALL,
  doColors,
  circle,
  lensShape,
  line,
  path,
  poly,
  text,
  zoneTeeth,
} from "./doDiagramShared.js";

const TelephotoPackagingDiagram = memo(function TelephotoPackagingDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);
  const out: ReactNode[] = [];
  const x0 = 54;
  const f = 600;
  const y1 = 30;
  const rows: { y: number; m2: number; L: number; e: number; label: string; doe?: boolean }[] = [
    { y: 104, m2: 1.5, L: 510, e: 0.0073, label: "conventional: longer, and the rear group magnifies less" },
    {
      y: 208,
      m2: 2.75,
      L: 372,
      e: 0.0073,
      label: "shortened with glass alone: the rear group magnifies the color more",
    },
    {
      y: 312,
      m2: 2.75,
      L: 372,
      e: 0,
      label: "shortened hybrid: a diffractive surface in the front group offsets it there",
      doe: true,
    },
  ];
  for (const row of rows) {
    const { y, m2, L } = row;
    const f1 = f / m2;
    const d = (f - L) / (m2 - 1);
    const xr = x0 + d;
    const xs = x0 + L;
    const f2 = 1 / (1 / (m2 * (f1 - d)) - 1 / (f1 - d)); // rear group as a thin lens
    out.push(text(32, y - 50, row.label, c.label));
    out.push(line(24, y, 612, y, c.axis, { dash: "5,4" }));
    // Thin-lens trace of the outer ray for one colour of the front group.
    const trace = (scale: number) => {
      const u1 = -y1 / (f1 * scale);
      const y2 = y1 + u1 * d;
      const u2 = u1 - y2 / f2;
      return { y2, u1, u2, focus: xr - y2 / u2 };
    };
    const mid = trace(1);
    for (const s of [-1, 1]) {
      out.push(line(24, y + s * y1, x0, y + s * y1, c.label, { w: 1.3 }));
      out.push(line(x0, y + s * y1, xr, y + s * mid.y2, c.label, { w: 1.3 }));
    }
    // The front group's own focus: the steep ray carried on to the axis.
    out.push(line(xr, y - mid.y2, x0 + f1, y, c.muted, { dash: "3,4" }));
    out.push(circle(x0 + f1, y, 2, { fill: c.muted }));
    if (row === rows[0])
      out.push(text(x0 + f1 + 10, y + 26, "front group's own focus", c.muted, { size: SMALL, anchor: "end" }));
    const colours: [number, string][] = row.e
      ? [
          [1 + row.e, c.lineC],
          [1 - row.e, c.lineF],
        ]
      : [[1, c.label]];
    const end = xs + 26;
    for (const [scale, stroke] of colours) {
      const t = trace(scale);
      for (const s of [-1, 1])
        out.push(line(xr, y + s * t.y2, end, y + s * (t.y2 + t.u2 * (end - xr)), stroke, { w: 1.3 }));
    }
    for (const [scale, stroke] of colours) {
      const t = trace(scale);
      if (row.e) out.push(circle(t.focus, y, 3.4, { fill: stroke }));
    }
    if (!row.e) {
      out.push(circle(xs, y, 3.6, { fill: c.lineC }));
      out.push(path(`M${xs},${y - 3.6} A3.6,3.6 0 0 1 ${xs},${y + 3.6} Z`, { fill: c.lineF }));
    }
    out.push(path(lensShape(x0, y, 36, 3, 5), { fill: c.lensFill, stroke: c.lensStroke, w: 1.4 }));
    out.push(path(lensShape(xr, y, mid.y2 + 7, 9, -2.5), { fill: c.lensFill, stroke: c.lensStroke, w: 1.4 }));
    if (row.doe) {
      out.push(path(poly(zoneTeeth(x0 + 12, y, 33, 6, 3.5, 1)), { stroke: c.warm, w: 1.6, join: "round" }));
      out.push(text(x0 + 22, y + 46, "diffractive surface", c.warm, { size: SMALL }));
    }
    out.push(line(xs, y - 34, xs, y + 34, c.label, { w: 1.5 }));
    out.push(text(xr + 12, y - 26, `rear group: ${m2}×`, c.muted, { size: SMALL }));
    out.push(text(xs + 8, y - 26, "sensor", c.muted, { size: SMALL }));
  }
  out.push(text(32, 384, "×: outer-ray slope ahead of the rear group ÷ slope behind it", c.muted, { size: SMALL }));
  out.push(text(608, 384, "color shift exaggerated", c.muted, { anchor: "end", size: SMALL, italic: true }));

  return (
    <DoFigure
      width={640}
      height={398}
      label="Three telephoto layouts: a longer conventional one, a shortened one in glass alone with a larger color error at the sensor, and a shortened hybrid with a diffractive surface in the front group"
      colors={c}
      title="shortening a telephoto magnifies the front group's color"
      marks={out}
    />
  );
});

export default TelephotoPackagingDiagram;
