/** Availability and fail-closed guards for analysis sections. */

import type { PerspectiveTraceContext } from "../perspective/trace.js";
import type { RuntimeLens } from "../../types/optics.js";
import { isFiniteOnlyFocus } from "../state/focusDistance.js";

type FocusRange = Pick<RuntimeLens, "focusRange">;

/** Granular analysis families that can migrate to moved optics independently. */
export type AnalysisSectionId =
  | "summary"
  | "spherical-aberration"
  | "field-curvature"
  | "chromatic"
  | "coma"
  | "mtf"
  | "bokeh"
  | "distortion"
  | "vignetting"
  | "pupils"
  | "breathing";

export type AnalysisSectionMode = "centered" | "intrinsic" | "perspective" | "unavailable";

export interface AnalysisSectionAvailability {
  section: AnalysisSectionId;
  available: boolean;
  movementActive: boolean;
  mode: AnalysisSectionMode;
  reason: string | null;
}

/**
 * Sections whose values describe the intrinsic lens and remain valid while
 * the complete optical stack moves relative to the fixed camera.
 */
const MOVEMENT_INVARIANT_SECTIONS = new Set<AnalysisSectionId>(["summary", "spherical-aberration", "breathing"]);

/**
 * Movement-aware analysis adapters are registered here only after their jobs
 * consume PerspectiveTraceContext and have fixture-backed movement tests.
 */
const MOVEMENT_AWARE_SECTIONS = new Set<AnalysisSectionId>([
  "field-curvature",
  "chromatic",
  "coma",
  "bokeh",
  "distortion",
  "vignetting",
  "pupils",
]);

export class AnalysisSectionUnavailableError extends Error {
  readonly section: AnalysisSectionId;

  constructor(section: AnalysisSectionId, reason: string) {
    super(reason);
    this.name = "AnalysisSectionUnavailableError";
    this.section = section;
  }
}

function finiteFocusAnalysisReason(
  section: AnalysisSectionId,
  lens: FocusRange | undefined,
  perspective = false,
): string | null {
  if (!lens || !isFiniteOnlyFocus(lens)) return null;
  switch (section) {
    case "spherical-aberration":
    case "field-curvature":
    case "chromatic":
    case "coma":
    case "bokeh":
    case "distortion":
    case "vignetting":
      return "Not available for finite-focus lenses yet: this analysis traces an object at infinity.";
    case "pupils":
      return perspective
        ? "Not available for finite-focus lenses yet: perspective pupil sampling traces an object at infinity."
        : null;
    default:
      return null;
  }
}

/**
 * Reject a collimated-only analysis when the lens models only finite objects.
 * @param section - analysis section being computed
 * @param lens - focus range from the prepared lens
 * @param perspective - whether the entry point samples the moved optics
 * @returns when the launch is supported
 */
export function assertFiniteFocusAnalysisAvailable(
  section: AnalysisSectionId,
  lens: FocusRange,
  perspective = false,
): void {
  const reason = finiteFocusAnalysisReason(section, lens, perspective);
  if (reason) throw new AnalysisSectionUnavailableError(section, reason);
}

/** Resolve one section against its focus and movement prerequisites. */
export function analysisSectionAvailability(
  section: AnalysisSectionId,
  perspectiveTraceContext: PerspectiveTraceContext | null | undefined,
  lens?: FocusRange,
): AnalysisSectionAvailability {
  const movementActive = perspectiveTraceContext?.pose.active ?? false;
  const reason = finiteFocusAnalysisReason(section, lens, movementActive);
  if (reason) return { section, available: false, movementActive, mode: "unavailable", reason };
  if (!movementActive) {
    return { section, available: true, movementActive: false, mode: "centered", reason: null };
  }
  if (MOVEMENT_INVARIANT_SECTIONS.has(section)) {
    return { section, available: true, movementActive: true, mode: "intrinsic", reason: null };
  }
  if (MOVEMENT_AWARE_SECTIONS.has(section)) {
    return { section, available: true, movementActive: true, mode: "perspective", reason: null };
  }
  return {
    section,
    available: false,
    movementActive: true,
    mode: "unavailable",
    reason:
      "This analysis section is not movement-aware yet. Centered-lens results are suppressed while tilt or shift is active.",
  };
}

/** Throw a typed error when a caller bypasses the UI availability check. */
export function assertAnalysisSectionAvailable(
  section: AnalysisSectionId,
  perspectiveTraceContext: PerspectiveTraceContext | null | undefined,
): AnalysisSectionAvailability {
  const availability = analysisSectionAvailability(section, perspectiveTraceContext);
  if (!availability.available) {
    throw new AnalysisSectionUnavailableError(section, availability.reason!);
  }
  return availability;
}

/**
 * Guard a legacy centered accessor after its section has gained a moved-lens job.
 *
 * A perspective-capable section is available while movement is active, but its
 * old centered result is not. Callers must select the explicitly named
 * `computePerspective*` accessor instead of silently mixing coordinate frames.
 */
export function assertCenteredAnalysisSectionAvailable(
  section: AnalysisSectionId,
  perspectiveTraceContext: PerspectiveTraceContext | null | undefined,
): AnalysisSectionAvailability {
  const availability = assertAnalysisSectionAvailable(section, perspectiveTraceContext);
  if (availability.mode === "perspective") {
    throw new AnalysisSectionUnavailableError(
      section,
      `The legacy centered ${section} result is suppressed while tilt or shift is active. Use its movement-aware perspective accessor.`,
    );
  }
  return availability;
}
