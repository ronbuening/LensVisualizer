/** Shared mapping from the aperture slider to the lens's attainable marked f-number. */
import { fopenAtZoomClamped } from "./runtimeAdapters.js";
import { clampStationControl } from "./stationTables.js";
import { lerp } from "../math/numerics.js";
import type { RuntimeLens } from "../../types/optics.js";

/** Control round-off that still counts as a zoom end: comparison mode can reach tele at 1 - 1e-16. */
const ZOOM_END_TOLERANCE = 1e-9;

/**
 * Smallest aperture the maker states for a zoom position.
 *
 * @param zoomT - normalized zoom slider, 0=wide and 1=tele
 * @param L - runtime lens object
 * @returns the marked f-number, or null between the ends of a zoom whose two ends differ
 */
export function statedMaxFstopAtZoom(zoomT: number, L: RuntimeLens): number | null {
  if (!L.zoomMaxFstops) return L.maxFstop;
  const t = clampStationControl(zoomT);
  if (t <= ZOOM_END_TOLERANCE) return L.zoomMaxFstops[0];
  if (t >= 1 - ZOOM_END_TOLERANCE) return L.zoomMaxFstops[1];
  return null;
}

/**
 * Largest marked f-number the iris reaches at a zoom position.
 *
 * A maker states it at the zoom ends only. The iris closes to nearly one smallest opening, so the limit between them
 * follows the wide-open f-number: their ratio runs evenly over the slider from its wide to its tele value. It stays
 * between the two stated figures, which also keeps it on the aperture slider.
 *
 * @param zoomT - normalized zoom slider, 0=wide and 1=tele
 * @param L - runtime lens object
 * @returns the maker's smallest aperture, exact at both zoom ends where they differ
 */
export function maxFstopAtZoom(zoomT: number, L: RuntimeLens): number {
  const stated = statedMaxFstopAtZoom(zoomT, L);
  if (stated !== null) return stated;
  const [wide, tele] = L.zoomMaxFstops!;
  const ratio = lerp(wide / fopenAtZoomClamped(0, L), tele / fopenAtZoomClamped(1, L), zoomT);
  const limit = fopenAtZoomClamped(zoomT, L) * ratio;
  return Math.min(Math.max(limit, Math.min(wide, tele)), Math.max(wide, tele));
}

/**
 * Keep the requested f-number fixed across zoom, limited by the current wide-open and smallest apertures.
 *
 * @param stopdownT - normalized aperture slider, 0=wide open and 1=maximum f-number
 * @param zoomT - normalized zoom slider, 0=wide and 1=tele
 * @param L - runtime lens object
 * @returns attainable marked f-number, before any close-focus correction
 */
export function fNumberAtStopdown(stopdownT: number, zoomT: number, L: RuntimeLens): number {
  const requested = L.FOPEN * Math.pow(L.maxFstop / L.FOPEN, stopdownT);
  return Math.max(Math.min(requested, maxFstopAtZoom(zoomT, L)), fopenAtZoomClamped(zoomT, L));
}
