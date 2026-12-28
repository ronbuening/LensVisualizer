import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Tomokazu Kazamaki's sole example in JP S27-3023 B gives infinity at F = 100 mm
 * and f/2.8. A ×0.5 scale converts the radii and spacings to the nominal 50 mm.
 * The d-line indices and Abbe numbers are as printed. Schott names are catalog equivalents.
 * No catalog glass matches L1 and L5. Hoya BAF10 supplies wavelength differences anchored to their printed d-line index.
 * Clear radii follow Figure 1. The front doublet uses 8.72 mm to clear f/2.8,
 * within the reading uncertainty of the 8.68 mm drawn rim. Figure 1 bevels the rear
 * corners of L3, ending the R5 cap at 0.90 of the edge height. The model ends that cap
 * at 6.90 mm on an inferred flat land 1.39 mm behind the vertex, out to the 7.39 mm
 * edge. The land lies just outside the 6.85 mm reach of the f/2.8 beams. Figure 1 omits the iris.
 * The Konica II manual shows it about 2.74 mm behind R5. The model uses 2.76 mm
 * and calculates the iris radius from f/2.8. The patent gives no back focus.
 * At infinity the film lies at paraxial focus, 40.1258 mm behind R8. The rear gaps
 * at all three focus positions are calculated assuming distances run from subject to
 * film. At the manual's 3.3 ft mark the lens and iris have moved forward together
 * by 2.77 mm, increasing the rear gap to 42.8946 mm.
 */
const LENS_DATA = {
  schema: 2,
  key: "konica-hexanon-50mm-f28",
  maker: "Konica",
  name: "KONICA HEXANON 50mm f/2.8 (Konica II)",
  subtitle: "JP S27-3023 B, sole example — Kazamaki",
  visible: true,
  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "135-full-frame",
    elementCount: 5,
    groupCount: 3,
    focalLengthMm: { marketing: 50, design: 49.99 },
    fNumber: { marketing: 2.8, design: 2.8 },
    specs: ["5 ELEMENTS / 3 GROUPS", "ALL SPHERICAL", "UNIT FOCUS"],
    closeFocusM: { marketing: 1 },
  },
  source: {
    patentNumber: "JP S27-3023 B",
    example: { label: "Sole example", id: null },
    patentYear: 1952,
    authors: ["Tomokazu Kazamaki"],
    assignees: [],
    sdSource: "figure-measured",
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.67042,
      vd: 47.1,
      indexReference: "d",
      focalLengthMm: 19.76,
      glass: "BAF10 (Hoya spectral proxy; patent nd 1.67042 / νd 47.1; supplier and melt unspecified)",
      role: "Supplies the positive power of the front doublet.",
      cemented: "C1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Plano-Concave Negative",
      nd: 1.60342,
      vd: 38,
      indexReference: "d",
      focalLengthMm: -58.62,
      glass: "F5 (Schott catalog equivalent; production supplier unspecified)",
      role: "More dispersive partner of L1, with a plane rear face.",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.64769,
      vd: 33.9,
      indexReference: "d",
      focalLengthMm: -17.49,
      glass: "SF2 (Schott catalog equivalent; production supplier unspecified)",
      role: "Diverges the beam between the two positive doublets.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.58144,
      vd: 40.8,
      indexReference: "d",
      focalLengthMm: -31.1,
      glass: "LF5 (Schott catalog equivalent; production supplier unspecified)",
      role: "Negative member of the rear doublet, immediately behind the iris.",
      cemented: "C2",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.67042,
      vd: 47.1,
      indexReference: "d",
      focalLengthMm: 15.58,
      glass: "BAF10 (Hoya spectral proxy; patent nd 1.67042 / νd 47.1; supplier and melt unspecified)",
      role: "Converges the beam from L4 toward the film.",
      cemented: "C2",
    },
  ],
  surfaces: [
    { label: "1", R: 19.96, d: 5.05, sd: 8.72, medium: 1 },
    { label: "2", R: -35.375, d: 0.755, sd: 8.72, medium: 2 },
    { label: "3", R: "flat", d: 2.88, sd: 8.72 },
    { label: "4", R: -32.165, d: 1.655, sd: 7.39, medium: 3 },
    { label: "5", R: 17.84, d: 2.76, sd: 7.39, rimCutDepthMm: 1.39 },
    { label: "STO", R: "flat", d: 1.28 },
    { label: "6", R: 313.335, d: 0.755, sd: 7.43, medium: 4 },
    { label: "7", R: 17.08, d: 4.545, sd: 7.43, medium: 5 },
    { label: "8", R: -24.005, sd: 7.43 },
  ],
  sensorStack: {
    source: "none",
    note: "This fixed lens forms its image on film. The prescription has no sensor stack.",
    comparisonAir: true,
  },
  focus: {
    closeFocusM: 1.00584,
    keyframes: [0, 0.524, 1],
    description:
      "The lever moves the whole lens and diaphragm toward the subject. The three focus positions are calculated from subject-to-film distances. On that basis, the manual's 3.3 ft mark gives 2.77 mm of forward travel from infinity.",
  },
  gaps: { "8": { label: "BF", values: [[40.1258, 41.5006, 42.8946]] } },
  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },
  doublets: [
    { text: "C1", fromSurface: "1", toSurface: "3" },
    { text: "C2", fromSurface: "6", toSurface: "8" },
  ],
  layout: { yScFill: 0.6 },
} satisfies LensDataV2Input;

export default LENS_DATA;
