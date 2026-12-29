import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 2026/0194735 A1, Numerical Embodiment 2 (Canon Inc., Natsuki Abe).
 * The patent family clearly describes the RF 45mm f/1.2 STM. Numerical Embodiment 2 is a representative
 * published design and not an exact match. Its 44.29 mm focal length and calculated 0.129× at 0.45 m are the
 * closest among the published embodiments to Canon's 45 mm and 0.13×. Numerical Embodiment 1 (46.35 mm, 0.137×) follows
 * Canon's drawn contours more closely (0.10 mm RMS versus 0.23 mm). The production lens is probably an
 * unpublished variant.
 *
 * The infinity prescription, stop position and camera-side filter spacings are in millimetres as printed.
 * The travel of L1–L8 and the stop from infinity to 0.45 m is calculated for a fixed image plane.
 * The lens and filter clear radii are half the printed effective diameters. Fig. 3 draws the elements with
 * square edges, so S3, S5, S7, S9, S12 and S14 carry flat, opaque lands from the clear radius out to the
 * other face of the same element. The two cemented doublets have sloping edges between their modeled
 * rim heights. The iris radius is calculated from the Table 1 f-number of 1.224, and the printed clear
 * radii at surfaces 3 and 6 limit the full axial beam to about f/1.246.
 * The traced half-field reaches the printed 20.22 mm image height.
 */
