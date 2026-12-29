import type { Message } from "../../types.js";

/** The Distortion and Breathing tabs. */
export const distortion = {
  "distortion.noPerspective": "Perspective trace context unavailable.",
  "distortion.title": "Rectilinear distortion (F-Tan(theta))",
  "distortion.titleZone": "Zone-mean distortion (F-Tan(theta))",
  "distortion.titleEquidistant": "Equidistant projection residual",
  "distortion.titleEquisolid": "Equisolid-angle projection residual",
  "distortion.introZone":
    "The mean landing of two rays through the open annulus includes the zone’s coma term. The ideal height uses the near-axis plate scale and the tangent of the collimated field angle.",
  "distortion.introFolded":
    "The real chief ray follows the folded design path to the image. The ideal height uses the near-axis plate scale and the tangent of the collimated field angle.",
  "distortion.introEquidistant":
    "Computed against the declared equidistant fisheye projection at fixed image height. The curve reports residual mapping error rather than treating the intended fisheye projection as rectilinear barrel distortion.",
  "distortion.introEquisolid":
    "Computed against the declared equisolid-angle fisheye projection at fixed image height. The curve reports residual mapping error rather than treating the intended fisheye projection as rectilinear barrel distortion.",
  "distortion.intro":
    "Computed against a near-axis rectilinear reference at fixed image height; at finite focus that reference is the paraxial image of each chief ray's object point. The curve stays 1D, while the field grid below now traces real chief-ray image positions across the current image circle against that same rectilinear reference. Focus breathing is reported separately from distortion.",
  "distortion.gridHeading": "Traced field grid",
  "distortion.gridNoteFolded":
    "Dashed lines show the ideal rectilinear grid. Solid lines rotate the measured radial mapping to each cell’s azimuth and stop where the reference is unavailable.",
  "distortion.gridNoteEquidistant":
    "Dashed lines show the ideal equidistant projection grid clipped to the current trace field. Solid lines show traced chief-ray image positions for those same 2D field samples.",
  "distortion.gridNoteEquisolid":
    "Dashed lines show the ideal equisolid-angle projection grid clipped to the current trace field. Solid lines show traced chief-ray image positions for those same 2D field samples.",
  "distortion.gridNote":
    "Dashed lines show the ideal rectilinear field grid clipped to the current image circle. Solid lines show the traced chief-ray image positions for those same 2D field samples, so this view is now a real field trace rather than a radial approximation.",
  "distortion.unusable": "Unable to compute distortion curve for this lens state.",
  "distortion.cornerTraceFailed": "Corner distortion unavailable — chief-ray trace failed at the corner.",
  "distortion.cornerHeightMissed": "Corner distortion unavailable — chief ray missed its target height at the corner.",
  "distortion.cornerNoChief": "No chief ray reaches the corner.",
  "distortion.cornerNoDesignChief": "The chief ray does not reach the corner on the design path.",
  "distortion.cornerNoAnnulus": "The whole annulus pair does not reach the corner.",
  "distortion.edgeTraceFailed": "No complete chief ray reaches the corner",
  "distortion.edgeHeightMissed": "Chief ray missed its target height at the corner",
  /* Direction of the distortion, lower case; the bracketed form stands beside a number. */
  "distortion.pincushion": "pincushion",
  "distortion.barrel": "barrel",
  "distortion.outward": "outward residual",
  "distortion.inward": "inward residual",
  "distortion.edge": "Edge",
  "distortion.corner": "Corner",
  "distortion.height": "Height",
  "distortion.lastHeight": "Last traced height",
  "distortion.angle": "Angle",
  "distortion.chart.noData": "Not enough data to plot distortion curve.",
  "distortion.chart.lastTraced": "Last traced: {value}",
  "distortion.chart.xAxis": "Image height (% of edge)",
  "distortion.chart.yAxis": "Distortion (%)",
  "distortion.chart.yAxisResidual": "Residual (%)",
  "distortion.chart.zero": "No distortion",
  "distortion.chart.zeroResidual": "No residual",
  /* The grid drawing. {grid} is one of the three ideal grids. */
  "distortion.grid.equidistant": "ideal equidistant grid",
  "distortion.grid.equisolid": "ideal equisolid grid",
  "distortion.grid.rectilinear": "ideal rectilinear grid",
  "distortion.grid.labelZone": "Radial zone-mean field grid. Solid lines end at the complete-reference limit.",
  "distortion.grid.labelChief": "Radial chief-ray field grid. Solid lines end at the complete-reference limit.",
  "distortion.grid.label":
    "Traced chief-ray field grid. Dashed lines show the {grid} clipped to the current image circle; solid lines show the traced chief-ray image positions for the same 2D field samples.",
  "distortion.grid.dashed": "Dashed = {grid}",
  "distortion.grid.solidZone": "Solid = radial zone-mean field",
  "distortion.grid.solidChief": "Solid = radial chief-ray field",
  "distortion.grid.solid": "Solid = traced chief-ray field",
  "distortion.grid.footerRadial": "Rotated radial mapping within the complete-reference limit",
  "distortion.grid.footer": "True 2D field trace clipped to the current image circle",
  /* Breathing: the change of focal length as the lens focuses. */
  "distortion.breathing.fixed": "Fixed focus: no breathing to plot",
  "distortion.breathing.currentWith": "Current breathing: {percent}%. {reason}",
  "distortion.breathing.title": "Focus breathing — intrinsic / lens-local",
  "distortion.breathing.intro":
    "Effective focal length shift across the focus range at the current zoom position. Rigid lens tilt and shift do not change this intrinsic curve.",
  "distortion.breathing.xAxis": "Focus position",
  "distortion.breathing.yAxis": "EFL change (%)",
  "distortion.breathing.middle": "mid",
  "distortion.breathing.current": "CURRENT",
  "distortion.breathing.focus": "FOCUS",
  "distortion.breathing.close": "CLOSE",
} as const satisfies Record<`distortion.${string}`, Message>;
