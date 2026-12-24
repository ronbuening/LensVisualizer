/** Reader-facing text of a paraxial working f-number, shared by the single-lens and comparison aperture controls. */
import { formatFNumber } from "../../optics/optics.js";
import type { ParaxialWorkingFNumberResult } from "../../optics/optics.js";
import { msg } from "../../i18n/viewerMsg.js";

type UnavailableReason = Extract<ParaxialWorkingFNumberResult, { status: "unavailable" }>["reason"];

const UNAVAILABLE_REASON: Record<UnavailableReason, string> = {
  "folded-path": msg("viewer.aperture.workingFolded"),
  "no-stop": msg("viewer.aperture.workingNoStop"),
  "degenerate-trace": msg("viewer.aperture.workingDegenerate"),
};

/**
 * Format a paraxial working f-number, or say why the state has none.
 *
 * @param result - paraxial working f-number result
 * @returns e.g. "f/3.2", or "f/# unavailable (not defined on a folded path)"
 */
export function formatParaxialWorkingFNumber(result: ParaxialWorkingFNumberResult): string {
  return result.status === "computed"
    ? `f/${formatFNumber(result.value)}`
    : msg("viewer.aperture.workingUnavailable", { reason: UNAVAILABLE_REASON[result.reason] });
}
