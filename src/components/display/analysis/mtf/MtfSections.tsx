/**
 * The MTF tab's sections, each rendered from one lens's model.
 *
 * The single-lens tab stacks them; the comparison workspace places the same sections of two lenses in aligned rows.
 */
import { useContext, useEffect, useMemo, useState } from "react";
import type { RuntimeLens } from "../../../../types/optics.js";
import type {
  MtfAxialVignetting,
  MtfMethod,
  MtfRequestOptions,
  MtfResult,
  MtfSpectrum,
} from "../../../../types/mtf.js";
import { createAnalysisRequest } from "../../../../optics/analysis.js";
import type { Theme } from "../../../../types/theme.js";
import { assessMtfSupport } from "../../../../optics/mtf.js";
import { formatFNumber, prepareRuntimeState, stopInnerBlockedSemiDiameter } from "../../../../optics/optics.js";
import { publishedFocusStations, publishedZoomStations } from "../../../../optics/publishedStations.js";
import { LensDispatchContext, LensStateContext } from "../../../../utils/state/LensContext.js";
import { SET_PATENT_STATION } from "../../../../utils/state/lensReducer.js";
import { mtfSweepLabel } from "./mtfPresentation.js";
import type { MtfProgress } from "../../../hooks/mtfWorkerClient.js";
import { buildMtfLink } from "../../../../utils/state/mtfUrlState.js";
import { AnalysisEmptyState } from "../analysisUi.js";
import type { ChartDomain } from "../charts/chartMath.js";
import MtfChart from "../MtfChart.js";
import MtfFieldSummary from "./MtfFieldSummary.js";
import MtfActions from "./MtfActions.js";
import { buildMtfExportContext } from "./mtfExportContext.js";
import { axialVignettingNote, type MtfTabModel } from "./useMtfTabModel.js";
import { textRun } from "../../../../utils/text.js";

interface MtfSectionProps {
  model: MtfTabModel;
  t: Theme;
}

interface MtfModelChartProps extends MtfSectionProps {
  /** Axis range shared with another lens's chart. */
  domain?: ChartDomain | null;
  /** Crosshair position another chart reports, in this chart's x units. */
  crosshairX?: number | null;
  onCrosshairChange?: (x: number | null) => void;
}

interface FocusSearchProps {
  result: MtfResult;
  comparison: MtfResult | null;
  mainLabel: string;
  comparisonFNumber: number;
  t: Theme;
}

interface ConjugateReadoutProps extends FocusSearchProps {
  L: RuntimeLens;
  request: Parameters<typeof assessMtfSupport>[0];
  options: MtfRequestOptions;
  fNumber?: number;
  frequencies: readonly number[];
  stale: boolean;
}

const METHOD_LABELS: Record<MtfMethod, string> = {
  diffraction: "Diffraction-corrected",
  geometric: "Geometric",
};
const SPECTRUM_LABELS: Record<MtfSpectrum, string> = {
  photopic: "photopic",
  cdf: "C/d/F",
  reference: "reference line",
  single: "single wavelength",
};

const mutedStyle = (t: Theme) => ({ color: t.muted, margin: "4px 0" });

/** Says the settings came from a link, with the way back to the reader's own. */
export function MtfSettingsNotice({ model, t }: MtfSectionProps) {
  const { sharedSettings, restoreStoredSettings } = model;
  const muted = mutedStyle(t);
  return sharedSettings ? (
    <p role="status" style={muted}>
      <span>Settings from a shared link</span>{" "}
      <button
        type="button"
        onClick={restoreStoredSettings}
        style={{
          background: "none",
          border: "none",
          padding: 0,
          color: t.value,
          cursor: "pointer",
          font: "inherit",
        }}
      >
        Use my settings
      </button>
    </p>
  ) : null;
}

