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
import { textRun } from "../../../utils/text.js";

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
    [
      vignettingObjectNote(curve),
      vignettingCoverageNote(curve),
      formatAnnulusCoverage(vignettingAnnulusCoverage(curve, "relativeIllumination")),
    ]
      .filter(Boolean)
      .join(" ") || null;

  return (
    <div>
      <div style={{ marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 10.5, color: t.muted, transition: "color 0.3s" }}>
          Vignetting / Relative Illumination
        </span>
        <HelpTooltipButton
          theme={t}
          label="Vignetting help"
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
        <AnalysisMetricRow label="Edge unvignetted" value={percent(edgeSample.unvignettedFraction)} t={t} />
        <AnalysisMetricRow label="Edge RI" value={percent(edgeSample.relativeIllumination)} t={t} />
        <AnalysisMetricRow label="Field" value={`${edgeSample.fieldAngleDeg.toFixed(1)}°`} t={t} />
        {curve.obstruction && (
          <>
            <AnalysisMetricRow
              label={
                curve.obstruction.nominalObstructedFraction > 1
                  ? "Blocker area relative to aperture area"
                  : "Nominal obstruction"
              }
              value={percent(curve.obstruction.nominalObstructedFraction)}
              t={t}
            />
            <AnalysisMetricRow label="Axial open fraction" value={percent(curve.obstruction.axialOpenFraction)} t={t} />
          </>
        )}
      </div>
      {curve.shareRelativeToAxis && (
        <div style={{ color: t.muted, fontSize: 9, lineHeight: 1.4, marginTop: 6 }}>
          <span>
            {textRun(
              curve.obstruction
                ? curve.obstruction.nominalObstructedFraction >= 1
                  ? "The authored blocker covers the entire current aperture on axis. "
                  : "Nominal obstruction uses the authored blocker. "
                : "",
              "Unvignetted share is relative to the axial open beam. Off-path rays are excluded from both curves.",
            )}
          </span>
          {edgeSample.designBeam && (
            <div>
              {`At the edge, ${edgeSample.designBeam.obstructedCount} obstructed · ${edgeSample.designBeam.offPathCount} off-path · ${edgeSample.designBeam.vignettedCount} vignetted`}
            </div>
          )}
        </div>
      )}
      {unaimed > 0 || failed > 0 || coverageNote !== null ? (
        <div style={{ color: t.muted, fontSize: 9, lineHeight: 1.4, marginTop: 6, transition: "color 0.3s" }}>
          {textRun(
            unaimed > 0 ? `${unaimed} stop samples could not be aimed and are left out of both figures. ` : "",
            failed > 0
              ? curve.shareRelativeToAxis
                ? `${failed} rays stopped on the design path with an unresolved trace. `
                : `${failed} rays failed to trace for a numerical reason and are left out of both figures. `
              : "",
            unaimed > 0 || failed > 0
              ? "Beside the beam they can move relative illumination by about their share, up to about 0.35%; more and the field has none. "
              : "",
            coverageNote ?? "",
          )}
        </div>
      ) : null}
    </div>
  );
}

const VIGNETTING_HELP =
  "Unvignetted: the share of a regular lattice of rays across the real aperture stop that reaches the image with every aperture checked, as OpticStudio's Vignetting Diagram counts rays. It is geometric (no absorption or coating loss) and absolute, so it reads below 100% on the axis where a rim clips the axial beam. At close focus each field's rays leave one point on the object plane in focus, or come from infinity where a note says so; the field angle stays that of its chief ray. Relative illumination: Rimmer's method, as OpticStudio computes it. Each transmitted ray is referred to the image point through a reference sphere, and the beam's projected solid angle in image-space direction cosines, weighted by bulk transmission and n′², is divided by the axis's.";

const DESIGN_BEAM_HELP =
  "Unvignetted share divides the number of rays reaching the image on the design path by the number reaching it on axis. Relative illumination divides Rimmer’s projected solid angle, weighted by bulk transmission and n′², by its axial value. For obstructed stops, both annulus reference rays must reach the image to define the relative illumination reference.";
