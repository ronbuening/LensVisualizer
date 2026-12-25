import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * OLYMPUS M.ZUIKO DIGITAL ED 300mm f/4 IS PRO — US 10,107,992 B2, Example 4.
 * 17 elements / 10 groups, all spherical, in patent millimetres at scale 1.
 * Every radius, spacing, nd and νd is the printed value (columns 26-27).
 * PRODUCT MATCH: Example 4 fits the maker's section drawing with 0.15 mm RMS
 * over 27 vertices (Example 3: 0.43 mm, Example 1: 1.03 mm). Examples 2, 5
 * and 6 have 18 or 19 elements. The printed focal length is 291.00 mm.
 * IMAGE PLANE: the printed 0.80 mm gap behind the plate is kept. The paraxial
 * focus lies 0.803 mm behind it, inside the rounding of the table.
 * REAR PLATE: surfaces 29-30 are the camera's filter and cover glass. They
 * are traced through rearPlates and not drawn.
 * FOCUS: infinity and 1.4 m are printed. The rows between them are calculated
 * for a fixed image plane; only L8-L9 moves, always toward the image.
 * SEMI-DIAMETERS: the patent prints none. Rims are read from Fig. 2B (300
 * dpi, 6.03 px/mm, equal scales along and across the axis). The maker's own
 * section draws larger blanks behind the iris. Each cemented joint carries
 * the smaller member's rim. S20 and S21 stop at 10.2 mm, where the figure
 * brings the two faces together at the rim.
 * STOP: S12 as printed; its radius follows from f/4.08. Fig. 2B draws the
 * iris tips at about 15.1 mm, against 15.22 mm derived.
 */