const LENS_DATA = {
  schema: 2,
  key: "canon-rf-45mm-f12-stm",
  maker: "Canon",
  visible: true,
  name: "CANON RF 45mm f/1.2 STM",
  subtitle: "US 2026/0194735 A1, Numerical Embodiment 2 — Canon / Abe, representative published design",
  catalog: {
    lensMounts: ["canon-rf"],
    imageFormat: "135-full-frame",
    imageCircleMm: 40.44,
    specs: ["9 ELEMENTS / 7 GROUPS", "DESIGN f = 44.29 mm", "DESIGN F/1.22", "2 ASPHERICAL SURFACES / 1 ELEMENT"],
    elementCount: 9,
    groupCount: 7,
    focalLengthMm: { marketing: 45, design: 44.29 },
    fNumber: { marketing: 1.2, design: 1.224 },
    closeFocusM: { marketing: 0.45 },
  },
  source: {
    patentNumber: "US 2026/0194735 A1",
    example: { label: "Numerical Embodiment 2", id: "2" },
    patentYear: 2026,
    authors: ["Natsuki Abe"],
    assignees: ["Canon Inc."],
    sdSource: "source-table",
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "L1",
      type: "Biconvex Positive",
      role: "Converging front member of the first doublet",
      nd: 1.91082,
      vd: 35.3,
      indexReference: "d",
      glass: "TAFD35 (catalog equivalent; supplier unconfirmed)",
      focalLengthMm: 48.89,
      cemented: "C1",
    },
    {
      id: 2,
      name: "L2",
      label: "L2",
      type: "Biconcave Negative",
      role: "More dispersive negative member of the first doublet",
      nd: 1.68893,
      vd: 31.1,
      indexReference: "d",
      glass: "S-TIM28 (catalog equivalent; supplier unconfirmed)",
      focalLengthMm: -84.57,
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "L3",
      type: "Positive Meniscus",
      role: "Converging singlet in the front unit",
      nd: 1.91082,
      vd: 35.3,
      indexReference: "d",
      glass: "TAFD35 (catalog equivalent; supplier unconfirmed)",
      focalLengthMm: 54.81,
    },
    {
      id: 4,
      name: "L4",
      label: "L4",
      type: "Negative Meniscus",
      role: "Negative singlet facing the diaphragm",
      nd: 1.71338,
      vd: 26,
      indexReference: "d",
      glass: "Unmatched (nd 1.71338 / νd 26.0)",
      focalLengthMm: -36.54,
    },
    {
      id: 5,
      name: "L5",
      label: "L5",
      type: "Biconcave Negative",
      role: "Dispersive negative member of the doublet behind the stop",
      nd: 1.75575,
      vd: 24.7,
      indexReference: "d",
      glass: "J-SFH5 (catalog equivalent; supplier unconfirmed)",
      focalLengthMm: -15.87,
      cemented: "C2",
    },
    {
      id: 6,
      name: "L6",
      label: "L6",
      type: "Biconvex Positive",
      role: "Strong converging member of the doublet behind the stop",
      nd: 1.91082,
      vd: 35.3,
      indexReference: "d",
      glass: "TAFD35 (catalog equivalent; supplier unconfirmed)",
      focalLengthMm: 19.21,
      cemented: "C2",
    },
    {
      id: 7,
      name: "L7",
      label: "L7 Aspherical",
      type: "Negative Meniscus (2× Asph)",
      role: "Weak negative corrector with two aspherical faces",
      nd: 1.53504,
      vd: 55.7,
      indexReference: "d",
      glass: "K26R-25 (catalog equivalent; supplier unconfirmed)",
      focalLengthMm: -2104.04,
    },
    {
      id: 8,
      name: "L8",
      label: "L8",
      type: "Biconvex Positive",
      role: "Converging rear element of the moving assembly",
      nd: 1.83481,
      vd: 42.7,
      indexReference: "d",
      glass: "S-LAH55VS (catalog equivalent; supplier unconfirmed)",
      focalLengthMm: 48.76,
    },
    {
      id: 9,
      name: "Lr",
      label: "L9 (Lr)",
      type: "Positive Meniscus",
      role: "Fixed positive rear element",
      nd: 1.6968,
      vd: 55.5,
      indexReference: "d",
      glass: "S-LAL14 (catalog equivalent; supplier unconfirmed)",
      focalLengthMm: 131.28,
    },
  ],
  surfaces: [
    { label: "1", R: 63.146, d: 6.04, sd: 19.37, medium: 1 },
    { label: "2", R: -144.139, d: 1.45, sd: 18.64, medium: 2 },
    { label: "3", R: 98.192, d: 0.2, sd: 17.05, rimExtensionSd: 18.64 },
    { label: "4", R: 22.941, d: 7.13, sd: 16.105, medium: 3 },
    { label: "5", R: 36.161, d: 0.44, sd: 14.305, rimExtensionSd: 16.105 },
    { label: "6", R: 40.224, d: 1.25, sd: 14.245, medium: 4 },
    { label: "7", R: 15.612, d: 8.59, sd: 12.06, rimExtensionSd: 14.245 },
    { label: "STO", R: "flat", d: 5.93 },
    { label: "9", R: -20.715, d: 1, sd: 11.42, rimExtensionSd: 13, medium: 5 },
    { label: "10", R: 29.09, d: 8.1, sd: 13, medium: 6 },
    { label: "11", R: -38.091, d: 0.6, sd: 13.38 },
    {
      label: "12A",
      R: -59.962,
      d: 3,
      sd: 13.295,
      rimExtensionSd: 14.555,
      medium: 7,
      asphere: { K: 0, A4: -4.08513e-6, A6: 9.87225e-9, A8: -2.9101e-10, A10: 1.81417e-12, A12: -3.34519e-15 },
    },
    {
      label: "13A",
      R: -64.44,
      d: 0.6,
      sd: 14.555,
      asphere: { K: 0, A4: 1.68915e-6, A6: -1.66585e-9, A8: -1.15871e-10, A10: 9.95219e-13, A12: -1.82759e-15 },
    },
    { label: "14", R: 278.856, d: 5.49, sd: 16.45, rimExtensionSd: 17, medium: 8 },
    { label: "15", R: -47.24, sd: 17 },
    { label: "16", R: 53.158, d: 4.38, sd: 18.97, medium: 9 },
    { label: "17", R: 122.609, d: 22.14, sd: 18.895 },
  ],
  rearPlates: [
    {
      label: "FL",
      thicknessMm: 2,
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      glass: "S-BSL7 (catalog equivalent; supplier unconfirmed)",
      gapAfterMm: 0.8,
      sd: 25,
      source: "US 2026/0194735 A1, Numerical Embodiment 2, surfaces 18–19",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "stated",
        evidence:
          "Canon describes FL as a block representing optical filters and the faceplate. Surfaces 18–19 place it 0.80 mm ahead of the sensor.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },
  focus: {
    closeFocusM: 0.45,
    keyframes: [0, 0.16, 0.31, 0.45, 0.58, 0.7, 0.81, 0.91, 1],
    description:
      "L1–L8 and the iris move toward the subject as one unit to focus, while L9 stays fixed. The travel from infinity to 0.45 m is calculated for a fixed image plane.",
  },
  gaps: {
    "15": {
      label: "D15",
      values: [
        [2, 3.1724, 4.3662, 5.5651, 6.763, 7.9526, 9.1249, 10.269, 11.3723],
      ],
    },
  },
  aperture: {
    nominalFNumber: 1.224,
    fStops: [1.2, 1.4, 2, 2.8, 4, 5.6, 8, 11, 16],
    blades: 9,
    bladeRoundedness: 1,
  },
  projection: { kind: "rectilinear", fullFieldDeg: 52.08, maxTraceFieldDeg: 26.04 },
  groups: [
    { text: "B1", fromSurface: "1", toSurface: "7" },
    { text: "B2a", fromSurface: "9", toSurface: "15" },
    { text: "B2b", fromSurface: "16", toSurface: "17" },
  ],
  doublets: [
    { text: "C1", fromSurface: "1", toSurface: "3" },
    { text: "C2", fromSurface: "9", toSurface: "11" },
  ],
  layout: { yScFill: 0.55 },
} satisfies LensDataV2Input;

export default LENS_DATA;
