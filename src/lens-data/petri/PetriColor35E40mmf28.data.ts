import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri 40mm f/2.8, matching the fixed lens of the Petri Color 35E.
 * Petri's optical data sheet headed "F No 2.8, f = 40 mm", an undated sheet kept by a former Petri engineer and
 * published on the petri @ wiki archive. Dimensions are in millimeters at the sheet's own scale. This is the sheet's
 * version for focusing with the front element (前玉回転), with d2 = 2.34 mm. All other spacings, radii, glasses and
 * diameters are those of the Petri Color 35 lens.
 * The sheet prints glass names, not indices. The nd and νd values are Ohara catalog values for LaK14, SF7, LLF2 and
 * LaK09. SF7 and LLF2 take their dispersion from Ohara's discontinued leaded glasses PBM27 and PBL2.
 * The sheet prints the fourth radius as 13.46 mm. The file uses 13.49 mm, a corrected misprint. With 13.46 mm the table
 * gives a focal length of 40.222 mm, a back focus of 31.855 mm and a front focus of 34.006 mm, each about 0.10 mm
 * longer than the printed 40.119, 31.754 and 33.901 mm. With 13.49 mm all three agree to 0.0004 mm, and so do the three
 * printed for the sheet's other version of the lens.
 * Rims: the faces are drawn to the printed glass diameters, as on the sheet's section. The two faces beside the iris
 * stop at Ø11.66 and Ø12.16, measured on that section, where edge bevels begin. Rays at the air-facing surfaces are
 * limited to the printed effective diameters (有効径). The cemented face opens to the glass edge (Ø13.25), because a
 * glass-to-glass face cannot stop light.
 * The iris position is inferred. A small red mark on the sheet shows the gap between surfaces 4 and 5. The iris stands
 * in the middle of that 3.21 mm gap, just behind the rear edge of element 2.
 * The sheet gives the infinity setting only. The travel of the front element is calculated for sharp focus on the film
 * plane at 1.9 m and 1 m.
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-color-35e-40mm-f28",
  maker: "Petri",
  name: "PETRI 40mm f/2.8 (Petri Color 35E)",
  subtitle: "Petri factory data sheet, F No 2.8, f = 40 mm, front-element focusing; f 40.119 mm, back focus 31.754 mm",
  visible: true,

  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "135-full-frame",
    specs: ["4 ELEMENTS / 3 GROUPS", "ALL SPHERICAL", "DESIGN F/2.9", "FRONT-ELEMENT FOCUSING"],
    elementCount: 4,
    groupCount: 3,
    focalLengthMm: { marketing: 40, design: 40.119 },
    fNumber: { marketing: 2.8, design: 2.9 },
    closeFocusM: { marketing: 1 },
  },

  source: {
    issuer: "Petri Camera Co., Inc.",
    sdSource: "source-table",
    errata: [
      {
        status: "corrected",
        surface: "4",
        field: "R",
        printed: 13.46,
        applied: 13.49,
        evidence: ["source-summary", "sibling-example"],
        note: "With 13.46 mm this version gives f 40.222, back focus 31.855 and front focus 34.006 mm against the printed 40.119, 31.754 and 33.901 mm. 13.49 mm gives all three within 0.0004 mm. The sheet's main version of the lens (d2 = 2.48 mm) has its own printed values, 40.011, 31.337 and 33.873 mm. They also need 13.49 mm; 13.46 mm gives 40.113, 31.436 and 33.978 mm.",
      },
    ],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.6968,
      vd: 55.5,
      focalLengthMm: 23.23,
      glass: "LaK14 (catalog row S-LAL14, Ohara)",
      role: "Front element that does most of the converging. It moves forward to focus.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.6398,
      vd: 34.5,
      focalLengthMm: -15.32,
      glass: "SF7 (catalog row PBM27, Ohara)",
      role: "The only strong negative element. It balances the color and field curvature of the positive elements.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.54072,
      vd: 47.2,
      focalLengthMm: -42.19,
      glass: "LLF2 (catalog row PBL2, Ohara)",
      role: "Weak light flint at the front of the rear doublet.",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.734,
      vd: 51.5,
      focalLengthMm: 16.13,
      glass: "LaK09 (catalog row S-LAL59, Ohara)",
      role: "High-index crown that supplies the converging power of the rear doublet.",
      cemented: "C1",
    },
  ],

  surfaces: [
    { label: "1", R: 14.8, d: 3.94, sd: 7.75, clearSd: 7.15, medium: 1 },
    { label: "2", R: 154, sd: 7.75, clearSd: 6.5 },
    { label: "3", R: -36.96, d: 1.07, sd: 6.6, clearSd: 5.85, medium: 2 },
    { label: "4", R: 13.49, d: 1.605, sd: 5.83, clearSd: 5.5 },
    { label: "STO", R: "flat", d: 1.605 },
    { label: "5", R: 198.76, d: 1, sd: 6.08, clearSd: 5.65, medium: 3 },
    { label: "6", R: 20.43, d: 3.84, sd: 6.625, medium: 4 },
    { label: "7", R: -25.93, d: 31.754, sd: 6.65, clearSd: 6 },
  ],

  gaps: { "2": { label: "D2", values: [[2.34, 2.6312, 2.9207]] } },

  sensorStack: {
    source: "none",
    note: "This fixed lens forms its image on film. The prescription has no sensor stack.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1,
    keyframes: [0, 0.52, 1],
    description:
      "The front element moves forward as its ring is turned, and the other three elements stay fixed. The factory sheet gives the infinity spacings only. The travel to the camera's 1 m minimum distance is calculated.",
  },

  aperture: { nominalFNumber: 2.9, fStops: [2.9, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  doublets: [{ text: "C1", fromSurface: "5", toSurface: "7" }],

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
