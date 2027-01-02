// Figure 14 of the diffractive-optics series: the same four designs with each focal length
// drawn to one width, so that the track length reads directly as the telephoto ratio. The
// shaded band is the length each design saves against its own focal length.

import { memo } from "react";
import type { ReactNode } from "react";
import { DoFigure, DO_SMALL as SMALL, doColors, line, rect, text } from "./doDiagramShared.js";
import { DO_CASE_STUDIES, IMAGE_HALF_MM, drawLens, lensSection, mm } from "./doLensSection.js";

const X0 = 36;
const FOCAL = 468;

const DesignsCommonScaleDiagram = memo(function DesignsCommonScaleDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);
  const out: ReactNode[] = [];

  let y = 76;
  const rows = DO_CASE_STUDIES.map((design) => {
    const section = lensSection(design.lens, design.state);
    const scale = FOCAL / section.state.efl;
    const half = section.outlines.maxY * scale;
    const yAxis = y + 20 + half;
    y += 20 + 2 * half + 14;
    return { design, section, scale, half, yAxis };
  });
  const bottom = y - 6;

  out.push(
    text(X0 + FOCAL / 2, 44, "distance from the front vertex, in focal lengths", c.muted, {
      anchor: "middle",
      size: SMALL,
    }),
  );
  out.push(text(X0 + FOCAL + 12, 44, "track ÷ f", c.muted, { size: SMALL }));
  for (const f of [0, 0.25, 0.5, 0.75, 1]) {
    const x = X0 + f * FOCAL;
    out.push(line(x, 64, x, bottom, f === 1 ? c.axis : c.grid, f === 1 ? { dash: "6,4", w: 1.5 } : {}));
    out.push(text(x, 60, f === 0 ? "0" : f === 1 ? "1 f" : `${f} f`, c.muted, { anchor: "middle", size: SMALL }));
  }

  for (const { design, section, scale, half, yAxis } of rows) {
    const { efl, track } = section.state;
    const ratio = track / efl;
    const xImage = X0 + scale * track;
    const band = Math.min(half, IMAGE_HALF_MM * scale);
    out.push(rect(xImage, yAxis - band, X0 + FOCAL - xImage, 2 * band, { fill: c.accent, fillOpacity: 0.12 }));
    out.push(line(X0 - 8, yAxis, X0 + FOCAL + 8, yAxis, c.axis, { dash: "5,4" }));
    out.push(...drawLens(c, section, { x0: X0, yAxis, scale }));
    out.push(
      text((xImage + X0 + FOCAL) / 2, yAxis - 5, `${((1 - ratio) * 100).toFixed(0)}% shorter than f`, c.accent, {
        anchor: "middle",
        size: SMALL,
      }),
    );
    out.push(text(X0 + FOCAL + 12, yAxis + 4, `T = ${ratio.toFixed(3)}`, c.label));
    out.push(text(X0, yAxis - half - 8, design.name, c.label));
    out.push(
      text(X0 + design.name.length * 6.6 + 12, yAxis - half - 8, `f ${mm(efl)} mm, track ${mm(track)} mm`, c.muted, {
        size: SMALL,
      }),
    );
  }

  return (
    <DoFigure
      width={640}
      height={Math.ceil(bottom + 14)}
      label="The same four models scaled so that each focal length has the same width, showing the track length of each as a share of its focal length"
      colors={c}
      title="four designs with the focal length drawn to one width: length as a share of it"
      marks={out}
    />
  );
});

export default DesignsCommonScaleDiagram;
