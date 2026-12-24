/**
 * DiagramControls — Zoom, focus, and aperture slider controls for the
 * lens diagram. Extracted from LensDiagramPanel for separation of concerns.
 *
 * In patent-positions mode the zoom and focus tracks become station buttons that land only on source-published
 * stations, the aperture is held wide open, and aberration control is held at neutral. Shift and tilt stay live:
 * they move the whole lens without changing the prescription.
 */

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import {
  eflAtZoomClamped as eflAtZoom,
  focusLabelDistanceM,
  formatDist,
  formatFNumber,
  marketedApertureNote,
  marketedCloseFocusNote,
  maxFstopAtZoom,
  showsParaxialWorkingFNumber,
} from "../../optics/optics.js";
import type { MarketedEnds, ParaxialWorkingFNumberResult } from "../../optics/optics.js";
import { fisheyeProjectionFocalLengthAtZoom, isFisheyeProjection } from "../../optics/projection.js";
import {
  closeFocusAtZoom,
  isFiniteOnlyFocus,
  isFixedFocus,
  remapFocusAcrossZoom,
  remapFocusDistance,
} from "../../optics/optics.js";
import { getGroupMovementAvailability } from "../../optics/analysis.js";
import { isMovementAxisEnabled, perspectiveControlSteps } from "../../optics/perspective.js";
import { publishedFocusStations, publishedZoomStations } from "../../optics/publishedStations.js";
import { snapToZeroStop } from "../../utils/style/sliderStops.js";
import {
  focusStationOptions,
  focusTAfterZoomStep,
  patentStationNotes,
  resolvePatentStation,
  zoomStationOptions,
} from "./patentStations.js";
import SliderControl from "./SliderControl.js";
import { formatParaxialWorkingFNumber } from "./paraxialWorkingText.js";
import SliderResetButton from "./SliderResetButton.js";
import StationStepper from "./StationStepper.js";
import type { InteractionSignal } from "../hooks/useInteractionSignal.js";
import type { RuntimeLens } from "../../types/optics.js";
import type { Theme } from "../../types/theme.js";
import type { GroupMovementMode } from "../../types/groupMovement.js";
import { textRun } from "../../utils/text.js";
import { msg } from "../../i18n/viewerMsg.js";
import { ENGLISH_CONTENT_LANG } from "../../i18n/pageLocale.js";

interface VarReadout {
  label: string;
  val: string;
}

interface DiagramControlsProps extends Omit<InteractionSignal, "interacting"> {
  L: RuntimeLens;
  t: Theme;
  compact: boolean;
  useSideLayout: boolean;
  zoomT: number;
  onZoomChange?: (value: number, focusT?: number) => void;
  aberrationT: number;
  onAberrationChange?: (value: number) => void;
  focusT: number;
  onFocusChange?: (value: number) => void;
  shiftMm: number;
  tiltDeg: number;
  onShiftChange?: (value: number) => void;
  onTiltChange?: (value: number) => void;
  focusExpanded: boolean;
  onFocusExpandedChange?: (value: boolean) => void;
  varReadouts: VarReadout[];
  aberrationReadouts: VarReadout[];
  stopdownT: number;
  onStopdownChange?: (value: number) => void;
  fNumber: number;
  currentFOPEN: number;
  currentPhysStopSD: number;
  baseEPSD: number;
  dynamicEFL: number;
  paraxialWorkingFNum: ParaxialWorkingFNumberResult;
  showEffectiveFocalLength: boolean;
  onToggleEffectiveFocalLength?: () => void;
  showEffectiveAperture: boolean;
  onToggleEffectiveAperture?: () => void;
  apertureExpanded: boolean;
  onApertureExpandedChange?: (value: boolean) => void;
  onSliderPointerUp?: () => void;
  onOpenGroupMovement?: (mode: GroupMovementMode) => void;
  /** Step zoom and focus through source-published stations; `zoomT` / `focusT` are then expected on a station. */
  patentPositions?: boolean;
  /** Receives canonical station coordinates: zoomT [0, 1], focusT [0 = infinity, 1 = close focus]. */
  onPatentStationChange?: (zoomT: number, focusT: number) => void;
}

const EMPTY_READOUTS: VarReadout[] = [];

