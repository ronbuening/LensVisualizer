/**
 * VignettingTab — Analysis drawer tab content for the vignetting /
 * relative illumination chart.
 *
 * Memoizes the stop-lattice computation from current slider state and
 * renders the VignettingChart SVG component plus edge readouts.
 */

import { useMemo } from "react";
import { useAnalysisJob, useTabAnalysisRequest } from "../../hooks/useAnalysisJob.js";
import { createAnalysisRequest, isFocusedNear } from "../../../optics/analysis.js";
import {
  MOVED_INFINITY_OBJECT_NOTE,
  vignettingAnnulusCoverage,
  formatAnnulusCoverage,
  vignettingCoverageNote,
  vignettingObjectNote,
  vignettingUnavailableNote,
} from "./vignettingCoverage.js";
import HelpTooltipButton from "../../controls/HelpTooltipButton.js";
import VignettingChart from "./VignettingChart.js";
import { AnalysisPending, AnalysisMetricRow } from "./analysisUi.js";
import usePreparedAnalysisState from "./usePreparedAnalysisState.js";
import type { PreparedOpticalState } from "../../../optics/types.js";
import type { AnalysisComputationContext, AnalysisRequest } from "../../../optics/analysis.js";
import type { RuntimeLens } from "../../../types/optics.js";
import type { Theme } from "../../../types/theme.js";
import type { FieldGeometryState } from "../../../optics/fieldGeometry.js";
import PerspectiveVignettingView from "./perspective/PerspectiveVignettingView.js";
import { msg } from "../../../i18n/viewerMsg.js";
import { sentences } from "../../../i18n/lists.js";

interface VignettingTabProps {
  L: RuntimeLens;
  t: Theme;
  focusT: number;
  zoomT: number;
  aberrationT?: number;
  currentEPSD: number;
  currentPhysStopSD: number;
  fieldGeometry?: FieldGeometryState | null;
  preparedState?: PreparedOpticalState | null;
  analysisContext?: AnalysisComputationContext;
}

export default function VignettingTab({
  L,
  t,
  focusT,
  zoomT,
  aberrationT = 0,
  currentEPSD,
  currentPhysStopSD,
  fieldGeometry,
  preparedState: preparedStateProp,
  analysisContext,
}: VignettingTabProps) {
  const preparedState = usePreparedAnalysisState({ L, focusT, zoomT, aberrationT, preparedState: preparedStateProp });
  const perspectiveRequest = useTabAnalysisRequest(analysisContext);
  if (perspectiveRequest?.pose?.active) {
    return <MovedVignettingContent request={perspectiveRequest} t={t} />;
  }
  return (
    <CenteredVignettingContent
      t={t}
      currentEPSD={currentEPSD}
      currentPhysStopSD={currentPhysStopSD}
      fieldGeometry={fieldGeometry}
      preparedState={preparedState}
      analysisContext={analysisContext}
    />
  );
}

function MovedVignettingContent({ request, t }: { request: AnalysisRequest; t: Theme }) {
  const { data: analysis } = useAnalysisJob("computePerspectiveVignettingAnalysis", request);
  if (analysis === undefined) return <AnalysisPending t={t} />;
  return (
    <PerspectiveVignettingView
      analysis={analysis}
      note={isFocusedNear(request.preparedGeometry) ? MOVED_INFINITY_OBJECT_NOTE : null}
      t={t}
    />
  );
}

interface CenteredVignettingContentProps {
  t: Theme;
  currentEPSD: number;
  currentPhysStopSD: number;
  fieldGeometry?: FieldGeometryState | null;
  preparedState: PreparedOpticalState;
  analysisContext?: AnalysisComputationContext;
}

