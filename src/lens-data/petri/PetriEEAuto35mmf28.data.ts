import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri EE Auto 35mm f/2.8, the short 35 mm wide angle for the Petri FT EE.
 * Petri's optical data sheet for three wide angles, middle table headed "F No 2.8, f = 35 mm", undated, kept by a
 * former Petri engineer. Radii, spacings, clear diameters, glass diameters and glass names are the sheet's own, in
 * millimeters.
 * The sheet gives glass names without indices. The nd and νd values come from Ohara's catalog. They give a focal length
 * of 36.0184 mm, a back focus of 37.3751 mm and a front focus of 4.1793 mm, against the printed 36.018, 37.375 and
 * 4.179 mm. BK7 takes the Japanese index 1.51633. The usual 1.5168 misses the printed back focus.
 * Flints of that time contained lead, so SF5 and LF6 use the dispersion curves of Ohara's discontinued leaded glasses
 * PBM25 and PBL26.
 * The iris position is inferred. The sheet does not mark it. A section of this lens redrawn from the sheet on Marco
 * Kröger's site puts it 3.1 mm behind surface 4.
 * The sheet draws every curve out to the glass edge, so each semi-diameter is half the printed glass diameter, and the
 * clear radius at each air-facing surface is half the printed clear diameter. Surfaces 2 and 4 end at a bevel, at radii
 * measured on the sheet's section. The cemented face opens to the glass edge (Ø15.7), because a glass-to-glass face
 * cannot stop light. Surfaces 6 and 7 would touch before the glass edge. The curve of surface 6 stops at 7.35 mm and a
 * flat land carries it to the edge.
 * The printed clear diameters of surfaces 3 to 9 pass an axial beam of about f/2.9.
 * The whole lens is assumed to move for focusing. Its travel to Petri's 2 ft (0.6 m) minimum distance is calculated.
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-ee-auto-35mm-f28",
  maker: "Petri",
  name: "PETRI EE AUTO 35mm f/2.8",
  subtitle: "Petri factory data sheet, F No 2.8, f = 35 mm; f 36.018 mm, back focus 37.375 mm",
  visible: true,

  catalog: {
    lensMounts: ["petri-breech-lock"],
    imageFormat: "135-full-frame",
    specs: ["6 ELEMENTS / 5 GROUPS", "DESIGN f = 36.02 mm", "ALL SPHERICAL"],
    elementCount: 6,
    groupCount: 5,
    focalLengthMm: { marketing: 35, design: 36.018 },
    fNumber: { marketing: 2.8, design: 2.8 },
    closeFocusM: { marketing: 0.6 },
  },

  source: { issuer: "Petri Camera Co., Inc.", sdSource: "source-table" },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.51633,
      vd: 64.1,
      focalLengthMm: -67.91,
      glass: "BK7 (catalog row S-BSL7, Ohara)",
      role: "Diverging front meniscus that gives the long back focus a reflex camera needs.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.717,
      vd: 47.9,
      focalLengthMm: 25.63,
      glass: "LaF3 (catalog row S-LAM3, Ohara)",
      role: "Thick converging element ahead of the iris, with most of the positive power of the front half.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.6727,
      vd: 32.1,
      focalLengthMm: -16.18,
      glass: "SF5 (catalog row PBM25, Ohara)",
      role: "Strong flint negative behind the iris that corrects color and flattens the field.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.56732,
      vd: 42.8,
      focalLengthMm: -42.09,
      glass: "LF6 (catalog row PBL26, Ohara)",
      role: "Thin light-flint front member of the cemented pair.",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.713,
      vd: 53.9,
      focalLengthMm: 16.52,
      glass: "LaK8 (catalog row S-LAL8, Ohara)",
      role: "High-index crown that gives the cemented pair its positive power.",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.63854,
      vd: 55.4,
      focalLengthMm: 84.86,
      glass: "SK18 (catalog row S-BSM18, Ohara)",
      role: "Weak rear positive that shares the final convergence with the cemented pair.",
    },
  ],

  surfaces: [
    { label: "1", R: 39.79, d: 2.06, sd: 16, clearSd: 15, medium: 1 },
    { label: "2", R: 18.31, d: 18.66, sd: 14.05, clearSd: 13 },
    { label: "3", R: 21.73, d: 5.79, sd: 8.75, clearSd: 8.05, medium: 2 },
    { label: "4", R: -105.9, d: 3.1, sd: 7.85, clearSd: 7.6 },
    { label: "STO", R: "flat", d: 2.04 },
    { label: "5", R: -24.11, d: 2.86, sd: 7.875, clearSd: 6.55, medium: 3 },
    { label: "6", R: 20.79, d: 1.247, sd: 7.35, clearSd: 6.4, rimExtensionSd: 7.875 },
    { label: "7", R: 116.2, d: 0.93, sd: 7.875, clearSd: 6.5, medium: 4 },
    { label: "8", R: 19.75, d: 4.11, sd: 7.85, medium: 5 },
    { label: "9", R: -26.67, d: 0.1, sd: 7.85, clearSd: 6.8 },
    { label: "10", R: -67.66, d: 2.37, sd: 7.875, clearSd: 7.05, medium: 6 },
    { label: "11", R: -30.5, sd: 7.875, clearSd: 7.25 },
  ],

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 0.6,
    keyframes: [0, 0.365, 0.698, 1],
    description:
      "The whole lens moves forward to focus (assumed). The factory sheet prints the infinity setting only; the travel to Petri's 2 ft (0.6 m) minimum distance is calculated.",
  },

  gaps: { "11": { label: "BF", values: [[37.375, 38.2076, 39.0531, 39.9056]] } },

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16 },

  doublets: [{ text: "C1", fromSurface: "7", toSurface: "9" }],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
