import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Canon's JP H05-039284 B2, Numerical Example 1, gives the spherical radii, axial
 * spacings and glass constants at infinity. Lengths are in millimetres, without scaling.
 * Both publications print a back focus of 38.81 mm. The table gives 37.9295 mm
 * paraxially, which sets the infinity image plane.
 * Clear radii follow Figure 1. R5 is reduced by 0.1 mm to 11.5 mm where L2 nearly touches L3.
 * The concave faces R6 and R7 end at 10.0 and 9.9 mm. Flat lands continue to the edges of
 * L3 and L4 at 11.5 and 11.4 mm, as Figure 1 draws them.
 * The iris lies an estimated 54% of the way from R6 to R7, between its positions in the
 * patent and Canon drawings. Its radius is calculated for the printed f/1.85.
 * The patent tabulates only the lens at infinity. All seven image gaps are calculated
 * over the 7.62 mm of whole-lens travel in Canon's EF 50mm f/1.8 service manual.
 */
const LENS_DATA = {
  schema: 2,
  key: "canon-ef-50mm-f18",
  maker: "Canon",
  name: "CANON EF 50mm f/1.8",
  subtitle: "JP H05-039284 B2, Numerical Example 1 — Canon / Tanaka",
  visible: true,
  catalog: {
    lensMounts: ["canon-ef"],
    imageFormat: "135-full-frame",
    elementCount: 6,
    groupCount: 5,
    focalLengthMm: { marketing: 50, design: 51.57 },
    fNumber: { marketing: 1.8, design: 1.85 },
    closeFocusM: { marketing: 0.45 },
    specs: ["6 ELEMENTS / 5 GROUPS", "DESIGN f = 51.57 mm", "DESIGN F/1.85", "ALL SPHERICAL", "UNIT FOCUS"],
  },
  source: {
    patentNumber: "JP H05-039284 B2",
    example: { label: "Numerical Example 1", id: "1" },
    patentYear: 1993,
    authors: ["Tsunefumi Tanaka"],
    assignees: ["Canon Inc."],
    sdSource: "figure-measured",
    errata: [
      {
        status: "unresolved",
        note: "Both publications give a back focus of 38.81 mm below the table for Numerical Example 1. The printed radii, spacings and indices give 37.93 mm. The image plane follows the table.",
      },
    ],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.6228,
      vd: 57.0,
      glass: "S-BSM10 (OHARA catalog equivalent; production supplier unspecified)",
      indexReference: "d",
      focalLengthMm: 63.41,
      role: "The convex front face begins converging the beam. The rear face has much weaker curvature.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.70154,
      vd: 41.2,
      glass: "S-BAH27 (OHARA catalog equivalent; production supplier unspecified)",
      indexReference: "d",
      focalLengthMm: 60.02,
      role: "Adds positive power ahead of the stop. Its rear face and L3 enclose a negative air lens.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.6727,
      vd: 32.1,
      glass: "S-TIM25 (OHARA catalog equivalent; production supplier unspecified)",
      indexReference: "d",
      focalLengthMm: -28.56,
      role: "Its deeply concave rear face opens the air space around the diaphragm.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.69895,
      vd: 30.1,
      glass: "S-TIM35 (OHARA catalog equivalent; production supplier unspecified)",
      indexReference: "d",
      focalLengthMm: -20.23,
      cemented: "C1",
      role: "The negative member of the rear doublet faces the stop and balances the positive power of L5.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.79952,
      vd: 42.2,
      glass: "S-LAH52 (OHARA catalog equivalent; production supplier unspecified)",
      indexReference: "d",
      focalLengthMm: 23.35,
      cemented: "C1",
      role: "The high-index positive member of the doublet has its strongest curvature on the image side.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.72,
      vd: 50.2,
      glass: "S-LAL10 (OHARA catalog equivalent; production supplier unspecified)",
      indexReference: "d",
      focalLengthMm: 53.37,
      role: "The final singlet supplies most of the positive power behind the diaphragm.",
    },
  ],
  surfaces: [
    { label: "1", R: 34.3, sd: 15.6, medium: 1, d: 4.5 },
    { label: "2", R: 247.65, sd: 15.6, d: 2.4 },
    { label: "3", R: 21.51, sd: 13.2, medium: 2, d: 4.35 },
    { label: "4", R: 40.31, sd: 13.2, d: 0.92 },
    { label: "5", R: 78.44, sd: 11.5, medium: 3, d: 1.4 },
    { label: "6", R: 15.32, sd: 10.0, rimExtensionSd: 11.5, d: 6.318 },
    { label: "STO", R: "flat", d: 5.382 },
    { label: "7", R: -15.83, sd: 9.9, rimExtensionSd: 11.4, medium: 4, d: 1.1 },
    { label: "8", R: 135.97, sd: 11.4, medium: 5, d: 5.7 },
    { label: "9", R: -21.24, sd: 11.6, d: 0.15 },
    { label: "10", R: 162.15, sd: 12.6, medium: 6, d: 3.0 },
    { label: "11", R: -49.97, sd: 12.6 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 37.929 mm air gap after surface 11 ends within 0.001 mm of paraxial focus.",
  },
  focus: {
    closeFocusM: 0.4526084,
    keyframes: [0, 0.21875, 0.40625, 0.5625, 0.71875, 0.875, 1],
    description:
      "All six elements and the diaphragm move together. The seven focus positions are calculated from the patent’s infinity prescription and the 7.62 mm extension in Canon’s service manual. At full extension the subject is 0.453 m from the film plane.",
  },
  gaps: { "11": { label: "BF", values: [[37.9295, 39.2782, 40.5482, 41.7023, 42.9595, 44.3397, 45.5495]] } },
  aperture: { nominalFNumber: 1.85, fStops: [1.8, 2, 2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 5 },
  groups: [
    { text: "Front group", fromSurface: "1", toSurface: "6" },
    { text: "Rear group", fromSurface: "7", toSurface: "11" },
  ],
  doublets: [{ text: "L4/L5", fromSurface: "7", toSurface: "9" }],
  layout: { yScFill: 0.6 },
} satisfies LensDataV2Input;

export default LENS_DATA;
