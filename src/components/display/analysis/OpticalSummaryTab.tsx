/** Summary presentation shares the drawer request, including its movement guards and lazy results. */

import { useMemo, type ReactNode } from "react";
import { useAnalysisJob, useTabAnalysisRequest } from "../../hooks/useAnalysisJob.js";
import { formatFNumber as formatMarkedFNumber, isFiniteOnlyFocus } from "../../../optics/optics.js";
import { createAnalysisRequest } from "../../../optics/analysis.js";
import { AnalysisPending, AnalysisMetricRow } from "./analysisUi.js";
import usePreparedAnalysisState from "./usePreparedAnalysisState.js";
import type { PreparedOpticalState } from "../../../optics/types.js";
import type { AnalysisComputationContext, OpticalSummaryMetrics } from "../../../optics/analysis.js";
import type { FieldGeometryState } from "../../../optics/fieldGeometry.js";
import type { RuntimeLens, TiltPivot } from "../../../types/optics.js";
import type { Theme } from "../../../types/theme.js";
import { describeImageSurface } from "../imageSurfaceText.js";
import { msg } from "../../../i18n/viewerMsg.js";
import { analysisReasonText } from "./analysisReasonText.js";
import { perspectiveStatusLabel } from "./perspective/perspectiveAnalysisUi.js";

interface OpticalSummaryTabProps {
  L: RuntimeLens;
  t: Theme;
  focusT: number;
  zoomT: number;
  aberrationT?: number;
  dynamicEFL: number;
  currentEPSD: number;
  currentPhysStopSD: number;
  /** Marked f-number the aperture control is set to. */
  fNumber?: number;
  fieldGeometry?: FieldGeometryState | null;
  preparedState?: PreparedOpticalState | null;
  analysisContext?: AnalysisComputationContext;
}

