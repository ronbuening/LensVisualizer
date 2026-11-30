/**
 * Shared ray-segment compilation and fan-launch utilities used by the on-axis, off-axis,
 * and chromatic ray-tracing hooks.
 *
 * Pure functions — no React dependencies.
 */

import { CHROMATIC_CHANNEL_ORDER } from "../../optics/chromatic.js";
import { axialFanSemiDiameterForRuntimeLens } from "../../optics/fieldGeometry.js";
import type { RaySegment } from "./useOnAxisRays.js";
import type { ChromaticChannel, RuntimeLens } from "../../types/optics.js";

export interface FanLaunchInput {
  L: RuntimeLens;
  focusT: number;
  zoomT: number;
  aberrationT: number;
  currentPhysStopSD: number;
  currentEPSD: number;
  rayTracksF: boolean;
  focusK: number;
}

/**
 * Launch semi-height at the first vertex for a diagram fan whose fractions scale it: the on-axis fan's heights, or an
 * off-axis slope fan's offsets about its chief.
 *
 * Tracks Focus launches a ray at height h with slope h × focusK, so the fan leaves the axial object point. Its height
 * is then where that fan meets the stop rim (`axialFanSemiDiameterForRuntimeLens`), not the collimated paraxial entrance
 * pupil, which can recede to infinity near 1:1 on a macro lens and put every launch outside the front rim. The paraxial
 * offset of a ray from its chief maps to the stop the same way off axis. Parallel rays, infinity focus and folded paths
 * keep the paraxial entrance pupil.
 *
 * @returns launch semi-height in mm
 */
export function fanLaunchSemiDiameter({
  L,
  focusT,
  zoomT,
  aberrationT,
  currentPhysStopSD,
  currentEPSD,
  rayTracksF,
  focusK,
}: FanLaunchInput): number {
  if (!rayTracksF || focusK === 0) return currentEPSD;
  return axialFanSemiDiameterForRuntimeLens(currentPhysStopSD, focusK, focusT, zoomT, L, aberrationT) ?? currentEPSD;
}

function polylinePoints(points: number[][]): string {
  return points.map((point) => `${point[0]},${point[1]}`).join(" ");
}

/**
 * Compile traced ray points into a RaySegment with solid (sp) and ghost (gp) polylines.
 *
 * @param pts           — traced surface intersection points [[z, y], ...]
 * @param ghostPts      — clipped trace points; display uses only the first clip point
 * @param u             — exit slope of the ray
 * @param clipped       — true if the ray was clipped by the aperture stop
 * @param sx            — z → SVG-x coordinate transform
 * @param sy            — y → SVG-y coordinate transform
 * @param clampedRayEnd — projects a ray to a target z, clamped to viewport
 * @param IMG_MM        — image plane z-position (mm)
 * @param endOverride   — if provided, used instead of clampedRayEnd for the final point
 *                        (e.g. edge-projection endpoint in off-axis mode)
 * @param reachedImagePlane — whether the supplied points already reach the target plane
 * @param extendUnreached — whether to synthesize a viewport-clamped final transfer
 */
export function compileRaySegment(
  pts: number[][],
  ghostPts: number[][],
  u: number,
  clipped: boolean,
  sx: (z: number) => number,
  sy: (y: number) => number,
  clampedRayEnd: (lastZ: number, lastY: number, u: number, targetZ: number) => [number, number],
  IMG_MM: number,
  endOverride?: number[],
  reachedImagePlane = false,
  extendUnreached = true,
): RaySegment {
  const sp: number[][] = pts.map(([z, yy]) => [sx(z), sy(yy)]);
  let gp: number[][] = [];

  if (clipped && ghostPts.length > 0) {
    const lastSolid = pts[pts.length - 1];
    const firstGhost = ghostPts[0];
    if (lastSolid && firstGhost) {
      // Later clipped diagnostics can be far outside the viewport; render only
      // the first clipped span so zoomed SVG bounds stay finite.
      gp.push([sx(lastSolid[0]), sy(lastSolid[1])]);
      gp.push([sx(firstGhost[0]), sy(firstGhost[1])]);
    }
  }
  if (!clipped && !reachedImagePlane && extendUnreached) {
    const last = pts[pts.length - 1];
    if (last) {
      sp.push(endOverride ?? clampedRayEnd(last[0], last[1], u, IMG_MM));
    }
  }

  const spPoints = polylinePoints(sp);
  const gpPoints = polylinePoints(gp);
  return { sp, gp, spPoints, gpPoints };
}

/**
 * Build an array of active chromatic channels from individual toggle flags.
 */
export function filterChannels(chromR: boolean, chromG: boolean, chromB: boolean, chromV: boolean): ChromaticChannel[] {
  const active = { R: chromR, G: chromG, B: chromB, V: chromV };
  return CHROMATIC_CHANNEL_ORDER.filter((channel) => active[channel]);
}
