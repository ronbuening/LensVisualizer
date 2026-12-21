/** Chromatic tab shares request identity for intrinsic LoCA and moved sensor metrics. */
import { useMemo } from "react";
import { useAnalysisJob, useTabAnalysisRequest } from "../../hooks/useAnalysisJob.js";
import { analysisSectionAvailability, createAnalysisRequest } from "../../../optics/analysis.js";
import {
  CHROMATIC_CHANNEL_ORDER,
  chromaticChannelLineList,
  chromaticChannelWavelengthLabel,
  lensChromaticReference,
} from "../../../optics/chromatic.js";
import ChromaticFieldCurvaturePlot from "./ChromaticFieldCurvaturePlot.js";
import LateralColorChart from "./LateralColorChart.js";
import LongitudinalChromaticFocusChart from "./LongitudinalChromaticFocusChart.js";
import { AnalysisPending, AnalysisEmptyState, AnalysisMetricRow } from "./analysisUi.js";
import {
  formatChromaticZone,
  formatOmittedChannels,
  formatUmMagnitude,
  formatZoneSearchEnd,
} from "./chromaticChartUtils.js";
import usePreparedAnalysisState from "./usePreparedAnalysisState.js";
import PerspectiveChromaticAnalysis from "./perspective/PerspectiveChromaticAnalysis.js";
import type {
  AnalysisComputationContext,
  LateralColorCurveResult,
  LateralColorFieldSample,
} from "../../../optics/analysis.js";
import type { FieldGeometryState } from "../../../optics/fieldGeometry.js";
import type { PreparedOpticalState } from "../../../optics/types.js";
import type { RuntimeLens } from "../../../types/optics.js";
import type { Theme } from "../../../types/theme.js";
import { textRun } from "../../../utils/text.js";

