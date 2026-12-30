import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP S55-100519 A, sole example, at infinity. All lengths are scaled ×8 from the printed f = 100
 * to 800 mm. Radii, spacings, d-line indices and Abbe numbers follow the printed table, which the
 * publication gives twice, in the claim and in the description, with the same values.
 * The patent prints no back focus. The image plane is the calculated paraxial focus, 229.472 mm
 * behind surface 11.
 * The clear radii of the rear doublet come from Figure 1. The model enlarges the drawn radii of
 * L1–L4 by 0.5–3.2 mm at S1–S8 to pass the axial f/5.6 beam. The iris stands 46.2 mm behind S11,
 * as drawn in Figure 1, with an opening calculated for f/5.6.
 * Canon counts seven elements in six groups. The patent prints the six powered elements in five
 * groups. The seventh element is the flat front protective glass in Canon's section, which the
 * patent does not list. Its 7 mm thickness and 1.5 mm gap are read from that small section, and its
 * index and Abbe number are assumed from the front plates in a later Canon patent, US 6,115,188 A. In the
 * parallel light of an infinity subject the plate leaves the image unchanged. The 48 mm drop-in
 * filter behind the iris is omitted. Only the infinity spacings are published. The travel of the
 * rear doublet from infinity to 14 m is calculated.
 */
const LENS_DATA = {
  schema: 2,
  key: "canon-new-fd-800mm-f56-l",
  maker: "Canon",
  name: "CANON NEW FD 800mm f/5.6 L",
  visible: true,
  subtitle: "JP S55-100519 A, sole example — Canon / Yamaguchi",
  catalog: {
    imageFormat: "135-full-frame",
    lensMounts: ["canon-fd"],
    elementCount: 7,
    groupCount: 6,
    focalLengthMm: { marketing: 800, design: 800 },
    fNumber: { marketing: 5.6, design: 5.6 },
    closeFocusM: { marketing: 14 },
    specs: ["7 ELEMENTS / 6 GROUPS", "ALL SPHERICAL", "1 UD ELEMENT", "REAR FOCUS"],
  },
  source: {
    patentNumber: "JP S55-100519 A",
    patentYear: 1980,
    example: { label: "Sole example", id: null },
    authors: ["Shin Yamaguchi"],
    assignees: ["Canon Inc."],
  },
  elements: [
    {
      id: 7,
      name: "PG",
      label: "Protective glass",
      diagramLabel: "PG",
      type: "Plane-Parallel Plate",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      glass: "S-BSL7 (assumed; Canon does not publish the glass)",
      role: "Flat front protective glass drawn in Canon's section and absent from the patent. Its thickness, gap, radius and glass are estimates.",
    },
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      focalLengthMm: 339.4,
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      glass: "FCD1 (Hoya catalog equivalent)",
      apd: "inferred",
      apdNote:
        "Canon's optical section marks L1 as UD, consistent with the patent's fluor-crown glass at nd = 1.497 and νd = 81.6.",
      role: "Strong first converging element. Its low dispersion limits axial color at the largest ray heights.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      focalLengthMm: -297.48,
      nd: 1.6134,
      vd: 43.8,
      indexReference: "d",
      glass: "BPM4 (Ohara catalog equivalent)",
      role: "Diverging borate flint that balances the dispersion of the two positive crowns.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      focalLengthMm: 438.95,
      nd: 1.54771,
      vd: 62.9,
      indexReference: "d",
      glass: "Unmatched (nd 1.54771 / νd 62.9)",
      role: "Heavy phosphate crown that restores convergence after L2.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      focalLengthMm: -3274.7,
      nd: 1.58913,
      vd: 61.1,
      indexReference: "d",
      glass: "S-BAL35 (Ohara catalog equivalent)",
      role: "Fixed, weakly diverging meniscus that shapes the beam ahead of the focusing doublet.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      focalLengthMm: 467.26,
      nd: 1.7552,
      vd: 27.5,
      indexReference: "d",
      glass: "E-FD4 (Hoya catalog equivalent)",
      cemented: "C1",
      role: "High-dispersion positive meniscus cemented to L6 in the focusing doublet.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Negative Meniscus",
      focalLengthMm: -217.56,
      nd: 1.713,
      vd: 53.9,
      indexReference: "d",
      glass: "LAC8 (Hoya catalog equivalent)",
      cemented: "C1",
      role: "Stronger negative member of the focusing doublet, giving the pair net divergence.",
    },
  ],
  surfaces: [
    { label: "PG1", R: "flat", d: 7, sd: 71.5, medium: 7 },
    { label: "PG2", R: "flat", d: 1.5, sd: 71.5 },
    { label: "1", R: 516.944, d: 17.888, sd: 71.5, medium: 1 },
    { label: "2", R: -247.504, d: 18.728, sd: 71.5 },
    { label: "3", R: -217.304, d: 6.68, sd: 67.1, medium: 2 },
    { label: "4", R: 1151.784, d: 2.168, sd: 67.1 },
    { label: "5", R: 308.032, d: 13.056, sd: 67, medium: 3 },
    { label: "6", R: -1078.832, d: 286.344, sd: 67 },
    { label: "7", R: 46.464, d: 5.136, sd: 25.3, medium: 4 },
    { label: "8", R: 43.512, sd: 25.3 },
    { label: "9", R: 190.448, d: 4.112, sd: 26.3, medium: 5 },
    { label: "10", R: 409.912, d: 3.08, sd: 26.3, medium: 6 },
    { label: "11", R: 112.184, sd: 26.3 },
    { label: "STO", R: "flat", d: 183.272 },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },
  focus: {
    closeFocusM: 14,
    keyframes: [0, 0.1, 0.2, 0.29, 0.38, 0.47, 0.56, 0.65, 0.74, 0.83, 0.91, 0.99, 1],
    description:
      "The cemented doublet L5–L6 moves toward the image to focus. Its travel from infinity to 14 m is calculated for a fixed film plane. The iris and the other elements stay in place during focusing.",
  },
  gaps: {
    "8": {
      label: "D8",
      values: [
        [22.808, 26.2481, 29.7775, 33.034, 36.3699, 39.789, 43.2954, 46.8935, 50.5881, 54.3845, 57.8493, 61.4035, 61.8543],
      ],
    },
    "11": {
      label: "D11",
      values: [
        [46.2, 42.7599, 39.2305, 35.974, 32.6381, 29.219, 25.7126, 22.1145, 18.4199, 14.6235, 11.1587, 7.6045, 7.1537],
      ],
    },
  },
  aperture: { nominalFNumber: 5.6, fStops: [5.6, 8, 11, 16, 22, 32], maxFNumber: 32, blades: 9 },
  groups: [
    { text: "Front group", fromSurface: "1", toSurface: "6" },
    { text: "Fixed rear meniscus", fromSurface: "7", toSurface: "8" },
    { text: "Focusing doublet", fromSurface: "9", toSurface: "11" },
  ],
  doublets: [{ text: "C1", fromSurface: "9", toSurface: "11" }],
  layout: { yScFill: 0.68 },
} satisfies LensDataV2Input;

export default LENS_DATA;
