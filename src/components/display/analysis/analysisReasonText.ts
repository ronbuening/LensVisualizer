/** The sentence for each reason an analysis has no result; the engine reports codes (`src/optics/analysis/reasons.ts`). */
import type { AnalysisUnavailableReason } from "../../../optics/analysis.js";
import { msg } from "../../../i18n/viewerMsg.js";

const REASON_TEXT: Record<AnalysisUnavailableReason, string> = {
  "finite-focus": msg("reasons.finiteFocus"),
  "finite-focus-moved-pupils": msg("reasons.finiteFocusMovedPupils"),
  "axial-plane-field-curvature": msg("reasons.axialFieldCurvature"),
  "axial-plane-coma": msg("reasons.axialComa"),
  "axial-plane-chromatic": msg("reasons.axialChromatic"),
  "axial-plane-distortion": msg("reasons.axialDistortion"),
  "axial-plane-vignetting": msg("reasons.axialVignetting"),
  "axial-plane-mtf": msg("reasons.axialMtf"),
  "axial-plane-working-f-number": msg("reasons.axialWorkingFNumber"),
  "obstructed-stop": msg("reasons.obstructedStop"),
  "vignetting-moved-path": msg("reasons.vignettingMovedPath"),
  "field-moved-path": msg("reasons.fieldMovedPath"),
  "section-not-movement-aware": msg("reasons.notMovementAware"),
  "breathing-folded-path": msg("reasons.breathingFolded"),
  "finite-launch-not-modelled": msg("reasons.finiteLaunch"),
  "spherical-side-plane": msg("reasons.sphericalSidePlane"),
  "annulus-pair-blocked": msg("reasons.annulusPairBlocked"),
  "axial-focus-virtual": msg("reasons.focusVirtual"),
  "axial-rays-parallel": msg("reasons.raysParallel"),
  "too-few-axial-pairs": msg("reasons.tooFewPairs"),
  "no-open-marginal-zone": msg("reasons.noOpenMarginal"),
  "no-marginal-pair": msg("reasons.noMarginalPair"),
  "best-focus-unreachable": msg("reasons.bestFocusUnreachable"),
  "aperture-closed": msg("reasons.apertureClosed"),
  "defocus-too-small": msg("reasons.defocusTooSmall"),
  "no-axial-field": msg("reasons.noAxialField"),
  "no-transmitted-annulus": msg("reasons.noTransmittedAnnulus"),
  "too-few-blur-rays": msg("reasons.tooFewBlurRays"),
  "no-axial-direction": msg("reasons.noAxialDirection"),
  "defocus-planes-unreachable": msg("reasons.defocusPlanesUnreachable"),
};

/** Say why an analysis has no result. */
export function analysisReasonText(reason: AnalysisUnavailableReason): string {
  return REASON_TEXT[reason];
}
