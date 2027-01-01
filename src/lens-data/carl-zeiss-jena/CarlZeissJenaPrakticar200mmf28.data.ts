import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Carl Zeiss Jena Prakticar 200mm f/2.8, for the Praktica B bayonet.
 * Source: DD 149 427, Table 1 and Fig. 1, published 8 July 1981. The table is printed at f' = 1, 1:2.8, 2σ = 11.6°.
 * Every printed length is multiplied by 195.4. The factory's record of the production version, Sach-Nr. 550530:002.25,
 * gives 131.21 mm from the first to the last glass vertex, and the patent prints 0.6715 for the same distance.
 * Indices and Abbe numbers are the patent's e-line values (ne / νe).
 * SK16, FK3, F8, LLF7 and FK5 use catalog curves. The catalog SF9 is too far from the patent's Abbe number, so the
 * dispersion of element 2 is estimated from the two printed values.
 * The patent prints no back focus. The image gap at infinity is the calculated paraxial value, 50.92 mm.
 * The iris position is measured on Fig. 1, 1.92 mm ahead of S7. Its radius is derived from f/2.8.
 * Semi-diameters are the glass edges on the factory's section of 550530:002.25. S3, S4, S6 and S10 end where their
 * drawn facets begin, and a land runs from there to the edge. The real clear openings will be slightly smaller.
 * The focus rows move the whole lens to 2 m. They are calculated, and whole-lens movement is an assumption.
 */
const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-jena-prakticar-200mm-f28",
  maker: "Carl Zeiss Jena",
  name: "CARL ZEISS JENA PRAKTICAR 200mm f/2.8",
  subtitle: "DD 149 427, Table 1 — Harald Maenz, Volker Tautz, Christine Thiele",
  visible: true,

  catalog: {
    lensMounts: ["praktica-b"],
    imageFormat: "135-full-frame",
    specs: ["6 ELEMENTS / 5 GROUPS", "DESIGN f = 195.4 mm", "ALL SPHERICAL"],
    elementCount: 6,
    groupCount: 5,
    focalLengthMm: { marketing: 200, design: 195.4 },
    fNumber: { marketing: 2.8, design: 2.8 },
    closeFocusM: { marketing: 2 },
  },

  source: {
    patentNumber: "DD 149 427",
    example: { label: "Table 1", id: "1" },
    patentYear: 1981,
    authors: ["Harald Maenz", "Volker Tautz", "Christine Thiele"],
    assignees: [],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.62287,
      vd: 60.01,
      indexReference: "e",
      focalLengthMm: 108.77,
      glass: "SK16 (Jena; catalog row N-SK16, Schott)",
      role: "Strong front collector; carries most of the converging power ahead of the iris.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.65968,
      vd: 33.15,
      indexReference: "e",
      focalLengthMm: -106.24,
      glass: "Unmatched (SF9, Jena, ne 1.65968 / νe 33.15)",
      role: "Flint that corrects the color and spherical aberration of the two front positives.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.46619,
      vd: 65.48,
      indexReference: "e",
      focalLengthMm: 167.37,
      glass: "FK3 (Jena; catalog row FK3, Schott)",
      role: "Low-index meniscus that makes the beam converge again after element 2.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.5991,
      vd: 38.95,
      indexReference: "e",
      focalLengthMm: 63.93,
      glass: "F8 (Jena; catalog row PBM8, Ohara)",
      role: "Positive half of the doublet behind the iris, with a steeply curved cemented face.",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 1.55156,
      vd: 45.14,
      indexReference: "e",
      focalLengthMm: -78.55,
      glass: "LLF7 (Jena; catalog row LLF7, Sumita)",
      role: "Negative half of the doublet; leaves the pair weakly positive.",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.48915,
      vd: 69.78,
      indexReference: "e",
      focalLengthMm: -140.79,
      glass: "FK5 (Jena; nearest catalog row FK5, Sumita)",
      role: "Rear negative that shortens the lens and helps to flatten the field.",
    },
  ],

  surfaces: [
    { label: "1", R: 109.7562, d: 16.4918, sd: 35.45, medium: 1 },
    { label: "2", R: -166.7934, d: 8.5781, sd: 35.45 },
    { label: "3", R: -118.3929, d: 3.8885, sd: 31.75, rimExtensionSd: 32.5, medium: 2 },
    { label: "4", R: 174.0037, d: 0.9965, sd: 31.75, rimExtensionSd: 32.5 },
    { label: "5", R: 62.4694, d: 14.7136, sd: 30.4, medium: 3 },
    { label: "6", R: 289.8564, d: 61.3701, sd: 28.95, rimExtensionSd: 30.4 },
    { label: "STO", R: "flat", d: 1.92 },
    { label: "7", R: -273.3451, d: 4.5919, sd: 14, medium: 4 },
    { label: "8", R: -33.8042, d: 2.4034, sd: 14, medium: 5 },
    { label: "9", R: -157.7464, d: 12.0366, sd: 14.25 },
    { label: "10", R: -32.9054, d: 4.2011, sd: 11.65, rimExtensionSd: 12.5, medium: 6 },
    { label: "11", R: -65.6544, sd: 12.5 },
  ],

  gaps: {
    "11": {
      label: "BF",
      values: [
        [
          50.92, 53.1589, 55.4222, 57.7049, 60.0011, 62.304, 64.6322, 66.9533, 69.3164, 71.6886, 74.0628, 76.4655,
        ],
      ],
    },
  },

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 2,
    keyframes: [0, 0.114, 0.223, 0.327, 0.426, 0.52, 0.61, 0.695, 0.777, 0.855, 0.929, 1],
    description:
      "The whole lens moves forward as one unit, 25.5 mm from infinity to 2 m. The patent gives only the infinity setting, so this travel is calculated and the whole-lens movement is an assumption.",
  },

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 6 },

  doublets: [{ text: "C1", fromSurface: "7", toSurface: "9" }],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
