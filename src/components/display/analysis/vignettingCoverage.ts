/** Reader-facing coverage notes shared by the Vignetting tab and Field Map. */

import type {
  InfinityObjectReason,
  RelativeIlluminationUnavailableReason,
  VignettingCurve,
  VignettingCurveUnavailableReason,
  VignettingFieldUnavailableReason,
} from "../../../optics/analysis.js";
import { msg } from "../../../i18n/viewerMsg.js";
import { sentences } from "../../../i18n/lists.js";

const CURVE_UNAVAILABLE: Record<VignettingCurveUnavailableReason, string> = {
  "invalid-state": msg("vignetting.reason.invalidState"),
  "unsupported-path": msg("vignetting.reason.unsupportedPath"),
  "tilted-image-plane": msg("vignetting.reason.tiltedPlane"),
  "bounding-sphere-field": msg("vignetting.reason.boundingSphere"),
};

const FIELD_UNAVAILABLE: Record<VignettingFieldUnavailableReason | RelativeIlluminationUnavailableReason, string> = {
  "no-field-launch": msg("vignetting.reason.noLaunch"),
  "unsupported-path": CURVE_UNAVAILABLE["unsupported-path"],
  "tilted-image-plane": CURVE_UNAVAILABLE["tilted-image-plane"],
  "too-many-unaimed": msg("vignetting.reason.tooManyLost"),
  "too-many-failed": msg("vignetting.reason.tooManyLost"),
  "no-image-point": msg("vignetting.reason.noImagePoint"),
  "no-annulus-reference": msg("vignetting.reason.noAnnulus"),
  "reference-sphere-missed": msg("vignetting.reason.sphereMissed"),
  "rays-not-localized": msg("vignetting.reason.notLocalized"),
  "unresolved-in-beam": msg("vignetting.reason.unresolved"),
  "cosine-map-folds": msg("vignetting.reason.cosineFolds"),
  "isolated-cell": msg("vignetting.reason.tooThin"),
  "axis-unavailable": msg("vignetting.reason.noAxis"),
};

const DESIGN_FIELD_UNAVAILABLE: Partial<typeof FIELD_UNAVAILABLE> = {
  "no-image-point": msg("vignetting.reason.noImagePointDesign"),
  "axis-unavailable": msg("vignetting.reason.noAxisDesign"),
};

/** Shown at close focus where the moved-lens analyses still launch parallel rays. */
export const MOVED_INFINITY_OBJECT_NOTE = msg("vignetting.infinityObject.moved");

const INFINITY_OBJECT_NOTE: Record<InfinityObjectReason, string> = {
  "design-path": msg("vignetting.infinityObject.designPath"),
  "no-real-object": msg("vignetting.infinityObject.noRealObject"),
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

/** Say where the last measured field lies. */
export function lastMeasuredSampleNote(angleDeg: number): string {
  return msg("vignetting.lastSample", { angle: angleDeg.toFixed(2) });
}

/** Say up to which field both annulus reference rays reach the image. */
export function annulusPairLimitNote(angleDeg: number): string {
  return msg("vignetting.pairLimit", { angle: angleDeg.toFixed(3) });
}

export function formatAnnulusCoverage(reason: AnnulusCoverageReason | null): string | null {
  if (!reason) return null;
  const { completePairLimitDeg, lastMeasuredSampleDeg } = reason;
  const measured =
    lastMeasuredSampleDeg === null ? msg("vignetting.noSample") : lastMeasuredSampleNote(lastMeasuredSampleDeg);
  return sentences([measured, annulusPairLimitNote(completePairLimitDeg)]);
}

/** Use the same field explanation for the chart and edge readouts. */
export function vignettingEdgeReason(curve: VignettingCurve): string | undefined {
  if (!curve.available) return vignettingUnavailableNote(curve);
  const edge = curve.samples.at(-1);
  const reason = edge?.unavailableReason ?? edge?.relativeIlluminationReason;
  if (!reason) return undefined;
  const text = vignettingFieldReason(curve, reason);
  const coverage = formatAnnulusCoverage(vignettingAnnulusCoverage(curve, "relativeIllumination"));
  return sentences([msg("charts.sentence", { text: `${text[0].toUpperCase()}${text.slice(1)}` }), coverage]);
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
    return [
      msg("vignetting.fieldGap", {
        angle: sample.fieldAngleDeg.toFixed(1),
        reason: vignettingFieldReason(curve, reason),
      }),
    ];
  });
  return gaps.length ? msg("vignetting.fieldGaps", { fields: gaps.join("; ") }) : null;
}
