/**
 * Coma data hook — shares drawer requests and isolates detail-field variants.
 * The context owns caching and centered/movement availability assertions.
 */

import { useMemo } from "react";
import { useAnalysisJob, useTabAnalysisRequest } from "../../../hooks/useAnalysisJob.js";
import { createAnalysisRequest } from "../../../../optics/analysis.js";
import { stateWithZ } from "../../../../optics/optics.js";
import usePreparedAnalysisState from "../usePreparedAnalysisState.js";
import type { PreparedOpticalState } from "../../../../optics/types.js";
import type { AnalysisComputationContext } from "../../../../optics/analysis.js";
import type { AnalysisResult } from "../../../hooks/analysisTransport.js";
import type { RuntimeLens } from "../../../../types/optics.js";
import type { FieldGeometryState } from "../../../../optics/fieldGeometry.js";

interface Params {
  L: RuntimeLens;
  zPos: number[];
  focusT: number;
  zoomT: number;
  aberrationT?: number;
  currentEPSD: number;
  currentPhysStopSD: number;
  detailFieldFraction?: number;
  fieldGeometry?: FieldGeometryState | null;
  preparedState?: PreparedOpticalState | null;
  analysisContext?: AnalysisComputationContext;
}

export default function useComaData({
  L,
  zPos,
  focusT,
  zoomT,
  aberrationT = 0,
  currentEPSD,
  currentPhysStopSD,
  detailFieldFraction,
  fieldGeometry,
  preparedState,
  analysisContext,
}: Params): AnalysisResult<"computeComaAnalysis"> | undefined {
  const state = usePreparedAnalysisState({
    L,
    focusT,
    zoomT,
    aberrationT,
    preparedState: analysisContext?.preparedState ?? preparedState,
  });
  const sharedRequest = useTabAnalysisRequest(analysisContext);
  const request = useMemo(() => {
    if (sharedRequest && (detailFieldFraction === undefined || !analysisContext)) return sharedRequest;
    // A detail field is its own request; retain the override path's supplied aperture/field.
    return createAnalysisRequest({
      preparedState: analysisContext || preparedState ? state : stateWithZ(state, zPos),
      dynamicEFL: L.EFL,
      currentEPSD,
      currentPhysStopSD,
      fieldGeometry,
      sampling: detailFieldFraction === undefined ? undefined : { comaDetailFieldFraction: detailFieldFraction },
      perspectiveTraceContext: analysisContext?.request.perspectiveTraceContext,
    });
  }, [
    analysisContext,
    sharedRequest,
    detailFieldFraction,
    preparedState,
    state,
    zPos,
    L,
    currentEPSD,
    currentPhysStopSD,
    fieldGeometry,
  ]);
  const context = detailFieldFraction === undefined ? (analysisContext ?? request) : request;
  return useAnalysisJob("computeComaAnalysis", context, detailFieldFraction).data;
}
