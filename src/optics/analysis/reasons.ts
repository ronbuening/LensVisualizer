/**
 * Why an analysis has no result for a lens state.
 *
 * Analyses also run in workers, which cannot see the page's language, so they report one of these codes.
 * `src/components/display/analysis/analysisReasonText.ts` holds the sentence for each.
 */

/** Why a whole section is refused (`analysisMovementSupport.ts`). */
export type SectionUnavailableReason =
  | "finite-focus"
  | "finite-focus-moved-pupils"
  | "axial-plane-field-curvature"
  | "axial-plane-coma"
  | "axial-plane-chromatic"
  | "axial-plane-distortion"
  | "axial-plane-vignetting"
  | "axial-plane-mtf"
  | "obstructed-stop"
  | "vignetting-moved-path"
  | "field-moved-path"
  | "section-not-movement-aware";

/** Why the axial-path spherical aberration or its blur character has no value (`aberration/spherical.ts`). */
export type SphericalUnavailableReason =
  | "spherical-side-plane"
  | "annulus-pair-blocked"
  | "axial-focus-virtual"
  | "axial-rays-parallel"
  | "too-few-axial-pairs"
  | "no-open-marginal-zone"
  | "no-marginal-pair"
  | "best-focus-unreachable"
  | "aperture-closed"
  | "defocus-too-small"
  | "no-axial-field"
  | "no-transmitted-annulus"
  | "too-few-blur-rays"
  | "no-axial-direction"
  | "defocus-planes-unreachable";

/** Why a Summary figure has no value (`summary/`). */
export type SummaryUnavailableReason =
  | "breathing-folded-path"
  | "finite-launch-not-modelled"
  | "axial-plane-working-f-number";

export type AnalysisUnavailableReason =
  | SectionUnavailableReason
  | SphericalUnavailableReason
  | SummaryUnavailableReason;
