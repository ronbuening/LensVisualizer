// Figure 5 of the diffractive-optics series: a positive glass element focuses blue nearer
// than red, a positive diffractive surface does the reverse, and a hybrid sets one against
// the other. The focal shifts are exaggerated.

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
  rect,
  text,
  zoneTeeth,
} from "./doDiagramShared.js";

const ReversedColorDiagram = memo(function ReversedColorDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);
  const out: ReactNode[] = [];
  const ex = 120;
  const h = 27;
  const rows = [
    { y: 96, label: "positive glass element: blue focuses nearer the lens", blue: 430, red: 500, kind: "glass" },
    { y: 190, label: "positive diffractive surface: red focuses nearer", blue: 500, red: 430, kind: "doe" },
    { y: 284, label: "hybrid: one set against the other", blue: 465, red: 465, kind: "hybrid" },
  ];
  for (const row of rows) {
    const { y } = row;
    out.push(text(32, y - 44, row.label, c.label));
    out.push(line(32, y, 608, y, c.axis, { dash: "5,4" }));
    for (const s of [-1, 1]) out.push(line(40, y + s * h, ex, y + s * h, c.label, { w: 1.3 }));
    if (row.kind === "glass" || row.kind === "hybrid") {
      out.push(path(lensShape(ex, y, 34, 4, 5), { fill: c.lensFill, stroke: c.lensStroke, w: 1.4 }));
    }
    if (row.kind === "doe") {
      out.push(rect(ex - 5, y - 34, 5, 68, { fill: c.lensFill, stroke: c.lensStroke, w: 1.2 }));
      out.push(path(poly(zoneTeeth(ex, y, 34, 6, 4, 1)), { stroke: c.warm, w: 1.6, join: "round" }));
    }
    if (row.kind === "hybrid") {
      out.push(path(poly(zoneTeeth(ex + 12, y, 30, 6, 3.5, 1)), { stroke: c.warm, w: 1.6, join: "round" }));
      out.push(rect(ex + 8, y - 30, 4, 60, { fill: c.lensFill, stroke: c.lensStroke, w: 1 }));
    }
    const far = Math.max(row.blue, row.red);
    const drawColor = (fx: number, stroke: string, dash?: string) => {
      for (const s of [-1, 1]) {
        // Rays cross at their own focus and run on to the farther one.
        const slope = (-s * h) / (fx - ex);
        out.push(line(ex, y + s * h, far, y + s * h + slope * (far - ex), stroke, { w: 1.4, dash }));
      }
    };
    if (row.kind === "hybrid") {
      drawColor(row.red, c.lineC);
      drawColor(row.blue, c.lineF, "6,6");
      out.push(circle(row.red, y, 4, { fill: c.lineC }));
      out.push(path(`M${row.blue},${y - 4} A4,4 0 0 1 ${row.blue},${y + 4} Z`, { fill: c.lineF }));
      out.push(text(row.red + 12, y + 4, "blue and red together", c.label, { size: SMALL }));
    } else {
      drawColor(row.red, c.lineC);
      drawColor(row.blue, c.lineF);
      out.push(circle(row.red, y, 4, { fill: c.lineC }));
      out.push(circle(row.blue, y, 4, { fill: c.lineF }));
      out.push(text(row.blue, y - 12, "blue", c.lineF, { anchor: "middle", size: SMALL }));
      out.push(text(row.red, y - 12, "red", c.lineC, { anchor: "middle", size: SMALL }));
    }
  }
  out.push(text(608, 322, "focal shifts exaggerated", c.muted, { anchor: "end", size: SMALL, italic: true }));

  return (
    <DoFigure
      width={640}
      height={334}
      label="Blue and red foci of a positive glass element, of a positive diffractive surface, and of a hybrid in which they coincide"
      colors={c}
      title="glass and a diffractive surface put the colors in opposite order"
      marks={out}
    />
  );
});

export default ReversedColorDiagram;
