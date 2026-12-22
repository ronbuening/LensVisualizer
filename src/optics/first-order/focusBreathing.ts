/**
 * Focus-breathing helper — current-state effective focal length for focus/zoom positions.
 *
 * Shares the first-order EFL calculation between prepared requests and compatibility callers.
 */

import { interpolateStationTable, clampStationControl } from "../state/stationTables.js";
import type { RuntimeLens } from "../../types/optics.js";
import { isInfinityFocus } from "../state/focusDistance.js";
import { compiledLensFromRuntime } from "../prescription/identity.js";
import { prepareState } from "../state/preparedGeometry.js";
import type { PreparedGeometry } from "../types.js";
import { runtimeView } from "../prescription/runtimeView.js";
import { traceParaxialSurfaces } from "../math/paraxial.js";
import { computeCardinalElementsFromState } from "./cardinals.js";

/**
 * Compute effective focal length for the current focus and zoom state.
 *
 * Folded paths use encounter-order cardinals where supported and the build-time EFL otherwise.
 * Sequential paths preserve the build-time EFL at infinity/default aberration and trace a
 * unit-height paraxial ray at other states.
 *
 * @param focusT - normalized focus slider, 0=infinity and 1=close focus
 * @param zoomT - normalized zoom slider, 0=wide and 1=tele
 * @param L - runtime lens object
 * @param aberrationT - normalized aberration spacing slider
 * @returns current effective focal length in mm
 */
export function eflAtFocus(focusT: number, zoomT: number, L: RuntimeLens, aberrationT = 0): number {
  if (!L.isFoldedOptics && isInfinityFocus(L, focusT) && aberrationT === 0) {
    return buildEFL(L, zoomT);
  }
  const state = prepareState(compiledLensFromRuntime(L), focusT, zoomT, aberrationT);
  return eflFromPreparedSurfaces(state, L);
}

/**
 * Compute current EFL from prepared geometry.
 * @param state - prepared focus/zoom/aberration geometry
 * @returns effective focal length in mm
 */
export function eflAtPreparedState(state: PreparedGeometry): number {
  const L = runtimeView(state.lens);
  const { focusT, zoomT, aberrationT } = state;
  if (!state.lens.flags.isFoldedOptics && isInfinityFocus(state.lens, focusT) && aberrationT === 0) {
    return buildEFL(L, zoomT);
  }
  return eflFromPreparedSurfaces(state, L);
}

function eflFromPreparedSurfaces(state: PreparedGeometry, L: RuntimeLens): number {
  const efl = state.lens.flags.isFoldedOptics ? foldedEFLAtState(state) : eflFromSurfaces(state.surfaces);
  return efl ?? buildEFL(L, state.zoomT);
}

/**
 * @param state - prepared folded geometry
 * @returns the encounter-order focal length, or null when the path has no supported solve
 */
export function foldedEFLAtState(state: PreparedGeometry): number | null {
  return state.lens.flags.isFoldedOptics
    ? (computeCardinalElementsFromState(state)?.distances.efl.valueMm ?? null)
    : null;
}

function buildEFL(L: RuntimeLens, zoomT: number): number {
  return L.isZoom && L.zoomEFLs ? interpolateStationTable(clampStationControl(zoomT), L.zoomEFLs) : L.EFL;
}

function eflFromSurfaces(surfaces: Parameters<typeof traceParaxialSurfaces>[0]): number | null {
  const trace = traceParaxialSurfaces(surfaces, 1, 0, { skipLastTransfer: true });
  // Paraxial power: EFL = -1 / u' for a unit-height collimated basis ray.
  return Math.abs(trace.u) < 1e-15 ? null : -1 / trace.u;
}
