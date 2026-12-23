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
import { msg } from "../../../i18n/viewerMsg.js";
import { analysisReasonText } from "./analysisReasonText.js";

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
    return <div style={{ color: t.muted, fontSize: 10, padding: "8px 0" }}>{msg("distortion.noPerspective")}</div>;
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
  const referenceLimit = zoneMean ? distortionCornerUnavailableReason(result) : msg("distortion.cornerNoDesignChief");
  const foldedBreathing = L.isFoldedOptics ? foldedBreathingAtState(preparedState) : null;
  let breathingRow;
  if (foldedBreathing) {
    breathingRow =
      "reason" in foldedBreathing ? (
        <AnalysisMetricRow
          label={msg("charts.breathing")}
          value={msg("charts.notAvailable")}
          note={analysisReasonText(foldedBreathing.reason)}
          t={t}
        />
      ) : (
        <AnalysisMetricRow
          label={msg("charts.breathing")}
          value={`${foldedBreathing.percent >= 0 ? "+" : ""}${foldedBreathing.percent.toFixed(1)}%`}
          t={t}
        />
      );
  }
  if (samples.length < 2) {
    const message =
      cornerAvailable || cornerReason === "field-limit"
        ? msg("distortion.unusable")
        : zoneMean
          ? referenceLimit
          : cornerReason === "trace-failure"
            ? msg("distortion.cornerTraceFailed")
            : msg("distortion.cornerHeightMissed");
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
  const equisolid = edgeSample.referenceKind === "fisheye-equisolid";
  /* Positive (real − ideal) is pincushion, negative is barrel; keep in step with DistortionChart. */
  const directionLabel =
    edgeSample.distortionPercent > 0.01
      ? isProjectionResidual
        ? msg("distortion.outward")
        : msg("distortion.pincushion")
      : edgeSample.distortionPercent < -0.01
        ? isProjectionResidual
          ? msg("distortion.inward")
          : msg("distortion.barrel")
        : msg("charts.negligible");
  if (!L.isFoldedOptics) {
    const infinityEFL = L.isZoom ? eflAtZoom(zoomT, L) : L.EFL;
    const breathingPercent = Math.abs(infinityEFL) > 1e-9 ? (100 * (dynamicEFL - infinityEFL)) / infinityEFL : 0;
    const breathingLabel =
      Math.abs(breathingPercent) < 0.05
        ? msg("charts.negligible")
        : breathingPercent < 0
          ? msg("charts.narrowerFov")
          : msg("charts.widerFov");
    breathingRow = (
      <AnalysisMetricRow
        label={msg("charts.breathing")}
        value={`${breathingPercent >= 0 ? "+" : ""}${breathingPercent.toFixed(1)}%`}
        note={msg("charts.breathingNoted", { change: breathingLabel })}
        t={t}
      />
    );
  }

  return (
    <div>
      <div style={{ marginBottom: 8, display: "grid", gap: 4 }}>
        <span style={{ fontSize: 10.5, color: t.muted, transition: "color 0.3s" }}>
          {zoneMean
            ? msg("distortion.titleZone")
            : isProjectionResidual
              ? equisolid
                ? msg("distortion.titleEquisolid")
                : msg("distortion.titleEquidistant")
              : msg("distortion.title")}
        </span>
        <span style={{ fontSize: 9, color: t.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
          {zoneMean
            ? msg("distortion.introZone")
            : fieldReference
              ? msg("distortion.introFolded")
              : isProjectionResidual
                ? equisolid
                  ? msg("distortion.introEquisolid")
                  : msg("distortion.introEquidistant")
                : msg("distortion.intro")}
        </span>
      </div>
      <DistortionChart partial={!cornerAvailable} samples={samples} t={t} />
      <div style={{ marginTop: 12, display: "grid", gap: 4 }}>
        <span style={{ fontSize: 9, color: t.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
          {msg("distortion.gridHeading")}
        </span>
        <DistortionFieldGrid grid={fieldGrid} t={t} />
        <span style={{ fontSize: 8.5, color: t.muted, lineHeight: 1.4, transition: "color 0.3s" }}>
          {fieldReference
            ? msg("distortion.gridNoteFolded")
            : isProjectionResidual
              ? equisolid
                ? msg("distortion.gridNoteEquisolid")
                : msg("distortion.gridNoteEquidistant")
              : msg("distortion.gridNote")}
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
          label={cornerAvailable ? msg("distortion.edge") : msg("distortion.corner")}
          value={
            cornerAvailable
              ? `${edgeSample.distortionPercent >= 0 ? "+" : ""}${edgeSample.distortionPercent.toFixed(2)}%`
              : msg("charts.unavailableTile")
          }
          note={
            cornerAvailable
              ? msg("charts.breathingNoted", { change: directionLabel })
              : fieldReference
                ? referenceLimit
                : cornerReason === "trace-failure"
                  ? msg("distortion.edgeTraceFailed")
                  : msg("distortion.edgeHeightMissed")
          }
          t={t}
        />
        <AnalysisMetricRow
          label={cornerAvailable ? msg("distortion.height") : msg("distortion.lastHeight")}
          value={`${Math.abs(edgeSample.imageHeight).toFixed(1)} mm`}
          t={t}
        />
        <AnalysisMetricRow label={msg("distortion.angle")} value={`${edgeSample.fieldAngleDeg.toFixed(1)}°`} t={t} />
        {breathingRow}
      </div>
    </div>
  );
}