/* Computation returns a new list even when every printed gap is unchanged. Preserve the row's identity in that case. */
function useStableReadouts(readouts: VarReadout[]) {
  const previous = useRef(readouts);
  if (
    previous.current.length !== readouts.length ||
    readouts.some(({ label, val }, i) => label !== previous.current[i].label || val !== previous.current[i].val)
  ) {
    previous.current = readouts;
  }
  return previous.current;
}

function signed(value: number, digits: number, unit: string) {
  return `${value > 0 ? "+" : ""}${value.toFixed(digits)}${unit}`;
}

/** Joins a figure to its unit with a no-break space, so a wrapped note never splits "23 cm". */
function unbroken(figure: string) {
  return figure.replace(" ", "\u00a0");
}

/** The maker's figure in words, or no note where there is none to name. */
function marketedNote(figure: string | MarketedEnds) {
  if (typeof figure !== "string")
    return msg("viewer.marketedEnds", { wide: unbroken(figure.wide), tele: unbroken(figure.tele) });
  return figure && msg("viewer.marketed", { value: unbroken(figure) });
}

const MOTION_CHART_LABEL: Record<GroupMovementMode, string> = {
  focus: msg("viewer.motion.focus"),
  zoom: msg("viewer.motion.zoom"),
  combined: msg("viewer.motion.combined"),
};

/** Shown on the locked aperture control; "this position's" because some wide-open values are not patent-printed. */
const APERTURE_LOCK_REASON = msg("viewer.aperture.locked");
const ABERRATION_LOCK_REASON = msg("viewer.aberration.locked");

