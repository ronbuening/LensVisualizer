import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri C.C. Auto 300mm f/5, telephoto for Petri's 35 mm single-lens reflex cameras.
 * Petri's optical data sheet headed "F No 5.0, f = 300 mm", an undated sheet kept by a former Petri engineer and
 * published on the petri @ wiki archive. Dimensions are in millimeters at the sheet's own scale.
 * The sheet prints glass names, not indices. The nd and νd values are Ohara catalog values for BK7, F1, SK5 and F5.
 * They reproduce the printed focal length (300.00), back focus (117.116) and front focus (453.548) within 0.002 mm.
 * The dispersion curves of the flints F1 and F5 are those of two leaded glasses, Sumita F1 and Schott F5, because
 * flints of that time contained lead.
 * Rims: every face is drawn to its printed glass diameter, as on the sheet's section. Rays at the air-facing surfaces
 * are limited to the printed effective diameters (有効径). The two cemented faces carry no such limit, because a
 * glass-to-glass face cannot stop light.
 * The sheet marks no iris. Its position 3 mm ahead of the rear doublet is inferred.
 * The infinity image gap is the printed back focus. The closer focus settings are calculated for movement of the whole
 * lens, which is an assumption.
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto-300mm-f5",
  maker: "Petri",
  name: "PETRI C.C. AUTO 300mm f/5",
  subtitle: "Petri factory data sheet, F No 5.0, f = 300 mm; f 300.00 mm, back focus 117.116 mm",
  visible: true,

  catalog: {
    lensMounts: ["petri-breech-lock"],
    imageFormat: "135-full-frame",
    specs: ["5 ELEMENTS / 3 GROUPS", "ALL SPHERICAL"],
    elementCount: 5,
    groupCount: 3,
    focalLengthMm: { marketing: 300, design: 300 },
    fNumber: { marketing: 5, design: 5 },
    closeFocusM: { marketing: 5.5 },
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
      focalLengthMm: 111.94,
      glass: "BK7 (catalog row S-BSL7, Ohara)",
      role: "Crown half of the front doublet and the strongest converging element.",
      cemented: "C1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.62588,
      vd: 35.7,
      focalLengthMm: -154.63,
      glass: "F1 (catalog row F1, Sumita)",
      role: "Flint half of the front doublet, opposing the color error of the crown elements.",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.51633,
      vd: 64.1,
      focalLengthMm: 348.25,
      glass: "BK7 (catalog row S-BSL7, Ohara)",
      role: "Takes about half of the front group's converging power, so the doublet can be weaker.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.58913,
      vd: 61.1,
      focalLengthMm: -84.68,
      glass: "SK5 (catalog row S-BAL35, Ohara)",
      role: "Dense-crown negative of the rear doublet, which makes the focal length longer than the lens itself.",
      cemented: "C2",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.60342,
      vd: 38.0,
      focalLengthMm: 160.08,
      glass: "F5 (catalog row F5, Schott)",
      role: "Flint positive of the rear doublet, opposing the color error of element 4.",
      cemented: "C2",
    },
  ],

  surfaces: [
    { label: "1", R: 79.14, d: 11, sd: 30.475, clearSd: 29.45, medium: 1 },
    { label: "2", R: -204.16, d: 2, sd: 30.475, medium: 2 },
    { label: "3", R: 184.71, d: 0.4, sd: 30.5, clearSd: 28.3 },
    { label: "4", R: 83.75, d: 5.5, sd: 29, clearSd: 28, medium: 3 },
    { label: "5", R: 153.262, d: 91.11, sd: 29, clearSd: 27.45 },
    { label: "STO", R: "flat", d: 3 },
    { label: "6", R: -41, d: 2, sd: 12.75, clearSd: 11.65, medium: 4 },
    { label: "7", R: -234.36, d: 7, sd: 12.725, medium: 5 },
    { label: "8", R: -69.17, sd: 12.725, clearSd: 11.65 },
  ],

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 5.5,
    keyframes: [0, 0.185, 0.362, 0.531, 0.694, 0.85, 1],
    description:
      "Whole-lens focusing, calculated to 5.5 m, the closest distance in Petri's accessory guide (18 ft). The factory sheet gives only the infinity setting, and movement of the whole lens is an assumption.",
  },
  gaps: {
    "8": { label: "BF", values: [[117.116, 120.2158, 123.3253, 126.4368, 129.5815, 132.7348, 135.911]] },
  },

  aperture: { nominalFNumber: 5, fStops: [5, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  doublets: [
    { text: "C1", fromSurface: "1", toSurface: "3" },
    { text: "C2", fromSurface: "6", toSurface: "8" },
  ],

  projection: { kind: "rectilinear", fullFieldDeg: 8.25 },
  layout: { yScFill: 0.45 },
} satisfies LensDataV2Input;

export default LENS_DATA;
