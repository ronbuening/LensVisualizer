// Figure 19 of the diffractive-optics series: the Canon EF 70-300 DO model at its wide,
// middle and telephoto states, aligned at the image plane, with a dashed line following each
// group from state to state.

import { memo } from "react";
import type { ReactNode } from "react";
import { DoFigure, DO_SMALL as SMALL, doColors, line, path, poly, text } from "./doDiagramShared.js";
import type { Point } from "./doDiagramShared.js";
import { drawLens, groupCentre, lensSection, mm } from "./doLensSection.js";

const SCALE = 2.1;
const X_IMAGE = 606;
const STATE_NAMES = ["wide", "middle", "tele"];

const ZoomStatesDiagram = memo(function ZoomStatesDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);
  const out: ReactNode[] = [];
  const sections = [0, 1, 2].map((state) => lensSection("do70300", state));
  const half = sections[0].outlines.maxY * SCALE;
  const axes = [58 + half, 58 + half + 138, 58 + half + 276];
  const screenX = (state: number, z: number) => X_IMAGE - SCALE * (sections[state].state.track - z);

  out.push(line(40, 46, 56, 46, c.warm, { w: 2.4, cap: "round" }));
  out.push(text(62, 50, "diffractive surface", c.label, { size: SMALL }));
  out.push(line(206, 41, 206, 51, c.label, { w: 1.6 }));
  out.push(text(214, 50, "stop", c.label, { size: SMALL }));
  out.push(line(262, 46, 284, 46, c.muted, { dash: "4,3" }));
  out.push(text(290, 50, "path of each group between states", c.label, { size: SMALL }));

  /* Group paths go down first, so the sections draw over them. */
  const groups = sections[0].outlines.groups.map((_, group) =>
    sections.map((section, state) => screenX(state, groupCentre(section, group))),
  );
  for (const xs of groups) {
    out.push(path(poly(xs.map((x, state): Point => [x, axes[state]])), { stroke: c.muted, dash: "4,3" }));
  }

  sections.forEach((section, state) => {
    const yAxis = axes[state];
    const x0 = screenX(state, 0);
    out.push(line(x0 - 10, yAxis, X_IMAGE + 8, yAxis, c.axis, { dash: "5,4" }));
    out.push(...drawLens(c, section, { x0, yAxis, scale: SCALE, strokeW: 1.1 }));
    out.push(text(24, yAxis - 14, STATE_NAMES[state], c.label));
    out.push(text(24, yAxis + 2, `f ${mm(section.state.efl)} mm`, c.muted, { size: SMALL }));
    out.push(text(24, yAxis + 17, `track ${mm(section.state.track)} mm`, c.muted, { size: SMALL }));
  });

  const yLabel = axes[2] + half + 16;
  groups.forEach((xs, group) => {
    out.push(text(xs[2], yLabel, `L${group + 1}`, c.label, { anchor: "middle", size: SMALL }));
  });
  out.push(text(X_IMAGE, yLabel, "image", c.muted, { anchor: "end", size: SMALL }));
  out.push(
    text(24, yLabel + 22, "L1 carries the diffractive surface; L2 is the stabilizing group; L6 focuses", c.muted, {
      size: SMALL,
    }),
  );

  return (
    <DoFigure
      width={640}
      height={Math.ceil(yLabel + 36)}
      label="The Canon EF 70-300 DO model at its wide, middle and telephoto states, aligned at the image plane, with the path of each group between states"
      colors={c}
      title="the EF 70–300 DO model at its three printed states, image plane fixed"
      marks={out}
    />
  );
});

export default ZoomStatesDiagram;
