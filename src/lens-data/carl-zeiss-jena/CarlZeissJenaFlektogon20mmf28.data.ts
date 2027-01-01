import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Carl Zeiss Jena Flektogon 20mm f/2.8, sold with the Praktica B bayonet as the Prakticar 20mm f/2.8.
 * DD 129 582 (published 25 January 1978), Table 2: nine spherical elements in eight groups.
 *
 * Scale: the patent prints the lens for f = 1. Every radius, spacing and the back focus (1.84 f) is multiplied by
 * 20.91 mm, the focal length printed on the published ray diagram of the production lens.
 *
 * Index line: the patent prints n_e and an Abbe number for the e line. Both are kept as printed.
 *
 * Iris: the patent places it in the air space l4 without a distance. It stands at the middle of that space here,
 * close to where the factory section marks it. Its radius follows from f/2.8.
 *
 * Rims: the patent prints none. `clearSd` is the opening left by the seat or retaining ring at that face, read from the
 * factory's mechanical section of the production lens. `sd` is the edge of the glass, the mean of that section, the ray
 * diagram and the V461 section. Faces 4, 6 and 13 end before the glass edge, and a flat land continues to it. Face 4 is
 * held 0.16 mm inside its end on the ray diagram and the V461 section.
 *
 * Focus: the patent prints the infinity setting only. The near positions are calculated for the whole lens moving
 * forward, down to the maker's 0.20 m.
 */

