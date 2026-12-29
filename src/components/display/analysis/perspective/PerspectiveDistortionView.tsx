import { useId } from "react";
import type { PerspectiveDistortionAnalysis, PerspectiveDistortionSample } from "../../../hooks/analysisTransport.js";
import type { PerspectiveTraceContext } from "../../../../optics/perspective.js";
import { dot, subtract } from "../../../../optics/geometry.js";
import { IMAGE_FORMAT_BY_ID, isImageFormatId } from "../../../../utils/catalog/lensTaxonomy.js";
import type { Theme } from "../../../../types/theme.js";
import { AnalysisMetricRow } from "../analysisUi.js";
import PerspectiveSignedChart from "./PerspectiveSignedChart.js";
import { msg } from "../../../../i18n/viewerMsg.js";
import { perspectiveStatusLabel } from "./perspectiveAnalysisUi.js";

interface PerspectiveDistortionViewProps {
  analysis: PerspectiveDistortionAnalysis;
  context: PerspectiveTraceContext;
  t: Theme;
}

/** Fixed-sensor decomposition of composition movement and residual optical distortion. */
export default function PerspectiveDistortionView({ analysis, context, t }: PerspectiveDistortionViewProps) {
  const top = analysis.summary.top;
  const bottom = analysis.summary.bottom;
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "grid", gap: 4 }}>
        <span style={{ fontSize: 10.5, color: t.muted }}>{msg("perspective.distortion.heading")}</span>
        <span style={{ fontSize: 9, color: t.muted, lineHeight: 1.45 }}>{msg("perspective.distortion.intro")}</span>
      </div>
      <PerspectiveSignedChart
        title={msg("perspective.distortion.chart")}
        valueLabel={msg("perspective.verticalDisplacement")}
        t={t}
        series={[
          {
            label: msg("perspective.distortion.composition"),
            color: t.rayCool,
            dashed: true,
            points: analysis.vertical.map((sample) => ({
              v: sample.requestedSensorUv.v,
              value: sample.compositionDisplacement?.vMm ?? null,
              status: sample.status,
            })),
          },
          {
            label: msg("perspective.distortion.residual"),
            color: t.rayWarm,
            points: analysis.vertical.map((sample) => ({
              v: sample.requestedSensorUv.v,
              value: sample.opticalResidual?.vMm ?? null,
              status: sample.status,
            })),
          },
        ]}
      />
      <PerspectiveDistortionGrid analysis={analysis} context={context} t={t} />
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <AnalysisMetricRow
          label={msg("perspective.distortion.top")}
          value={formatSignedMm(top?.opticalResidual?.vMm)}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("perspective.distortion.bottom")}
          value={formatSignedMm(bottom?.opticalResidual?.vMm)}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("perspective.distortion.rms")}
          value={formatMm(analysis.summary.opticalResidual.rmsMm)}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("perspective.distortion.max")}
          value={formatMm(analysis.summary.opticalResidual.maxMm)}
          t={t}
        />
        <AnalysisMetricRow
          label={msg("charts.coverage")}
          value={`${analysis.summary.usableCount}/${analysis.summary.requestedCount}`}
          note={msg("charts.signedSamples")}
          t={t}
        />
      </div>
    </div>
  );
}

