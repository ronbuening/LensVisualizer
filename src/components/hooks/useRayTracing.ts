/**
 * useRayTracing — Orchestrator hook composing on-axis, off-axis, and
 * chromatic ray sub-hooks.
 *
 * This thin wrapper computes the shared focusK convergence parameter
 * and delegates to useOnAxisRays, useOffAxisRays, and useChromaticRays.
 */

import { useMemo } from "react";
import { conjugateKForRuntimeLens as conjugateK } from "../../optics/fieldGeometry.js";
import { isFiniteOnlyFocus } from "../../optics/optics.js";
import useOnAxisRays from "./useOnAxisRays.js";
import useOffAxisRays from "./useOffAxisRays.js";
import useChromaticRays from "./useChromaticRays.js";
import type { RaySegment } from "./useOnAxisRays.js";
import type { ChromaticRaySegment } from "./useChromaticRays.js";
import type { RuntimeLens, ChromaticRayFanSpread, ChromaticRayFanSpreadByAxis } from "../../types/optics.js";
import type { OffAxisMode, RayDensity } from "../../types/state.js";
import type { PerspectiveTraceContext } from "../../optics/perspective.js";
import type { AnalysisClient } from "./analysisWorkerClient.js";

interface UseRayTracingParams {
  analysisClient?: AnalysisClient | null;
  sliderInteracting?: boolean;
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
  showOnAxis: boolean;
  showOffAxis: OffAxisMode;
  showChromatic: boolean;
  chromR: boolean;
  chromG: boolean;
  chromB: boolean;
  chromV: boolean;
  lensKey: string;
}

interface UseRayTracingResult {
  chromaticSpreadStale: boolean;
  focusK: number;
  rays: RaySegment[];
  offAxisRays: RaySegment[];
  chromaticRays: ChromaticRaySegment[];
  chromaticRayFanSpread: ChromaticRayFanSpread | null;
  chromaticRayFanSpreads: ChromaticRayFanSpreadByAxis;
  /** First error from a traced fan, or null. */
  rayError: unknown;
}

export default function useRayTracing({
  analysisClient,
  sliderInteracting,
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
  rayTracksF: requestedRayTracksF,
  showOnAxis,
  showOffAxis,
  showChromatic,
  chromR,
  chromG,
  chromB,
  chromV,
  lensKey,
}: UseRayTracingParams): UseRayTracingResult {
  const rayTracksF = requestedRayTracksF || (L !== undefined && isFiniteOnlyFocus(L));
  /* Moved fans launch from camera-space scene directions. Only centered fans
   * use the conjugate correction to set their entrance slopes. */
  const needsFocusK =
    rayTracksF &&
    !perspectiveTraceContext?.pose.active &&
    (showOnAxis || showOffAxis !== "off") &&
    (!showChromatic || chromR || chromG || chromB || chromV);
  const focusK = useMemo(
    () => (L && needsFocusK ? conjugateK(focusT, zoomT, L, aberrationT) : 0),
    [focusT, zoomT, aberrationT, needsFocusK, L],
  );

  const { segments: rays, error: onAxisError } = useOnAxisRays({
    enabled: showOnAxis && !showChromatic,
    L,
    zPos,
    IMG_MM,
    focusT,
    zoomT,
    aberrationT,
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
  });

  const { segments: offAxisRays, error: offAxisError } = useOffAxisRays({
    L,
    zPos,
    IMG_MM,
    focusT,
    zoomT,
    aberrationT,
    sx,
    sy,
    clampedRayEnd,
    perspectiveTraceContext,
    currentPhysStopSD,
    currentEPSD,
    rayDensity,
    rayTracksF,
    focusK,
    showOffAxis: showChromatic ? "off" : showOffAxis,
    lensKey,
  });

  const {
    chromaticRays,
    chromaticRayFanSpread,
    chromaticRayFanSpreads,
    chromaticSpreadStale,
    error: chromaticError,
  } = useChromaticRays({
    analysisClient,
    sliderInteracting,
    L,
    zPos,
    IMG_MM,
    focusT,
    zoomT,
    aberrationT,
    sx,
    sy,
    clampedRayEnd,
    perspectiveTraceContext,
    currentPhysStopSD,
    currentEPSD,
    rayDensity,
    rayTracksF,
    focusK,
    showChromatic,
    showOnAxis,
    showOffAxis,
    chromR,
    chromG,
    chromB,
    chromV,
    lensKey,
  });

  const rayError = onAxisError ?? offAxisError ?? chromaticError ?? null;

  return {
    focusK,
    rays,
    offAxisRays,
    chromaticRays,
    chromaticRayFanSpread,
    chromaticRayFanSpreads,
    chromaticSpreadStale,
    rayError,
  };
}
