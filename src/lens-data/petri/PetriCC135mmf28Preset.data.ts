import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri C.C. 135mm f/2.8 Preset, telephoto lens for Petri single-lens reflex cameras.
 * Petri's optical data sheet headed "F No 2.8, f = 135 mm", undated, kept by a former Petri engineer. The same sheet
 * carries the 200mm f/3.5 Preset. Radii, spacings, clear diameters, glass diameters and glass names are the sheet's own,
 * in millimeters.
 * The sheet gives glass names without indices. The nd and νd values come from Ohara's catalog. They give a focal length
 * of 134.9383 mm, a back focus of 68.1642 mm and a front focus of 141.9333 mm, against the printed 134.9384, 68.1643 and
 * 141.9352 mm. The dispersion curves of the three flints are those of Ohara's discontinued leaded glasses PBL2, PBM28
 * and PBH1, because flints of that time contained lead.
 * The sheet draws no iris. It is placed 7 mm behind surface 7, at the front of the 26 mm air space and just behind the
 * rim of element 4, because photographs of the lens show its aperture rings beside the front elements.
 * At the air-facing surfaces clearSd is half the printed clear diameter and sd is half the printed glass diameter, where
 * the sheet's section ends each curve. Surface 7 ends at Ø32.4, measured on that section, where a 45° chamfer begins. The
 * cemented face opens to the glass edge (Ø39.95), because a glass-to-glass face cannot stop light.
 * The printed clear diameter of surface 1, 47.7 mm, passes f/2.83 on the axis.
 * The sheet gives the infinity setting only.
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-cc-135mm-f28-preset",
  maker: "Petri",
  name: "PETRI C.C. 135mm f/2.8 PRESET",
  subtitle: "Petri factory data sheet, F No 2.8, f = 135 mm; f 134.9384 mm, back focus 68.1643 mm",
  visible: true,

  catalog: {
    lensMounts: ["petri-breech-lock"],
    imageFormat: "135-full-frame",
    specs: ["5 ELEMENTS / 4 GROUPS", "DESIGN f = 134.94 mm", "ALL SPHERICAL"],
    elementCount: 5,
    groupCount: 4,
    focalLengthMm: { marketing: 135, design: 134.9384 },
    fNumber: { marketing: 2.8, design: 2.8 },
  },

  source: { issuer: "Petri Camera Co., Inc.", sdSource: "source-table" },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.62041,
      vd: 60.3,
      focalLengthMm: 130.39,
      glass: "SK16 (catalog row S-BSM16, Ohara)",
      role: "Dense-crown front element that starts converging the beam.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.62041,
      vd: 60.3,
      focalLengthMm: 96.94,
      glass: "SK16 (catalog row S-BSM16, Ohara)",
      role: "Stronger of the two front menisci that supply the converging power.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.54072,
      vd: 47.2,
      focalLengthMm: 291.46,
      glass: "LLF2 (catalog row PBL2, Ohara)",
      role: "Weak positive light flint at the front of the cemented negative doublet.",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.68893,
      vd: 31.1,
      focalLengthMm: -39.4,
      glass: "SF8 (catalog row PBM28, Ohara)",
      role: "Dense flint with all the negative power of the lens; it offsets the dispersion of the front crowns.",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.71736,
      vd: 29.5,
      focalLengthMm: 151.95,
      glass: "SF1 (catalog row PBH1, Ohara)",
      role: "Rear converging element that sets the final focal length.",
    },
  ],

  surfaces: [
    { label: "1", R: 58.84, d: 7.53, sd: 24.5, clearSd: 23.85, medium: 1 },
    { label: "2", R: 205.26, d: 0.27, sd: 24.5, clearSd: 23.5 },
    { label: "3", R: 46.525, d: 8.21, sd: 23.5, clearSd: 22.8, medium: 2 },
    { label: "4", R: 191.57, d: 5.47, sd: 23.5, clearSd: 21.75 },
    { label: "5", R: 396.83, d: 6.16, sd: 19.975, clearSd: 19.3, medium: 3 },
    { label: "6", R: -260, d: 4.105, sd: 19.975, medium: 4 },
    { label: "7", R: 30.5, d: 7, sd: 16.2, clearSd: 15.7 },
    { label: "STO", R: "flat", d: 19 },
    { label: "8", R: 157.36, d: 6.16, sd: 14, clearSd: 13.3, medium: 5 },
    { label: "9", R: -348.93, d: 68.1643, sd: 14, clearSd: 12.75 },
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

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 12 },

  doublets: [{ text: "C1", fromSurface: "5", toSurface: "7" }],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
