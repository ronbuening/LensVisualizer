import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * CANON EF 24mm f/2.8 IS USM — JP 2020-190696 A, Numerical Example 3, pp. 17–18.
 * This is the closest published design. The 11-element master agrees closely with
 * Canon's block diagram. The patent identifies the master as L in Fig. 3 and ¶0046.
 * Surfaces 1–21 form L. The separate three-element correction attachment Lat
 * (surfaces 22–27) is omitted. The 0.95 mm after surface 21 leads to that attachment.
 *
 * Fig. 9 gives f/2.91 and a 41.3° half-field for L. Its focal length of 24.60 mm
 * and back focus of 38.282 mm are calculated. The printed 23.94 mm and 17.95 mm
 * describe the combined system. Its printed length of 99.77 mm exceeds the
 * spacing sum of 98.07 mm by 1.70 mm. The front principal plane and entrance
 * pupil positions differ by the same amount.
 *
 * Clear radii are half the printed effective diameters. The flat shoulders follow
 * Fig. 3. The printed stop diameter is 13.30 mm at surface 14, 2.70 mm behind
 * surface 13. The viewer derives a 6.494 mm radius from the paraxial pupil at f/2.91.
 * The 43.28 mm image circle uses twice the printed image height of 21.64 mm.
 *
 * Lf (surfaces 5–21, including the stop) moves toward the object. All finite
 * spacings are calculated for object-to-image distances of 0.20/t metres.
 * L8 is the positive stabilising element, shown centred. Glass names identify
 * catalogues that match the printed d-line data. The production glasses are unknown.
 */