export default function OpticalSummaryTab({
  L,
  t,
  focusT,
  zoomT,
  aberrationT = 0,
  dynamicEFL,
  currentEPSD,
  currentPhysStopSD,
  fNumber,
  fieldGeometry,
  preparedState: preparedStateProp,
  analysisContext,
}: OpticalSummaryTabProps) {
  const preparedState = usePreparedAnalysisState({ L, focusT, zoomT, aberrationT, preparedState: preparedStateProp });
  const sharedRequest = useTabAnalysisRequest(analysisContext);
  const request = useMemo(
    () =>
      sharedRequest ??
      createAnalysisRequest({ preparedState, dynamicEFL, currentEPSD, currentPhysStopSD, fieldGeometry }),
    [sharedRequest, preparedState, dynamicEFL, currentEPSD, currentPhysStopSD, fieldGeometry],
  );
  const { data: summary } = useAnalysisJob("computeOpticalSummary", request);
  const perspectiveContext = request.pose?.active ? request.perspectiveTraceContext : null;
  const { data: perspectiveFocus } = useAnalysisJob(
    "computePerspectiveFocusAnalysis",
    perspectiveContext ? request : undefined,
  );
  if (!summary || (perspectiveContext && perspectiveFocus === undefined)) return <AnalysisPending t={t} />;
  const finiteOnly = isFiniteOnlyFocus(L);
  const sensorCenterFocus = perspectiveFocus?.samples.find(
    (sample) => Math.abs(sample.requestedSensorUv.u) <= 1e-9 && Math.abs(sample.requestedSensorUv.v) <= 1e-9,
  );

  return (
    <div style={{ display: "grid", gap: 14, padding: "8px 0", fontSize: 9.5 }}>
      {perspectiveContext ? (
        <SummarySection title={msg("summary.pose.title")} t={t}>
          <span style={{ color: t.muted, fontSize: 9, lineHeight: 1.45 }}>{msg("summary.pose.intro")}</span>
          <AnalysisMetricRow
            label={msg("summary.pose.shift")}
            value={formatSignedMm(perspectiveContext.pose.movement.shiftMm)}
            t={t}
          />
          <AnalysisMetricRow
            label={msg("summary.pose.tilt")}
            value={formatSignedDeg(perspectiveContext.pose.movement.tiltDeg)}
            t={t}
          />
          <AnalysisMetricRow
            label={msg("summary.pose.pivotBasis")}
            value={formatPivotBasis(perspectiveContext.pose.tiltPivot?.basis)}
            t={t}
          />
          <AnalysisMetricRow
            label={msg("summary.pose.pivotOffset")}
            value={formatSignedMm(perspectiveContext.pose.tiltPivot?.zOffsetFromImagePlaneMm)}
            note={msg("summary.pose.objectward")}
            t={t}
          />
          <AnalysisMetricRow
            label={msg("summary.pose.sensorCenter")}
            value={sensorCenterFocus ? perspectiveStatusLabel(sensorCenterFocus.status) : msg("charts.unavailable")}
            t={t}
          />
          <AnalysisMetricRow
            label={msg("summary.pose.centerFocus")}
            value={formatSignedMm(sensorCenterFocus?.bestFocus?.normalOffsetMm)}
            note={msg("summary.pose.alongNormal")}
            t={t}
          />
          <AnalysisMetricRow
            label={msg("summary.pose.sensorCoverage")}
            value={`${perspectiveFocus?.usableSampleCount ?? 0}/${perspectiveFocus?.samples.length ?? 0}`}
            note={msg("charts.signedSamples")}
            t={t}
          />
        </SummarySection>
      ) : null}
      <SummarySection title={msg("summary.state.title")} t={t}>
        <AnalysisMetricRow
          label={msg("summary.state.path")}
          value={summary.opticalPath === "folded" ? msg("summary.state.folded") : msg("summary.state.sequential")}
          t={t}
        />
        <AnalysisMetricRow label={msg("summary.state.surfaces")} value={summary.surfaceCount.toString()} t={t} />
        {summary.rearPlateCount > 0 ? (
          <AnalysisMetricRow
            label={msg("summary.state.rearPlates")}
            value={`${summary.rearPlateCount} · ${formatMm(summary.rearPlateThicknessMm, 2)}`}
            note={
              summary.simulatedSensorStack
                ? msg("summary.state.rearPlatesSimulated")
                : msg("summary.state.rearPlatesNote")
            }
            t={t}
          />
        ) : null}
        <AnalysisMetricRow
          label={msg("summary.state.focus")}
          value={formatFocusDistance(summary.focusDistanceM, finiteOnly)}
          t={t}
        />
        <AnalysisMetricRow label={msg("summary.state.zoom")} value={formatControl(summary.zoomT)} t={t} />
        <AnalysisMetricRow label={msg("summary.state.aberration")} value={formatControl(summary.aberrationT)} t={t} />
      </SummarySection>

      <SummarySection title={msg("summary.firstOrder.title")} t={t}>
        <span style={{ color: t.muted, fontSize: 9, lineHeight: 1.45 }}>{msg("summary.firstOrder.intro")}</span>
        <AnalysisMetricRow
          label={msg("summary.firstOrder.currentEfl")}
          value={formatMm(summary.currentEFLMm, summary.opticalPath === "folded" ? 2 : 1)}
          t={t}
        />
        <AnalysisMetricRow
          label={finiteOnly ? msg("summary.firstOrder.farEfl") : msg("summary.firstOrder.infinityEfl")}
          value={formatMm(finiteOnly ? (summary.farEndEFLMm ?? null) : summary.infinityEFLMm)}
          t={t}
        />
        {finiteOnly ? (
          <AnalysisMetricRow
            label={msg("summary.firstOrder.magnification")}
            value={
              summary.paraxialMagnification == null
                ? msg("charts.notAvailable")
                : `${summary.paraxialMagnification.toPrecision(3)}×`
            }
            t={t}
          />
        ) : null}
        <AnalysisMetricRow
          label={msg("charts.breathing")}
          value={formatSignedPercent(summary.breathingPercent)}
          note={summary.breathingUnavailableReason && analysisReasonText(summary.breathingUnavailableReason)}
          t={t}
        />
        <AnalysisMetricRow label="FFD" value={formatMm(summary.ffdMm)} t={t} />
        <AnalysisMetricRow label={msg("summary.firstOrder.hiatus")} value={formatMm(summary.principalHiatusMm)} t={t} />
      </SummarySection>

      <SummarySection title={msg("summary.aperture.title")} t={t}>
        <span style={{ color: t.muted, fontSize: 9, lineHeight: 1.45 }}>
          {finiteOnly ? msg("summary.aperture.introFinite") : msg("summary.aperture.intro")}
        </span>
        {fNumber ? (
          <AnalysisMetricRow label={msg("summary.aperture.marked")} value={`f/${formatMarkedFNumber(fNumber)}`} t={t} />
        ) : null}
        <AnalysisMetricRow
          label={msg("summary.aperture.imageSpace")}
          value={formatFNumber(summary.imageSpaceFNumber)}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("summary.aperture.paraxialWorking")}
          value={formatFNumber(summary.paraxialWorkingFNumber)}
          note={summary.opticalPath === "folded" ? msg("viewer.aperture.workingFolded") : undefined}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("summary.aperture.working")}
          value={formatWorkingFNumber(summary.workingFNumber)}
          note={workingFNumberNote(summary.workingFNumber)}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("summary.aperture.entrancePupil")}
          value={formatMm(summary.entrancePupilDiameterMm)}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("summary.aperture.physicalStop")}
          value={formatMm(summary.physicalStopDiameterMm)}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("summary.aperture.halfField")}
          value={formatDeg(summary.halfFieldDeg)}
          note={finiteOnly && summary.halfFieldDeg === null ? msg("summary.aperture.halfFieldMissing") : undefined}
          t={t}
        />
        <AnalysisMetricRow label={msg("summary.aperture.fullField")} value={formatDeg(summary.fullFieldDeg)} t={t} />
      </SummarySection>

      <SummarySection title={msg("summary.plane.title")} t={t}>
        <AnalysisMetricRow
          label={perspectiveContext ? msg("summary.plane.sensorZ") : msg("summary.plane.imageZ")}
          value={formatMm(perspectiveContext?.sensorPlane.point[2] ?? summary.imagePlaneZMm)}
          note={perspectiveContext ? msg("summary.plane.cameraFrame") : undefined}
          t={t}
        />
        {L.imageSurface && (
          <AnalysisMetricRow
            label={msg("charts.imageSurface")}
            value={describeImageSurface(L.imageSurface)}
            note={msg("summary.plane.lateralHeights")}
            t={t}
          />
        )}
        <AnalysisMetricRow
          label={msg("summary.plane.cardinalEfl")}
          value={formatMm(summary.cardinalEFLMm)}
          note={msg("summary.plane.intrinsic")}
          t={t}
        />
      </SummarySection>
      <SummarySection title={msg("summary.geometry.title")} t={t}>
        <AnalysisMetricRow label="BFD" value={formatMm(summary.bfdMm)} t={t} />
        <AnalysisMetricRow label={msg("summary.geometry.totalTrack")} value={formatMm(summary.totalTrackMm)} t={t} />
        <AnalysisMetricRow
          label={msg("summary.geometry.telephotoRatio")}
          value={summary.telephotoRatio === null ? msg("charts.notAvailable") : summary.telephotoRatio.toFixed(2)}
          note={msg("summary.geometry.telephotoNote")}
          t={t}
        />
      </SummarySection>
    </div>
  );
}

