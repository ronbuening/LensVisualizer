import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Lens data — Albert Schacht Travenar 135mm f/3.5.
 *
 * Source prescription: DE 843 305, Example 2 (Ludwig Bertele), published at f = 100 mm.
 * Every patent radius and axial spacing is uniformly scaled by 1.35 to match the 135 mm production lens.
 * The resulting Gaussian EFL is 135.348216996 mm; the marketed focal length remains 135 mm.
 *
 * The patent publishes f/3.5 but no physical diaphragm location or diameter. The model inserts exactly one STO at
 * the midpoint of the long L3-L4 air space, a neutral deterministic placement rather than a claimed source dimension.
 * Its radius is derived from the design f-number f/3.5. Agreement with f/3.5 therefore verifies the calibration,
 * not an unpublished physical diaphragm diameter or location.
 *
 * The patent publishes no clear apertures. Surface semi-diameters are modeled from exact meridional spherical-ray
 * containment at 0.6 of the 24×36 diagonal half-field, then enlarged by 5% plus 0.2 mm and checked
 * for positive element edge thickness, actual spherical rim slope, shared-gap sag intrusion, and exact-ray containment.
 * The rear element uses 15.5 mm rims inferred from DE 843 305 p. 4, Fig. 2; see the audit log.
 *
 * Focus: infinity only. The patent gives no close-focus prescription or spacing law. closeFocusM = 1.5 is the
 * product's close-focus distance as reported by a secondary source; focus travel is not modeled.
 *
 * Product attribution to the Schacht Travenar 135mm f/3.5 is strong but circumstantial, not a
 * manufacturer-confirmed patent-to-product identification. Glass labels are coordinate classes unless explicitly
 * marked Unmatched; no catalog nC/nF/ng/dPgF values are copied into the prescription.
 */

const LENS_DATA = {
  schema: 2,
  key: "schacht-travenar-135mm-f35",
  maker: "Schacht",
  name: "SCHACHT TRAVENAR 135mm f/3.5",
  subtitle: "DE 843 305 Example 2 ×1.35 — likely production match, not maker-confirmed",

  catalog: {
    lensMounts: ["exakta"],
    imageFormat: "135-full-frame",
    specs: ["4 ELEMENTS / 4 GROUPS", "ALL-SPHERICAL", "135 FORMAT"],
    elementCount: 4,
    groupCount: 4,
    focalLengthMm: { marketing: 135, design: 135.348216996 },
    fNumber: { marketing: 3.5, design: 3.5 },
  },

  source: {
    patentNumber: "DE 843 305",
    example: { label: "Example 2", id: "2" },
    patentYear: 1952,
    authors: ["Ludwig Bertele"],
    assignees: [],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.5516,
      vd: 62.6,
      indexReference: "d",
      focalLengthMm: 122.340434939,
      glass: "N-PSK3 — coordinate-compatible spectral proxy (supplier unconfirmed)",
      role: "Front collecting element; positive standalone paraxial power.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.6204,
      vd: 60.3,
      indexReference: "d",
      focalLengthMm: 110.603025042,
      glass: "N-SK16 — 620603 coordinate; compatible spectral proxy (supplier unconfirmed)",
      role: "Second collecting element, strongly bent toward the object side.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.7215,
      vd: 29.3,
      indexReference: "d",
      focalLengthMm: -47.424135496,
      glass: "S-TIH18 — coordinate-compatible spectral proxy (supplier unconfirmed)",
      role: "Diverging element that supplies the principal negative power in the telephoto form.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.747,
      vd: 34.9,
      indexReference: "d",
      focalLengthMm: 149.741798078,
      glass: "LAFN7 — coordinate-compatible spectral proxy (supplier unconfirmed)",
      role: "Rear collecting element following the long internal air space.",
    },
  ],

  surfaces: [
    { label: "1", R: 60.9525, d: 5.0085, sd: 21.36, medium: 1 },
    { label: "2", R: 611.4555, d: 0.297, sd: 20.99 },
    { label: "3", R: 33.048, d: 8.964, sd: 19.42, medium: 2 },
    { label: "4", R: 57.132, d: 6.264, sd: 16.95 },
    { label: "5", R: 104.706, d: 5.0085, sd: 14.43, medium: 3 },
    { label: "6", R: 25.272, d: 15.5385, sd: 12.08 },
    { label: "STO", R: "flat", d: 15.5385 },
    { label: "7", R: 68.6745, d: 3.0105, sd: 15.5, medium: 4 },
    { label: "8", R: 174.555, d: 69.454041222, sd: 15.5 },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1.5,
    description:
      "The patent supplies only an infinity-focus prescription. The reported 1.5 m close-focus distance is product information; focus travel is not modeled.",
  },

  aperture: { nominalFNumber: 3.5, fStops: [3.5, 4, 5.6, 8, 11, 16] },

  groups: [],
  doublets: [],

  layout: { yScFill: 0.38 },
} satisfies LensDataV2Input;

export default LENS_DATA;
