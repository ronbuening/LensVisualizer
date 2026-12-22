/**
 * Request-facing EFL readouts and sampled breathing series over first-order cores.
 */

import { eflAtPreparedState, foldedEFLAtState } from "../../first-order/focusBreathing.js";
import { prepareState } from "../../state/preparedGeometry.js";
import { runtimeView } from "../../prescription/runtimeView.js";
import { eflAtZoom } from "../../state/stationTables.js";
import { formatDist } from "../../first-order/format.js";
import { isFiniteOnlyFocus, isFixedFocus } from "../../state/focusDistance.js";
import type { PreparedGeometry } from "../../types.js";
import type { AnalysisRequest } from "../request.js";

/**
 * Read the current EFL using the prepared request's controls.
 * @param request - current focus/zoom/aberration geometry
 * @returns effective focal length in mm
 */
export function computeFocusEFL(request: AnalysisRequest): number {
  return eflAtPreparedState(request.preparedGeometry);
}

export interface BreathingSample {
  focusT: number;
  efl: number;
  breathingPercent: number;
  distanceLabel: string;
}

const FOLDED_BREATHING_REASON = "Focus breathing needs a first-order solve this folded path does not have yet.";

type BreathingUnavailable = { reason: typeof FOLDED_BREATHING_REASON };

const SAMPLE_COUNT = 21;

/**
 * Trace the far-end EFL at the current zoom and default aberration setting.
 * @param state - prepared optical geometry supplying the lens and zoom
 * @returns row-0 effective focal length in mm
 */
export function farEndEFL(state: PreparedGeometry): number {
  return eflAtPreparedState(prepareState(state.lens, 0, state.zoomT, 0));
}

/**
 * @param state - the current folded geometry
 * @param currentEFL - solved current EFL if the caller already has its cardinals
 * @returns focal length change from the solved far-end reference, or why it is unavailable
 */
export function foldedBreathingAtState(
  state: PreparedGeometry,
  currentEFL = foldedEFLAtState(state),
): { referenceEFL: number; percent: number } | BreathingUnavailable {
  if (currentEFL === null) return { reason: FOLDED_BREATHING_REASON };
  const referenceEFL =
    state.focusT === 0 && state.aberrationT === 0
      ? currentEFL
      : foldedEFLAtState(prepareState(state.lens, 0, state.zoomT, 0));
  if (referenceEFL === null || Math.abs(referenceEFL) <= 1e-9) return { reason: FOLDED_BREATHING_REASON };
  return { referenceEFL, percent: (100 * (currentEFL - referenceEFL)) / referenceEFL };
}

/**
 * Sample the intrinsic breathing curve, preserving the chart's zero-aberration inputs.
 * @param request - current focus marker and zoom geometry; aberration is intentionally omitted
 * @returns sorted focus samples including both endpoints and the current focus
 */
export function computeFocusBreathingSeries(request: AnalysisRequest): BreathingSample[] | BreathingUnavailable {
  const state = request.preparedGeometry;
  const { lens, zoomT, focusT: currentFocusT } = state;
  const L = runtimeView(lens);
  if (isFixedFocus(lens)) return [];
  const folded = lens.flags.isFoldedOptics;
  const farEndState = folded ? prepareState(lens, 0, zoomT, 0) : undefined;
  const referenceEFL = farEndState
    ? foldedEFLAtState(farEndState)
    : isFiniteOnlyFocus(lens)
      ? farEndEFL(state)
      : L.isZoom
        ? eflAtZoom(zoomT, L)
        : L.EFL;
  if (referenceEFL === null || (folded && Math.abs(referenceEFL) <= 1e-9)) {
    return { reason: FOLDED_BREATHING_REASON };
  }
  const points = new Set<number>([0, 1, currentFocusT]);
  for (let i = 0; i < SAMPLE_COUNT; i++) points.add(i / (SAMPLE_COUNT - 1));

  const samples: BreathingSample[] = [];
  for (const focusT of [...points].sort((a, b) => a - b)) {
    const pointState = prepareState(lens, focusT, zoomT, 0);
    const efl = folded ? (focusT === 0 ? referenceEFL : foldedEFLAtState(pointState)) : eflAtPreparedState(pointState);
    if (efl === null) return { reason: FOLDED_BREATHING_REASON };
    samples.push({
      focusT,
      efl,
      breathingPercent: Math.abs(referenceEFL) > 1e-9 ? (100 * (efl - referenceEFL)) / referenceEFL : 0,
      distanceLabel: formatDist(focusT, L, zoomT),
    });
  }
  return samples;
}
