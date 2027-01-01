// Figure 4 of the diffractive-optics series: what the site's lens pages and the article
// each trace. A filled mark is traced; an open one is not modeled.

import { memo } from "react";
import type { ReactNode } from "react";
import { DoFigure, DO_SMALL as SMALL, doColors, circle, line, text } from "./doDiagramShared.js";

const ModelScopeDiagram = memo(function ModelScopeDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);
  const out: ReactNode[] = [];
  const c1 = 420;
  const c2 = 556;
  out.push(text(c1, 58, "the site's lens pages", c.label, { anchor: "middle" }));
  out.push(text(c2, 58, "this article", c.label, { anchor: "middle" }));
  out.push(line(28, 70, 612, 70, c.axis));
  type Mark = [word: string, traced: boolean];
  const rows: [string, string, Mark, Mark][] = [
    ["design order (m = 1)", "geometry, focus and color of the image", ["traced", true], ["traced", true]],
    ["zero and second orders", "where their out-of-focus images fall", ["not traced", false], ["paraxial trace", true]],
    [
      "energy in each order",
      "idealized efficiencies only; no lens is modeled",
      ["not modeled", false],
      ["not modeled", false],
    ],
    [
      "step walls, coherent effects",
      "scatter, shadowing, interference between orders",
      ["not modeled", false],
      ["not modeled", false],
    ],
  ];
  rows.forEach(([a, b, m1, m2], i) => {
    const y = 96 + i * 50;
    out.push(text(32, y, a, c.label));
    out.push(text(32, y + 15, b, c.muted, { size: SMALL }));
    for (const [cx, [word, yes]] of [
      [c1, m1],
      [c2, m2],
    ] as const) {
      const w = word.length * 6.3 + 16;
      const x0 = cx - w / 2;
      out.push(circle(x0 + 5, y + 3, 5, yes ? { fill: c.accent } : { stroke: c.muted, w: 1.4 }));
      out.push(text(x0 + 16, y + 7, word, yes ? c.label : c.muted, { size: SMALL }));
    }
    if (i < rows.length - 1) out.push(line(28, y + 30, 612, y + 30, c.grid));
  });

  return (
    <DoFigure
      width={640}
      height={284}
      label="Table of what the site's lens pages and this article trace: the design order, the zero and second orders, the energy in each order, and wall and coherent effects"
      colors={c}
      title="what is traced, and by what"
      marks={out}
    />
  );
});

export default ModelScopeDiagram;
