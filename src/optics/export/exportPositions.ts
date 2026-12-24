/**
 * Export positions — the zoom and focus stations a lens can be exported at, each with its object distance and a name.
 *
 * The stations are the ones the viewer's patent-positions mode steps through (`state/publishedStations.ts`). Positions
 * between them are left out: their gaps are this site's interpolation, not the source's numbers. For the same reason a
 * lens with another camera's sensor glass simulated behind it has none; its source lens is the one to export.
 */

import type { RuntimeLens } from "../../types/optics.js";
import { focusLabelDistanceM } from "../first-order/format.js";
import {
  publishedFocusStations,
  publishedZoomStations,
  type PublishedFocusStation,
  type PublishedZoomStation,
} from "../state/publishedStations.js";
import { prepareRuntimeState } from "../state/runtimeAdapters.js";
import type { ExportPosition } from "./exportTypes.js";

/** OSLO reads an object this many mm away, or farther, as infinite; a finite distance must stay below it. */
const INFINITE_OBJECT_MM = 1e8;
/** The viewer's zoom buttons round focal lengths to this many decimals. */
const NAME_DECIMALS = 2;
const MAX_NAME_DECIMALS = 8;

/**
 * List the positions a lens can be exported at, in zoom order and from far to near focus.
 *
 * A published station in focus for no real object ahead of the lens is left out rather than given a distance nobody
 * stated. No catalog lens has one; `npm run audit:prescription-export` lists any that appear.
 *
 * @param L - runtime lens as its source lists it, with a mounted teleconverter as part of it
 * @returns published positions with unique names
 * @throws Error for a lens with simulated sensor glass, whose rear plates and last gap no source publishes
 */
export function exportPositions(L: RuntimeLens): readonly ExportPosition[] {
  if (L.sensorStackSimulation)
    throw new Error(`${L.source.key} carries simulated sensor glass; export the source lens instead`);
  const zooms = publishedZoomStations(L);
  const focalNames = uniqueNumbers(zooms.map(({ focalLengthMm }) => focalLengthMm));
  return zooms.flatMap((zoom, i) => {
    const stations = publishedFocusStations(L, zoom.index).flatMap((focus) => {
      const object = objectPlacement(L, zoom, focus);
      return object ? [{ focus, ...object }] : [];
    });
    const distanceNames = uniqueNumbers(stations.map(({ distanceM }) => distanceM));
    return stations.map(({ focus, ...object }, j) => ({
      name: [L.isZoom ? `${focalNames[i]}mm` : null, distanceNames[j] === null ? "inf" : `${distanceNames[j]}m`]
        .filter((part) => part !== null)
        .join("-"),
      zoomIndex: zoom.index,
      focusIndex: focus.index,
      zoomT: zoom.zoomT,
      focusT: focus.focusT,
      focalLengthMm: zoom.focalLengthMm,
      fNumber: zoom.fNumber,
      ...object,
    }));
  });
}

/**
 * Look a position up in the lens's own list, so that nothing else can be exported.
 *
 * @param L - runtime lens
 * @param position - position from `exportPositions`, or its station indices
 * @returns the lens's own record of that position
 * @throws RangeError when the source does not publish it
 */
export function publishedExportPosition(
  L: RuntimeLens,
  { zoomIndex, focusIndex }: Pick<ExportPosition, "zoomIndex" | "focusIndex">,
): ExportPosition {
  const found = exportPositions(L).find(
    (position) => position.zoomIndex === zoomIndex && position.focusIndex === focusIndex,
  );
  if (!found) throw new RangeError(`${L.source.key} publishes no position at stations ${zoomIndex}/${focusIndex}`);
  return found;
}

type ObjectPlacement = Pick<ExportPosition, "distanceM" | "objectDistanceMm" | "distanceCertified">;

/** The distance the source certifies for the station, else the one the focus slider shows for its keyframe. */
function objectPlacement(
  L: RuntimeLens,
  { zoomT }: PublishedZoomStation,
  { focusT, isInfinity, conjugate, certifiedDistanceM }: PublishedFocusStation,
): ObjectPlacement | null {
  if (isInfinity) return { distanceM: null, objectDistanceMm: null, distanceCertified: true };
  const state = prepareRuntimeState(L, focusT, zoomT);
  const first = state.surfaces[0];
  const distanceM = certifiedDistanceM ?? focusLabelDistanceM(focusT, L, zoomT);
  if (distanceM === null) return null;
  const objectDistanceMm =
    conjugate?.distanceReference === "first-surface"
      ? conjugate.objectDistanceMm
      : distanceM * 1000 - (state.imgZ - first.z);
  const clearsFront = objectDistanceMm > -Math.min(0, first.profile.sag(first.sd));
  return clearsFront && objectDistanceMm < INFINITE_OBJECT_MM
    ? { distanceM, objectDistanceMm, distanceCertified: conjugate !== null }
    : null;
}

/** Numbers as short text that still tells different values apart; null stays null. */
function uniqueNumbers(values: readonly (number | null)[]): (string | null)[] {
  for (let decimals = NAME_DECIMALS; ; decimals++) {
    const names = values.map((value) => (value === null ? null : String(Number(value.toFixed(decimals)))));
    if (new Set(names).size === new Set(values).size || decimals === MAX_NAME_DECIMALS) return names;
  }
}
