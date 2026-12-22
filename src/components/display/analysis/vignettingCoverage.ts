/** Reader-facing coverage notes shared by the Vignetting tab and Field Map. */

import type {
  RelativeIlluminationUnavailableReason,
  VignettingCurve,
  VignettingCurveUnavailableReason,
  VignettingFieldUnavailableReason,
} from "../../../optics/analysis.js";

const CURVE_UNAVAILABLE: Record<VignettingCurveUnavailableReason, string> = {
  "invalid-state": "Vignetting needs a positive stop radius and field for this lens state.",
  "unsupported-path":
    "Vignetting is computed for centered, sequential refractive lens states; this one is folded, mirrored, diffractive, annular or a fisheye projection.",
  "tilted-image-plane": "Vignetting needs an image plane perpendicular to the optical axis.",
  "bounding-sphere-field":
    "This lens's widest fields launch on the bounding sphere, which the stop lattice does not cover.",
};

const FIELD_UNAVAILABLE: Record<VignettingFieldUnavailableReason | RelativeIlluminationUnavailableReason, string> = {
  "no-field-launch": "no chief ray to launch the field from",
  "unsupported-path": CURVE_UNAVAILABLE["unsupported-path"],
  "tilted-image-plane": CURVE_UNAVAILABLE["tilted-image-plane"],
  "too-many-unaimed": "more than 1% of the stop samples could not be aimed or traced",
  "too-many-failed": "more than 1% of the stop samples could not be aimed or traced",
  "no-image-point": "relative illumination needs the chief ray's image point",
  "no-annulus-reference": "relative illumination needs both annulus reference rays to reach the image",
  "reference-sphere-missed": "a ray misses the reference sphere, so relative illumination is not computed",
  "rays-not-localized": "rays stray too far from the image point for Rimmer's method to apply",
  "unresolved-in-beam": "unaimed or failed samples beside the beam exceed 0.35% of its transmitted samples",
  "cosine-map-folds": "the beam folds in direction-cosine space, where Rimmer's method does not apply",
  "isolated-cell": "the beam is too thin to form the cell map",
  "axis-unavailable": "relative illumination needs the axis's figure",
};

const DESIGN_FIELD_UNAVAILABLE: Partial<typeof FIELD_UNAVAILABLE> = {
  "no-image-point": "relative illumination needs an image point and exit pupil",
  "axis-unavailable": "normalization needs a measured axial beam",
};

/**
 * @param curve - unavailable vignetting result
 * @param folded - whether the lens uses a folded design path
 * @returns reason the curve cannot be drawn
 */
export function vignettingUnavailableNote(curve: VignettingCurve, folded?: boolean): string {
  return curve.reason === "unsupported-path" && folded
    ? "Vignetting needs a supported coaxial design path and an object-plane launch."
    : CURVE_UNAVAILABLE[curve.reason ?? "invalid-state"];
}

/**
 * @param curve - vignetting result with per-field statuses
 * @param illumination - include gaps specific to relative illumination
 * @returns the fields without a figure and their reasons, or null when complete
 */
export function vignettingCoverageNote(curve: VignettingCurve, illumination = true): string | null {
  const gaps = curve.samples.flatMap((sample) => {
    const reason = sample.unavailableReason ?? (illumination ? sample.relativeIlluminationReason : null);
    if (!reason) return [];
    const message = curve.shareRelativeToAxis ? DESIGN_FIELD_UNAVAILABLE[reason] : undefined;
    return [`${sample.fieldAngleDeg.toFixed(1)}°: ${message ?? FIELD_UNAVAILABLE[reason]}`];
  });
  return gaps.length ? `No figure at ${gaps.join("; ")}.` : null;
}
