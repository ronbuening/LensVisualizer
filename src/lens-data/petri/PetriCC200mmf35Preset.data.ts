import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri C.C. 200mm f/3.5 Preset, telephoto lens for Petri single-lens reflex cameras.
 * Petri's optical data sheet headed "F No 3.5, f = 200 mm", undated, kept by a former Petri engineer. The same sheet
 * carries the 135mm f/2.8 Preset. Radii, spacings, clear diameters, glass diameters and glass names are the sheet's own,
 * in millimeters.
 * The sheet gives glass names without indices. The nd and νd values come from Ohara's catalog. They give a focal length
 * of 200.3442 mm, a back focus of 99.3033 mm and a front focus of 210.3191 mm, against the printed 200.3443, 99.3033 and
 * 210.3208 mm. The dispersion curves of SF1, BaSF7 and SF4 are those of three discontinued glasses (Ohara PBH1, Sumita
 * BASF7 and Ohara PBH4), because flints of that time contained lead.
 * The sheet's section draws surface 9 convex toward the image. The table prints +340.69, and only that sign gives the
 * printed focal length.
 * The sheet draws no iris. It is placed 8 mm behind surface 6, at the front of the 45.954 mm air space and just behind the
 * rim of element 3, because photographs of the lens show its aperture rings beside the front elements.
 * At the air-facing surfaces clearSd is half the printed clear diameter and sd is half the printed glass diameter, where
 * the sheet's section ends each curve. Surface 6 ends at Ø40, measured on that section, where a 45° chamfer begins. The
 * cemented face opens to the glass edge (Ø31.95), because a glass-to-glass face cannot stop light.
 * The printed clear diameter of surface 1, 55.6 mm, passes f/3.60 on the axis.
 * The sheet gives the infinity setting only.
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-cc-200mm-f35-preset",
  maker: "Petri",
  name: "PETRI C.C. 200mm f/3.5 PRESET",
  subtitle: "Petri factory data sheet, F No 3.5, f = 200 mm; f 200.3443 mm, back focus 99.3033 mm",
  visible: true,

  catalog: {
    lensMounts: ["petri-breech-lock"],
    imageFormat: "135-full-frame",
    specs: ["5 ELEMENTS / 4 GROUPS", "DESIGN f = 200.34 mm", "ALL SPHERICAL"],
    elementCount: 5,
    groupCount: 4,
    focalLengthMm: { marketing: 200, design: 200.3443 },
    fNumber: { marketing: 3.5, design: 3.5 },
  },

  source: { issuer: "Petri Camera Co., Inc.", sdSource: "source-table" },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.58913,
      vd: 61.1,
      focalLengthMm: 148.85,
      glass: "SK5 (catalog row S-BAL35, Ohara)",
      role: "Dense-crown front element that starts converging the beam.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.58913,
      vd: 61.1,
      focalLengthMm: 162.58,
      glass: "SK5 (catalog row S-BAL35, Ohara)",
      role: "Second dense-crown meniscus; it shares the converging power with element 1.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.71736,
      vd: 29.5,
      focalLengthMm: -64.94,
      glass: "SF1 (catalog row PBH1, Ohara)",
      role: "Dense flint with all the negative power of the lens; it offsets the dispersion of the front crowns.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.70154,
      vd: 41.2,
      focalLengthMm: 1244.01,
      glass: "BaSF7 (catalog row BASF7, Sumita)",
      role: "Thin meniscus with almost no power of its own, cemented to the front of element 5.",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.7552,
      vd: 27.5,
      focalLengthMm: 292.14,
      glass: "SF4 (catalog row PBH4, Ohara)",
      role: "Dense flint that carries most of the converging power of the rear doublet.",
      cemented: "C1",
    },
  ],

  surfaces: [
    { label: "1", R: 72.927, d: 10.75, sd: 29.25, clearSd: 27.8, medium: 1 },
    { label: "2", R: 409.46, d: 0.4, sd: 29.25, clearSd: 27.1 },
    { label: "3", R: 52.38, d: 9.59, sd: 26.75, clearSd: 26.05, medium: 2 },
    { label: "4", R: 107.75, d: 12.188, sd: 26.75, clearSd: 25.2 },
    { label: "5", R: 212.48, d: 4, sd: 21.5, clearSd: 20.5, medium: 3 },
    { label: "6", R: 37.908, d: 8, sd: 20, clearSd: 19.5 },
    { label: "STO", R: "flat", d: 37.954 },
    { label: "7", R: 117.56, d: 2.5, sd: 15.975, clearSd: 15, medium: 4 },
    { label: "8", R: 134.67, d: 4.5, sd: 15.975, medium: 5 },
    { label: "9", R: 340.69, d: 99.3033, sd: 16, clearSd: 14.2 },
  ],

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1e15,
    description:
      "The factory sheet gives only the infinity prescription and no focusing travel, so the model holds all four groups at infinity.",
  },

  aperture: { nominalFNumber: 3.5, fStops: [3.5, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  doublets: [{ text: "C1", fromSurface: "7", toSurface: "9" }],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
