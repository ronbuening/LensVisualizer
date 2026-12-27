/**
 * Contextual view/all-sample downloads reuse the chart's numerical disclosure policy. Every language's page writes the
 * same English files, so a script or a second reader finds the same columns and values.
 */
import { ENGLISH_WORDS } from "../../../../i18n/viewerMsg.js";
import type { MtfSweepSample, MtfFieldResult, MtfResult } from "../../../../types/mtf.js";
import type { MtfChartView, MtfFrequencyField } from "../../../../utils/state/mtfPreferences.js";
import { mtfCsv, mtfTiltCells, TILT_COLUMNS } from "./mtfCsv.js";
import { mtfErrorText, mtfLimitationText, mtfNoteText, mtfNotesText } from "./mtfNoteText.js";
import {
  mtfFrequencyFields,
  mtfSweepPointStatus,
  mtfSweepField,
  mtfLimitValue,
  mtfValueVisible,
  resolveMtfFrequencyField,
} from "./mtfPresentation.js";
import { mtfContextBlock, type MtfExportContext } from "./mtfExportContext.js";

interface MtfCsvExportOptions {
  result: MtfResult;
  context: MtfExportContext;
  view: MtfChartView;
  frequencies: readonly number[];
  frequencyField?: MtfFrequencyField;
  diagnostic?: boolean;
  comparison?: MtfResult | null;
  comparisonFNumber?: number;
  diffractionLimit?: boolean;
  sweepSamples?: readonly MtfSweepSample[];
  sweepFields?: readonly number[];
}