const LENS_DATA = {
  schema: 2,
  key: "canon-ef-24mm-f28-is-usm",
  maker: "Canon",
  name: "CANON EF 24mm f/2.8 IS USM",
  subtitle: "JP 2020-190696 A, Numerical Example 3 — Canon / Taki",
  visible: true,
  catalog: {
    lensMounts: ["canon-ef"],
    imageFormat: "135-full-frame",
    elementCount: 11,
    groupCount: 9,
    imageCircleMm: 43.28,
    focalLengthMm: { marketing: 24 },
    fNumber: { marketing: 2.8, design: 2.91 },
    closeFocusM: { marketing: 0.2 },
    specs: [
      "11 ELEMENTS / 9 GROUPS",
      "CALCULATED f = 24.60 mm",
      "DESIGN F/2.91",
      "1 ASPHERICAL SURFACE",
      "OPTICAL IMAGE STABILIZATION",
    ],
  },
  source: {
    patentNumber: "JP 2020-190696 A",
    example: { label: "Numerical Example 3", id: "3" },
    patentYear: 2020,
    authors: ["Yoshiyuki Taki"],
    assignees: ["Canon Inc."],
    sdSource: "source-table",
    errata: [
      {
        status: "unresolved",
        note: "With the attachment, p. 18 gives a total length of 99.77 mm. The spacings sum to 98.07 mm. The entrance pupil and front principal plane share this 1.70 mm offset. The master uses the printed spacings and its own calculated back focus.",
      },
    ],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.713,
      vd: 53.9,
      focalLengthMm: -59.27,
      glass: "S-LAL8 (Ohara; spectral proxy)",
      role: "The front meniscus spreads the incoming beam and gives the fixed pair its negative power.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.8061,
      vd: 33.3,
      focalLengthMm: 108.96,
      glass: "NBFD15 (Hoya; spectral proxy)",
      role: "Weak positive power moderates the divergence from L1.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.7725,
      vd: 49.6,
      focalLengthMm: -32.78,
      glass: "S-LAH66 (Ohara; spectral proxy)",
      role: "The first moving meniscus spreads the beam into the converging elements behind it.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.56732,
      vd: 42.8,
      focalLengthMm: 67.13,
      glass: "S-TIL26 (Ohara; spectral proxy)",
      role: "The curved rear face bends the beam back toward the axis.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.7725,
      vd: 49.6,
      focalLengthMm: -28.43,
      glass: "S-LAH66 (Ohara; spectral proxy)",
      role: "Negative power offsets part of the strong convergence of L6.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.91082,
      vd: 35.3,
      focalLengthMm: 12.62,
      glass: "TAFD35 (Hoya; spectral proxy)",
      role: "The main converging element brings the beam toward the stop.",
      cemented: "C1",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.84666,
      vd: 23.9,
      focalLengthMm: -36.27,
      glass: "S-NPH53 (Ohara; spectral proxy)",
      role: "The dispersive partner of L6 reduces the doublet's chromatic power.",
      cemented: "C1",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.72916,
      vd: 54.7,
      focalLengthMm: 86.06,
      glass: "S-LAL18 (Ohara; spectral proxy)",
      role: "The positive stabilising element sits just behind the stop and is shown centred.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Negative Meniscus",
      nd: 1.7552,
      vd: 27.5,
      focalLengthMm: -20.73,
      glass: "S-TIH4 (Ohara; spectral proxy)",
      role: "The negative member of the rear doublet bends the beam outward at its steep front face.",
      cemented: "C2",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Positive Meniscus",
      nd: 1.59522,
      vd: 67.7,
      focalLengthMm: 36.75,
      glass: "S-FPM2 (Ohara; spectral proxy)",
      role: "The low-dispersion partner of L9 restores convergence before the last meniscus.",
      cemented: "C2",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Positive Meniscus (1× Asph)",
      nd: 1.58313,
      vd: 59.4,
      focalLengthMm: 40.81,
      glass: "L-BAL42 (Ohara; spectral proxy)",
      role: "The final positive meniscus uses an aspherical front face to vary refraction with ray height.",
    },
  ],
  surfaces: [
    { label: "1", R: 60.045, d: 1.6, sd: 20.42, medium: 1 },
    { label: "2", R: 24.527, d: 6.8, sd: 17.185, rimExtensionSd: 20.42 },
    { label: "3", R: 210.703, d: 3, sd: 16.98, medium: 2 },
    { label: "4", R: -149.67, sd: 16.605, rimExtensionSd: 16.98 },
    { label: "5", R: 36.681, d: 1, sd: 10.02, medium: 3 },
    { label: "6", R: 14.802, d: 3.43, sd: 8.775, rimExtensionSd: 10.02 },
    { label: "7", R: -534.728, d: 3.65, sd: 8.61, medium: 4 },
    { label: "8", R: -35.638, d: 1.63, sd: 8.035, rimExtensionSd: 8.61 },
    { label: "9", R: -26.187, d: 0.8, sd: 7.23, medium: 5 },
    { label: "10", R: 137.833, d: 0.42, sd: 6.99, rimExtensionSd: 7.23 },
    { label: "11", R: 24.165, d: 4.25, sd: 6.775, rimExtensionSd: 6.85, medium: 6 },
    { label: "12", R: -20.084, d: 4.38, sd: 6.77, medium: 7 },
    { label: "13", R: -63.845, d: 2.7, sd: 6.85 },
    { label: "STO", R: "flat", d: 3.01 },
    { label: "15", R: 106.389, d: 1.5, sd: 7.0, medium: 8 },
    { label: "16", R: -152.064, d: 5.06, sd: 7.0 },
    { label: "17", R: -11.257, d: 1.35, sd: 6.32, rimExtensionSd: 8.635, medium: 9 },
    { label: "18", R: -42.148, d: 3.65, sd: 7.71, medium: 10 },
    { label: "19", R: -14.866, d: 0.56, sd: 8.635 },
    {
      label: "20A",
      R: -61.679,
      d: 3.98,
      sd: 9.775,
      rimExtensionSd: 10.465,
      medium: 11,
      asphere: { K: 0, A4: -3.22021e-5, A6: -2.92301e-8, A8: 4.16067e-10, A10: -5.09494e-12, A12: 1.35149e-14 },
    },
    { label: "21", R: -17.579, sd: 10.465 },
  ],
  focus: {
    closeFocusM: 0.2,
    keyframes: [0, 0.17, 0.32, 0.45, 0.57, 0.67, 0.76, 0.84, 0.91, 0.97, 1],
    published: [],
    description:
      "The rear group Lf (L3–L11 and the stop) moves toward the object as one unit. All finite positions are calculated. At 0.20 m the group travels 6.03 mm and gives 0.230× magnification.",
  },
  gaps: {
    "4": {
      label: "D4 — before Lf",
      values: [[7.01, 6.4368, 5.8421, 5.2399, 4.5917, 3.9649, 3.3152, 2.6512, 1.9861, 1.3373, 0.98]],
    },
    "21": {
      label: "D21 — back focus",
      values: [
        [
          38.282009583341086, 38.8552095833, 39.4499095833, 40.0521095833, 40.7003095833, 41.3271095833, 41.9768095833,
          42.6408095833, 43.3059095833, 43.9547095833, 44.3120095833,
        ],
      ],
    },
  },
  aperture: { nominalFNumber: 2.91, fStops: [2.91, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 7, bladeRoundedness: 1 },
  groups: [
    { text: "Fixed front pair", fromSurface: "1", toSurface: "4" },
    { text: "Lf — focus", fromSurface: "5", toSurface: "21" },
  ],
  doublets: [
    { text: "C1", fromSurface: "11", toSurface: "13" },
    { text: "C2", fromSurface: "17", toSurface: "19" },
  ],
  sensorStack: { source: "unresolved", note: "The patent specifies no sensor cover plate for the master lens." },
  layout: { scFill: 0.6, yScFill: 0.5 },
  checks: { gapSagFrac: 0.905 },
} satisfies LensDataV2Input;

export default LENS_DATA;
