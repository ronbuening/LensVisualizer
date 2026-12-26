/**
 * comparisonSliders.ts — Pure-function math for shared comparison-mode sliders.
 *
 * Maps a single shared slider position to per-lens focusT / stopdownT values,
 * handling asymmetric lens capabilities (different close-focus distances,
 * different maximum apertures) with clamping past common points.
 */

import {
  closeFocusAtZoom,
  focusAtLabelDistance,
  focusLabelEnds,
  formatDistanceM,
  isFiniteOnlyFocus,
  isFixedFocus,
  remapFocusDistance,
} from "../optics/optics.js";
import { getGroupMovementAvailability } from "../optics/analysis.js";
import type { RuntimeLens } from "../types/optics.js";
import { FOCUS_INFINITY_CUTOFF, fopenAtZoomClamped as fopenAtZoom } from "../optics/optics.js";
import { fNumberAtStopdown, maxFstopAtZoom } from "../optics/optics.js";
import { clampLensMovement, perspectiveControlSteps } from "../optics/perspective.js";
import { snapToStop } from "../utils/style/sliderStops.js";

export interface FocusPairResult {
  focusA: number;
  focusB: number;
  commonPoint: number;
  minCloseFocus: number;
  maxCloseFocus: number;
  /** Shared far endpoint in metres. Null means infinity, absent means the legacy request scale. */
  farFocusM?: number | null;
}

export interface AperturePairResult {
  stopdownA: number;
  stopdownB: number;
  fNumberA: number;
  fNumberB: number;
  limitingPanel: "a" | "b" | null;
  commonPoint: number;
  /** Fixed request-scale origin, independent of the current zoom positions. */
  widerFOPEN: number;
  /** Slower of the two current-zoom wide-open apertures. */
  narrowerFOPEN: number;
  /** Fixed request-scale end, independent of the current zoom positions. */
  sharedMaxFstop: number;
  /** Largest f-number either lens reaches at its current zoom position. */
  attainableMaxFstop: number;
}

export interface ZoomPairResult {
  zoomA: number;
  zoomB: number;
  showZoom: boolean;
  sharedFL?: number;
  minFL?: number;
  maxFL?: number;
  commonPointLow?: number;
  commonPointHigh?: number;
}

export interface MovementPairResult {
  showMovement: boolean;
  shiftA: number;
  shiftB: number;
  tiltA: number;
  tiltB: number;
  shiftRangeMm: [number, number];
  tiltRangeDeg: [number, number];
  shiftStepMm: number;
  tiltStepDeg: number;
}

/**
 * Compute per-lens focusT values from a shared slider position.
 *
 * The shared slider spans the movable panes' far and near endpoints in reciprocal distance. Each pane takes the focus
 * position whose own label reads the requested distance, so both lenses really focus on it. The common point
 * marks the nearer end of the overlap where a pane first hits its close-focus limit.
 */
export function computeFocusPair(
  sharedT: number,
  LA: RuntimeLens,
  LB: RuntimeLens,
  zoomA = 0,
  zoomB = 0,
): FocusPairResult {
  const { closeM: closA, farM: farA } = focusLabelEnds(LA, zoomA);
  const { closeM: closB, farM: farB } = focusLabelEnds(LB, zoomB);
  const focusOfA = (distanceM: number) => focusAtLabelDistance(distanceM, LA, zoomA);
  const focusOfB = (distanceM: number) => focusAtLabelDistance(distanceM, LB, zoomB);
  const modeledA = getGroupMovementAvailability(LA).focus;
  const modeledB = getGroupMovementAvailability(LB).focus;
  if (isFiniteOnlyFocus(LA) || isFiniteOnlyFocus(LB)) {
    return computeFiniteFocusPair(
      sharedT,
      {
        close: closA,
        far: farA,
        modeled: !isFixedFocus(LA) && (isFiniteOnlyFocus(LA) || modeledA),
        focusOf: focusOfA,
      },
      {
        close: closB,
        far: farB,
        modeled: !isFixedFocus(LB) && (isFiniteOnlyFocus(LB) || modeledB),
        focusOf: focusOfB,
      },
    );
  }
  // Product minimum-focus metadata alone does not establish modeled focus travel.
  const endpoints = [...(modeledA ? [closA] : []), ...(modeledB ? [closB] : [])];
  const minClose = endpoints.length ? Math.min(...endpoints) : 0;
  const maxClose = endpoints.length ? Math.max(...endpoints) : 0;

  /* Common point: where the lens with larger closeFocusM (less capable) hits t=1 */
  const commonPoint: number = maxClose > 0 ? minClose / maxClose : 0;

  const requested = sharedT < FOCUS_INFINITY_CUTOFF ? Infinity : minClose / sharedT;
  const focusA: number = modeledA ? focusOfA(requested) : 0;
  const focusB: number = modeledB ? focusOfB(requested) : 0;

  return { focusA, focusB, commonPoint, minCloseFocus: minClose, maxCloseFocus: maxClose };
}

