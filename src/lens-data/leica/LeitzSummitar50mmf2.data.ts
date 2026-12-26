import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * DE 685,572 C, Photographisches Objektiv, Ernst Leitz GmbH, 1939.
 * The sole numerical example is a strong match for the Summitar in construction.
 * The patent gives no product name. Its f = 1 table is scaled ×50 for the 5 cm lens.
 * The radii, thicknesses, air spaces, iris position and seven glass pairs come
 * from page 1. The patent leaves the spectral line unspecified. Six pairs
 * match catalog values at helium d, so the model uses d for all seven.
 * The names are catalog equivalents for dispersion. The sources do not
 * identify the production glasses. L1 uses only the printed index and Abbe number.
 * The iris radius follows from f/2. The first nine clear radii follow the
 * page 3 drawing. A 12 mm rear rim preserves positive edge thickness.
 * The patent gives no back focus or near spacings. The paraxial image distance
 * is calculated at infinity and for whole-lens focusing to 1 m.
 */
const LENS_DATA = {
  schema: 2,
  key: "leica-summitar-50mm-f2",
  maker: "Leica",
  name: "LEITZ SUMMITAR 50mm f/2",
  subtitle: "DE 685,572 C, Zahlenbeispiel — Leitz",
  visible: true,
  catalog: {
    lensMounts: ["leica-ltm"],
    imageFormat: "135-full-frame",
    specs: ["7 ELEMENTS / 4 GROUPS", "ALL SPHERICAL", "COLLAPSIBLE LTM MOUNT", "≈240 g"],
    elementCount: 7,
    groupCount: 4,
    focalLengthMm: { marketing: 50, design: 50 },
    fNumber: { marketing: 2, design: 2 },
    closeFocusM: { marketing: 1 },
  },
  source: {
    patentNumber: "DE 685,572 C",
    example: { label: "Sole example", id: null },
    patentYear: 1939,
    authors: [],
    assignees: ["Ernst Leitz GmbH"],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      role: "Positive front collector with a strongly diverging cemented rear surface.",
      nd: 1.5338,
      vd: 55.4,
      indexReference: "d",
      focalLengthMm: 42.17,
      glass: "Unmatched (nd 1.5338 / νd 55.4)",
      cemented: "C1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      role: "Negative meniscus that reduces the power of the front collector.",
      nd: 1.6727,
      vd: 32.2,
      indexReference: "d",
      focalLengthMm: -97.59,
      glass: "SF5 (Schott)",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      role: "Positive front member of the first inner meniscus.",
      nd: 1.6700,
      vd: 47.2,
      indexReference: "d",
      focalLengthMm: 67.83,
      glass: "BAF10 (Hoya)",
      cemented: "C2",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      role: "Negative rear member with a steep concave face toward the iris.",
      nd: 1.6645,
      vd: 35.9,
      indexReference: "d",
      focalLengthMm: -38.00,
      glass: "J-BASF2 (Hikari)",
      cemented: "C2",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      role: "Biconcave member behind the iris, with a converging cemented rear surface.",
      nd: 1.5673,
      vd: 42.8,
      indexReference: "d",
      focalLengthMm: -18.69,
      glass: "S-TIL26 (Ohara)",
      cemented: "C3",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      role: "Positive member that nearly cancels the negative power of L5.",
      nd: 1.6204,
      vd: 60.3,
      indexReference: "d",
      focalLengthMm: 22.10,
      glass: "N-SK16 (Schott)",
      cemented: "C3",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Positive Meniscus",
      role: "Rear collector with a nearly flat front face.",
      nd: 1.6074,
      vd: 56.7,
      indexReference: "d",
      focalLengthMm: 57.13,
      glass: "BACD2 (Hoya)",
    },
  ],
  surfaces: [
    { label: "1", R: 34.43, d: 5.4, sd: 13.8, medium: 1 },
    { label: "2", R: -61.48, d: 1.5, sd: 13.8, medium: 2 },
    { label: "3", R: -978.25, d: 0.1, sd: 13.8 },
    { label: "4", R: 16.625, d: 4.9, sd: 12.5, medium: 3 },
    { label: "5", R: 23.115, d: 1.5, sd: 11.9, medium: 4 },
    { label: "6", R: 11.755, d: 5.8, sd: 9.6 },
    { label: "STO", R: "flat", d: 4.55 },
    { label: "7", R: -14.115, d: 1.5, sd: 9.4, medium: 5 },
    { label: "8", R: 44.265, d: 5.4, sd: 11.0, medium: 6 },
    { label: "9", R: -18.935, d: 0.1, sd: 11.0 },
    { label: "10", R: -978.25, d: 2.45, sd: 12, medium: 7 },
    { label: "11", R: -33.545, sd: 12 },
  ],
  doublets: [
    { text: "C1", fromSurface: "1", toSurface: "3" },
    { text: "C2", fromSurface: "4", toSurface: "6" },
    { text: "C3", fromSurface: "7", toSurface: "9" },
  ],
  focus: {
    closeFocusM: 1,
    keyframes: [0, 0.525, 1],
    description: "All seven elements move together. The image distances from infinity to 1 m are calculated for whole-lens focus.",
  },
  gaps: {
    "11": { label: "Calculated image distance", values: [[34.1915, 35.5733, 36.9605]] },
  },
  aperture: {
    nominalFNumber: 2,
    fStops: [2, 2.2, 3.2, 4.5, 6.3, 9, 12.5],
    maxFNumber: 12.5,
    blades: 10,
  },
  sensorStack: {
    source: "none",
    note: "The Summitar was designed for Leica screw-mount film cameras.",
  },
  layout: { yScFill: 0.7 },
} satisfies LensDataV2Input;

export default LENS_DATA;
