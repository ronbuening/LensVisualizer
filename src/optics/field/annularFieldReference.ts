/**
 * Image-side field reference for an obstructed stop.
 *
 * The two real annulus rays supply the nominal image point and the direction of the whole pair.
 */

import { add, normalize } from "../math/vector.js";
import type { DesignPath } from "../trace/designPath.js";
import { foldedImageLanding } from "../trace/foldedImageLanding.js";
import { skewImagePlaneIntercept, type SkewImagePlaneIntercept } from "../trace/rayAdapters.js";
import type { EngineTraceResult } from "../trace/types.js";
import type { PreparedGeometry, Vec3 } from "../types.js";
import { traceAnnularReferenceRays, type AnnularReferenceRequest } from "./annularReference.js";

type ReferenceTrace = EngineTraceResult<"hits" | "terminal">;

type Landing = SkewImagePlaneIntercept;
type AnnularFieldReference = {
  heightMm: number;
  landAt(shiftMm: number): Landing | null;
} & (
  | { whole: true; partial: false; rays: [ReferenceTrace, ReferenceTrace]; imagePoint: Landing; direction: Vec3 | null }
  | {
      whole: false;
      partial: true;
      rays: [ReferenceTrace, null] | [null, ReferenceTrace];
      imagePoint: Landing;
      direction: null;
    }
  | { whole: false; partial: false; rays: [null, null]; imagePoint: null; direction: null }
);

function meanLanding(upper: Landing, lower: Landing): Landing {
  const x = (upper.x + lower.x) / 2;
  const y = (upper.y + lower.y) / 2;
  return upper.z === undefined || lower.z === undefined ? { x, y } : { x, y, z: (upper.z + lower.z) / 2 };
}

/**
 * Trace and combine the real field reference at the selected aperture and spectrum.
 *
 * Positive `landAt` shift follows the image-plane normal (global +z for an axial +z normal), even after a reflection.
 *
 * @param state - prepared geometry for the current controls
 * @param request - signed field angle in degrees, optional field geometry, channel or explicit spectrum, and aperture
 * @param design - optional trusted sequence shared with the caller’s generalized bundle
 * @returns null for a clear stop, unsupported launch or missing design; an empty pair has a null image point and NaN height
 */
export function annularFieldReference(
  state: PreparedGeometry,
  request: AnnularReferenceRequest,
  design?: DesignPath,
): AnnularFieldReference | null {
  const traced = traceAnnularReferenceRays(state, request, design);
  if (!traced) return null;

  const folded = state.traceGeometry.traversal.kind === "generalized";
  const imageGap = state.surfaces.at(-1)?.d ?? 0;
  const landOne = (ray: ReferenceTrace | null, shiftMm: number): SkewImagePlaneIntercept | null => {
    if (!ray) return null;
    if (folded) return foldedImageLanding(state.traceGeometry, ray, shiftMm);
    // Use a last-vertex-relative origin to keep the original sequential transfer arithmetic.
    return skewImagePlaneIntercept(ray.x, ray.y, ray.ux, ray.uy, 0, imageGap + shiftMm, state.lens.imageSurface);
  };
  const upper = landOne(traced[0].trace, 0);
  const lower = landOne(traced[1].trace, 0);
  const upperRay = traced[0].trace;
  const lowerRay = traced[1].trace;
  const height = (p: SkewImagePlaneIntercept, ray: ReferenceTrace) => {
    if (folded && state.lens.imageSurface) {
      // The folded field scale is measured along the image-plane tangent, even on curved film.
      const { point, normal } = state.imagePlane;
      return (ray.terminalPoint[2] - point[2]) * -normal[1] + (ray.terminalPoint[1] - point[1]) * normal[2];
    }
    return p.x === 0 ? p.y : Math.sign(p.y) * Math.hypot(p.x, p.y);
  };
  const heights = [
    upper && upperRay ? height(upper, upperRay) : null,
    lower && lowerRay ? height(lower, lowerRay) : null,
  ].filter((value) => value !== null);
  const heightMm = heights.reduce((sum, value) => sum + value, 0) / heights.length;

  if (upper && upperRay && lower && lowerRay) {
    const imagePoint = meanLanding(upper, lower);
    return {
      whole: true,
      partial: false,
      rays: [upperRay, lowerRay],
      imagePoint,
      heightMm,
      direction: normalize(add(upperRay.terminalDirection, lowerRay.terminalDirection)),
      landAt(shiftMm) {
        if (shiftMm === 0) return imagePoint;
        const a = landOne(upperRay, shiftMm);
        const b = landOne(lowerRay, shiftMm);
        return a && b ? meanLanding(a, b) : null;
      },
    };
  }
  const partial = (
    imagePoint: Landing,
    ray: ReferenceTrace,
    rays: [ReferenceTrace, null] | [null, ReferenceTrace],
  ): AnnularFieldReference => ({
    whole: false,
    partial: true,
    rays,
    imagePoint,
    heightMm,
    direction: null,
    landAt: (shiftMm) => (shiftMm === 0 ? imagePoint : landOne(ray, shiftMm)),
  });
  if (upper && upperRay) return partial(upper, upperRay, [upperRay, null]);
  if (lower && lowerRay) return partial(lower, lowerRay, [null, lowerRay]);
  return {
    whole: false,
    partial: false,
    rays: [null, null],
    imagePoint: null,
    heightMm,
    direction: null,
    landAt: () => null,
  };
}
