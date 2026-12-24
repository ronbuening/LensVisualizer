/** Plot the folded design-path fan, including isolated landings and gaps at rejected rays. */
import type { AnalysisResult } from "../../hooks/analysisWorkerClient.js";
import type { Theme } from "../../../types/theme.js";
import { SvgChartFrame, ChartLegend } from "./charts/SvgChartFrame.js";
import { createPlotArea, gapPath, linearScale, niceTicks, symmetricDomain } from "./charts/chartMath.js";
import { chromaticChannelColor } from "./chromaticChartUtils.js";
import { msg } from "../../../i18n/viewerMsg.js";

type FanResult = AnalysisResult<"computeChromaticRayFanAnalysis">;

interface ChromaticRayFanPlotProps {
  result: FanResult;
  axis: "onAxis" | "offAxis";
  t: Theme;
}

type RayStatus = NonNullable<FanResult["samples"]>["onAxis"][number]["status"];

const RAY_STATUS: Record<RayStatus, string> = {
  transmitted: msg("chromatic.ray.transmitted"),
  obstructed: msg("chromatic.ray.obstructed"),
  "off-path": msg("chromatic.ray.offPath"),
  vignetted: msg("chromatic.ray.vignetted"),
  failed: msg("chromatic.ray.failed"),
  unaimed: msg("chromatic.ray.unaimed"),
};

export default function ChromaticRayFanPlot({ result, axis, t }: ChromaticRayFanPlotProps) {
  const samples = result.samples?.[axis];
  if (!samples?.length) return null;
  const offAxis = axis === "offAxis";
  const reference = offAxis ? (result.offAxisReferenceHeightMm ?? null) : null;
  const ordinate = (heightMm: number) => (offAxis ? (heightMm - (reference ?? 0)) * 1000 : heightMm);
  const heights = samples.flatMap(({ imageHeightMm }) => (imageHeightMm === null ? [] : [ordinate(imageHeightMm)]));
  // Even when the annulus pair is lost at this field, keep the absolute heights of surviving rays readable.
  const midpoint =
    offAxis && reference === null && heights.length ? (Math.min(...heights) + Math.max(...heights)) / 2 : 0;
  const extent = Math.max(0.001, ...heights.map((height) => Math.abs(height - midpoint)));
  const [low, high] = symmetricDomain(extent, 1.1, 0.001);
  const yMin = midpoint + low;
  const yMax = midpoint + high;
  const area = createPlotArea(320, 170, { top: 18, right: 20, bottom: 40, left: 54 });
  const { margin, plotW, plotH } = area;
  const xScale = linearScale(-1, 1, margin.left, margin.left + plotW);
  const yScale = linearScale(yMin, yMax, margin.top + plotH, margin.top);
  const label = axis === "onAxis" ? msg("chromatic.fans.onAxisLabel") : msg("chromatic.fans.offAxisLabel");

  return (
    <div role="img" aria-label={label}>
      <SvgChartFrame
        area={area}
        t={t}
        xTicks={[-1, -0.5, 0, 0.5, 1]}
        yTicks={niceTicks(yMin, yMax, 5)}
        xScale={xScale}
        yScale={yScale}
        xTickLabel={(fraction) => `${fraction * 100}%`}
        yTickLabel={(height) =>
          offAxis && reference === null ? String(Number(height.toPrecision(8))) : height.toPrecision(2)
        }
        xLabel={msg("chromatic.fans.xAxis")}
        yLabel={
          offAxis
            ? reference === null
              ? msg("chromatic.fans.heightUm")
              : msg("chromatic.fans.displacement")
            : msg("chromatic.fans.heightMm")
        }
      >
        {result.channels.map((channel, index) => {
          const rays = samples.filter((sample) => sample.channel === channel).sort((a, b) => a.fraction - b.fraction);
          const points = rays.map((ray) =>
            ray.imageHeightMm === null ? null : { x: ray.fraction, y: ordinate(ray.imageHeightMm) },
          );
          const color = chromaticChannelColor(t, channel);
          return (
            <g key={channel}>
              <path data-chromatic-channel={channel} d={gapPath(points, xScale, yScale)} fill="none" stroke={color} />
              {rays.map((ray, sampleIndex) => {
                const point = points[sampleIndex];
                const isolated = point && !points[sampleIndex - 1] && !points[sampleIndex + 1];
                if (ray.status === "transmitted" && !isolated) return null;
                return (
                  <circle
                    key={ray.fraction}
                    data-ray-status={ray.status}
                    cx={xScale(ray.fraction)}
                    cy={isolated ? yScale(point.y) : margin.top + plotH - 3 - index * 4}
                    fill={color}
                    r={1.6}
                  >
                    <title>
                      {msg("chromatic.fans.ray", {
                        channel,
                        fraction: (ray.fraction * 100).toFixed(1),
                        status: RAY_STATUS[ray.status],
                      })}
                    </title>
                  </circle>
                );
              })}
            </g>
          );
        })}
        <ChartLegend
          x={margin.left + plotW - 4}
          y={margin.top + 4}
          t={t}
          items={result.channels.map((channel) => ({ label: channel, color: chromaticChannelColor(t, channel) }))}
        />
      </SvgChartFrame>
    </div>
  );
}
