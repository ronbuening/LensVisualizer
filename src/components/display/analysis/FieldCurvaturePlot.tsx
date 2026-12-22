import type { FieldCurvatureBundleResult } from "../../../optics/analysis.js";
import type { Theme } from "../../../types/theme.js";
import { formatShiftTick, svgPoints } from "./charts/chartMath.js";

type FieldCurvatureResult = NonNullable<FieldCurvatureBundleResult["fieldCurvature"]>;

interface FieldCurvaturePlotProps {
  result: FieldCurvatureResult;
  t: Theme;
  variant?: "diagnostic" | "standard" | "annulus-zone";
}

const VB_W = 320;
const VB_H = 244;
const ML = 42;
const MR = 18;
const MT = 20;
const MB = 80;
const PW = VB_W - ML - MR;
const PH = VB_H - MT - MB;

type Field = FieldCurvatureResult["fields"][number];

/**
 * The fields and focus shifts the plot draws, shared with the field map so both read the same samples.
 *
 * @param result - field-curvature result
 * @param variant - real-ray, parabasal or annulus-zone focus
 * @returns plotted fields, the subsets with a measured focus, and each curve's shift in mm
 */
export function fieldCurvaturePlotFields(
  result: FieldCurvatureResult,
  variant: NonNullable<FieldCurvaturePlotProps["variant"]>,
) {
  // A field whose fans lacked two-sided coverage has no real-ray focus; it is left out, not drawn at the parabasal one.
  const measured = (field: Field) =>
    variant !== "diagnostic" ||
    (field.diagnosticTangentialShiftMm !== undefined && field.diagnosticSagittalShiftMm !== undefined);
  const markerFields = result.fields.filter((field) => field.usable);
  const curveFields = result.curveFields.filter((field) => field.usable);
  const tangentialShift = (field: Field) =>
    variant === "diagnostic" ? (field.diagnosticTangentialShiftMm ?? NaN) : field.tangentialShiftMm;
  const sagittalShift = (field: Field) =>
    variant === "diagnostic" ? (field.diagnosticSagittalShiftMm ?? NaN) : field.sagittalShiftMm;
  const plotFields = curveFields.length > 0 ? curveFields : markerFields;
  return {
    plotFields,
    measuredPlotFields: plotFields.filter(measured),
    measuredMarkerFields: markerFields.filter(measured),
    tangentialShift,
    sagittalShift,
  };
}

export const FIELD_CURVATURE_UNAVAILABLE = "Unable to compute usable field-curve diagnostics for this lens state.";

/**
 * Describe the sampled endpoint of an annulus-zone curve.
 * @param lastFraction - last plotted field as a fraction of the current half-field
 * @param reason - why the first unavailable sample was omitted, when known
 * @returns the endpoint note and, if known, what happened at the next sample
 */
export function annulusZoneCurveNote(
  lastFraction: number,
  reason: FieldCurvatureResult["annulusZoneEndReason"],
): string {
  const percent = Number((lastFraction * 100).toFixed(2));
  if (lastFraction === 1) return "Curves reach 100% of the current half-field with a whole reference pair.";
  const end = `Last plotted sample at ${percent}% of the current half-field.`;
  if (reason === "incomplete-reference-pair") return `${end} The reference pair is incomplete at the next sample.`;
  if (reason === "focus-unavailable") return `${end} The annulus-zone focus cannot be solved at the next sample.`;
  return end;
}

