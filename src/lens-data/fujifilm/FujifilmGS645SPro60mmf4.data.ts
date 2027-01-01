import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * LENS DATA: EBC Fujinon W 60mm f/4 of the Fuji GS645S Professional
 *
 * Source: US 5,548,447, Example 6 (Table VI, Figs. 11 and 12; Claim 8 prints the same table again). The patent prints
 * the lens at f = 100 mm; every length here is the printed value times 0.6. Surface numbers follow Fig. 11, which counts
 * each cemented face once: 2 is R2/R3 of the table, 3 to 10 are R4 to R11, 11 is R12/R13 and 12 is R14.
 *
 * Product link: the patent names no camera and was filed ten years after this one. Example 6 matches the lens section in
 * Fuji's December 1984 brochure to 0.043 mm rms over 12 surface positions; the other five examples miss it by 0.63 mm or
 * more, and only Example 6 has seven elements in five groups.
 *
 * Misprints: Table VI gives R3, R11 and R13 with the wrong sign (source.errata). Claim 8, the description of each element
 * and Fig. 11 agree on the signs used here. The table and Claim 8 also print a full field of 68.8 degrees; Fig. 12 is
 * plotted to a half field of 30.4 degrees, so the field used here is 60.8.
 *
 * Image plane: printed overall length less the printed spacings, 62.24 x 0.6 = 37.344 mm behind surface 12. The computed
 * paraxial focus is 37.369 mm; the 0.025 mm difference is table rounding.
 *
 * Focus: only the infinity row comes from the patent, which names no focusing group. The three near rows, down to the
 * camera's 1 m, are calculated on the assumption that the whole lens moves; they keep the 0.025 mm offset above.
 *
 * Glass: the patent names none. All seven printed pairs stand digit for digit in Sumita's catalogue. The labels are
 * Sumita's own glasses for L1 and L2 and close equivalents from other makers for L3 to L7.
 *
 * Not printed, read from drawings: the iris stands midway between L4 and L5, as Fig. 11 draws it. Clear semi-diameters
 * come from the section in the 1984 brochure. The brochure draws surfaces 3 and 4 touching at a height of 6.9 to 7.0 mm;
 * surface 4 stops at 6.8 mm, where 97 % of the axial gap is used, which is why checks.gapSagFrac is 0.97. Surfaces 3 and
 * 10 carry the flat lands the brochure draws outside their polished curves. Each cemented face takes the taller edge of
 * its pair.
 */

