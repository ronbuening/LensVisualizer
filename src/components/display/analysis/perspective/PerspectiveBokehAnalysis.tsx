import type { PerspectiveFocusAnalysis, PerspectiveFocusFieldSample } from "../../../hooks/analysisTransport.js";
import type { Theme } from "../../../../types/theme.js";
import { AnalysisMetricRow } from "../analysisUi.js";
import {
  formatSignedMm,
  formatTransmission,
  formatUnsignedUm,
  perspectiveFieldLabel,
  PerspectiveSection,
  PerspectiveUnavailable,
} from "./perspectiveAnalysisUi.js";
import { msg } from "../../../../i18n/viewerMsg.js";
import { BRIGHTNESS_LABEL } from "../brightnessLabel.js";

interface PerspectiveBokehAnalysisProps {
  result: PerspectiveFocusAnalysis;
  t: Theme;
}

/** Signed top-to-bottom fixed-sensor blur and bokeh footprint grid. */
export default function PerspectiveBokehAnalysis({ result, t }: PerspectiveBokehAnalysisProps) {
  const halfRange = sharedFootprintHalfRange(result.samples);
  const center = result.samples.find((sample) => Math.abs(sample.requestedSensorUv.v) <= 1e-9) ?? null;

  return (
    <PerspectiveSection first title={msg("perspective.bokeh.title")} copy={msg("perspective.bokeh.intro")} t={t}>
      <div
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(132px, 1fr))", gap: 8 }}
        aria-label={msg("perspective.bokeh.samples")}
      >
        {result.samples.map((sample) => (
          <BokehTile
            key={`${sample.requestedSensorUv.u}:${sample.requestedSensorUv.v}`}
            sample={sample}
            halfRange={halfRange}
            t={t}
          />
        ))}
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <AnalysisMetricRow
          label={msg("charts.fields")}
          value={`${result.usableSampleCount}/${result.samples.length}`}
          note={msg("charts.signedPositions")}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("perspective.bokeh.centerRms")}
          value={formatUnsignedUm(center?.sensorBlur?.rmsRadiusMm)}
          note={msg("perspective.bokeh.atSensor")}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("perspective.bokeh.centerFocus")}
          value={formatSignedMm(center?.bestFocus?.normalOffsetMm)}
          note={msg("perspective.bokeh.normalOffset")}
          t={t}
        />
      </div>
      <span style={{ color: t.muted, fontSize: 8.5 }}>
        {msg("perspective.bokeh.range", { range: (halfRange * 1000).toFixed(1) })}
      </span>
    </PerspectiveSection>
  );
}

function BokehTile({ sample, halfRange, t }: { sample: PerspectiveFocusFieldSample; halfRange: number; t: Theme }) {
  const maxWeight = Math.max(0, ...sample.bokeh.points.map((point) => point.weight));
  const scale = 45 / halfRange;
  return (
    <div
      data-perspective-bokeh-v={sample.requestedSensorUv.v}
      data-perspective-status={sample.status}
      style={{
        minWidth: 0,
        padding: 7,
        border: `1px solid ${t.panelDivider}`,
        borderRadius: 5,
        background: t.panelBg,
        display: "flex",
        flexDirection: "column",
        gap: 5,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", gap: 6, alignItems: "baseline" }}>
        <span style={{ color: t.label, fontSize: 9.5 }}>{perspectiveFieldLabel(sample.requestedSensorUv)}</span>
        <span style={{ color: t.muted, fontSize: 8 }}>
          {sample.fieldAngleDeg === null ? "--" : `${sample.fieldAngleDeg.toFixed(1)}°`}
        </span>
      </div>
      <svg
        viewBox="0 0 120 120"
        width="100%"
        style={{ display: "block", aspectRatio: "1" }}
        role="img"
        aria-label={msg("perspective.bokeh.tile", { field: perspectiveFieldLabel(sample.requestedSensorUv) })}
      >
        <rect x={8} y={8} width={104} height={104} rx={4} fill="#090909" stroke={t.panelBorder} />
        <line x1={60} y1={14} x2={60} y2={106} stroke={t.axis} strokeWidth={0.7} strokeDasharray="3,3" />
        <line x1={14} y1={60} x2={106} y2={60} stroke={t.axis} strokeWidth={0.7} strokeDasharray="3,3" />
        {sample.bokeh.usable ? (
          sample.bokeh.points.map((point) => (
            <circle
              key={point.index}
              cx={60 + point.sagittalOffset * scale}
              cy={60 - point.tangentialOffset * scale}
              r={1.15}
              fill="#fff"
              opacity={maxWeight > 0 ? 0.18 + 0.72 * (point.weight / maxWeight) : 0.18}
            />
          ))
        ) : (
          <text x={60} y={63} textAnchor="middle" fill={t.muted} fontSize={8} fontFamily="inherit">
            {msg("charts.unavailableTile")}
          </text>
        )}
        {sample.bokeh.centroidSagittalMm !== null && sample.bokeh.centroidTangentialMm !== null ? (
          <circle
            cx={60 + sample.bokeh.centroidSagittalMm * scale}
            cy={60 - sample.bokeh.centroidTangentialMm * scale}
            r={2.4}
            fill="none"
            stroke={t.pupilEntrance}
            strokeWidth={1}
          />
        ) : null}
      </svg>
      {sample.bokeh.usable ? (
        <div style={{ color: t.muted, fontSize: 8, lineHeight: 1.45, fontVariantNumeric: "tabular-nums" }}>
          <div>{msg("perspective.bokeh.rms", { value: formatUnsignedUm(sample.sensorBlur?.rmsRadiusMm) })}</div>
          <div>{msg("perspective.bokeh.focus", { value: formatSignedMm(sample.bestFocus?.normalOffsetMm) })}</div>
          <div>
            {msg("perspective.bokeh.mechanical", {
              percent: formatTransmission(sample.bokeh.mechanicalTransmission),
              character: BRIGHTNESS_LABEL[sample.bokeh.brightnessCharacter],
            })}
          </div>
        </div>
      ) : (
        <PerspectiveUnavailable status={sample.status} t={t} />
      )}
    </div>
  );
}

function sharedFootprintHalfRange(samples: readonly PerspectiveFocusFieldSample[]): number {
  return Math.max(
    1e-4,
    ...samples.flatMap((sample) =>
      sample.bokeh.points.flatMap((point) => [Math.abs(point.sagittalOffset), Math.abs(point.tangentialOffset)]),
    ),
  );
}
