/** Summary presentation shares the drawer request, including its movement guards and lazy results. */

import { useMemo, type ReactNode } from "react";
import { useAnalysisJob, useTabAnalysisRequest } from "../../hooks/useAnalysisJob.js";
import { formatFNumber as formatMarkedFNumber, isFiniteOnlyFocus } from "../../../optics/optics.js";
import {
  createAnalysisRequest,
  FINITE_LAUNCH_UNAVAILABLE,
  WORKING_F_NUMBER_AXIAL_PLANE_REASON,
} from "../../../optics/analysis.js";
import { AnalysisPending, AnalysisMetricRow } from "./analysisUi.js";
import usePreparedAnalysisState from "./usePreparedAnalysisState.js";
import type { PreparedOpticalState } from "../../../optics/types.js";
import type { AnalysisComputationContext, OpticalSummaryMetrics } from "../../../optics/analysis.js";
import type { FieldGeometryState } from "../../../optics/fieldGeometry.js";
import type { RuntimeLens, TiltPivot } from "../../../types/optics.js";
import type { Theme } from "../../../types/theme.js";
import { describeImageSurface } from "../imageSurfaceText.js";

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
        <SummarySection title="Current Perspective Pose" t={t}>
          <span style={{ color: t.muted, fontSize: 9, lineHeight: 1.45 }}>
            The camera frame and sensor stay fixed. These controls rigidly pose the complete lens and stop around the
            declared camera-frame pivot.
          </span>
          <AnalysisMetricRow label="Shift" value={formatSignedMm(perspectiveContext.pose.movement.shiftMm)} t={t} />
          <AnalysisMetricRow label="Tilt" value={formatSignedDeg(perspectiveContext.pose.movement.tiltDeg)} t={t} />
          <AnalysisMetricRow
            label="Pivot basis"
            value={formatPivotBasis(perspectiveContext.pose.tiltPivot?.basis)}
            t={t}
          />
          <AnalysisMetricRow
            label="Pivot from sensor"
            value={formatSignedMm(perspectiveContext.pose.tiltPivot?.zOffsetFromImagePlaneMm)}
            note="objectward is negative"
            t={t}
          />
          <AnalysisMetricRow label="Sensor center" value={sensorCenterFocus?.status ?? "unavailable"} t={t} />
          <AnalysisMetricRow
            label="Center best focus"
            value={formatSignedMm(sensorCenterFocus?.bestFocus?.normalOffsetMm)}
            note="along fixed sensor normal"
            t={t}
          />
          <AnalysisMetricRow
            label="Sensor coverage"
            value={`${perspectiveFocus?.usableSampleCount ?? 0}/${perspectiveFocus?.samples.length ?? 0}`}
            note="signed samples usable"
            t={t}
          />
        </SummarySection>
      ) : null}
      <SummarySection title="Optical State" t={t}>
        <AnalysisMetricRow label="Path" value={summary.opticalPath === "folded" ? "Folded" : "Sequential"} t={t} />
        <AnalysisMetricRow label="Surfaces" value={summary.surfaceCount.toString()} t={t} />
        {summary.rearPlateCount > 0 ? (
          <AnalysisMetricRow
            label="Rear plates"
            value={`${summary.rearPlateCount} · ${formatMm(summary.rearPlateThicknessMm, 2)}`}
            note="cover/filter glass, traced but not drawn"
            t={t}
          />
        ) : null}
        <AnalysisMetricRow label="Focus" value={formatFocusDistance(summary.focusDistanceM, finiteOnly)} t={t} />
        <AnalysisMetricRow label="Zoom" value={formatControl(summary.zoomT)} t={t} />
        <AnalysisMetricRow label="Aberration" value={formatControl(summary.aberrationT)} t={t} />
      </SummarySection>

      <SummarySection title="First Order — Intrinsic / Lens-local" t={t}>
        <span style={{ color: t.muted, fontSize: 9, lineHeight: 1.45 }}>
          Rigid perspective movement does not change focal length, paraxial cardinals, Petzval sum, or focus breathing.
        </span>
        <AnalysisMetricRow
          label="Current EFL"
          value={formatMm(summary.currentEFLMm, summary.opticalPath === "folded" ? 2 : 1)}
          t={t}
        />
        <AnalysisMetricRow
          label={finiteOnly ? "Far-end EFL" : "Infinity EFL"}
          value={formatMm(finiteOnly ? (summary.farEndEFLMm ?? null) : summary.infinityEFLMm)}
          t={t}
        />
        {finiteOnly ? (
          <AnalysisMetricRow
            label="Paraxial magnification"
            value={summary.paraxialMagnification == null ? "n/a" : `${summary.paraxialMagnification.toPrecision(3)}×`}
            t={t}
          />
        ) : null}
        <AnalysisMetricRow
          label="Breathing"
          value={formatSignedPercent(summary.breathingPercent)}
          note={summary.breathingUnavailableReason}
          t={t}
        />
        <AnalysisMetricRow label="FFD" value={formatMm(summary.ffdMm)} t={t} />
        <AnalysisMetricRow label="Hiatus" value={formatMm(summary.principalHiatusMm)} t={t} />
      </SummarySection>

      <SummarySection title="Aperture And Field" t={t}>
        <span style={{ color: t.muted, fontSize: 9, lineHeight: 1.45 }}>
          {finiteOnly
            ? "Image-space f/# is the current EFL divided by the paraxial entrance-pupil diameter. Both working values use the modeled object distance. The paraxial working f/# uses the marginal ray slope, and the real working f/# uses the sine of the stop-rim ray angle."
            : "The stop gives a paraxial entrance pupil of F/N at infinity focus, F the focal length (a fisheye's projection focal length) and N the marked f-number, and stays fixed as focus changes. A published zoom iris schedule, a fixed iris, or a stop inside glass or in a folded path keeps its own wide-open size. Image-space f/# is EFL / EPD, paraxial; paraxial working f/# is 1 / (2n′|u′|) of the paraxial marginal ray; working f/# is 1 / (2n′ sin θ′) of the real marginal ray through the stop rim. Both working values are at the current object distance."}
        </span>
        {fNumber ? <AnalysisMetricRow label="Marked" value={`f/${formatMarkedFNumber(fNumber)}`} t={t} /> : null}
        <AnalysisMetricRow label="Image-space f/#" value={formatFNumber(summary.imageSpaceFNumber)} t={t} />
        <AnalysisMetricRow
          label="Paraxial working f/#"
          value={formatFNumber(summary.paraxialWorkingFNumber)}
          note={summary.opticalPath === "folded" ? "not defined on a folded path" : undefined}
          t={t}
        />
        <AnalysisMetricRow
          label="Working f/#"
          value={formatWorkingFNumber(summary.workingFNumber)}
          note={workingFNumberNote(summary.workingFNumber)}
          t={t}
        />
        <AnalysisMetricRow label="Entrance pupil" value={formatMm(summary.entrancePupilDiameterMm)} t={t} />
        <AnalysisMetricRow label="Physical stop" value={formatMm(summary.physicalStopDiameterMm)} t={t} />
        <AnalysisMetricRow
          label="Half field"
          value={formatDeg(summary.halfFieldDeg)}
          note={finiteOnly && summary.halfFieldDeg === null ? "Finite chief-ray field unavailable" : undefined}
          t={t}
        />
        <AnalysisMetricRow label="Full field" value={formatDeg(summary.fullFieldDeg)} t={t} />
      </SummarySection>

      <SummarySection title="Image Plane" t={t}>
        <AnalysisMetricRow
          label={perspectiveContext ? "Fixed sensor Z" : "Image plane Z"}
          value={formatMm(perspectiveContext?.sensorPlane.point[2] ?? summary.imagePlaneZMm)}
          note={perspectiveContext ? "camera frame" : undefined}
          t={t}
        />
        {L.imageSurface && (
          <AnalysisMetricRow
            label="Image surface"
            value={describeImageSurface(L.imageSurface)}
            note="heights are lateral"
            t={t}
          />
        )}
        <AnalysisMetricRow
          label="Cardinal EFL"
          value={formatMm(summary.cardinalEFLMm)}
          note="intrinsic / lens-local"
          t={t}
        />
      </SummarySection>
      <SummarySection title="Geometry" t={t}>
        <AnalysisMetricRow label="BFD" value={formatMm(summary.bfdMm)} t={t} />
        <AnalysisMetricRow label="Total track" value={formatMm(summary.totalTrackMm)} t={t} />
        <AnalysisMetricRow
          label="Telephoto ratio"
          value={summary.telephotoRatio === null ? "n/a" : summary.telephotoRatio.toFixed(2)}
          note="track ÷ focal length; below 1 is telephoto"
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
  return value === null ? "n/a" : `${value.toFixed(digits)} mm`;
}

