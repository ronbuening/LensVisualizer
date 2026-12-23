import type { AnalysisTab } from "../AnalysisDrawer.js";
import { msg } from "../../../i18n/viewerMsg.js";
import { isFiniteOnlyFocus, isFixedFocus } from "../../../optics/optics.js";
import type { RuntimeLens } from "../../../types/optics.js";

/* Array order is display order in the mobile tab strip and the desktop analysis dock.
   `description` is the dock button's hover/focus tooltip. */
export const ANALYSIS_TABS = [
  {
    id: "summary",
    label: msg("analysis.summary.label"),
    description: msg("analysis.summary.description"),
  },
  {
    id: "aberrations",
    label: msg("analysis.aberrations.label"),
    description: msg("analysis.aberrations.description"),
  },
  {
    id: "chromatic",
    label: msg("analysis.chromatic.label"),
    description: msg("analysis.chromatic.description"),
  },
  {
    id: "coma",
    label: msg("analysis.coma.label"),
    description: msg("analysis.coma.description"),
  },
  {
    id: "mtf",
    label: msg("analysis.mtf.label"),
    description: msg("analysis.mtf.description"),
  },
  {
    id: "bokeh",
    label: msg("analysis.bokeh.label"),
    description: msg("analysis.bokeh.description"),
  },
  {
    id: "distortion",
    label: msg("analysis.distortion.label"),
    description: msg("analysis.distortion.description"),
  },
  {
    id: "breathing",
    label: msg("analysis.breathing.label"),
    description: msg("analysis.breathing.description"),
  },
  {
    id: "vignetting",
    label: msg("analysis.vignetting.label"),
    description: msg("analysis.vignetting.description"),
  },
  {
    id: "pupils",
    label: msg("analysis.pupils.label"),
    description: msg("analysis.pupils.description"),
  },
  {
    id: "fieldMap",
    label: msg("analysis.fieldMap.label"),
    description: msg("analysis.fieldMap.description"),
    dock: "zoom-column",
  },
] as const satisfies readonly AnalysisTab[];

/**
 * Resolve the Breathing tooltip for the lens's focus range.
 * @param lens - lens whose analysis controls are shown
 * @param otherLens - second lens when both panes share a dock
 * @returns analysis tab definitions in display order
 */
export function analysisTabsForLens(lens: RuntimeLens, otherLens?: RuntimeLens): readonly AnalysisTab[] {
  if (!isFiniteOnlyFocus(lens) && (!otherLens || !isFiniteOnlyFocus(otherLens))) return ANALYSIS_TABS;
  const description =
    isFixedFocus(lens) && (!otherLens || isFixedFocus(otherLens))
      ? msg("analysis.breathing.descriptionFixedFocus")
      : otherLens
        ? msg("analysis.breathing.descriptionFinitePair")
        : msg("analysis.breathing.descriptionFinite");
  return ANALYSIS_TABS.map((tab) => (tab.id === "breathing" ? { ...tab, description } : tab));
}