interface PaneFocusRange {
  close: number;
  far: number | null;
  modeled: boolean;
  /** Focus position at which the pane's label reads a distance in metres. */
  focusOf: (distanceM: number) => number;
}

function farVergence(far: number | null): number {
  return far === null ? 0 : 1 / far;
}

function focusVergenceAt(t: number, far: number | null, close: number): number {
  if (close === far || close <= 0) return farVergence(far);
  return (1 - t) * farVergence(far) + t / close;
}

function focusPositionAt(vergence: number, far: number | null, close: number): number {
  if (close <= 0) return 0;
  const start = farVergence(far);
  const travel = 1 / close - start;
  return travel > 0 ? Math.max(0, Math.min(1, (vergence - start) / travel)) : 0;
}

function computeFiniteFocusPair(sharedT: number, a: PaneFocusRange, b: PaneFocusRange): FocusPairResult {
  // Fixed panes report their own distance without adding slider travel that neither movable pane can use.
  const canMove = ({ close, far, modeled }: PaneFocusRange) => modeled && close !== far;
  const moving = [a, b].filter(canMove);
  if (moving.length === 0) {
    const fixed = [a, b].find(({ far }) => far !== null);
    const distance = fixed?.far ?? null;
    return {
      focusA: 0,
      focusB: 0,
      commonPoint: 0,
      minCloseFocus: distance ?? 0,
      maxCloseFocus: distance ?? 0,
      farFocusM: distance,
    };
  }

  const minCloseFocus = Math.min(...moving.map(({ close }) => close));
  const maxCloseFocus = Math.max(...moving.map(({ close }) => close));
  const farFocusM = moving.some(({ far }) => far === null) ? null : Math.max(...moving.map(({ far }) => far!));
  const requestedM = 1 / focusVergenceAt(sharedT, farFocusM, minCloseFocus);
  const overlapStart = Math.max(...moving.map(({ far }) => farVergence(far)));
  const commonPoint =
    moving.length > 1 && overlapStart <= 1 / maxCloseFocus
      ? focusPositionAt(1 / maxCloseFocus, farFocusM, minCloseFocus)
      : 0;
  return {
    focusA: canMove(a) ? a.focusOf(requestedM) : 0,
    focusB: canMove(b) ? b.focusOf(requestedM) : 0,
    commonPoint,
    minCloseFocus,
    maxCloseFocus,
    farFocusM,
  };
}

/**
 * Compute per-lens stopdownT values from a shared slider position.
 *
 * sharedT: 0 = fastest lens wide open, 1 = max stopped down
 * The "common point" is where the slower lens reaches its wide-open aperture.
 */
export function computeAperturePair(
  sharedT: number,
  LA: RuntimeLens,
  LB: RuntimeLens,
  zoomA = 0,
  zoomB = 0,
): AperturePairResult {
  const widerFOPEN: number = Math.min(LA.FOPEN, LB.FOPEN);
  const fopenA = fopenAtZoom(zoomA, LA);
  const fopenB = fopenAtZoom(zoomB, LB);
  const narrowerFOPEN = Math.max(fopenA, fopenB);
  const sharedMaxFstop: number = Math.max(LA.maxFstop, LB.maxFstop);
  const maxFstopA = maxFstopAtZoom(zoomA, LA);
  const maxFstopB = maxFstopAtZoom(zoomB, LB);

  /* Shared f-number at this slider position (logarithmic interpolation) */
  const fShared: number = widerFOPEN * Math.pow(sharedMaxFstop / widerFOPEN, sharedT);

  /* Per-lens stopdownT: solve fShared = L.FOPEN * (L.maxFstop / L.FOPEN)^t for t */
  const stopdownA: number = fToStopdownT(fShared, LA.FOPEN, LA.maxFstop);
  const stopdownB: number = fToStopdownT(fShared, LB.FOPEN, LB.maxFstop);

  /* Keep the request scale stable while moving the marker to the current zoom limit.
   * No marker is meaningful when the lenses have no overlapping aperture range. */
  const commonPoint: number =
    sharedMaxFstop <= widerFOPEN || narrowerFOPEN > Math.min(maxFstopA, maxFstopB)
      ? 0
      : Math.log(narrowerFOPEN / widerFOPEN) / Math.log(sharedMaxFstop / widerFOPEN);

  return {
    stopdownA,
    stopdownB,
    fNumberA: fNumberAtStopdown(stopdownA, zoomA, LA),
    fNumberB: fNumberAtStopdown(stopdownB, zoomB, LB),
    limitingPanel: Math.abs(fopenA - fopenB) < 0.01 ? null : fopenA > fopenB ? "a" : "b",
    commonPoint,
    widerFOPEN,
    narrowerFOPEN,
    sharedMaxFstop,
    attainableMaxFstop: Math.max(maxFstopA, maxFstopB),
  };
}

