/**
 * Source-published stations of a lens: the authored zoom stations and focus keyframes the cited source tabulates.
 *
 * Authored stations are interpolation control points. `LensData.publishedStations` and `finiteConjugates` say which
 * of them come from the source; this module turns that provenance into slider coordinates so the viewer can step
 * through source configurations only. It reads lens data and never changes tracing: `buildLens()` and the analyses
 * stay unaware of it, and a converter-mounted system keeps its host's stations.
 *
 * Coordinates follow the variable-gap interpolator: zoom station `i` of `n` sits at `zoomT = i / (n - 1)` and focus
 * keyframe `j` at `focusPositions[j]`, so a station reproduces its authored gap row.
 */
import type { CanonicalLens } from "../prescription/canonical.js";
import type { FiniteConjugate, PublishedStations, RuntimeLens } from "../../types/optics.js";
import { focusDistanceAt, isFiniteOnlyFocus, isFixedFocus } from "./focusDistance.js";
import { getGroupMovementAvailability } from "../analysis/summary/groupMovement.js";
import { DEFAULT_FOCUS_POSITIONS, zoomIndexToT } from "./stationTables.js";
import { prepareState } from "./preparedGeometry.js";
import { compiledLensFromRuntime } from "../prescription/identity.js";
import { sourceDocumentKind, type LensSourceKind } from "../../utils/catalog/lensPatentMetadata.js";

/** Slider-coordinate tolerance for "on a station"; matches the finite-conjugate station match in MTF. */
export const STATION_COORDINATE_TOLERANCE = 1e-8;

/* ── Types ── */

/** The lens-data fields that decide which stations are published; `LensData` satisfies it. */
export interface PublishedStationSource {
  publishedStations?: PublishedStations;
  finiteConjugates?: readonly FiniteConjugate[];
  zoomPositions?: readonly number[] | null;
  focusPositions?: readonly number[];
  focusRange?: RuntimeLens["focusRange"];
}

/** One published station in both index and slider coordinates. */
export interface PublishedStationCoordinate {
  /** Index into `zoomPositions`; 0 for a prime. */
  zoomIndex: number;
  /** Canonical zoom slider value [0 = first station, 1 = last]. */
  zoomT: number;
  /** Index into `focusPositions`; 0 is the far or fixed state. */
  focusIndex: number;
  /** Canonical focus slider value [0 = far end, 1 = close end]. */
  focusT: number;
}

/** Published stations in slider coordinates, computed from lens data alone. */
export interface PublishedStationGrid {
  /** Authored zoom stations; 1 for a prime. */
  zoomCount: number;
  /** Published zoom stations in ascending order. */
  zoom: { index: number; zoomT: number }[];
  /** Published focus keyframes per authored zoom station; empty where no focus row is certified. */
  focusByZoomIndex: { index: number; focusT: number }[][];
}

export interface PublishedZoomStation {
  /** Index into `zoomPositions`; 0 for a prime. */
  index: number;
  zoomT: number;
  /** Authored station focal length in mm (`zoomPositions[index]`); the lens EFL for a prime. */
  focalLengthMm: number;
  /** Computed paraxial EFL at the station, in mm. */
  eflMm: number;
  /** Wide-open f-number the model uses at the station. */
  fNumber: number;
}

export interface PublishedFocusStation {
  /** Index into `focusPositions`; 0 is the far or fixed state. */
  index: number;
  focusT: number;
  isInfinity: boolean;
  /** Slider-convention focus distance in metres; a label, not a source claim. Null at infinity or if invalid. */
  distanceM: number | null;
  /** Source-certified conjugate at this station, when the lens declares one. */
  conjugate: FiniteConjugate | null;
  /**
   * The certified conjugate's object-to-image distance in metres, whichever reference it is stated from: a source
   * claim, or solved from the source's magnification when the conjugate carries `sourceMagnification`. Null without
   * a conjugate.
   */
  certifiedDistanceM: number | null;
}

export type PublishedStationLimitKind =
  | "single-prescription"
  | "no-focus-travel"
  | "no-published-focus"
  | "focus-infinity-only"
  | "single-zoom-station";

/** Why a lens offers fewer published stations than its sliders suggest. */
export interface PublishedStationLimit {
  kind: PublishedStationLimitKind;
  text: string;
}

