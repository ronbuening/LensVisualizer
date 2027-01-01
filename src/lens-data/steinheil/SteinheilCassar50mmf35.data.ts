import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * STEINHEIL CASSAR 50mm f/3.5
 *
 * Source: DE 434759 C, "Wechsellinse" (interchangeable lens), Firma C. A. Steinheil Söhne in München, patented from
 * 19 December 1924 and issued 29 September 1926. No inventor is printed. The model is Example 1 (Beispiel 1, p. 2,
 * Abb. 1), three air-spaced elements.
 *
 * Scale: the patent prints Example 1 for a focal length of 100 mm and an opening of 28.5 mm. Every radius, thickness,
 * air space and clear radius here is half the patent value. The focal length traces to 50.03 mm at f/3.51.
 *
 * Production lens: the design is probably of the Cassar f/3.5 family. The patent calls Example 1 a three-lens
 * anastigmat of known type, and the 1933 Burke & James catalogue lists the Steinheil Cassar as three uncemented
 * elements at f/3.5, with 5 cm among its sizes. The patent never names the Cassar, however, and no source ties its
 * numbers to the 50 mm lens. The 50 mm size is this page's own scaling.
 *
 * Indices: the patent prints ND (sodium D) and NG′ (hydrogen G′, 434 nm), and no Abbe number or glass name. Color comes
 * from the SK3 and F3 catalog curves, shifted to the printed ND. They give the printed NG′ within 0.0001 and are
 * stand-ins, not Steinheil's known glasses. The NG′ values are kept in the glass labels.
 *
 * Not printed in the patent:
 * - The image plane. The last gap is the calculated paraxial back focus at the D line, 41.980 mm.
 * - The iris. It is placed in the middle of the second air space (5.175 mm), and its radius follows from f/3.51.
 * - The clear radii. They are measured on Abb. 1, which gives 14.9, 12.2 and 13.2 mm for the three elements at 100 mm.
 * - The field. The image circle is the 45.8 mm diagonal of the 1 × 1½ inch plate that the catalogue lists for the 5 cm
 *   f/3.5 Cassar.
 * - Focus. The patent gives infinity only and names no focusing group.
 */
const LENS_DATA = {
  schema: 2,
  key: "steinheil-cassar-50mm-f35",
  maker: "Steinheil",
  name: "STEINHEIL CASSAR 50mm f/3.5",
  subtitle: "DE 434759 C, Example 1 — Steinheil; probably of the Cassar f/3.5 family",
  visible: true,

  catalog: {
    imageCircleMm: 45.8,
    specs: ["3 ELEMENTS / 3 GROUPS", "ALL SPHERICAL", "DESIGN f = 100 mm (SCALED 0.5× TO 50 mm)", "DESIGN F/3.51"],
    elementCount: 3,
    groupCount: 3,
    focalLengthMm: { marketing: 50, design: 50 },
    fNumber: { marketing: 3.5, design: 3.51 },
  },

  source: {
    patentNumber: "DE 434759 C",
    example: { label: "Example 1", id: "1" },
    patentYear: 1926,
    authors: [],
    assignees: ["C. A. Steinheil Söhne"],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.6094,
      indexReference: "D",
      focalLengthMm: 28.98,
      glass: "SK3 (spectral proxy; patent nD 1.6094, nG′ 1.6226; supplier and melt unspecified)",
      role: "Front positive element, with most of its power on the front face",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.6138,
      indexReference: "D",
      focalLengthMm: -17.19,
      glass: "F3 (spectral proxy; patent nD 1.6138, nG′ 1.6358; supplier and melt unspecified)",
      role: "Negative element in the more dispersive glass; the patent's exchangeable lens",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.6094,
      indexReference: "D",
      focalLengthMm: 27.89,
      glass: "SK3 (spectral proxy; patent nD 1.6094, nG′ 1.6226; supplier and melt unspecified)",
      role: "Rear positive element with a nearly flat front face, in the same glass as L1",
    },
  ],

  surfaces: [
    { label: "1", R: 20.34, d: 3, sd: 7.45, medium: 1 },
    { label: "2", R: -126.45, d: 4.77, sd: 7.45 },
    { label: "3", R: -21.77, d: 1, sd: 6.1, medium: 2 },
    { label: "4", R: 20.835, d: 2.5875, sd: 6.1 },
    { label: "STO", R: "flat", d: 2.5875 },
    { label: "5", R: 206.6, d: 3, sd: 6.6, medium: 3 },
    { label: "6", R: -18.42, d: 41.980218, sd: 6.6 },
  ],

  sensorStack: {
    source: "none",
    note: "This historical prescription specifies no digital camera or sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1e15,
    description: "Infinity focus only; the patent gives no close-focus data.",
  },
  aperture: { nominalFNumber: 3.51, fStops: [3.51, 4, 5.6, 8, 11, 16] },
  layout: { yScFill: 0.43 },
} satisfies LensDataV2Input;

export default LENS_DATA;
