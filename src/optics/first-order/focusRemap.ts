/** Focus controls for a requested distance — the inverse of the focus label, for zoom changes and shared sliders. */

import type { RuntimeLens } from "../../types/optics.js";
import { findCompiledLens } from "../prescription/identity.js";
import { modeledFocusDistanceAt } from "../state/fieldAdapters.js";
import {
  FOCUS_INFINITY_CUTOFF,
  closeFocusAtZoom,
  farFocusAtZoom,
  focusAtDistance,
  isFiniteOnlyFocus,
  isFixedFocus,
  isInfinityFocus,
} from "../state/focusDistance.js";
import { clampStationControl } from "../state/stationTables.js";
import { focusLabelDistanceM } from "./format.js";

/** Halvings of the focus travel: enough to place the control within 1e-12. */
const INVERSE_LABEL_HALVINGS = 40;

/** Relative slack that lets a request for the close end land on it despite rounding. */
const CLOSE_END_SLACK = 1e-12;

/** A usable label distance, or null where the lens has none and the authored distance stands in. */
function finiteLabelDistance(focusT: number, L: RuntimeLens, zoomT: number): number | null {
  const distance = focusLabelDistanceM(focusT, L, zoomT);
  return distance !== null && Number.isFinite(distance) && distance > 0 ? distance : null;
}

/**
 * Distances the focus labels read at the two ends of the focus control.
 *
 * @param L - runtime lens
 * @param zoomT - normalized zoom control
 * @returns metres; the authored distances where an end has no modeled one, and a null far end for infinity
 */
export function focusLabelEnds(L: RuntimeLens, zoomT = 0): { closeM: number; farM: number | null } {
  const closeM = finiteLabelDistance(1, L, zoomT) ?? closeFocusAtZoom(zoomT, L);
  if (!isFiniteOnlyFocus(L)) return { closeM, farM: null };
  return { closeM, farM: finiteLabelDistance(0, L, zoomT) ?? farFocusAtZoom(zoomT, L) };
}

/**
 * Focus control at which the focus label reads a distance: the inverse of `focusLabelDistanceM`.
 *
 * A lens whose travel passes its nearest distance, around 1:1, reads some distances twice. The control stays on the
 * side before the turn, and the close end is reached at the close end's own distance.
 *
 * @param distanceM - object-to-image distance in metres; `Infinity` for infinity
 * @param L - runtime lens
 * @param zoomT - normalized zoom control
 * @returns focus control in [0, 1], held at the end the distance lies beyond; 0 for fixed focus
 */
export function focusAtLabelDistance(distanceM: number, L: RuntimeLens, zoomT = 0): number {
  if (isFixedFocus(L)) return 0;
  const closeM = finiteLabelDistance(1, L, zoomT);
  const modeled = !L.isFoldedOptics && findCompiledLens(L) && modeledFocusDistanceAt(1, L, zoomT) !== null;
  if (!modeled || closeM === null) return focusAtDistance(distanceM, L, zoomT);
  if (distanceM <= closeM * (1 + CLOSE_END_SLACK)) return 1;

  let far = 0;
  if (isFiniteOnlyFocus(L)) {
    if (distanceM >= (focusLabelDistanceM(0, L, zoomT) ?? Infinity)) return 0;
  } else {
    // Labels start at the infinity cutoff. A farther request takes whichever is nearer in inverse distance.
    far = FOCUS_INFINITY_CUTOFF;
    const cutoffM = focusLabelDistanceM(far, L, zoomT) ?? Infinity;
    if (distanceM >= cutoffM) return distanceM > 2 * cutoffM ? 0 : far;
  }
  let close = 1;
  for (let i = 0; i < INVERSE_LABEL_HALVINGS; i++) {
    const middle = (far + close) / 2;
    if ((focusLabelDistanceM(middle, L, zoomT) ?? Infinity) > distanceM) far = middle;
    else close = middle;
  }
  return close;
}

/**
 * Preserve the labelled object distance across a zoom change, clamped to the destination's focus range.
 *
 * An end of the control stays an end while its authored distance does not call for a move, so the small spread
 * between the stations' own rows does not pull the slider off it.
 *
 * @param focusT - focus control at the zoom being left
 * @param L - runtime lens
 * @param fromZoomT - zoom control being left
 * @param toZoomT - zoom control being entered
 * @returns focus control at the destination zoom; 0 for fixed focus and at infinity
 */
export function remapFocusAcrossZoom(focusT: number, L: RuntimeLens, fromZoomT: number, toZoomT: number): number {
  if (isFixedFocus(L) || isInfinityFocus(L, focusT)) return 0;
  const control = clampStationControl(focusT);
  const close = closeFocusAtZoom(toZoomT, L);
  const far = farFocusAtZoom(toZoomT, L);
  if (far !== null && !(far > close)) return 0;
  if (fromZoomT === toZoomT) return control;
  if (control === 1 && close >= closeFocusAtZoom(fromZoomT, L)) return 1;
  if (control === 0 && far !== null && far <= farFocusAtZoom(fromZoomT, L)!) return 0;
  const distanceM = focusLabelDistanceM(control, L, fromZoomT);
  return distanceM === null ? control : focusAtLabelDistance(distanceM, L, toZoomT);
}
