import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 4,508,434 A, Example 1 (column 4, repeated in claim 3), by Ryota Ogawa of Asahi Kogaku Kogyo. Every radius,
 * spacing, index and Abbe number is the printed value in millimeters. No scale is applied. The patent prints
 * f = 84.91, f/1.4, a half-field of 14.3° and a back focus of 39.89, and the model keeps that back focus. The computed
 * values are 84.908 and 39.888.
 *
 * Product: a probable match for the smc PENTAX-A* 85mm f/1.4. The page shows the patent example, not the exact
 * production prescription. A published section of the lens agrees with Example 1 at 0.12 mm RMS on eleven of thirteen
 * surfaces, but draws the rear face of L2 1.1 mm and the front face of L3 0.5 mm further forward than printed. No
 * example prints that spacing, and the printed focal length and condition values confirm the table. Example 3 fits the
 * same section about as well (0.13 mm).
 *
 * Iris (inferred): the patent puts it between L3 and L4 without giving or drawing its place. The model has it 13.0 mm
 * behind surface 6, inside the printed 21.42 mm space, where the traced astigmatism fits Figs. 2 and 4 together to
 * about 0.01 mm. The fit allows about 1.5 mm either way. Its radius is calculated for f/1.4.
 *
 * Clear radii: the lens edges drawn in Fig. 1, and in Fig. 3 for L7, to about 0.1 mm. They are not printed. The f/1.4
 * axial beam clears them all, with 0.04 mm to spare at surface 4. Surface 7 has a flat land from 16.7 mm out to the
 * 18.1 mm edge of L4. Fig. 1 draws that edge level almost to surface 7 and ends it in a small bevel.
 *
 * Glass: catalog names matched to the printed d-line index and Abbe number. The patent names no glass and no supplier.
 *
 * Focus (calculated): the patent moves L1 to L6 together, leaves L7 out, and prints the infinity spacing only. The six
 * near rows, down to 0.85 m, are calculated with L7 and the film plane fixed. At 0.1x they give a space of 11.75 mm
 * between L6 and L7, and Fig. 3, drawn for that magnification, measures 11.63 mm.
 */
const LENS_DATA = {
  schema: 2,
  key: "pentax-smc-a-star-85mm-f14",
  maker: "Pentax",
  name: "PENTAX SMC A* 85mm f/1.4",
  subtitle: "US 4,508,434 A, Example 1 — Asahi Kogaku / Ogawa",
  visible: true,

  catalog: {
    lensMounts: ["pentax-k"],
    imageFormat: "135-full-frame",
    specs: ["7 ELEMENTS / 6 GROUPS", "DESIGN f = 84.91 mm", "ALL SPHERICAL", "FIXED REAR ELEMENT"],
    elementCount: 7,
    groupCount: 6,
    focalLengthMm: { marketing: 85, design: 84.91 },
    fNumber: { marketing: 1.4, design: 1.4 },
    closeFocusM: { marketing: 0.85 },
  },

  source: {
    patentNumber: "US 4,508,434 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 1985,
    authors: ["Ryota Ogawa"],
    assignees: ["Asahi Kogaku Kogyo Co., Ltd."],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.72916,
      vd: 54.7,
      indexReference: "d",
      focalLengthMm: 84.03,
      glass: "TAC8 (HOYA coordinate equivalent; supplier unconfirmed)",
      role: "Front positive element, with all of its converging power on the front face. Its focal length is close to that of the whole lens.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.72916,
      vd: 54.7,
      indexReference: "d",
      focalLengthMm: 106.93,
      glass: "TAC8 (HOYA coordinate equivalent; supplier unconfirmed)",
      role: "Second positive element, which shares the converging power with L1 and narrows the beam ahead of L3.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.7552,
      vd: 27.5,
      indexReference: "d",
      focalLengthMm: -38.2,
      glass: "SF4 (SCHOTT coordinate equivalent; supplier unconfirmed)",
      role: "Dense-flint negative element that corrects the color of the front group. Its strongly curved rear face looks onto the iris space.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.59551,
      vd: 39.2,
      indexReference: "d",
      focalLengthMm: -47.01,
      glass: "E-F8 (HOYA coordinate equivalent; supplier unconfirmed)",
      cemented: "C1",
      role: "Negative front member of the cemented pair behind the iris, with its stronger power on the face toward the iris.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.7725,
      vd: 49.6,
      indexReference: "d",
      focalLengthMm: 44.77,
      glass: "TAF1 (HOYA coordinate equivalent; supplier unconfirmed)",
      cemented: "C1",
      role: "High-index positive rear member of the cemented pair. Its rear face holds spherical aberration in balance.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.7725,
      vd: 49.6,
      indexReference: "d",
      focalLengthMm: 123.25,
      glass: "TAF1 (HOYA coordinate equivalent; supplier unconfirmed)",
      role: "Last element of the moving group, and the strongest converging component behind the iris.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.72916,
      vd: 54.7,
      indexReference: "d",
      focalLengthMm: 423.83,
      glass: "TAC8 (HOYA coordinate equivalent; supplier unconfirmed)",
      role: "Weak positive element that stays fixed while the rest of the lens moves for focusing.",
    },
  ],

  surfaces: [
    { label: "1", R: 55.762, d: 10.38, sd: 30.7, medium: 1 },
    { label: "2", R: 571.681, d: 0.15, sd: 30.2 },
    { label: "3", R: 40.623, d: 10.15, sd: 26.3, medium: 2 },
    { label: "4", R: 75.873, d: 2.93, sd: 23.4 },
    { label: "5", R: 226.05, d: 5.93, sd: 23.25, medium: 3 },
    { label: "6", R: 25.294, d: 13, sd: 18.2 },
    { label: "STO", R: "flat", d: 8.42 },
    { label: "7", R: -31.3, d: 2.76, sd: 16.7, rimExtensionSd: 18.1, medium: 4 },
    { label: "8", R: 273.8, d: 7.81, sd: 18.1, medium: 5 },
    { label: "9", R: -39.091, d: 0.15, sd: 18.1 },
    { label: "10", R: 87.61, d: 3.26, sd: 17.3, medium: 6 },
    { label: "11", R: 1080.03, sd: 17.3 },
    { label: "12", R: 4058.633, d: 3, sd: 18.6, medium: 7 },
    { label: "13", R: -334.41, d: 39.89, sd: 18.6 },
  ],

  gaps: { "11": { label: "L6 to L7", values: [[1.4, 3.551, 5.651, 7.799, 9.992, 12.227, 14.496]] } },

  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 39.890 mm air gap after surface 13 ends within 0.002 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 0.85,
    keyframes: [0, 0.2, 0.38, 0.55, 0.71, 0.86, 1],
    description:
      "The first six elements and the iris move toward the subject together, while L7 stays fixed. The patent gives the spacing for infinity only. The positions down to 0.85 m, 13.1 mm of travel, are calculated.",
  },

  aperture: { nominalFNumber: 1.4, fStops: [1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 9 },

  groups: [
    { text: "L1–L6 (focusing)", fromSurface: "1", toSurface: "11" },
    { text: "L7 (fixed)", fromSurface: "12", toSurface: "13" },
  ],
  doublets: [{ text: "C1", fromSurface: "7", toSurface: "9" }],

  layout: { scFill: 0.65, yScFill: 0.6 },
} satisfies LensDataV2Input;

export default LENS_DATA;