function SummarySection({ title, t, children }: { title: string; t: Theme; children: ReactNode }) {
  return (
    <section style={{ display: "grid", gap: 6, paddingBottom: 12, borderBottom: `1px solid ${t.panelDivider}` }}>
      <h3
        style={{
          margin: 0,
          color: t.desc,
          fontSize: 10.5,
          fontWeight: 650,
          transition: "color 0.3s",
        }}
      >
        {title}
      </h3>
      <div style={{ display: "grid", gap: 5 }}>{children}</div>
    </section>
  );
}

function formatMm(value: number | null, digits = 1): string {
  return value === null ? msg("charts.notAvailable") : `${value.toFixed(digits)} mm`;
}

function formatDeg(value: number | null): string {
  return value === null ? msg("charts.notAvailable") : `${value.toFixed(1)}°`;
}

function formatSignedMm(value: number | null | undefined): string {
  return value === null || value === undefined || !Number.isFinite(value)
    ? msg("charts.unavailable")
    : `${value >= 0 ? "+" : ""}${value.toFixed(2)} mm`;
}

function formatSignedDeg(value: number | null | undefined): string {
  return value === null || value === undefined || !Number.isFinite(value)
    ? msg("charts.unavailable")
    : `${value >= 0 ? "+" : ""}${value.toFixed(2)}°`;
}

