import type { Message } from "../../types.js";

/** Analysis drawer. A tab's `label` is its button; its `description` is the button's tooltip. */
export const analysis = {
  "analysis.summary.label": "SUMMARY",
  "analysis.summary.description":
    "Key first-order numbers and headline aberrations at the current focus, zoom, and aperture.",
  "analysis.aberrations.label": "ABERRATIONS",
  "analysis.aberrations.description": "Spherical aberration, field curvature, and astigmatism.",
  "analysis.chromatic.label": "CHROMATIC",
  "analysis.chromatic.description":
    "Longitudinal (LoCA) and lateral (TCA) color error, with per-wavelength focus and ray fans.",
  "analysis.coma.label": "COMA",
  "analysis.coma.description": "Off-axis ray footprints and fans showing comatic flare across the field.",
  "analysis.mtf.label": "MTF",
  "analysis.mtf.description":
    "Simulated contrast transfer across image height and spatial frequency at the current lens settings.",
  "analysis.bokeh.label": "BOKEH",
  "analysis.bokeh.description": "Shape and structure of out-of-focus point images across the field.",
  "analysis.distortion.label": "DISTORTION",
  "analysis.distortion.description": "Barrel or pincushion distortion: how straight lines bend toward the frame edges.",
  "analysis.breathing.label": "BREATHING",
  "analysis.breathing.description":
    "How field of view and focal length shift as focus moves from infinity to close range.",
  "analysis.breathing.descriptionFixedFocus": "Fixed focus: no breathing to plot",
  "analysis.breathing.descriptionFinite": "How field of view and focal length shift from far-end to close focus.",
  "analysis.breathing.descriptionFinitePair":
    "How field of view and focal length shift across each lens’s focus range.",
  "analysis.vignetting.label": "VIGNETTING",
  "analysis.vignetting.description": "Relative illumination and light falloff from the frame center to the corners.",
  "analysis.pupils.label": "PUPILS",
  "analysis.pupils.description": "Entrance and exit pupil position and shift across the field.",
  "analysis.fieldMap.label": "FIELD MAP",
  "analysis.fieldMap.description": "Two field measures drawn across the image frame as contour lines and color.",
  /* The drawer around the tabs. {tab} is one of the labels above. */
  "analysis.drawerLabel": "{tab} analysis",
  "analysis.held": "Updates when the slider stops.",
  "analysis.foldedNotice":
    "Folded mirror optical path. Analyses count only rays on the design path; stray light, baffles and mirror reflectance are not modelled.",
  "analysis.movementNotice":
    "This analysis tab is not available while tilt or shift is active. Its centered-lens computation is suppressed until each section uses the fixed-sensor perspective trace context.",
  "analysis.fisheyeNotice":
    "Circular fisheye projection ({projection}): {field}° field. Projection-aware tabs use vector field launch beyond the slope-safe cone; scalar-only sections stay within their validated tracing range.",
  "analysis.fisheyeCircleNotice":
    "Circular fisheye projection ({projection}): {field}° field over a {circle} mm image circle. Projection-aware tabs use vector field launch beyond the slope-safe cone; scalar-only sections stay within their validated tracing range.",
  "analysis.equidistant": "equidistant",
  "analysis.equisolid": "equisolid",
} as const satisfies Record<`analysis.${string}`, Message>;
