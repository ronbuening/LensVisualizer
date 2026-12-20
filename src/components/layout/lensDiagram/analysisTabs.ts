import type { AnalysisTab } from "../AnalysisDrawer.js";
import { isFiniteOnlyFocus, isFixedFocus } from "../../../optics/optics.js";
import type { RuntimeLens } from "../../../types/optics.js";

/* Array order is display order in the mobile tab strip and the desktop analysis dock.
   `description` is the dock button's hover/focus tooltip. */
export const ANALYSIS_TABS = [
  {
    id: "summary",
    label: "SUMMARY",
    description: "Key first-order numbers and headline aberrations at the current focus, zoom, and aperture.",
  },
  {
    id: "aberrations",
    label: "ABERRATIONS",
    description: "Spherical aberration, field curvature, and astigmatism.",
  },
  {
    id: "chromatic",
    label: "CHROMATIC",
    description: "Longitudinal (LoCA) and lateral (TCA) color error, with per-wavelength focus and ray fans.",
  },
  {
    id: "coma",
    label: "COMA",
    description: "Off-axis ray footprints and fans showing comatic flare across the field.",
  },
  {
    id: "mtf",
    label: "MTF",
    description: "Simulated contrast transfer across image height and spatial frequency at the current lens settings.",
  },
  {
    id: "bokeh",
    label: "BOKEH",
    description: "Shape and structure of out-of-focus point images across the field.",
  },
  {
    id: "distortion",
    label: "DISTORTION",
    description: "Barrel or pincushion distortion: how straight lines bend toward the frame edges.",
  },
  {
    id: "breathing",
    label: "BREATHING",
    description: "How field of view and focal length shift as focus moves from infinity to close range.",
  },
  {
    id: "vignetting",
    label: "VIGNETTING",
    description: "Relative illumination and light falloff from the frame center to the corners.",
  },
  {
    id: "pupils",
    label: "PUPILS",
    description: "Entrance and exit pupil position and shift across the field.",
  },
  {
    id: "fieldMap",
    label: "FIELD MAP",
    description: "Two field measures drawn across the image frame as contour lines and colour.",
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
      ? "Fixed focus: no breathing to plot"
      : otherLens
        ? "How field of view and focal length shift across each lens’s focus range."
        : "How field of view and focal length shift from far-end to close focus.";
  return ANALYSIS_TABS.map((tab) => (tab.id === "breathing" ? { ...tab, description } : tab));
}
