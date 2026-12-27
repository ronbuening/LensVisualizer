import type { Message } from "../../types.js";

/** The Coma tab: spots, ray fans and their readouts. */
export const coma = {
  "coma.detailField": "Detailed fan field",
  "coma.detailFieldLabel": "Detailed coma fan field",
  "coma.detailDefault": "Default",
  /* {field} is the lens's own off-axis field, such as 60%. */
  "coma.detailDefaultTitle": "Use this lens's authored off-axis field ({field})",
  "coma.detailFieldTitle": "Use {field} of the current half-field",
  "coma.detailDefaultIs": "default {field}",
  "coma.unavailable": "Movement-aware coma analysis is unavailable.",
  /* Notes above the sections, for mirror lenses and obstructed stops. */
  "coma.noteAnnulus":
    "The coma centre is the mean image point of two opposite rays at the annulus reference zone. Fields are unavailable wherever either reference ray is lost.",
  "coma.noteOffPath": "Rays that leave the design path are excluded as off-path.",
  "coma.noteBlocker":
    "The model uses the authored blocker as its central obstruction. A ray may be excluded as off-path where the real secondary would have blocked it.",
  "coma.noteInfinity":
    "The object is still at infinity at this focus setting. The ray fans and spot footprints include defocus.",
  /* Spot footprints. */
  "coma.spots.title": "Chief-Ray Spot Footprints",
  "coma.spots.titleAnnulus": "Annulus-Referenced Spot Footprints",
  "coma.spots.helpLabel": "Spot footprint help",
  "coma.spots.helpAnnulus":
    "Each traced spot is plotted relative to the mean image point of the annulus reference rays. The schematic uses the traced spot extent.",
  "coma.spots.help":
    "The traced pane samples a fixed circular pattern of positions on the real aperture stop, evenly as in OpticStudio with ray aiming and in CODE V, at representative fields and plots each image-plane hit relative to the chief ray. These real-ray footprints include coma plus defocus, astigmatism, clipping, and higher-order aberrations. The schematic pane is not another trace; it converts the measured footprint extents into a textbook-style coma sketch for visual comparison.",
  "coma.spots.introAnnulus": "Traced spot footprints show the sampled annulus on the same scale as the schematic.",
  "coma.spots.intro":
    "Left: chief-ray-referenced real-ray spot footprints with equal tangential / sagittal scale, centroid, and RMS radius cues. Right: a schematic coma comparison normalized to that same measured scale.",
  "coma.spots.traced": "Traced real-ray spot footprints",
  "coma.spots.schematic": "Schematic coma comparison",
  "coma.spots.outerSummary": "Outer spot summaries at {field} field",
  "coma.spots.rangeTitle":
    "Shared square spot half-range used to normalize all representative traced and schematic tiles.",
  "coma.spots.range": "RANGE",
  "coma.spots.rmsTitle": "Outermost usable field weighted RMS radius around the traced spot centroid.",
  "coma.spots.rms": "OUTER RMS",
  /* Encircled-energy radii of the outer spot, and the note that they are ray-traced, without diffraction. The labels have little room. */
  "coma.spots.ee50Title":
    "Radius about the spot centroid that holds half of the traced energy at the outermost usable field.",
  "coma.spots.ee50": "OUTER EE50",
  "coma.spots.ee80Title":
    "Radius about the spot centroid that holds 80% of the traced energy at the outermost usable field.",
  "coma.spots.ee80": "OUTER EE80",
  "coma.spots.geometric":
    "RMS and encircled-energy radii are geometric: they count traced rays and leave out diffraction.",
  "coma.spots.tTitleAnnulus": "Outermost usable field tangential span from the annulus-referenced point cloud.",
  "coma.spots.tTitle": "Outermost usable field tangential span from the chief-ray-referenced point cloud.",
  "coma.spots.tSpan": "T SPAN",
  "coma.spots.sTitleAnnulus": "Outermost usable field sagittal span from the annulus-referenced point cloud.",
  "coma.spots.sTitle": "Outermost usable field sagittal span from the chief-ray-referenced point cloud.",
  "coma.spots.sSpan": "S SPAN",
  "coma.spots.tailTitle":
    "Outermost usable field tail bias derived from the traced point cloud by comparing the dominant tangential extent on either side of the centroid.",
  "coma.spots.tail": "OUTER TAIL",
  "coma.spots.ratioTitle":
    "Outermost usable field sagittal-to-tangential span ratio from the traced point cloud. Smaller values indicate a more elongated coma footprint.",
  "coma.spots.ratio": "OUTER S/T",
  "coma.spots.unusable": "Unable to compute a usable real-ray spot diagram for this lens state.",
  "coma.tail.edge": "toward edge",
  "coma.tail.center": "toward center",
  "coma.tail.balanced": "balanced",
  /* Under the small spot diagrams; two short lines each. */
  "coma.tile.obstructed": "{count} obstructed / {total}",
  "coma.tile.offPath": "{stray} off-path · {clipped} clipped",
  "coma.tile.offPathUnaimed": "{stray} off-path · {clipped} clipped · {unaimed} unaimed",
  "coma.tile.annulus": "Annulus-referenced",
  "coma.tile.chief": "Chief-ray-centered",
  "coma.tile.height": "image height (mm)",
  "coma.tile.traced1": "Traced real-ray",
  "coma.tile.traced2": "spot footprint",
  "coma.tile.schematic1": "Schematic",
  "coma.tile.schematic2": "coma sketch",
  "coma.key.crosshair": "Crosshair",
  "coma.key.annulus": "annulus reference",
  "coma.key.chief": "chief-ray ref.",
  "coma.key.diamond": "Diamond",
  "coma.key.centroid": "centroid",
  "coma.key.circle": "Circle",
  "coma.key.rms": "RMS radius",
  "coma.key.dot": "Dot size / opacity",
  "coma.key.weight": "sample weight",
  "coma.key.outline": "Outline",
  "coma.key.footprint": "schematic footprint",
  "coma.key.axes": "Sagittal (horiz.) / tangential (vert.)",
  "coma.key.scaleAnnulus": "scale relative to annulus reference (mm)",
  "coma.key.scaleChief": "scale relative to chief ray (mm)",
  "coma.grid.tracedAnnulus":
    "Annulus-referenced real-ray spot footprint grid. Each tile plots the transmitted samples on a shared square spot scale.",
  "coma.grid.traced":
    "Chief-ray-referenced real-ray spot footprint grid. Each tile traces a fixed circular pattern of real-stop positions and plots tangential and sagittal image heights relative to the chief ray on a shared square spot scale.",
  "coma.grid.schematic":
    "Schematic coma comparison grid. Each tile converts the traced spot extent into a normalized textbook-style coma sketch on the same shared square spot scale.",
  "coma.grid.meridionalAnnulus": "Meridional ray-fan previews centred on the annulus reference.",
  "coma.grid.meridional":
    "Representative meridional ray-fan preview. Each tile shows a chief-ray-centered off-axis footprint, not a full 2D spot diagram.",
  "coma.grid.pupilAxis": "Pupil coordinate across the real stop (−1 to +1)",
  /* Tangential (T, along the field) and sagittal (S, across it) ray fans. */
  "coma.fanT.title": "Tangential Ray Fan",
  "coma.fanT.helpLabel": "Tangential ray fan help",
  "coma.fanT.helpAnnulus":
    "Tangential image y relative to the annulus reference, plotted against real aperture-stop position.",
  "coma.fanT.helpFolded":
    "Tangential image y relative to the traced chief ray, plotted against real aperture-stop position.",
  "coma.fanT.help":
    "Tangential ray fan at the selected off-axis field. This is a 1D transverse ray-aberration view: chief-ray-relative image y versus tangential pupil coordinate. It helps reveal coma-like asymmetry, but it is not a full 2D spot diagram or a pure Seidel coma coefficient. Pupil coordinates are positions on the real aperture stop, sampled evenly, as in OpticStudio with ray aiming and in CODE V. Ticks along the bottom mark rays another aperture vignettes.",
  "coma.fanT.introAnnulus": "Tangential intercepts relative to the mean image point of the annulus reference rays.",
  "coma.fanT.intro":
    "Tangential ray fan using a dense off-axis meridional pupil sweep at the selected field. Values are plotted relative to the traced chief ray, so the zero line is the chief-ray intercept rather than absolute frame height.",
  "coma.fanT.spanAnnulus": "Tangential fan span across valid samples.",
  "coma.fanT.span": "Tangential fan span: maximum minus minimum chief-ray-relative y-intercept across valid samples.",
  "coma.fanT.deltaAnnulus": "Signed upper-minus-lower difference of the outermost surviving equal-radius pair.",
  "coma.fanT.delta": "Signed upper-minus-lower outer ray delta, still measured relative to the chief ray.",
  "coma.fanT.unusable": "Unable to compute a usable tangential ray-fan view for this lens state.",
  "coma.fanS.title": "Sagittal Ray Fan",
  "coma.fanS.helpLabel": "Sagittal ray fan help",
  "coma.fanS.helpAnnulus":
    "Sagittal image x relative to the annulus reference, plotted against real aperture-stop position.",
  "coma.fanS.help":
    "Sagittal ray fan at the selected off-axis field. This is a 1D transverse ray-aberration view: chief-ray-relative image x versus sagittal pupil coordinate. Compare it with the tangential fan to see directional asymmetry. Pupil coordinates are positions on the real aperture stop, sampled evenly, as in OpticStudio with ray aiming and in CODE V.",
  "coma.fanS.introAnnulus": "Sagittal intercepts relative to the mean image point of the annulus reference rays.",
  "coma.fanS.intro":
    "Sagittal ray fan using a dense off-axis sagittal pupil sweep at the selected field. Values are plotted relative to the traced chief ray, orthogonal to the tangential plane.",
  "coma.fanS.spanAnnulus": "Sagittal fan span across valid samples.",
  "coma.fanS.span": "Sagittal fan span: maximum minus minimum chief-ray-relative x-intercept across valid samples.",
  "coma.fanS.deltaAnnulus": "Signed right-minus-left difference of the outermost surviving equal-radius pair.",
  "coma.fanS.delta": "Signed right-minus-left outer ray delta, still measured relative to the chief ray.",
  "coma.fanS.unusable": "Unable to compute a usable sagittal ray-fan view for this lens state.",
  "coma.fan.span": "FAN SPAN",
  "coma.fan.delta": "OUTER DELTA",
  "coma.fan.evenTitle":
    "Mean intercept of the outermost surviving equal-radius pair relative to the annulus reference.",
  "coma.fan.even": "EVEN OUTER DELTA",
  "coma.fan.pairTitle": "Signed pupil coordinates of the pair, in fractions of the real stop radius.",
  "coma.fan.pair": "PUPIL PAIR",
  "coma.plot.annulus": "Ray fan plotted relative to the mean image point of the annulus reference rays.",
  "coma.plot.tangential":
    "Tangential ray fan. Dense off-axis pupil samples are projected onto the image plane and plotted relative to the chief ray to show asymmetric spread, not a full 2D spot diagram.",
  "coma.plot.sagittal":
    "Sagittal ray fan. Dense off-axis sagittal pupil samples show chief-ray-relative x-intercept spread on the image plane.",
  "coma.plot.yAnnulus": "Annulus-relative image y (mm)",
  "coma.plot.y": "Chief-ray-relative image y (mm)",
  "coma.plot.xAnnulus": "Annulus-relative image x (mm)",
  "coma.plot.x": "Chief-ray-relative image x (mm)",
  "coma.plot.pupilT": "Tangential pupil coordinate (−1 to +1)",
  "coma.plot.pupilS": "Sagittal pupil coordinate (−1 to +1)",
} as const satisfies Record<`coma.${string}`, Message>;