function formatDeg(value: number | null): string {
  return value === null ? "n/a" : `${value.toFixed(1)}°`;
}

function formatSignedMm(value: number | null | undefined): string {
  return value === null || value === undefined || !Number.isFinite(value)
    ? "unavailable"
    : `${value >= 0 ? "+" : ""}${value.toFixed(2)} mm`;
}

function formatSignedDeg(value: number | null | undefined): string {
  return value === null || value === undefined || !Number.isFinite(value)
    ? "unavailable"
    : `${value >= 0 ? "+" : ""}${value.toFixed(2)}°`;
}

function formatPivotBasis(basis: TiltPivot["basis"] | undefined): string {
  return basis === "mechanical-axis"
    ? "Mechanical axis"
    : basis === "patent-principal-point-guidance"
      ? "Patent-guided principal point"
      : basis === "rear-vertex-fallback"
        ? "Rear-vertex fallback"
        : "Shift only / no tilt pivot";
}

function formatFNumber(value: number | null): string {
  return value === null ? "n/a" : `f/${value.toFixed(2)}`;
}

function formatWorkingFNumber(working: OpticalSummaryMetrics["workingFNumber"]): string {
  switch (working.status) {
    case "traced":
      return formatFNumber(working.value);
    case "vignetted":
      return "vignetted";
    case "unaimed":
      return "unaimed";
    case "unavailable":
      return "n/a";
  }
}

function workingFNumberNote(working: OpticalSummaryMetrics["workingFNumber"]): string | undefined {
  switch (working.status) {
    case "traced":
      return `real marginal ray, ${working.indexLine} line`;
    case "vignetted":
      return `marginal ray clipped at ${working.surfaceLabel}${working.beforeStop ? ", before the stop" : ""}`;
    case "unaimed":
      return `no ray reaches the stop rim (${working.reason})`;
    case "unavailable":
      return working.reason === FINITE_LAUNCH_UNAVAILABLE || working.reason === WORKING_F_NUMBER_AXIAL_PLANE_REASON
        ? working.reason
        : `marginal ray not traced (${working.reason})`;
  }
}

function formatSignedPercent(value: number | null): string {
  return value === null ? "n/a" : `${value >= 0 ? "+" : ""}${value.toFixed(1)}%`;
}

function formatControl(value: number): string {
  return `${(value * 100).toFixed(0)}%`;
}

function formatFocusDistance(value: number | null, finiteOnly: boolean): string {
  if (value === null) return finiteOnly ? "n/a" : "Infinity";
  return `${value.toFixed(value >= 10 ? 1 : 2)} m`;
}
