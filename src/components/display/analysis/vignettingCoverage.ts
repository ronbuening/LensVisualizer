/** Reader-facing coverage notes shared by the Vignetting tab and Field Map. */

import type {
  InfinityObjectReason,
  RelativeIlluminationUnavailableReason,
  VignettingCurve,
  VignettingCurveUnavailableReason,
  VignettingFieldUnavailableReason,
} from "../../../optics/analysis.js";

const CURVE_UNAVAILABLE: Record<VignettingCurveUnavailableReason, string> = {
  "invalid-state": "Vignetting needs a positive stop radius and field for this lens state.",
  "unsupported-path":
    "The stop lattice does not support fisheye projections, diffractive or tilted optical surfaces, or folded systems without a resolved imaging path.",
  "tilted-image-plane":
    "Vignetting requires a centred image plane perpendicular to the optical axis and facing along it.",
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

/** Shown at close focus where the moved-lens analyses still launch parallel rays. */
export const MOVED_INFINITY_OBJECT_NOTE =
  "With lens movements applied, vignetting still traces an object at infinity, so corner light at this focus distance is approximate.";

const INFINITY_OBJECT_NOTE: Record<InfinityObjectReason, string> = {
  "design-path":
    "Mirror and centrally obstructed lenses are still traced with an object at infinity, so corner light at this focus distance is approximate.",
  "no-real-object":
    "The modeled spacings bring no real object into focus at this setting, so vignetting is traced with an object at infinity and corner light is approximate.",
};

/** Shown at close focus while the rays still come from infinity; null when the curve's launch matches the focus. */
export function vignettingObjectNote(curve: VignettingCurve): string | null {
  return curve.infinityObjectReason ? INFINITY_OBJECT_NOTE[curve.infinityObjectReason] : null;
}

/** Describe why the stop lattice could not draw the curve. */
export function vignettingUnavailableNote(curve: VignettingCurve): string {
  return CURVE_UNAVAILABLE[curve.reason ?? "invalid-state"];
}

type VignettingSample = VignettingCurve["samples"][number];
type VignettingMeasure = "relativeIllumination" | "unvignettedFraction";

interface AnnulusCoverageReason {
  completePairLimitDeg: number;
  lastMeasuredSampleDeg: number | null;
}

/** Keep the optical branch limit separate from the last sample displayed for this measure. */
export function vignettingAnnulusCoverage(
  curve: VignettingCurve,
  measure: VignettingMeasure,
  isDisplayed: (sample: VignettingSample) => boolean = () => true,
): AnnulusCoverageReason | null {
  const last = curve.samples.findLast((sample) => sample[measure] !== null && isDisplayed(sample));
  return annulusCoverageReason(curve.completePairLimitDeg, last?.fieldAngleDeg);
}

export function annulusCoverageReason(
  completePairLimitDeg: number | undefined,
  lastMeasuredSampleDeg: number | undefined,
): AnnulusCoverageReason | null {
  if (completePairLimitDeg === undefined || (lastMeasuredSampleDeg ?? -Infinity) >= completePairLimitDeg) return null;
  return { completePairLimitDeg, lastMeasuredSampleDeg: lastMeasuredSampleDeg ?? null };
}

export function formatAnnulusCoverage(reason: AnnulusCoverageReason | null): string | null {
  if (!reason) return null;
  const { completePairLimitDeg, lastMeasuredSampleDeg } = reason;
  const measured =
    lastMeasuredSampleDeg === null
      ? "No measured sample is available."
      : `The last measured sample is at ${lastMeasuredSampleDeg.toFixed(2)}°.`;
  return `${measured} The complete annulus-pair limit is ${completePairLimitDeg.toFixed(3)}°.`;
}

/** Use the same field explanation for the chart and edge readouts. */
export function vignettingEdgeReason(curve: VignettingCurve): string | undefined {
  if (!curve.available) return vignettingUnavailableNote(curve);
  const edge = curve.samples.at(-1);
  const reason = edge?.unavailableReason ?? edge?.relativeIlluminationReason;
  if (!reason) return undefined;
  const text = vignettingFieldReason(curve, reason);
  const coverage = formatAnnulusCoverage(vignettingAnnulusCoverage(curve, "relativeIllumination"));
  return [`${text[0].toUpperCase()}${text.slice(1)}.`, coverage].filter(Boolean).join(" ");
}

function vignettingFieldReason(curve: VignettingCurve, reason: keyof typeof FIELD_UNAVAILABLE): string {
  return (curve.shareRelativeToAxis ? DESIGN_FIELD_UNAVAILABLE[reason] : undefined) ?? FIELD_UNAVAILABLE[reason];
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
    return [`${sample.fieldAngleDeg.toFixed(1)}°: ${vignettingFieldReason(curve, reason)}`];
  });
  return gaps.length ? `No figure at ${gaps.join("; ")}.` : null;
}
