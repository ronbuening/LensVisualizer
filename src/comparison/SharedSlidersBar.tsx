/**
 * SharedSlidersBar — unified focus/aperture/zoom controls for comparison mode.
 *
 * When two lenses are compared, each has different capabilities (close-focus
 * distance, max aperture, zoom range). This bar maps a single shared slider
 * position to per-lens values via the pure functions in comparisonSliders.js.
 *
 * Visual markers (▼ triangles + vertical lines) show the "common point" —
 * the slider position where the less-capable lens reaches its limit. Beyond
 * this point, that lens is clamped while the other continues.
 *
 * @param {Object}   props
 * @param {Object}   props.LA                   — built lens object for Lens A
 * @param {Object}   props.LB                   — built lens object for Lens B
 * @param {number}   props.sharedFocusT          — shared focus slider [0 = ∞, 1 = closest]
 * @param {number}   props.sharedStopdownT       — shared aperture slider [0 = wide open, 1 = max]
 * @param {number}   props.sharedZoomT            — shared zoom slider [0..1]
 * @param {Function} props.onSharedFocusChange    — callback when focus slider moves
 * @param {Function} props.onSharedStopdownChange — callback when aperture slider moves
 * @param {Function} props.onSharedZoomChange     — callback when zoom slider moves
 * @param {Function} props.onFocusPointerDown     — pointer-down on focus (for sticky logic)
 * @param {Function} props.onAperturePointerDown  — pointer-down on aperture (for sticky logic)
 * @param {Function} props.onSliderPointerUp      — pointer-up on any slider (ends sticky)
 * @param {Object}   props.focusPair              — { focusA, focusB, commonPoint, ... }
 * @param {Object}   props.aperturePair           — { stopdownA, stopdownB, commonPoint, ... }
 * @param {Object}   props.zoomPair               — { zoomA, zoomB, showZoom, ... }
 * @param {Object}   props.theme                  — active theme object
 * @param {boolean}  props.isWide                  — true when viewport is desktop-width
 */

import { useCallback, useEffect } from "react";
import { formatSharedFocusDist, sharedFNumber } from "./comparisonSliders.js";
import type { FocusPairResult, AperturePairResult, ZoomPairResult, MovementPairResult } from "./comparisonSliders.js";
import {
  formatDist,
  formatFNumber,
  eflAtZoomClamped as eflAtZoom,
  FOCUS_INFINITY_CUTOFF,
  isFiniteOnlyFocus,
  isFixedFocus,
  showsParaxialWorkingFNumber,
} from "../optics/optics.js";
import type { ParaxialWorkingFNumberResult } from "../optics/optics.js";
import { getGroupMovementAvailability } from "../optics/analysis.js";
import { isMovementAxisEnabled } from "../optics/perspective.js";
import { snapToZeroStop } from "../utils/style/sliderStops.js";
import type { RuntimeLens } from "../types/optics.js";
import type { Theme } from "../types/theme.js";
import type { GroupMovementMode } from "../types/groupMovement.js";
import SharedSliderSection from "./SharedSliderSection.js";
import SharedFStopQuickSelect from "./SharedFStopQuickSelect.js";
import { formatParaxialWorkingFNumber } from "../components/controls/paraxialWorkingText.js";
import SliderResetButton from "../components/controls/SliderResetButton.js";
import useInteractionSignal from "../components/hooks/useInteractionSignal.js";
import { textRun } from "../utils/text.js";
import { msg } from "../i18n/viewerMsg.js";

interface SharedSlidersBarProps {
  LA: RuntimeLens;
  LB: RuntimeLens;
  sharedFocusT: number;
  sharedStopdownT: number;
  sharedZoomT: number;
  sharedShiftMm: number;
  sharedTiltDeg: number;
  onSharedFocusChange: (value: number, direct?: boolean) => void;
  onSharedStopdownChange: (value: number, direct?: boolean) => void;
  onSharedZoomChange: (value: number) => void;
  onSharedShiftChange: (value: number) => void;
  onSharedTiltChange: (value: number) => void;
  onFocusPointerDown: (value?: number) => void;
  onAperturePointerDown: (value?: number) => void;
  onSliderPointerUp?: () => void;
  onInteractionChange?: (interacting: boolean) => void;
  focusPair: FocusPairResult;
  aperturePair: AperturePairResult;
  zoomPair: ZoomPairResult | null;
  movementPair: MovementPairResult | null;
  dynamicEflA: number;
  dynamicEflB: number;
  paraxialWorkingFNumA: ParaxialWorkingFNumberResult;
  paraxialWorkingFNumB: ParaxialWorkingFNumberResult;
  showEffectiveFocalLength: boolean;
  onToggleEffectiveFocalLength?: () => void;
  showEffectiveAperture: boolean;
  onToggleEffectiveAperture?: () => void;
  onOpenGroupMovement?: (mode: GroupMovementMode) => void;
  theme: Theme;
  isWide: boolean;
}

