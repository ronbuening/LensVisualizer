/** Shared mapping from the aperture slider to the lens's attainable marked f-number. */
import { fopenAtZoomClamped } from "./runtimeAdapters.js";
import { clampStationControl, interpolateStationTable } from "./stationTables.js";
import type { RuntimeLens } from "../../types/optics.js";

/**
 * Largest marked f-number the iris reaches at a zoom position.
 *
 * @param zoomT - normalized zoom slider, 0=wide and 1=tele
 * @param L - runtime lens object
 * @returns the maker's smallest aperture, exact at both zoom ends where they differ
 */
export function maxFstopAtZoom(zoomT: number, L: RuntimeLens): number {
  if (!L.zoomMaxFstops) return L.maxFstop;
  return interpolateStationTable(clampStationControl(zoomT), L.zoomMaxFstops, "last");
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
