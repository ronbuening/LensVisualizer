/**
 * useOnAxisRays — Computes on-axis ray fan segments.
 *
 * Traces a fan of rays parallel to the optical axis, or, when rayTracksF is
 * true, leaving the axial object point. Each ray enters at height
 * h = fraction × the fan's launch semi-height (the paraxial EP radius for a
 * parallel fan; where the object-point fan meets the stop rim otherwise).
 * "Solid" segments (sp) show the real traced path; "ghost" segments (gp)
 * show the extrapolated path of rays clipped by the aperture stop.
 */
import { useMemo } from "react";
import { traceRay } from "../../optics/optics.js";
import { tracePerspectiveDiagramFan } from "../../optics/perspective.js";
import type { PerspectiveTraceContext } from "../../optics/perspective.js";
import { obstructionAwareRayFractionsForDensity } from "../../optics/optics.js";
import type { RuntimeLens } from "../../types/optics.js";
import type { RayDensity } from "../../types/state.js";
import { centeredFanLaunchSemiDiameter, compileRaySegment } from "./raySegmentUtils.js";

export interface RaySegment {
  sp: number[][];
  gp: number[][];
  spPoints: string;
  gpPoints: string;
}

interface UseOnAxisRaysParams {
  enabled?: boolean;
  L: RuntimeLens | undefined;
  zPos: number[];
  IMG_MM: number;
  focusT: number;
  zoomT: number;
  aberrationT?: number;
  sx: (z: number) => number;
  sy: (y: number) => number;
  clampedRayEnd: (lastZ: number, lastY: number, u: number, targetZ: number) => [number, number];
  perspectiveTraceContext?: PerspectiveTraceContext;
  currentPhysStopSD: number;
  currentEPSD: number;
  rayDensity: RayDensity;
  rayTracksF: boolean;
  focusK: number;
  lensKey: string;
}

interface UseOnAxisRaysResult {
  segments: RaySegment[];
  error: unknown;
}

export const EMPTY_RAY_FAN = Object.freeze({ segments: [], error: null });
Object.freeze(EMPTY_RAY_FAN.segments);

export default function useOnAxisRays({
  enabled = true,
  L,
  zPos,
  IMG_MM,
  focusT,
  zoomT,
  aberrationT = 0,
  sx,
  sy,
  clampedRayEnd,
  perspectiveTraceContext,
  currentPhysStopSD,
  currentEPSD,
  rayDensity,
  rayTracksF,
  focusK,
  lensKey,
}: UseOnAxisRaysParams): UseOnAxisRaysResult {
  return useMemo((): UseOnAxisRaysResult => {
    if (!enabled || !L) return EMPTY_RAY_FAN;
    try {
      const out: RaySegment[] = [];
      const fractions = obstructionAwareRayFractionsForDensity(L, L.rayFractions, rayDensity, currentEPSD);
      if (perspectiveTraceContext?.pose.active) {
        const fan = tracePerspectiveDiagramFan({
          context: perspectiveTraceContext,
          sceneDirectionCamera: [0, 0, 1],
          pupilSemiDiameterMm: currentEPSD,
          stopSemiDiameterMm: currentPhysStopSD,
          fractions,
        });
        for (const sample of fan?.samples ?? []) {
          const result = sample.diagramTrace.ray;
          out.push(
            compileRaySegment(
              result.pts,
              result.ghostPts,
              result.u,
              result.clipped,
              sx,
              sy,
              clampedRayEnd,
              IMG_MM,
              undefined,
              result.reachedImagePlane,
              false,
            ),
          );
        }
        return { segments: out, error: null };
      }

      const launchSD = centeredFanLaunchSemiDiameter({
        L,
        focusT,
        zoomT,
        aberrationT,
        currentPhysStopSD,
        currentEPSD,
        rayTracksF,
        focusK,
      });
      for (const f of fractions) {
        const h = f * launchSD;
        const uIn = rayTracksF ? h * focusK : 0;
        const result = traceRay(h, uIn, zPos, focusT, zoomT, currentPhysStopSD, true, L, aberrationT);
        out.push(
          compileRaySegment(
            result.pts,
            result.ghostPts,
            result.u,
            result.clipped,
            sx,
            sy,
            clampedRayEnd,
            IMG_MM,
            undefined,
            result.reachedImagePlane,
          ),
        );
      }
      return { segments: out, error: null };
    } catch (e) {
      console.error(`[useOnAxisRays] On-axis ray trace failed for "${lensKey}":`, e);
      return { segments: [], error: e };
    }
  }, [
    enabled,
    zPos,
    focusT,
    zoomT,
    aberrationT,
    sx,
    sy,
    currentPhysStopSD,
    currentEPSD,
    rayDensity,
    rayTracksF,
    focusK,
    L,
    IMG_MM,
    lensKey,
    clampedRayEnd,
    perspectiveTraceContext,
  ]);
}
