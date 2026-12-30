import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri C.C. Auto 28mm f/3.5, wide-angle lens of seven single elements for Petri single-lens reflex cameras.
 * Petri's optical data sheet for three wide angles, right table headed "F No 3.5, f = 28 mm", undated, kept by a former
 * Petri engineer. Radii, spacings, clear diameters, glass diameters and glass names are the sheet's own, in
 * millimeters.
 * The sheet gives glass names without indices. The nd and νd values come from Ohara's catalog. They give a focal length
 * of 28.7908 mm, a back focus of 38.3273 mm and a front focus of -10.5168 mm, against the printed 28.8, 38.3396 and
 * -10.5098 mm. R14 = -78.68 in place of the printed -78.58 would close all three to 0.0001 mm. Nothing else shows that
 * the printed radius is wrong, so it stands, and the difference is recorded as an unresolved erratum. The image gap at
 * infinity is the printed back focus.
 * Flints of that time contained lead, so SF5 uses the dispersion curve of Ohara's discontinued leaded PBM25.
 * The iris position is inferred. The sheet does not mark it. JP S44-23393 B, Petri's patent for a close sibling of this
 * design, places the iris between elements 2 and 3, and its Figure 2 draws it 0.95 mm ahead of element 3.
 * The sheet draws every curve out to the glass edge, so each semi-diameter is half the printed glass diameter, and the
 * clear radius at every surface is half the printed clear diameter. Surface 4 ends at a bevel, at a radius measured on
 * the sheet's section.
 * The whole lens is assumed to move for focusing. Its travel to Petri's 2 ft (0.6 m) minimum distance is calculated.
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto-28mm-f35",
  maker: "Petri",
  name: "PETRI C.C. AUTO 28mm f/3.5",
  subtitle: "Petri factory data sheet, F No 3.5, f = 28 mm; f 28.8 mm, back focus 38.3396 mm",
  visible: true,

  catalog: {
    lensMounts: ["petri-breech-lock"],
    imageFormat: "135-full-frame",
    specs: ["7 ELEMENTS / 7 GROUPS", "DESIGN f = 28.8 mm", "ALL SPHERICAL"],
    elementCount: 7,
    groupCount: 7,
    focalLengthMm: { marketing: 28, design: 28.8 },
    fNumber: { marketing: 3.5, design: 3.5 },
    closeFocusM: { marketing: 0.6 },
  },

  source: {
    sdSource: "source-table",
    issuer: "Petri Camera Co., Inc.",
    errata: [
      {
        status: "unresolved",
        note: "The printed table gives f 28.791, back focus 38.327 and front focus -10.517 mm. The sheet prints 28.8, 38.3396 and -10.5098. R14 = -78.68 instead of the printed -78.58 would close all three.",
      },
    ],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Plano-Convex Positive",
      nd: 1.6727,
      vd: 32.1,
      focalLengthMm: 132.66,
      glass: "SF5 (catalog row PBM25, Ohara)",
      role: "Weak flint positive at the front that offsets part of the distortion and lateral color of the meniscus behind it.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.62041,
      vd: 60.3,
      focalLengthMm: -38.67,
      glass: "SK16 (catalog row S-BSM16, Ohara)",
      role: "Strong diverging meniscus that gives the long back focus.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.65844,
      vd: 50.9,
      focalLengthMm: 31.38,
      glass: "SSK5 (catalog row S-BSM25, Ohara)",
      role: "First converging element behind the iris.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.60311,
      vd: 60.6,
      focalLengthMm: 457.36,
      glass: "SK14 (catalog row S-BSM14, Ohara)",
      role: "Almost powerless meniscus; its bending helps to control the coma caused by the forward iris.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.6727,
      vd: 32.1,
      focalLengthMm: -16.9,
      glass: "SF5 (catalog row PBM25, Ohara)",
      role: "Flint negative that corrects color and flattens the field.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.6583,
      vd: 57.3,
      focalLengthMm: 26.13,
      glass: "LaK11 (catalog row S-LAL11, Ohara)",
      role: "Strong crown meniscus with its steep face toward the film.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.51633,
      vd: 64.1,
      focalLengthMm: 65.84,
      glass: "BK7 (catalog row S-BSL7, Ohara)",
      role: "Large rear positive that bends the corner beams toward the film.",
    },
  ],

  surfaces: [
    { label: "1", R: 89.24, d: 5, sd: 20.7, clearSd: 20, medium: 1 },
    { label: "2", R: "flat", d: 0.2, sd: 20.7, clearSd: 18.75 },
    { label: "3", R: 77.41, d: 1.6, sd: 17.5, clearSd: 16.65, medium: 2 },
    { label: "4", R: 18.17, d: 27.79, sd: 14.2, clearSd: 13.2 },
    { label: "STO", R: "flat", d: 0.95 },
    { label: "5", R: 20.07, d: 2.57, sd: 7, clearSd: 6.15, medium: 3 },
    { label: "6", R: 663.1, d: 0.8, sd: 7, clearSd: 6.05 },
    { label: "7", R: 28.75, d: 2.06, sd: 7, clearSd: 5.85, medium: 4 },
    { label: "8", R: 31.23, d: 2.67, sd: 7, clearSd: 5.6 },
    { label: "9", R: -19.48, d: 1, sd: 7, clearSd: 5.4, medium: 5 },
    { label: "10", R: 27.87, d: 1.54, sd: 7, clearSd: 5.4 },
    { label: "11", R: -154.2, d: 3.6, sd: 8, clearSd: 6.3, medium: 6 },
    { label: "12", R: -15.62, d: 0.1, sd: 8, clearSd: 7.3 },
    { label: "13", R: 59, d: 3.5, sd: 10, clearSd: 8.6, medium: 7 },
    { label: "14", R: -78.58, sd: 10, clearSd: 9.25 },
  ],

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane. The printed back focus is kept; the calculated paraxial focus lies 0.012 mm ahead of it.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 0.6,
    keyframes: [0, 0.532, 1],
    description:
      "The whole lens moves forward to focus (assumed). The factory sheet prints the infinity setting only; the travel to Petri's 2 ft (0.6 m) minimum distance is calculated.",
  },

  gaps: { "14": { label: "BF", values: [[38.3396, 39.1322, 39.9423]] } },

  aperture: { nominalFNumber: 3.5, fStops: [3.5, 4, 5.6, 8, 11, 16], maxFNumber: 16 },

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
