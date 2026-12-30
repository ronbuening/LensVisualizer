import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri 34mm f/2.8 for a 26.5 × 26.5 mm frame on 126 film, probably the fixed lens of the GAF Anscomatic 626.
 * Petri's optical data sheet headed "F No 2.8, f = 34 mm", an undated sheet kept by a former Petri engineer and
 * published on the petri @ wiki archive. Dimensions are in millimeters at the sheet's own scale. The foot of the table
 * gives F No 2.9.
 * The sheet prints glass names, not indices. The nd and νd values are Ohara catalog values for LaK14, SF7, KF6 and
 * LaK8. SF7 and KF6 take their dispersion from Ohara's discontinued glasses PBM27 and NSL36.
 * The indices give a focal length of 35.1398 mm, a back focus of 27.7954 mm and a front focus of 29.6699 mm, against
 * the printed 35.1406, 27.796 and 29.6701 mm.
 * Rims: the faces are drawn to the printed glass diameters, as on the sheet's section. The rear face of element 2 stops
 * at Ø10.18, measured on that section, where an edge bevel begins. Rays at the air-facing surfaces are limited to the
 * printed effective diameters (有効径). The cemented face opens to the edge of element 3 (Ø11.0), because a glass-to-glass
 * face cannot stop light.
 * The iris position is inferred. A small red mark on the sheet shows the gap between surfaces 4 and 5. The iris stands
 * in the middle of that 2.8 mm gap, just behind the rear edge of element 2.
 * The sheet gives the infinity setting only and does not say how the lens focuses.
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-34mm-f28-gaf-anscomatic-626",
  maker: "Petri",
  name: "PETRI 34mm f/2.8 (GAF Anscomatic 626)",
  subtitle: "Petri factory data sheet, F No 2.8, f = 34 mm; f 35.1406 mm, back focus 27.796 mm",
  visible: true,

  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "126",
    specs: ["4 ELEMENTS / 3 GROUPS", "DESIGN f = 35.14 mm", "DESIGN F/2.9", "ALL SPHERICAL"],
    elementCount: 4,
    groupCount: 3,
    focalLengthMm: { marketing: 34, design: 35.1406 },
    fNumber: { marketing: 2.8, design: 2.9 },
  },

  source: { issuer: "Petri Camera Co., Inc.", sdSource: "source-table" },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.6968,
      vd: 55.5,
      focalLengthMm: 20.31,
      glass: "LaK14 (catalog row S-LAL14, Ohara)",
      role: "Front element that does most of the converging.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.6398,
      vd: 34.5,
      focalLengthMm: -13.3,
      glass: "SF7 (catalog row PBM27, Ohara)",
      role: "The only strong negative element. It balances the color and field curvature of the positive elements.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.51742,
      vd: 52.4,
      focalLengthMm: -38.83,
      glass: "KF6 (catalog row NSL36, Ohara)",
      role: "Weak, low-index front member of the rear doublet.",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.713,
      vd: 53.9,
      focalLengthMm: 14.27,
      glass: "LaK8 (catalog row S-LAL8, Ohara)",
      role: "High-index crown that supplies the converging power of the rear doublet.",
      cemented: "C1",
    },
  ],

  surfaces: [
    { label: "1", R: 12.94, d: 3.44, sd: 6.75, clearSd: 6.2, medium: 1 },
    { label: "2", R: 134.67, d: 1.94, sd: 6.75, clearSd: 5.65 },
    { label: "3", R: -32.7, d: 1.18, sd: 6.15, clearSd: 5.15, medium: 2 },
    { label: "4", R: 11.66, d: 1.4, sd: 5.09, clearSd: 4.81 },
    { label: "STO", R: "flat", d: 1.4 },
    { label: "5", R: 123.6, d: 0.88, sd: 5.5, clearSd: 5, medium: 3 },
    { label: "6", R: 17.24, d: 3.34, sd: 5.5, medium: 4 },
    { label: "7", R: -22.83, d: 27.796, sd: 6.25, clearSd: 5.5 },
  ],

  sensorStack: {
    source: "none",
    note: "This fixed lens forms its image on film. The prescription has no sensor stack.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1e15,
    description:
      "The factory sheet gives only the infinity prescription and does not say how the lens focuses, so the model stays at infinity.",
  },

  aperture: { nominalFNumber: 2.9, fStops: [2.9, 4, 5.6, 8, 11, 16], maxFNumber: 16 },

  doublets: [{ text: "C1", fromSurface: "5", toSurface: "7" }],

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
