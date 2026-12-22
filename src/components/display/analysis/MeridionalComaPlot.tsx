/**
 * MeridionalComaPlot — Compact 2D meridional coma visualization for the
 * Aberrations drawer.
 *
 * Plots dense image-plane intercept heights relative to the field reference against pupil
 * sample position. This is intentionally a tangential/meridional 1D
 * diagnostic, not a full 2D spot diagram.
 */

import type { MeridionalComaResult } from "../../hooks/analysisTransport.js";
import type { Theme } from "../../../types/theme.js";
import { centeredMmScale, fieldFractionScale, symmetricMmTicks } from "./charts/chartMath.js";

interface MeridionalComaPlotProps {
  result: MeridionalComaResult;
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

/**
 * Convert surviving fan samples to SVG polylines.
 * @param validSamples - samples in original pupil order
 * @param breakAtGaps - whether missing sample indices split the curve
 * @param point - conversion from a sample to an SVG coordinate pair
 * @returns SVG points attributes, one per contiguous run when gaps are shown
 */
export function comaFanPolylines<T extends { index: number }>(
  validSamples: readonly T[],
  breakAtGaps: boolean,
  point: (sample: T) => string,
): string[] {
  if (!breakAtGaps) return validSamples.length ? [validSamples.map(point).join(" ")] : [];

  const segments: string[] = [];
  let previousIndex = -2;
  for (const sample of validSamples) {
    if (sample.index === previousIndex + 1) {
      segments[segments.length - 1] += ` ${point(sample)}`;
    } else {
      segments.push(point(sample));
    }
    previousIndex = sample.index;
  }
  return segments;
}

export default function MeridionalComaPlot({
  result,
  t,
  annular = result.reference === "annulus-pair",
  folded,
}: MeridionalComaPlotProps) {
  const yHalfRange = Math.max(
    MIN_Y_RANGE_MM,
    Math.max(Math.abs(result.minRelativeIntercept), Math.abs(result.maxRelativeIntercept)) * 1.1,
  );
  const zeroY = MT + PH / 2;

  const xScale = (pupilFraction: number) => fieldFractionScale(ML, PW)((pupilFraction + 1) / 2);
  const yScale = centeredMmScale(MT, PH, yHalfRange);

  const validSamples = result.samples.filter(
    (sample): sample is typeof sample & { imageHeight: number; relativeImageHeight: number } =>
      sample.imageHeight !== null && sample.relativeImageHeight !== null && !sample.clipped,
  );

  const showSampleGaps = annular || folded === true || result.obstructedSampleCount !== undefined;
  const polylines = comaFanPolylines(
    validSamples,
    showSampleGaps,
    (sample) => `${xScale(sample.pupilFraction).toFixed(1)},${yScale(sample.relativeImageHeight).toFixed(1)}`,
  );

  const tickValues = symmetricMmTicks(yHalfRange).filter((tick) => Math.abs(tick) < yHalfRange);

  return (
    <svg viewBox={`0 0 ${VB_W} ${VB_H}`} style={{ display: "block", width: "100%", maxWidth: VB_W, height: "auto" }}>
      <title>
        {annular
          ? "Ray fan plotted relative to the mean image point of the annulus reference rays."
          : "Tangential ray fan. Dense off-axis pupil samples are projected onto the image plane and plotted relative to the chief ray to show asymmetric spread, not a full 2D spot diagram."}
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
        {annular ? "Annulus-relative image y (mm)" : "Chief-ray-relative image y (mm)"}
      </text>

      {polylines.map((points) => (
        <polyline key={points} points={points} fill="none" stroke={t.value} strokeWidth={2} strokeLinejoin="round" />
      ))}

      {validSamples.map((sample) => (
        <circle
          key={sample.index}
          cx={xScale(sample.pupilFraction)}
          cy={yScale(sample.relativeImageHeight)}
          r={2.2}
          fill={Math.abs(sample.pupilFraction) < 1e-9 ? t.label : t.value}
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
        Tangential pupil coordinate (−1 to +1)
      </text>
    </svg>
  );
}
