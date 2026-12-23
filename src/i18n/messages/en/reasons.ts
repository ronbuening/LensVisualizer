import type { Message } from "../../types.js";

/** Why an analysis has no result, one sentence per code in `src/optics/analysis/reasons.ts`. */
export const reasons = {
  "reasons.finiteFocus": "Not available for finite-focus lenses yet: this analysis traces an object at infinity.",
  "reasons.finiteFocusMovedPupils":
    "Not available for finite-focus lenses yet: perspective pupil sampling traces an object at infinity.",
  /* "Folded" is a mirror lens; its image plane must be perpendicular to the axis. */
  "reasons.axialFieldCurvature":
    "Field curvature and astigmatism require an axial image plane on a folded optical path.",
  "reasons.axialComa": "Coma analysis requires an axial image plane on a folded optical path.",
  "reasons.axialChromatic": "Chromatic analysis requires an axial image plane on a folded optical path.",
  "reasons.axialDistortion": "Folded distortion requires an axial image plane.",
  "reasons.axialVignetting": "Vignetting requires an axial image plane on a folded optical path.",
  "reasons.axialMtf": "MTF requires an axial image plane on a folded optical path.",
  "reasons.axialWorkingFNumber": "Working f-number requires an axial image plane on a folded optical path.",
  "reasons.obstructedStop": "This analysis section is not available for a centrally obstructed stop yet.",
  "reasons.vignettingMovedPath": "Vignetting on this optical path is available in the centred state.",
  "reasons.fieldMovedPath":
    "Fixed-sensor field analysis is not available for this optical path while tilt or shift is active.",
  "reasons.notMovementAware":
    "This analysis section is not movement-aware yet. Centered-lens results are suppressed while tilt or shift is active.",
  "reasons.breathingFolded": "Focus breathing needs a first-order solve this folded path does not have yet.",
  "reasons.finiteLaunch": "Finite-distance launch is not modelled on this optical path yet.",
  /* Spherical aberration. A zone is a ring of the stop; an annulus is the open ring of an obstructed stop. */
  "reasons.sphericalSidePlane": "Spherical aberration is unsupported on a side-facing image plane.",
  "reasons.annulusPairBlocked": "The M1 annulus reference pair is blocked at this aperture.",
  "reasons.focusVirtual": "The axial focus is virtual, upstream of the final physical encounter.",
  "reasons.raysParallel": "The transmitted rays are parallel, so there is no finite axial crossing.",
  "reasons.tooFewPairs": "Too few paired rays follow the design path for spherical aberration.",
  "reasons.noOpenMarginal": "No marginal candidate transmits through the open annulus.",
  "reasons.noMarginalPair": "No marginal pair follows the design path.",
  "reasons.bestFocusUnreachable": "The sampled rays cannot all reach the best-focus plane after their final encounter.",
  "reasons.apertureClosed": "The aperture is closed.",
  "reasons.defocusTooSmall": "The defocus offset is too small to classify blur (minimum 0.5 µm).",
  "reasons.noAxialField": "No on-axis field geometry is available.",
  "reasons.noTransmittedAnnulus": "No transmitted annulus is available at this aperture.",
  "reasons.tooFewBlurRays": "Too few design-path rays reach the image for blur classification.",
  "reasons.noAxialDirection": "The final beam has no axial direction.",
  "reasons.defocusPlanesUnreachable": "Too few rays reach both defocus planes after their final encounter.",
} as const satisfies Record<`reasons.${string}`, Message>;