const LENS_DATA = {
  schema: 2,
  key: "fujifilm-gs645s-pro-60mm-f4",
  maker: "Fujifilm",
  name: "FUJIFILM EBC FUJINON W 60mm f/4 (Fujifilm GS645S Professional Wide60)",
  subtitle: "US 5,548,447, Example 6 — Fuji Photo Optical / Toyama",
  visible: true,

  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "645",
    specs: ["7 ELEMENTS / 5 GROUPS", "ALL SPHERICAL", "2ω = 60.8°"],
    elementCount: 7,
    groupCount: 5,
    focalLengthMm: { marketing: 60, design: 60 },
    fNumber: { marketing: 4, design: 4 },
    closeFocusM: { marketing: 1 },
  },

  source: {
    patentNumber: "US 5,548,447",
    example: { label: "Example 6", id: "6" },
    patentYear: 1996,
    authors: ["Nobuaki Toyama"],
    assignees: ["Fuji Photo Optical Co., Ltd."],
    sdSource: "figure-measured",
    errata: [
      {
        status: "corrected",
        surface: "2",
        field: "R",
        printed: 276.6486,
        applied: -276.6486,
        evidence: ["source-reprint", "source-summary"],
        note: "Table VI prints R3 = +461.081 (x0.6) for the front of L2, although L2 is cemented to R2 = -461.081 and the text calls it biconcave. Claim 8 prints -461.081. With the printed sign alone, the focal length is 81.68 against the stated 100.00.",
      },
      {
        status: "corrected",
        surface: "10",
        field: "R",
        printed: 13.6056,
        applied: -13.6056,
        evidence: ["source-reprint", "source-summary"],
        note: "Table VI prints R11 = +22.676 (x0.6) for the front of L6, which the text calls biconcave. Claim 8 prints -22.676. With the printed sign alone, the focal length is 25.23 against the stated 100.00, and the printed condition values 0.16 and -0.35 are not reproduced.",
      },
      {
        status: "corrected",
        surface: "11",
        field: "R",
        printed: -948.5004,
        applied: 948.5004,
        evidence: ["source-reprint", "source-summary"],
        note: "Table VI prints R13 = -1580.834 (x0.6) for the front of L7, although L7 is cemented to R12 = +1580.834 and the text calls it biconvex. Claim 8 prints +1580.834. With the printed sign alone, the focal length is 105.30 against the stated 100.00.",
      },
    ],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.6968,
      vd: 55.6,
      focalLengthMm: 21.7,
      glass: "K-LaK14 (Sumita)",
      cemented: "C1",
      role: "Thick front element; the strongest positive power in the lens, almost all of it on the front face.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.69895,
      vd: 30,
      focalLengthMm: -32.8,
      glass: "SF15 (Sumita)",
      cemented: "C1",
      role: "Dense flint cemented to L1; cancels most of L1's axial colour at nearly the same index.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.54072,
      vd: 47.2,
      focalLengthMm: -23.67,
      glass: "S-TIL2 (OHARA)",
      role: "Low-index negative element of the front group; offsets the field curvature of the positive elements.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.62606,
      vd: 39.1,
      focalLengthMm: 25.9,
      glass: "BAFD1 (HOYA)",
      role: "Second strong positive element, ahead of the iris; condition (1) sets its power.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.6228,
      vd: 56.9,
      focalLengthMm: 62.34,
      glass: "N-SK10 (Schott)",
      role: "Weak positive meniscus behind the iris, concave to the object; condition (2) sets its power.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.58144,
      vd: 40.8,
      focalLengthMm: -23.06,
      glass: "LF5 (Schott)",
      cemented: "C2",
      role: "Negative front half of the rear doublet; its deep front face counters field curvature.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.67003,
      vd: 47.2,
      focalLengthMm: 41.13,
      glass: "BAF10 (HOYA)",
      cemented: "C2",
      role: "Positive rear half of the rear doublet; the tallest element, passing the oblique beams to the film.",
    },
  ],

  surfaces: [
    { label: "1", R: 15.8592, d: 5.724, sd: 10.2, medium: 1 },
    { label: "2", R: -276.6486, d: 0.708, sd: 10.2, medium: 2 },
    { label: "3", R: 25.0236, d: 1.374, sd: 8.4, rimExtensionSd: 9 },
    { label: "4", R: -59.8152, d: 0.744, sd: 6.8, medium: 3 },
    { label: "5", R: 16.353, d: 1.242, sd: 7.5 },
    { label: "6", R: 24.7746, d: 2.706, sd: 7.1, medium: 4 },
    { label: "7", R: -44.9634, d: 3.24, sd: 7.1 },
    { label: "STO", R: "flat", d: 3.24 },
    { label: "8", R: -34.8228, d: 2.322, sd: 7.45, medium: 5 },
    { label: "9", R: -18.8268, d: 1.476, sd: 7.45 },
    { label: "10", R: -13.6056, d: 1.176, sd: 7.45, rimExtensionSd: 8.1, medium: 6 },
    { label: "11", R: 948.5004, d: 4.482, sd: 11, medium: 7 },
    { label: "12", R: -28.332, sd: 11 },
  ],

  sensorStack: {
    source: "none",
    note: "This fixed lens forms its image on film. The prescription has no sensor stack. The image plane follows the printed overall length; the calculated paraxial focus lies 0.025 mm behind it.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1,
    keyframes: [0, 0.362, 0.695, 1],
    description:
      "Whole-lens focus to 1 m, calculated. The patent prints the infinity state only and names no focusing group; movement of the whole lens is an assumption.",
  },

  gaps: { "12": { label: "BF", values: [[37.344, 38.7101, 40.0887, 41.4732]] } },

  aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  projection: { kind: "rectilinear", fullFieldDeg: 60.8 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "7" },
    { text: "G2", fromSurface: "8", toSurface: "12" },
  ],
  doublets: [
    { text: "C1", fromSurface: "1", toSurface: "3" },
    { text: "C2", fromSurface: "10", toSurface: "12" },
  ],
  checks: { gapSagFrac: 0.97 },
  layout: { scFill: 0.56, yScFill: 0.48 },
} satisfies LensDataV2Input;

export default LENS_DATA;
