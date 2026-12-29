/** Numeric sagittal/tangential MTF per field at the displayed frequencies. */
import type { MtfSweepSample, MtfResult } from "../../../../types/mtf.js";
import type { Theme } from "../../../../types/theme.js";
import { sentences } from "../../../../i18n/lists.js";
import { msg } from "../../../../i18n/viewerMsg.js";
import type { MtfChartFrequency, MtfPixelPitch } from "../../../../utils/state/mtfPreferences.js";
import {
  MTF_DIFFRACTION_LIMIT_LABEL,
  MTF_NYQUIST_NOTE,
  MTF_PLANE_LABEL,
  MTF_STATUS_LABEL,
  mtfNyquistLabel,
  mtfLimitValue,
  mtfValueVisible,
  mtfFieldStatusLabel,
  mtfSweepPointStatus,
  mtfSweepField,
  mtfSweepLabel,
  mtfSweepFieldLabel,
  mtfStableThroughLabel,
} from "./mtfPresentation.js";
import { textRun } from "../../../../utils/text.js";
import { mtfErrorText, mtfNoteText, mtfNotesText } from "./mtfNoteText.js";

interface MtfValueTableProps {
  result: MtfResult;
  sweepSamples?: readonly MtfSweepSample[];
  sweepFields?: readonly number[];
  sweepCaption?: string;
  frequencies: readonly MtfChartFrequency[];
  t: Theme;
  diagnostic?: boolean;
  comparison?: MtfResult | null;
  comparisonLabel?: string;
  mainLabel?: string;
  diffractionLimit?: boolean;
  pixelPitchUm?: MtfPixelPitch | null;
  advanced?: boolean;
}

interface SweepValueTableProps {
  samples: readonly MtfSweepSample[];
  fields: readonly number[];
  frequencies: readonly MtfChartFrequency[];
  t: Theme;
  diagnostic: boolean;
  diffractionLimit: boolean;
  caption?: string;
}

const STATUS_TEXT = { converged: "", unconverged: MTF_STATUS_LABEL.unconverged, unavailable: "—", pending: "…" };

