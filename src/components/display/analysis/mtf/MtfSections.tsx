/**
 * The MTF tab's sections, each rendered from one lens's model.
 *
 * The single-lens tab stacks them; the comparison workspace places the same sections of two lenses in aligned rows.
 */
import { useContext, useEffect, useMemo, useState } from "react";
import type { RuntimeLens } from "../../../../types/optics.js";
import type { MtfAxialVignetting, MtfMethod, MtfRequestOptions, MtfResult } from "../../../../types/mtf.js";
import { createAnalysisRequest } from "../../../../optics/analysis.js";
import type { Theme } from "../../../../types/theme.js";
import { sentences } from "../../../../i18n/lists.js";
import { ENGLISH_CONTENT_LANG } from "../../../../i18n/pageLocale.js";
import { msg } from "../../../../i18n/viewerMsg.js";
import { assessMtfSupport, formatMtfTolerance } from "../../../../optics/mtf.js";
import {
  formatFNumber,
  isFiniteOnlyFocus,
  prepareRuntimeState,
  stopInnerBlockedSemiDiameter,
} from "../../../../optics/optics.js";
import { publishedFocusStations, publishedZoomStations } from "../../../../optics/publishedStations.js";
import { LensDispatchContext, LensStateContext } from "../../../../utils/state/LensContext.js";
import { SET_FOCUS_T, SET_PATENT_STATION, SET_SHARED_FOCUS_T } from "../../../../utils/state/lensReducer.js";
import { mtfErrorText, mtfLimitationText, mtfNoteText, mtfNotesText } from "./mtfNoteText.js";
import {
  mtfTargetLabel,
  mtfTiltLabel,
  MTF_PLANE_LABEL,
  mtfShiftLabel,
  mtfSweepLabel,
  mtfVignettedLabel,
} from "./mtfPresentation.js";
import type { MtfProgress } from "../../../hooks/mtfWorkerClient.js";
import { buildMtfLink } from "../../../../utils/state/mtfUrlState.js";
import { AnalysisEmptyState } from "../analysisUi.js";
import type { ChartDomain } from "../charts/chartMath.js";
import MtfChart from "../MtfChart.js";
import MtfFieldSummary from "./MtfFieldSummary.js";
import MtfActions from "./MtfActions.js";
import { buildMtfExportInfo } from "./mtfExportContext.js";
import type { MtfTabModel } from "./useMtfTabModel.js";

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
  diffraction: msg("mtf.method.diffraction"),
  geometric: msg("mtf.method.geometric"),
};

const mutedStyle = (t: Theme) => ({ color: t.muted, margin: "4px 0" });

/** Says the settings came from a link, with the way back to the reader's own. */
export function MtfSettingsNotice({ model, t }: MtfSectionProps) {
  const { sharedSettings, restoreStoredSettings } = model;
  const muted = mutedStyle(t);
  return sharedSettings ? (
    <p role="status" style={muted}>
      <span>{msg("mtf.shared")}</span>{" "}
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
        {msg("mtf.shared.restore")}
      </button>
    </p>
  ) : null;
}

/** The charted state in one line, then the notes that qualify this lens's spectrum and image plane. */
export function MtfLensHeader({ model, t }: MtfSectionProps) {
  const { L, view, options, support, fNumber, focalLengthMm, shown, vignetting, spectrum, updatePreferences } = model;
  const muted = mutedStyle(t);
  const target = shown?.tiltedScan?.target;
  return (
    <>
      <p style={muted}>
        {view === "zoom"
          ? msg("mtf.header.zoom")
          : headerLine(options, support.referenceWavelengthNm, fNumber, focalLengthMm, shown, vignetting)}
      </p>
      {support.tilt ? (
        <p style={muted}>
          {[mtfTiltLabel(support.tilt), target && mtfTargetLabel(target)].filter(Boolean).join(" · ")}
        </p>
      ) : model.preferences.targetMode === "scheimpflug" && L.perspectiveControl ? (
        <p style={muted}>{msg("mtf.target.coincide")}</p>
      ) : null}
      {support.shiftedSensor ? (
        <p style={muted}>
          {msg("mtf.centerline", {
            shift: `${support.shiftedSensor.shiftMm > 0 ? "+" : ""}${support.shiftedSensor.shiftMm}`,
          })}
        </p>
      ) : null}
      {view !== "zoom" && spectrum.note ? <p style={muted}>{mtfNoteText(spectrum.note)}</p> : null}
      {L.isFoldedOptics && support.available && (options.spectrum === "photopic" || options.spectrum === "cdf") ? (
        <p style={muted}>{msg("mtf.header.placement", { wavelength: support.referenceWavelengthNm })}</p>
      ) : null}
      {L.isFoldedOptics && shown?.focus ? <p style={muted}>{msg("mtf.header.shiftSign")}</p> : null}
      {view !== "zoom" ? (
        <ImagePlaneNote
          result={shown}
          simulated={L.sensorStackSimulation !== undefined}
          t={t}
          onUseAuto={() => updatePreferences({ focus: "auto" })}
        />
      ) : null}
    </>
  );
}