function formatPivotBasis(basis: TiltPivot["basis"] | undefined): string {
  return basis === "mechanical-axis"
    ? msg("summary.pivot.mechanical")
    : basis === "patent-principal-point-guidance"
      ? msg("summary.pivot.patent")
      : basis === "rear-vertex-fallback"
        ? msg("summary.pivot.rearVertex")
        : msg("summary.pivot.shiftOnly");
}

function formatFNumber(value: number | null): string {
  return value === null ? msg("charts.notAvailable") : `f/${value.toFixed(2)}`;
}

function formatWorkingFNumber(working: OpticalSummaryMetrics["workingFNumber"]): string {
  switch (working.status) {
    case "traced":
      return formatFNumber(working.value);
    case "vignetted":
      return msg("summary.working.vignetted");
    case "unaimed":
      return msg("summary.working.unaimed");
    case "unavailable":
      return msg("charts.notAvailable");
  }
}

type WorkingFNumber = OpticalSummaryMetrics["workingFNumber"];
type TraceReason = Exclude<
  Extract<WorkingFNumber, { status: "unaimed" | "unavailable" }>["reason"],
  "finite-launch-not-modelled" | "axial-plane-working-f-number"
>;

const TRACE_REASON: Record<TraceReason, string> = {
  "no-stop": msg("summary.trace.noStop"),
  "object-inside-lens": msg("summary.trace.objectInside"),
  "stop-unreachable": msg("diagram.zone.unreachable"),
  "aim-not-converged": msg("diagram.zone.notConverged"),
  "trace-failed": msg("diagram.zone.traceFailed"),
  invalidDirection: msg("summary.trace.noIntersection"),
  invalidBounds: msg("summary.trace.noIntersection"),
  noBracket: msg("summary.trace.noIntersection"),
  noConvergedIntersection: msg("summary.trace.noIntersection"),
  totalInternalReflection: msg("summary.trace.internalReflection"),
  nonPropagatingDiffractionOrder: msg("summary.trace.noOrder"),
  loopDetected: msg("summary.trace.endless"),
  maxInteractions: msg("summary.trace.endless"),
};

function workingFNumberNote(working: OpticalSummaryMetrics["workingFNumber"]): string | undefined {
  switch (working.status) {
    case "traced":
      return msg("summary.working.traced", { line: working.indexLine });
    case "vignetted":
      return working.beforeStop
        ? msg("summary.working.clippedBeforeStop", { surface: working.surfaceLabel })
        : msg("summary.working.clipped", { surface: working.surfaceLabel });
    case "unaimed":
      return msg("summary.working.noRay", { reason: TRACE_REASON[working.reason] });
    case "unavailable":
      return working.reason === "finite-launch-not-modelled" || working.reason === "axial-plane-working-f-number"
        ? analysisReasonText(working.reason)
        : msg("summary.working.notTraced", { reason: TRACE_REASON[working.reason] });
  }
}

function formatSignedPercent(value: number | null): string {
  return value === null ? msg("charts.notAvailable") : `${value >= 0 ? "+" : ""}${value.toFixed(1)}%`;
}

function formatControl(value: number): string {
  return `${(value * 100).toFixed(0)}%`;
}

function formatFocusDistance(value: number | null, finiteOnly: boolean): string {
  if (value === null) return finiteOnly ? msg("charts.notAvailable") : msg("charts.infinity");
  return `${value.toFixed(value >= 10 ? 1 : 2)} m`;
}
