/**
 * Image coordinates on a generalized path, whose terminal point already lies on the sensor.
 *
 * Shifted landings reuse the final physical leg and shared plane/curved-surface intersection routines.
 */

import { imageSurfaceLocalFrame } from "../geometry/imageSurface.js";
import { intersectImagePlane } from "./pathPlanner.js";
import { add, dot, scale, subtract } from "../math/vector.js";
import type { SkewImagePlaneIntercept } from "./rayAdapters.js";
import type { EngineTraceResult, TraceGeometry } from "./types.js";

/**
 * Read the exact landing, or re-land the final physical leg at a shifted image vertex.
 *
 * Positive shift follows the authored image-plane normal. For an axial +z normal and a beam returning toward −z,
 * positive shift increases global z and shortens the final leg.
 *
 * @param geometry - prepared image plane and surface
 * @param trace - ray that reached the image on the generalized path, with hits for shifted landings
 * @param shiftMm - signed image vertex shift along its unit normal in mm
 * @returns image-frame coordinates in mm and the global landing z, or null when the ray does not land
 */
export function foldedImageLanding(
  geometry: TraceGeometry,
  trace: EngineTraceResult<"hits" | "terminal" | "diagnostics">,
  shiftMm = 0,
): SkewImagePlaneIntercept | null {
  if (trace.status !== "ok" || !trace.reachedImagePlane || !Number.isFinite(shiftMm)) return null;
  const { imagePlane, imageSurface } = geometry;
  const frame = imageSurfaceLocalFrame(imagePlane);
  if (!frame) return null;
  const plane = shiftMm === 0 ? imagePlane : { ...imagePlane, point: add(imagePlane.point, scale(frame.ez, shiftMm)) };
  let point = trace.terminalPoint;
  if (shiftMm !== 0) {
    if (!trace.hits) return null;
    // A returning beam may land before or after the nominal endpoint. Start at the last real interaction.
    const origin = trace.hits.at(-1)?.point ?? trace.input.origin;
    const hit = intersectImagePlane(origin, trace.terminalDirection, { imagePlane: plane, imageSurface });
    if (!hit) return null;
    point = hit.point;
  }
  const offset = subtract(point, plane.point);
  const x = dot(offset, frame.ex);
  const y = dot(offset, frame.ey);
  const [u, v] = imageSurface?.toImageCoordinates(x, y) ?? [x, y];
  return Number.isFinite(u) && Number.isFinite(v) ? { x: u, y: v, z: point[2] } : null;
}
