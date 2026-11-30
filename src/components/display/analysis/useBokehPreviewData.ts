/** Bokeh previews share the drawer job while retaining the standalone prepared-state path. */

import { useMemo } from "react";
import { useAnalysisJob, useTabAnalysisRequest } from "../../hooks/useAnalysisJob.js";
import { createAnalysisRequest } from "../../../optics/analysis.js";
import type { AnalysisComputationContext } from "../../../optics/analysis.js";
import type { PreparedOpticalState } from "../../../optics/types.js";

/**
 * Use the shared drawer request or snapshot standalone bokeh inputs.
 * @param preparedState - geometry owning focus, zoom and aberration controls
 * @param currentEPSD - entrance-pupil semi-diameter in mm
 * @param currentPhysStopSD - physical stop semi-diameter in mm
 * @param analysisContext - optional shared drawer context
 * @returns the paired previews, or undefined until the first worker reply
 */
export default function useBokehPreviewData(
  preparedState: PreparedOpticalState,
  currentEPSD: number,
  currentPhysStopSD: number,
  analysisContext?: AnalysisComputationContext,
) {
  const sharedRequest = useTabAnalysisRequest(analysisContext);
  const request = useMemo(
    () =>
      sharedRequest ??
      createAnalysisRequest({
        preparedState,
        dynamicEFL: 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    [sharedRequest, preparedState, currentEPSD, currentPhysStopSD],
  );
  const context = analysisContext ?? request;
  return useAnalysisJob("computeBokehPreviewPair", context).data;
}
