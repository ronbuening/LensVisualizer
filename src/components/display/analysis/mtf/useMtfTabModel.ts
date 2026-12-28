/**
 * useMtfTabModel — everything the MTF tab computes for one lens: resolved settings, worker results, sweeps,
 * data-warning state and the labels derived from them.
 *
 * The single-lens tab renders one model; the comparison workspace runs one per lens under one set of controls.
 */
import { useMemo, useRef, useState } from "react";
import type { RuntimeLens } from "../../../../types/optics.js";
import type { MtfMapShiftSide, MtfNote, MtfRequestOptions, MtfResult } from "../../../../types/mtf.js";
import { msg } from "../../../../i18n/viewerMsg.js";
import { createAnalysisRequest } from "../../../../optics/analysis.js";
import type { AnalysisComputationContext, AnalysisRequest } from "../../../../optics/analysis.js";
import type { PreparedOpticalState } from "../../../../optics/types.js";
import {
  assessMtfDataLimitations,
  assessMtfSupport,
  resolveMtfMethod,
  resolveMtfSpectrum,
} from "../../../../optics/mtf.js";
import { isFiniteOnlyFocus } from "../../../../optics/optics.js";
import { useMtfSweep } from "../../../hooks/useMtfApertureSweep.js";
import { useMtfComputation } from "../../../hooks/useMtfComputation.js";
import { useMtfDataWarning } from "../../../hooks/useMtfDataWarning.js";
import { useSharedMtfPreferences } from "../../../../utils/state/useSharedMtfPreferences.js";
import {
  resolveMtfPreferences,
  type MtfComparisonFNumber,
  type MtfPreferences,
} from "../../../../utils/state/mtfPreferences.js";
import {
  mtfApertureRequests,
  mtfZoomRequests,
  mtfComparisonFNumbers,
  mtfRequestAtAperture,
} from "./mtfApertureSweep.js";
import {
  mtfSweepCaption,
  mtfSweepFields,
  mtfSweepLabel,
  mtfVignettedLabel,
  type MtfSweepPolicy,
} from "./mtfPresentation.js";

/** Options two lenses must agree on before one control row can drive both. */
export interface MtfSharedOptions {
  zoomSweepAvailable: boolean;
  comparisonFNumbers: readonly MtfComparisonFNumber[];
  diffractionUnavailable?: MtfNote | null;
}

export interface MtfTabModelInput {
  L: RuntimeLens;
  preparedState: PreparedOpticalState;
  analysisContext?: AnalysisComputationContext;
  currentEPSD: number;
  currentPhysStopSD: number;
  /** Marked f-number and current focal length, for the chart header. */
  fNumber?: number;
  focalLengthMm?: number;
  movementActive?: boolean;
  fieldMap?: boolean;
  /** Frame side the field map's shift acts along; the short side when omitted. */
  mapShiftSide?: MtfMapShiftSide;
  /** Comparison workspace: the options both lenses can honour, in place of this lens's own. */
  shared?: MtfSharedOptions;
  /** False while a guard replaces this lens's tab; nothing is requested from the worker. */
  enabled?: boolean;
}

export type MtfTabModel = ReturnType<typeof useMtfTabModel>;

/**
 * Evenly spaced fractions of the reference image height.
 *
 * @param stepPercent - spacing in percent
 * @param signed - include the upper half of a shifted sensor scan
 * @returns fractions through 1 inclusive
 */
export function mtfFieldFractions(stepPercent: number, signed = false): number[] {
  const count = Math.round(100 / stepPercent);
  const start = signed ? -count : 0;
  return Array.from({ length: count - start + 1 }, (_, i) => (start + i) / count);
}

/**
 * The zoom sweep and comparison f-numbers every listed lens supports.
 *
 * @param lenses - each lens with its marked f-number and normalized zoom position
 * @returns options for one control row over all of them
 */
export function mtfSharedOptions(
  lenses: ReadonlyArray<{ L: RuntimeLens; fNumber?: number; zoomT: number }>,
): MtfSharedOptions {
  const stops = lenses.map(({ L, fNumber, zoomT }) => mtfComparisonFNumbers(fNumber, L, zoomT));
  return {
    zoomSweepAvailable: lenses.every(({ L }) => L.isZoom && !isFiniteOnlyFocus(L)),
    comparisonFNumbers: (stops[0] ?? []).filter((stop) => stops.every((list) => list.includes(stop))),
  };
}

