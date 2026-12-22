/**
 * DistortionTab — Analysis drawer tab content for the distortion curve.
 *
 * Memoizes the distortion computation from current slider state and
 * renders the DistortionChart SVG component.
 */

import { useMemo } from "react";
import { useAnalysisJob, useTabAnalysisRequest } from "../../hooks/useAnalysisJob.js";
import { createAnalysisRequest, foldedBreathingAtState } from "../../../optics/analysis.js";
import { eflAtZoomClamped as eflAtZoom } from "../../../optics/optics.js";
import DistortionChart from "./DistortionChart.js";
import DistortionFieldGrid from "./DistortionFieldGrid.js";
import { distortionCornerAvailable, distortionCornerUnavailableReason } from "./distortionCorner.js";
import { AnalysisPending, AnalysisMetricRow } from "./analysisUi.js";
import usePreparedAnalysisState from "./usePreparedAnalysisState.js";
import type { PreparedOpticalState } from "../../../optics/types.js";
import type { AnalysisComputationContext, AnalysisRequest } from "../../../optics/analysis.js";
import type { RuntimeLens } from "../../../types/optics.js";
import type { Theme } from "../../../types/theme.js";
import type { FieldGeometryState } from "../../../optics/fieldGeometry.js";
import PerspectiveDistortionView from "./perspective/PerspectiveDistortionView.js";

interface DistortionTabProps {
  L: RuntimeLens;
  t: Theme;
  focusT: number;
  zoomT: number;
  aberrationT?: number;
  dynamicEFL: number;
  currentPhysStopSD: number;
  fieldGeometry?: FieldGeometryState | null;
  preparedState?: PreparedOpticalState | null;
  analysisContext?: AnalysisComputationContext;
}

export default function DistortionTab({
  L,
  t,
  focusT,
  zoomT,
  aberrationT = 0,
  dynamicEFL,
  currentPhysStopSD,
  fieldGeometry,
  preparedState: preparedStateProp,
  analysisContext,
}: DistortionTabProps) {
  const preparedState = usePreparedAnalysisState({ L, focusT, zoomT, aberrationT, preparedState: preparedStateProp });
  const perspectiveRequest = useTabAnalysisRequest(analysisContext);
  if (perspectiveRequest?.pose?.active) {
    return <MovedDistortionContent request={perspectiveRequest} t={t} />;
  }
  return (
    <CenteredDistortionContent
      L={L}
      t={t}
      zoomT={zoomT}
      dynamicEFL={dynamicEFL}
      currentPhysStopSD={currentPhysStopSD}
      fieldGeometry={fieldGeometry}
      preparedState={preparedState}
      analysisContext={analysisContext}
    />
  );
}

function MovedDistortionContent({ request, t }: { request: AnalysisRequest; t: Theme }) {
  const { data: analysis } = useAnalysisJob("computePerspectiveDistortionAnalysis", request);
  if (analysis === undefined) return <AnalysisPending t={t} />;
  const context = request.perspectiveTraceContext;
  if (!context) {
    return <div style={{ color: t.muted, fontSize: 10, padding: "8px 0" }}>Perspective trace context unavailable.</div>;
  }
  return <PerspectiveDistortionView analysis={analysis} context={context} t={t} />;
}

interface CenteredDistortionContentProps {
  L: RuntimeLens;
  t: Theme;
  zoomT: number;
  dynamicEFL: number;
  currentPhysStopSD: number;
  fieldGeometry?: FieldGeometryState | null;
  preparedState: PreparedOpticalState;
  analysisContext?: AnalysisComputationContext;
}