export interface PublishedStationAvailability {
  /** True when there are two or more published stations to step between. */
  available: boolean;
  zoomStationCount: number;
  authoredZoomCount: number;
  /** Largest number of focus stations (infinity included) at any published zoom station. */
  maxFocusStationCount: number;
  limits: PublishedStationLimit[];
  /** Set for a host + converter system: stations are the host's, focal lengths and f-numbers are computed. */
  composed: { teleconverterName: string; hostName: string } | null;
}

/** How the single-prescription note names a lens's source; "source" when the lens records none. */
const SINGLE_PRESCRIPTION_SOURCE: Readonly<Record<LensSourceKind, string>> = {
  patent: "patent",
  "maker-document": "maker-document",
  literature: "literature",
};

/* ── Grid from lens data ── */

function isIndexInRange(value: unknown, min: number, max: number): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;
}

/**
 * Resolve the published stations of a lens from its data, without building it.
 *
 * Defaults: every authored zoom station is published, with infinity implied on lenses that reach it.
 * A finite-only lens needs explicit provenance for every focus row, including row 0.
 *
 * @param data - lens data (or the subset of fields that decide provenance)
 * @returns published zoom stations and, per authored zoom station, its published focus keyframes
 */
export function publishedStationGrid(data: PublishedStationSource | CanonicalLens): PublishedStationGrid {
  if ("kind" in data) {
    const stations = data.zoom?.stations;
    const zoomCount = stations?.length ?? 1;
    const indices = stations ? stations.flatMap((station, i) => (station.published ? [i] : [])) : [0];
    const impliedFocus = data.focus.range === undefined ? [0] : [];
    const focus = Array.from({ length: zoomCount }, (_, i) => {
      if (!indices.includes(i)) return new Set<number>();
      return new Set([...impliedFocus, ...(stations?.[i].publishedFocus ?? data.focus.published ?? [])]);
    });
    for (const conjugate of data.focus.conjugates ?? []) {
      if (indices.includes(conjugate.zoomStation)) focus[conjugate.zoomStation].add(conjugate.keyframe);
    }
    return {
      zoomCount,
      zoom: indices.map((index) => ({ index, zoomT: zoomIndexToT(index, zoomCount) })),
      focusByZoomIndex: focus.map((set) =>
        [...set].sort((a, b) => a - b).map((index) => ({ index, focusT: data.focus.keyframes[index] })),
      ),
    };
  }
  const zoomCount = data.zoomPositions && data.zoomPositions.length >= 2 ? data.zoomPositions.length : 1;
  const focusPositions =
    data.focusPositions && data.focusPositions.length >= 2 ? data.focusPositions : DEFAULT_FOCUS_POSITIONS;
  const declared = data.publishedStations;
  const finiteOnly = isFiniteOnlyFocus(data);

  const declaredZoom = declared?.zoom?.filter((index) => isIndexInRange(index, 0, zoomCount - 1));
  const zoomIndices =
    declaredZoom && (finiteOnly || declaredZoom.length > 0)
      ? [...new Set(declaredZoom)].sort((a, b) => a - b)
      : Array.from({ length: zoomCount }, (_, index) => index);

  const focusSets: Set<number>[] = Array.from({ length: zoomCount }, () => new Set<number>());
  if (!finiteOnly) for (const zoomIndex of zoomIndices) focusSets[zoomIndex].add(0);
  const firstFocusIndex = finiteOnly ? 0 : 1;
  const lastFocusIndex = isFixedFocus(data) ? 0 : focusPositions.length - 1;

  const addFocus = (zoomIndex: number, focusIndex: unknown) => {
    if (zoomIndices.includes(zoomIndex) && isIndexInRange(focusIndex, firstFocusIndex, lastFocusIndex)) {
      focusSets[zoomIndex].add(focusIndex);
    }
  };
  const declaredFocus = declared?.focus;
  if (declaredFocus) {
    declaredFocus.forEach((entry, position) => {
      if (Array.isArray(entry)) {
        if (position < zoomCount) for (const focusIndex of entry) addFocus(position, focusIndex);
      } else {
        for (const zoomIndex of zoomIndices) addFocus(zoomIndex, entry);
      }
    });
  }
  for (const conjugate of data.finiteConjugates ?? []) {
    const zoomIndex = Math.round(conjugate.zoomT * (zoomCount - 1));
    const focusIndex = focusPositions.findIndex(
      (focusT) => Math.abs(focusT - conjugate.focusT) < STATION_COORDINATE_TOLERANCE,
    );
    if (isIndexInRange(zoomIndex, 0, zoomCount - 1)) addFocus(zoomIndex, focusIndex);
  }

  return {
    zoomCount,
    zoom: zoomIndices.map((index) => ({ index, zoomT: zoomIndexToT(index, zoomCount) })),
    focusByZoomIndex: focusSets.map((set) =>
      [...set].sort((a, b) => a - b).map((index) => ({ index, focusT: focusPositions[index] })),
    ),
  };
}