/** Progress, errors and the numerical-limits note for the main result, its comparison and any sweep. */
export function MtfStatus({ model, t, diagnosticToggle = true }: MtfSectionProps & { diagnosticToggle?: boolean }) {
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
  const compared = (text: string) => msg("mtf.progress.compared", { aperture: comparisonAperture, text });
  const comparedUnconverged =
    comparisonShown?.fields.filter((field) => field.status === "unconverged" && !field.partialConvergence).length ?? 0;
  // A partially converged field is counted apart, but its upper band is as unverified as an unconverged one.
  const unverified =
    unconvergedCount > 0 ||
    comparedUnconverged > 0 ||
    [shown, comparisonShown, ...model.sweepSamples.map((sample) => sample.result)].some((scan) =>
      scan?.fields.some((field) => field.partialConvergence),
    );
  // Fields count as unconverged until their last grid is in, so the counts wait for the finished result.
  const finished = !running && !comparison.running && !sweep.running;
  return (
    <>
      {isSweep ? (
        sweep.error ? (
          <p role="alert">
            {msg(view === "zoom" ? "mtf.progress.zoomError" : "mtf.progress.sweepError", {
              error: mtfErrorText(sweep.error),
            })}
          </p>
        ) : sweep.running ? (
          <MtfProgressStatus
            color={t.muted}
            text={
              sweep.phase?.kind === "waiting"
                ? msg("mtf.progress.waiting")
                : [
                    msg("mtf.progress.station", {
                      station: mtfSweepLabel(sweep.samples[sweep.index]),
                      index: sweep.index + 1,
                      count: sweep.samples.length,
                    }),
                    ...(sweep.phase ? [progressText(sweep.phase)] : []),
                  ].join(" · ")
            }
          />
        ) : view === "aperture" && !sweepReady && support.available && running && !error ? (
          <p role="status" style={muted}>
            {msg("mtf.progress.sweepWaiting")}
          </p>
        ) : null
      ) : null}
      {comparisonEnabled ? (
        comparisonJob && comparison.error ? (
          <p role="alert">{compared(mtfErrorText(comparison.error))}</p>
        ) : comparisonShown && !comparisonShown.support.available ? (
          <p role="status" style={muted}>
            {compared(mtfNotesText(comparisonShown.support.message))}
          </p>
        ) : comparison.running || !comparisonJob ? (
          <MtfProgressStatus
            color={t.muted}
            text={
              comparisonJob
                ? comparison.phase && comparison.phase.kind !== "geometry"
                  ? compared(progressText(comparison.phase))
                  : msg("mtf.progress.comparing", { aperture: comparisonAperture })
                : msg("mtf.progress.comparedWaiting", { aperture: comparisonAperture })
            }
          />
        ) : null
      ) : null}
      {view !== "zoom" && !support.available ? (
        <AnalysisEmptyState t={t}>
          <span role="status">{mtfNotesText(support.message)}</span>
          {/* A finite-only lens has no infinity to return to. */}
          {support.message.some(({ code }) => INFINITY_FOCUS_FIXES.has(code)) && !isFiniteOnlyFocus(model.L) ? (
            <InfinityFocusButton t={t} />
          ) : null}
        </AnalysisEmptyState>
      ) : view !== "zoom" && error ? (
        <p role="alert">{mtfErrorText(error)}</p>
      ) : !shown ? (
        <MtfProgressStatus color={t.muted} text={progressText(phase)} />
      ) : (
        <>
          {/* The row keeps its place between calculations, so the note and chart below do not move. */}
          {view !== "zoom" ? <MtfProgressStatus color={t.muted} text={running ? progressText(phase) : null} /> : null}
          {!displayStale ? (
            <div role="note" aria-label={msg("mtf.limits")} style={{ margin: "8px 0", color: t.value }}>
              <p>
                {sentences([
                  msg(support.tilt ? "mtf.target.verified" : "mtf.limits.normal"),
                  finished &&
                    unconvergedCount > 0 &&
                    msg(view === "zoom" ? "mtf.limits.sweep" : "mtf.limits.main", { count: unconvergedCount }),
                  finished &&
                    comparedUnconverged > 0 &&
                    msg("mtf.limits.compared", { aperture: comparisonAperture, count: comparedUnconverged }),
                  finished && unverified && msg("mtf.limits.meaning", { tolerance: formatMtfTolerance() }),
                ])}
              </p>
              {/* The comparison workspace offers one toggle for both lenses in its settings. */}
              {diagnosticToggle ? (
                <label style={{ cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={diagnostic}
                    onChange={(event) => setDiagnostic(event.target.checked)}
                  />
                  <span>{msg("mtf.limits.diagnostic")}</span>
                </label>
              ) : null}
            </div>
          ) : null}
          {displayStale ? <p role="status">{msg("mtf.progress.previous")}</p> : null}
        </>
      )}
    </>
  );
}

interface MtfModelActionsProps extends MtfSectionProps {
  /** One button with a menu, for a comparison column's header. */
  variant?: "row" | "menu";
  menuLabel?: string;
  /** False where the link to the shared settings is offered once for both lenses. */
  link?: boolean;
}

/** Copy and export for one lens's chart. */
export function MtfModelActions({ model, t, variant, menuLabel, link = true }: MtfModelActionsProps) {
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
    sweepPolicy,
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
      getMtfLink={link ? () => buildMtfLink(window.location.href, preferences) : undefined}
      chartRef={model.options.fieldMap ? undefined : chartRef}
      variant={variant}
      menuLabel={menuLabel}
      view={view}
      frequencyField={preferences.frequencyField}
      exportComparison={comparisonShown}
      getExportInfo={
        chartResult
          ? () =>
              buildMtfExportInfo({
                lens: L,
                result: chartResult,
                preferences,
                sweepSamples: isSweep ? sweepSamples : undefined,
                sweep: isSweep ? sweepPolicy : undefined,
                focalLengthMm: focalLengthMm ?? (request.dynamicEFL || L.EFL),
                fNumber,
                zoomT: preparedState.zoomT,
                focusT: view === "zoom" ? 0 : preparedState.focusT,
                spectrumNote: spectrum.note,
                diffractionUnavailable: model.diffractionUnavailable,
                limitations: model.warningLimitations.filter(
                  ({ kind }) => kind === "folded-model" || kind === "traced-scale",
                ),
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
  const mainLabel = fNumber ? msg("mtf.mainAt", { fNumber: formatFNumber(fNumber) }) : msg("mtf.mainAperture");
  return chartResult ? (
    <>
      {preferences.advanced && view !== "zoom" ? (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <FocusSearch
            result={chartResult}
            comparison={comparisonShown}
            comparisonFNumber={comparisonFNumber}
            mainLabel={mainLabel}
            t={t}
          />
          <ConjugateReadout
            L={L}
            request={request}
            options={options}
            result={chartResult}
            comparison={comparisonShown}
            comparisonFNumber={comparisonFNumber}
            mainLabel={msg("mtf.mainAperture")}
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
        mainLabel={mainLabel}
        diffractionLimit={preferences.diffractionLimit && model.options.method === "diffraction"}
        pixelPitchUm={view === "frequency" ? preferences.pixelPitchUm : null}
        advanced={preferences.advanced}
        view={view}
      />
      {view === "zoom" && preferences.advanced ? (
        <ul aria-label={msg("mtf.zoomLimitations")} style={{ color: t.muted, paddingLeft: 16 }}>
          {sweepSamples.map((sample) => (
            <li key={sample.zoomT}>
              {msg("mtfData.atStation", {
                station: `${sample.focalLengthMm} mm · f/${formatFNumber(sample.fNumber)}`,
                text:
                  sentences([
                    ...sample.limitations.map((limitation) => mtfLimitationText(limitation)),
                    ...sample.notes.map((note) => mtfNoteText(note)),
                    sample.error && mtfErrorText(sample.error),
                  ]) || msg(sample.result ? "mtf.zoomNoLimitations" : "mtf.zoomPending"),
              })}
            </li>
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
      <summary style={{ cursor: "pointer" }}>{msg("mtf.assumptions")}</summary>
      <p>{mtfNotesText(displaySupport.message)}</p>
      {displaySupport.tilt ? <p>{msg("mtf.target.help")}</p> : null}
      {displaySupport.conjugate && displaySupport.tilt?.mode !== "scheimpflug" ? (
        <p>
          <span>
            {msg(
              displaySupport.conjugate.distanceReference === "image-plane"
                ? "mtf.assumptions.fromImage"
                : "mtf.assumptions.fromSurface",
              { distance: displaySupport.conjugate.objectDistanceMm.toFixed(1) },
            )}
          </span>{" "}
          <span lang={ENGLISH_CONTENT_LANG}>{displaySupport.conjugate.source}</span>
        </p>
      ) : null}
      <ul>
        {displaySupport.limitations.map((note) => (
          <li key={note.code}>{mtfNoteText(note)}</li>
        ))}
      </ul>
      <p>
        {msg(displaySupport.shiftedSensor || displaySupport.fieldMap ? "mtf.physicalFocus" : "mtf.assumptions.focus")}
      </p>
    </details>
  );
}

/* Reasons an infinity-capable lens has no chart only because the focus slider is away from infinity. */
const INFINITY_FOCUS_FIXES: ReadonlySet<string> = new Set(["documented-station-required", "folded-finite-distance"]);

/**
 * Puts the focus slider back at infinity, where the chart is available: the lens's own slider, or the shared one in
 * comparison, which moves both lenses. Absent where the tab is shown without a viewer around it.
 */
function InfinityFocusButton({ t }: { t: Theme }) {
  const viewer = useContext(LensStateContext);
  const dispatch = useContext(LensDispatchContext);
  if (!viewer || !dispatch) return null;
  return (
    <button
      type="button"
      onClick={() => {
        dispatch({ type: viewer.state.lens.comparing ? SET_SHARED_FOCUS_T : SET_FOCUS_T, value: 0 });
        viewer.updateURLWithSliders();
      }}
      style={{
        display: "block",
        marginTop: 8,
        background: "none",
        border: `1px solid ${t.muted}`,
        color: t.value,
        font: "inherit",
        cursor: "pointer",
        padding: "3px 8px",
      }}
    >
      {msg("mtf.focusInfinity")}
    </button>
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
      ? [{ result: comparison, label: msg("mtf.compared", { fNumber: comparisonFNumber }), marked: comparisonFNumber }]
      : []),
  ];
  const finite = result.conjugate?.kind === "finite";
  const ratio = (m: number) => `1:${(1 / Math.abs(m)).toFixed(2)}`;
  const unavailable = msg("mtf.conjugate.unavailable");
  const rows = [
    [
      msg("mtf.conjugate.object"),
      ({ conjugate, tiltedScan }) =>
        tiltedScan
          ? mtfTargetLabel(tiltedScan.target)
          : conjugate?.kind === "infinity"
            ? msg("mtf.conjugate.atInfinity")
            : conjugate?.kind === "finite"
              ? msg(
                  conjugate.distanceReference === "image-plane"
                    ? "mtf.conjugate.fromImage"
                    : "mtf.conjugate.fromSurface",
                  { distance: conjugate.objectDistanceMm.toFixed(1) },
                )
              : unavailable,
    ],
    [
      msg("mtf.conjugate.aperture"),
      (r, marked) =>
        [
          marked
            ? msg("mtf.conjugate.marked", { fNumber: formatFNumber(marked) })
            : msg("mtf.conjugate.markedUnavailable"),
          r.workingFNumber === null
            ? msg(r.axialVignetting ? "mtf.conjugate.workingVignetted" : "mtf.conjugate.workingUnavailable")
            : msg("mtf.conjugate.working", { fNumber: formatFNumber(r.workingFNumber) }),
        ].join(" · "),
    ],
    [
      msg("mtf.conjugate.cutoff"),
      (r) => {
        const nm = r.support.spectralLines[0]?.wavelengthNm;
        return r.workingFNumber !== null && nm
          ? msg("mtf.conjugate.cutoffAt", {
              frequency: (1e6 / (nm * r.workingFNumber)).toFixed(1),
              wavelength: nm.toFixed(1),
            })
          : unavailable;
      },
    ],
    ...(finite
      ? ([
          [
            msg("mtf.conjugate.magnification"),
            ({ magnification: m }) =>
              m === null
                ? unavailable
                : m === 0
                  ? msg("mtf.conjugate.magnificationZero", { magnification: m.toFixed(4) })
                  : msg("mtf.conjugate.magnificationIs", { magnification: m.toFixed(4), ratio: ratio(m) }),
          ],
          [
            msg("mtf.conjugate.objectSide"),
            ({ magnification: m }) =>
              m === null
                ? unavailable
                : msg("mtf.conjugate.objectSideAre", {
                    image: frequencies.join(", "),
                    object: frequencies.map((f) => (Math.abs(m) * f).toFixed(2)).join(", "),
                  }),
          ],
        ] satisfies ReadonlyArray<[string, (r: MtfResult) => string]>)
      : []),
  ] satisfies ReadonlyArray<[string, (r: MtfResult, marked?: number) => string]>;
  const cell = { padding: "2px 6px", textAlign: "left" as const, fontWeight: "normal" as const };
  return (
    <section
      aria-label={msg("mtf.conjugate")}
      style={{ margin: "8px 0", fontSize: 11, color: t.muted, minWidth: 0, maxWidth: "100%" }}
    >
      <h4 style={{ margin: "0 0 4px", color: t.value, fontSize: 12 }}>{msg("mtf.conjugate")}</h4>
      {stale ? (
        <p>{msg("mtf.conjugate.updating")}</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ borderCollapse: "collapse" }}>
            <caption style={{ textAlign: "left", paddingBottom: 4 }}>{msg("mtf.conjugate.caption")}</caption>
            <thead>
              <tr>
                <th scope="col" style={cell}>
                  {msg("mtf.conjugate.state")}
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
          aria-label={msg("mtf.conjugate.stations")}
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
                title={msg(
                  station.distanceReference === "image-plane"
                    ? "mtf.conjugate.stationFromImage"
                    : "mtf.conjugate.stationFromSurface",
                  { distance, zoom: station.zoomT, source: station.source },
                )}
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
  const shift = (mm: number | null | undefined) => (mm == null ? "—" : mtfShiftLabel(mm, 4));
  const cell = { padding: "2px 6px", textAlign: "left" as const, fontWeight: "normal" as const };
  const rows = [
    [msg("mtf.focus.requested"), (focus) => (focus ? MTF_PLANE_LABEL[focus.requestedMode] : "—")],
    [msg("mtf.focus.applied"), (focus) => (focus ? MTF_PLANE_LABEL[focus.mode] : "—")],
    [msg("mtf.focus.appliedShift"), (focus) => shift(focus?.appliedShiftMm)],
    [msg("mtf.focus.bestShift"), (focus) => shift(focus?.bestAxialShiftMm)],
    [msg("mtf.focus.designScore"), (focus) => focus?.designScore?.toFixed(4) ?? "—"],
    [msg("mtf.focus.bestScore"), (focus) => focus?.bestScore?.toFixed(4) ?? "—"],
    [msg("mtf.focus.offset"), (focus) => shift(focus?.imagePlaneOffsetMm)],
    [
      msg("mtf.focus.consistency"),
      (focus) =>
        msg(
          focus?.imagePlaneOffsetMm == null
            ? "mtf.focus.notAssessed"
            : focus.imagePlaneInconsistent
              ? "mtf.focus.inconsistent"
              : "mtf.focus.consistent",
        ),
    ],
  ] satisfies ReadonlyArray<[string, (focus: MtfResult["focus"]) => string]>;
  return (
    <section
      aria-label={msg("mtf.focus")}
      style={{ margin: "8px 0", fontSize: 11, color: t.muted, minWidth: 0, maxWidth: "100%" }}
    >
      <h4 style={{ margin: "0 0 4px", color: t.value, fontSize: 12 }}>{msg("mtf.focus")}</h4>
      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse" }}>
          <caption style={{ textAlign: "left", paddingBottom: 4 }}>{msg("mtf.focus.caption")}</caption>
          <thead>
            <tr>
              <th scope="col" style={cell}>
                {msg("mtf.focus.diagnostic")}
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
  if (fNumber) parts.push(mtfVignettedLabel(`f/${formatFNumber(fNumber)}`, vignetting));
  if (focalLengthMm) parts.push(`${focalLengthMm.toFixed(1)} mm`);
  parts.push(METHOD_LABELS[options.method]);
  parts.push(
    options.spectrum === "single"
      ? `${options.wavelengthNm} nm`
      : options.spectrum === "reference"
        ? `${referenceWavelengthNm.toFixed(1)} nm`
        : msg(options.spectrum === "cdf" ? "mtf.header.cdf" : "mtf.header.photopic"),
  );
  parts.push(planeText(options, result));
  return parts.join(" · ");
}

/** Label the plane actually applied: auto may refocus a lens whose image plane is inconsistent. */
function planeText(options: MtfRequestOptions, result: MtfResult | null): string {
  const focus = result?.focus;
  if (!focus) return msg(options.focus === "best-axial" ? "mtf.header.best" : "mtf.header.design");
  const shift = mtfShiftLabel(focus.appliedShiftMm);
  if (focus.mode === "held") return msg("mtf.header.held", { shift });
  return focus.mode === "best-axial" ? msg("mtf.header.bestShift", { shift }) : msg("mtf.header.design");
}

/** Short visible phases keep line-by-line progress distinct from completed field counts. */
function progressText(phase: MtfProgress["phase"] | null): string {
  switch (phase?.kind) {
    case "waiting":
      return msg("mtf.progress.waiting");
    case "geometry":
      return msg("mtf.progress.geometry");
    case "focus":
      return msg("mtf.progress.focus");
    case "aperture":
      return msg("mtf.progress.aperture");
    case "field": {
      const values = { index: phase.fieldIndex, count: phase.fieldCount, cells: phase.gridSize };
      return phase.lineCount > 1
        ? msg("mtf.progress.fieldLine", { ...values, line: phase.lineIndex, lines: phase.lineCount })
        : msg("mtf.progress.field", values);
    }
    default:
      return msg("mtf.progress.background");
  }
}

interface MtfProgressStatusProps {
  /** Null between calculations: an empty row of the same height. */
  text: string | null;
  color: string;
}

/** Visible progress follows the worker; assistive announcements trail by at least three seconds. */
function MtfProgressStatus({ text, color }: MtfProgressStatusProps) {
  const [announcement, setAnnouncement] = useState({ text: "", at: Date.now() });
  useEffect(() => {
    if (text === null || text === announcement.text) return;
    const timer = setTimeout(
      () => setAnnouncement({ text, at: Date.now() }),
      Math.max(0, 3000 - (Date.now() - announcement.at)),
    );
    return () => clearTimeout(timer);
  }, [text, announcement]);
  if (text === null)
    return (
      <p aria-hidden="true" style={{ fontSize: 12, visibility: "hidden" }}>
        {"\u00a0"}
      </p>
    );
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
 * Explains an image plane that is off paraxial focus (see `mtfImagePlaneOffset`): one that contradicts its own
 * prescription, or simulated sensor glass that moved the focus. Spherical-aberration focus shift alone never shows it.
 */
function ImagePlaneNote({
  result,
  simulated,
  t,
  onUseAuto,
}: {
  result: MtfResult | null;
  simulated: boolean;
  t: Theme;
  onUseAuto: () => void;
}) {
  const focus = result?.focus;
  if (!focus?.imagePlaneInconsistent || focus.imagePlaneOffsetMm === null) return null;
  const offset = focus.imagePlaneOffsetMm;
  const shift = focus.appliedShiftMm;
  return (
    <p style={{ color: t.muted, margin: "4px 0" }}>
      <span>
        {simulated
          ? msg(offset > 0 ? "mtf.planeNote.simulatedFront" : "mtf.planeNote.simulatedBehind", {
              offset: Math.abs(offset).toFixed(2),
            })
          : msg(offset > 0 ? "mtf.planeNote.front" : "mtf.planeNote.behind", { offset: Math.abs(offset).toFixed(2) })}
      </span>{" "}
      {focus.mode === "best-axial" ? (
        <span>{msg("mtf.planeNote.best", { shift: mtfShiftLabel(shift) })}</span>
      ) : focus.mode === "held" && shift !== 0 ? (
        <span>{msg("mtf.planeNote.held", { shift: mtfShiftLabel(shift) })}</span>
      ) : (
        <span>
          <span>{msg("mtf.planeNote.outOfFocus")}</span>{" "}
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
            {msg("mtf.planeNote.refocus")}
          </button>
        </span>
      )}
    </p>
  );
}