export default function DiagramControls({
  L,
  t,
  compact,
  useSideLayout,
  zoomT,
  onZoomChange,
  aberrationT,
  onAberrationChange,
  focusT,
  onFocusChange,
  shiftMm,
  tiltDeg,
  onShiftChange,
  onTiltChange,
  focusExpanded,
  onFocusExpandedChange,
  varReadouts: focusGapReadouts,
  aberrationReadouts: aberrationGapReadouts,
  stopdownT,
  onStopdownChange,
  fNumber,
  currentFOPEN,
  currentPhysStopSD,
  baseEPSD,
  dynamicEFL,
  paraxialWorkingFNum,
  showEffectiveFocalLength,
  onToggleEffectiveFocalLength,
  showEffectiveAperture,
  onToggleEffectiveAperture,
  apertureExpanded,
  onApertureExpandedChange,
  onSliderPointerUp,
  beginInteraction,
  endInteraction,
  onChangeActivity,
  onOpenGroupMovement,
  patentPositions: requestedPatentPositions = false,
  onPatentStationChange,
}: DiagramControlsProps) {
  const pcSteps = useMemo(() => (L.perspectiveControl ? perspectiveControlSteps(L.perspectiveControl) : null), [L]);
  const shiftEnabled = L.perspectiveControl ? isMovementAxisEnabled(L.perspectiveControl.shiftRangeMm) : false;
  const tiltEnabled = L.perspectiveControl ? isMovementAxisEnabled(L.perspectiveControl.tiltRangeDeg) : false;
  const groupMovementAvailability = useMemo(() => getGroupMovementAvailability(L), [L]);
  const fixedFocus = isFixedFocus(L);
  const focusEnabled = !fixedFocus && (isFiniteOnlyFocus(L) || groupMovementAvailability.focus);

  /* Zoom preserves the current focus distance. Read the committed position at input time so a focus change
     need not redraw the zoom control just to replace its event handler. */
  const position = useRef({ focusT, zoomT });
  useLayoutEffect(() => {
    position.current = { focusT, zoomT };
  }, [focusT, zoomT]);

  /* Hiding the controls during a pointer press removes the target that would normally release the drag. */
  useEffect(() => endInteraction, [endInteraction]);

  const handlePointerUp = useCallback(() => {
    endInteraction();
    onSliderPointerUp?.();
  }, [endInteraction, onSliderPointerUp]);

  const sliderProps = useMemo(
    () => ({
      t,
      compact,
      useSideLayout,
      onPointerDown: beginInteraction,
      onPointerUp: handlePointerUp,
    }),
    [t, compact, useSideLayout, beginInteraction, handlePointerUp],
  );

  const handleZoomChange = useCallback(
    (v: number) => {
      onChangeActivity();
      const { focusT, zoomT } = position.current;
      onZoomChange?.(
        v,
        isFiniteOnlyFocus(L)
          ? remapFocusAcrossZoom(focusT, L, zoomT, v)
          : groupMovementAvailability.focus
            ? remapFocusDistance(focusT, closeFocusAtZoom(zoomT, L), closeFocusAtZoom(v, L))
            : 0,
      );
    },
    [onChangeActivity, onZoomChange, groupMovementAvailability.focus, L],
  );

  const handleFocusChange = useCallback(
    (v: number) => {
      onChangeActivity();
      onFocusChange?.(v);
    },
    [onChangeActivity, onFocusChange],
  );

  const handleAberrationChange = useCallback(
    (v: number) => {
      onChangeActivity();
      onAberrationChange?.(v);
    },
    [onChangeActivity, onAberrationChange],
  );

  const handleStopdownChange = useCallback(
    (v: number) => {
      onChangeActivity();
      onStopdownChange?.(v);
    },
    [onChangeActivity, onStopdownChange],
  );

  const handleShiftChange = useCallback(
    (v: number) => {
      onChangeActivity();
      onShiftChange?.(pcSteps ? snapToZeroStop(v, pcSteps.shiftStepMm) : v);
    },
    [onChangeActivity, onShiftChange, pcSteps],
  );

  const handleTiltChange = useCallback(
    (v: number) => {
      onChangeActivity();
      onTiltChange?.(pcSteps ? snapToZeroStop(v, pcSteps.tiltStepDeg) : v);
    },
    [onChangeActivity, onTiltChange, pcSteps],
  );

  const handleShiftReset = useCallback(() => {
    handleShiftChange(0);
    handlePointerUp();
  }, [handlePointerUp, handleShiftChange]);

  const handleTiltReset = useCallback(() => {
    handleTiltChange(0);
    handlePointerUp();
  }, [handlePointerUp, handleTiltChange]);

  /* ── Patent-positions mode ──
   * A step is one discrete render, so it skips the drag-interaction signal and flushes the URL directly, as the
   * f-stop shortcuts do. */
  const station = useMemo(
    () => (requestedPatentPositions ? resolvePatentStation(L, zoomT, focusT) : null),
    [requestedPatentPositions, L, zoomT, focusT],
  );
  const patentPositions = requestedPatentPositions && (!isFiniteOnlyFocus(L) || station !== null);
  const zoomStations = useMemo(() => (patentPositions ? zoomStationOptions(L) : []), [patentPositions, L]);
  const focusStations = useMemo(
    () => (station ? focusStationOptions(L, station.zoomIndex, station.zoomT) : []),
    [station, L],
  );
  const stationNotes = useMemo(
    () => (requestedPatentPositions ? patentStationNotes(L, station?.zoomIndex) : {}),
    [requestedPatentPositions, station, L],
  );

  const handleZoomStation = useCallback(
    (zoomIndex: number) => {
      const target = publishedZoomStations(L).find((entry) => entry.index === zoomIndex);
      if (!target || !station) return;
      const targetFocusT = focusTAfterZoomStep(L, zoomIndex, station.focusT);
      if (targetFocusT === null) return;
      onPatentStationChange?.(target.zoomT, targetFocusT);
      onSliderPointerUp?.();
    },
    [L, station, onPatentStationChange, onSliderPointerUp],
  );

  const handleFocusStation = useCallback(
    (focusIndex: number) => {
      if (!station) return;
      const target = publishedFocusStations(L, station.zoomIndex).find((entry) => entry.index === focusIndex);
      if (!target) return;
      onPatentStationChange?.(station.zoomT, target.focusT);
      onSliderPointerUp?.();
    },
    [L, station, onPatentStationChange, onSliderPointerUp],
  );

  const infinityEFL = L.isZoom ? eflAtZoom(zoomT, L) : L.EFL;
  const projection = L.projection ?? { kind: "rectilinear" };
  const isFisheye = isFisheyeProjection(projection);
  const apertureReferenceLabel = isFisheye ? msg("viewer.projectionFocal") : "EFL";
  const apertureReferenceValue = fisheyeProjectionFocalLengthAtZoom(projection, zoomT) ?? dynamicEFL;
  const eflChanged = Math.abs(dynamicEFL - infinityEFL) > 0.1;
  const paraxialWorkingNote =
    showEffectiveAperture && showsParaxialWorkingFNumber(paraxialWorkingFNum, fNumber)
      ? ` (${msg("viewer.aperture.working", { value: formatParaxialWorkingFNumber(paraxialWorkingFNum) })})`
      : "";
  const currentMaxFstop = maxFstopAtZoom(zoomT, L);
  const availableFStops = useMemo(
    () => [currentFOPEN, ...L.fstopSeries.filter((value) => value > currentFOPEN + 0.001 && value <= currentMaxFstop)],
    [L, currentFOPEN, currentMaxFstop],
  );
  const hasApertureRange = currentMaxFstop > currentFOPEN + 0.15;
  const showApertureControl = hasApertureRange || availableFStops.length > 1;
  const varReadouts = useStableReadouts(focusExpanded ? focusGapReadouts : EMPTY_READOUTS);
  const aberrationReadouts = useStableReadouts(aberrationGapReadouts);
  const shownAberrationT = patentPositions ? 0 : aberrationT;
  const aberrationValue = (() => {
    const min = Number(L.aberrationControl?.minLabel);
    const center = Number(L.aberrationControl?.centerLabel);
    const max = Number(L.aberrationControl?.maxLabel);
    if (L.aberrationControl?.centerLabel && Number.isFinite(min) && Number.isFinite(center) && Number.isFinite(max)) {
      return (
        shownAberrationT <= 0 ? center + (center - min) * shownAberrationT : center + (max - center) * shownAberrationT
      ).toFixed(1);
    }
    if (Number.isFinite(min) && Number.isFinite(max)) return (min + (max - min) * shownAberrationT).toFixed(1);
    return `${Math.round(shownAberrationT * 100)}%`;
  })();
  const motionButton = useCallback(
    (mode: GroupMovementMode) => (
      <button
        type="button"
        aria-label={MOTION_CHART_LABEL[mode]}
        onClick={() => onOpenGroupMovement?.(mode)}
        style={{
          borderRadius: 10,
          cursor: "pointer",
          padding: "3px 8px",
          fontSize: 8,
          fontFamily: "inherit",
          letterSpacing: "0.08em",
          background: t.toggleBg,
          border: `1px solid ${t.toggleBorder}`,
          color: t.muted,
        }}
      >
        {msg("viewer.motion")}
      </button>
    ),
    [t, onOpenGroupMovement],
  );

  const zoomDisplayValue = L.isZoom
    ? `${eflAtZoom(zoomT, L).toFixed(0)} mm${showEffectiveFocalLength && eflChanged ? ` ${msg("viewer.effectiveFocal", { value: dynamicEFL.toFixed(1) })}` : ""}`
    : "";
  const focusEflReadout = focusExpanded && eflChanged ? `EFL ${dynamicEFL.toFixed(2)} mm` : null;
  const apertureGeometryReadout = apertureExpanded
    ? msg("viewer.aperture.geometry", {
        reference: apertureReferenceLabel,
        focal: apertureReferenceValue.toFixed(2),
        pupil: (baseEPSD * 2).toFixed(2),
        stop: (currentPhysStopSD * 2).toFixed(2),
      })
    : null;

  const zoomControl = useMemo(
    () =>
      L.isZoom && (
        <SliderControl
          {...sliderProps}
          label={msg("viewer.zoom")}
          labelMinWidth={55}
          displayValue={zoomDisplayValue}
          value={zoomT}
          step={L.zoomStep}
          onChange={handleZoomChange}
          minLabel={`${Number(L.zoomPositions![0].toFixed(2))} mm`}
          maxLabel={`${Number(L.zoomPositions![L.zoomPositions!.length - 1].toFixed(2))} mm`}
          flexBasis="200px"
          action={groupMovementAvailability.zoom ? motionButton("zoom") : undefined}
          track={
            station ? (
              <StationStepper
                t={t}
                ariaLabel={msg("viewer.station.zoom")}
                previousLabel={msg("viewer.station.zoomPrevious")}
                nextLabel={msg("viewer.station.zoomNext")}
                stations={zoomStations}
                activeId={station.zoomIndex}
                onSelect={handleZoomStation}
                note={stationNotes.zoom}
              />
            ) : undefined
          }
        >
          <button
            onClick={onToggleEffectiveFocalLength}
            aria-pressed={showEffectiveFocalLength}
            style={{
              marginTop: 8,
              fontSize: 9,
              color: t.desc,
              cursor: "pointer",
              userSelect: "none",
              transition: "color 0.3s",
              background: "none",
              border: "none",
              padding: 0,
              fontFamily: "inherit",
              textAlign: "left",
              display: "block",
            }}
          >
            <span style={{ opacity: showEffectiveFocalLength ? 1 : 0.5 }}>
              {textRun(showEffectiveFocalLength ? "\u2611" : "\u2610", " ", msg("viewer.effectiveFocal.show"))}
            </span>
          </button>
        </SliderControl>
      ),
    [
      sliderProps,
      t,
      L,
      zoomT,
      zoomDisplayValue,
      handleZoomChange,
      groupMovementAvailability.zoom,
      motionButton,
      station,
      zoomStations,
      handleZoomStation,
      stationNotes.zoom,
      onToggleEffectiveFocalLength,
      showEffectiveFocalLength,
    ],
  );

  /* Zoom can change both the close-focus endpoint and the marketed note without moving the focus slider. */
  const focusDisplay = useMemo(() => {
    const minLabel = isFiniteOnlyFocus(L) ? formatDist(0, L, zoomT, shownAberrationT) : "\u221e";
    if (fixedFocus) return { value: minLabel, minLabel: "", maxLabel: "" };
    if (!focusEnabled) return { value: minLabel, minLabel, maxLabel: msg("viewer.focus.notModeled") };
    const labelDistance = focusLabelDistanceM(focusT, L, zoomT, shownAberrationT);
    const marketed = marketedCloseFocusNote(L.source, focusT, labelDistance, zoomT);
    return {
      value: formatDist(focusT, L, zoomT, shownAberrationT),
      note: marketedNote(marketed),
      noteBelow: typeof marketed !== "string",
      minLabel,
      maxLabel: formatDist(1, L, zoomT, shownAberrationT),
    };
  }, [fixedFocus, focusEnabled, focusT, L, zoomT, shownAberrationT]);

  const focusControl = useMemo(
    () => (
      <SliderControl
        {...sliderProps}
        label={fixedFocus ? msg("viewer.fixedFocus") : msg("viewer.focus")}
        labelMinWidth={85}
        displayValue={focusDisplay.value}
        displayNote={focusDisplay.note}
        noteBelow={focusDisplay.noteBelow}
        displayValueStyle={{ whiteSpace: "nowrap" }}
        value={fixedFocus ? 0 : focusT}
        step={L.focusStep}
        onChange={handleFocusChange}
        minLabel={focusDisplay.minLabel}
        maxLabel={focusDisplay.maxLabel}
        disabled={!focusEnabled}
        disabledReason={fixedFocus ? msg("viewer.focus.fixedReason") : msg("viewer.focus.noTravelReason")}
        flexBasis="260px"
        collapsible={true}
        expanded={focusExpanded}
        onExpandedChange={onFocusExpandedChange}
        action={focusEnabled && groupMovementAvailability.focus ? motionButton("focus") : undefined}
        track={
          station && !fixedFocus ? (
            <StationStepper
              t={t}
              ariaLabel={msg("viewer.station.focus")}
              previousLabel={msg("viewer.station.focusPrevious")}
              nextLabel={msg("viewer.station.focusNext")}
              stations={focusStations}
              activeId={station.focusIndex}
              onSelect={handleFocusStation}
              disabled={!focusEnabled}
              note={stationNotes.focus}
            />
          ) : undefined
        }
      >
        {!station && stationNotes.focus && (
          <div style={{ marginTop: 4, fontSize: 9.5, color: t.desc }}>{stationNotes.focus}</div>
        )}
        {focusExpanded && (
          <>
            <div
              lang={ENGLISH_CONTENT_LANG}
              style={{
                marginTop: 8,
                fontSize: 9.5,
                color: t.desc,
                lineHeight: 1.6,
                transition: "color 0.3s",
              }}
            >
              {L.focusDescription}
            </div>
            <div
              style={{
                marginTop: 6,
                display: "flex",
                gap: 14,
                fontSize: 9,
                color: t.spacingVal,
                fontVariantNumeric: "tabular-nums",
                transition: "color 0.3s",
              }}
            >
              {varReadouts.map(({ label, val }) => (
                <span key={label}>{textRun(label, " ", val)}</span>
              ))}
            </div>
            {focusEflReadout && (
              <div
                style={{
                  marginTop: 6,
                  fontSize: 9,
                  color: t.spacingVal,
                  fontVariantNumeric: "tabular-nums",
                  transition: "color 0.3s",
                }}
              >
                {focusEflReadout}
              </div>
            )}
          </>
        )}
      </SliderControl>
    ),
    [
      sliderProps,
      t,
      L,
      focusDisplay.value,
      focusDisplay.note,
      focusDisplay.noteBelow,
      focusDisplay.minLabel,
      focusDisplay.maxLabel,
      focusT,
      fixedFocus,
      focusEnabled,
      groupMovementAvailability.focus,
      handleFocusChange,
      focusExpanded,
      onFocusExpandedChange,
      motionButton,
      station,
      focusStations,
      handleFocusStation,
      stationNotes.focus,
      varReadouts,
      focusEflReadout,
    ],
  );

  const aberrationControl = useMemo(
    () =>
      L.aberrationControl && (
        <SliderControl
          {...sliderProps}
          label={L.aberrationControl.label}
          labelMinWidth={85}
          displayValue={aberrationValue}
          value={shownAberrationT}
          step={L.aberrationControl.step ?? 0.01}
          min={L.aberrationControl.centerLabel ? -1 : 0}
          disabled={patentPositions}
          disabledReason={ABERRATION_LOCK_REASON}
          onChange={handleAberrationChange}
          minLabel={L.aberrationControl.minLabel ?? (L.aberrationControl.centerLabel ? "min" : "normal")}
          centerLabel={L.aberrationControl.centerLabel}
          maxLabel={L.aberrationControl.maxLabel ?? "max"}
          flexBasis="230px"
        >
          {L.aberrationControl.description && (
            <div
              lang={ENGLISH_CONTENT_LANG}
              style={{
                marginTop: 8,
                fontSize: 9.5,
                color: t.desc,
                lineHeight: 1.6,
                transition: "color 0.3s",
              }}
            >
              {L.aberrationControl.description}
            </div>
          )}
          {aberrationReadouts.length > 0 && (
            <div
              style={{
                marginTop: 6,
                display: "flex",
                gap: 14,
                fontSize: 9,
                color: t.spacingVal,
                fontVariantNumeric: "tabular-nums",
                transition: "color 0.3s",
              }}
            >
              {aberrationReadouts.map(({ label, val }) => (
                <span key={label}>{textRun(label, " ", val)}</span>
              ))}
            </div>
          )}
        </SliderControl>
      ),
    [sliderProps, t, L, shownAberrationT, aberrationValue, patentPositions, handleAberrationChange, aberrationReadouts],
  );

  const shiftControl = useMemo(
    () =>
      L.perspectiveControl &&
      pcSteps &&
      shiftEnabled && (
        <SliderControl
          {...sliderProps}
          label={msg("viewer.shift")}
          labelMinWidth={55}
          displayValue={signed(shiftMm, 1, " mm")}
          value={shiftMm}
          min={L.perspectiveControl.shiftRangeMm[0]}
          max={L.perspectiveControl.shiftRangeMm[1]}
          step={pcSteps.shiftStepMm}
          onChange={handleShiftChange}
          minLabel={signed(L.perspectiveControl.shiftRangeMm[0], 1, " mm")}
          maxLabel={signed(L.perspectiveControl.shiftRangeMm[1], 1, " mm")}
          flexBasis="190px"
          action={
            <SliderResetButton label={msg("viewer.shift.reset")} value={shiftMm} onReset={handleShiftReset} t={t} />
          }
        />
      ),
    [sliderProps, t, L, pcSteps, shiftEnabled, shiftMm, handleShiftChange, handleShiftReset],
  );

  const tiltControl = useMemo(
    () =>
      L.perspectiveControl &&
      pcSteps &&
      tiltEnabled && (
        <SliderControl
          {...sliderProps}
          label={msg("viewer.tilt")}
          labelMinWidth={55}
          displayValue={signed(tiltDeg, 1, "°")}
          value={tiltDeg}
          min={L.perspectiveControl.tiltRangeDeg[0]}
          max={L.perspectiveControl.tiltRangeDeg[1]}
          step={pcSteps.tiltStepDeg}
          onChange={handleTiltChange}
          minLabel={signed(L.perspectiveControl.tiltRangeDeg[0], 1, "°")}
          maxLabel={signed(L.perspectiveControl.tiltRangeDeg[1], 1, "°")}
          flexBasis="190px"
          action={
            <SliderResetButton label={msg("viewer.tilt.reset")} value={tiltDeg} onReset={handleTiltReset} t={t} />
          }
        />
      ),
    [sliderProps, t, L, pcSteps, tiltEnabled, tiltDeg, handleTiltChange, handleTiltReset],
  );

  const apertureControl = useMemo(
    () =>
      showApertureControl && (
        <SliderControl
          {...sliderProps}
          label={msg("viewer.aperture")}
          labelMinWidth={85}
          displayValue={`f/${formatFNumber(fNumber)}${paraxialWorkingNote}`}
          displayNote={marketedNote(marketedApertureNote(L.source, fNumber, currentFOPEN))}
          displayValueStyle={{ minWidth: "3.5em" }}
          value={patentPositions ? 0 : stopdownT}
          step={L.apertureStep}
          disabled={patentPositions}
          disabledReason={APERTURE_LOCK_REASON}
          onChange={handleStopdownChange}
          minLabel={`f/${formatFNumber(currentFOPEN)}`}
          maxLabel={`f/${L.zoomMaxFstops ? formatFNumber(currentMaxFstop) : L.maxFstop}`}
          flexBasis="220px"
          collapsible={true}
          expanded={apertureExpanded}
          onExpandedChange={onApertureExpandedChange}
        >
          {patentPositions && (
            <div style={{ marginTop: 5, fontSize: 9, color: t.focusEndpoint }}>{APERTURE_LOCK_REASON}</div>
          )}
          {apertureExpanded && (
            <>
              <div
                style={{
                  marginTop: 8,
                  fontSize: 9.5,
                  color: t.desc,
                  lineHeight: 1.6,
                  transition: "color 0.3s",
                }}
              >
                {apertureGeometryReadout}
              </div>
              <p style={{ margin: "4px 0", fontSize: 9, color: t.desc, lineHeight: 1.5 }}>
                {msg("viewer.aperture.note")}
              </p>
              {/* The shortcuts would leave the held wide-open aperture. */}
              {!patentPositions && (
                <div
                  style={{
                    marginTop: 6,
                    display: "flex",
                    gap: 14,
                    flexWrap: "wrap",
                    fontSize: 9,
                    color: t.spacingVal,
                    fontVariantNumeric: "tabular-nums",
                    transition: "color 0.3s",
                  }}
                >
                  {availableFStops.map((n) => (
                    <button
                      key={n}
                      onClick={() => {
                        handleStopdownChange(Math.log(n / L.FOPEN) / Math.log(L.maxFstop / L.FOPEN));
                        handlePointerUp();
                      }}
                      aria-label={msg("viewer.aperture.set", { value: formatFNumber(n) })}
                      style={{
                        background: "none",
                        border: "none",
                        padding: 0,
                        font: "inherit",
                        color: "inherit",
                        cursor: "pointer",
                        opacity: Math.abs(fNumber - n) < 0.15 ? 1 : 0.55,
                        transition: "opacity 0.15s",
                      }}
                    >
                      {textRun("f/", formatFNumber(n))}
                    </button>
                  ))}
                </div>
              )}
              <button
                onClick={onToggleEffectiveAperture}
                aria-pressed={showEffectiveAperture}
                style={{
                  marginTop: 8,
                  fontSize: 9,
                  color: t.desc,
                  cursor: "pointer",
                  userSelect: "none",
                  transition: "color 0.3s",
                  background: "none",
                  border: "none",
                  padding: 0,
                  fontFamily: "inherit",
                  textAlign: "left",
                  display: "block",
                }}
              >
                <span style={{ opacity: showEffectiveAperture ? 1 : 0.5 }}>
                  {textRun(showEffectiveAperture ? "\u2611" : "\u2610", " ", msg("viewer.aperture.workingShow"))}
                </span>
              </button>
            </>
          )}
        </SliderControl>
      ),
    [
      sliderProps,
      t,
      L,
      showApertureControl,
      fNumber,
      paraxialWorkingNote,
      currentFOPEN,
      currentMaxFstop,
      patentPositions,
      stopdownT,
      handlePointerUp,
      handleStopdownChange,
      apertureExpanded,
      onApertureExpandedChange,
      apertureGeometryReadout,
      availableFStops,
      onToggleEffectiveAperture,
      showEffectiveAperture,
    ],
  );

  return (
    <>
      {zoomControl}
      {focusControl}
      {aberrationControl}
      {shiftControl}
      {tiltControl}
      {apertureControl}
    </>
  );
}