/**
 * Snap slider coordinates to the nearest published station.
 *
 * The zoom station is chosen first, among stations with a published focus row. Ties go to the lower zoom and focus
 * indices, so snapping a station returns the same station.
 *
 * @param grid - published stations from `publishedStationGrid`
 * @param zoomT - zoom slider value [0, 1]; non-finite values read as 0
 * @param focusT - focus slider value [0 = far end, 1 = close end]; non-finite values read as 0
 * @returns the station in index and canonical slider coordinates, or null when no focus row is published
 */
export function nearestStationInGrid(
  grid: PublishedStationGrid,
  zoomT: number,
  focusT: number,
): PublishedStationCoordinate | null {
  const targetZoomT = Number.isFinite(zoomT) ? zoomT : 0;
  const targetFocusT = Number.isFinite(focusT) ? focusT : 0;
  let zoomStation: PublishedStationGrid["zoom"][number] | undefined;
  for (const candidate of grid.zoom) {
    if (grid.focusByZoomIndex[candidate.index].length === 0) continue;
    if (!zoomStation || Math.abs(candidate.zoomT - targetZoomT) < Math.abs(zoomStation.zoomT - targetZoomT)) {
      zoomStation = candidate;
    }
  }
  if (!zoomStation) return null;
  const focusStations = grid.focusByZoomIndex[zoomStation.index];
  let focusStation = focusStations[0];
  for (const candidate of focusStations) {
    if (Math.abs(candidate.focusT - targetFocusT) < Math.abs(focusStation.focusT - targetFocusT)) {
      focusStation = candidate;
    }
  }
  return {
    zoomIndex: zoomStation.index,
    zoomT: zoomStation.zoomT,
    focusIndex: focusStation.index,
    focusT: focusStation.focusT,
  };
}

/* ── Runtime-lens views ── */

/**
 * List the published zoom stations of a lens with their focal length and wide-open f-number.
 *
 * @param L - runtime lens object
 * @returns published zoom stations in ascending order; one pseudo station at index 0 for a prime
 */
export function publishedZoomStations(L: RuntimeLens): PublishedZoomStation[] {
  return publishedStationGrid(L.source).zoom.map(({ index, zoomT }) => ({
    index,
    zoomT,
    focalLengthMm: L.zoomPositions?.[index] ?? L.EFL,
    eflMm: L.zoomEFLs?.[index] ?? L.EFL,
    fNumber: L.zoomFOPENs?.[index] ?? L.FOPEN,
  }));
}

/**
 * List the published focus stations at one zoom station in focus order.
 *
 * @param L - runtime lens object
 * @param zoomStationIndex - index into `zoomPositions`; 0 for a prime
 * @returns published focus keyframes at that zoom station; empty when the zoom station is not published
 */
export function publishedFocusStations(L: RuntimeLens, zoomStationIndex = 0): PublishedFocusStation[] {
  const grid = publishedStationGrid(L.source);
  const zoomT = zoomIndexToT(zoomStationIndex, grid.zoomCount);
  return (grid.focusByZoomIndex[zoomStationIndex] ?? []).map(({ index, focusT }) => {
    const source = L.source.focus.conjugates?.find((c) => c.keyframe === index && c.zoomStation === zoomStationIndex);
    const conjugate: FiniteConjugate | null = source
      ? {
          focusT,
          zoomT,
          objectDistanceMm: source.objectDistanceMm,
          distanceReference: source.distanceReference,
          ...(source.sourceMagnification !== undefined && { sourceMagnification: source.sourceMagnification }),
          source: source.source,
        }
      : null;
    const isInfinity = !isFiniteOnlyFocus(L) && index === 0;
    return {
      index,
      focusT,
      isInfinity,
      distanceM: isInfinity ? null : focusDistanceAt(focusT, L, zoomT),
      conjugate,
      certifiedDistanceM: conjugate ? certifiedObjectToImageM(L, conjugate) : null,
    };
  });
}