export default function SharedSlidersBar({
  LA,
  LB,
  sharedFocusT,
  sharedStopdownT,
  sharedZoomT,
  sharedShiftMm,
  sharedTiltDeg,
  onSharedFocusChange,
  onSharedStopdownChange,
  onSharedZoomChange,
  onSharedShiftChange,
  onSharedTiltChange,
  onFocusPointerDown,
  onAperturePointerDown,
  onSliderPointerUp,
  onInteractionChange,
  focusPair,
  aperturePair,
  zoomPair,
  movementPair,
  dynamicEflA,
  dynamicEflB,
  paraxialWorkingFNumA,
  paraxialWorkingFNumB,
  showEffectiveFocalLength,
  onToggleEffectiveFocalLength,
  showEffectiveAperture,
  onToggleEffectiveAperture,
  onOpenGroupMovement,
  theme: t,
  isWide,
}: SharedSlidersBarProps) {
  const { interacting, beginInteraction, endInteraction, onChangeActivity } = useInteractionSignal();
  useEffect(() => {
    onInteractionChange?.(interacting);
  }, [interacting, onInteractionChange]);

  const handlePointerUp = useCallback(() => {
    endInteraction();
    onSliderPointerUp?.();
  }, [endInteraction, onSliderPointerUp]);
  const sliderEvents = { onPointerDown: beginInteraction, onChangeActivity, onPointerUp: handlePointerUp };

  const { commonPoint: focusCP, minCloseFocus, farFocusM } = focusPair;
  const { commonPoint: apertureCP, widerFOPEN, sharedMaxFstop, attainableMaxFstop, fNumberA, fNumberB } = aperturePair;
  const fNum = sharedFNumber(sharedStopdownT, widerFOPEN, sharedMaxFstop);
  const apertureLimited = Math.abs(fNumberA - fNum) > 0.005 || Math.abs(fNumberB - fNum) > 0.005;
  const focusDistStr = formatSharedFocusDist(sharedFocusT, minCloseFocus, farFocusM);
  /* Only show the common-point marker when it falls in a visible range
   * (not at the extreme ends of the slider where it would be meaningless) */
  const showFocusCP = focusCP > 0.01 && focusCP < 0.99;
  const showApertureCP = apertureCP > 0.01 && apertureCP < 0.99;
  const showZoom = zoomPair?.showZoom;
  const showMovement = movementPair?.showMovement;
  const showShift = showMovement && movementPair && isMovementAxisEnabled(movementPair.shiftRangeMm);
  const showTilt = showMovement && movementPair && isMovementAxisEnabled(movementPair.tiltRangeDeg);
  const movementAvailabilityA = getGroupMovementAvailability(LA);
  const movementAvailabilityB = getGroupMovementAvailability(LB);
  const finiteA = isFiniteOnlyFocus(LA);
  const finiteB = isFiniteOnlyFocus(LB);
  const fixedA = isFixedFocus(LA);
  const fixedB = isFixedFocus(LB);
  const focusEnabled =
    (!fixedA && (finiteA || movementAvailabilityA.focus)) || (!fixedB && (finiteB || movementAvailabilityB.focus));
  const hasFixedFocus = !focusEnabled && (fixedA || fixedB);

  /* Zoom readout helpers — dual-zoom uses the shared focal length from
   * computeZoomPair; single-zoom reads from the one zoom lens directly. */
  const infinityEflA = LA.isZoom ? eflAtZoom(zoomPair?.zoomA ?? 0, LA) : LA.EFL;
  const infinityEflB = LB.isZoom ? eflAtZoom(zoomPair?.zoomB ?? 0, LB) : LB.EFL;
  const focusedEflDiffersA = Math.abs(dynamicEflA - infinityEflA) > 0.1;
  const focusedEflDiffersB = Math.abs(dynamicEflB - infinityEflB) > 0.1;
  const zoomReadout = (infinityEfl: number, focusedEfl: number, differs: boolean, lens: RuntimeLens) =>
    showEffectiveFocalLength && differs
      ? msg("compare.effectiveFocal", {
          focal: infinityEfl.toFixed(0),
          effective: focusedEfl.toFixed(lens.isFoldedOptics ? 2 : 1),
        })
      : `${infinityEfl.toFixed(0)} mm`;
  const zoomReadoutA = LA.isZoom ? zoomReadout(infinityEflA, dynamicEflA, focusedEflDiffersA, LA) : "\u2014";
  const zoomReadoutB = LB.isZoom ? zoomReadout(infinityEflB, dynamicEflB, focusedEflDiffersB, LB) : "\u2014";
  const bothZoom = LA.isZoom && LB.isZoom;
  const zoomLens = LA.isZoom ? LA : LB.isZoom ? LB : null;
  const zoomEfl =
    bothZoom && zoomPair?.sharedFL
      ? zoomPair.sharedFL.toFixed(0)
      : zoomLens
        ? eflAtZoom(sharedZoomT, zoomLens).toFixed(0)
        : "";
  /* Slider endpoints: dual-zoom uses the union range; single-zoom uses the lens's positions */
  const zoomMinLabel =
    bothZoom && zoomPair?.minFL
      ? `${zoomPair.minFL.toFixed(0)} mm`
      : zoomLens?.zoomPositions
        ? `${zoomLens.zoomPositions[0]} mm`
        : "";
  const zoomMaxLabel =
    bothZoom && zoomPair?.maxFL
      ? `${zoomPair.maxFL.toFixed(0)} mm`
      : zoomLens?.zoomPositions
        ? `${zoomLens.zoomPositions[zoomLens.zoomPositions.length - 1]} mm`
        : "";
  /* Common-point markers for dual-zoom (where one lens reaches its range boundary) */
  const showZoomCPLow = bothZoom && (zoomPair?.commonPointLow ?? 0) > 0.01;
  const showZoomCPHigh = bothZoom && (zoomPair?.commonPointHigh ?? 1) < 0.99;
  const zoomMarkerPositions = [
    ...(showZoomCPLow && zoomPair?.commonPointLow != null ? [zoomPair.commonPointLow] : []),
    ...(showZoomCPHigh && zoomPair?.commonPointHigh != null ? [zoomPair.commonPointHigh] : []),
  ];
  const quickStopSelect = (value: number) => {
    const stopT = Math.log(value / widerFOPEN) / Math.log(sharedMaxFstop / widerFOPEN);
    onSharedStopdownChange(Math.max(0, Math.min(1, stopT)), true);
    handlePointerUp();
  };
  const handleSharedShiftChange = (value: number) => {
    onSharedShiftChange(snapToZeroStop(value, movementPair?.shiftStepMm ?? 0));
  };
  const handleSharedTiltChange = (value: number) => {
    onSharedTiltChange(snapToZeroStop(value, movementPair?.tiltStepDeg ?? 0));
  };
  const handleSharedShiftReset = () => {
    handleSharedShiftChange(0);
    handlePointerUp();
  };
  const handleSharedTiltReset = () => {
    handleSharedTiltChange(0);
    handlePointerUp();
  };
  const signed = (value: number, digits: number, unit: string) =>
    `${value > 0 ? "+" : ""}${value.toFixed(digits)} ${unit}`;
  const motionButton = (mode: "zoom" | "focus") => (
    <button
      type="button"
      aria-label={msg(mode === "zoom" ? "viewer.motion.zoom" : "viewer.motion.focus")}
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
  );

  return (
    <div
      style={{
        padding: isWide ? "14px 24px" : "12px 14px",
        borderTop: `1px solid ${t.panelBorder}`,
        background: t.panelBg,
        transition: "background 0.3s,border-color 0.3s",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: isWide ? "row" : "column",
          flexWrap: isWide ? "wrap" : undefined,
          gap: isWide ? 32 : 16,
        }}
      >
        {/* Zoom slider (only when at least one lens is a zoom) */}
        {showZoom && (
          <SharedSliderSection
            theme={t}
            label={msg("viewer.zoom")}
            valueLabel={`${zoomEfl} mm`}
            minLabel={zoomMinLabel}
            maxLabel={zoomMaxLabel}
            sliderValue={sharedZoomT}
            onSliderChange={onSharedZoomChange}
            {...sliderEvents}
            markerPositions={zoomMarkerPositions}
            action={movementAvailabilityA.zoom || movementAvailabilityB.zoom ? motionButton("zoom") : undefined}
            readouts={
              <>
                <span>{textRun("A: ", zoomReadoutA)}</span>
                <span>{textRun("B: ", zoomReadoutB)}</span>
              </>
            }
            footer={
              <button
                onClick={onToggleEffectiveFocalLength}
                aria-pressed={showEffectiveFocalLength}
                style={{
                  marginTop: 6,
                  fontSize: 9,
                  color: t.desc,
                  cursor: "pointer",
                  userSelect: "none",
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
            }
          />
        )}

        {showShift && movementPair && (
          <SharedSliderSection
            theme={t}
            label={msg("viewer.shift")}
            valueLabel={signed(sharedShiftMm, 1, "mm")}
            minLabel={signed(movementPair.shiftRangeMm[0], 1, "mm")}
            maxLabel={signed(movementPair.shiftRangeMm[1], 1, "mm")}
            sliderValue={sharedShiftMm}
            sliderMin={movementPair.shiftRangeMm[0]}
            sliderMax={movementPair.shiftRangeMm[1]}
            sliderStep={movementPair.shiftStepMm}
            onSliderChange={handleSharedShiftChange}
            {...sliderEvents}
            action={
              <SliderResetButton
                label={msg("viewer.shift.reset")}
                value={sharedShiftMm}
                onReset={handleSharedShiftReset}
                t={t}
              />
            }
            readouts={
              <>
                <span>
                  {textRun(
                    "A: ",
                    LA.perspectiveControl && isMovementAxisEnabled(LA.perspectiveControl.shiftRangeMm)
                      ? signed(movementPair.shiftA, 1, "mm")
                      : msg("charts.notAvailable"),
                  )}
                </span>
                <span>
                  {textRun(
                    "B: ",
                    LB.perspectiveControl && isMovementAxisEnabled(LB.perspectiveControl.shiftRangeMm)
                      ? signed(movementPair.shiftB, 1, "mm")
                      : msg("charts.notAvailable"),
                  )}
                </span>
              </>
            }
          />
        )}

        {showTilt && movementPair && (
          <SharedSliderSection
            theme={t}
            label={msg("viewer.tilt")}
            valueLabel={signed(sharedTiltDeg, 1, "deg")}
            minLabel={signed(movementPair.tiltRangeDeg[0], 1, "deg")}
            maxLabel={signed(movementPair.tiltRangeDeg[1], 1, "deg")}
            sliderValue={sharedTiltDeg}
            sliderMin={movementPair.tiltRangeDeg[0]}
            sliderMax={movementPair.tiltRangeDeg[1]}
            sliderStep={movementPair.tiltStepDeg}
            onSliderChange={handleSharedTiltChange}
            {...sliderEvents}
            action={
              <SliderResetButton
                label={msg("viewer.tilt.reset")}
                value={sharedTiltDeg}
                onReset={handleSharedTiltReset}
                t={t}
              />
            }
            readouts={
              <>
                <span>
                  {textRun(
                    "A: ",
                    LA.perspectiveControl && isMovementAxisEnabled(LA.perspectiveControl.tiltRangeDeg)
                      ? signed(movementPair.tiltA, 1, "deg")
                      : msg("charts.notAvailable"),
                  )}
                </span>
                <span>
                  {textRun(
                    "B: ",
                    LB.perspectiveControl && isMovementAxisEnabled(LB.perspectiveControl.tiltRangeDeg)
                      ? signed(movementPair.tiltB, 1, "deg")
                      : msg("charts.notAvailable"),
                  )}
                </span>
              </>
            }
          />
        )}

        {/* Focus slider */}
        <SharedSliderSection
          theme={t}
          label={msg("viewer.focus")}
          valueLabel={
            focusEnabled ? focusDistStr : hasFixedFocus ? msg("viewer.fixedFocus") : msg("viewer.focus.notModeled")
          }
          minLabel={hasFixedFocus ? "" : formatSharedFocusDist(0, minCloseFocus, farFocusM)}
          maxLabel={
            focusEnabled
              ? formatSharedFocusDist(1, minCloseFocus, farFocusM)
              : hasFixedFocus
                ? ""
                : msg("viewer.focus.notModeled")
          }
          sliderValue={focusEnabled ? sharedFocusT : 0}
          disabled={!focusEnabled}
          disabledReason={hasFixedFocus ? msg("viewer.focus.fixedReason") : msg("viewer.focus.noTravelReason")}
          onSliderChange={onSharedFocusChange}
          onDirectChange={(value) => onSharedFocusChange(value, true)}
          onDetentStart={onFocusPointerDown}
          {...sliderEvents}
          markerPositions={showFocusCP ? [focusCP] : []}
          action={
            focusEnabled && (movementAvailabilityA.focus || movementAvailabilityB.focus)
              ? motionButton("focus")
              : undefined
          }
          readouts={
            <>
              <span>
                <span>
                  {textRun(
                    "A: ",
                    movementAvailabilityA.focus || finiteA
                      ? formatDist(focusPair.focusA, LA, zoomPair?.zoomA)
                      : msg("viewer.focus.notModeled"),
                  )}
                </span>
                {movementAvailabilityA.focus &&
                  (finiteA || focusPair.focusA > FOCUS_INFINITY_CUTOFF) &&
                  focusedEflDiffersA && (
                    <span style={{ opacity: 0.7 }}>
                      {textRun(" (", dynamicEflA.toFixed(LA.isFoldedOptics ? 2 : 1), " mm)")}
                    </span>
                  )}
              </span>
              <span>
                <span>
                  {textRun(
                    "B: ",
                    movementAvailabilityB.focus || finiteB
                      ? formatDist(focusPair.focusB, LB, zoomPair?.zoomB)
                      : msg("viewer.focus.notModeled"),
                  )}
                </span>
                {movementAvailabilityB.focus &&
                  (finiteB || focusPair.focusB > FOCUS_INFINITY_CUTOFF) &&
                  focusedEflDiffersB && (
                    <span style={{ opacity: 0.7 }}>
                      {textRun(" (", dynamicEflB.toFixed(LB.isFoldedOptics ? 2 : 1), " mm)")}
                    </span>
                  )}
              </span>
            </>
          }
        />

        {/* Aperture slider */}
        <SharedSliderSection
          theme={t}
          label={msg("viewer.aperture")}
          wideLabel
          valueLabel={
            apertureLimited ? msg("compare.requested", { fNumber: formatFNumber(fNum) }) : `f/${formatFNumber(fNum)}`
          }
          minLabel={`f/${formatFNumber(widerFOPEN)}`}
          maxLabel={`f/${formatFNumber(attainableMaxFstop)}`}
          sliderValue={sharedStopdownT}
          onSliderChange={onSharedStopdownChange}
          onDirectChange={(value) => onSharedStopdownChange(value, true)}
          onDetentStart={onAperturePointerDown}
          {...sliderEvents}
          markerPositions={showApertureCP ? [apertureCP] : []}
          readouts={
            <div>
              {apertureLimited && (
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                  <span>{textRun("A: f/", formatFNumber(fNumberA))}</span>
                  <span>{textRun("B: f/", formatFNumber(fNumberB))}</span>
                </div>
              )}
              <SharedFStopQuickSelect
                fstopSeriesA={LA.fstopSeries}
                fstopSeriesB={LB.fstopSeries}
                widerFopen={widerFOPEN}
                sharedMaxFstop={attainableMaxFstop}
                currentFNumber={fNum}
                onSelect={quickStopSelect}
              />
            </div>
          }
          footer={
            <>
              {showEffectiveAperture &&
                (showsParaxialWorkingFNumber(paraxialWorkingFNumA, fNumberA) ||
                  showsParaxialWorkingFNumber(paraxialWorkingFNumB, fNumberB)) && (
                  <div style={{ marginTop: 6, display: "flex", gap: 16, fontSize: 9, color: t.spacingVal }}>
                    <span>
                      {msg("compare.workingOf", {
                        side: "A",
                        value: formatParaxialWorkingFNumber(paraxialWorkingFNumA),
                      })}
                    </span>
                    <span>
                      {msg("compare.workingOf", {
                        side: "B",
                        value: formatParaxialWorkingFNumber(paraxialWorkingFNumB),
                      })}
                    </span>
                  </div>
                )}
              <button
                onClick={onToggleEffectiveAperture}
                aria-pressed={showEffectiveAperture}
                style={{
                  marginTop: 6,
                  fontSize: 9,
                  color: t.desc,
                  cursor: "pointer",
                  userSelect: "none",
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
          }
        />
      </div>
    </div>
  );
}