const LENS_DATA = {
  schema: 2,
  key: "olympus-mzuiko-digital-ed-300mm-f4-is-pro",
  maker: "Olympus",
  name: "OLYMPUS M.ZUIKO DIGITAL ED 300mm f/4 IS PRO",
  subtitle: "US 10,107,992 B2, Example 4 — probable production match",

  catalog: {
    lensMounts: ["micro-four-thirds"],
    imageFormat: "four-thirds",
    specs: [
      "17 ELEMENTS / 10 GROUPS",
      "DESIGN f = 291.00 mm",
      "DESIGN F/4.08",
      "2ω = 4.27° (PATENT)",
      "3 SUPER ED ELEMENTS",
      "MINIMUM FOCUS 1.4 m",
    ],
    elementCount: 17,
    groupCount: 10,
    focalLengthMm: { marketing: 300, design: 291 },
    fNumber: { marketing: 4, design: 4.08 },
  },

  source: {
    patentNumber: "US 10,107,992 B2",
    example: { label: "Example 4", id: "4" },
    patentYear: 2018,
    authors: ["Yasuji Ogata", "Akiko Naito", "Kento Hara"],
    assignees: ["Olympus Corporation"],
  },

  elements: [
    { id: 1, name: "L1", label: "G1 L1", type: "Positive Meniscus", nd: 1.48749, vd: 70.23, indexReference: "d", focalLengthMm: 223.0, glass: "S-FSL5 (OHARA)", role: "Large front singlet that collects the light well ahead of the other elements." },
    { id: 2, name: "L2", label: "G1 L2", type: "Negative Meniscus", nd: 1.734, vd: 51.47, indexReference: "d", focalLengthMm: -123.8, glass: "S-LAL59 (OHARA)", cemented: "D1", role: "Negative half of the first cemented pair." },
    { id: 3, name: "L3", label: "G1 L3", type: "Positive Meniscus", nd: 1.43875, vd: 94.93, indexReference: "d", focalLengthMm: 129.6, glass: "S-FPL53 (OHARA)", cemented: "D1", role: "Very low dispersion positive; the maker marks it as a Super ED element." },
    { id: 4, name: "L4", label: "G1 L4", type: "Biconvex Positive", nd: 1.43875, vd: 94.93, indexReference: "d", focalLengthMm: 97.5, glass: "S-FPL53 (OHARA)", cemented: "D2", role: "Very low dispersion positive; the maker marks it as a Super ED element." },
    { id: 5, name: "L5", label: "G1 L5", type: "Biconcave Negative", nd: 1.8061, vd: 40.92, indexReference: "d", focalLengthMm: -99.5, glass: "S-LAH53 (OHARA)", cemented: "D2", role: "Negative half of the second cemented pair." },
    { id: 6, name: "L6", label: "G1 L6", type: "Negative Meniscus", nd: 1.734, vd: 51.47, indexReference: "d", focalLengthMm: -111.2, glass: "S-LAL59 (OHARA)", cemented: "D3", role: "Negative half of the cemented pair ahead of the iris." },
    { id: 7, name: "L7", label: "G1 L7", type: "Biconvex Positive", nd: 1.54814, vd: 45.79, indexReference: "d", focalLengthMm: 67.3, glass: "S-TIL1 (OHARA)", cemented: "D3", role: "Positive half of the cemented pair ahead of the iris." },
    { id: 8, name: "L8", label: "G2 L8", type: "Biconvex Positive", nd: 1.8081, vd: 22.76, indexReference: "d", focalLengthMm: 107.8, glass: "S-NPH1 (OHARA)", cemented: "D4", role: "Positive half of the focusing pair." },
    { id: 9, name: "L9", label: "G2 L9", type: "Biconcave Negative", nd: 1.713, vd: 53.87, indexReference: "d", focalLengthMm: -32.7, glass: "S-LAL8 (OHARA)", cemented: "D4", role: "Negative half of the focusing pair." },
    { id: 10, name: "L10", label: "G3 L10", type: "Biconvex Positive", nd: 1.43875, vd: 94.93, indexReference: "d", focalLengthMm: 58.0, glass: "S-FPL53 (OHARA)", role: "Fixed positive behind the focusing pair; the maker marks it as a Super ED element." },
    { id: 11, name: "L11", label: "G4 L11", type: "Biconvex Positive", nd: 1.92286, vd: 20.88, indexReference: "d", focalLengthMm: 51.6, glass: "E-FDS1 (HOYA)", cemented: "D5", role: "Positive half of the cemented pair in the image-stabilizing unit." },
    { id: 12, name: "L12", label: "G4 L12", type: "Biconcave Negative", nd: 1.618, vd: 63.4, indexReference: "d", focalLengthMm: -26.5, glass: "PCD4 (HOYA)", cemented: "D5", role: "Negative half of the cemented pair in the image-stabilizing unit." },
    { id: 13, name: "L13", label: "G4 L13", type: "Biconcave Negative", nd: 1.6968, vd: 55.53, indexReference: "d", focalLengthMm: -29.1, glass: "S-LAL14 (OHARA)", role: "Single negative of the image-stabilizing unit." },
    { id: 14, name: "L14", label: "G5 L14", type: "Biconvex Positive", nd: 1.74951, vd: 35.33, indexReference: "d", focalLengthMm: 23.0, glass: "S-NBH51 (OHARA)", cemented: "D6", role: "Positive half of the first rear pair." },
    { id: 15, name: "L15", label: "G5 L15", type: "Negative Meniscus", nd: 1.92286, vd: 20.88, indexReference: "d", focalLengthMm: -36.7, glass: "E-FDS1 (HOYA)", cemented: "D6", role: "Negative half of the first rear pair." },
    { id: 16, name: "L16", label: "G5 L16", type: "Biconvex Positive", nd: 1.59551, vd: 39.24, indexReference: "d", focalLengthMm: 32.2, glass: "S-TIM8 (OHARA)", cemented: "D7", role: "Positive half of the last rear pair." },
    { id: 17, name: "L17", label: "G5 L17", type: "Negative Meniscus", nd: 1.92286, vd: 20.88, indexReference: "d", focalLengthMm: -75.6, glass: "E-FDS1 (HOYA)", cemented: "D7", role: "Negative half of the last rear pair." },
  ],

  surfaces: [
    { label: "1", R: 84.042, d: 10.54, sd: 36.6, medium: 1 },
    { label: "2", R: 355.169, d: 45.98, sd: 36.6 },
    { label: "3", R: 117.315, d: 3.2, sd: 27.5, medium: 2 },
    { label: "4", R: 50.625, d: 9.17, sd: 26.0, medium: 3 },
    { label: "5", R: 436.317, d: 1.0, sd: 26.0 },
    { label: "6", R: 62.921, d: 10.37, sd: 24.8, medium: 4 },
    { label: "7", R: -126.963, d: 3.06, sd: 24.0, medium: 5 },
    { label: "8", R: 220.101, d: 23.97, sd: 24.0 },
    { label: "9", R: 77.092, d: 2.61, sd: 18.8, medium: 6 },
    { label: "10", R: 39.084, d: 7.18, sd: 17.9, medium: 7 },
    { label: "11", R: -608.54, d: 3.53, sd: 17.9 },
    { label: "STO", R: "flat" },
    { label: "13", R: 785.048, d: 2.1, sd: 10.6, medium: 8 },
    { label: "14", R: -97.884, d: 0.8, sd: 10.4, medium: 9 },
    { label: "15", R: 30.77, sd: 10.4 },
    { label: "16", R: 35.022, d: 5.52, sd: 11.4, medium: 10 },
    { label: "17", R: -88.54, d: 3.94, sd: 11.4 },
    { label: "18", R: 272.276, d: 2.45, sd: 10.4, medium: 11 },
    { label: "19", R: -57.482, d: 0.9, sd: 10.4, medium: 12 },
    { label: "20", R: 22.993, d: 3.96, sd: 10.2 },
    { label: "21", R: -35.578, d: 0.9, sd: 10.2, medium: 13 },
    { label: "22", R: 47.71, d: 3.28, sd: 10.4 },
    { label: "23", R: 55.325, d: 8.11, sd: 12.2, medium: 14 },
    { label: "24", R: -23.482, d: 1.8, sd: 12.2, medium: 15 },
    { label: "25", R: -79.458, d: 0.3, sd: 13.0 },
    { label: "26", R: 55.293, d: 8.49, sd: 13.5, medium: 16 },
    { label: "27", R: -27.707, d: 2.3, sd: 13.5, medium: 17 },
    { label: "28", R: -47.799, d: 29.45, sd: 14.0 },
  ],

  focus: {
    closeFocusM: 1.4,
    keyframes: [0, 0.07, 0.14, 0.21, 0.275, 0.34, 0.405, 0.465, 0.53, 0.59, 0.65, 0.715, 0.775, 0.835, 0.89, 0.95, 1.0],
    description:
      "Internal focus. The cemented pair L8–L9 moves 16.8 mm toward the image from infinity to 1.4 m. The patent prints those two positions. The positions between them are calculated for a fixed image plane.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 16,
        objectDistanceMm: 1400,
        distanceReference: "image-plane",
        source: "US 10,107,992 B2, Example 4, Unit separation table, 1.4 m column (d12 37.137, d15 7.153). The prescription focuses at 1400.07 mm from the image.",
      },
    ],
    published: [16],
  },

  gaps: {
    STO: { label: "d12", values: [[20.3, 21.218, 22.167, 23.149, 24.091, 25.064, 26.07, 27.028, 28.102, 29.126, 30.184, 31.371, 32.506, 33.681, 34.795, 36.053, 37.137]] },
    "15": { label: "d15", values: [[23.99, 23.072, 22.123, 21.141, 20.199, 19.226, 18.22, 17.262, 16.188, 15.164, 14.106, 12.919, 11.784, 10.609, 9.495, 8.237, 7.153]] },
  },

  aperture: { nominalFNumber: 4.08, fStops: [4.08, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 9 },

  rearPlates: [
    {
      label: "r29–r30",
      thicknessMm: 4,
      nd: 1.51633,
      vd: 64.14,
      glass: "S-BSL7 (OHARA)",
      indexReference: "d",
      gapAfterMm: 0.8,
      source: "US 10,107,992 B2, Example 4, surfaces 29–30, as printed.",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent says a parallel plate that forms a low-pass filter and the cover glass of an electronic image sensor may stand between the last lens unit and the image plane. It does not name surfaces 29–30, which stand 0.8 mm ahead of the image.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "11" },
    { text: "G2", fromSurface: "13", toSurface: "15" },
    { text: "G3", fromSurface: "16", toSurface: "17" },
    { text: "G4/IS", fromSurface: "18", toSurface: "22" },
    { text: "G5", fromSurface: "23", toSurface: "28" },
  ],
  doublets: [
    { text: "D1", fromSurface: "3", toSurface: "5" },
    { text: "D2", fromSurface: "6", toSurface: "8" },
    { text: "D3", fromSurface: "9", toSurface: "11" },
    { text: "D4", fromSurface: "13", toSurface: "15" },
    { text: "D5", fromSurface: "18", toSurface: "20" },
    { text: "D6", fromSurface: "23", toSurface: "25" },
    { text: "D7", fromSurface: "26", toSurface: "28" },
  ],

  layout: { scFill: 0.67, yScFill: 0.4 },

  // Fig. 2B brings S20 and S21 together at the rim. At the 10.2 mm rims the
  // two sags fill 0.980 of the 3.96 mm gap.
  checks: { gapSagFrac: 0.981 },
} satisfies LensDataV2Input;

export default LENS_DATA;
