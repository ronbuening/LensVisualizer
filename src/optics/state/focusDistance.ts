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
 * The one infinity predicate: the focus control reads as an object at infinity. Never on a finite-only lens.
 * Use this instead of comparing `focusT` with the cutoff, with 0, or a keyframe index with 0.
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
 * Preserve object distance across a zoom change, clamped to the destination's focus range.
 *
 * @param focusT - focus control at the zoom being left
 * @param L - runtime lens
 * @param fromZoomT - zoom control being left
 * @param toZoomT - zoom control being entered
 * @returns focus control at the destination zoom; 0 for fixed focus
 */
export function remapFocusAcrossZoom(focusT: number, L: RuntimeLens, fromZoomT: number, toZoomT: number): number {
  if (!L.focusRange) return remapFocusDistance(focusT, closeFocusAtZoom(fromZoomT, L), closeFocusAtZoom(toZoomT, L));
  if (L.focusRange.kind === "fixed") return 0;
  const far = farFocusAtZoom(toZoomT, L)!;
  const close = closeFocusAtZoom(toZoomT, L);
  if (!(far > close)) return 0;
  const fromFar = farFocusAtZoom(fromZoomT, L)!;
  const fromClose = closeFocusAtZoom(fromZoomT, L);
  if (far === fromFar && close === fromClose) return clampStationControl(focusT);
  const distance = finiteRangeDistance(focusT, fromFar, fromClose);
  if (distance === null || distance >= far) return 0;
  if (distance <= close) return 1;
  // Solve for reciprocal travel without subtracting nearly equal reciprocals.
  return ((far - distance) / (far - close)) * (close / distance);
}

export { closeFocusAtZoom, farFocusAtZoom } from "./stationTables.js";