export default function MtfValueTable({
  result,
  sweepSamples,
  sweepFields,
  sweepCaption,
  frequencies,
  t,
  diagnostic = false,
  comparison = null,
  comparisonLabel = "f/8",
  mainLabel = msg("mtf.mainAperture"),
  diffractionLimit = false,
  pixelPitchUm = null,
  advanced = false,
}: MtfValueTableProps) {
  if (sweepSamples)
    return (
      <SweepValueTable
        samples={sweepSamples}
        fields={sweepFields ?? []}
        frequencies={frequencies}
        t={t}
        diagnostic={diagnostic}
        diffractionLimit={diffractionLimit}
        caption={sweepCaption}
      />
    );
  const showLimit = diffractionLimit && result.method === "diffraction";
  const columns = frequencies.filter((f) => result.frequenciesPerMm.includes(f));
  const sources = [
    { result, label: mainLabel },
    ...(comparison ? [{ result: comparison, label: comparisonLabel }] : []),
  ];
  const values = msg(diagnostic ? "mtf.table.diagnostic" : "mtf.table.converged");
  const cell = { padding: "2px 6px", textAlign: "right" as const, fontVariantNumeric: "tabular-nums" as const };
  return (
    <div style={{ overflowX: "auto", marginTop: 6 }}>
      <table style={{ borderCollapse: "collapse", color: t.value, fontSize: 10.5 }}>
        <caption style={{ textAlign: "left", color: t.muted, paddingBottom: 4 }}>
          {captionSentences(
            [
              msg(result.support.shiftedSensor ? "mtf.table.bySensor" : "mtf.table.byField", { values }),
              showLimit && MTF_DIFFRACTION_LIMIT_LABEL,
              pixelPitchUm !== null && mtfNyquistLabel(pixelPitchUm),
            ],
            pixelPitchUm !== null && MTF_NYQUIST_NOTE,
          )}
        </caption>
        <thead style={{ color: t.muted }}>
          <tr>
            {comparison ? (
              <th style={{ ...cell, textAlign: "left" }} scope="col">
                {msg("mtf.table.aperturePlane")}
              </th>
            ) : null}
            {result.support.shiftedSensor && (
              <th style={cell} scope="col">
                {msg("mtf.axis.sensor")}
              </th>
            )}
            <th style={cell} scope="col">
              {msg(result.support.shiftedSensor || result.support.fieldMap ? "mtf.radius" : "mtf.table.height")}
            </th>
            {columns.map((f) => (
              <th key={f} style={cell} scope="col">
                {textRun(f, " lp/mm")}
              </th>
            ))}
            {showLimit
              ? columns.map((f) => (
                  <th key={`limit-${f}`} style={cell} scope="col">
                    {msg("mtf.table.limitAt", { frequency: f })}
                  </th>
                ))
              : null}
            <th style={cell} scope="col">
              {msg("mtf.table.rays")}
            </th>
            <th style={{ ...cell, textAlign: "left" }} scope="col">
              {msg("mtf.table.status")}
            </th>
            {advanced ? (
              <>
                <th style={cell} scope="col" title={msg("mtf.table.gridSizeTitle")}>
                  {msg("mtf.table.gridSize")}
                </th>
                <th style={cell} scope="col" title={msg("mtf.table.maxDeltaTitle")}>
                  {msg("mtf.table.maxDelta")}
                </th>
                <th style={cell} scope="col">
                  {msg("mtf.table.stableThrough")}
                </th>
                <th style={cell} scope="col">
                  {msg("mtf.table.unresolvedFlux")}
                </th>
                <th style={cell} scope="col">
                  {msg("mtf.table.unaimed")}
                </th>
                <th style={cell} scope="col">
                  {msg("mtf.table.failed")}
                </th>
                <th style={{ ...cell, textAlign: "left" }} scope="col">
                  {msg("mtf.table.pupilSampling")}
                </th>
                <th style={{ ...cell, textAlign: "left" }} scope="col">
                  {msg("mtf.table.fieldNotes")}
                </th>
                <th style={{ ...cell, textAlign: "left" }} scope="col">
                  {msg("mtf.table.fieldMessage")}
                </th>
              </>
            ) : null}
          </tr>
        </thead>
        <tbody>
          {sources.flatMap(({ result: source, label }) =>
            source.fields.map((field) => {
              const height = field.imageHeightMm ?? field.targetImageHeightMm;
              const shown = field.status === "converged" || field.status === "unconverged";
              return (
                <tr key={`${label}-${field.fieldFraction}`} style={{ borderTop: `1px solid ${t.panelBorder}` }}>
                  {comparison ? (
                    <th style={{ ...cell, textAlign: "left" }} scope="row">
                      {label}
                    </th>
                  ) : null}
                  {source.support.shiftedSensor && (
                    <th style={cell} scope="row">
                      {field.sensorHeightMm?.toFixed(2) ?? "—"}
                    </th>
                  )}
                  <th style={cell} scope="row">
                    {height !== null ? height.toFixed(2) : "—"}
                  </th>
                  {columns.map((f) => {
                    const j = source.frequenciesPerMm.indexOf(f);
                    return (
                      <td key={f} style={cell}>
                        {j >= 0 && mtfValueVisible(field, f, diagnostic)
                          ? `${field.sagittal[j].toFixed(3)} / ${field.tangential[j].toFixed(3)}`
                          : "—"}
                      </td>
                    );
                  })}
                  {showLimit
                    ? columns.map((frequency) => {
                        const j = source.frequenciesPerMm.indexOf(frequency);
                        const sagittal =
                          source.method === "diffraction"
                            ? mtfLimitValue(field, "sagittal", j, frequency, diagnostic)
                            : null;
                        const tangential =
                          source.method === "diffraction"
                            ? mtfLimitValue(field, "tangential", j, frequency, diagnostic)
                            : null;
                        return (
                          <td key={`limit-${frequency}`} style={cell}>
                            {sagittal !== null && tangential !== null
                              ? `${sagittal.toFixed(3)} / ${tangential.toFixed(3)}`
                              : "—"}
                          </td>
                        );
                      })
                    : null}
                  <td style={cell}>{shown ? field.validRays : ""}</td>
                  <td style={{ ...cell, textAlign: "left", color: t.muted }}>
                    {advanced || field.partialConvergence
                      ? mtfFieldStatusLabel(field)
                      : field.reason === "outside-modeled-field"
                        ? msg("mtf.status.outsideModel")
                        : STATUS_TEXT[field.status]}
                  </td>
                  {advanced ? (
                    <>
                      <td style={cell}>{field.gridSize || "—"}</td>
                      <td style={cell}>{field.maxDelta === null ? "—" : field.maxDelta.toFixed(4)}</td>
                      <td style={{ ...cell, whiteSpace: "nowrap" }}>{mtfStableThroughLabel(field)}</td>
                      <td style={cell}>
                        {field.unknownFluxFraction ? `${(field.unknownFluxFraction * 100).toFixed(2)} %` : ""}
                      </td>
                      <td style={cell}>{field.unaimedRays}</td>
                      <td style={cell}>{field.failedRays}</td>
                      <td style={{ ...cell, textAlign: "left" }}>
                        {field.pupilSampling === "stop" ? "" : msg("mtf.table.launchPlane")}
                      </td>
                      <td style={{ ...cell, textAlign: "left", minWidth: field.notes.length ? 200 : undefined }}>
                        {field.notes.length ? (
                          <ul style={{ margin: 0, paddingLeft: 14 }}>
                            {field.notes.map((note, i) => (
                              <li key={i}>{mtfNoteText(note)}</li>
                            ))}
                          </ul>
                        ) : null}
                      </td>
                      <td style={{ ...cell, textAlign: "left", minWidth: field.message.length ? 160 : undefined }}>
                        {mtfNotesText(field.message)}
                      </td>
                    </>
                  ) : null}
                </tr>
              );
            }),
          )}
        </tbody>
      </table>
    </div>
  );
}

