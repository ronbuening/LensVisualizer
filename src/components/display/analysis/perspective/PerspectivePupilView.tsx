import type { PerspectivePupilAnalysis } from "../../../hooks/analysisTransport.js";
import type { Theme } from "../../../../types/theme.js";
import { AnalysisMetricRow } from "../analysisUi.js";
import PerspectiveSignedChart from "./PerspectiveSignedChart.js";
import { msg } from "../../../../i18n/viewerMsg.js";
import { perspectiveRowLabel, perspectiveStatusLabel } from "./perspectiveAnalysisUi.js";

interface PerspectivePupilViewProps {
  analysis: PerspectivePupilAnalysis;
  t: Theme;
}

/** Lens-local intrinsic pupils and their field-dependent camera-frame appearance. */
export default function PerspectivePupilView({ analysis, t }: PerspectivePupilViewProps) {
  const { entrance, exit } = analysis.intrinsic;
  const usableCount = analysis.samples.filter(
    (sample) => sample.status === "usable" && (sample.entrance !== null || sample.exit !== null),
  ).length;
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "grid", gap: 4 }}>
        <span style={{ fontSize: 10.5, color: t.muted }}>{msg("perspective.pupil.heading")}</span>
        <span style={{ fontSize: 9, color: t.muted, lineHeight: 1.45 }}>{msg("perspective.pupil.intro")}</span>
      </div>
      <div style={{ display: "grid", gap: 5 }}>
        <span style={{ color: t.desc, fontSize: 10, fontWeight: 650 }}>{msg("perspective.pupil.intrinsic")}</span>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <AnalysisMetricRow
            label={msg("perspective.pupil.epRadius")}
            value={formatMm(entrance.semiDiameterMm)}
            t={t}
          />
          <AnalysisMetricRow
            label={msg("perspective.pupil.epZ")}
            value={formatSignedMm(entrance.zRelativeToStopMm)}
            t={t}
          />
          <AnalysisMetricRow
            label={msg("perspective.pupil.xpRadius")}
            value={exit.telecentric ? "∞" : formatMm(exit.semiDiameterMm)}
            t={t}
          />
          <AnalysisMetricRow
            label={msg("perspective.pupil.xpZ")}
            value={
              exit.telecentric ? msg("vignetting.pupils.telecentric") : formatSignedMm(exit.zRelativeToLastSurfaceMm)
            }
            t={t}
          />
        </div>
      </div>
      <PerspectiveSignedChart
        title={msg("perspective.pupil.chart")}
        valueLabel={msg("perspective.verticalDisplacement")}
        t={t}
        series={[
          {
            label: msg("perspective.pupil.ep"),
            color: t.pupilEntrance,
            points: analysis.samples.map((sample) => ({
              v: sample.requestedSensorUv.v,
              value: sample.entrance?.displacementFromPosedIntrinsic?.vMm ?? null,
              status: sample.status,
            })),
          },
          {
            label: msg("perspective.pupil.xp"),
            color: t.pupilExit,
            points: analysis.samples.map((sample) => ({
              v: sample.requestedSensorUv.v,
              value: sample.exit?.displacementFromPosedIntrinsic?.vMm ?? null,
              status: sample.status,
            })),
          },
        ]}
      />
      <AnalysisMetricRow
        label={msg("charts.coverage")}
        value={`${usableCount}/${analysis.samples.length}`}
        note={msg("perspective.pupil.coverageNote")}
        t={t}
      />
      <div
        style={{ display: "grid", gap: 3, color: t.muted, fontSize: 8.5 }}
        aria-label={msg("perspective.pupil.samples")}
      >
        {analysis.samples.map((sample) => (
          <div key={`${sample.requestedSensorUv.u}:${sample.requestedSensorUv.v}`}>
            {msg("perspective.pupil.sample", {
              field: perspectiveRowLabel(sample.requestedSensorUv.v),
              status: perspectiveStatusLabel(sample.status),
              ep: formatSignedMm(sample.entrance?.displacementFromPosedIntrinsic?.vMm),
              xp: formatSignedMm(sample.exit?.displacementFromPosedIntrinsic?.vMm),
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function formatMm(value: number | null | undefined): string {
  return value === null || value === undefined || !Number.isFinite(value)
    ? msg("charts.unavailable")
    : `${Math.abs(value).toFixed(3)} mm`;
}

function formatSignedMm(value: number | null | undefined): string {
  return value === null || value === undefined || !Number.isFinite(value)
    ? msg("charts.unavailable")
    : `${value >= 0 ? "+" : ""}${value.toFixed(3)} mm`;
}
