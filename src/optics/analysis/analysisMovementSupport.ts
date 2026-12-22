/** Availability and fail-closed guards for analysis sections. */

import type { PerspectiveTraceContext } from "../perspective/trace.js";
import type { RuntimeLens } from "../../types/optics.js";
import type { CompiledLens } from "../types.js";
import { isAxialImagePlane, resolvedImagePlaneToPlane3 } from "../prescription/interactions.js";
import { runtimeView } from "../prescription/runtimeView.js";
import { isFiniteOnlyFocus } from "../state/focusDistance.js";
import { stopInnerBlockedSemiDiameter } from "../trace/stopObstruction.js";

type FocusRange = Pick<RuntimeLens, "focusRange">;
type AnalysisAvailabilityLens = FocusRange | RuntimeLens | CompiledLens;
type AnalysisPathClass = "folded-clear" | "folded-annular" | "sequential-annular";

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
  unsupportedPath?: AnalysisPathClass;
}

const AXIAL_PLANE_REASONS: Partial<Record<AnalysisSectionId, string>> = {
  "field-curvature": "Field curvature and astigmatism require an axial image plane on a folded optical path.",
  coma: "Coma analysis requires an axial image plane on a folded optical path.",
  chromatic: "Chromatic analysis requires an axial image plane on a folded optical path.",
  distortion: "Folded distortion requires an axial image plane.",
  vignetting: "Vignetting requires an axial image plane on a folded optical path.",
  mtf: "MTF requires an axial image plane on a folded optical path.",
};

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

export function opticalPathClass(lens: AnalysisAvailabilityLens | undefined): AnalysisPathClass | null {
  if (!lens) return null;
  if ("constructionSurfaces" in lens) {
    if (lens.flags.isFoldedOptics) return opticalPathClass(runtimeView(lens));
    // A sequential obstruction can only come from the stop itself. Avoid assembling a runtime view here.
    const innerSd = lens.constructionSurfaces[lens.stop.surfaceIndex]?.innerSd ?? 0;
    return innerSd > 0 && Number.isFinite(innerSd) ? "sequential-annular" : null;
  }
  if (!("S" in lens)) return null;
  const obstructed = stopInnerBlockedSemiDiameter(lens) > 0;
  if (lens.isFoldedOptics) return obstructed ? "folded-annular" : "folded-clear";
  return obstructed ? "sequential-annular" : null;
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

/**
 * Resolve one section against its focus, optical path and movement prerequisites.
 * @param section - analysis the caller would like to run
 * @param perspectiveTraceContext - fixed-sensor trace context when tilt or shift is active
 * @param lens - runtime or compiled lens, or just its focus range for focus-only checks
 * @returns the supported computation mode or the reason the section is refused
 */
export function analysisSectionAvailability(
  section: AnalysisSectionId,
  perspectiveTraceContext: PerspectiveTraceContext | null | undefined,
  lens?: AnalysisAvailabilityLens,
): AnalysisSectionAvailability {
  const movementActive = perspectiveTraceContext?.pose.active ?? false;
  const reason = finiteFocusAnalysisReason(section, lens, movementActive);
  if (reason) return { section, available: false, movementActive, mode: "unavailable", reason };
  const path = opticalPathClass(lens);
  const axialReason = AXIAL_PLANE_REASONS[section];
  if (axialReason && (path === "folded-clear" || path === "folded-annular") && lens) {
    const plane =
      "constructionSurfaces" in lens
        ? lens.imagePlane
        : "imagePlane" in lens && lens.imagePlane
          ? resolvedImagePlaneToPlane3(lens.imagePlane)
          : null;
    if ((plane && !isAxialImagePlane(plane)) || (section === "field-curvature" && movementActive)) {
      return {
        section,
        available: false,
        movementActive,
        mode: "unavailable",
        unsupportedPath: path,
        reason: axialReason,
      };
    }
  }
  if (path === "sequential-annular" && (section === "spherical-aberration" || section === "field-curvature")) {
    return {
      section,
      available: false,
      movementActive,
      mode: "unavailable",
      unsupportedPath: path,
      reason: "This analysis section is not available for a centrally obstructed stop yet.",
    };
  }
  if (movementActive && path && path !== "sequential-annular" && section === "vignetting") {
    return {
      section,
      available: false,
      movementActive,
      mode: "unavailable",
      unsupportedPath: path,
      reason: "Vignetting on this optical path is available in the centred state.",
    };
  }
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
  lens?: AnalysisAvailabilityLens,
): AnalysisSectionAvailability {
  const availability = analysisSectionAvailability(section, perspectiveTraceContext, lens);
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
  lens?: AnalysisAvailabilityLens,
): AnalysisSectionAvailability {
  const availability = assertAnalysisSectionAvailable(section, perspectiveTraceContext, lens);
  if (availability.mode === "perspective") {
    throw new AnalysisSectionUnavailableError(
      section,
      `The legacy centered ${section} result is suppressed while tilt or shift is active. Use its movement-aware perspective accessor.`,
    );
  }
  return availability;
}
