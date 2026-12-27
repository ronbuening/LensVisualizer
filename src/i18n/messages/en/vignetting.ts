import type { Message } from "../../types.js";

/** The Vignetting and Pupils tabs. */
export const vignetting = {
  "vignetting.title": "Vignetting / Relative Illumination",
  "vignetting.helpLabel": "Vignetting help",
  "vignetting.help":
    "Unvignetted: the share of a regular lattice of rays across the real aperture stop that reaches the image with every aperture checked, as OpticStudio's Vignetting Diagram counts rays. It is geometric (no absorption or coating loss) and absolute, so it reads below 100% on the axis where a rim clips the axial beam. At close focus each field's rays leave one point on the object plane in focus, or come from infinity where a note says so; the field angle stays that of its chief ray. Relative illumination: Rimmer's method, as OpticStudio computes it. Each transmitted ray is referred to the image point through a reference sphere, and the beam's projected solid angle in image-space direction cosines, weighted by bulk transmission and n′², is divided by the axis's.",
  "vignetting.helpDesign":
    "Unvignetted share divides the number of rays reaching the image on the design path by the number reaching it on axis. Relative illumination divides Rimmer’s projected solid angle, weighted by bulk transmission and n′², by its axial value. For obstructed stops, both annulus reference rays must reach the image to define the relative illumination reference.",
  "vignetting.edgeUnvignetted": "Edge unvignetted",
  "vignetting.edgeIllumination": "Edge RI",
  "vignetting.field": "Field",
  "vignetting.obstruction": "Nominal obstruction",
  "vignetting.obstructionOver": "Blocker area relative to aperture area",
  "vignetting.axialOpen": "Axial open fraction",
  /* Shown at close focus while the rays still come from infinity. */
  "vignetting.infinityObject.moved":
    "With lens movements applied, vignetting still traces an object at infinity, so corner light at this focus distance is approximate.",
  "vignetting.infinityObject.designPath":
    "Mirror and centrally obstructed lenses are still traced with an object at infinity, so corner light at this focus distance is approximate.",
  "vignetting.infinityObject.noRealObject":
    "The modeled spacings bring no real object into focus at this setting, so vignetting is traced with an object at infinity and corner light is approximate.",
  "vignetting.noteCovered": "The authored blocker covers the entire current aperture on axis.",
  "vignetting.noteNominal": "Nominal obstruction uses the authored blocker.",
  "vignetting.noteShare":
    "Unvignetted share is relative to the axial open beam. Off-path rays are excluded from both curves.",
  "vignetting.noteEdge": "At the edge, {obstructed} obstructed · {offPath} off-path · {vignetted} vignetted",
  "vignetting.noteUnaimed": "{count} stop samples could not be aimed and are left out of both figures.",
  "vignetting.noteUnresolved": "{count} rays stopped on the design path with an unresolved trace.",
  "vignetting.noteFailed": "{count} rays failed to trace for a numerical reason and are left out of both figures.",
  "vignetting.noteEffect":
    "Beside the beam they can move relative illumination by about their share, up to about 0.35%; more and the field has none.",
  "vignetting.chart.noData": "Not enough data to plot vignetting curve.",
  "vignetting.chart.yAxis": "Illumination",
  "vignetting.chart.unvignetted": "Unvignetted",
  "vignetting.chart.relative": "Relative",
  /* Why the curve, or one field of it, has no figure. The lower-case ones follow a field angle in a list. */
  "vignetting.reason.invalidState": "Vignetting needs a positive stop radius and field for this lens state.",
  "vignetting.reason.unsupportedPath":
    "The stop lattice does not support fisheye projections, diffractive or tilted optical surfaces, or folded systems without a resolved imaging path.",
  "vignetting.reason.tiltedPlane":
    "Vignetting requires a centred image plane perpendicular to the optical axis and facing along it.",
  "vignetting.reason.boundingSphere":
    "This lens's widest fields launch on the bounding sphere, which the stop lattice does not cover.",
  "vignetting.reason.noLaunch": "no chief ray to launch the field from",
  "vignetting.reason.tooManyLost": "more than 1% of the stop samples could not be aimed or traced",
  "vignetting.reason.noImagePoint": "relative illumination needs the chief ray's image point",
  "vignetting.reason.noAnnulus": "relative illumination needs both annulus reference rays to reach the image",
  "vignetting.reason.sphereMissed": "a ray misses the reference sphere, so relative illumination is not computed",
  "vignetting.reason.notLocalized": "rays stray too far from the image point for Rimmer's method to apply",
  "vignetting.reason.unresolved": "unaimed or failed samples beside the beam exceed 0.35% of its transmitted samples",
  "vignetting.reason.cosineFolds": "the beam folds in direction-cosine space, where Rimmer's method does not apply",
  "vignetting.reason.tooThin": "the beam is too thin to form the cell map",
  "vignetting.reason.noAxis": "relative illumination needs the axis's figure",
  "vignetting.reason.noImagePointDesign": "relative illumination needs an image point and exit pupil",
  "vignetting.reason.noAxisDesign": "normalization needs a measured axial beam",
  /* {reason} is one of the lower-case reasons above, {fields} a list of angles and reasons. */
  "vignetting.fieldGap": "{angle}°: {reason}",
  "vignetting.fieldGaps": "No figure at {fields}.",
  "vignetting.noSample": "No measured sample is available.",
  "vignetting.lastSample": "The last measured sample is at {angle}°.",
  "vignetting.pairLimit": "The complete annulus-pair limit is {angle}°.",
  /* Pupils. EP is the entrance pupil, XP the exit pupil. */
  "vignetting.pupils.title": "Pupil aberration (EP & XP shift vs field)",
  "vignetting.pupils.paraxialEp": "Paraxial EP Z",
  "vignetting.pupils.paraxialXp": "Paraxial XP Z",
  "vignetting.pupils.fromStop": "relative to the stop",
  "vignetting.pupils.fromLastSurface": "relative to the last surface",
  "vignetting.pupils.fromStopShort": "rel. stop",
  "vignetting.pupils.telecentric": "∞ (telecentric)",
  "vignetting.pupils.needCollimated": "Angular pupil shifts require a collimated object beam.",
  "vignetting.pupils.unusable": "Unable to compute pupil aberration profile for this lens state.",
  "vignetting.pupils.maxEp": "Max EP shift",
  "vignetting.pupils.maxXp": "Max XP shift",
  "vignetting.pupils.epZ": "EP Z",
  "vignetting.pupils.noData": "Not enough data to plot pupil aberration curves.",
  "vignetting.pupils.yAxis": "Shift (mm)",
  "vignetting.pupils.xpTelecentric": "XP at ∞ (telecentric)",
  "vignetting.pupils.epShift": "EP shift",
  "vignetting.pupils.xpShift": "XP shift",
  /* {field} is an angle and its share of the half field, such as "12.50° (60%)". */
  "vignetting.pupils.gapPair": "The first missing sample is at {field}, where the annulus ray pair is incomplete.",
  "vignetting.pupils.gapUndefined":
    "The first missing sample is at {field}, where the annulus rays do not define a finite pupil shift.",
  "vignetting.pupils.gapField": "{angle}° ({share}%)",
  "vignetting.pupils.noExit": "Exit-pupil shift is unavailable.",
  "vignetting.pupils.exitEnds": "Exit-pupil profile ends at {angle}° ({share}% of the half-field).",
} as const satisfies Record<`vignetting.${string}`, Message>;
