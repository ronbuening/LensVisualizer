import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ARRI/ZEISS MASTER PRIME 50mm T1.3: scratch model for integration.
 *
 * Source: US 2007/0236805 A1, Example 1 (Figs. 1A and 1B, table under [0032], claims 4 and 5).
 * The index after surface 8 is corrected from the printed 1.52875 to 1.52857 (see source.errata).
 * Focus rows are calculated from the printed magnification and focal length pairs of [0057].
 * Rims are measured on Fig. 1A at 10.05 px/mm across the axis (10.44 px/mm along it).
 */

const LENS_DATA = {
  schema: 2,
  key: "zeiss-master-prime-50-t13",
  maker: "Carl Zeiss Oberkochen",
  name: "ARRI/ZEISS MASTER PRIME 50mm T1.3",
  subtitle: "US 2007/0236805 A1 Example 1 — Carl Zeiss",

  catalog: {
    lensMounts: ["arri-pl"],
    imageFormat: "super-35-cinema",
    imageCircleMm: 31.14,
    specs: ["12 elements / 11 groups", "f' = 49.99 mm patent design", "f/1.2 geometric aperture, marked T1.3", "2ω = 35.1° (31.14 mm image diameter)", "1 aspherical surface", "Two floating focus groups"],
    elementCount: 12,
    groupCount: 11,
    focalLengthMm: { marketing: 50, design: 49.989 },
    fNumber: { design: 1.2 },
    closeFocusM: { marketing: 0.5 },
  },

  source: {
    patentNumber: "US 2007/0236805 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2007,
    authors: ["Jürgen Klein", "Jürgen Noffke", "Dietmar Gängler"],
    assignees: ["Carl Zeiss AG"],
    sdSource: "figure-measured",
    errata: [
      {
        status: "corrected",
        surface: "8",
        field: "nd",
        printed: 1.52875,
        applied: 1.52857,
        evidence: ["source-summary", "claims"],
        note: "Two digits are transposed. The printed index gives f = 49.9926 mm and a back focus of 35.9824 mm; 1.52857 gives 49.9886 and 36.0031 mm against the 49.989 mm of claim 5 and the 36.004 mm of the table. Surface 22 prints 1.52857 with the same Abbe number, 76.97. The other tables of the family repeat the slip.",
      },
    ],
  },

  elements: [
    { id: 1, name: "L1", label: "Element 1", type: "Biconcave Negative", nd: 1.48751, vd: 70.4, focalLengthMm: -87.3, glass: "N-FK5 (Schott)" },
    { id: 2, name: "L2", label: "Element 2", type: "Positive Meniscus", nd: 1.75528, vd: 27.58, focalLengthMm: 209.4, glass: "SF4 (Schott)" },
    { id: 3, name: "L3", label: "Element 3", type: "Negative Meniscus", nd: 1.65416, vd: 39.63, focalLengthMm: -87.8, glass: "N-KZFS5 (Schott)" },
    { id: 4, name: "L4", label: "Element 4", type: "Biconvex Positive", nd: 1.52857, vd: 76.97, focalLengthMm: 101.6, glass: "PK51A (Schott)" },
    { id: 5, name: "L5", label: "Element 5", type: "Biconvex Positive", nd: 1.49702, vd: 81.54, focalLengthMm: 115.4, glass: "S-FPL51 (OHARA)" },
    { id: 6, name: "L6", label: "Element 6", type: "Biconvex Positive", nd: 1.72005, vd: 43.69, focalLengthMm: 50.7, glass: "S-LAM52 (OHARA)", cemented: "D1" },
    { id: 7, name: "L7", label: "Element 7", type: "Biconcave Negative", nd: 1.65416, vd: 39.63, focalLengthMm: -91.4, glass: "N-KZFS5 (Schott)", cemented: "D1" },
    { id: 8, name: "L8", label: "Element 8", type: "Negative Meniscus (1× Asph)", nd: 1.71743, vd: 29.62, focalLengthMm: -68.9, glass: "SF1 (Schott)" },
    { id: 9, name: "L9", label: "Element 9", type: "Biconcave Negative", nd: 1.67276, vd: 32.21, focalLengthMm: -36.6, glass: "SF5 (Schott)" },
    { id: 10, name: "L10", label: "Element 10", type: "Positive Meniscus", nd: 1.74104, vd: 52.64, focalLengthMm: 86.2, glass: "S-LAL61 (OHARA)" },
    { id: 11, name: "L11", label: "Element 11", type: "Biconvex Positive", nd: 1.52857, vd: 76.97, focalLengthMm: 104, glass: "PK51A (Schott)" },
    { id: 12, name: "L12", label: "Element 12", type: "Biconvex Positive", nd: 1.49702, vd: 81.54, focalLengthMm: 78, glass: "S-FPL51 (OHARA)" },
  ],

  surfaces: [
    { label: "2", R: -290.07, d: 4, sd: 34.7, medium: 1 },
    { label: "3", R: 50.119, d: 16.2, sd: 30.6, rimExtensionSd: 34.7 },
    { label: "4", R: -122.32, d: 7.5, sd: 29.5, rimExtensionSd: 32.7, medium: 2 },
    { label: "5", R: -70.795, d: 11.7, sd: 32.7 },
    { label: "6", R: -52.708, d: 4.1, sd: 30.8, rimExtensionSd: 36, medium: 3 },
    { label: "7", R: -658.79, d: 1.3, sd: 36 },
    { label: "8", R: 434.01, d: 18, sd: 38.6, medium: 4 },
    { label: "9", R: -60.43, d: 0.3, sd: 38.6 },
    { label: "10", R: 78.863, d: 15.4, sd: 36.9, medium: 5 },
    { label: "11", R: -196.68, sd: 36.9 },
    { label: "12", R: 46.639, d: 16.7, sd: 30.3, medium: 6 },
    { label: "13", R: -143.3, d: 4, sd: 28.1, medium: 7 },
    { label: "14", R: 103.66, sd: 23.2, rimExtensionSd: 28.1 },
    { label: "15A", R: 92.48961, d: 4, sd: 22.5, medium: 8, asphere: { K: 0, A4: -1.132e-6, A6: 4.95e-10, A8: -1.325e-13, A10: 6.213e-16 } },
    { label: "16", R: 31.623, d: 9.32, sd: 18.9, rimExtensionSd: 22.5 },
    { label: "STO", R: "flat", d: 7 },
    { label: "18", R: -31.851, d: 4, sd: 17.3, rimExtensionSd: 18.2, medium: 9 },
    { label: "19", R: 114.65, d: 3.56, sd: 18.2 },
    { label: "20", R: -170.31, d: 7.3, sd: 19.5, medium: 10 },
    { label: "21", R: -47.315, d: 0.2, sd: 19.5 },
    { label: "22", R: 202.42, d: 7.5, sd: 19.8, medium: 11 },
    { label: "23", R: -74.452, d: 0.2, sd: 19.8 },
    { label: "24", R: 69.783, d: 10.4, sd: 19.6, medium: 12 },
    { label: "25", R: -82.937, sd: 19.6 },
  ],

  focus: {
    closeFocusM: 0.4999,
    keyframes: [0, 0.1299, 0.2502, 0.3818, 0.5029, 0.6831, 0.8475, 1],
    description:
      "Two groups move toward the subject at different rates: the cemented pair L6/L7, and the rear group L8 to L12 with the iris. The front five elements stay fixed. The patent prints magnification and focal length at three close settings but no spacings, so the travel is calculated: 8.36 mm for the pair and 7.84 mm for the rear group at 0.5 m.",
  },

  gaps: {
    "11": { label: "D11", values: [[10.361, 9.558, 8.755, 7.805, 6.856, 5.293, 3.681, 1.998]] },
    "14": { label: "D14", values: [[1, 1.086, 1.165, 1.248, 1.32, 1.416, 1.485, 1.527]] },
    "25": { label: "BF", values: [[36.004, 36.721, 37.445, 38.312, 39.189, 40.656, 42.199, 43.84]] },
  },

  aperture: { nominalFNumber: 1.2, fStops: [1.2, 1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  projection: { kind: "rectilinear", fullFieldDeg: 35.13, maxTraceFieldDeg: 17.565 },

  groups: [
    { text: "I", fromSurface: "2", toSurface: "7" },
    { text: "II", fromSurface: "8", toSurface: "11" },
    { text: "III", fromSurface: "12", toSurface: "14" },
    { text: "IV", fromSurface: "15A", toSurface: "25" },
  ],
  doublets: [{ text: "D1", fromSurface: "12", toSurface: "14" }],

  layout: { yScFill: 0.6 },
} satisfies LensDataV2Input;

export default LENS_DATA;
