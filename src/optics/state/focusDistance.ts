/** Focus-distance endpoints follow the same normalized station coordinates as zoom gaps. */
import type { RuntimeLens } from "../../types/optics.js";
import { clampStationControl, closeFocusAtZoom, farFocusAtZoom } from "./stationTables.js";

/**
 * Treat focus below this control as infinity for distance labels and remapping, EFL
 * (including perspective field scale), f-number and magnification summaries,
 * pupil-aberration paraxial baselines, and the traced conjugate correction.
 */
export const FOCUS_INFINITY_CUTOFF = 0.003;

/** The focus-range declaration, as a runtime lens or a compiled lens carries it. */
type FocusRanged = Pick<RuntimeLens, "focusRange">;

/** Whether the lens declares `focus.range`: keyframe 0 is then a finite far or fixed state, never infinity. */
export function isFiniteOnlyFocus(L: FocusRanged): boolean {
  return L.focusRange !== undefined;
}

/** Whether the lens has one fixed finite focus state; its focus control always resolves to 0. */
export function isFixedFocus(L: FocusRanged): boolean {
  return L.focusRange?.kind === "fixed";
}

/**
 * Whether the focus control reads as an object at infinity. Never on a finite-only lens.
 * MTF instead requires exact-zero focus on an infinity-capable lens for collimated launch.
 */
export function isInfinityFocus(L: FocusRanged, focusT: number): boolean {
  return L.focusRange === undefined && focusT < FOCUS_INFINITY_CUTOFF;
}

/** Slider-convention focus distance in metres; null at infinity or for an invalid distance. */
export function focusDistanceAt(focusT: number, L: RuntimeLens, zoomT = 0): number | null {
  if (L.focusRange?.kind === "finite")
    return finiteRangeDistance(focusT, farFocusAtZoom(zoomT, L)!, closeFocusAtZoom(zoomT, L));
  if (isInfinityFocus(L, focusT)) return null;
  const distance = isFixedFocus(L) ? farFocusAtZoom(zoomT, L)! : closeFocusAtZoom(zoomT, L) / focusT;
  return Number.isFinite(distance) && distance > 0 ? distance : null;
}

/** Preserve object distance when the modeled close-focus endpoint changes. */
export function remapFocusDistance(focusT: number, previousCloseM: number, nextCloseM: number): number {
  if (focusT < FOCUS_INFINITY_CUTOFF || previousCloseM <= 0 || nextCloseM <= 0) return 0;
  return Math.min(1, (focusT * nextCloseM) / previousCloseM);
}

/** Distance at a focus control that is linear in reciprocal distance between a finite far end and the close end. */
function finiteRangeDistance(focusT: number, farM: number, closeM: number): number | null {
  const t = clampStationControl(focusT);
  const distance = t === 0 || farM === closeM ? farM : t === 1 ? closeM : 1 / ((1 - t) / farM + t / closeM);
  return Number.isFinite(distance) && distance > 0 ? distance : null;
}

/**
 * Focus control at which the slider convention reads a distance: the inverse of `focusDistanceAt`.
 *
 * @param distanceM - object-to-image distance in metres; `Infinity` for infinity
 * @param L - runtime lens
 * @param zoomT - normalized zoom control
 * @returns focus control, held at the end the distance lies beyond; 0 for fixed focus
 */
export function focusAtDistance(distanceM: number, L: RuntimeLens, zoomT = 0): number {
  const close = closeFocusAtZoom(zoomT, L);
  if (!L.focusRange) return close > 0 ? Math.min(1, close / distanceM) : 0;
  const far = farFocusAtZoom(zoomT, L)!;
  if (!(far > close) || distanceM >= far) return 0;
  if (distanceM <= close) return 1;
  // Solve for reciprocal travel without subtracting nearly equal reciprocals.
  return ((far - distanceM) / (far - close)) * (close / distanceM);
}

export { closeFocusAtZoom, farFocusAtZoom } from "./stationTables.js";