function CenteredDistortionContent({
  L,
  t,
  zoomT,
  dynamicEFL,
  currentPhysStopSD,
  fieldGeometry,
  preparedState,
  analysisContext,
}: CenteredDistortionContentProps) {
  const sharedRequest = useTabAnalysisRequest(analysisContext);
  const request = useMemo(
    () =>
      sharedRequest ??
      createAnalysisRequest({
        preparedState,
        dynamicEFL,
        currentEPSD: L.EP.epSD,
        currentPhysStopSD,
        fieldGeometry,
      }),
    [sharedRequest, preparedState, dynamicEFL, L, currentPhysStopSD, fieldGeometry],
  );
  const { data: result } = useAnalysisJob("computeDistortionCurve", request);
  const { data: fieldGrid } = useAnalysisJob("computeDistortionFieldGrid", request);
  if (!result || !fieldGrid) return <AnalysisPending t={t} />;

  const { samples, corner, fieldReference } = result;
  const zoneMean = fieldReference?.kind === "annulus-pair";
  const cornerAvailable = distortionCornerAvailable(result);
  const cornerReason = corner.status === "unreachable" ? corner.reason : undefined;
  const referenceLimit = zoneMean
    ? distortionCornerUnavailableReason(result)
    : "The chief ray does not reach the corner on the design path.";
  const foldedBreathing = L.isFoldedOptics ? foldedBreathingAtState(preparedState) : null;
  let breathingRow;
  if (foldedBreathing) {
    breathingRow =
      "reason" in foldedBreathing ? (
        <AnalysisMetricRow label="Breathing" value="n/a" note={foldedBreathing.reason} t={t} />
      ) : (
        <AnalysisMetricRow
          label="Breathing"
          value={`${foldedBreathing.percent >= 0 ? "+" : ""}${foldedBreathing.percent.toFixed(1)}%`}
          t={t}
        />
      );
  }
  if (samples.length < 2) {
    const message =
      cornerAvailable || cornerReason === "field-limit"
        ? "Unable to compute distortion curve for this lens state."
        : zoneMean
          ? referenceLimit
          : `Corner distortion unavailable — ${cornerReason === "trace-failure" ? "chief-ray trace failed" : "chief ray missed its target height"} at the corner.`;
    return (
      <div style={{ color: t.muted, fontSize: 10, padding: "8px 0", transition: "color 0.3s" }}>
        {foldedBreathing ? (
          <>
            <span>{message}</span>
            {breathingRow}
          </>
        ) : (
          message
        )}
      </div>
    );
  }

  const edgeSample = samples[samples.length - 1];
  const isProjectionResidual =
    edgeSample.referenceKind === "fisheye-equidistant" || edgeSample.referenceKind === "fisheye-equisolid";
  const projectionName = edgeSample.referenceKind === "fisheye-equisolid" ? "equisolid-angle" : "equidistant";
  /* Positive (real − ideal) is pincushion, negative is barrel; keep in step with DistortionChart. */
  const directionLabel =
    edgeSample.distortionPercent > 0.01
      ? isProjectionResidual
        ? "outward residual"
        : "pincushion"
      : edgeSample.distortionPercent < -0.01
        ? isProjectionResidual
          ? "inward residual"
          : "barrel"
        : "negligible";
  if (!L.isFoldedOptics) {
    const infinityEFL = L.isZoom ? eflAtZoom(zoomT, L) : L.EFL;
    const breathingPercent = Math.abs(infinityEFL) > 1e-9 ? (100 * (dynamicEFL - infinityEFL)) / infinityEFL : 0;
    const breathingLabel =
      Math.abs(breathingPercent) < 0.05 ? "negligible" : breathingPercent < 0 ? "narrower FOV" : "wider FOV";
    breathingRow = (
      <AnalysisMetricRow
        label="Breathing"
        value={`${breathingPercent >= 0 ? "+" : ""}${breathingPercent.toFixed(1)}%`}
        note={`(${breathingLabel})`}
        t={t}
      />
    );
  }

  return (
    <div>
      <div style={{ marginBottom: 8, display: "grid", gap: 4 }}>
        <span style={{ fontSize: 10.5, color: t.muted, transition: "color 0.3s" }}>
          {zoneMean
            ? "Zone-mean distortion (F-Tan(theta))"
            : isProjectionResidual
              ? (edgeSample.referenceLabel ?? "Equidistant projection residual")
              : "Rectilinear distortion (F-Tan(theta))"}
        </span>
        <span style={{ fontSize: 9, color: t.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
          {zoneMean
            ? "The mean landing of two rays through the open annulus includes the zone’s coma term. The ideal height uses the near-axis plate scale and the tangent of the collimated field angle."
            : fieldReference
              ? "The real chief ray follows the folded design path to the image. The ideal height uses the near-axis plate scale and the tangent of the collimated field angle."
              : isProjectionResidual
                ? `Computed against the declared ${projectionName} fisheye projection at fixed image height. The curve reports residual mapping error rather than treating the intended fisheye projection as rectilinear barrel distortion.`
                : "Computed against a near-axis rectilinear reference at fixed image height; at finite focus that reference is the paraxial image of each chief ray's object point. The curve stays 1D, while the field grid below now traces real chief-ray image positions across the current image circle against that same rectilinear reference. Focus breathing is reported separately from distortion."}
        </span>
      </div>
      <DistortionChart partial={!cornerAvailable} samples={samples} t={t} />
      <div style={{ marginTop: 12, display: "grid", gap: 4 }}>
        <span style={{ fontSize: 9, color: t.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
          Traced field grid
        </span>
        <DistortionFieldGrid grid={fieldGrid} t={t} />
        <span style={{ fontSize: 8.5, color: t.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
          {fieldReference
            ? "Dashed lines show the ideal rectilinear grid. Solid lines rotate the measured radial mapping to each cell’s azimuth and stop where the reference is unavailable."
            : isProjectionResidual
              ? `Dashed lines show the ideal ${projectionName} projection grid clipped to the current trace field. Solid lines show traced chief-ray image positions for those same 2D field samples.`
              : "Dashed lines show the ideal rectilinear field grid clipped to the current image circle. Solid lines show the traced chief-ray image positions for those same 2D field samples, so this view is now a real field trace rather than a radial approximation."}
        </span>
      </div>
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
          label={cornerAvailable ? "Edge" : "Corner"}
          value={
            cornerAvailable
              ? `${edgeSample.distortionPercent >= 0 ? "+" : ""}${edgeSample.distortionPercent.toFixed(2)}%`
              : "Unavailable"
          }
          note={
            cornerAvailable
              ? `(${directionLabel})`
              : fieldReference
                ? referenceLimit
                : cornerReason === "trace-failure"
                  ? "No complete chief ray reaches the corner"
                  : "Chief ray missed its target height at the corner"
          }
          t={t}
        />
        <AnalysisMetricRow
          label={cornerAvailable ? "Height" : "Last traced height"}
          value={`${Math.abs(edgeSample.imageHeight).toFixed(1)} mm`}
          t={t}
        />
        <AnalysisMetricRow label="Angle" value={`${edgeSample.fieldAngleDeg.toFixed(1)}°`} t={t} />
        {breathingRow}
      </div>
    </div>
  );
}
