/** Plain-text export of the MTF value table, in English on every page (see `mtfExportCsv.ts`). */
import { mtfLimitValue, mtfValueVisible } from "./mtfPresentation.js";
import type { MtfFieldResult, MtfResult } from "../../../../types/mtf.js";

/** Partial bands still carry the full-field failure in the numerical diagnostics. */
export function mtfCsvStatus(field?: MtfFieldResult): string {
  if (field?.partialConvergence) return "partially converged";
  return field?.reason ?? field?.status ?? "";
}

export const TILT_COLUMNS = [
  "Tilt (deg)",
  "Axis height (mm)",
  "Target mode",
  "Target geometry",
  "Target angle (deg)",
  "Perpendicular distance from original sensor center (mm)",
];

/** A refocused overlay or sweep station may have a different predicted plane. */
export function mtfTiltCells(result?: MtfResult | null) {
  const target = result?.tiltedScan?.target;
  return [
    result?.support.tilt?.tiltDeg ?? "",
    result?.tiltedScan?.axisHeightMm ?? "",
    result?.support.tilt?.mode ?? "",
    target?.kind ?? "",
    target?.kind === "plane" ? target.angleDeg : "",
    target?.kind === "plane" ? target.distanceMm : "",
  ];
}

/**
 * CSV of sagittal and tangential MTF per field at the displayed frequencies.
 *
 * Unavailable and pending fields keep their row with empty values, so the height axis stays complete.
 *
 * @param result - computed MTF
 * @param frequencies - frequencies to export, in lp/mm
 * @param diagnostic - include explicitly disclosed numerical estimates
 * @param comparison - optional stopped-down overlay; appended columns match fields by fraction
 * @param diffractionLimit - append same-pupil reference columns after all existing columns
 * @param comparisonFNumber - marked comparison aperture; f/8 keeps the established column names
 * @returns CSV text with a header row
 */
export function mtfCsv(
  result: MtfResult,
  frequencies: readonly number[],
  diagnostic = false,
  comparison: MtfResult | null = null,
  diffractionLimit = false,
  comparisonFNumber = 8,
): string {
  const comparisonPrefix = `f/${comparisonFNumber} `;
  const columns = frequencies.filter((f) => result.frequenciesPerMm.includes(f));
  const limitSources =
    diffractionLimit && result.method === "diffraction"
      ? [{ result, prefix: "" }, ...(comparison ? [{ result: comparison, prefix: comparisonPrefix }] : [])]
      : [];
  const sensor = result.support.shiftedSensor;
  const map = result.support.fieldMap;
  const header = [
    ...(result.support.tilt ? TILT_COLUMNS : []),
    ...(comparison?.support.tilt ? TILT_COLUMNS.map((col) => comparisonPrefix + col) : []),
    ...(map
      ? ["Frame width (mm)", "Frame height (mm)", "Shift (mm)", "Axis distance (mm)"]
      : sensor
        ? ["Shift (mm)", "Sensor height (mm)", "Axis distance (mm)"]
        : ["Image height (mm)"]),
    "Field (%)",
    ...columns.flatMap((f) => [`${f} lp/mm sagittal`, `${f} lp/mm tangential`]),
    "Status",
    "Values",
    "Stable through (lp/mm)",
    ...(comparison
      ? [
          `${comparisonPrefix}image height (mm)`,
          ...columns.flatMap((f) => [
            `${comparisonPrefix}${f} lp/mm sagittal`,
            `${comparisonPrefix}${f} lp/mm tangential`,
          ]),
          `${comparisonPrefix}status`,
          `${comparisonPrefix}values`,
          `${comparisonPrefix}stable through (lp/mm)`,
          `${comparisonPrefix}image plane`,
          `${comparisonPrefix}shift from authored plane (mm)`,
        ]
      : []),
    ...limitSources.flatMap(({ prefix }) =>
      columns.flatMap((f) => [
        `${prefix}${f} lp/mm diffraction limit sagittal`,
        `${prefix}${f} lp/mm diffraction limit tangential`,
      ]),
    ),
  ];
  const rows = result.fields.map((field) => {
    const height = field.imageHeightMm ?? field.targetImageHeightMm;
    const values = columns.flatMap((f) => {
      const j = result.frequenciesPerMm.indexOf(f);
      return mtfValueVisible(field, f, diagnostic)
        ? [field.sagittal[j].toFixed(4), field.tangential[j].toFixed(4)]
        : ["", ""];
    });
    const compared = comparison?.fields.find((other) => other.fieldFraction === field.fieldFraction);
    const comparisonHeight = compared?.imageHeightMm ?? compared?.targetImageHeightMm;
    const appended = comparison
      ? [
          comparisonHeight?.toFixed(3) ?? "",
          ...columns.flatMap((f) => {
            const j = comparison.frequenciesPerMm.indexOf(f);
            return compared && j >= 0 && mtfValueVisible(compared, f, diagnostic)
              ? [compared.sagittal[j].toFixed(4), compared.tangential[j].toFixed(4)]
              : ["", ""];
          }),
          mtfCsvStatus(compared),
          diagnostic ? "diagnostic estimates included" : "converged band only",
          compared?.convergedThroughLpMm ?? "",
          comparison.focus?.mode ?? "",
          comparison.focus?.appliedShiftMm ?? "",
        ]
      : [];
    return [
      ...(result.support.tilt ? mtfTiltCells(result) : []),
      ...(comparison?.support.tilt ? mtfTiltCells(comparison) : []),
      ...(map
        ? [map.widthMm, map.heightMm, map.shiftMm]
        : sensor
          ? [sensor.shiftMm.toFixed(3), field.sensorHeightMm?.toFixed(3) ?? ""]
          : []),
      height !== null ? height.toFixed(3) : "",
      (field.fieldFraction * 100).toFixed(result.tiltedScan?.targetSpan ? 4 : 0),
      ...values,
      mtfCsvStatus(field),
      diagnostic ? "diagnostic estimates included" : "converged band only",
      field.convergedThroughLpMm ?? "",
      ...appended,
      ...limitSources.flatMap(({ result: source }) => {
        const referenceField = source.fields.find((other) => other.fieldFraction === field.fieldFraction);
        return columns.flatMap((frequency) =>
          (["sagittal", "tangential"] as const).map((axis) => {
            const j = source.frequenciesPerMm.indexOf(frequency);
            return source.method === "diffraction" && referenceField && j >= 0
              ? (mtfLimitValue(referenceField, axis, j, frequency, diagnostic)?.toFixed(4) ?? "")
              : "";
          }),
        );
      }),
    ];
  });
  return [header, ...rows].map((row) => row.join(",")).join("\n");
}
