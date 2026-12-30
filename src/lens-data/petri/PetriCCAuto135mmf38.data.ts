import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri C.C. Auto 135mm f/3.8, triplet long-focus lens for Petri single-lens reflex cameras.
 * Petri's optical data sheet headed "F No 3.8, f = 135 mm", undated, kept by a former Petri engineer.
 * Radii, spacings, clear diameters, glass diameters and glass names are the sheet's own, in millimeters.
 * The sheet gives glass names without indices. The nd and νd values are those of Ohara's catalog. They give a focal
 * length of 134.6874 mm, a back focus of 109.1371 mm and a front focus of 98.4206 mm, against the printed 134.687,
 * 109.137 and 98.420 mm.
 * F1 takes its dispersion curve from a leaded glass, Sumita's F1, because the flints of the period contained lead.
 * The iris position is an assumption. The sheet gives none. A former Petri engineer recalled the iris behind the third
 * element, and the model places it 1 mm behind the last surface. The back focus is therefore split into 1 + 108.137 mm.
 * Every curve runs out to the glass edge, as the sheet draws it, at half the printed glass diameter.
 * Clear radii are half the printed clear diameters, which pass an axial beam of f/3.9. Surface 4 ends at Ø28.6, read
 * from the sheet's section, where a small bevel begins.
 * The sheet gives the infinity setting only. The same engineer recalled a helicoid that moves the whole lens. The
 * travel to 2.5 m, Petri's 8 ft minimum distance, is calculated.
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto-135mm-f38",
  maker: "Petri",
  name: "PETRI C.C. AUTO 135mm f/3.8",
  subtitle: "Petri factory data sheet, F No 3.8, f = 135 mm; f 134.687 mm, back focus 109.137 mm",
  visible: true,

  catalog: {
    lensMounts: ["petri-breech-lock"],
    imageFormat: "135-full-frame",
    specs: ["3 ELEMENTS / 3 GROUPS", "DESIGN f = 134.69 mm", "DESIGN F/3.9", "ALL SPHERICAL"],
    elementCount: 3,
    groupCount: 3,
    focalLengthMm: { marketing: 135, design: 134.687 },
    fNumber: { marketing: 3.8, design: 3.9 },
    closeFocusM: { marketing: 2.5 },
  },

  source: { issuer: "Petri Camera Co., Inc.", sdSource: "source-table" },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.62041,
      vd: 60.3,
      focalLengthMm: 75.64,
      glass: "SK16 (catalog row S-BSM16, Ohara)",
      role: "Front converging element.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.62588,
      vd: 35.7,
      focalLengthMm: -40.77,
      glass: "F1 (catalog row F1, Sumita)",
      role: "The only negative element. Its flint glass corrects color, and its strong concave faces flatten the field.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.61272,
      vd: 58.7,
      focalLengthMm: 68.8,
      glass: "SK4 (catalog row BSM4, Ohara)",
      role: "Rear converging element, directly ahead of the iris in this model.",
    },
  ],

  surfaces: [
    { label: "1", R: 53.39, d: 5.77, sd: 18.25, clearSd: 17.3, medium: 1 },
    { label: "2", R: -371.6, d: 16.84, sd: 18.25, clearSd: 16.95 },
    { label: "3", R: -56.31, d: 3.85, sd: 15.25, clearSd: 13.15, medium: 2 },
    { label: "4", R: 47.9, d: 16.36, sd: 14.3, clearSd: 12.8 },
    { label: "5", R: 325, d: 7.7, sd: 15.25, clearSd: 14.2, medium: 3 },
    { label: "6", R: -48, d: 1, sd: 15.25, clearSd: 14.4 },
    { label: "STO", R: "flat" },
  ],

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 2.5,
    keyframes: [0, 0.271, 0.527, 0.77, 1],
    description:
      "The factory sheet gives only the infinity setting. A former Petri engineer recalled that the whole lens moves forward. Its travel to 2.5 m is calculated.",
  },

  gaps: {
    STO: { label: "Stop to image", values: [[108.137, 110.1605, 112.1847, 114.2192, 116.258]] },
  },

  aperture: { nominalFNumber: 3.9, fStops: [3.9, 5.6, 8, 11, 16], maxFNumber: 16 },

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
