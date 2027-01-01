// Figure 15 of the diffractive-optics series: the upper half-section of each case-study
// design, with the phase surface, the ED and SR elements, and the focusing and stabilizing
// groups marked as the catalog files assign them.

import { memo } from "react";
import type { ReactElement, ReactNode } from "react";
import { DoFigure, DO_SMALL as SMALL, doColors, line, path, r2, rect, text } from "./doDiagramShared.js";
import type { ShapeStyle } from "./doDiagramShared.js";
import { DO_CASE_STUDIES, drawLens, lensSection } from "./doLensSection.js";

const X0 = 60;
const TRACK = 520;
const LEGEND_Y = 50;

const SpecialElementsDiagram = memo(function SpecialElementsDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);
  const out: ReactNode[] = [];
  const ed: ShapeStyle = { fill: c.accent, fillOpacity: 0.55, stroke: c.accent };
  const sr: ShapeStyle = { fill: c.violet, fillOpacity: 0.55, stroke: c.violet };
  const bracketPath = (a: number, b: number, y: number) =>
    `M${r2(a)},${y - 3} L${r2(a)},${y + 3} L${r2(b)},${y + 3} L${r2(b)},${y - 3}`;

  let legendX = 46;
  const legend = (mark: (x: number) => ReactElement, label: string) => {
    out.push(mark(legendX));
    out.push(text(legendX + 22, LEGEND_Y + 4, label, c.label, { size: SMALL }));
    legendX += 22 + label.length * 6.3 + 18;
  };
  legend((x) => line(x, LEGEND_Y, x + 16, LEGEND_Y, c.warm, { w: 2.4, cap: "round" }), "phase surface");
  legend((x) => rect(x + 3, LEGEND_Y - 5, 10, 10, { rx: 2, ...ed }), "ED element");
  legend((x) => rect(x + 3, LEGEND_Y - 5, 10, 10, { rx: 2, ...sr }), "SR element");
  legend((x) => path(bracketPath(x, x + 16, LEGEND_Y), { stroke: c.label, w: 1.3 }), "focusing group");
  legend((x) => path(bracketPath(x, x + 16, LEGEND_Y), { stroke: c.label, w: 1.3, dash: "3,2" }), "stabilizing group");

  let y = 74;
  for (const design of DO_CASE_STUDIES) {
    const section = lensSection(design.lens, design.state);
    const { outlines, state } = section;
    const scale = TRACK / state.track;
    const yAxis = y + outlines.maxY * scale;
    const styleFor = (id: number) => (design.ed.includes(id) ? ed : design.sr.includes(id) ? sr : null);
    out.push(line(X0 - 10, yAxis, X0 + TRACK + 10, yAxis, c.axis));
    out.push(...drawLens(c, section, { x0: X0, yAxis, scale, styleFor, upperOnly: true }));
    out.push(text(X0 + TRACK - 8, y + 10, design.name, c.label, { anchor: "end" }));

    /* A bracket under the axis spans a group from its first front vertex to its last rear vertex. */
    const bracket = (ids: number[], label: string, dash?: string) => {
      if (!ids.length) return;
      const members = outlines.elements.flatMap((element, i) => (ids.includes(element.id) ? [i] : []));
      const a = X0 + scale * Math.min(...members.map((i) => state.z[i])) - 2;
      const b = X0 + scale * Math.max(...members.map((i) => state.z2[i])) + 2;
      out.push(path(bracketPath(a, b, yAxis + 7), { stroke: c.label, w: 1.3, dash }));
      out.push(text((a + b) / 2, yAxis + 24, label, c.label, { anchor: "middle", size: SMALL }));
    };
    bracket(design.focus, "focus");
    bracket(design.stabilizer, design.stabilizerName, "3,2");
    if (!design.stabilizer.length) {
      out.push(
        text(X0 + TRACK - 8, yAxis + 24, "no stabilizing group marked", c.muted, { anchor: "end", size: SMALL }),
      );
    }
    y = yAxis + 44;
  }

  return (
    <DoFigure
      width={640}
      height={Math.ceil(y - 6)}
      label="Upper half-sections of the four models with the phase surface, ED and SR elements, and the focusing and stabilizing groups marked"
      colors={c}
      title="what the catalog models mark as special (upper half of each section)"
      marks={out}
    />
  );
});

export default SpecialElementsDiagram;
