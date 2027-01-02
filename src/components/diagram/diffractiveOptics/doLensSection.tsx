// Lens-section drawing shared by the catalog-based figures of the diffractive-optics series
// (13, 14, 15, 19 and 20). Geometry comes from doLensOutlines.ts; nothing is traced here.

import type { ReactNode } from "react";
import { line, path, poly } from "./doDiagramShared.js";
import type { DoColors, Point, ShapeStyle } from "./doDiagramShared.js";
import { DO_LENS_OUTLINES } from "./doLensOutlines.js";
import type { DoLensKey, LensOutlines, LensOutlineState } from "./doLensOutlines.js";

/** Half-diagonal of the 35mm frame in mm; the image plane is drawn to this height. */
export const IMAGE_HALF_MM = 21.63;

/** The four case-study designs, with the elements and groups the catalog files single out. */
export const DO_CASE_STUDIES: ReadonlyArray<{
  lens: DoLensKey;
  state: number;
  name: string;
  /** Element ids of the ED and SR elements and of the focusing and stabilizing groups. */
  ed: number[];
  sr: number[];
  focus: number[];
  stabilizer: number[];
  stabilizerName: string;
}> = [
  {
    lens: "pf300",
    state: 0,
    name: "AF-S 300mm f/4E PF",
    ed: [2],
    sr: [],
    focus: [9, 10],
    stabilizer: [13, 14, 15],
    stabilizerName: "VR",
  },
  {
    lens: "pf500",
    state: 0,
    name: "AF-S 500mm f/5.6E PF",
    ed: [14, 15, 17],
    sr: [],
    focus: [9, 10],
    stabilizer: [13, 14, 15],
    stabilizerName: "VR",
  },
  {
    lens: "z800",
    state: 0,
    name: "Z 800mm f/6.3",
    ed: [8, 15, 18],
    sr: [10],
    focus: [11],
    stabilizer: [],
    stabilizerName: "VR",
  },
  {
    lens: "do70300",
    state: 2,
    name: "EF 70–300 DO, long end",
    ed: [],
    sr: [],
    focus: [14, 15, 16],
    stabilizer: [4, 5, 6],
    stabilizerName: "IS",
  },
];

/** A length in mm to one decimal, rounding a stored half such as 190.45 up, as the article's tables do. */
export function mm(value: number): string {
  return (Math.round(value * 10 + 1e-6) / 10).toFixed(1);
}

export interface LensSection {
  outlines: LensOutlines;
  state: LensOutlineState;
}

export function lensSection(lens: DoLensKey, state = 0): LensSection {
  const outlines = DO_LENS_OUTLINES[lens];
  return { outlines, state: outlines.states[state] };
}

/** Axial centre of a group in a state, in mm from the front vertex. */
export function groupCentre({ outlines, state }: LensSection, group: number): number {
  const { first, last } = outlines.groups[group];
  return (state.z[first] + state.z2[last]) / 2;
}

/** Keep the part of a closed polygon on or above the axis (screen y <= yAxis). */
function clipUpper(points: Point[], yAxis: number): Point[] {
  const kept: Point[] = [];
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    const aIn = a[1] <= yAxis;
    if (aIn) kept.push(a);
    if (aIn !== b[1] <= yAxis) {
      const t = (yAxis - a[1]) / (b[1] - a[1]);
      kept.push([a[0] + t * (b[0] - a[0]), yAxis]);
    }
  });
  return kept;
}

const pairs = (flat: readonly number[]): Point[] =>
  Array.from({ length: flat.length / 2 }, (_, i): Point => [flat[2 * i], flat[2 * i + 1]]);

interface DrawLensOptions {
  /** Screen x of the front vertex, screen y of the axis, and pixels per mm. */
  x0: number;
  yAxis: number;
  scale: number;
  /** Style for an element that should stand out, by element id; null keeps the ordinary glass style. */
  styleFor?: (elementId: number) => ShapeStyle | null;
  /** Draw only the half above the axis. */
  upperOnly?: boolean;
  strokeW?: number;
}

/**
 * Draw one lens section: its elements, diffractive surface, stop and image plane.
 *
 * @param c - figure palette
 * @param section - lens outlines and the zoom state to draw
 * @param options - placement, scale and optional element styling
 * @returns the section's marks, back to front
 */
export function drawLens(
  c: DoColors,
  { outlines, state }: LensSection,
  { x0, yAxis, scale, styleFor, upperOnly = false, strokeW = 1 }: DrawLensOptions,
): ReactNode[] {
  const out: ReactNode[] = [];
  const X = (z: number) => x0 + scale * z;
  outlines.elements.forEach((element, i) => {
    let points = pairs(element.outline).map(([z, y]): Point => [X(state.z[i] + z), yAxis + scale * y]);
    if (upperOnly) points = clipUpper(points, yAxis);
    const style = styleFor?.(element.id) ?? { fill: c.lensFill, stroke: c.lensStroke };
    out.push(path(poly(points, true), { ...style, w: strokeW, join: "round" }));
  });
  if (outlines.phase && state.phaseZ !== null) {
    const vertex = state.phaseZ;
    let points = pairs(outlines.phase).map(([z, y]): Point => [X(vertex + z), yAxis + scale * y]);
    if (upperOnly) points = points.filter((point) => point[1] <= yAxis + 1e-6);
    out.push(path(poly(points), { stroke: c.warm, w: Math.max(1.6, strokeW + 0.8), cap: "round", join: "round" }));
  }
  /* Stop: a tick on each side of the opening. */
  const xStop = X(state.stopZ);
  const inner = outlines.stopSd * scale;
  const outer = inner + Math.max(5, 4 * scale);
  out.push(line(xStop, yAxis - outer, xStop, yAxis - inner, c.label, { w: 1.6 }));
  if (!upperOnly) out.push(line(xStop, yAxis + inner, xStop, yAxis + outer, c.label, { w: 1.6 }));
  /* Image plane, to the height of the 35mm frame's corner. */
  const xImage = X(state.track);
  const imageHalf = IMAGE_HALF_MM * scale;
  out.push(line(xImage, yAxis - imageHalf, xImage, upperOnly ? yAxis : yAxis + imageHalf, c.label, { w: 1.6 }));
  return out;
}