function PerspectiveDistortionGrid({ analysis, context, t }: PerspectiveDistortionViewProps) {
  const clipId = `perspective-distortion-${useId().replace(/:/g, "")}`;
  const imageFormat = context.state.lens.source.catalog.imageFormat;
  if (!isImageFormatId(imageFormat)) return null;
  const format = IMAGE_FORMAT_BY_ID[imageFormat];
  const width = 320;
  const height = Math.max(150, width * (format.heightMm / format.widthMm));
  const padding = 12;
  const innerWidth = width - 2 * padding;
  const innerHeight = height - 2 * padding;
  const project = (point: readonly [number, number, number]) => {
    const delta = subtract(point, context.sensorPlane.point);
    const uMm = dot(delta, context.sensorBasis.u);
    const vMm = dot(delta, context.sensorBasis.v);
    return [padding + (uMm / format.widthMm + 0.5) * innerWidth, padding + (vMm / format.heightMm + 0.5) * innerHeight];
  };
  const families = [
    { key: "zeroPoseIdeal" as const, label: msg("perspective.distortion.zeroIdeal"), color: t.muted, dash: "3 3" },
    { key: "poseIdeal" as const, label: msg("perspective.distortion.poseIdeal"), color: t.rayCool, dash: "6 3" },
    { key: "actual" as const, label: msg("perspective.distortion.actual"), color: t.rayWarm, dash: undefined },
  ];
  const columns = analysis.grid.uCoordinates.map((_, column) => analysis.grid.rows.map((row) => row[column]));

  return (
    <div style={{ display: "grid", gap: 5 }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={msg("perspective.distortion.gridLabel")}
        style={{ width: "100%", maxWidth: width, height: "auto", display: "block" }}
      >
        <title>{msg("perspective.distortion.gridTitle")}</title>
        <defs>
          <clipPath id={clipId}>
            <rect x={padding} y={padding} width={innerWidth} height={innerHeight} />
          </clipPath>
        </defs>
        <rect
          x={padding}
          y={padding}
          width={innerWidth}
          height={innerHeight}
          fill="none"
          stroke={t.panelDivider}
          strokeWidth={1}
        />
        <g clipPath={`url(#${clipId})`}>
          {families.map((family) => (
            <g key={family.key}>
              {[...analysis.grid.rows, ...columns].map((samples, index) => {
                const segments = contiguousGridSegments(samples, family.key, project);
                return segments.map((points, segmentIndex) => (
                  <polyline
                    key={`${index}:${segmentIndex}`}
                    points={points}
                    fill="none"
                    stroke={family.color}
                    strokeWidth={1.15}
                    strokeDasharray={family.dash}
                    opacity={0.9}
                  />
                ));
              })}
            </g>
          ))}
          {analysis.grid.rows
            .flat()
            .map((sample, index) =>
              sample.status === "usable" ? null : (
                <UnavailableGridMark
                  key={index}
                  sample={sample}
                  width={innerWidth}
                  height={innerHeight}
                  padding={padding}
                  t={t}
                />
              ),
            )}
        </g>
      </svg>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, color: t.muted, fontSize: 8.5 }}>
        {families.map((family) => (
          <span key={family.key} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <span
              aria-hidden="true"
              style={{ width: 13, borderTop: `2px ${family.dash ? "dashed" : "solid"} ${family.color}` }}
            />
            <span>{family.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function contiguousGridSegments(
  samples: readonly PerspectiveDistortionSample[],
  key: "zeroPoseIdeal" | "poseIdeal" | "actual",
  project: (point: readonly [number, number, number]) => number[],
): string[] {
  const segments: string[] = [];
  let current: string[] = [];
  for (const sample of samples) {
    const point = sample[key];
    if (point) {
      current.push(project(point).join(","));
      continue;
    }
    if (current.length > 0) segments.push(current.join(" "));
    current = [];
  }
  if (current.length > 0) segments.push(current.join(" "));
  return segments;
}

function UnavailableGridMark({
  sample,
  width,
  height,
  padding,
  t,
}: {
  sample: PerspectiveDistortionSample;
  width: number;
  height: number;
  padding: number;
  t: Theme;
}) {
  const x = padding + ((sample.requestedSensorUv.u + 1) / 2) * width;
  const y = padding + ((sample.requestedSensorUv.v + 1) / 2) * height;
  return (
    <g aria-label={msg("perspective.distortion.gridGap", { status: perspectiveStatusLabel(sample.status) })}>
      <line x1={x - 3} x2={x + 3} y1={y - 3} y2={y + 3} stroke={t.rayWarm} strokeWidth={1.2} />
      <line x1={x - 3} x2={x + 3} y1={y + 3} y2={y - 3} stroke={t.rayWarm} strokeWidth={1.2} />
    </g>
  );
}

function formatMm(value: number | null | undefined): string {
  return value === null || value === undefined ? msg("charts.unavailable") : `${Math.abs(value).toFixed(3)} mm`;
}

function formatSignedMm(value: number | null | undefined): string {
  return value === null || value === undefined
    ? msg("charts.unavailable")
    : `${value >= 0 ? "+" : ""}${value.toFixed(3)} mm`;
}
