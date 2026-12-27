import type { Message } from "../../types.js";

/** Caption drawn into an exported picture of the MTF chart, joined with " · ". */
export const mtfImage = {
  /* Browser title of the picture; {lens} is the lens's name. */
  "mtfImage.title": "Simulated MTF — {lens}",
  "mtfImage.noSource": "not recorded",
  "mtfImage.noAperture": "f-number not recorded",
  /* {details} lists the f-numbers below. */
  "mtfImage.aperture": "{aperture} ({details})",
  "mtfImage.designAperture": "design f/{fNumber}",
  "mtfImage.marketedAperture": "marketed f/{fNumber}",
  "mtfImage.catalogAperture": "catalog marketed f/{fNumber}",
  "mtfImage.zoomAperture": "each station's own wide-open aperture",
  "mtfImage.infinity": "infinity",
  "mtfImage.fromImagePlane": "{distance} mm from image plane",
  "mtfImage.fromFirstSurface": "{distance} mm from first surface",
  "mtfImage.noDistance": "focus distance not established",
  "mtfImage.referenceHeight": "reference height {height} mm",
  /* Light used, with its wavelengths. */
  "mtfImage.reference": "reference, {wavelength} nm",
  "mtfImage.single": "single wavelength, {wavelength} nm",
  "mtfImage.cdf": "C/d/F, {lines} lines {min}–{max} nm",
  "mtfImage.photopic": "photopic, {lines} lines {min}–{max} nm",
  "mtfImage.placement": "field placement at {wavelength} nm",
  /* Image plane; {shift} is a distance with a sign. */
  "mtfImage.designPlane": "design plane",
  "mtfImage.heldPlane": "held plane, {shift}",
  "mtfImage.bestPlane": "best axial focus estimate, {shift}",
  "mtfImage.noPlane": "image plane not yet available",
  "mtfImage.zoomPlane": "focus independently per station",
  "mtfImage.gridCap": "grid cap {cells}",
  "mtfImage.compared": "{aperture} comparison: {plane}",
  "mtfImage.notCompared": "{aperture} not available",
  "mtfImage.limit": "diffraction-limit reference",
  "mtfImage.nyquist": "Nyquist marker, {pitch} µm pixels",
  "mtfImage.diagnostic": "diagnostic estimates shown",
  "mtfImage.partial": "partial result",
} as const satisfies Record<`mtfImage.${string}`, Message>;