/**
 * Convert an f-number to a slider position on the scale from FOPEN to maxFstop, clamped to [0, 1].
 * A scale with no travel (one fixed aperture) gives an endpoint.
 */
export function fToStopdownT(fNumber: number, FOPEN: number, maxFstop: number): number {
  if (fNumber <= FOPEN) return 0;
  if (fNumber >= maxFstop) return 1;
  return Math.log(fNumber / FOPEN) / Math.log(maxFstop / FOPEN);
}

/**
 * Format the shared focus distance from shared slider position.
 * @param sharedT - shared control position [0, 1]
 * @param minCloseFocusM - closest reachable endpoint in metres
 * @param farFocusM - far endpoint in metres or null for infinity, omitted for the legacy request scale
 * @returns the distance requested by the shared slider
 */
export function formatSharedFocusDist(sharedT: number, minCloseFocusM: number, farFocusM?: number | null): string {
  if (farFocusM !== undefined) return formatDistanceM(1 / focusVergenceAt(sharedT, farFocusM, minCloseFocusM));
  if (sharedT < FOCUS_INFINITY_CUTOFF) return "\u221e";
  const d: number = minCloseFocusM / sharedT;
  if (d >= 100) return `${Math.round(d)} m`;
  if (d >= 10) return `${d.toFixed(1)} m`;
  if (d >= 1) return `${d.toFixed(2)} m`;
  return `${(d * 100).toFixed(0)} cm`;
}

/**
 * Compute the shared f-number from a shared stopdownT.
 */
export function sharedFNumber(sharedT: number, widerFOPEN: number, sharedMaxFstop: number): number {
  return widerFOPEN * Math.pow(sharedMaxFstop / widerFOPEN, sharedT);
}

/**
 * Apply snap-to-common-point behavior.
 * If the raw value is within snapRange of the common point, snap to it.
 */
export function snapToCommon(rawT: number, commonPoint: number, snapRange: number = 0.008): number {
  if (commonPoint <= 0 || commonPoint >= 1) return rawT;
  return snapToStop(rawT, commonPoint, snapRange);
}

/**
 * Compute per-lens zoomT values from a shared slider position.
 *
 * For single-zoom + prime: passes sharedZoomT directly to the zoom lens.
 * For dual-zoom: maps the shared slider to a focal length in the union
 * range (logarithmic interpolation for perceptual uniformity), then converts
 * to per-lens zoomT via inverse EFL lookup.  Lenses outside their range
 * are clamped at 0 or 1.
 */
export function computeZoomPair(sharedZoomT: number, LA: RuntimeLens, LB: RuntimeLens): ZoomPairResult {
  const aIsZoom: boolean = !!LA.isZoom;
  const bIsZoom: boolean = !!LB.isZoom;
  if (!aIsZoom && !bIsZoom) return { zoomA: 0, zoomB: 0, showZoom: false };
  if (aIsZoom && !bIsZoom) return { zoomA: sharedZoomT, zoomB: 0, showZoom: true };
  if (!aIsZoom && bIsZoom) return { zoomA: 0, zoomB: sharedZoomT, showZoom: true };

  /* Both are zoom lenses — map by focal length in the union range */
  const aEFLs: number[] = LA.zoomEFLs!,
    bEFLs: number[] = LB.zoomEFLs!;
  const minFL: number = Math.min(aEFLs[0], bEFLs[0]);
  const maxFL: number = Math.max(aEFLs[aEFLs.length - 1], bEFLs[bEFLs.length - 1]);

  /* Logarithmic interpolation: perceptually uniform across the zoom range */
  const sharedFL: number = minFL * Math.pow(maxFL / minFL, sharedZoomT);

  const zoomA: number = _eflToZoomT(sharedFL, aEFLs);
  const zoomB: number = _eflToZoomT(sharedFL, bEFLs);

  /* Common points: where each lens reaches its range boundary */
  const logRange: number = Math.log(maxFL / minFL);
  const commonPointLow: number = Math.max(
    aEFLs[0] > minFL ? Math.log(aEFLs[0] / minFL) / logRange : 0,
    bEFLs[0] > minFL ? Math.log(bEFLs[0] / minFL) / logRange : 0,
  );
  const commonPointHigh: number = Math.min(
    aEFLs[aEFLs.length - 1] < maxFL ? Math.log(aEFLs[aEFLs.length - 1] / minFL) / logRange : 1,
    bEFLs[bEFLs.length - 1] < maxFL ? Math.log(bEFLs[bEFLs.length - 1] / minFL) / logRange : 1,
  );

  return { zoomA, zoomB, showZoom: true, sharedFL, minFL, maxFL, commonPointLow, commonPointHigh };
}

