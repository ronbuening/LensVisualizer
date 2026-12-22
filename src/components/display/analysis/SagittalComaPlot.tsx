/**
 * SagittalComaPlot — Compact sagittal coma visualization for the Aberrations drawer.
 *
 * Plots image-plane x-intercepts relative to the field reference against pupil
 * fraction for the sagittal fan. Mirrors the structure of MeridionalComaPlot
 * but uses sagittal (x-axis) data instead of tangential (y-axis).
 */

import { comaFanPolylines } from "./MeridionalComaPlot.js";
import type { SagittalComaResult } from "../../hooks/analysisTransport.js";
import type { Theme } from "../../../types/theme.js";
import { centeredMmScale, fieldFractionScale, symmetricMmTicks } from "./charts/chartMath.js";

interface SagittalComaPlotProps {
  result: SagittalComaResult;
  t: Theme;
  annular?: boolean;
  folded?: boolean;
}

const VB_W = 300;
const VB_H = 216;
const ML = 44;
const MR = 16;
const MT = 20;
const MB = 40;
const PW = VB_W - ML - MR;
const PH = VB_H - MT - MB;
const MIN_Y_RANGE_MM = 0.02;

export default function SagittalComaPlot({
  result,
  t,
  annular = result.reference === "annulus-pair",
  folded,
}: SagittalComaPlotProps) {
  const yHalfRange = Math.max(
    MIN_Y_RANGE_MM,
    Math.max(Math.abs(result.minRelativeIntercept), Math.abs(result.maxRelativeIntercept)) * 1.1,
  );
  const zeroY = MT + PH / 2;

  const xScale = (pupilFraction: number) => fieldFractionScale(ML, PW)((pupilFraction + 1) / 2);
  const yScale = centeredMmScale(MT, PH, yHalfRange);

  const validSamples = result.samples.filter(
    (sample): sample is typeof sample & { imageX: number; relativeImageX: number } =>
      sample.imageX !== null && sample.relativeImageX !== null && !sample.clipped,
  );

  const showSampleGaps = annular || folded === true || result.obstructedSampleCount !== undefined;
  const polylines = comaFanPolylines(
    validSamples,
    showSampleGaps,
    (sample) => `${xScale(sample.pupilFraction).toFixed(1)},${yScale(sample.relativeImageX).toFixed(1)}`,
  );

  const tickValues = symmetricMmTicks(yHalfRange).filter((tick) => Math.abs(tick) < yHalfRange);

  const sagittalColor = t.rayChromB ?? "#38bdf8";

  return (
    <svg viewBox={`0 0 ${VB_W} ${VB_H}`} style={{ display: "block", width: "100%", maxWidth: VB_W, height: "auto" }}>
      <title>
        {annular
          ? "Ray fan plotted relative to the mean image point of the annulus reference rays."
          : "Sagittal ray fan. Dense off-axis sagittal pupil samples show chief-ray-relative x-intercept spread on the image plane."}
      </title>
      <rect x={ML} y={MT} width={PW} height={PH} rx={3} fill={t.panelBg} stroke={t.panelBorder} strokeWidth={0.75} />

      <line x1={ML} y1={zeroY} x2={ML + PW} y2={zeroY} stroke={t.axis} strokeWidth={0.75} strokeDasharray="3,3" />
      <line
        x1={ML + PW / 2}
        y1={MT}
        x2={ML + PW / 2}
        y2={MT + PH}
        stroke={t.axis}
        strokeWidth={0.75}
        strokeDasharray="3,3"
      />
      <text x={ML + PW - 4} y={zeroY - 5} textAnchor="end" fill={t.muted} fontSize={8} fontFamily="inherit">
        {annular ? "Annulus reference" : "Chief ray"}
      </text>
      <text x={ML + PW / 2 + 4} y={MT + 10} fill={t.muted} fontSize={8} fontFamily="inherit">
        Pupil center
      </text>

      {tickValues.map((tick) => {
        const y = yScale(tick);
        return (
          <g key={tick}>
            <line x1={ML - 4} y1={y} x2={ML} y2={y} stroke={t.muted} strokeWidth={0.75} />
            <text x={ML - 7} y={y + 4} textAnchor="end" fill={t.muted} fontSize={9} fontFamily="inherit">
              {tick === 0 ? "0" : tick.toFixed(Math.abs(tick) < 0.1 ? 2 : 1)}
            </text>
          </g>
        );
      })}

      <text
        textAnchor="middle"
        fill={t.muted}
        fontSize={9.5}
        fontFamily="inherit"
        transform={`rotate(-90) translate(${-(MT + PH / 2)}, 12)`}
      >
        {annular ? "Annulus-relative image x (mm)" : "Chief-ray-relative image x (mm)"}
      </text>

      {polylines.map((points) => (
        <polyline
          key={points}
          points={points}
          fill="none"
          stroke={sagittalColor}
          strokeWidth={2}
          strokeLinejoin="round"
          strokeDasharray="5,3"
        />
      ))}

      {validSamples.map((sample) => (
        <rect
          key={sample.index}
          x={xScale(sample.pupilFraction) - 2.2}
          y={yScale(sample.relativeImageX) - 2.2}
          width={4.4}
          height={4.4}
          rx={0.8}
          fill={Math.abs(sample.pupilFraction) < 1e-9 ? t.label : sagittalColor}
        />
      ))}

      {!showSampleGaps &&
        result.samples
          .filter((sample) => sample.clipped)
          .map((sample) => (
            <line
              key={`clipped-${sample.index}`}
              x1={xScale(sample.pupilFraction) - 3}
              y1={MT + PH - 10}
              x2={xScale(sample.pupilFraction) + 3}
              y2={MT + PH - 4}
              stroke={t.muted}
              strokeWidth={1}
            />
          ))}

      <text x={ML + PW / 2} y={VB_H - 4} textAnchor="middle" fill={t.muted} fontSize={9.5} fontFamily="inherit">
        Sagittal pupil coordinate (−1 to +1)
      </text>
    </svg>
  );
}
