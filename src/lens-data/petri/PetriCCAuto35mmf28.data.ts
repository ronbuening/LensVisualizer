import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri C.C. Auto 35mm f/2.8, the long 35 mm wide angle with automatic diaphragm.
 * Petri's optical data sheet for three wide angles, left table headed "F No 2.8, f = 35 mm", undated, kept by a former
 * Petri engineer. Radii, spacings, clear diameters, glass diameters and glass names are the sheet's own, in
 * millimeters.
 * The sheet gives glass names without indices. The nd and νd values come from Ohara's catalog. They give a focal length
 * of 35.8600 mm, a back focus of 38.1427 mm and a front focus of -7.3318 mm, against the printed 35.8632, 38.1484 and
 * -7.3318 mm. The differences lie within the rounding of the printed values. The image gap at infinity is
 * the printed back focus.
 * Flints of that time contained lead, so F5 and SF2 use the dispersion curves of leaded glasses, Schott's F5 and Ohara's
 * discontinued PBM22. BaF10 uses the curve of Hoya's discontinued BAF10.
 * The iris position is inferred. The sheet does not mark it. A section of this lens redrawn from the sheet on Marco
 * Kröger's site puts it 2.13 mm behind surface 6.
 * The sheet draws every curve out to the glass edge, so each semi-diameter is half the printed glass diameter, and the
 * clear radius at each air-facing surface is half the printed clear diameter. Surfaces 2 and 6 end at a bevel, at radii
 * measured on the sheet's section. The cemented face opens to the glass edge (Ø16.95), because a glass-to-glass face
 * cannot stop light.
 * The whole lens is assumed to move for focusing. Its travel to Petri's 2 ft (0.6 m) minimum distance is calculated.
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto-35mm-f28",
  maker: "Petri",
  name: "PETRI C.C. AUTO 35mm f/2.8",
  subtitle: "Petri factory data sheet, F No 2.8, f = 35 mm; f 35.8632 mm, back focus 38.1484 mm",
  visible: true,

  catalog: {
    lensMounts: ["petri-breech-lock"],
    imageFormat: "135-full-frame",
    specs: ["6 ELEMENTS / 5 GROUPS", "DESIGN f = 35.86 mm", "ALL SPHERICAL"],
    elementCount: 6,
    groupCount: 5,
    focalLengthMm: { marketing: 35, design: 35.8632 },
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
      nd: 1.62041,
      vd: 60.3,
      focalLengthMm: -93.81,
      glass: "SK16 (catalog row S-BSM16, Ohara)",
      role: "Large diverging front meniscus, set far ahead of the other elements to lengthen the back focus.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.67003,
      vd: 47.2,
      focalLengthMm: 57.58,
      glass: "BaF10 (catalog row BAF10, Hoya)",
      role: "First of two positives that converge the beam ahead of the iris.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.65844,
      vd: 50.9,
      focalLengthMm: 53.83,
      glass: "SSK5 (catalog row S-BSM25, Ohara)",
      role: "Second positive ahead of the iris.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.60342,
      vd: 38.0,
      focalLengthMm: -19.92,
      glass: "F5 (catalog row F5, Schott)",
      role: "Flint negative behind the iris that corrects color and flattens the field.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 1.64769,
      vd: 33.8,
      focalLengthMm: -28.76,
      glass: "SF2 (catalog row PBM22, Ohara)",
      role: "Thin flint front member of the cemented rear pair.",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.6935,
      vd: 53.2,
      focalLengthMm: 14.54,
      glass: "LaK13 (catalog row S-LAL13, Ohara)",
      role: "High-index crown that gives the rear pair its positive power.",
      cemented: "C1",
    },
  ],

  surfaces: [
    { label: "1", R: 73.746, d: 2.269, sd: 20, clearSd: 19, medium: 1 },
    { label: "2", R: 32.146, d: 34.037, sd: 17.5, clearSd: 16.2 },
    { label: "3", R: 40.617, d: 3.404, sd: 9.25, clearSd: 8.75, medium: 2 },
    { label: "4", R: -742.642, d: 0.113, sd: 9.25, clearSd: 8.55 },
    { label: "5", R: 27.642, d: 4.916, sd: 9.25, clearSd: 8.5, medium: 3 },
    { label: "6", R: 116.745, d: 2.13, sd: 8.1, clearSd: 7.85 },
    { label: "STO", R: "flat", d: 2.03 },
    { label: "7", R: -35.058, d: 2.647, sd: 8.5, clearSd: 7.3, medium: 4 },
    { label: "8", R: 18.813, d: 2.912, sd: 8.5, clearSd: 6.8 },
    { label: "9", R: 173.965, d: 0.9455, sd: 8.5, clearSd: 6.9, medium: 5 },
    { label: "10", R: 16.791, d: 5.295, sd: 8.475, medium: 6 },
    { label: "11", R: -21.972, sd: 8.475, clearSd: 7.5 },
  ],

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane. The printed back focus is kept; the calculated paraxial focus lies 0.006 mm ahead of it.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 0.6,
    keyframes: [0, 0.367, 0.699, 1],
    description:
      "The whole lens moves forward to focus (assumed). The factory sheet prints the infinity setting only; the travel to Petri's 2 ft (0.6 m) minimum distance is calculated.",
  },

  gaps: { "11": { label: "BF", values: [[38.1484, 38.9821, 39.829, 40.6901]] } },

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  doublets: [{ text: "C1", fromSurface: "9", toSurface: "11" }],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
