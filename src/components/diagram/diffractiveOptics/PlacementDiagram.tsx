// Figure 12 of the diffractive-optics series: the same telephoto with its diffractive
// surface near the front, where the beam is tall and stray light reaches it, and further
// back, where the beam is smaller and the barrel shelters it.

import { memo } from "react";
import type { ReactNode } from "react";
import {
  DoFigure,
  DO_SMALL as SMALL,
  doColors,
  arrow,
  head,
  lensShape,
  line,
  path,
  poly,
  text,
  zoneTeeth,
} from "./doDiagramShared.js";
import type { Point } from "./doDiagramShared.js";

const PlacementDiagram = memo(function PlacementDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);
  const out: ReactNode[] = [];
  const xf = 150;
  const xr = 330;
  const xs = 560;
  const yIn = 40;
  const yRear = 14;
  const rows = [
    { y: 130, xd: 164, label: "near the front: full beam height and most leverage, but exposed" },
    { y: 284, xd: 268, label: "further back: sheltered and smaller, with less leverage" },
  ];
  for (const row of rows) {
    const { y, xd } = row;
    out.push(text(32, y - 84, row.label, c.label));
    out.push(line(24, y, 612, y, c.axis, { dash: "5,4" }));
    // Barrel and hood.
    for (const s of [-1, 1]) {
      out.push(
        path(
          poly([
            [70, y + s * 54],
            [xf, y + s * 54],
            [xr, y + s * 26],
            [xs - 12, y + s * 30],
          ]),
          { stroke: c.other, w: 1.6, join: "round" },
        ),
      );
      out.push(line(24, y + s * yIn, xf, y + s * yIn, c.accent, { w: 1.2 }));
      out.push(line(xf, y + s * yIn, xr, y + s * yRear, c.accent, { w: 1.2 }));
      out.push(line(xr, y + s * yRear, xs, y, c.accent, { w: 1.2 }));
    }
    out.push(path(lensShape(xf, y, 50, 3, 6), { fill: c.lensFill, stroke: c.lensStroke, w: 1.4 }));
    out.push(path(lensShape(xr, y, 22, 8, -2.5), { fill: c.lensFill, stroke: c.lensStroke, w: 1.4 }));
    out.push(line(xs, y - 32, xs, y + 32, c.label, { w: 1.5 }));
    // The diffractive surface and the beam height on it.
    const beam = yIn - ((yIn - yRear) * (xd - xf)) / (xr - xf);
    const half = beam + 5;
    out.push(path(poly(zoneTeeth(xd, y, half, 6, 3.5, 1)), { stroke: c.warm, w: 2, join: "round" }));
    out.push(line(xd, y - half, xd, y + half, c.warm, { w: 1 }));
    out.push(line(xd + 14, y, xd + 14, y - beam, c.label, { w: 1.2 }));
    out.push(head(xd + 14, y - beam, -Math.PI / 2, c.label, 5));
    out.push(head(xd + 14, y, Math.PI / 2, c.label, 5));
    out.push(text(xd + 20, y - beam / 2 + 4, "y", c.label));
    // Light from outside the field.
    const slope = Math.tan((28 * Math.PI) / 180);
    const start: Point = [34, y - 68];
    const atFront: Point = [xf, start[1] + slope * (xf - start[0])];
    if (xd < 200) {
      const hit: Point = [xd, atFront[1] + slope * (xd - xf)];
      out.push(arrow(start[0], start[1], hit[0], hit[1], c.violet, { dash: "5,4", w: 1.3 }));
      for (const a of [-40, 0, 40]) {
        const rad = (a * Math.PI) / 180;
        out.push(
          line(
            hit[0] + 4 * Math.cos(rad),
            hit[1] + 4 * Math.sin(rad),
            hit[0] + 20 * Math.cos(rad),
            hit[1] + 20 * Math.sin(rad),
            c.violet,
            { w: 1.2 },
          ),
        );
      }
    } else {
      // The same ray reaches the tapering barrel before it reaches the surface.
      const t = (54 - (atFront[1] - y)) / (slope + 28 / (xr - xf));
      const wall: Point = [xf + t, atFront[1] + slope * t];
      out.push(arrow(start[0], start[1], wall[0], wall[1], c.violet, { dash: "5,4", w: 1.3 }));
      out.push(text(wall[0] + 4, wall[1] + 16, "stopped by the barrel", c.violet, { size: SMALL }));
    }
    out.push(
      text(378, y - 40, row.xd < 200 ? "large y: strong leverage" : "small y: weak leverage", c.muted, { size: SMALL }),
    );
    out.push(text(xs + 6, y - 22, "sensor", c.muted, { size: SMALL }));
  }
  out.push(text(100, 130 - 60, "light from outside the field", c.violet, { size: SMALL }));
  out.push(
    text(608, 356, "leverage on axial color grows as y²", c.muted, { anchor: "end", size: SMALL, italic: true }),
  );

  return (
    <DoFigure
      width={640}
      height={368}
      label="A telephoto drawn twice, with the diffractive surface near the front where the beam is tall and stray light reaches it, and further back where the beam is smaller and the barrel shelters it"
      colors={c}
      title="where the surface sits: leverage against exposure"
      marks={out}
    />
  );
});

export default PlacementDiagram;
