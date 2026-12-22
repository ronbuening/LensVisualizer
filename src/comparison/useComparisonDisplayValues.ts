/**
 * useComparisonDisplayValues — derived readouts for comparison-mode chrome.
 *
 * ComparisonContent needs a handful of computed values to drive the shared
 * slider bar. Pulling that calculation into a dedicated hook keeps the content
 * component focused on routing between the success and error UI states.
 */

import { useMemo } from "react";
import { eflAtFocus, paraxialWorkingFNumberForRuntimeLens, stopSemiDiameterForFNumber } from "../optics/optics.js";
import type { ParaxialWorkingFNumberResult } from "../optics/optics.js";
import { isComparisonOk, type ComparisonLensesResult } from "./useComparisonMode.js";
import type { AperturePairResult, FocusPairResult, ZoomPairResult } from "./comparisonSliders.js";
import type { RuntimeLens } from "../types/optics.js";

interface UseComparisonDisplayValuesParams {
  comparisonLenses: ComparisonLensesResult;
  focusPair: FocusPairResult | null;
  aperturePair: AperturePairResult | null;
  zoomPair: ZoomPairResult | null;
  showEffectiveAperture: boolean;
}

const NO_WORKING_F_NUMBER: ParaxialWorkingFNumberResult = { status: "unavailable", reason: "no-stop" };

function useLensDisplayValues(
  L: RuntimeLens | null,
  focusT: number,
  zoomT: number,
  fNumber: number,
  showEffectiveAperture: boolean,
) {
  const dynamicEfl = useMemo(() => (L ? eflAtFocus(focusT, zoomT, L) : 0), [L, focusT, zoomT]);
  // Focus changes the working f-number, but the physical iris follows only zoom and marked aperture.
  const stopSD = useMemo(
    () => (showEffectiveAperture && L ? stopSemiDiameterForFNumber(fNumber, zoomT, L) : null),
    [showEffectiveAperture, L, fNumber, zoomT],
  );
  const paraxialWorkingFNum = useMemo<ParaxialWorkingFNumberResult>(
    () => (L && stopSD !== null ? paraxialWorkingFNumberForRuntimeLens(stopSD, focusT, zoomT, L) : NO_WORKING_F_NUMBER),
    [L, stopSD, focusT, zoomT],
  );
  return { dynamicEfl, paraxialWorkingFNum };
}

/**
 * Build the derived focal-length and f-number readouts needed by the shared
 * comparison sliders.
 *
 * @param params - comparison build result, resolved slider positions and aperture readout visibility
 * @returns normalized lens handles and display-oriented derived values
 */
export default function useComparisonDisplayValues({
  comparisonLenses,
  focusPair,
  aperturePair,
  zoomPair,
  showEffectiveAperture,
}: UseComparisonDisplayValuesParams) {
  const ok = isComparisonOk(comparisonLenses);
  const LA = ok ? comparisonLenses.LA : null;
  const LB = ok ? comparisonLenses.LB : null;
  const a = useLensDisplayValues(
    LA,
    focusPair?.focusA ?? 0,
    zoomPair?.zoomA ?? 0,
    aperturePair?.fNumberA ?? 1,
    showEffectiveAperture,
  );
  const b = useLensDisplayValues(
    LB,
    focusPair?.focusB ?? 0,
    zoomPair?.zoomB ?? 0,
    aperturePair?.fNumberB ?? 1,
    showEffectiveAperture,
  );

  return {
    ok,
    LA,
    LB,
    dynamicEflA: a.dynamicEfl,
    dynamicEflB: b.dynamicEfl,
    paraxialWorkingFNumA: a.paraxialWorkingFNum,
    paraxialWorkingFNumB: b.paraxialWorkingFNum,
  };
}
