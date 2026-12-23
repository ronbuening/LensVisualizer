import type { Message } from "../../types.js";

/** The Chromatic tab: axial color (LoCA), lateral color (TCA), ray fans and field focus by wavelength. */
export const chromatic = {
  "chromatic.intrinsicTitle": "Intrinsic Lens-Axis LoCA (Classical)",
  "chromatic.intrinsic":
    "This established on-axis longitudinal color result remains in the intrinsic lens frame. It describes the lens itself and does not represent wavelength focus or transverse color on the stationary sensor after tilt/shift.",
  "chromatic.intrinsicLabel": "Intrinsic LoCA",
  "chromatic.lensLocal": "lens-local",
  /* {zone} is a zone and its wavelengths, such as "0.95 R, R–G–B". */
  "chromatic.zoneLensLocal": "{zone}, lens-local",
  "chromatic.unavailable": "Movement-aware chromatic analysis is unavailable.",
  "chromatic.unusable": "Unable to compute chromatic diagnostics for this lens state.",
  "chromatic.title": "Chromatic Analysis",
  /* {lines} names the spectral lines, {set} the same with wavelengths. */
  "chromatic.intro":
    "Geometric traces at {lines} spectral lines. These readouts report focus and image-height spread; they do not classify apochromatic correction, diffraction, transmission, flare, or sensor response. Spectral set: {set}.",
  "chromatic.lineList": "{first}, {second}, {third}, and {last}",
  "chromatic.loca": "LoCA",
  "chromatic.tca": "Lateral color / TCA",
  "chromatic.fieldFocusSpread": "Field-focus spread",
  /* {field} is a percentage of the half field; {coverage} notes the wavelengths left out. */
  "chromatic.fieldFocusFromCurve": "{field}% field, curve",
  "chromatic.fieldFocusFromCheckpoints": "{field}% field, checkpoints",
  "chromatic.axialFan": "Axial image-plane fan spread",
  "chromatic.sensorHeights": "sensor-plane ray heights",
  "chromatic.offAxisFan": "Off-axis fan spread",
  "chromatic.offAxisFanNote": "{angle}° field, {zone}",
  "chromatic.atField": "at {field}",
  "chromatic.noFullField": "no field compares every channel",
  "chromatic.axial.title": "Axial Color (LoCA)",
  "chromatic.axial.introFolded":
    "Each wavelength uses the same stop zone on the design path. Focus is measured from the current image plane, positive along the final leg. The chart shows each wavelength relative to the selected reference line.",
  "chromatic.axial.intro":
    "Real-ray zonal axial color: each channel's on-axis ray is aimed at the same stop zone, the outermost zone every selected channel passes. If none passes them all, the first zone two pass is used and the channels left out are named. OpticStudio's single axial-color figure, its Chromatic Focal Shift plot, is paraxial; its real-ray counterpart is the longitudinal aberration curve across zones, read here at one zone. The chart is relative to the selected reference line, so common defocus is not counted as chromatic focus separation.",
  "chromatic.axial.focusSpan": "Focus span",
  "chromatic.axial.fanSpan": "Image-plane fan span",
  "chromatic.axial.atPlane": "at image plane",
  "chromatic.axial.rayHeight": "Ray height",
  "chromatic.axial.ofStop": "of stop radius",
  "chromatic.axial.channels": "Channels",
  /* {omitted} names wavelengths left out and why. */
  "chromatic.axial.compared": "{count} compared; {omitted}",
  "chromatic.axial.allCompared": "all compared",
  "chromatic.axial.noData": "Not enough chromatic focus data to plot axial color/LoCA.",
  "chromatic.axial.xAxis": "Spectral channel",
  /* {line} is the reference wavelength, such as "G nd". */
  "chromatic.axial.yAxis": "Focus from {line} (um)",
  "chromatic.lateral.title": "Lateral Color (TCA)",
  "chromatic.lateral.introAnnulus":
    "Image heights are zone means of the two reference rays at each wavelength. Both rays must reach the current image plane on the design path in every plotted wavelength. The model uses the authored blocker for the obstruction.",
  "chromatic.lateral.introFolded":
    "Each wavelength’s chief ray follows the design path to the current image plane. A field is compared when every wavelength reaches it.",
  "chromatic.lateral.intro":
    "Chief-ray image-height spread at the current image plane. This is chromatic magnification error across the field, separate from axial focus shift. The maximum compares every channel: a field where a rim clips one channel's chief ray is left out of it and named beside it, with the spread of the channels that reach the image.",
  "chromatic.lateral.max": "Max lateral color",
  "chromatic.lateral.edge": "Edge lateral",
  /* After a field: wavelengths not measured there. */
  "chromatic.lateral.incomplete": "{field} ({channels} incomplete)",
  "chromatic.lateral.omitted": "{field} omitted ({channels} incomplete)",
  "chromatic.lateral.noFields": "Not enough field data to plot lateral color.",
  "chromatic.lateral.noWholeFields": "Not enough whole fields to plot lateral color.",
  "chromatic.lateral.noData": "Not enough usable chromatic chief-ray data to plot lateral color.",
  "chromatic.lateral.xAxis": "Field position",
  "chromatic.lateral.yAxis": "Height from {line} (um)",
  "chromatic.fans.title": "Chromatic Ray Fans",
  "chromatic.fans.intro":
    "Lines show design-path rays. Off-axis displacement uses the same reference height for every wavelength when that reference reaches the image. Gaps mark missing rays. Hover over a dot to see the ray status.",
  "chromatic.fans.onAxis": "On axis",
  "chromatic.fans.offAxisAt": "Off axis at {angle}°",
  "chromatic.fans.onAxisLabel": "On-axis chromatic ray fan",
  "chromatic.fans.offAxisLabel": "Off-axis chromatic ray fan",
  "chromatic.fans.xAxis": "Stop radius",
  "chromatic.fans.heightUm": "Image height (µm)",
  "chromatic.fans.displacement": "Image displacement (µm)",
  "chromatic.fans.heightMm": "Image height (mm)",
  "chromatic.fans.ray": "{channel} at {fraction}%: {status}",
  "chromatic.ray.transmitted": "transmitted",
  "chromatic.ray.obstructed": "obstructed",
  "chromatic.ray.offPath": "off-path",
  "chromatic.ray.vignetted": "vignetted",
  "chromatic.ray.failed": "failed",
  "chromatic.ray.unaimed": "unaimed",
  "chromatic.field.title": "Chromatic Field Focus (T/S)",
  "chromatic.field.titleZone": "Chromatic Annulus-zone Field Focus (T/S)",
  "chromatic.field.introZone":
    "Tangential and sagittal annulus-zone foci use a common axial datum for every wavelength. The spectral curves stop when any channel loses its reference pair or sagittal focus.",
  "chromatic.field.introFolded":
    "Wavelength-dependent tangential and sagittal focus from the folded parabasal field solver.",
  "chromatic.field.intro":
    "Wavelength-dependent tangential and sagittal best-focus separation from the real-ray field-curve solver.",
  "chromatic.field.unavailable": "Chromatic field focus is unavailable. {reason}",
  "chromatic.field.max": "Max focus",
  "chromatic.field.edge": "Edge focus",
  "chromatic.field.field": "Field",
  "chromatic.field.largest": "largest spread",
  "chromatic.field.source": "Source",
  "chromatic.field.curve": "dense curve",
  "chromatic.field.checkpoints": "checkpoints",
  "chromatic.field.noData": "No usable chromatic field-focus data for this lens state.",
} as const satisfies Record<`chromatic.${string}`, Message>;
