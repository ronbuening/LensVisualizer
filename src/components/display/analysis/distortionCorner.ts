import type { DistortionCurveResult } from "../../../optics/analysis.js";

/** The sequential curve keeps its historical field-edge fallback. A complete reference must reach the corner. */
export function distortionCornerAvailable({ corner, fieldReference }: DistortionCurveResult): boolean {
  return corner.status === "reached" || (!fieldReference && corner.reason === "field-limit");
}

export function distortionCornerUnavailableReason({ fieldReference }: DistortionCurveResult): string {
  return fieldReference?.kind === "annulus-pair"
    ? "The whole annulus pair does not reach the corner."
    : "No chief ray reaches the corner.";
}