/** The charted state in one line, then the notes that qualify this lens's spectrum and image plane. */
export function MtfLensHeader({ model, t }: MtfSectionProps) {
  const { L, view, options, support, fNumber, focalLengthMm, shown, vignetting, spectrum, updatePreferences } = model;
  const muted = mutedStyle(t);
  return (
    <>
      <p style={muted}>
        {view === "zoom"
          ? "MTF across published focal lengths at infinity, each wide open."
          : headerLine(options, support.referenceWavelengthNm, fNumber, focalLengthMm, shown, vignetting)}
      </p>
      {view !== "zoom" && spectrum.note ? <p style={muted}>{spectrum.note}</p> : null}
      {L.isFoldedOptics && support.available && (options.spectrum === "photopic" || options.spectrum === "cdf") ? (
        <p style={muted}>
          {`Field heights are placed at ${support.referenceWavelengthNm} nm, the MTF spectrum’s reference wavelength.`}
        </p>
      ) : null}
      {L.isFoldedOptics && shown?.focus ? (
        <p style={muted}>
          A positive shift follows the +z image-plane normal and shortens the final leg of a returning beam.
        </p>
      ) : null}
      {view !== "zoom" ? (
        <ImagePlaneNote result={shown} t={t} onUseAuto={() => updatePreferences({ focus: "auto" })} />
      ) : null}
    </>
  );
}

/** Progress, errors and the numerical-limits note for the main result, its comparison and any sweep. */
export function MtfStatus({ model, t }: MtfSectionProps) {
  const {
    view,
    isSweep,
    sweep,
    sweepReady,
    support,
    running,
    error,
    phase,
    shown,
    comparisonEnabled,
    comparisonJob,
    comparison,
    comparisonAperture,
    comparisonShown,
    displayStale,
    unconvergedCount,
    diagnostic,
    setDiagnostic,
  } = model;
  const muted = mutedStyle(t);
  return (
    <>
      {isSweep ? (
        sweep.error ? (
          <p role="alert">{`${view === "zoom" ? "Zoom" : "Aperture"} sweep: ${sweep.error}`}</p>
        ) : sweep.running ? (
          <MtfProgressStatus
            color={t.muted}
            text={
              sweep.phase?.kind === "waiting"
                ? "Waiting…"
                : `Calculating ${mtfSweepLabel(sweep.samples[sweep.index])}, ${sweep.index + 1} of ${sweep.samples.length}…${sweep.phase ? ` · ${progressText(sweep.phase)}` : ""}`
            }
          />
        ) : view === "aperture" && !sweepReady && support.available && running && !error ? (
          <p role="status" style={muted}>
            Aperture sweep: waiting for the charted aperture's fields and image plane…
          </p>
        ) : null
      ) : null}
      {comparisonEnabled ? (
        comparisonJob && comparison.error ? (
          <p role="alert">{`${comparisonAperture} comparison: ${comparison.error}`}</p>
        ) : comparisonShown && !comparisonShown.support.available ? (
          <p role="status" style={muted}>{`${comparisonAperture} comparison: ${comparisonShown.support.message}`}</p>
        ) : comparison.running || !comparisonJob ? (
          <MtfProgressStatus
            color={t.muted}
            text={
              comparisonJob
                ? comparison.phase && comparison.phase.kind !== "geometry"
                  ? `${comparisonAperture} comparison: ${progressText(comparison.phase)}`
                  : `Calculating ${comparisonAperture} comparison…`
                : `${comparisonAperture} comparison: waiting for the wide-open image plane…`
            }
          />
        ) : null
      ) : null}
      {view !== "zoom" && !support.available ? (
        <AnalysisEmptyState t={t}>
          <span role="status">{support.message}</span>
        </AnalysisEmptyState>
      ) : view !== "zoom" && error ? (
        <p role="alert">{error}</p>
      ) : !shown ? (
        <MtfProgressStatus color={t.muted} text={progressText(phase)} />
      ) : (
        <>
          {view !== "zoom" && running ? <MtfProgressStatus color={t.muted} text={progressText(phase)} /> : null}
          {!displayStale ? (
            <div role="note" aria-label="MTF numerical limits" style={{ margin: "8px 0", color: t.value }}>
              <p>
                {textRun(
                  "Normal view shows converged fields within their stable frequency band.",
                  unconvergedCount > 0
                    ? ` ${view === "zoom" ? "Sweep" : "Main result"}: ${unconvergedCount} unconverged fields.`
                    : "",
                  comparisonShown?.fields.some((field) => field.status === "unconverged")
                    ? ` ${comparisonAperture} comparison: ${comparisonShown.fields.filter((field) => field.status === "unconverged").length} unconverged fields.`
                    : "",
                  " Sampling has not demonstrated stability within 0.01 MTF for unconverged fields; this does not establish physical invalidity. Stopping down may improve convergence.",
                )}
              </p>
              <label style={{ cursor: "pointer" }}>
                <input type="checkbox" checked={diagnostic} onChange={(event) => setDiagnostic(event.target.checked)} />
                Show diagnostic estimates (unconverged or unverified frequencies)
              </label>
            </div>
          ) : null}
          {displayStale ? (
            <p role="status">Previous settings are shown while the current calculation updates.</p>
          ) : null}
        </>
      )}
    </>
  );
}