/**
 * The charted MTF request's spectrum, options and support, from the reader's stored settings.
 *
 * The MTF tab and field map share these settings. Under shift the chart scans the sensor
 * centreline, while both maps need a radial profile out to the farthest corner.
 *
 * @param preparedState - prepared lens state of the request
 * @param request - analysis snapshot the options belong to
 * @param preferences - resolved MTF settings
 * @param settings - map geometry, movement fallback for requests without a pose, and shared method constraint
 * @returns resolved spectrum, worker options and whether the state can be charted
 */
export function useMtfChartRequest(
  preparedState: PreparedOpticalState,
  request: AnalysisRequest,
  preferences: MtfPreferences,
  {
    movementActive = false,
    comparisonDiffractionUnavailable,
    fieldMap = false,
    mapShiftSide = "short",
  }: {
    movementActive?: boolean;
    comparisonDiffractionUnavailable?: MtfNote | null;
    fieldMap?: boolean;
    mapShiftSide?: MtfMapShiftSide;
  } = {},
) {
  const spectrum = useMemo(
    () => resolveMtfSpectrum(preparedState, preferences.spectrum, preferences.wavelengthNm),
    [preparedState, preferences.spectrum, preferences.wavelengthNm],
  );
  const tilted = !!request.pose?.movement.tiltDeg;
  const resolved = resolveMtfMethod(preparedState, preferences.method, tilted);
  const diffractionUnavailable = comparisonDiffractionUnavailable ?? resolved.diffractionUnavailable;
  const method = diffractionUnavailable ? "geometric" : resolved.method;
  const options: MtfRequestOptions = useMemo(
    () => ({
      method,
      ...(spectrum.spectrum === "single"
        ? { spectrum: "single" as const, wavelengthNm: preferences.wavelengthNm }
        : { spectrum: spectrum.spectrum }),
      ...(tilted
        ? { targetMode: preferences.targetMode, sampleTargetBoundary: preferences.targetMode === "scheimpflug" }
        : {}),
      focus: preferences.focus,
      maxGridSize: preferences.maxGridSize,
      ...(fieldMap ? { fieldMap: true, ...(mapShiftSide === "long" ? { mapShiftSide } : {}) } : {}),
      fieldFractions: mtfFieldFractions(preferences.fieldStepPercent, request.pose?.active && !fieldMap),
      movementActive: request.pose?.active ?? movementActive,
    }),
    [
      method,
      tilted,
      preferences.targetMode,
      preferences.focus,
      preferences.maxGridSize,
      preferences.fieldStepPercent,
      spectrum.spectrum,
      preferences.wavelengthNm,
      movementActive,
      request.pose?.active,
      fieldMap,
      mapShiftSide,
    ],
  );
  const support = useMemo(() => assessMtfSupport(request, options), [request, options]);
  return { spectrum, options, support, diffractionUnavailable };
}

/**
 * @param input - one lens's prepared state, aperture and optional comparison-wide options
 * @returns the lens's MTF results and every value the tab's sections render
 */
