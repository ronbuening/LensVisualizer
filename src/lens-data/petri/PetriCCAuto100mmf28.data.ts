import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri C.C. Auto 100mm f/2.8, short telephoto lens for Petri single-lens reflex cameras.
 * Petri's optical data sheet headed "F No 2.8, f = 100 mm", undated, kept by a former Petri engineer.
 * Radii, spacings, clear diameters, glass diameters and glass names are the sheet's own, in millimeters.
 * The sheet gives glass names without indices. The nd and νd values are those of Sumita's catalog. JP S46-6144 B
 * prints the same ones for Example 2, this design at a focal length of 1. They give a focal length of 99.9527 mm,
 * a back focus of 52.1755 mm and a front focus of 105.5820 mm, against the printed 99.953, 52.176 and 105.582 mm.
 * SF18 and SF3 take their dispersion curves from discontinued leaded glasses, PBH18 (Ohara) and FD3 (Hoya). These
 * follow the g line plotted in the patent more closely than today's lead-free glasses do.
 * The iris position is inferred. The entrance pupil printed for Example 1 of the patent places the stop 0.0332 of the
 * focal length behind surface 8, and the aberration sums printed for Example 2 agree. That is 3.32 mm here.
 * Every curve runs out to the glass edge, as the sheet draws it, at half the printed glass diameter.
 * Clear radii are half the printed clear diameters, which pass an axial beam of f/2.9. Surface 8 ends at Ø21.9, read
 * from the sheet's section, where a bevel begins.
 * The sheet gives the infinity setting only. The model assumes that the whole lens moves to focus, and its travel to
 * Petri's 4 ft minimum distance is calculated.
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto-100mm-f28",
  maker: "Petri",
  name: "PETRI C.C. AUTO 100mm f/2.8",
  subtitle: "Petri factory data sheet, F No 2.8, f = 100 mm; f 99.953 mm, back focus 52.176 mm",
  visible: true,

  catalog: {
    lensMounts: ["petri-breech-lock"],
    imageFormat: "135-full-frame",
    specs: ["5 ELEMENTS / 5 GROUPS", "DESIGN f = 99.95 mm", "DESIGN F/2.9", "ALL SPHERICAL"],
    elementCount: 5,
    groupCount: 5,
    focalLengthMm: { marketing: 100, design: 99.953 },
    fNumber: { marketing: 2.8, design: 2.9 },
    closeFocusM: { marketing: 1.2 },
  },

  source: { issuer: "Petri Camera Co., Inc.", sdSource: "source-table" },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.58913,
      vd: 61.2,
      focalLengthMm: 75.39,
      glass: "SK5 (catalog row SK5, Sumita)",
      role: "Collects the axial beam and begins to converge it.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.58913,
      vd: 61.2,
      focalLengthMm: 151.21,
      glass: "SK5 (catalog row SK5, Sumita)",
      role: "First of two identical crown menisci that share the work of one more strongly curved lens.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.58913,
      vd: 61.2,
      focalLengthMm: 151.21,
      glass: "SK5 (catalog row SK5, Sumita)",
      role: "Second of the two identical crown menisci.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.72151,
      vd: 29.3,
      focalLengthMm: -29.15,
      glass: "SF18 (catalog row PBH18, Ohara)",
      role: "Dense flint with a deep concave rear face, the only negative element. It corrects color and field curvature and shortens the lens.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.74,
      vd: 28.2,
      focalLengthMm: 97.7,
      glass: "SF3 (catalog row FD3, Hoya)",
      role: "Weak flint positive far behind the iris. The long air space ahead of it serves to correct distortion.",
    },
  ],

  surfaces: [
    { label: "1", R: 32.23, d: 5.55, sd: 17.85, clearSd: 17.25, medium: 1 },
    { label: "2", R: 110, d: 0.07, sd: 17.85, clearSd: 16.85 },
    { label: "3", R: 36.65, d: 3.57, sd: 17, clearSd: 16.2, medium: 2 },
    { label: "4", R: 60.02, d: 0.07, sd: 17, clearSd: 15.5 },
    { label: "5", R: 36.65, d: 3.57, sd: 17, clearSd: 15.05, medium: 3 },
    { label: "6", R: 60.02, d: 5.42, sd: 17, clearSd: 14.15 },
    { label: "7", R: 369.45, d: 1.78, sd: 13, clearSd: 12.1, medium: 4 },
    { label: "8", R: 19.86, d: 3.32, sd: 10.95, clearSd: 10.7 },
    { label: "STO", R: "flat", d: 15.84 },
    { label: "9", R: 71.02, d: 3.11, sd: 12, clearSd: 11, medium: 5 },
    { label: "10", R: 3953.5, sd: 12, clearSd: 11 },
  ],

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1.2,
    keyframes: [0, 0.193, 0.375, 0.546, 0.707, 0.858, 1],
    description:
      "The factory sheet gives only the infinity setting. The model assumes that the whole lens moves forward. Its travel to 1.2 m is calculated.",
  },

  gaps: {
    "10": { label: "BF", values: [[52.176, 53.8367, 55.51, 57.1895, 58.8786, 60.5704, 62.269]] },
  },

  aperture: { nominalFNumber: 2.9, fStops: [2.9, 4, 5.6, 8, 11, 16], maxFNumber: 16 },

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
