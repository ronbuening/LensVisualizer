import type { Message } from "../../types.js";

/** Data gaps listed with an MTF chart; `mtfNoteText.ts` picks the message for each kind. */
export const mtfData = {
  /* Heading of the warning over a chart, and of the folded list; {count} is the number of items. */
  "mtfData.warning": "Limited data for this chart",
  "mtfData.warningCount": "Limited data for this chart ({count})",
  "mtfData.notesCount": "Notes on this lens's data ({count})",
  "mtfData.showAnyway": "Show chart anyway",
  /* In a sweep each item starts with the aperture or focal length it belongs to. */
  "mtfData.atStation": "{station}: {text}",
  /* Names of lens elements; {names} is a list. */
  "mtfData.namesMore": "{names} and {count} more",
  "mtfData.namesInLens": "{names} in the lens",
  "mtfData.namesInConverter": "{names} in the converter",
  "mtfData.referenceOnly":
    "{spectrum} MTF is not available for this prescription: {gap}. The chart shows the {wavelength} nm reference wavelength alone, so chromatic aberration is left out.",
  /* {count} of {total} glasses. {references} are index and Abbe number symbols. */
  "mtfData.partialLine": {
    one: "{count} of {total} glasses has measured red/blue indices but no measured g index; g is estimated.",
    other: "{count} of {total} glasses have measured red/blue indices but no measured g index; g is estimated.",
  },
  "mtfData.partialLineOthers": {
    one: "Another glass is known only by {references}, so its dispersion is estimated.",
    other: "Another {count} glasses are known only by {references}, so their dispersion is estimated.",
  },
  "mtfData.partialLineNames": "Estimated: {names}.",
  "mtfData.everyGlass": "Every glass is known only by {references}, so all dispersion is estimated.",
  "mtfData.someGlasses": {
    one: "{count} of {total} glasses ({names}) is known only by {references}, so its dispersion is estimated.",
    other: "{count} of {total} glasses ({names}) are known only by {references}, so their dispersion is estimated.",
  },
  "mtfData.estimatedLine": "The refractive indices at the selected wavelength are estimated.",
  "mtfData.estimatedPhotopic": "Primary color stays exact; secondary spectrum in these photopic curves is approximate.",
  "mtfData.estimatedCdf": "Primary color stays exact; secondary spectrum in these C/d/F curves is approximate.",
  "mtfData.planeInFront":
    "The authored image plane sits {offset} mm in front of this prescription's paraxial focus, so the back focus in the lens data disagrees with its surfaces.",
  "mtfData.planeBehind":
    "The authored image plane sits {offset} mm behind this prescription's paraxial focus, so the back focus in the lens data disagrees with its surfaces.",
  "mtfData.planeRefocused": "These curves are refocused to best axial focus instead of the design plane.",
  "mtfData.planeOutOfFocus": "These curves are taken at the authored plane and are out of focus.",
  "mtfData.fieldEndsAperture":
    "The modeled clear apertures end the field at {edge} mm, short of the {corner} mm format corner.",
  "mtfData.fieldEndsAnnulus":
    "The modeled field ends where the annulus reference pair ceases to be whole at {edge} mm, short of the {corner} mm format corner.",
  "mtfData.uncharted": {
    one: "{count} of {total} field positions lies beyond it and is not charted.",
    other: "{count} of {total} field positions lie beyond it and are not charted.",
  },
  "mtfData.scale":
    "The prescription's focal length ({design} mm) differs from the marketed {marketed} mm by {percent}%, so frequencies in lp/mm are at the prescription's scale, not the production lens's.",
  /* {surfaces} is a list of surface labels and {note} a sentence in English from the lens data. */
  "mtfData.omittedCoefficients": {
    one: "The source omits aspheric coefficients for surface {surfaces}: {note}",
    other: "The source omits aspheric coefficients for surfaces {surfaces}: {note}",
  },
  "mtfData.omittedTerms": {
    one: "The source leaves individual aspheric terms blank for surface {surfaces}: {note}",
    other: "The source leaves individual aspheric terms blank for surfaces {surfaces}: {note}",
  },
  "mtfData.omittedTermsZero": "These curves rest on taking those terms as zero.",
  "mtfData.omittedEquation": {
    one: "The source's aspheric equation is absent or ambiguous for surface {surfaces}: {note}",
    other: "The source's aspheric equation is absent or ambiguous for surfaces {surfaces}: {note}",
  },
  "mtfData.omittedEquationRead": "These curves rest on that documented interpretation.",
  "mtfData.standIn": "These curves describe the modeled stand-in, not the lens itself.",
  "mtfData.aperturesEstimated":
    "Off-axis curves depend on clear apertures that are estimated or reconstructed rather than listed by the source.",
  "mtfData.aperturesMeasured":
    "Clear apertures measured from source figures carry measurement uncertainty; off-axis curves depend on those measurements.",
  /* {surface} is a surface label and {field} the name of a value in the lens data, such as R or A4. */
  "mtfData.erratumOne":
    "A printed value (surface {surface}, {field}) contradicts the source's own data and is corrected here: the source prints {printed}, this prescription uses {applied}.",
  "mtfData.erratumMany": "{count} printed values ({values}) contradict the source's own data and are corrected here.",
  "mtfData.erratumValue": "surface {surface}, {field}",
  "mtfData.erratumPlane": "a plane (infinite radius)",
  /* {notes} is one or more sentences in English from the lens data. */
  "mtfData.inconsistent":
    "The source prescription contradicts itself and the cause is not isolated, so these curves describe the printed table: {notes}",
  "mtfData.foldedModel": "Clear radii are estimates. The model excludes baffles, stray light and mirror reflectance.",
  "mtfData.foldedDisc": "The authored {label} disc sets the central obstruction at a radius of {radius} mm.",
  "mtfData.foldedAnnulus":
    "The trace uses the authored blocking geometry. The annulus reference takes {radius} mm as its inner radius.",
  "mtfData.tracedScale":
    "The traced annulus-pair plate scale ({traced} mm) differs from the declared design focal length ({declared} mm) by {percent}%. Frequencies use the traced image scale.",
} as const satisfies Record<`mtfData.${string}`, Message>;
