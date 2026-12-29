import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP H11-052234 A, Table 1, master lens ML (Mamiya-OP Co., Ltd. / Setsu Satou).
 * The seven-element section closely matches Mamiya's RZ67 APO 250mm drawing.
 * The model shows the master lens alone.
 *
 * The S9–S10 spacing is 14.46 instead of the printed 14.16, a corrected misprint that brings the
 * trace into line with the patent's plots.
 * A uniform scale of 2.44793 gives a scaled nominal focal length of 244.793 mm
 * from the printed 100 and a paraxial focal length of 244.9 mm from the table.
 *
 * The infinity image plane is calculated at the paraxial focus, 122.442 mm
 * behind S12. The RZ67 bellows moves the whole lens. The nearer focus rows, down to
 * 1.86 m, are calculated.
 * The clear radii come from Mamiya's optical section. The iris sits 23.07 mm behind S9, where it puts the
 * entrance pupil at the 130.6 mm that Mamiya publishes. The iris radius is calculated from the printed f/4.5.
 */
const LENS_DATA = {
  schema: 2,
  key: "mamiya-apo-sekor-z-250mm-f45",
  maker: "Mamiya",
  name: "MAMIYA APO-SEKOR Z 250mm f/4.5",
  subtitle: "JP H11-052234 A, Table 1 — Mamiya-OP / Satou",
  visible: true,

  catalog: {
    lensMounts: ["mamiya-rz67"],
    imageFormat: "6x7",
    specs: [
      "7 ELEMENTS / 5 GROUPS",
      "ALL SPHERICAL",
      "DESIGN f = 244.79 mm",
      "2 ULTRA-LOW-DISPERSION ELEMENTS",
      "1 ANOMALOUS-DISPERSION ELEMENT",
    ],
    elementCount: 7,
    groupCount: 5,
    focalLengthMm: { marketing: 250, design: 244.793 },
    fNumber: { marketing: 4.5, design: 4.5 },
    closeFocusM: { marketing: 1.86 },
  },

  source: {
    patentNumber: "JP H11-052234 A",
    example: { label: "Table 1", id: "1" },
    patentYear: 1999,
    authors: ["Setsu Satou"],
    assignees: ["Mamiya-OP Co., Ltd."],
    sdSource: "figure-measured",
    errata: [
      {
        status: "corrected",
        surface: "STO",
        field: "d",
        printed: 11.59272,
        applied: 12.3271,
        evidence: ["aberration-figure", "source-summary"],
        note: "Table 1 prints 14.16 for the S9–S10 spacing, and the model uses 14.46. At the model scale the change falls in the part behind the iris, given here in millimetres. With the printed value the trace through the four converter examples misses the spherical aberration and astigmatism in Figs. 5–8 by more than rounding allows, and 14.46 fits all four. The focal length moves from 99.90 to 100.04 against the stated 100. Mamiya's published principal points and lens back also agree with 14.46.",
      },
    ],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.4875,
      vd: 70.21,
      indexReference: "d",
      focalLengthMm: 737.19,
      glass: "S-FSL5 (Ohara)",
      role: "Adds weak positive power ahead of the two low-dispersion singlets.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.4559,
      vd: 90.31,
      indexReference: "d",
      focalLengthMm: 196.06,
      glass: "S-FPL52 (Ohara)",
      role: "Shares the front convergence while limiting longitudinal color.",
      apd: "inferred",
      apdNote: "One of the two ultra-low-dispersion singlets highlighted in Mamiya's optical section.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.4559,
      vd: 90.31,
      indexReference: "d",
      focalLengthMm: 209.87,
      glass: "S-FPL52 (Ohara)",
      role: "Adds low-dispersion positive power ahead of the negative doublet.",
      apd: "inferred",
      apdNote: "One of the two ultra-low-dispersion singlets highlighted in Mamiya's optical section.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.6502,
      vd: 39.39,
      indexReference: "d",
      focalLengthMm: 163.59,
      glass: "BAFD10 (Hoya)",
      role: "Positive meniscus within the net-negative doublet ahead of the iris.",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.6134,
      vd: 43.84,
      indexReference: "d",
      focalLengthMm: -48.63,
      glass: "BPM4 (Ohara)",
      role: "Supplies most of the negative power in the doublet ahead of the iris.",
      apd: "inferred",
      apdNote:
        "Mamiya counts one element of anomalous-dispersion glass without marking it. L5's short-flint coordinates have the largest partial-dispersion deviation after L2 and L3.",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.6034,
      vd: 38.01,
      indexReference: "d",
      focalLengthMm: -112.1,
      glass: "F5 (Schott)",
      role: "Offsets part of the positive power of the rear doublet.",
      cemented: "C2",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.8061,
      vd: 40.95,
      indexReference: "d",
      focalLengthMm: 84.37,
      glass: "LAH53 (Ohara)",
      role: "Provides the positive power of the rear doublet.",
      cemented: "C2",
    },
  ],

  surfaces: [
    { label: "1", R: 132.6045, d: 7.00109, sd: 33.6, medium: 1 },
    { label: "2", R: 206.50758, d: 0.48959, sd: 33.6 },
    { label: "3", R: 84.62502, d: 9.98756, sd: 32, medium: 2 },
    { label: "4", R: 1530.30047, d: 0.48959, sd: 32 },
    { label: "5", R: 78.33384, d: 9.98756, sd: 28.2, medium: 3 },
    { label: "6", R: 414.82663, d: 2.81512, sd: 28.2 },
    { label: "7", R: -2607.36625, d: 12.9006, sd: 24.7, medium: 4 },
    { label: "8", R: -102.39701, d: 18.09022, sd: 24.7, medium: 5 },
    { label: "9", R: 44.91956, d: 23.07, sd: 17.7, rimExtensionSd: 24.7 },
    { label: "STO", R: "flat", d: 12.3271 },
    { label: "10", R: -319.45518, d: 12.77821, sd: 15.8, rimExtensionSd: 18.9, medium: 6 },
    { label: "11", R: 87.09744, d: 9.98756, sd: 18.9, medium: 7 },
    { label: "12", R: -294.53523, sd: 18.9 },
  ],

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1.86,
    keyframes: [0, 0.09, 0.176, 0.258, 0.337, 0.412, 0.483, 0.552, 0.617, 0.68, 0.739, 0.796, 0.851, 0.903, 0.952, 1],
    description:
      "The camera bellows moves the whole lens toward the subject. The patent gives the infinity prescription only; the nearer positions are calculated. " +
      "At 1.86 m from the film, the calculated extension is 46.0 mm and magnification is 0.188×.",
  },

  gaps: {
    "12": {
      label: "Back focus",
      values: [
        [
          122.4424, 125.4182, 128.4082, 131.4054, 134.4413, 137.4714, 140.4855, 143.5637, 146.6109, 149.7144, 152.7678,
          155.8661, 159.0074, 162.1282, 165.2163, 168.3938,
        ],
      ],
    },
  },

  aperture: {
    nominalFNumber: 4.5,
    fStops: [4.5, 5.6, 8, 11, 16, 22, 32, 45],
    maxFNumber: 45,
  },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "2" },
    { text: "G2", fromSurface: "3", toSurface: "4" },
    { text: "G3", fromSurface: "5", toSurface: "6" },
    { text: "G4", fromSurface: "7", toSurface: "9" },
    { text: "G5", fromSurface: "10", toSurface: "12" },
  ],
  doublets: [
    { text: "C1", fromSurface: "7", toSurface: "9" },
    { text: "C2", fromSurface: "10", toSurface: "12" },
  ],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