/**
 * Object-to-image distance of a certified conjugate, in metres. A first-surface distance adds the prepared state's
 * total track, the same placement the MTF object point uses.
 */
function certifiedObjectToImageM(L: RuntimeLens, conjugate: FiniteConjugate): number {
  if (conjugate.distanceReference === "image-plane") return conjugate.objectDistanceMm / 1000;
  const state = prepareState(compiledLensFromRuntime(L), conjugate.focusT, conjugate.zoomT);
  return (conjugate.objectDistanceMm + state.imgZ - state.z[0]) / 1000;
}

/**
 * Snap slider coordinates to the nearest published station of a lens.
 *
 * @param L - runtime lens object
 * @param zoomT - zoom slider value [0, 1]
 * @param focusT - focus slider value [0 = far end, 1 = close end]
 * @returns the station in index and canonical slider coordinates; (0, infinity) for a single-prescription prime
 * @throws RangeError when no focus position is published
 */
export function nearestPublishedStation(L: RuntimeLens, zoomT: number, focusT: number): PublishedStationCoordinate {
  const station = nearestStationInGrid(publishedStationGrid(L.source), zoomT, focusT);
  if (!station) throw new RangeError("No focus position is certified as source-tabulated");
  return station;
}

/**
 * Test whether a slider state is a published station.
 *
 * @param L - runtime lens object
 * @param zoomT - zoom slider value [0, 1]
 * @param focusT - focus slider value [0 = infinity, 1 = close focus]
 * @param aberrationT - aberration-control value; any non-neutral setting is off-station
 * @returns true when the state matches a published station within `STATION_COORDINATE_TOLERANCE`
 */
export function isOnPublishedStation(L: RuntimeLens, zoomT: number, focusT: number, aberrationT = 0): boolean {
  if (Math.abs(aberrationT) > STATION_COORDINATE_TOLERANCE) return false;
  const station = nearestStationInGrid(publishedStationGrid(L.source), zoomT, focusT);
  return (
    station !== null &&
    Math.abs(station.zoomT - zoomT) < STATION_COORDINATE_TOLERANCE &&
    Math.abs(station.focusT - focusT) < STATION_COORDINATE_TOLERANCE
  );
}

/**
 * Summarize how many published stations a lens offers and why there are not more.
 *
 * @param L - runtime lens object
 * @returns station counts, the limits that apply, and the converter pairing for a composed system
 */
export function publishedStationAvailability(L: RuntimeLens): PublishedStationAvailability {
  const grid = publishedStationGrid(L.source);
  const focusCounts = grid.zoom.map(({ index }) => grid.focusByZoomIndex[index].length);
  const stationCount = focusCounts.reduce((total, count) => total + count, 0);
  const maxFocusStationCount = Math.max(0, ...focusCounts);

  const limits: PublishedStationLimit[] = [];
  if (stationCount === 1) {
    const sourceKind = sourceDocumentKind(L.source.source);
    const source = sourceKind ? SINGLE_PRESCRIPTION_SOURCE[sourceKind] : "source";
    limits.push({ kind: "single-prescription", text: `Single ${source} prescription — no other tabulated positions` });
  }
  if (maxFocusStationCount === 0) {
    limits.push({ kind: "no-published-focus", text: "No focus position is certified as source-tabulated" });
  } else if (maxFocusStationCount === 1 && !isFiniteOnlyFocus(L)) {
    limits.push(
      getGroupMovementAvailability(L).focus
        ? /* Absence of a flag cannot tell a reconstructed close-focus row from one not yet reviewed. */
          { kind: "focus-infinity-only", text: "No close-focus position is certified as source-tabulated" }
        : { kind: "no-focus-travel", text: "Focus travel is not modeled" },
    );
  } else if (isFixedFocus(L)) {
    limits.push({ kind: "no-focus-travel", text: "Focus is fixed" });
  }
  if (L.isZoom && grid.zoom.length === 1) {
    limits.push({ kind: "single-zoom-station", text: "The source tabulates one zoom position" });
  }

  const converter = L.attachedTeleconverter;
  return {
    available: stationCount > 1,
    zoomStationCount: grid.zoom.length,
    authoredZoomCount: grid.zoomCount,
    maxFocusStationCount,
    limits,
    composed: converter ? { teleconverterName: converter.name, hostName: converter.hostName } : null,
  };
}
