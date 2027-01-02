// Figure 13 of the diffractive-optics series: the four case-study designs, each scaled to the
// same track length, so that the positions of the phase surface and the stop along the track
// can be compared directly.

import { memo } from "react";
import type { ReactNode } from "react";
import { DoFigure, DO_SMALL as SMALL, doColors, line, text } from "./doDiagramShared.js";
import { DO_CASE_STUDIES, drawLens, lensSection, mm } from "./doLensSection.js";

const X0 = 206;
const TRACK = 410;

const DesignsNormalizedTrackDiagram = memo(function DesignsNormalizedTrackDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);
  const out: ReactNode[] = [];

  let y = 46;
  const rows = DO_CASE_STUDIES.map((design) => {
    const section = lensSection(design.lens, design.state);
    const scale = TRACK / section.state.track;
    const half = section.outlines.maxY * scale;
    const yAxis = y + half;
    y += 2 * half + 16;
    return { design, section, scale, yAxis };
  });
  const bottom = y - 8;

  for (const f of [0, 0.25, 0.5, 0.75, 1]) {
    out.push(line(X0 + f * TRACK, 40, X0 + f * TRACK, bottom, c.grid));
    out.push(text(X0 + f * TRACK, bottom + 14, String(f), c.muted, { anchor: "middle", size: SMALL }));
  }
  out.push(
    text(X0 + TRACK / 2, bottom + 30, "position along the track: front vertex 0, image plane 1", c.muted, {
      anchor: "middle",
      size: SMALL,
    }),
  );

  for (const { design, section, scale, yAxis } of rows) {
    const { efl, track, stopZ, phaseZ } = section.state;
    out.push(line(X0 - 8, yAxis, X0 + TRACK + 8, yAxis, c.axis, { dash: "5,4" }));
    out.push(...drawLens(c, section, { x0: X0, yAxis, scale }));
    out.push(text(24, yAxis - 22, design.name, c.label));
    out.push(text(24, yAxis - 6, `f ${mm(efl)} mm, track ${mm(track)} mm`, c.muted, { size: SMALL }));
    out.push(line(24, yAxis + 8, 38, yAxis + 8, c.warm, { w: 2, cap: "round" }));
    out.push(text(44, yAxis + 12, `phase surface at ${((phaseZ ?? 0) / track).toFixed(2)}`, c.label, { size: SMALL }));
    out.push(line(31, yAxis + 19, 31, yAxis + 29, c.label, { w: 1.6 }));
    out.push(text(44, yAxis + 28, `stop at ${(stopZ / track).toFixed(2)}`, c.label, { size: SMALL }));
  }

  return (
    <DoFigure
      width={640}
      height={Math.ceil(bottom + 44)}
      label="Sections of the Nikon 300mm PF, 500mm PF and Z 800 models and the Canon EF 70-300 DO model at its long end, each scaled to the same track length, with the phase surface and the stop marked"
      colors={c}
      title="four designs stretched to one track length: where the surface and the stop sit"
      marks={out}
    />
  );
});

export default DesignsNormalizedTrackDiagram;