/** A caption of one phrase stands alone; with more to say, each phrase becomes a sentence. */
function captionSentences(phrases: readonly (string | false)[], note: string | false): string {
  const shown = phrases.filter((phrase) => phrase !== false);
  if (shown.length === 1 && !note) return shown[0];
  return sentences([...shown.map((text) => msg("charts.sentence", { text })), note]);
}

/** Rows stay aligned with aperture ticks while every field/frequency obeys the chart's disclosure. */
function SweepValueTable({
  samples,
  fields,
  frequencies,
  t,
  diagnostic,
  diffractionLimit,
  caption,
}: SweepValueTableProps) {
  const cell = { padding: "2px 6px", textAlign: "right" as const };
  const zoom = samples.some((sample) => sample.focalLengthMm !== undefined);
  const columns = fields.flatMap((fraction) => frequencies.map((frequency) => ({ fraction, frequency })));
  return (
    <div style={{ overflowX: "auto", marginTop: 6 }}>
      <table style={{ borderCollapse: "collapse", color: t.value, fontSize: 10.5 }}>
        <caption style={{ textAlign: "left", color: t.muted, paddingBottom: 4 }}>
          {sentences([
            msg("charts.sentence", {
              text: msg(zoom ? "mtf.table.byZoom" : "mtf.table.byAperture", {
                values: msg(diagnostic ? "mtf.table.diagnostic" : "mtf.table.converged"),
              }),
            }),
            caption,
            diffractionLimit && msg("charts.sentence", { text: MTF_DIFFRACTION_LIMIT_LABEL }),
          ])}
        </caption>
        <thead>
          <tr>
            <th scope="col" style={cell}>
              {msg(zoom ? "mtf.table.zoomAperture" : "mtf.axis.aperture")}
            </th>
            <th scope="col" style={cell}>
              {msg("mtf.table.planeShift")}
            </th>
            {columns.map(({ fraction, frequency }) => (
              <th scope="col" style={cell} key={`${fraction}/${frequency}`}>
                {msg(diffractionLimit ? "mtf.table.sweepColumnLimit" : "mtf.table.sweepColumn", {
                  field:
                    zoom && fraction === 1 && samples.some((s) => s.edgeOverview)
                      ? msg("mtf.edgeEachStation")
                      : `${(fraction * 100).toFixed(0)} %`,
                  frequency,
                })}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {samples.map((sample) => (
            <tr key={sample.focalLengthMm ?? sample.fNumber}>
              <th
                scope="row"
                style={cell}
              >{`${zoom ? mtfSweepLabel(sample) : `f/${sample.fNumber}`}${zoom ? ` · f/${sample.fNumber}` : ""}`}</th>
              <td style={cell}>
                {sample.result?.focus
                  ? `${MTF_PLANE_LABEL[sample.result.focus.mode]} / ${sample.result.focus.appliedShiftMm.toFixed(4)}`
                  : "—"}
              </td>
              {columns.map(({ fraction, frequency }) => {
                const field = mtfSweepField(sample, fraction);
                const index = sample.result?.frequenciesPerMm.indexOf(frequency) ?? -1;
                const visible = field && index >= 0 && mtfValueVisible(field, frequency, diagnostic);
                const status = sample.error
                  ? msg("mtf.statusError", { error: mtfErrorText(sample.error) })
                  : MTF_STATUS_LABEL[mtfSweepPointStatus(sample, fraction, frequency)];
                const limitS =
                  field && sample.result?.method === "diffraction" && index >= 0
                    ? mtfLimitValue(field, "sagittal", index, frequency, diagnostic)
                    : null;
                const limitT =
                  field && sample.result?.method === "diffraction" && index >= 0
                    ? mtfLimitValue(field, "tangential", index, frequency, diagnostic)
                    : null;
                return (
                  <td
                    key={`${fraction}/${frequency}`}
                    style={cell}
                    title={field ? mtfNotesText([...field.notes, ...field.message]) : undefined}
                  >
                    {[
                      ...(zoom && field ? [mtfSweepFieldLabel(sample, fraction)] : []),
                      visible ? `${field.sagittal[index].toFixed(3)} / ${field.tangential[index].toFixed(3)}` : "—",
                      status,
                      field ? mtfStableThroughLabel(field) : msg("mtf.notEstablished"),
                      ...(diffractionLimit
                        ? [
                            msg("mtf.table.limit", {
                              values:
                                limitS != null && limitT != null ? `${limitS.toFixed(3)} / ${limitT.toFixed(3)}` : "—",
                            }),
                          ]
                        : []),
                    ].join("; ")}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
