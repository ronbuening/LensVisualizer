/** Bokeh tab selects fixed-sensor perspective focus or centered preview requests. */

import { useAnalysisJob, useTabAnalysisRequest } from "../../hooks/useAnalysisJob.js";
import { AnalysisPending } from "./analysisUi.js";
import type { PreparedOpticalState } from "../../../optics/types.js";
import type { AnalysisComputationContext } from "../../../optics/analysis.js";
import type { RuntimeLens } from "../../../types/optics.js";
import type { Theme } from "../../../types/theme.js";
import BokehPreviewContent from "./BokehPreviewContent.js";
import useBokehPreviewData from "./useBokehPreviewData.js";
import usePreparedAnalysisState from "./usePreparedAnalysisState.js";
import PerspectiveBokehAnalysis from "./perspective/PerspectiveBokehAnalysis.js";
import { msg } from "../../../i18n/viewerMsg.js";

interface BokehTabProps {
  L: RuntimeLens;
  t: Theme;
  focusT: number;
  zoomT: number;
  aberrationT?: number;
  currentEPSD: number;
  currentPhysStopSD: number;
  preparedState?: PreparedOpticalState | null;
  analysisContext?: AnalysisComputationContext;
}

export default function BokehTab({
  L,
  t,
  focusT,
  zoomT,
  aberrationT = 0,
  currentEPSD,
  currentPhysStopSD,
  preparedState: preparedStateProp,
  analysisContext,
}: BokehTabProps) {
  const perspectiveRequest = useTabAnalysisRequest(analysisContext);
  const { data: perspectiveResult } = useAnalysisJob(
    "computePerspectiveFocusAnalysis",
    perspectiveRequest?.pose?.active ? perspectiveRequest : undefined,
  );

  if (perspectiveRequest?.pose?.active) {
    if (perspectiveResult === undefined) return <AnalysisPending t={t} />;
    return (
      <div style={{ padding: "8px 0" }}>
        {perspectiveResult ? (
          <PerspectiveBokehAnalysis result={perspectiveResult} t={t} />
        ) : (
          <div style={{ color: t.muted, fontSize: 10 }}>{msg("bokeh.unavailable")}</div>
        )}
      </div>
    );
  }

  return (
    <CenteredBokehTab
      L={L}
      t={t}
      focusT={focusT}
      zoomT={zoomT}
      aberrationT={aberrationT}
      currentEPSD={currentEPSD}
      currentPhysStopSD={currentPhysStopSD}
      preparedState={preparedStateProp}
      analysisContext={analysisContext}
    />
  );
}

function CenteredBokehTab({
  L,
  t,
  focusT,
  zoomT,
  aberrationT = 0,
  currentEPSD,
  currentPhysStopSD,
  preparedState: preparedStateProp,
  analysisContext,
}: BokehTabProps) {
  const preparedState = usePreparedAnalysisState({ L, focusT, zoomT, aberrationT, preparedState: preparedStateProp });
  const pair = useBokehPreviewData(preparedState, currentEPSD, currentPhysStopSD, analysisContext);

  if (!pair) return <AnalysisPending t={t} />;
  return (
    <div style={{ padding: "8px 0" }}>
      <BokehPreviewContent pair={pair} t={t} title={msg("bokeh.title")} />
    </div>
  );
}