function CenteredVignettingContent({
  t,
  currentEPSD,
  currentPhysStopSD,
  fieldGeometry,
  preparedState,
  analysisContext,
}: CenteredVignettingContentProps) {
  const sharedRequest = useTabAnalysisRequest(analysisContext);
  const request = useMemo(
    () =>
      sharedRequest ??
      createAnalysisRequest({
        preparedState,
        dynamicEFL: 0,
        currentEPSD,
        currentPhysStopSD,
        fieldGeometry,
      }),
    [sharedRequest, preparedState, currentEPSD, currentPhysStopSD, fieldGeometry],
  );
  const { data: curve } = useAnalysisJob("computeVignettingCurve", request);
  if (!curve) return <AnalysisPending t={t} />;

  if (!curve.available || curve.samples.length < 2) {
    return (
      <div style={{ color: t.muted, fontSize: 10, padding: "8px 0", transition: "color 0.3s" }}>
        {vignettingUnavailableNote(curve)}
      </div>
    );
  }

  const samples = curve.samples;
  const edgeSample = samples[samples.length - 1];
  const percent = (value: number | null) => (value === null ? "—" : `${(value * 100).toFixed(1)}%`);
  const unaimed = samples.reduce((sum, sample) => sum + sample.unaimedCount, 0);
  const failed = samples.reduce((sum, sample) => sum + sample.failedCount, 0);
  const coverageNote =
    sentences([
      vignettingObjectNote(curve),
      vignettingCoverageNote(curve),
      formatAnnulusCoverage(vignettingAnnulusCoverage(curve, "relativeIllumination")),
    ]) || null;

  return (
    <div>
      <div style={{ marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 10.5, color: t.muted, transition: "color 0.3s" }}>{msg("vignetting.title")}</span>
        <HelpTooltipButton
          theme={t}
          label={msg("vignetting.helpLabel")}
          text={curve.shareRelativeToAxis ? DESIGN_BEAM_HELP : VIGNETTING_HELP}
        />
      </div>
      <VignettingChart samples={samples} t={t} fractionalAngleTicks={curve.shareRelativeToAxis} />
      <div
        style={{
          display: "flex",
          gap: 14,
          flexWrap: "wrap",
          fontSize: 9.5,
          marginTop: 10,
        }}
      >
        <AnalysisMetricRow
          label={msg("vignetting.edgeUnvignetted")}
          value={percent(edgeSample.unvignettedFraction)}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("vignetting.edgeIllumination")}
          value={percent(edgeSample.relativeIllumination)}
          t={t}
        />
        <AnalysisMetricRow label={msg("vignetting.field")} value={`${edgeSample.fieldAngleDeg.toFixed(1)}°`} t={t} />
        {curve.obstruction && (
          <>
            <AnalysisMetricRow
              label={
                curve.obstruction.nominalObstructedFraction > 1
                  ? msg("vignetting.obstructionOver")
                  : msg("vignetting.obstruction")
              }
              value={percent(curve.obstruction.nominalObstructedFraction)}
              t={t}
            />
            <AnalysisMetricRow
              label={msg("vignetting.axialOpen")}
              value={percent(curve.obstruction.axialOpenFraction)}
              t={t}
            />
          </>
        )}
      </div>
      {curve.shareRelativeToAxis && (
        <div style={{ color: t.muted, fontSize: 9, lineHeight: 1.4, marginTop: 6 }}>
          <span>
            {sentences([
              curve.obstruction &&
                (curve.obstruction.nominalObstructedFraction >= 1
                  ? msg("vignetting.noteCovered")
                  : msg("vignetting.noteNominal")),
              msg("vignetting.noteShare"),
            ])}
          </span>
          {edgeSample.designBeam && (
            <div>
              {msg("vignetting.noteEdge", {
                obstructed: edgeSample.designBeam.obstructedCount,
                offPath: edgeSample.designBeam.offPathCount,
                vignetted: edgeSample.designBeam.vignettedCount,
              })}
            </div>
          )}
        </div>
      )}
      {unaimed > 0 || failed > 0 || coverageNote !== null ? (
        <div style={{ color: t.muted, fontSize: 9, lineHeight: 1.4, marginTop: 6, transition: "color 0.3s" }}>
          {sentences([
            unaimed > 0 && msg("vignetting.noteUnaimed", { count: unaimed }),
            failed > 0 &&
              (curve.shareRelativeToAxis
                ? msg("vignetting.noteUnresolved", { count: failed })
                : msg("vignetting.noteFailed", { count: failed })),
            (unaimed > 0 || failed > 0) && msg("vignetting.noteEffect"),
            coverageNote,
          ])}
        </div>
      ) : null}
    </div>
  );
}

const VIGNETTING_HELP = msg("vignetting.help");

const DESIGN_BEAM_HELP = msg("vignetting.helpDesign");
