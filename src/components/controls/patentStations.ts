/**
 * patentStations — turns a lens's source-published stations into the labels, notes and stepping rule that
 * DiagramControls shows in patent-positions mode.
 *
 * Pure and React-free: station provenance comes from `src/optics/publishedStations.ts`; this module only decides
 * how a station reads on a button and where focus lands when the zoom station changes.
 */
import { formatDist, formatDistanceM, isFiniteOnlyFocus } from "../../optics/optics.js";
import {
  nearestPublishedStation,
  nearestStationInGrid,
  publishedFocusStations,
  publishedStationAvailability,
  publishedStationGrid,
  publishedZoomStations,
  STATION_COORDINATE_TOLERANCE,
  type PublishedStationCoordinate,
} from "../../optics/publishedStations.js";
import type { RuntimeLens } from "../../types/optics.js";
import type { StationOption } from "./StationStepper.js";

/** Focal length in mm, to the authored precision used by the zoom slider's endpoint labels. */
function focalLengthLabel(focalLengthMm: number): string {
  return `${Number(focalLengthMm.toFixed(2))} mm`;
}

/**
 * Build one button per published zoom station.
 *
 * @param L - runtime lens object
 * @returns options whose `id` is the index into `zoomPositions`; empty for a prime
 */
export function zoomStationOptions(L: RuntimeLens): StationOption[] {
  if (!L.isZoom) return [];
  const focusRows = isFiniteOnlyFocus(L) ? publishedStationGrid(L.source).focusByZoomIndex : undefined;
  return publishedZoomStations(L)
    .filter(({ index }) => !focusRows || focusRows[index].length > 0)
    .map((station) => ({
      id: station.index,
      label: focalLengthLabel(station.focalLengthMm),
      ariaLabel: `Zoom ${focalLengthLabel(station.focalLengthMm)}`,
    }));
}

/**
 * Resolve the displayed patent position.
 * @param L - runtime lens object
 * @param zoomT - requested zoom position
 * @param focusT - requested focus position
 * @returns a source row, or null when a finite-only lens has no published focus rows
 */
export function resolvePatentStation(L: RuntimeLens, zoomT: number, focusT: number): PublishedStationCoordinate | null {
  return isFiniteOnlyFocus(L)
    ? nearestStationInGrid(publishedStationGrid(L.source), zoomT, focusT)
    : nearestPublishedStation(L, zoomT, focusT);
}

/**
 * Build one button per published focus station at a zoom station.
 *
 * A certified conjugate shows its object-to-image distance, the source's own or the one solved from the source's
 * magnification; any other row shows the focus slider's label for that keyframe, the distance at which the model is
 * in focus. The button title says which kind it is.
 *
 * @param L - runtime lens object
 * @param zoomIndex - index into `zoomPositions`; 0 for a prime
 * @param zoomT - canonical zoom slider value of that station [0, 1]
 * @returns options whose `id` is the index into `focusPositions`, ordered far to near
 */
export function focusStationOptions(L: RuntimeLens, zoomIndex: number, zoomT: number): StationOption[] {
  return publishedFocusStations(L, zoomIndex).map((station) => {
    const isInfinity = !isFiniteOnlyFocus(L) && station.isInfinity;
    const label =
      station.certifiedDistanceM !== null
        ? formatDistanceM(station.certifiedDistanceM)
        : formatDist(station.focusT, L, zoomT);
    return {
      id: station.index,
      label,
      ariaLabel: isInfinity ? "Focus infinity" : `Focus ${label}`,
      title: isInfinity
        ? "Infinity focus"
        : station.conjugate
          ? station.conjugate.sourceMagnification !== undefined
            ? `Source-certified conjugate; the distance is solved from the source's magnification: ${station.conjugate.source}`
            : `Source-certified conjugate; the distance is the source's: ${station.conjugate.source}`
          : "Source-tabulated focus row; the distance is the focus slider's label for it",
    };
  });
}

/**
 * Choose the focus position after stepping to another zoom station.
 *
 * Keep the current keyframe when the target zoom station publishes it. Otherwise use its farthest published row,
 * which is infinity for an infinity lens. Remapping object distance would land between keyframes.
 *
 * @param L - runtime lens object
 * @param targetZoomIndex - index into `zoomPositions` being stepped to
 * @param focusT - current focus slider value [0 = far endpoint, 1 = close focus]
 * @returns canonical focus slider value, or null when the destination publishes no focus row
 */
export function focusTAfterZoomStep(L: RuntimeLens, targetZoomIndex: number, focusT: number): number | null {
  const stations = publishedFocusStations(L, targetZoomIndex);
  const kept = stations.find((station) => Math.abs(station.focusT - focusT) < STATION_COORDINATE_TOLERANCE);
  return (kept ?? stations[0])?.focusT ?? (isFiniteOnlyFocus(L) ? null : 0);
}

export interface PatentStationNotes {
  /** Line under the zoom stations; undefined when there is nothing to qualify. */
  zoom?: string;
  /** Line under the focus stations; undefined when there is nothing to qualify. */
  focus?: string;
}

/**
 * Explain what the station buttons leave out at the current zoom station.
 *
 * @param L - runtime lens object
 * @param zoomIndex - current station index, 0 for a prime or undefined for an empty grid
 * @returns always-visible notes for the zoom and focus steppers
 */
export function patentStationNotes(L: RuntimeLens, zoomIndex: number | undefined): PatentStationNotes {
  const availability = publishedStationAvailability(L);
  const limit = (kind: (typeof availability.limits)[number]["kind"]) =>
    availability.limits.find((entry) => entry.kind === kind)?.text;
  if (zoomIndex === undefined) return { focus: limit("no-published-focus") };
  const composed = availability.composed
    ? "Teleconverter mounted — host-lens stations, combined focal length and f-number"
    : undefined;

  const zoomParts = [
    availability.zoomStationCount < availability.authoredZoomCount
      ? `${availability.zoomStationCount} of ${availability.authoredZoomCount} modeled zoom positions are source rows`
      : undefined,
    composed,
  ].filter(Boolean);

  const focusStations = publishedFocusStations(L, zoomIndex);
  const closeIsMissing = isFiniteOnlyFocus(L)
    ? !focusStations.some(({ focusT }) => focusT === 1)
    : focusStations.length <= 1;
  const focus =
    (isFiniteOnlyFocus(L) ? undefined : limit("focus-infinity-only")) ??
    (!L.isZoom ? limit("single-prescription") : undefined) ??
    limit("no-focus-travel") ??
    limit("no-published-focus") ??
    (closeIsMissing && L.isZoom
      ? `Close focus is not tabulated at ${focalLengthLabel(L.zoomPositions![zoomIndex])}`
      : undefined);

  return {
    zoom: zoomParts.length > 0 ? zoomParts.join(" · ") : undefined,
    /* A prime has no zoom row, so its converter note rides on the focus row. */
    focus: L.isZoom ? focus : [focus, composed].filter(Boolean).join(" · ") || undefined,
  };
}
