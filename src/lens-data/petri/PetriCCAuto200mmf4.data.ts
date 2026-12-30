import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri C.C. Auto 200mm f/4, telephoto for Petri's 35 mm single-lens reflex cameras.
 * Petri's optical data sheet headed "F No 4, f = 200 mm", an undated sheet kept by a former Petri engineer and published
 * on the petri @ wiki archive. Dimensions are in millimeters at the sheet's own scale.
 * The sheet prints glass names, not indices. The nd and νd values are Ohara catalog values for BK7, BaSF1 and K3.
 * They reproduce the printed focal length (195.083), back focus (50.791) and front focus (320.026) within 0.001 mm.
 * BaSF1 uses the dispersion curve of Ohara's discontinued BAM21, because flints of the period contained lead.
 * The second radius is faint on the sheet. The same three printed values confirm it as -93.566 mm.
 * Rims: every face is drawn to its printed glass diameter, as on the sheet's section. Rays at the air-facing surfaces
 * are limited to the printed effective diameters (有効径). The cemented face carries no such limit, because a
 * glass-to-glass face cannot stop light.
 * The sheet marks no iris. Its position 2 mm behind element 4 is inferred.
 * The infinity image gap is the printed back focus. The closer focus settings are calculated for movement of the whole
 * lens, which is an assumption.
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto-200mm-f4",
  maker: "Petri",
  name: "PETRI C.C. AUTO 200mm f/4",
  subtitle: "Petri factory data sheet, F No 4, f = 200 mm; f 195.083 mm, back focus 50.791 mm",
  visible: true,

  catalog: {
    lensMounts: ["petri-breech-lock"],
    imageFormat: "135-full-frame",
    specs: ["5 ELEMENTS / 4 GROUPS", "DESIGN f = 195.08 mm", "ALL SPHERICAL"],
    elementCount: 5,
    groupCount: 4,
    focalLengthMm: { marketing: 200, design: 195.083 },
    fNumber: { marketing: 4, design: 4 },
    closeFocusM: { marketing: 3 },
  },

  source: {
    issuer: "Petri Camera Co., Inc.",
    sdSource: "source-table",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.51633,
      vd: 64.1,
      focalLengthMm: 90.64,
      glass: "BK7 (catalog row S-BSL7, Ohara)",
      role: "Crown half of the front doublet and the strongest converging element.",
      cemented: "C1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.62606,
      vd: 39.2,
      focalLengthMm: -115.21,
      glass: "BaSF1 (catalog row BAM21, Ohara)",
      role: "Barium-flint half of the front doublet and the only flint in the lens.",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.51823,
      vd: 58.9,
      focalLengthMm: 585.41,
      glass: "K3 (catalog row S-NSL3, Ohara)",
      role: "Weak converging meniscus that relieves the front doublet.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.51633,
      vd: 64.1,
      focalLengthMm: 172.31,
      glass: "BK7 (catalog row S-BSL7, Ohara)",
      role: "Second main converging element, 70.4 mm behind the front group, where the beam is already narrow.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 1.51633,
      vd: 64.1,
      focalLengthMm: -96.99,
      glass: "BK7 (catalog row S-BSL7, Ohara)",
      role: "Rear negative element that lengthens the focal length and offsets the field curvature of the positive elements.",
    },
  ],

  surfaces: [
    { label: "1", R: 90.23, d: 10, sd: 26, clearSd: 25, medium: 1 },
    { label: "2", R: -93.566, d: 2.5, sd: 25.975, medium: 2 },
    { label: "3", R: 318, d: 0.5, sd: 25.975, clearSd: 24.25 },
    { label: "4", R: 94.45, d: 5, sd: 25, clearSd: 24, medium: 3 },
    { label: "5", R: 134.67, d: 70.4, sd: 25, clearSd: 23.75 },
    { label: "6", R: 126.4, d: 10, sd: 16, clearSd: 15, medium: 4 },
    { label: "7", R: -292.35, d: 2, sd: 16, clearSd: 14 },
    { label: "STO", R: "flat", d: 36.35 },
    { label: "8", R: -47.18, d: 3, sd: 13.5, clearSd: 12.25, medium: 5 },
    { label: "9", R: -833.24, sd: 13.5, clearSd: 12.5 },
  ],

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 3,
    keyframes: [0, 0.164, 0.321, 0.47, 0.612, 0.748, 0.877, 1],
    description:
      "Whole-lens focusing, calculated to 3 m, the closest distance in Petri's accessory guide (10 ft). The factory sheet gives only the infinity setting, and movement of the whole lens is an assumption.",
  },
  gaps: {
    "9": { label: "BF", values: [[50.791, 52.9315, 55.1006, 57.2789, 59.4746, 61.6982, 63.9277, 66.1737]] },
  },

  aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  doublets: [{ text: "C1", fromSurface: "1", toSurface: "3" }],

  layout: { yScFill: 0.45 },
} satisfies LensDataV2Input;

export default LENS_DATA;
