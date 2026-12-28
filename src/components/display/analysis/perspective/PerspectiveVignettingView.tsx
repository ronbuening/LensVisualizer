import type { PerspectiveVignettingAnalysis } from "../../../hooks/analysisTransport.js";
import type { Theme } from "../../../../types/theme.js";
import { AnalysisMetricRow } from "../analysisUi.js";
import PerspectiveSignedChart from "./PerspectiveSignedChart.js";
import { msg } from "../../../../i18n/viewerMsg.js";
import { perspectiveRowLabel, perspectiveStatusLabel } from "./perspectiveAnalysisUi.js";

interface PerspectiveVignettingViewProps {
  analysis: PerspectiveVignettingAnalysis;
  /** Limitation of the launch at this focus distance, if any. */
  note?: string | null;
  t: Theme;
}

/** Absolute and zero-pose-referenced illumination across the fixed sensor. */
export default function PerspectiveVignettingView({ analysis, note, t }: PerspectiveVignettingViewProps) {
  const top = analysis.samples[0];
  const center = analysis.samples.find((sample) => Math.abs(sample.requestedSensorUv.v) <= 1e-9);
  const bottom = analysis.samples[analysis.samples.length - 1];
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "grid", gap: 4 }}>
        <span style={{ fontSize: 10.5, color: t.muted }}>{msg("perspective.vignetting.heading")}</span>
        <span style={{ fontSize: 9, color: t.muted, lineHeight: 1.45 }}>{msg("perspective.vignetting.intro")}</span>
        {note && <span style={{ fontSize: 9, color: t.muted, lineHeight: 1.45 }}>{note}</span>}
      </div>
      <PerspectiveSignedChart
        title={msg("perspective.vignetting.chart")}
        valueLabel={msg("perspective.vignetting.yAxis")}
        t={t}
        series={[
          {
            label: msg("perspective.vignetting.geometric"),
            color: t.rayCool,
            points: analysis.samples.map((sample) => ({
              v: sample.requestedSensorUv.v,
              value: percent(sample.throughput?.absoluteGeometricTransmission),
              status: sample.status,
            })),
          },
          {
            label: msg("perspective.vignetting.flux"),
            color: t.rayWarm,
            points: analysis.samples.map((sample) => ({
              v: sample.requestedSensorUv.v,
              value: percent(sample.throughput?.absoluteTransmittedFlux),
              status: sample.status,
            })),
          },
          {
            label: msg("perspective.vignetting.relative"),
            color: t.pupilExit,
            dashed: true,
            points: analysis.samples.map((sample) => ({
              v: sample.requestedSensorUv.v,
              value: percent(sample.transmittedGeometricFactorNormalizedToZeroCenter),
              status: sample.status,
            })),
          },
          {
            label: msg("perspective.vignetting.ratio"),
            color: t.pupilEntrance,
            dashed: true,
            points: analysis.samples.map((sample) => ({
              v: sample.requestedSensorUv.v,
              value: percent(sample.activeToZeroRatio?.transmittedGeometricFactor),
              status: sample.status,
            })),
          },
        ]}
      />
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <AnalysisMetricRow
          label={msg("perspective.vignetting.top")}
          value={formatPercent(top?.transmittedGeometricFactorNormalizedToZeroCenter)}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("perspective.vignetting.center")}
          value={formatPercent(center?.transmittedGeometricFactorNormalizedToZeroCenter)}
          note={msg("perspective.vignetting.notRenormalized")}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("perspective.vignetting.bottom")}
          value={formatPercent(bottom?.transmittedGeometricFactorNormalizedToZeroCenter)}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("perspective.vignetting.zeroFlux")}
          value={formatPercent(analysis.zeroMovementCenterReference.throughput?.absoluteTransmittedFlux)}
          t={t}
        />
      </div>
      <SampleStatusList analysis={analysis} t={t} />
    </div>
  );
}

function sampleLine({ requestedSensorUv, status, throughput }: PerspectiveVignettingAnalysis["samples"][number]) {
  const row = { field: perspectiveRowLabel(requestedSensorUv.v), status: perspectiveStatusLabel(status) };
  return throughput
    ? msg("perspective.vignetting.sample", {
        ...row,
        geometric: formatPercent(throughput.absoluteGeometricTransmission),
        flux: formatPercent(throughput.absoluteTransmittedFlux),
      })
    : msg("perspective.vignetting.sampleLost", row);
}

function SampleStatusList({ analysis, t }: PerspectiveVignettingViewProps) {
  return (
    <div
      style={{ display: "grid", gap: 3, color: t.muted, fontSize: 8.5 }}
      aria-label={msg("perspective.vignetting.samples")}
    >
      {analysis.samples.map((sample) => (
        <div key={`${sample.requestedSensorUv.u}:${sample.requestedSensorUv.v}`}>{sampleLine(sample)}</div>
      ))}
    </div>
  );
}

function percent(value: number | null | undefined): number | null {
  return value === null || value === undefined || !Number.isFinite(value) ? null : 100 * value;
}

function formatPercent(value: number | null | undefined): string {
  const scaled = percent(value);
  return scaled === null ? msg("charts.unavailable") : `${scaled.toFixed(1)}%`;
}