function textCell(value: string): string {
  // CSV quoting does not stop spreadsheets evaluating text as a formula.
  const text = /^\s*[=+@\t\r-]/.test(value) ? `'${value}` : value;
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function notes(field: MtfFieldResult | undefined): string {
  return field
    ? [...field.notes.map((note) => mtfNoteText(note, ENGLISH_WORDS)), mtfNotesText(field.message, ENGLISH_WORDS)]
        .filter(Boolean)
        .join("; ")
    : "";
}

/**
 * Download the displayed image-height table or the frequency curves' samples.
 * @param options - current chart choices and caption
 * @returns context comments followed by a quoted CSV table with field notes
 */
export function mtfViewCsv(options: MtfCsvExportOptions): string {
  const { result, context, frequencies, diagnostic = false, comparison = null, diffractionLimit = false } = options;
  if (options.view === "aperture" || options.view === "zoom")
    return `${mtfContextBlock({ ...context, export_scope: "this view" })}\n${mtfSweepCsv(options)}`;
  if (options.view === "frequency") return sampledCsv(options, false);
  const table = mtfCsv(result, frequencies, diagnostic, comparison, diffractionLimit, options.comparisonFNumber).split(
    "\n",
  );
  const header = table[0].split(",");
  const statusColumns = header.flatMap((name, i) => (name.toLowerCase().endsWith("status") ? [i] : []));
  // The clipboard table contains only formatted numbers and fixed status/value/plane labels.
  const textColumns = header.flatMap((name, i) => (/(?:status|values|image plane)$/i.test(name) ? [i] : []));
  const rows = table.map((row, i) => {
    const field = result.fields[i - 1];
    const other = comparison?.fields.find((f) => f.fieldFraction === field?.fieldFraction);
    const cells = row.split(",");
    if (i && diagnostic)
      statusColumns.forEach((index) => {
        if (cells[index]) cells[index] += "; diagnostic estimates included";
      });
    const safeCells = cells.map((value, index) => (!i || textColumns.includes(index) ? textCell(value) : value));
    return `${safeCells.join(",")},${textCell(i ? notes(field) : "Notes")}${comparison ? `,${textCell(i ? notes(other) : `f/${options.comparisonFNumber ?? 8} notes`)}` : ""}`;
  });
  return `${mtfContextBlock({ ...context, export_scope: "this view" })}\n${rows.join("\n")}`;
}

/**
 * Download every computed frequency at every sampled field, independent of chart selection.
 * @param options - current disclosure/overlay choices and caption
 * @returns context comments followed by one row per field and frequency
 */
export function mtfAllSamplesCsv(options: MtfCsvExportOptions): string {
  if (options.view === "aperture" || options.view === "zoom")
    return `${mtfContextBlock({ ...options.context, export_scope: "all sampled values" })}\n${mtfSweepCsv(options, true)}`;
  return sampledCsv(options, true);
}

/**
 * Emit the sweep clipboard table, one row per optical state, field and frequency, with applied planes.
 * @param options - sweep samples, selected fields/frequencies and disclosure choices
 * @param all - include every computed frequency at the sweep's sampled fields
 * @returns uncaptioned CSV; pending and undisclosed points have empty numerical cells
 */
export function mtfSweepCsv(
  options: Pick<
    MtfCsvExportOptions,
    "sweepSamples" | "sweepFields" | "frequencies" | "diagnostic" | "diffractionLimit"
  >,
  all = false,
): string {
  const { sweepSamples = [], sweepFields = [], diagnostic = false, diffractionLimit = false } = options;
  const sampledFrequencies = [...new Set(sweepSamples.flatMap(({ result }) => result?.frequenciesPerMm ?? []))].sort(
    (a, b) => a - b,
  );
  const frequencies = all && sampledFrequencies.length ? sampledFrequencies : options.frequencies;
  const zoom = sweepSamples.some((sample) => sample.focalLengthMm !== undefined);
  const tilted = sweepSamples.some((sample) => sample.result?.support.tilt);
  const header = [
    ...(tilted ? [...TILT_COLUMNS, "Shift (mm)", "Sensor height (mm)"] : []),
    ...(zoom ? ["Focal length (mm)", "Zoom position"] : []),
    "f-number",
    "Field (%)",
    "Frequency (lp/mm)",
    "Image height (mm)",
    "Sagittal",
    "Tangential",
    "Status",
    "Stable through (lp/mm)",
    "Image plane",
    "Shift from authored plane (mm)",
    "Notes",
    ...(diffractionLimit ? ["Diffraction limit sagittal", "Diffraction limit tangential"] : []),
  ];
  const rows = sweepSamples.flatMap((sample) =>
    sweepFields.flatMap((fraction) =>
      frequencies.map((frequency) => {
        const result = sample.blocked || sample.error ? null : sample.result;
        const field = mtfSweepField(sample, fraction);
        const index = result?.frequenciesPerMm.indexOf(frequency) ?? -1;
        const visible = field && index >= 0 && mtfValueVisible(field, frequency, diagnostic);
        return [
          ...(tilted
            ? [...mtfTiltCells(result), result?.support.shiftedSensor?.shiftMm ?? "", field?.sensorHeightMm ?? ""]
            : []),
          ...(zoom ? [sample.focalLengthMm ?? "", sample.zoomT ?? ""] : []),
          sample.fNumber,
          (field?.fieldFraction ?? fraction) * 100,
          frequency,
          field?.imageHeightMm ?? field?.targetImageHeightMm ?? "",
          visible ? field.sagittal[index]?.toFixed(4) : "",
          visible ? field.tangential[index]?.toFixed(4) : "",
          textCell(
            `${mtfSweepPointStatus(sample, fraction, frequency)}${diagnostic ? "; diagnostic estimates included" : ""}`,
          ),
          field?.convergedThroughLpMm ?? "",
          result?.focus?.mode ?? "",
          result?.focus?.appliedShiftMm ?? "",
          textCell(
            [
              sample.error && mtfErrorText(sample.error, ENGLISH_WORDS),
              notes(field) || mtfNotesText(result?.support.message ?? [], ENGLISH_WORDS),
              ...(sample.limitations ?? []).map((limitation) => mtfLimitationText(limitation, ENGLISH_WORDS)),
              ...(sample.notes ?? []).map((note) => mtfNoteText(note, ENGLISH_WORDS)),
            ]
              .filter(Boolean)
              .join("; "),
          ),
          ...(diffractionLimit
            ? (["sagittal", "tangential"] as const).map((axis) =>
                result?.method === "diffraction" && field && index >= 0
                  ? (mtfLimitValue(field, axis, index, frequency, diagnostic)?.toFixed(4) ?? "")
                  : "",
              )
            : []),
        ];
      }),
    ),
  );
  return [header.map(textCell), ...rows].map((row) => row.join(",")).join("\n");
}

function sampledCsv(options: MtfCsvExportOptions, all: boolean): string {
  const { result, comparison, diagnostic = false, diffractionLimit = false } = options;
  const selected = resolveMtfFrequencyField(result, options.frequencyField ?? "overview");
  const main = all ? result.fields : mtfFrequencyFields(result.fields, selected).filter((field) => field !== undefined);
  const compared = comparison
    ? all
      ? comparison.fields
      : mtfFrequencyFields(comparison.fields, selected).filter((field) => field !== undefined)
    : [];
  const fractions = [...new Set([...main, ...compared].map((f) => f.fieldFraction))].sort((a, b) => a - b);
  const frequencies = [...new Set([...result.frequenciesPerMm, ...(comparison?.frequenciesPerMm ?? [])])].sort(
    (a, b) => a - b,
  );
  const sources = [
    { result, fields: main, prefix: "" },
    ...(comparison ? [{ result: comparison, fields: compared, prefix: `f/${options.comparisonFNumber ?? 8} ` }] : []),
  ];
  const limits = diffractionLimit ? sources.filter((s) => s.result.method === "diffraction") : [];
  const header = [
    "Field (%)",
    "Frequency (lp/mm)",
    ...(result.support.shiftedSensor ? ["Shift (mm)", "Sensor height (mm)"] : []),
    ...sources.flatMap(({ prefix }) => [
      `${prefix}${result.support.shiftedSensor ? "Axis distance" : "Image height"} (mm)`,
      `${prefix}Sagittal`,
      `${prefix}Tangential`,
      `${prefix}Field status`,
      `${prefix}Stable through (lp/mm)`,
      `${prefix}Field notes`,
    ]),
    ...limits.flatMap(({ prefix }) => [`${prefix}Diffraction limit sagittal`, `${prefix}Diffraction limit tangential`]),
  ];
  const rows = fractions.flatMap((fraction) =>
    frequencies.map((frequency) => [
      fraction * 100,
      frequency,
      ...(result.support.shiftedSensor
        ? [result.support.shiftedSensor.shiftMm, fraction * result.support.shiftedSensor.halfHeightMm]
        : []),
      ...sources.flatMap(({ result: source, fields }) => {
        const field = fields.find((f) => f.fieldFraction === fraction);
        const index = source.frequenciesPerMm.indexOf(frequency);
        const visible = field && index >= 0 && mtfValueVisible(field, frequency, diagnostic);
        return [
          field?.imageHeightMm ?? field?.targetImageHeightMm,
          visible ? field.sagittal[index]?.toFixed(4) : "",
          visible ? field.tangential[index]?.toFixed(4) : "",
          textCell(
            field ? `${field.reason ?? field.status}${diagnostic ? "; diagnostic estimates included" : ""}` : "",
          ),
          field?.convergedThroughLpMm,
          textCell(notes(field)),
        ];
      }),
      ...limits.flatMap(({ result: source, fields }) => {
        const field = fields.find((f) => f.fieldFraction === fraction);
        const index = source.frequenciesPerMm.indexOf(frequency);
        return (["sagittal", "tangential"] as const).map((axis) =>
          field && index >= 0 ? mtfLimitValue(field, axis, index, frequency, diagnostic)?.toFixed(4) : "",
        );
      }),
    ]),
  );
  return `${mtfContextBlock({ ...options.context, export_scope: all ? "all sampled values" : "this view" })}\n${[header.map(textCell), ...rows].map((row) => row.join(",")).join("\n")}`;
}
