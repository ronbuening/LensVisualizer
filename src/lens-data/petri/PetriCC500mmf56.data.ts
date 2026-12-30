import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri C.C. 500mm f/5.6, preset long-focus lens for Petri single-lens reflex cameras.
 * Petri's optical data sheet headed "F No 5.6, f = 500 mm", undated, kept by a former Petri engineer.
 * Radii, spacings, clear diameters, glass diameters and glass names are the sheet's own, in millimeters.
 * The sheet gives glass names without indices. The nd and νd values are catalog values, from Ohara for BK7 and from
 * Schott for F5. They give a focal length of 500.002 mm, a back focus of 440.780 mm and a front focus of 458.109 mm,
 * against the printed 500.00, 440.78 and 458.13 mm. BK7 takes the Japanese index 1.51633. The usual 1.5168 misses the
 * printed values by about 1.1 mm. Schott's F5 is a leaded flint, the kind the sheet's name stands for. Lead-free glasses
 * with the same nd and νd focus violet light differently.
 * The sheet draws the curves out to the glass edge, so sd is half the printed glass diameter and clearSd is half the
 * printed clear diameter. The 88.4 mm front opening passes an axial beam of f/5.66.
 * The sheet shows no iris. Its position 180 mm in front of the film is an assumption: a photograph of the lens shows
 * the aperture rings far back on the barrel, and an iris nearer the film than about 169 mm would not cover the frame.
 * The whole lens moves to focus. Its travel to the instruction book's 25 ft minimum distance is calculated.
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-cc-500mm-f56",
  maker: "Petri",
  name: "PETRI C.C. 500mm f/5.6",
  subtitle: "Petri factory data sheet, F No 5.6, f = 500 mm; f 500.00 mm, back focus 440.78 mm",
  visible: true,

  catalog: {
    lensMounts: ["petri-breech-lock"],
    imageFormat: "135-full-frame",
    specs: ["3 ELEMENTS / 3 GROUPS", "ALL SPHERICAL"],
    elementCount: 3,
    groupCount: 3,
    focalLengthMm: { marketing: 500, design: 500 },
    fNumber: { marketing: 5.6, design: 5.6 },
    closeFocusM: { marketing: 7.62 },
  },

  source: { issuer: "Petri Camera Co., Inc.", sdSource: "source-table" },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.51633,
      vd: 64.1,
      focalLengthMm: 348.64,
      glass: "BK7 (catalog row S-BSL7, Ohara)",
      role: "Front crown; it gathers the beam, and its opening limits the axial beam.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.60342,
      vd: 38.0,
      focalLengthMm: -272.4,
      glass: "F5 (catalog row F5, Schott)",
      role: "Flint that offsets the color and spherical aberration of the two crowns.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.51633,
      vd: 64.1,
      focalLengthMm: 379.58,
      glass: "BK7 (catalog row S-BSL7, Ohara)",
      role: "Rear crown; it brings the beam behind the flint to focus.",
    },
  ],

  surfaces: [
    { label: "1", R: 274.54, d: 11.13, sd: 45.85, clearSd: 44.2, medium: 1 },
    { label: "2", R: -515.6, d: 38.44, sd: 45.85, clearSd: 43.9 },
    { label: "3", R: -235.7, d: 7.08, sd: 40.8, clearSd: 39.1, medium: 2 },
    { label: "4", R: 549.28, d: 32.37, sd: 40.8, clearSd: 38.9 },
    { label: "5", R: 689.49, d: 11.13, sd: 41.2, clearSd: 39.45, medium: 3 },
    { label: "6", R: -272.32, d: 260.78, sd: 41.2, clearSd: 39.4 },
    { label: "STO", R: "flat" },
  ],

  gaps: {
    STO: {
      label: "Stop to image",
      values: [[180, 184.1697, 188.3773, 192.585, 196.7873, 201.0171, 205.2316, 209.4654, 213.7151, 217.977]],
    },
  },

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 7.62,
    keyframes: [0, 0.125, 0.247, 0.365, 0.479, 0.59, 0.697, 0.801, 0.902, 1],
    description:
      "The whole lens moves toward the subject. The factory sheet gives only the infinity setting; the 38.0 mm travel to 7.6 m (25 ft) is calculated.",
  },

  aperture: { nominalFNumber: 5.6, fStops: [5.6, 8, 11, 16, 22, 32], maxFNumber: 32 },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
