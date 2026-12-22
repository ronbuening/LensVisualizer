import { useMemo } from "react";
import { useAnalysisJob, useTabAnalysisRequest } from "../../../hooks/useAnalysisJob.js";
import { createAnalysisRequest } from "../../../../optics/analysis.js";
import { stateWithZ } from "../../../../optics/optics.js";
import usePreparedAnalysisState from "../usePreparedAnalysisState.js";
import type { PreparedOpticalState } from "../../../../optics/types.js";
import type { AnalysisComputationContext } from "../../../../optics/analysis.js";
import type { RuntimeLens } from "../../../../types/optics.js";

interface Params {
  L: RuntimeLens;
  zPos: number[];
  focusT: number;
  zoomT: number;
  aberrationT?: number;
  currentEPSD: number;
  currentPhysStopSD: number;
  preparedState?: PreparedOpticalState | null;
  analysisContext?: AnalysisComputationContext;
}

export default function useSphericalAberrationData({
  L,
  zPos,
  focusT,
  zoomT,
  aberrationT = 0,
  currentEPSD,
  currentPhysStopSD,
  preparedState,
  analysisContext,
}: Params) {
  const state = usePreparedAnalysisState({
    L,
    focusT,
    zoomT,
    aberrationT,
    preparedState: analysisContext?.preparedState ?? preparedState,
  });
  const sharedRequest = useTabAnalysisRequest(analysisContext);
  const request = useMemo(
    () =>
      sharedRequest ??
      createAnalysisRequest({
        preparedState: preparedState ? state : stateWithZ(state, zPos),
        dynamicEFL: L.EFL,
        currentEPSD,
        currentPhysStopSD,
      }),
    [sharedRequest, preparedState, state, zPos, L, currentEPSD, currentPhysStopSD],
  );
  const context = analysisContext ?? request;
  const { data: saResult } = useAnalysisJob("computeSphericalAberration", context);
  const { data: saProfile } = useAnalysisJob("computeSAProfile", context);
  const { data: saBlurCharacter } = useAnalysisJob("computeSphericalAberrationBlurCharacter", context);
  return { saResult, saProfile, saBlurCharacter };
}
