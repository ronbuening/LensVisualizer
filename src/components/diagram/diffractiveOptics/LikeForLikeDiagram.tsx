// Figure 20 of the diffractive-optics series: the Canon EF 70-300 DO model beside the
// conventional EF 70-300 IS USM model at their wide, middle and telephoto states. Both columns
// share one scale, and each is aligned at its image plane.

import { memo } from "react";
import type { ReactNode } from "react";
import { DoFigure, DO_SMALL as SMALL, doColors, line, text } from "./doDiagramShared.js";
import { drawLens, lensSection, mm } from "./doLensSection.js";
import type { DoLensKey } from "./doLensOutlines.js";

const SCALE = 1.16;
const AXES = [128, 232, 336];
const STATE_NAMES = ["wide", "middle", "tele"];
const COLUMNS: ReadonlyArray<{ lens: DoLensKey; xImage: number; head: string; sub: string }> = [
  { lens: "do70300", xImage: 308, head: "EF 70–300mm f/4.5–5.6 DO IS USM", sub: "diffractive example" },
  { lens: "is70300", xImage: 620, head: "EF 70–300mm f/4–5.6 IS USM", sub: "conventional example" },
];

const LikeForLikeDiagram = memo(function LikeForLikeDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);
  const out: ReactNode[] = [];

  for (const column of COLUMNS) {
    const longest = lensSection(column.lens, 2).state.track * SCALE;
    const centre = column.xImage - longest / 2;
    out.push(text(centre, 54, column.head, c.label, { anchor: "middle" }));
    out.push(text(centre, 69, column.sub, c.muted, { anchor: "middle", size: SMALL }));
    AXES.forEach((yAxis, state) => {
      const section = lensSection(column.lens, state);
      const { efl, track } = section.state;
      const x0 = column.xImage - SCALE * track;
      out.push(line(column.xImage - longest - 6, yAxis, column.xImage + 4, yAxis, c.axis, { dash: "5,4" }));
      out.push(...drawLens(c, section, { x0, yAxis, scale: SCALE, strokeW: 0.9 }));
      /* Track length as a dimension line under the section. */
      const yDim = yAxis + 42;
      out.push(line(x0, yDim, column.xImage, yDim, c.muted));
      out.push(line(x0, yDim - 4, x0, yDim + 4, c.muted));
      out.push(line(column.xImage, yDim - 4, column.xImage, yDim + 4, c.muted));
      out.push(
        text(column.xImage, yDim + 15, `f ${mm(efl)} mm, track ${mm(track)} mm`, c.muted, {
          anchor: "end",
          size: SMALL,
        }),
      );
    });
  }
  STATE_NAMES.forEach((name, state) => out.push(text(14, AXES[state] - 36, name, c.label)));
  out.push(line(40, 418, 56, 418, c.warm, { w: 2.4, cap: "round" }));
  out.push(text(62, 422, "diffractive surface", c.label, { size: SMALL }));
  out.push(
    text(620, 422, "the pairing is this article's choice of comparator", c.muted, {
      anchor: "end",
      size: SMALL,
      italic: true,
    }),
  );

  return (
    <DoFigure
      width={640}
      height={436}
      label="The Canon EF 70-300 DO model and the EF 70-300 IS USM model at their wide, middle and telephoto states, drawn to one scale"
      colors={c}
      title="two 70–300mm patent examples at one scale, each column aligned at the image plane"
      marks={out}
    />
  );
});

export default LikeForLikeDiagram;
