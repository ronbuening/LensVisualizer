import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri C.C. Auto 135mm f/2.8, telephoto lens with automatic diaphragm for Petri single-lens reflex cameras.
 * Petri's optical data sheet headed "F No 2.8, f = 135 mm", undated, kept by a former Petri engineer.
 * Radii, spacings, clear diameters, glass diameters and glass names are the sheet's own, in millimeters.
 * The sheet gives glass names without indices. The nd and νd values are those of Sumita's catalog. They give a focal
 * length of 134.1033 mm, a back focus of 70.0826 mm and a front focus of 140.6889 mm, against the printed 134.103,
 * 70.083 and 140.689 mm.
 * SF18 and SF3 take their dispersion curves from discontinued leaded glasses, PBH18 (Ohara) and FD3 (Hoya). In the
 * similar 100 mm lens these follow the g line plotted in JP S46-6144 B more closely than today's lead-free glasses do.
 * The iris position is inferred. It stands 4.75 mm behind surface 8, just clear of the rear rim of element 4, as in the
 * similar 100 mm f/2.8. The entrance pupil printed for Example 1 of JP S46-6144 B, a related design, would place it at
 * 4.45 mm.
 * Every curve runs out to the glass edge, as the sheet draws it, at half the printed glass diameter.
 * Clear radii are half the printed clear diameters, which pass an axial beam of f/2.9. Surface 8 ends at Ø30.2, read
 * from the sheet's section, where a bevel begins.
 * The sheet gives the infinity setting only.
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto-135mm-f28",
  maker: "Petri",
  name: "PETRI C.C. AUTO 135mm f/2.8",
  subtitle: "Petri factory data sheet, F No 2.8, f = 135 mm; f 134.103 mm, back focus 70.083 mm",
  visible: true,

  catalog: {
    lensMounts: ["petri-breech-lock"],
    imageFormat: "135-full-frame",
    specs: ["5 ELEMENTS / 5 GROUPS", "DESIGN f = 134.10 mm", "DESIGN F/2.9", "ALL SPHERICAL"],
    elementCount: 5,
    groupCount: 5,
    focalLengthMm: { marketing: 135, design: 134.103 },
    fNumber: { marketing: 2.8, design: 2.9 },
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
      focalLengthMm: 101.77,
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
      focalLengthMm: 204.02,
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
      focalLengthMm: 204.02,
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
      focalLengthMm: -39.21,
      glass: "SF18 (catalog row PBH18, Ohara)",
      role: "Dense flint with a deep concave rear face, the only negative element. It corrects color and field curvature and shortens the lens.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Plano-Convex Positive",
      nd: 1.74,
      vd: 28.2,
      focalLengthMm: 129.38,
      glass: "SF3 (catalog row FD3, Hoya)",
      role: "Weak flint positive far behind the iris. The long air space ahead of it serves to correct distortion.",
    },
  ],

  surfaces: [
    { label: "1", R: 43.51, d: 7.49, sd: 24, clearSd: 23.15, medium: 1 },
    { label: "2", R: 148.5, d: 0.09, sd: 24, clearSd: 22.6 },
    { label: "3", R: 49.21, d: 4.82, sd: 22.25, clearSd: 21.65, medium: 2 },
    { label: "4", R: 80.3, d: 0.09, sd: 22.25, clearSd: 20.8 },
    { label: "5", R: 49.21, d: 4.82, sd: 22.25, clearSd: 20.15, medium: 3 },
    { label: "6", R: 80.3, d: 7.31, sd: 22.25, clearSd: 19 },
    { label: "7", R: 453.1, d: 2.41, sd: 17.2, clearSd: 16.2, medium: 4 },
    { label: "8", R: 26.57, d: 4.75, sd: 15.1, clearSd: 14.3 },
    { label: "STO", R: "flat", d: 21.12 },
    { label: "9", R: 95.74, d: 4.19, sd: 13.5, clearSd: 12.65, medium: 5 },
    { label: "10", R: "flat", d: 70.083, sd: 13.5, clearSd: 12.5 },
  ],

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1e15,
    description:
      "The factory sheet gives only the infinity prescription and no focusing travel, so the model holds all five elements at infinity.",
  },

  aperture: { nominalFNumber: 2.9, fStops: [2.9, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