export default function useMtfTabModel({
  L,
  preparedState,
  currentEPSD,
  currentPhysStopSD,
  analysisContext,
  fNumber,
  focalLengthMm,
  movementActive = false,
  fieldMap = false,
  mapShiftSide,
  shared,
  enabled = true,
}: MtfTabModelInput) {
  const [storedPreferences, updatePreferences, sharedSettings, restoreStoredSettings] = useSharedMtfPreferences();
  const zoomSweepAvailable = shared?.zoomSweepAvailable ?? (L.isZoom && !isFiniteOnlyFocus(L));
  const preferences = resolveMtfPreferences(storedPreferences, zoomSweepAvailable);
  const chartRef = useRef<HTMLElement>(null);
  const view = preferences.view;
  const isSweep = view === "aperture" || view === "zoom";
  const request = useMemo(
    () =>
      analysisContext?.request ??
      createAnalysisRequest({
        preparedState,
        dynamicEFL: focalLengthMm ?? 0,
        currentEPSD,
        currentPhysStopSD,
      }),
    [analysisContext, preparedState, focalLengthMm, currentEPSD, currentPhysStopSD],
  );
  const { spectrum, options, support, diffractionUnavailable } = useMtfChartRequest(
    preparedState,
    request,
    preferences,
    {
      movementActive,
      comparisonDiffractionUnavailable: shared?.diffractionUnavailable,
      fieldMap: fieldMap && view === "field" && !request.pose?.movement.tiltDeg,
      mapShiftSide,
    },
  );
  const comparisonFNumbers = shared?.comparisonFNumbers ?? mtfComparisonFNumbers(fNumber, L, preparedState.zoomT);
  const comparisonFNumber = preferences.comparisonFNumber;
  const comparisonAvailable = comparisonFNumbers.includes(comparisonFNumber);
  const comparisonAperture = `f/${comparisonFNumber}`;
  const comparisonEnabled = !isSweep && comparisonAvailable && preferences.compareF8;
  const comparisonPolicy =
    view === "zoom"
      ? `zoom/${preferences.frequencyField}`
      : view === "aperture"
        ? `aperture/${preferences.comparisonFocus}/${preferences.frequencyField}`
        : comparisonEnabled
          ? `${preferences.comparisonFocus}/${comparisonFNumber}`
          : null;
  // Disclosure belongs to these controls, not to a later lens, aperture or spectrum.
  const [presentation, setPresentation] = useState({ request, options, comparisonPolicy, diagnostic: false });
  if (
    presentation.request !== request ||
    presentation.options !== options ||
    presentation.comparisonPolicy !== comparisonPolicy
  ) {
    setPresentation({ request, options, comparisonPolicy, diagnostic: false });
  }
  const diagnostic =
    presentation.request === request &&
    presentation.options === options &&
    presentation.comparisonPolicy === comparisonPolicy &&
    presentation.diagnostic;
  const job = enabled && support.available && view !== "zoom" ? request : null;
  const { result, stale, running, error, phase } = useMtfComputation(L, job, options);
  // Never place a stale centerline or map on the current sensor frame.
  const matchesFrame = (data: MtfResult | null) =>
    data?.support.tilt?.mode === support.tilt?.mode &&
    data?.support.tilt?.tiltDeg === support.tilt?.tiltDeg &&
    data?.support.tilt?.pivotOffsetMm === support.tilt?.pivotOffsetMm &&
    data?.support.shiftedSensor?.shiftMm === support.shiftedSensor?.shiftMm &&
    data?.support.fieldMap?.shiftMm === support.fieldMap?.shiftMm &&
    data?.support.fieldMap?.shiftSide === support.fieldMap?.shiftSide;
  const mainShown =
    support.available && matchesFrame(result) && !((support.fieldMap || support.tilt) && stale) ? result : null;
  const dataLimitations = useMemo(
    () =>
      assessMtfDataLimitations(preparedState, {
        preferredSpectrum: preferences.spectrum,
        wavelengthNm: preferences.wavelengthNm,
        spectrum: spectrum.spectrum,
        referenceWavelengthNm: support.referenceWavelengthNm,
        result: mainShown,
        fieldFractions: options.fieldFractions,
      }),
    [
      preparedState,
      preferences.spectrum,
      preferences.wavelengthNm,
      spectrum.spectrum,
      support.referenceWavelengthNm,
      mainShown,
      options.fieldFractions,
    ],
  );
  const holdComparison = preferences.comparisonFocus === "hold";
  const mainShift = !stale ? mainShown?.focus?.appliedShiftMm : undefined;
  // The main scan owns any extra positions near infinity. Compare exactly those
  // sensor heights even if the second aperture's focus moves its own boundary.
  const targetFields = options.sampleTargetBoundary ? mainShown?.fields.map((f) => f.fieldFraction).join(",") : null;
  const comparisonOptions = useMemo(() => {
    const sampling = options.sampleTargetBoundary
      ? {
          ...options,
          sampleTargetBoundary: false,
          fieldFractions: targetFields ? targetFields.split(",").map(Number) : options.fieldFractions,
        }
      : options;
    return holdComparison && mainShift !== undefined ? { ...sampling, heldFocusShiftMm: mainShift } : sampling;
  }, [options, holdComparison, mainShift, targetFields]);
  const comparisonJob = useMemo(() => {
    if (
      !job ||
      !comparisonEnabled ||
      targetFields === undefined ||
      (holdComparison && mainShift === undefined) ||
      !(job.aperture.stopSemiDiameterMm > 0)
    )
      return null;
    return mtfRequestAtAperture(L, job, comparisonFNumber);
  }, [job, comparisonEnabled, comparisonFNumber, holdComparison, mainShift, L, targetFields]);
  const sweepFieldKey = mtfSweepFields(mainShown, preferences.frequencyField).join(",");
  const sweepOptions = useMemo(
    () => ({ ...comparisonOptions, fieldFractions: sweepFieldKey.split(",").map(Number) }),
    [comparisonOptions, sweepFieldKey],
  );
  // The overview's outermost available field is final only after the charted request completes.
  const sweepReady =
    !stale &&
    mainShown &&
    (typeof preferences.frequencyField === "number" || !running) &&
    (!holdComparison || mainShift !== undefined);
  const zoomRequests = useMemo(
    () => (view === "zoom" && enabled ? mtfZoomRequests(L, request) : []),
    [L, request, view, enabled],
  );
  const sweepRequests =
    view === "zoom"
      ? zoomRequests.map((sample) => ({
          ...sample,
          edgeOverview: preferences.frequencyField === "overview",
          sweep: { candidates: options.fieldFractions!, field: preferences.frequencyField },
        }))
      : view === "aperture" && sweepReady && job
        ? mtfApertureRequests(L, job, fNumber)
        : [];
  const sweep = useMtfSweep(
    L,
    sweepRequests,
    view === "zoom" ? options : sweepOptions,
    JSON.stringify({
      preferences,
      zoomT: preparedState.zoomT,
      focusT: preparedState.focusT,
      aperture: request.aperture,
    }),
  );
  const assessedSweepSamples = sweep.samples.map((sample, index) => {
    const station = sweepRequests[index];
    const resolved = resolveMtfSpectrum(
      station.request.preparedGeometry,
      preferences.spectrum,
      preferences.wavelengthNm,
    );
    const stationSupport = assessMtfSupport(station.request, {
      ...options,
      spectrum: resolved.spectrum,
      wavelengthNm: preferences.wavelengthNm,
    });
    const limitations = assessMtfDataLimitations(station.request.preparedGeometry, {
      preferredSpectrum: preferences.spectrum,
      wavelengthNm: preferences.wavelengthNm,
      spectrum: resolved.spectrum,
      referenceWavelengthNm: stationSupport.referenceWavelengthNm,
      result: sample.result,
      fieldFractions: options.fieldFractions,
    });
    return {
      ...sample,
      stationFieldReference:
        view === "zoom" &&
        (sample.result?.geometry
          ? sample.result.geometry.basis === "modeled-edge"
          : !(L.source.catalog.imageCircleMm || L.source.catalog.imageFormat || L.imageSurface?.fieldExtentMm)),
      limitations,
      notes: distinctNotes([
        ...(!stationSupport.available ? stationSupport.message : []),
        ...(sample.result && !sample.result.support.available ? sample.result.support.message : []),
        ...(resolved.note ? [resolved.note] : []),
      ]),
    };
  });
  const warningLimitations = isSweep
    ? assessedSweepSamples.flatMap((sample) =>
        sample.limitations.map((limitation) => ({ ...limitation, station: mtfSweepLabel(sample) })),
      )
    : dataLimitations;
  const [warningAcknowledged, acknowledgeWarning, dismissedKinds] = useMtfDataWarning(L.source.key, warningLimitations);
  // Remove undisclosed results before passing samples to any display or export consumer.
  const sweepSamples = assessedSweepSamples.map((sample) => {
    const blocked = sample.limitations.some(({ kind, blocking }) => blocking && !dismissedKinds.has(kind));
    return blocked ? { ...sample, blocked, result: null, edge: undefined } : sample;
  });
  const disclosedSweepResult =
    sweepSamples.find((sample) => sample.result?.support.available)?.result ??
    sweepSamples.find((sample) => sample.result)?.result;
  const emptySweepResult: MtfResult | null =
    sweepSamples.length || mainShown
      ? {
          method: options.method,
          spectrum: spectrum.spectrum,
          support,
          frequenciesPerMm: [...preferences.frequencies],
          fields: [],
          geometry: null,
          focus: null,
          conjugate: null,
          workingFNumber: null,
          magnification: null,
          axialVignetting: null,
        }
      : null;
  const mainDataBlocked = dataLimitations.some(({ kind, blocking }) => blocking && !dismissedKinds.has(kind));
  const shown =
    view === "zoom"
      ? (disclosedSweepResult ?? emptySweepResult)
      : view === "aperture" && mainDataBlocked
        ? emptySweepResult
        : mainShown;
  const stationFieldReference = assessedSweepSamples.some((sample) => sample.stationFieldReference);
  const displayStale = view === "zoom" ? false : stale;
  const displaySupport = view === "zoom" ? (shown?.support ?? support) : support;
  const displayFields =
    view === "zoom"
      ? typeof preferences.frequencyField === "number"
        ? [preferences.frequencyField]
        : [0, 0.5, 1]
      : sweepOptions.fieldFractions;
  const sweepPolicy: MtfSweepPolicy =
    view === "zoom"
      ? { view, focus: preferences.focus, ownField: stationFieldReference }
      : { view: "aperture", held: holdComparison };
  const sweepCaption = mtfSweepCaption(sweepPolicy);
  const comparison = useMtfComputation(L, comparisonJob, comparisonOptions, "comparison");
  const comparisonShown =
    comparisonJob && !comparison.stale && !stale && matchesFrame(comparison.result) ? comparison.result : null;
  // A result kept from an earlier request says nothing about the label on screen.
  const vignettingOf = (result: MtfResult | null, superseded: boolean) =>
    superseded ? null : (result?.axialVignetting ?? null);
  const comparisonLabel = mtfVignettedLabel(
    comparedApertureLabel(comparisonAperture, comparisonShown, mainShift),
    vignettingOf(comparisonShown, false),
  );
  const comparisonValues = comparisonShown?.fields.some((field) => field.sagittal.length && field.tangential.length)
    ? comparisonShown
    : null;
  const unconvergedCount = (
    view === "zoom" ? sweepSamples.flatMap((sample) => sample.result?.fields ?? []) : (shown?.fields ?? [])
  ).filter((field) => field.status === "unconverged" && !field.partialConvergence).length;
  const chartResult = shown && (view === "zoom" || (support.available && !error)) ? shown : null;
  const warningBlocked = !isSweep && !warningAcknowledged && dataLimitations.some(({ blocking }) => blocking);
  const hasSweepResult = sweep.samples.some((sample) => sample.result !== null);
  const dataDisabledReason =
    !chartResult || (isSweep && !hasSweepResult)
      ? msg("mtf.noResult")
      : displayStale
        ? msg("mtf.updating")
        : warningBlocked
          ? msg("mtf.acknowledgeFirst")
          : undefined;

  return {
    L,
    preparedState,
    fNumber,
    focalLengthMm,
    preferences,
    updatePreferences,
    sharedSettings,
    comparisonWorkspace: shared !== undefined,
    restoreStoredSettings,
    zoomSweepAvailable,
    chartRef,
    view,
    isSweep,
    request,
    spectrum,
    options,
    support,
    diffractionUnavailable,
    comparisonFNumbers,
    comparisonFNumber,
    comparisonAperture,
    comparisonEnabled,
    diagnostic,
    setDiagnostic: (next: boolean) => setPresentation({ request, options, comparisonPolicy, diagnostic: next }),
    stale,
    running,
    /** True while any of this lens's results is being recalculated (see `HeldHeight`). */
    busy: running || stale || comparison.running || sweep.running,
    error,
    phase,
    sweep,
    sweepReady,
    sweepSamples,
    sweepPolicy,
    sweepCaption,
    shown,
    vignetting: vignettingOf(shown, stale),
    displayStale,
    displaySupport,
    displayFields,
    comparison,
    comparisonJob,
    comparisonShown,
    comparisonLabel,
    comparisonValues,
    unconvergedCount,
    chartResult,
    warningLimitations,
    warningAcknowledged,
    acknowledgeWarning,
    warningBlocked,
    dataDisabledReason,
  };
}

/** Label the comparison curve with its applied plane, including the focus change relative to the main aperture. */
function comparedApertureLabel(aperture: string, result: MtfResult | null, mainShift: number | undefined): string {
  const focus = result?.focus;
  if (!focus) return aperture;
  const microns = (mm: number) => `${mm >= 0 ? "+" : "−"}${Math.abs(mm * 1000).toFixed(0)} µm`;
  const shift = microns(focus.appliedShiftMm);
  if (focus.mode === "held") return msg("mtf.compared.held", { aperture, shift });
  if (focus.mode !== "best-axial") return msg("mtf.compared.design", { aperture });
  return mainShift === undefined
    ? msg("mtf.compared.best", { aperture, shift })
    : msg("mtf.compared.bestChange", { aperture, shift, change: microns(focus.appliedShiftMm - mainShift) });
}

/** Keep the first of each distinct note, as stations and results repeat them. */
function distinctNotes(notes: readonly MtfNote[]): MtfNote[] {
  return [...new Map(notes.map((note) => [JSON.stringify(note), note])).values()];
}