interface ChromaticTabProps {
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

const sectionStyle = (t: Theme) => ({
  borderTop: `1px solid ${t.panelBorder}`,
  paddingTop: 14,
  display: "flex",
  flexDirection: "column" as const,
  gap: 10,
});

const sectionTitleStyle = (t: Theme) => ({
  color: t.value,
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase" as const,
  transition: "color 0.3s",
});

const sectionCopyStyle = (t: Theme) => ({
  color: t.muted,
  fontSize: 9,
  lineHeight: 1.45,
  transition: "color 0.3s",
});

const metricsStyle = {
  display: "flex",
  gap: 14,
  flexWrap: "wrap" as const,
  fontSize: 9.5,
};

/** A lateral-colour field's left-out channels, as "; R vignetted", or "" when it compares them all. */
function lateralOmissionNote(field: LateralColorFieldSample | undefined): string {
  return field?.omittedChannels.length ? `; ${formatOmittedChannels(field.omittedChannels)}` : "";
}

/**
 * The fields the lateral-colour maximum leaves out, each named with its partial spread so the edge stays visible:
 * "; 100%: R vignetted (G–B–V 15.2 µm)".
 */
function partialLateralFieldsNote(lateral: LateralColorCurveResult): string {
  return lateral.fields
    .filter((field) => field.usable && field.omittedChannels.length > 0 && field.lateralSpreadUm !== null)
    .map((field) => {
      const compared = field.samples.filter((sample) => sample.usable).map((sample) => sample.channel);
      const omitted = formatOmittedChannels(field.omittedChannels);
      return `; ${field.label}: ${omitted} (${compared.join("–")} ${formatUmMagnitude(field.lateralSpreadUm ?? NaN)} µm)`;
    })
    .join("");
}

export default function ChromaticTab(props: ChromaticTabProps) {
  const { analysisContext, t } = props;
  const perspectiveRequest = useTabAnalysisRequest(analysisContext);
  const movedRequest = perspectiveRequest?.pose?.active ? perspectiveRequest : undefined;
  const { data: perspectiveAnalysis } = useAnalysisJob("computePerspectiveChromaticAnalysis", movedRequest);
  const { data: intrinsicLongitudinal } = useAnalysisJob("computeIntrinsicLongitudinalChromaticFocus", movedRequest);

  if (movedRequest) {
    if (perspectiveAnalysis === undefined || intrinsicLongitudinal === undefined) return <AnalysisPending t={t} />;
    return (
      <div style={{ padding: "8px 0" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, fontSize: 9.5 }}>
          <section style={{ ...sectionStyle(t), borderTop: "none", paddingTop: 0 }}>
            <span style={sectionTitleStyle(t)}>Intrinsic Lens-Axis LoCA (Classical)</span>
            <span style={sectionCopyStyle(t)}>
              This established on-axis longitudinal color result remains in the intrinsic lens frame. It describes the
              lens itself and does not represent wavelength focus or transverse color on the stationary sensor after
              tilt/shift.
            </span>
            <LongitudinalChromaticFocusChart
              result={intrinsicLongitudinal}
              t={t}
              channelReference={lensChromaticReference(props.L.elements)}
            />
            <div style={metricsStyle}>
              <AnalysisMetricRow
                label="Intrinsic LoCA"
                value={formatFiniteUm(intrinsicLongitudinal?.longitudinalSpreadUm)}
                suffix={finiteUmSuffix(intrinsicLongitudinal?.longitudinalSpreadUm)}
                note={
                  intrinsicLongitudinal
                    ? `${formatChromaticZone(intrinsicLongitudinal.spread)}, lens-local`
                    : "lens-local"
                }
                t={t}
              />
            </div>
          </section>
          {perspectiveAnalysis ? (
            <PerspectiveChromaticAnalysis result={perspectiveAnalysis} t={t} />
          ) : (
            <AnalysisEmptyState t={t}>Movement-aware chromatic analysis is unavailable.</AnalysisEmptyState>
          )}
        </div>
      </div>
    );
  }

  return <CenteredChromaticTab {...props} />;
}

function CenteredChromaticTab({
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
}: ChromaticTabProps) {
  const preparedState = usePreparedAnalysisState({ L, focusT, zoomT, aberrationT, preparedState: preparedStateProp });
  const sharedRequest = useTabAnalysisRequest(analysisContext);
  const fieldRequest = useMemo(
    () =>
      sharedRequest ??
      createAnalysisRequest({
        preparedState,
        dynamicEFL: L.EFL,
        currentEPSD,
        currentPhysStopSD,
        fieldGeometry,
      }),
    [sharedRequest, preparedState, L, currentEPSD, currentPhysStopSD, fieldGeometry],
  );
  const fieldContext = analysisContext ?? fieldRequest;
  const channelReference = lensChromaticReference(L.elements);
  const fieldFocusAvailable = analysisSectionAvailability("field-curvature", null, L).available;
  const { data: analysis } = useAnalysisJob("computeChromaticAnalysis", fieldContext);
  const { data: fieldFocus } = useAnalysisJob(
    "computeChromaticFieldFocusSummary",
    fieldFocusAvailable ? fieldContext : undefined,
  );
  const { data: rayTraceAnalysis } = useAnalysisJob("computeChromaticRayFanAnalysis", fieldContext);
  if (!analysis || (fieldFocusAvailable && !fieldFocus) || !rayTraceAnalysis) return <AnalysisPending t={t} />;

  const longitudinal = analysis.longitudinalFocus;
  const lateral = analysis.lateralColor;
  const offAxisRaySpread = rayTraceAnalysis.spreads.offAxis;
  const edgeLateral = lateral?.fields.filter((field) => field.usable && field.lateralSpreadUm !== null).at(-1);
  const maxLateralField = lateral?.fields.find((field) => field.fieldFraction === lateral.maxLateralFieldFraction);

  if (!longitudinal && !lateral && !fieldFocus?.summary && !offAxisRaySpread) {
    return <AnalysisEmptyState t={t}>Unable to compute chromatic diagnostics for this lens state.</AnalysisEmptyState>;
  }

  return (
    <div style={{ padding: "8px 0" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, fontSize: 9.5 }}>
        <section style={{ ...sectionStyle(t), borderTop: "none", paddingTop: 0 }}>
          <span style={sectionTitleStyle(t)}>Chromatic Analysis</span>
          <span style={sectionCopyStyle(t)}>
            {textRun(
              "Geometric traces at ",
              chromaticChannelLineList(channelReference),
              " spectral lines. These readouts report focus and image-height spread; they do not classify apochromatic correction, diffraction, transmission, flare, or sensor response. Spectral set: ",
              CHROMATIC_CHANNEL_ORDER.map((channel) => chromaticChannelWavelengthLabel(channel, channelReference)).join(
                ", ",
              ),
              ".",
            )}
          </span>
          <div style={metricsStyle}>
            <AnalysisMetricRow
              label="LoCA"
              value={formatFiniteUm(longitudinal?.longitudinalSpreadUm)}
              suffix={finiteUmSuffix(longitudinal?.longitudinalSpreadUm)}
              note={longitudinal ? formatChromaticZone(longitudinal.spread) : undefined}
              t={t}
            />
            <AnalysisMetricRow
              label="Lateral color / TCA"
              value={formatFiniteUm(lateral?.maxLateralSpreadUm)}
              suffix={finiteUmSuffix(lateral?.maxLateralSpreadUm)}
              note={
                lateral
                  ? `${maxLateralField ? `at ${maxLateralField.label}` : "no field compares every channel"}${partialLateralFieldsNote(lateral)}`
                  : undefined
              }
              t={t}
            />
            {fieldFocus ? (
              <AnalysisMetricRow
                label="Field-focus spread"
                value={formatFiniteUm(fieldFocus.summary ? fieldFocus.summary.maxFocusSpreadMm * 1000 : undefined)}
                suffix={finiteUmSuffix(fieldFocus.summary ? fieldFocus.summary.maxFocusSpreadMm * 1000 : undefined)}
                note={
                  fieldFocus.summary
                    ? `${(fieldFocus.summary.maxFocusFieldFraction * 100).toFixed(0)}% field, ${fieldFocus.summary.source}`
                    : undefined
                }
                t={t}
              />
            ) : null}
            <AnalysisMetricRow
              label="Axial image-plane fan spread"
              value={formatFiniteUm(longitudinal?.transverseSpreadUm)}
              suffix={finiteUmSuffix(longitudinal?.transverseSpreadUm)}
              note={
                longitudinal?.omittedChannels.length
                  ? `sensor-plane ray heights; ${formatOmittedChannels(longitudinal.omittedChannels)}`
                  : "sensor-plane ray heights"
              }
              t={t}
            />
            <AnalysisMetricRow
              label="Off-axis fan spread"
              value={formatFiniteUm(
                offAxisRaySpread === null ? null : offAxisRaySpread.imagePlaneHeightSpreadMm * 1000,
              )}
              suffix={finiteUmSuffix(
                offAxisRaySpread === null ? null : offAxisRaySpread.imagePlaneHeightSpreadMm * 1000,
              )}
              note={
                offAxisRaySpread
                  ? `${rayTraceAnalysis.offAxisFieldAngleDeg.toFixed(1)}° field, ${formatChromaticZone(offAxisRaySpread)}`
                  : rayTraceAnalysis.searchEnds.offAxis
                    ? `search ended at ${formatZoneSearchEnd(rayTraceAnalysis.searchEnds.offAxis)}`
                    : undefined
              }
              t={t}
            />
          </div>
        </section>

        <section style={sectionStyle(t)}>
          <span style={sectionTitleStyle(t)}>Axial Color (LoCA)</span>
          <span style={sectionCopyStyle(t)}>
            Real-ray zonal axial color: each channel&apos;s on-axis ray is aimed at the same stop zone, the outermost
            zone every selected channel passes. If none passes them all, the first zone two pass is used and the
            channels left out are named. OpticStudio&apos;s single axial-color figure, its Chromatic Focal Shift plot,
            is paraxial; its real-ray counterpart is the longitudinal aberration curve across zones, read here at one
            zone. The chart is relative to the selected reference line, so common defocus is not counted as chromatic
            focus separation.
          </span>
          <LongitudinalChromaticFocusChart result={longitudinal} t={t} channelReference={channelReference} />
          {longitudinal ? (
            <div style={metricsStyle}>
              <AnalysisMetricRow
                label="Focus span"
                value={formatFiniteUm(longitudinal.longitudinalSpreadUm)}
                suffix={finiteUmSuffix(longitudinal.longitudinalSpreadUm)}
                t={t}
              />
              <AnalysisMetricRow
                label="Image-plane fan span"
                value={formatFiniteUm(longitudinal.transverseSpreadUm)}
                suffix={finiteUmSuffix(longitudinal.transverseSpreadUm)}
                note="at image plane"
                t={t}
              />
              <AnalysisMetricRow
                label="Ray height"
                value={`${(longitudinal.marginalFraction * 100).toFixed(0)}%`}
                note="of stop radius"
                t={t}
              />
              <AnalysisMetricRow
                label="Channels"
                value={longitudinal.channels.join("/")}
                note={
                  longitudinal.omittedChannels.length > 0
                    ? `${longitudinal.validChannelCount} compared; ${formatOmittedChannels(longitudinal.omittedChannels)}`
                    : "all compared"
                }
                t={t}
              />
            </div>
          ) : null}
        </section>

        <section style={sectionStyle(t)}>
          <span style={sectionTitleStyle(t)}>Lateral Color (TCA)</span>
          <span style={sectionCopyStyle(t)}>
            Chief-ray image-height spread at the current image plane. This is chromatic magnification error across the
            field, separate from axial focus shift. The maximum compares every channel: a field where a rim clips one
            channel&apos;s chief ray is left out of it and named beside it, with the spread of the channels that reach
            the image.
          </span>
          <LateralColorChart result={lateral} t={t} channelReference={channelReference} />
          {lateral ? (
            <div style={metricsStyle}>
              <AnalysisMetricRow
                label="Max lateral color"
                value={formatFiniteUm(lateral.maxLateralSpreadUm)}
                suffix={finiteUmSuffix(lateral.maxLateralSpreadUm)}
                note={
                  maxLateralField
                    ? `at ${maxLateralField.label}${partialLateralFieldsNote(lateral)}`
                    : `no field compares every channel${partialLateralFieldsNote(lateral)}`
                }
                t={t}
              />
              <AnalysisMetricRow
                label="Edge lateral"
                value={
                  edgeLateral?.lateralSpreadUm === null || edgeLateral === undefined
                    ? "n/a"
                    : formatFiniteUm(edgeLateral.lateralSpreadUm)
                }
                suffix={finiteUmSuffix(edgeLateral?.lateralSpreadUm)}
                note={edgeLateral ? `at ${edgeLateral.label}${lateralOmissionNote(edgeLateral)}` : undefined}
                t={t}
              />
              <AnalysisMetricRow label="Fields" value={`${lateral.usableFieldCount}/${lateral.fields.length}`} t={t} />
              <AnalysisMetricRow label="Half field" value={lateral.halfFieldDeg.toFixed(1)} suffix="deg" t={t} />
            </div>
          ) : null}
        </section>

        {fieldFocus ? (
          <section style={sectionStyle(t)}>
            <span style={sectionTitleStyle(t)}>Chromatic Field Focus (T/S)</span>
            <span style={sectionCopyStyle(t)}>
              Wavelength-dependent tangential and sagittal best-focus separation from the real-ray field-curve solver.
            </span>
            {fieldFocus.result && fieldFocus.summary ? (
              <>
                <ChromaticFieldCurvaturePlot result={fieldFocus.result} t={t} />
                <div style={metricsStyle}>
                  <AnalysisMetricRow
                    label="Max focus"
                    value={formatFiniteUm(fieldFocus.summary.maxFocusSpreadMm * 1000)}
                    suffix={finiteUmSuffix(fieldFocus.summary.maxFocusSpreadMm * 1000)}
                    t={t}
                  />
                  <AnalysisMetricRow
                    label="Edge focus"
                    value={
                      fieldFocus.summary.edgeFocusSpreadMm === null
                        ? "n/a"
                        : formatFiniteUm(fieldFocus.summary.edgeFocusSpreadMm * 1000)
                    }
                    suffix={finiteUmSuffix(
                      fieldFocus.summary.edgeFocusSpreadMm === null
                        ? null
                        : fieldFocus.summary.edgeFocusSpreadMm * 1000,
                    )}
                    t={t}
                  />
                  <AnalysisMetricRow
                    label="Field"
                    value={`${(fieldFocus.summary.maxFocusFieldFraction * 100).toFixed(0)}%`}
                    note="largest spread"
                    t={t}
                  />
                  <AnalysisMetricRow
                    label="Source"
                    value={fieldFocus.summary.source === "curve" ? "dense curve" : "checkpoints"}
                    t={t}
                  />
                </div>
              </>
            ) : (
              <AnalysisEmptyState t={t}>No usable chromatic field-focus data for this lens state.</AnalysisEmptyState>
            )}
          </section>
        ) : null}
      </div>
    </div>
  );
}

function isFiniteNumber(value: number | null | undefined): value is number {
  return typeof value === "number" && isFinite(value);
}

function formatFiniteUm(value: number | null | undefined): string {
  return isFiniteNumber(value) ? formatUmMagnitude(value) : "n/a";
}

function finiteUmSuffix(value: number | null | undefined): string | undefined {
  return isFiniteNumber(value) ? "um" : undefined;
}
