import type { DistortionCurveResult } from "../../../optics/analysis.js";
import { msg } from "../../../i18n/viewerMsg.js";

/** The sequential curve keeps its historical field-edge fallback. A complete reference must reach the corner. */
export function distortionCornerAvailable({ corner, fieldReference }: DistortionCurveResult): boolean {
  return corner.status === "reached" || (!fieldReference && corner.reason === "field-limit");
}

export function distortionCornerUnavailableReason({ fieldReference }: DistortionCurveResult): string {
  return fieldReference?.kind === "annulus-pair" ? msg("distortion.cornerNoAnnulus") : msg("distortion.cornerNoChief");
}
