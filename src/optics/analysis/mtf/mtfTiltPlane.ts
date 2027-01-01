/** Lens-relative sensor plane for rotation about camera x. Heights increase down the sensor. */
import type { MtfTilt } from "../../../types/mtf.js";
import type { Vec3 } from "../../types.js";

export interface MtfSensorPlane {
  sin: number;
  cos: number;
  /** Intersection with the optical axis, in lens coordinates. */
  axisZ: number;
  /** Signed height of that intersection on the sensor. */
  axisHeightMm: number;
}

/** Translate the sensor along its fixed normal without moving the mechanical pivot. */
export function mtfSensorPlane(tilt: MtfTilt, shiftMm: number, imgZ: number, offset: number): MtfSensorPlane {
  const angle = (tilt.tiltDeg * Math.PI) / 180;
  const sin = Math.sin(angle);
  const cos = Math.cos(angle);
  const along = (offset - tilt.pivotOffsetMm) / cos;
  return {
    sin,
    cos,
    axisZ: imgZ + tilt.pivotOffsetMm + along,
    axisHeightMm: -shiftMm - sin * along,
  };
}

/** Land the final segment in sensor mm relative to the axis crossing.
 * Keep the full blur footprint even when it extends outside the frame. */
export function mtfSensorLanding(
  plane: MtfSensorPlane,
  { terminalPoint: p, terminalDirection: d }: { terminalPoint: Vec3; terminalDirection: Vec3 },
): { x: number; y: number } | null {
  const denom = plane.sin * d[1] + plane.cos * d[2];
  if (!(denom > 1e-12)) return null;
  const distance = (plane.cos * (plane.axisZ - p[2]) - plane.sin * p[1]) / denom;
  if (!(distance >= -1e-9)) return null;
  return { x: p[0] + distance * d[0], y: (p[1] + distance * d[1]) / plane.cos };
}