/** Copy and export for one lens's chart. */
export function MtfModelActions({ model, t }: MtfSectionProps) {
  const {
    L,
    preparedState,
    request,
    fNumber,
    focalLengthMm,
    preferences,
    spectrum,
    view,
    isSweep,
    chartResult,
    chartRef,
    sweep,
    sweepReady,
    sweepSamples,
    sweepCaption,
    displayFields,
    displayStale,
    diagnostic,
    dataDisabledReason,
    running,
    comparison,
    comparisonJob,
    comparisonEnabled,
    comparisonShown,
    comparisonValues,
    comparisonFNumber,
  } = model;
  return (
    <MtfActions
      result={chartResult}
      sweepSamples={sweepSamples}
      sweepFields={displayFields}
      frequencies={preferences.frequencies}
      t={t}
      diagnostic={diagnostic}
      stale={displayStale}
      disabledReason={dataDisabledReason}
      comparison={preferences.advanced ? comparisonShown : comparisonValues}
      comparisonFNumber={comparisonFNumber}
      diffractionLimit={preferences.diffractionLimit && model.options.method === "diffraction"}
      getMtfLink={() => buildMtfLink(window.location.href, preferences)}
      chartRef={chartRef}
      view={view}
      frequencyField={preferences.frequencyField}
      exportComparison={comparisonShown}
      getExportContext={
        chartResult
          ? () =>
              buildMtfExportContext({
                lens: L,
                result: chartResult,
                preferences,
                sweepSamples: isSweep ? sweepSamples : undefined,
                sweepCaption: isSweep ? sweepCaption : undefined,
                focalLengthMm: focalLengthMm ?? (request.dynamicEFL || L.EFL),
                fNumber,
                zoomT: preparedState.zoomT,
                focusT: view === "zoom" ? 0 : preparedState.focusT,
                spectrumNote: spectrum.note,
                diffractionUnavailable: model.diffractionUnavailable,
                limitations: model.warningLimitations
                  .filter(({ kind }) => kind === "folded-model" || kind === "traced-scale")
                  .map(({ text }) => text),
                link: buildMtfLink(window.location.href, preferences),
                date: new Date(),
                partial: isSweep
                  ? (view === "aperture" && !sweepReady) ||
                    sweep.running ||
                    sweepSamples.some((sample) => sample.blocked || sample.error)
                  : running || (comparisonEnabled && (comparison.running || !comparisonJob)),
                diagnostic,
                comparison: comparisonShown,
                comparisonFNumber,
                comparisonRequested: comparisonEnabled,
              })
          : undefined
      }
    />
  );
}

/** Focus and conjugate diagnostics, then the field summary, for the chart on screen. */
export function MtfDetails({ model, t }: MtfSectionProps) {
  const {
    L,
    request,
    options,
    fNumber,
    preferences,
    view,
    chartResult,
    sweepSamples,
    sweepCaption,
    displayFields,
    displayStale,
    diagnostic,
    comparisonShown,
    comparisonValues,
    comparisonLabel,
    comparisonFNumber,
  } = model;
  return chartResult ? (
    <>
      {preferences.advanced && view !== "zoom" ? (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <FocusSearch
            result={chartResult}
            comparison={comparisonShown}
            comparisonFNumber={comparisonFNumber}
            mainLabel={fNumber ? `f/${formatFNumber(fNumber)} (main)` : "Main aperture"}
            t={t}
          />
          <ConjugateReadout
            L={L}
            request={request}
            options={options}
            result={chartResult}
            comparison={comparisonShown}
            comparisonFNumber={comparisonFNumber}
            mainLabel="Main aperture"
            fNumber={fNumber}
            frequencies={preferences.frequencies}
            stale={displayStale}
            t={t}
          />
        </div>
      ) : null}
      <MtfFieldSummary
        result={chartResult}
        sweepSamples={sweepSamples}
        sweepFields={displayFields}
        sweepCaption={sweepCaption}
        frequencies={preferences.frequencies}
        t={t}
        diagnostic={diagnostic}
        comparison={preferences.advanced ? comparisonShown : comparisonValues}
        comparisonLabel={comparisonLabel}
        comparisonFNumber={comparisonFNumber}
        mainLabel={fNumber ? `f/${formatFNumber(fNumber)} (main)` : "Main aperture"}
        diffractionLimit={preferences.diffractionLimit && model.options.method === "diffraction"}
        pixelPitchUm={view === "frequency" ? preferences.pixelPitchUm : null}
        advanced={preferences.advanced}
        view={view}
      />
      {view === "zoom" && preferences.advanced ? (
        <ul aria-label="Zoom station limitations" style={{ color: t.muted, paddingLeft: 16 }}>
          {sweepSamples.map((sample) => (
            <li
              key={sample.zoomT}
            >{`${sample.focalLengthMm} mm · f/${formatFNumber(sample.fNumber)}: ${[...sample.limitations.map(({ text }) => text), ...sample.notes, ...(sample.error ? [sample.error] : [])].join("; ") || (sample.result ? "No additional data limitations." : "Pending.")}`}</li>
          ))}
        </ul>
      ) : null}
    </>
  ) : null;
}

