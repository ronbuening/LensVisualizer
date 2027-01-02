// Figure 10 of the diffractive-optics series: four ways the relief is layered, in
// cross-section. Each tint is a different material, and the relief is greatly exaggerated.

import { memo } from "react";
import type { ReactNode } from "react";
import { DoFigure, DO_SMALL as SMALL, doColors, path, poly, text } from "./doDiagramShared.js";
import type { Point, ShapeStyle } from "./doDiagramShared.js";

const LayerStructuresDiagram = memo(function LayerStructuresDiagram({ isDark }: { isDark: boolean }) {
  const c = doColors(isDark);
  const out: ReactNode[] = [];
  const centers = [92, 244, 396, 548];
  const W = 124;
  const period = W / 4;
  // Sawtooth along x: rises to `depth` at each zone's left edge and falls to zero at its right edge.
  const saw = (x0: number, yBase: number, depth: number, up: number): Point[] => {
    const pts: Point[] = [];
    for (let k = 0; k < 4; k++) pts.push([x0 + k * period, yBase - up * depth], [x0 + (k + 1) * period, yBase]);
    return pts;
  };
  const tint = (key: "accent" | "violet" | "warm"): ShapeStyle => ({
    fill: c[key],
    fillOpacity: 0.3,
    stroke: c[key],
    w: 1.2,
    join: "round",
  });
  const glass: ShapeStyle = { fill: c.lensFill, stroke: c.lensStroke, w: 1.2, join: "round" };
  const caption = (cx: number, a: string, b: string) => {
    out.push(text(cx, 226, a, c.label, { anchor: "middle" }));
    if (b) out.push(text(cx, 241, b, c.muted, { anchor: "middle", size: SMALL }));
  };
  const lower = (x0: number, yTop: number, depth: number, style: ShapeStyle, bottom = 196) =>
    out.push(
      path(
        poly([[x0, bottom], [x0, yTop - depth], ...saw(x0, yTop, depth, 1).slice(1), [x0 + W, bottom]], true),
        style,
      ),
    );
  const upper = (x0: number, yBottom: number, depth: number, style: ShapeStyle, topY = 64) =>
    out.push(
      path(
        poly([[x0, topY], [x0, yBottom + depth], ...saw(x0, yBottom, depth, -1).slice(1), [x0 + W, topY]], true),
        style,
      ),
    );

  // a. One relief, facing air.
  let x0 = centers[0] - W / 2;
  lower(x0, 150, 16, glass);
  out.push(text(centers[0], 100, "air", c.muted, { anchor: "middle", size: SMALL }));
  caption(centers[0], "single relief", "in air");

  // b. Two reliefs of different depth facing each other across air.
  x0 = centers[1] - W / 2;
  lower(x0, 172, 12, tint("accent"));
  upper(x0, 104, 18, tint("violet"));
  out.push(text(centers[1], 146, "air", c.muted, { anchor: "middle", size: SMALL }));
  caption(centers[1], "two layers", "separated by an air gap");

  // c. Three relief layers.
  x0 = centers[2] - W / 2;
  lower(x0, 176, 10, tint("accent"));
  out.push(path(poly([[x0, 150], [x0, 122], ...saw(x0, 132, 10, 1).slice(1), [x0 + W, 150]], true), tint("warm")));
  upper(x0, 96, 10, tint("violet"));
  caption(centers[2], "three layers", "");

  // d. Two materials meeting at one relief, no air between.
  x0 = centers[3] - W / 2;
  lower(x0, 140, 20, tint("accent"));
  upper(x0, 140, -20, tint("violet"));
  caption(centers[3], "bonded pair", "no gap");

  out.push(
    text(320, 272, "each tint is a different material; the relief is greatly exaggerated", c.muted, {
      anchor: "middle",
      size: SMALL,
      italic: true,
    }),
  );

  return (
    <DoFigure
      width={640}
      height={288}
      label="Four layer structures in cross-section: a single relief in air, two layers separated by an air gap, three layers, and a bonded pair with no gap"
      colors={c}
      title="how the relief is layered"
      marks={out}
    />
  );
});

export default LayerStructuresDiagram;