export default function FieldCurvaturePlot({ result, t, variant = "diagnostic" }: FieldCurvaturePlotProps) {
  const { plotFields, measuredPlotFields, measuredMarkerFields, tangentialShift, sagittalShift } =
    fieldCurvaturePlotFields(result, variant);
  const yHalfRange = Math.max(0.1, result.sharedFocusShiftHalfRangeMm * 1.08);
  const tangentialColor = t.rayWarm ?? "#22c55e";
  const sagittalColor = t.rayChromB ?? "#38bdf8";
  const petzvalColor = t.stopLabel ?? "#f8fafc";
  const xScale = (fieldFraction: number) => ML + fieldFraction * PW;
  const yScale = (shiftMm: number) => MT + PH / 2 - (shiftMm / yHalfRange) * (PH / 2);
  const zeroY = yScale(0);
  const tickMm = yHalfRange >= 2 ? 1 : yHalfRange >= 1 ? 0.5 : yHalfRange >= 0.4 ? 0.2 : 0.1;
  const tickValues = Array.from(new Set([-yHalfRange, -tickMm, 0, tickMm, yHalfRange]));

  const tangentialPoints = svgPoints(
    measuredPlotFields,
    (field) => xScale(field.fieldFraction),
    (field) => yScale(tangentialShift(field)),
  );
  const sagittalPoints = svgPoints(
    measuredPlotFields,
    (field) => xScale(field.fieldFraction),
    (field) => yScale(sagittalShift(field)),
  );
  const petzvalPoints = svgPoints(
    plotFields,
    (field) => xScale(field.fieldFraction),
    (field) => yScale(field.petzvalShiftMm),
  );
  /* Shifts on a curved image surface are measured from it; a flat plane at its vertex sits at −sag. */
  const curvedFields = plotFields.filter((field) => field.imageSurfaceSagMm !== undefined);
  const curved = curvedFields.length > 0;
  const flatPlanePoints = curved
    ? svgPoints(
        [{ fieldFraction: 0, imageSurfaceSagMm: 0 }, ...curvedFields],
        (field) => xScale(field.fieldFraction),
        (field) => yScale(-(field.imageSurfaceSagMm ?? 0)),
      )
    : null;
  const annular = variant === "annulus-zone";
  const zeroLabel = annular ? "Axial zone datum" : curved ? "Image surface" : "Current image plane";
  const shiftAxisLabel = annular
    ? "Annulus-zone focus shift (mm)"
    : curved
      ? "Focus shift from image surface (mm)"
      : "Focus shift from image plane (mm)";
  const focusReference = curvedFields.some((field) => (field.imageSurfaceSagMm ?? 0) !== 0)
    ? "image surface"
    : "image plane";
  const title = annular
    ? "Annulus-zone field curves. Tangential and sagittal focus shifts from the axial zone datum, with the Petzval reference."
    : variant === "diagnostic"
      ? `Real-ray field curves. The solid tangential trace and dashed sagittal trace show where each off-axis ray bundle reaches best focus relative to the ${focusReference}.`
      : `Parabasal field-curvature plot. Tangential and sagittal field curves relative to the ${focusReference}, with Petzval reference overlay.`;
  const tangentialLabel = variant === "diagnostic" ? "Tangential plane" : "Tangential field curve";
  const sagittalLabel = variant === "diagnostic" ? "Sagittal plane" : "Sagittal field curve";
  const sagittalLegendX = variant === "diagnostic" ? 86 : 102;
  const sagittalMarkerX = variant === "diagnostic" ? 104.5 : 120.5;
  const sagittalTextX = variant === "diagnostic" ? 114 : 130;
  const footer = annular
    ? "Annulus-zone focus. Positive follows the final ray leg."
    : variant === "diagnostic"
      ? "Real-ray field curves with independent scale and checkpoint markers."
      : "Parabasal field curves with independent scale.";

  return (
    <svg viewBox={`0 0 ${VB_W} ${VB_H}`} style={{ display: "block", width: "100%", maxWidth: VB_W, height: "auto" }}>
      <title>{title}</title>
      <rect x={ML} y={MT} width={PW} height={PH} rx={3} fill={t.panelBg} stroke={t.panelBorder} strokeWidth={0.75} />

      <line x1={ML} y1={zeroY} x2={ML + PW} y2={zeroY} stroke={t.axis} strokeWidth={0.75} strokeDasharray="3,3" />
      <text x={ML + PW - 4} y={zeroY - 5} textAnchor="end" fill={t.muted} fontSize={8} fontFamily="inherit">
        {zeroLabel}
      </text>
      {flatPlanePoints ? (
        <g>
          <polyline
            points={flatPlanePoints}
            fill="none"
            stroke={t.muted}
            strokeWidth={0.9}
            strokeDasharray="1.5,2.5"
            opacity={0.7}
          />
          <text x={ML + 4} y={MT + PH - 5} fill={t.muted} fontSize={7.5} fontFamily="inherit" opacity={0.85}>
            Dotted: a flat plane at the vertex
          </text>
        </g>
      ) : null}

      {tickValues.map((tick) => {
        const y = yScale(tick);
        return (
          <g key={tick}>
            <line x1={ML - 4} y1={y} x2={ML} y2={y} stroke={t.muted} strokeWidth={0.75} />
            <text x={ML - 7} y={y + 4} textAnchor="end" fill={t.muted} fontSize={9} fontFamily="inherit">
              {formatShiftTick(tick)}
            </text>
          </g>
        );
      })}

      {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
        const x = xScale(tick);
        return (
          <g key={tick}>
            <line x1={x} y1={MT + PH} x2={x} y2={MT + PH + 4} stroke={t.muted} strokeWidth={0.75} />
            <text x={x} y={VB_H - 34} textAnchor="middle" fill={t.muted} fontSize={8} fontFamily="inherit">
              {tick === 0 ? "C" : `${Math.round(tick * 100)}%`}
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
        {shiftAxisLabel}
      </text>
      <text x={ML + PW - 4} y={MT - 6} textAnchor="end" fill={t.muted} fontSize={8} fontFamily="inherit">
        Toward sensor
      </text>
      <text x={ML + PW - 4} y={MT + PH + 18} textAnchor="end" fill={t.muted} fontSize={8} fontFamily="inherit">
        Toward lens
      </text>
      <text x={ML + PW / 2} y={VB_H - 16} textAnchor="middle" fill={t.muted} fontSize={9.5} fontFamily="inherit">
        Field position across current half-field
      </text>

      {petzvalPoints ? (
        <polyline points={petzvalPoints} fill="none" stroke={petzvalColor} strokeWidth={1.75} opacity={0.95} />
      ) : null}
      {tangentialPoints ? (
        <polyline
          points={tangentialPoints}
          fill="none"
          stroke={tangentialColor}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
      ) : null}
      {sagittalPoints ? (
        <polyline
          points={sagittalPoints}
          fill="none"
          stroke={sagittalColor}
          strokeWidth={2.2}
          strokeLinejoin="round"
          strokeDasharray="5,3"
        />
      ) : null}

      {measuredMarkerFields.map((field) => (
        <g key={`field-${field.fieldFraction}`}>
          <circle cx={xScale(field.fieldFraction)} cy={yScale(tangentialShift(field))} r={2.5} fill={tangentialColor} />
          <rect
            x={xScale(field.fieldFraction) - 2.4}
            y={yScale(sagittalShift(field)) - 2.4}
            width={4.8}
            height={4.8}
            fill={sagittalColor}
            stroke={t.panelBg}
            strokeWidth={0.75}
            rx={0.8}
          />
        </g>
      ))}

      <g transform={`translate(${ML + 6}, ${MT + 12})`}>
        <circle cx={0} cy={0} r={2.5} fill={tangentialColor} />
        <text x={8} y={3} fill={t.muted} fontSize={8} fontFamily="inherit">
          {tangentialLabel}
        </text>

        <line
          x1={sagittalLegendX}
          y1={0}
          x2={sagittalLegendX + 12}
          y2={0}
          stroke={sagittalColor}
          strokeWidth={2.2}
          strokeDasharray="5,3"
        />
        <rect
          x={sagittalMarkerX}
          y={-2.4}
          width={4.8}
          height={4.8}
          fill={sagittalColor}
          stroke={t.panelBg}
          strokeWidth={0.75}
          rx={0.8}
        />
        <text x={sagittalTextX} y={3} fill={t.muted} fontSize={8} fontFamily="inherit">
          {sagittalLabel}
        </text>
      </g>

      <g transform={`translate(${ML + 6}, ${MT + 26})`}>
        <line x1={0} y1={0} x2={12} y2={0} stroke={petzvalColor} strokeWidth={1.75} />
        <text x={18} y={3} fill={t.muted} fontSize={8} fontFamily="inherit">
          Petzval reference
        </text>
      </g>

      <text x={ML + 6} y={VB_H - 3} fill={t.muted} fontSize={7.5} fontFamily="inherit">
        {footer}
      </text>
    </svg>
  );
}