const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-jena-flektogon-20mm-f28",
  maker: "Carl Zeiss Jena",
  name: "CARL ZEISS JENA FLEKTOGON 20mm f/2.8",
  subtitle: "DD 129 582, Table 2 — Dietzsch & Schneider; also sold as the Prakticar 20mm f/2.8",
  visible: true,

  catalog: {
    lensMounts: ["m42", "praktica-b"],
    imageFormat: "135-full-frame",
    specs: ["9 ELEMENTS / 8 GROUPS", "DESIGN f = 20.91 mm", "93° FIELD", "ALL SPHERICAL"],
    elementCount: 9,
    groupCount: 8,
    focalLengthMm: { marketing: 20, design: 20.91 },
    fNumber: { marketing: 2.8, design: 2.8 },
    closeFocusM: { marketing: 0.2 },
  },

  source: {
    patentNumber: "DD 129 582",
    example: { label: "Table 2", id: "2" },
    patentYear: 1978,
    authors: ["Eberhard Dietzsch", "Gudrun Schneider"],
    assignees: [],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.6229,
      vd: 60,
      indexReference: "e",
      focalLengthMm: 152.31,
      glass: "N-SK16 (Schott; dispersion curve for the Jena glass SK16)",
      role: "Weak positive meniscus at the front of the diverging part.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.6413,
      vd: 55.3,
      indexReference: "e",
      focalLengthMm: -49.32,
      glass: "K-SK18 (Sumita; dispersion curve for the Jena glass SK18)",
      role: "First negative meniscus. It bends the steep off-axis light toward the axis.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.681,
      vd: 54.7,
      indexReference: "e",
      focalLengthMm: -26.13,
      glass: "LAKL12 (Schott; dispersion curve for the Jena glass SK22)",
      role: "Second and stronger negative meniscus of the diverging part.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.6965,
      vd: 53.3,
      indexReference: "e",
      focalLengthMm: -13.71,
      glass: "LAC13 (Hoya; dispersion curve for the Jena glass SSK10)",
      role: "Negative front member of the cemented pair ahead of the iris.",
      cemented: "D1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.6295,
      vd: 35.3,
      indexReference: "e",
      focalLengthMm: 12.52,
      glass: "F7 (Hoya; dispersion curve for the Jena glass F7)",
      role: "Positive rear member of the cemented pair. The steep cemented face, hollow toward the iris, is a main feature of the patent.",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.5186,
      vd: 64.1,
      indexReference: "e",
      focalLengthMm: 20.17,
      glass: "N-BK7 (Schott; dispersion curve for the Jena glass BK7)",
      role: "Positive element directly behind the iris, kept thinner than 0.3 f so that the air space behind it stays close to the iris.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.7617,
      vd: 27.3,
      indexReference: "e",
      focalLengthMm: -15.87,
      glass: "SF4 (Schott; dispersion curve for the Jena glass SF4)",
      role: "The only negative element behind the iris. Its dense flint balances the color error of the positive elements around it.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Positive Meniscus",
      nd: 1.6059,
      vd: 60.7,
      indexReference: "e",
      focalLengthMm: 36.24,
      glass: "N-SK14 (Schott; dispersion curve for the Jena glass SK14)",
      role: "Positive meniscus, hollow toward the subject.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.5544,
      vd: 63.3,
      indexReference: "e",
      focalLengthMm: 40.57,
      glass: "N-PSK3 (Schott; dispersion curve for the Jena glass PSK3)",
      role: "Rear positive element.",
    },
  ],

  surfaces: [
    { label: "1", R: 60.8481, d: 6.078537, sd: 27.8, clearSd: 26.9, medium: 1 },
    { label: "2", R: 163.16073, d: 0.100368, sd: 27.8, clearSd: 26.45 },
    { label: "3", R: 23.427564, d: 2.042907, sd: 17.15, clearSd: 16.3, medium: 2 },
    { label: "4", R: 12.999747, d: 6.028353, sd: 11.69, rimExtensionSd: 17.15 },
    { label: "5", R: 29.209179, d: 1.844262, sd: 13.4, clearSd: 12.3, medium: 3 },
    { label: "6", R: 10.774923, d: 5.610153, sd: 8.4, rimExtensionSd: 13.4 },
    { label: "7", R: 100.74438, d: 3.38742, sd: 8.2, clearSd: 7.55, medium: 4 },
    { label: "8", R: 8.600283, d: 7.801521, sd: 6.95, medium: 5 },
    { label: "9", R: -61.32903, d: 0.9315405, sd: 6.95, clearSd: 6.4 },
    { label: "STO", R: "flat", d: 0.9315405 },
    { label: "10", R: 23.496567, d: 5.162679, sd: 7.7, clearSd: 7.2, medium: 6 },
    { label: "11", R: -17.432667, d: 1.156323, sd: 7.7, clearSd: 6.8 },
    { label: "12", R: -20.217879, d: 2.601204, sd: 7.7, clearSd: 6.8, medium: 7 },
    { label: "13", R: 31.710015, d: 2.222733, sd: 6.75, rimExtensionSd: 7.7 },
    { label: "14", R: -48.90849, d: 2.839578, sd: 8.8, clearSd: 8.2, medium: 8 },
    { label: "15", R: -15.485946, d: 0.100368, sd: 8.8, clearSd: 8 },
    { label: "16", R: 71.32401, d: 3.588156, sd: 10.65, clearSd: 9.95, medium: 9 },
    { label: "17", R: -32.26413, sd: 10.65, clearSd: 10.1 },
  ],

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane. The printed back focus is kept; the calculated paraxial focus lies 0.042 mm ahead of it.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 0.2,
    keyframes: [0, 0.275, 0.506, 0.699, 0.862, 1],
    description:
      "The model assumes that the whole lens moves forward to focus. The patent prints the infinity setting only, so the near positions are calculated, down to the maker's minimum distance of 0.20 m.",
  },
  gaps: { "17": { values: [[38.4744, 39.1469, 39.8519, 40.5811, 41.338, 42.1214]] } },

  aperture: {
    nominalFNumber: 2.8,
    fStops: [2.8, 4, 5.6, 8, 11, 16, 22],
    maxFNumber: 22,
    blades: 6,
    bladeRoundedness: 0,
  },

  projection: { kind: "rectilinear", fullFieldDeg: 93, maxTraceFieldDeg: 46.5 },

  groups: [
    { text: "Diverging part", fromSurface: "1", toSurface: "6" },
    { text: "Converging part", fromSurface: "7", toSurface: "17" },
  ],
  doublets: [{ text: "D1", fromSurface: "7", toSurface: "9" }],

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