/**
 * Preserve the requested object distance when the shared zoom control changes. The close end stays the close end
 * while no pane's authored close distance gets nearer, as in `remapFocusAcrossZoom`.
 */
export function comparisonFocusAfterZoom(
  sharedFocusT: number,
  previousZoomT: number,
  nextZoomT: number,
  LA: RuntimeLens,
  LB: RuntimeLens,
): number {
  const previousZoom = computeZoomPair(previousZoomT, LA, LB);
  const nextZoom = computeZoomPair(nextZoomT, LA, LB);
  const previous = computeFocusPair(sharedFocusT, LA, LB, previousZoom.zoomA, previousZoom.zoomB);
  const next = computeFocusPair(0, LA, LB, nextZoom.zoomA, nextZoom.zoomB);
  const holdsCloseEnd =
    closeFocusAtZoom(nextZoom.zoomA, LA) >= closeFocusAtZoom(previousZoom.zoomA, LA) &&
    closeFocusAtZoom(nextZoom.zoomB, LB) >= closeFocusAtZoom(previousZoom.zoomB, LB);
  if (sharedFocusT === 1 && holdsCloseEnd && previous.minCloseFocus > 0) return 1;
  if (previous.farFocusM !== undefined && next.farFocusM !== undefined) {
    return focusPositionAt(
      focusVergenceAt(sharedFocusT, previous.farFocusM, previous.minCloseFocus),
      next.farFocusM,
      next.minCloseFocus,
    );
  }
  return remapFocusDistance(sharedFocusT, previous.minCloseFocus, next.minCloseFocus);
}

export function computeMovementPair(
  sharedShiftMm: number,
  sharedTiltDeg: number,
  LA: RuntimeLens,
  LB: RuntimeLens,
): MovementPairResult {
  const configs = [LA.perspectiveControl, LB.perspectiveControl].filter(
    (config): config is NonNullable<typeof config> => config != null,
  );
  if (configs.length === 0) {
    return {
      showMovement: false,
      shiftA: 0,
      shiftB: 0,
      tiltA: 0,
      tiltB: 0,
      shiftRangeMm: [0, 0],
      tiltRangeDeg: [0, 0],
      shiftStepMm: 0.1,
      tiltStepDeg: 0.1,
    };
  }

  const movementA = clampLensMovement(LA, { shiftMm: sharedShiftMm, tiltDeg: sharedTiltDeg });
  const movementB = clampLensMovement(LB, { shiftMm: sharedShiftMm, tiltDeg: sharedTiltDeg });
  const firstSteps = perspectiveControlSteps(configs[0]);
  return {
    showMovement: true,
    shiftA: movementA.shiftMm,
    shiftB: movementB.shiftMm,
    tiltA: movementA.tiltDeg,
    tiltB: movementB.tiltDeg,
    shiftRangeMm: [
      Math.min(...configs.map((config) => config.shiftRangeMm[0])),
      Math.max(...configs.map((config) => config.shiftRangeMm[1])),
    ],
    tiltRangeDeg: [
      Math.min(...configs.map((config) => config.tiltRangeDeg[0])),
      Math.max(...configs.map((config) => config.tiltRangeDeg[1])),
    ],
    shiftStepMm: Math.min(
      firstSteps.shiftStepMm,
      ...configs.slice(1).map((config) => perspectiveControlSteps(config).shiftStepMm),
    ),
    tiltStepDeg: Math.min(
      firstSteps.tiltStepDeg,
      ...configs.slice(1).map((config) => perspectiveControlSteps(config).tiltStepDeg),
    ),
  };
}

/**
 * Convert a focal length to zoomT [0,1] via the lens's pre-computed zoomEFLs.
 * Uses piecewise-linear inverse interpolation.  Clamps to [0, 1] outside range.
 */
function _eflToZoomT(fl: number, efls: number[]): number {
  if (fl <= efls[0]) return 0;
  if (fl >= efls[efls.length - 1]) return 1;
  for (let i: number = 0; i < efls.length - 1; i++) {
    if (fl >= efls[i] && fl <= efls[i + 1]) {
      const frac: number = (fl - efls[i]) / (efls[i + 1] - efls[i]);
      return (i + frac) / (efls.length - 1);
    }
  }
  return 1;
}