/** One lens's chart; `domain` and the crosshair props tie it to a second lens's chart. */
export function MtfModelChart({ model, t, domain, crosshairX, onCrosshairChange }: MtfModelChartProps) {
  const {
    preparedState,
    preferences,
    view,
    chartResult,
    chartRef,
    sweepSamples,
    sweepCaption,
    displayFields,
    displayStale,
    diagnostic,
    comparisonShown,
    comparisonLabel,
  } = model;
  return chartResult ? (
    <MtfChart
      exportRef={chartRef}
      result={chartResult}
      sweepSamples={sweepSamples}
      sweepFields={displayFields}
      sweepCaption={sweepCaption}
      view={view}
      currentZoomT={preparedState.zoomT}
      frequencies={preferences.frequencies}
      t={t}
      stale={displayStale}
      comparison={comparisonShown}
      comparisonLabel={comparisonLabel}
      diagnostic={diagnostic}
      advanced={preferences.advanced}
      diffractionLimit={preferences.diffractionLimit && model.options.method === "diffraction"}
      frequencyField={preferences.frequencyField}
      labelActualField={model.comparisonWorkspace}
      obstructedStop={stopInnerBlockedSemiDiameter(model.L) > 0}
      pixelPitchUm={preferences.pixelPitchUm}
      domain={domain}
      crosshairX={crosshairX}
      onCrosshairChange={onCrosshairChange}
    />
  ) : null;
}

