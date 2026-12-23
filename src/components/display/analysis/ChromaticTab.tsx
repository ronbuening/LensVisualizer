/** Chromatic tab shares request identity for intrinsic LoCA and moved sensor metrics. */
import { useMemo } from "react";
import { useAnalysisJob, useTabAnalysisRequest } from "../../hooks/useAnalysisJob.js";
import { analysisSectionAvailability, createAnalysisRequest } from "../../../optics/analysis.js";
import { CHROMATIC_CHANNEL_ORDER, lensChromaticReference } from "../../../optics/chromatic.js";
import ChromaticRayFanPlot from "./ChromaticRayFanPlot.js";
import ChromaticFieldCurvaturePlot from "./ChromaticFieldCurvaturePlot.js";
import LateralColorChart from "./LateralColorChart.js";
import LongitudinalChromaticFocusChart from "./LongitudinalChromaticFocusChart.js";
import { AnalysisPending, AnalysisEmptyState, AnalysisMetricRow } from "./analysisUi.js";
import {
  formatChromaticZone,
  formatLateralColorCoverage,
  formatOmittedChannels,
  formatUmMagnitude,
  formatZoneSearchEnd,
} from "./chromaticChartUtils.js";
import usePreparedAnalysisState from "./usePreparedAnalysisState.js";
import PerspectiveChromaticAnalysis from "./perspective/PerspectiveChromaticAnalysis.js";
import type { AnalysisComputationContext, LateralColorFieldSample } from "../../../optics/analysis.js";
import type { FieldGeometryState } from "../../../optics/fieldGeometry.js";
import type { PreparedOpticalState } from "../../../optics/types.js";
import type { RuntimeLens } from "../../../types/optics.js";
import type { Theme } from "../../../types/theme.js";
import { chromaticChannelWavelengthLabel, chromaticLineList } from "../chromaticChannelText.js";
import { msg } from "../../../i18n/viewerMsg.js";
import { displayList } from "../../../i18n/lists.js";
import { analysisReasonText } from "./analysisReasonText.js";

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
            <span style={sectionTitleStyle(t)}>{msg("chromatic.intrinsicTitle")}</span>
            <span style={sectionCopyStyle(t)}>{msg("chromatic.intrinsic")}</span>
            <LongitudinalChromaticFocusChart
              result={intrinsicLongitudinal}
              t={t}
              channelReference={lensChromaticReference(props.L.elements)}
            />
            <div style={metricsStyle}>
              <AnalysisMetricRow
                label={msg("chromatic.intrinsicLabel")}
                value={formatFiniteUm(intrinsicLongitudinal?.longitudinalSpreadUm)}
                suffix={finiteUmSuffix(intrinsicLongitudinal?.longitudinalSpreadUm)}
                note={
                  intrinsicLongitudinal
                    ? msg("chromatic.zoneLensLocal", { zone: formatChromaticZone(intrinsicLongitudinal.spread) })
                    : msg("chromatic.lensLocal")
                }
                t={t}
              />
            </div>
          </section>
          {perspectiveAnalysis ? (
            <PerspectiveChromaticAnalysis result={perspectiveAnalysis} t={t} />
          ) : (
            <AnalysisEmptyState t={t}>{msg("chromatic.unavailable")}</AnalysisEmptyState>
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
  const fieldFocusAvailability = analysisSectionAvailability("field-curvature", null, L);
  const fieldFocusAvailable = fieldFocusAvailability.available;
  const { data: analysis } = useAnalysisJob("computeChromaticAnalysis", fieldContext);
  const { data: fieldFocus } = useAnalysisJob(
    "computeChromaticFieldFocusSummary",
    fieldFocusAvailable ? fieldContext : undefined,
  );
  const { data: rayTraceAnalysis } = useAnalysisJob("computeChromaticRayFanAnalysis", fieldContext);
  const annularFieldFocus = fieldFocus?.result?.reference === "annulus-zone";
  if (!analysis || (fieldFocusAvailable && !fieldFocus) || !rayTraceAnalysis) return <AnalysisPending t={t} />;

  const longitudinal = analysis.longitudinalFocus;
  const lateral = analysis.lateralColor;
  const offAxisRaySpread = rayTraceAnalysis.spreads.offAxis;
  const edgeLateral = lateral?.reference
    ? lateral.fields.at(-1)
    : lateral?.fields.filter((field) => field.usable && field.lateralSpreadUm !== null).at(-1);
  const lateralCoverageNote = lateral
    ? formatLateralColorCoverage(lateral)
        .map((note) => `; ${note}`)
        .join("")
    : "";
  const edgeField = edgeLateral && msg("chromatic.atField", { field: edgeLateral.label });
  const edgeNote =
    edgeLateral && edgeField && lateral?.reference
      ? edgeLateral.omittedChannels.length
        ? msg("chromatic.lateral.incomplete", {
            field: edgeField,
            channels: edgeLateral.omittedChannels.map(({ channel }) => channel).join("/"),
          })
        : edgeField
      : edgeField && `${edgeField}${lateralOmissionNote(edgeLateral)}`;
  const maxLateralField = lateral?.fields.find((field) => field.fieldFraction === lateral.maxLateralFieldFraction);
  const maxLateralNote =
    lateral &&
    `${maxLateralField ? msg("chromatic.atField", { field: maxLateralField.label }) : msg("chromatic.noFullField")}${lateralCoverageNote}`;

  if (!longitudinal && !lateral && !fieldFocus?.summary && !offAxisRaySpread) {
    return <AnalysisEmptyState t={t}>{msg("chromatic.unusable")}</AnalysisEmptyState>;
  }

  return (
    <div style={{ padding: "8px 0" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, fontSize: 9.5 }}>
        <section style={{ ...sectionStyle(t), borderTop: "none", paddingTop: 0 }}>
          <span style={sectionTitleStyle(t)}>{msg("chromatic.title")}</span>
          <span style={sectionCopyStyle(t)}>
            {msg("chromatic.intro", {
              lines: chromaticLineList(channelReference),
              set: displayList(
                CHROMATIC_CHANNEL_ORDER.map((channel) => chromaticChannelWavelengthLabel(channel, channelReference)),
              ),
            })}
          </span>
          <div style={metricsStyle}>
            <AnalysisMetricRow
              label={msg("chromatic.loca")}
              value={formatFiniteUm(longitudinal?.longitudinalSpreadUm)}
              suffix={finiteUmSuffix(longitudinal?.longitudinalSpreadUm)}
              note={longitudinal ? formatChromaticZone(longitudinal.spread) : undefined}
              t={t}
            />
            <AnalysisMetricRow
              label={msg("chromatic.tca")}
              value={formatFiniteUm(lateral?.maxLateralSpreadUm)}
              suffix={finiteUmSuffix(lateral?.maxLateralSpreadUm)}
              note={maxLateralNote}
              t={t}
            />
            {fieldFocus ? (
              <AnalysisMetricRow
                label={msg("chromatic.fieldFocusSpread")}
                value={formatFiniteUm(fieldFocus.summary ? fieldFocus.summary.maxFocusSpreadMm * 1000 : undefined)}
                suffix={finiteUmSuffix(fieldFocus.summary ? fieldFocus.summary.maxFocusSpreadMm * 1000 : undefined)}
                note={
                  fieldFocus.summary
                    ? msg(
                        fieldFocus.summary.source === "curve"
                          ? "chromatic.fieldFocusFromCurve"
                          : "chromatic.fieldFocusFromCheckpoints",
                        { field: (fieldFocus.summary.maxFocusFieldFraction * 100).toFixed(0) },
                      )
                    : undefined
                }
                t={t}
              />
            ) : null}
            <AnalysisMetricRow
              label={msg("chromatic.axialFan")}
              value={formatFiniteUm(longitudinal?.transverseSpreadUm)}
              suffix={finiteUmSuffix(longitudinal?.transverseSpreadUm)}
              note={
                longitudinal?.omittedChannels.length
                  ? `${msg("chromatic.sensorHeights")}; ${formatOmittedChannels(longitudinal.omittedChannels)}`
                  : msg("chromatic.sensorHeights")
              }
              t={t}
            />
            <AnalysisMetricRow
              label={msg("chromatic.offAxisFan")}
              value={formatFiniteUm(
                offAxisRaySpread === null ? null : offAxisRaySpread.imagePlaneHeightSpreadMm * 1000,
              )}
              suffix={finiteUmSuffix(
                offAxisRaySpread === null ? null : offAxisRaySpread.imagePlaneHeightSpreadMm * 1000,
              )}
              note={
                offAxisRaySpread
                  ? msg("chromatic.offAxisFanNote", {
                      angle: rayTraceAnalysis.offAxisFieldAngleDeg.toFixed(1),
                      zone: formatChromaticZone(offAxisRaySpread),
                    })
                  : rayTraceAnalysis.searchEnds.offAxis
                    ? msg("diagram.zone.ended", { end: formatZoneSearchEnd(rayTraceAnalysis.searchEnds.offAxis) })
                    : undefined
              }
              t={t}
            />
          </div>
        </section>

        <section style={sectionStyle(t)}>
          <span style={sectionTitleStyle(t)}>{msg("chromatic.axial.title")}</span>
          <span style={sectionCopyStyle(t)}>
            {L.isFoldedOptics ? msg("chromatic.axial.introFolded") : msg("chromatic.axial.intro")}
          </span>
          <LongitudinalChromaticFocusChart result={longitudinal} t={t} channelReference={channelReference} />
          {longitudinal ? (
            <div style={metricsStyle}>
              <AnalysisMetricRow
                label={msg("chromatic.axial.focusSpan")}
                value={formatFiniteUm(longitudinal.longitudinalSpreadUm)}
                suffix={finiteUmSuffix(longitudinal.longitudinalSpreadUm)}
                t={t}
              />
              <AnalysisMetricRow
                label={msg("chromatic.axial.fanSpan")}
                value={formatFiniteUm(longitudinal.transverseSpreadUm)}
                suffix={finiteUmSuffix(longitudinal.transverseSpreadUm)}
                note={msg("chromatic.axial.atPlane")}
                t={t}
              />
              <AnalysisMetricRow
                label={msg("chromatic.axial.rayHeight")}
                value={`${(longitudinal.marginalFraction * 100).toFixed(0)}%`}
                note={msg("chromatic.axial.ofStop")}
                t={t}
              />
              <AnalysisMetricRow
                label={msg("chromatic.axial.channels")}
                value={longitudinal.channels.join("/")}
                note={
                  longitudinal.omittedChannels.length > 0
                    ? msg("chromatic.axial.compared", {
                        count: longitudinal.validChannelCount,
                        omitted: formatOmittedChannels(longitudinal.omittedChannels),
                      })
                    : msg("chromatic.axial.allCompared")
                }
                t={t}
              />
            </div>
          ) : null}
        </section>

        <section style={sectionStyle(t)}>
          <span style={sectionTitleStyle(t)}>{msg("chromatic.lateral.title")}</span>
          <span style={sectionCopyStyle(t)}>
            {lateral?.reference === "annulus-pair"
              ? msg("chromatic.lateral.introAnnulus")
              : lateral?.reference === "folded-chief"
                ? msg("chromatic.lateral.introFolded")
                : msg("chromatic.lateral.intro")}
          </span>
          <LateralColorChart result={lateral} t={t} channelReference={channelReference} />
          {lateral ? (
            <div style={metricsStyle}>
              <AnalysisMetricRow
                label={msg("chromatic.lateral.max")}
                value={formatFiniteUm(lateral.maxLateralSpreadUm)}
                suffix={finiteUmSuffix(lateral.maxLateralSpreadUm)}
                note={maxLateralNote}
                t={t}
              />
              <AnalysisMetricRow
                label={msg("chromatic.lateral.edge")}
                value={
                  edgeLateral?.lateralSpreadUm === null || edgeLateral === undefined
                    ? msg("charts.notAvailable")
                    : formatFiniteUm(edgeLateral.lateralSpreadUm)
                }
                suffix={finiteUmSuffix(edgeLateral?.lateralSpreadUm)}
                note={edgeNote}
                t={t}
              />
              <AnalysisMetricRow
                label={msg("charts.fields")}
                value={`${lateral.usableFieldCount}/${lateral.fields.length}`}
                t={t}
              />
              <AnalysisMetricRow
                label={msg("summary.aperture.halfField")}
                value={lateral.halfFieldDeg.toFixed(1)}
                suffix="deg"
                t={t}
              />
            </div>
          ) : null}
        </section>

        {rayTraceAnalysis.samples ? (
          <section style={sectionStyle(t)}>
            <span style={sectionTitleStyle(t)}>{msg("chromatic.fans.title")}</span>
            <span style={sectionCopyStyle(t)}>{msg("chromatic.fans.intro")}</span>
            <span style={sectionCopyStyle(t)}>{msg("chromatic.fans.onAxis")}</span>
            <ChromaticRayFanPlot result={rayTraceAnalysis} axis="onAxis" t={t} />
            <span style={sectionCopyStyle(t)}>
              {msg("chromatic.fans.offAxisAt", { angle: rayTraceAnalysis.offAxisFieldAngleDeg.toFixed(2) })}
            </span>
            <ChromaticRayFanPlot result={rayTraceAnalysis} axis="offAxis" t={t} />
          </section>
        ) : null}

        {fieldFocus || !fieldFocusAvailable ? (
          <section style={sectionStyle(t)}>
            <span style={sectionTitleStyle(t)}>
              {annularFieldFocus ? msg("chromatic.field.titleZone") : msg("chromatic.field.title")}
            </span>
            <span style={sectionCopyStyle(t)}>
              {annularFieldFocus
                ? msg("chromatic.field.introZone")
                : fieldFocus?.result?.reference === "folded-parabasal"
                  ? msg("chromatic.field.introFolded")
                  : msg("chromatic.field.intro")}
            </span>
            {!fieldFocusAvailable ? (
              <AnalysisEmptyState t={t}>
                {msg("chromatic.field.unavailable", {
                  reason: fieldFocusAvailability.reason ? analysisReasonText(fieldFocusAvailability.reason) : "",
                })}
              </AnalysisEmptyState>
            ) : fieldFocus?.result && fieldFocus.summary ? (
              <>
                <ChromaticFieldCurvaturePlot result={fieldFocus.result} t={t} />
                <div style={metricsStyle}>
                  <AnalysisMetricRow
                    label={msg("chromatic.field.max")}
                    value={formatFiniteUm(fieldFocus.summary.maxFocusSpreadMm * 1000)}
                    suffix={finiteUmSuffix(fieldFocus.summary.maxFocusSpreadMm * 1000)}
                    t={t}
                  />
                  <AnalysisMetricRow
                    label={msg("chromatic.field.edge")}
                    value={
                      fieldFocus.summary.edgeFocusSpreadMm === null
                        ? msg("charts.notAvailable")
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
                    label={msg("chromatic.field.field")}
                    value={`${(fieldFocus.summary.maxFocusFieldFraction * 100).toFixed(0)}%`}
                    note={msg("chromatic.field.largest")}
                    t={t}
                  />
                  <AnalysisMetricRow
                    label={msg("chromatic.field.source")}
                    value={
                      fieldFocus.summary.source === "curve"
                        ? msg("chromatic.field.curve")
                        : msg("chromatic.field.checkpoints")
                    }
                    t={t}
                  />
                </div>
              </>
            ) : (
              <AnalysisEmptyState t={t}>{msg("chromatic.field.noData")}</AnalysisEmptyState>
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
  return isFiniteNumber(value) ? formatUmMagnitude(value) : msg("charts.notAvailable");
}

function finiteUmSuffix(value: number | null | undefined): string | undefined {
  return isFiniteNumber(value) ? "um" : undefined;
}