/** What the model assumes for this lens and conjugate. */
export function MtfAssumptions({ model, t }: MtfSectionProps) {
  const { displaySupport } = model;
  return (
    <details style={{ color: t.muted, fontSize: 11 }}>
      <summary style={{ cursor: "pointer" }}>Model assumptions</summary>
      <p>{displaySupport.message}</p>
      {displaySupport.conjugate ? (
        <p>
          {textRun(
            "Finite object ",
            displaySupport.conjugate.objectDistanceMm.toFixed(1),
            " mm from",
            " ",
            displaySupport.conjugate.distanceReference === "image-plane" ? "the image plane" : "the first surface",
            ". Source:",
            " ",
            displaySupport.conjugate.source,
          )}
        </p>
      ) : null}
      <ul>
        {displaySupport.limitations.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
      <p>
        Best axial focus is an estimated common image plane; it is not a numerically verified physical optimum. Field
        positions are fractions of the format-corner image height, or of the modeled edge when the lens declares no
        format.
      </p>
    </details>
  );
}

/** Chart-state facts share the focus search's cache; toggling this block never traces a chart. */
function ConjugateReadout({
  L,
  request,
  options,
  result,
  comparison,
  mainLabel,
  comparisonFNumber,
  fNumber,
  frequencies,
  stale,
  t,
}: ConjugateReadoutProps) {
  const viewer = useContext(LensStateContext);
  const dispatch = useContext(LensDispatchContext);
  const canSelectStation = !!dispatch && !!viewer && !viewer.state.lens.comparing;
  const stations = useMemo(() => {
    if (!canSelectStation) return [];
    return publishedZoomStations(L).flatMap((zoom) =>
      publishedFocusStations(L, zoom.index).flatMap(({ conjugate }) => {
        if (!conjugate) return [];
        const preparedState = prepareRuntimeState(L, conjugate.focusT, conjugate.zoomT);
        const stationRequest = createAnalysisRequest({
          preparedState,
          dynamicEFL: 0,
          currentEPSD: request.aperture.entrancePupilSemiDiameterMm,
          currentPhysStopSD: request.aperture.stopSemiDiameterMm,
        });
        return assessMtfSupport(stationRequest, options).available ? [conjugate] : [];
      }),
    );
  }, [L, request.aperture, options, canSelectStation]);
  const sources = [
    { result, label: mainLabel, marked: fNumber },
    ...(comparison
      ? [{ result: comparison, label: `f/${comparisonFNumber} comparison`, marked: comparisonFNumber }]
      : []),
  ];
  const finite = result.conjugate?.kind === "finite";
  const ratio = (m: number) => `1:${(1 / Math.abs(m)).toFixed(2)}`;
  const rows = [
    [
      "Object",
      (r) =>
        r.conjugate?.kind === "infinity"
          ? "At infinity"
          : r.conjugate?.kind === "finite"
            ? `${r.conjugate.objectDistanceMm.toFixed(1)} mm from the ${r.conjugate.distanceReference === "image-plane" ? "authored image plane" : "first surface"}`
            : "Unavailable",
    ],
    [
      "Aperture",
      (r, marked) =>
        `${marked ? `Marked f/${formatFNumber(marked)}` : "Marked f-number unavailable"} · ${r.workingFNumber === null ? `working f-number unavailable${r.axialVignetting ? " (axial marginal ray vignetted)" : ""}` : `working f/${formatFNumber(r.workingFNumber)}`}`,
    ],
    [
      "On-axis diffraction cutoff",
      (r) => {
        const nm = r.support.spectralLines[0]?.wavelengthNm;
        return r.workingFNumber !== null && nm
          ? `${(1e6 / (nm * r.workingFNumber)).toFixed(1)} lp/mm at ${nm.toFixed(1)} nm; 1/(λ·N_working)`
          : "Unavailable";
      },
    ],
    ...(finite
      ? ([
          [
            "Magnification (on axis)",
            (r) =>
              r.magnification === null
                ? "Unavailable"
                : `m = ${r.magnification.toFixed(4)}; ${r.magnification === 0 ? "ratio unavailable" : ratio(r.magnification)}`,
          ],
          [
            "Object-side frequencies (on axis)",
            (r) =>
              r.magnification === null
                ? "Unavailable"
                : `ν_object = |m|·ν_image: ${frequencies.join(", ")} image lp/mm → ${frequencies.map((f) => (Math.abs(r.magnification!) * f).toFixed(2)).join(", ")} object lp/mm`,
          ],
        ] satisfies ReadonlyArray<[string, (r: MtfResult) => string]>)
      : []),
  ] satisfies ReadonlyArray<[string, (r: MtfResult, marked?: number) => string]>;
  const cell = { padding: "2px 6px", textAlign: "left" as const, fontWeight: "normal" as const };
  return (
    <section
      aria-label="Conjugate and working aperture"
      style={{ margin: "8px 0", fontSize: 11, color: t.muted, minWidth: 0, maxWidth: "100%" }}
    >
      <h4 style={{ margin: "0 0 4px", color: t.value, fontSize: 12 }}>Conjugate and working aperture</h4>
      {stale ? (
        <p>Updating chart-state readouts…</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ borderCollapse: "collapse" }}>
            <caption style={{ textAlign: "left", paddingBottom: 4 }}>
              Working aperture uses the real axial stop-rim ray at the first spectral line; magnification uses a small
              off-axis chief ray on the charted plane.
            </caption>
            <thead>
              <tr>
                <th scope="col" style={cell}>
                  Chart state
                </th>
                {sources.map(({ label }) => (
                  <th key={label} scope="col" style={cell}>
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, value]) => (
                <tr key={label}>
                  <th scope="row" style={cell}>
                    {label}
                  </th>
                  {sources.map((source) => (
                    <td key={source.label} style={cell}>
                      {value(source.result, source.marked)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {stations.length ? (
        <div
          role="group"
          aria-label="Finite conjugate stations"
          style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 6 }}
        >
          {stations.map((station) => {
            const active =
              !stale &&
              result.support.conjugate?.focusT === station.focusT &&
              result.support.conjugate.zoomT === station.zoomT;
            const distance = `${Number((station.objectDistanceMm / 1000).toPrecision(4))} m`;
            const label = active && result.magnification ? `${ratio(result.magnification)} (${distance})` : distance;
            return (
              <button
                key={`${station.zoomT}/${station.focusT}`}
                type="button"
                aria-pressed={active}
                title={`${distance} from the ${station.distanceReference === "image-plane" ? "authored image plane" : "first surface"}; zoom ${station.zoomT}. ${station.source}`}
                onClick={() => dispatch?.({ type: SET_PATENT_STATION, zoomT: station.zoomT, focusT: station.focusT })}
                style={{
                  background: "none",
                  border: `1px solid ${t.muted}`,
                  color: t.value,
                  font: "inherit",
                  cursor: "pointer",
                  padding: "2px 6px",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}

/** Numerical focus diagnostics use the geometric search scores for either chart method. */
function FocusSearch({ result, comparison, mainLabel, comparisonFNumber, t }: FocusSearchProps) {
  const sources = [
    { result, label: mainLabel },
    ...(comparison ? [{ result: comparison, label: `f/${comparisonFNumber}` }] : []),
  ];
  const modes = { auto: "Auto", design: "Design plane", "best-axial": "Best axial focus", held: "Held image plane" };
  const shift = (mm: number | null | undefined) =>
    mm == null ? "—" : `${mm >= 0 ? "+" : "−"}${Math.abs(mm).toFixed(4)} mm`;
  const cell = { padding: "2px 6px", textAlign: "left" as const, fontWeight: "normal" as const };
  const rows = [
    ["Requested mode", (focus) => (focus ? modes[focus.requestedMode] : "—")],
    ["Applied mode", (focus) => (focus ? modes[focus.mode] : "—")],
    ["Applied shift from authored plane", (focus) => shift(focus?.appliedShiftMm)],
    ["Best-axial shift from authored plane", (focus) => shift(focus?.bestAxialShiftMm)],
    ["Design-plane score (mean axial geometric MTF at 10–50 lp/mm)", (focus) => focus?.designScore?.toFixed(4) ?? "—"],
    ["Best-plane score (mean axial geometric MTF at 10–50 lp/mm)", (focus) => focus?.bestScore?.toFixed(4) ?? "—"],
    ["Image-plane offset (paraxial focus − authored plane)", (focus) => shift(focus?.imagePlaneOffsetMm)],
    [
      "Image-plane consistency",
      (focus) =>
        focus?.imagePlaneOffsetMm == null
          ? "Not assessed"
          : focus.imagePlaneInconsistent
            ? "Flagged inconsistent"
            : "Not flagged inconsistent",
    ],
  ] satisfies ReadonlyArray<[string, (focus: MtfResult["focus"]) => string]>;
  return (
    <section
      aria-label="Focus search"
      style={{ margin: "8px 0", fontSize: 11, color: t.muted, minWidth: 0, maxWidth: "100%" }}
    >
      <h4 style={{ margin: "0 0 4px", color: t.value, fontSize: 12 }}>Focus search</h4>
      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse" }}>
          <caption style={{ textAlign: "left", paddingBottom: 4 }}>
            These details describe numerical sampling and the focus search, not physical accuracy.
          </caption>
          <thead>
            <tr>
              <th scope="col" style={cell}>
                Focus diagnostic
              </th>
              {sources.map(({ label }) => (
                <th key={label} scope="col" style={cell}>
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label}>
                <th scope="row" style={cell}>
                  {label}
                </th>
                {sources.map((source) => (
                  <td key={source.label} style={{ ...cell, whiteSpace: "nowrap" }}>
                    {value(source.result.focus)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function headerLine(
  options: MtfRequestOptions,
  referenceWavelengthNm: number,
  fNumber: number | undefined,
  focalLengthMm: number | undefined,
  result: MtfResult | null,
  vignetting: MtfAxialVignetting | null,
): string {
  const parts: string[] = [];
  if (fNumber) parts.push(`f/${formatFNumber(fNumber)}${axialVignettingNote(vignetting)}`);
  if (focalLengthMm) parts.push(`${focalLengthMm.toFixed(1)} mm`);
  parts.push(METHOD_LABELS[options.method]);
  parts.push(
    options.spectrum === "single"
      ? `${options.wavelengthNm} nm`
      : options.spectrum === "reference"
        ? `${referenceWavelengthNm.toFixed(1)} nm`
        : `${SPECTRUM_LABELS[options.spectrum]} spectrum`,
  );
  // Label the plane actually applied: auto may refocus a lens whose image plane is inconsistent.
  const focus = result?.focus;
  const bestAxial = focus ? focus.mode === "best-axial" : options.focus === "best-axial";
  const shift = focus?.appliedShiftMm;
  const shiftLabel = shift === undefined ? null : `${shift >= 0 ? "+" : "−"}${Math.abs(shift).toFixed(3)} mm`;
  parts.push(
    focus?.mode === "held"
      ? `Held image plane (${shiftLabel} from authored plane)`
      : bestAxial
        ? `Best axial focus estimate${shiftLabel ? ` (${shiftLabel})` : ""}`
        : "Design image plane",
  );
  return parts.join(" · ");
}

/** Short visible phases keep line-by-line progress distinct from completed field counts. */
function progressText(phase: MtfProgress["phase"] | null): string {
  switch (phase?.kind) {
    case "waiting":
      return "Waiting…";
    case "geometry":
      return "Resolving fields…";
    case "focus":
      return "Finding focus…";
    case "aperture":
      return "Checking aperture…";
    case "field":
      return `Field ${phase.fieldIndex} of ${phase.fieldCount} · ${phase.gridSize} cells${phase.lineCount > 1 ? ` · line ${phase.lineIndex} of ${phase.lineCount}` : ""}`;
    default:
      return "Calculating MTF in the background…";
  }
}

interface MtfProgressStatusProps {
  text: string;
  color: string;
}

/** Visible progress follows the worker; assistive announcements trail by at least three seconds. */
function MtfProgressStatus({ text, color }: MtfProgressStatusProps) {
  const [announcement, setAnnouncement] = useState({ text: "", at: Date.now() });
  useEffect(() => {
    if (text === announcement.text) return;
    const timer = setTimeout(
      () => setAnnouncement({ text, at: Date.now() }),
      Math.max(0, 3000 - (Date.now() - announcement.at)),
    );
    return () => clearTimeout(timer);
  }, [text, announcement]);
  return (
    <>
      <p role="status" aria-live="off" style={{ color, fontSize: 12 }}>
        {text}
      </p>
      <span
        role="status"
        aria-live="polite"
        style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}
      >
        {announcement.text ? `MTF: ${announcement.text}` : ""}
      </span>
    </>
  );
}

/**
 * Explains a lens whose authored image plane contradicts its own prescription's paraxial focus
 * (see `mtfImagePlaneOffset`); spherical-aberration focus shift alone never shows it.
 */
function ImagePlaneNote({ result, t, onUseAuto }: { result: MtfResult | null; t: Theme; onUseAuto: () => void }) {
  const focus = result?.focus;
  if (!focus?.imagePlaneInconsistent || focus.imagePlaneOffsetMm === null) return null;
  const offset = focus.imagePlaneOffsetMm;
  const shift = focus.appliedShiftMm;
  return (
    <p style={{ color: t.muted, margin: "4px 0" }}>
      <span>{`The lens data places the image plane ${Math.abs(offset).toFixed(2)} mm ${offset > 0 ? "in front of" : "behind"} its own prescription's paraxial focus: the printed back focus, or its transcription, disagrees with the prescription.`}</span>{" "}
      {focus.mode === "best-axial" ? (
        <span>
          {`These curves use best axial focus (${shift >= 0 ? "+" : "−"}${Math.abs(shift).toFixed(3)} mm); choose “Design plane (always)” to see the authored plane.`}
        </span>
      ) : focus.mode === "held" && shift !== 0 ? (
        <span>
          {`These curves use a held image plane (${shift >= 0 ? "+" : "−"}${Math.abs(shift).toFixed(3)} mm from the authored plane).`}
        </span>
      ) : (
        <span>
          <span>Curves at the authored plane are out of focus. </span>
          <button
            type="button"
            onClick={onUseAuto}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              color: t.value,
              cursor: "pointer",
              font: "inherit",
            }}
          >
            Refocus automatically
          </button>
        </span>
      )}
    </p>
  );
}
