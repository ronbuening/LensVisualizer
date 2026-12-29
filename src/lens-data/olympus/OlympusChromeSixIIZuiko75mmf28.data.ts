import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP S25-3066 B (Saburo Yanagawa, Olympus Optical Co., Ltd.), sole example: a five-element, four-group f/2.8 objective,
 * filed 4 November 1948 and published 30 September 1950.
 * Product: probable match with the first, five-element version of the Zuiko 7.5cm f/2.8 of the Olympus Chrome Six II
 * (1948). No section drawing of that lens and no source tying the patent to it were found. About the time of the Chrome
 * Six III the lens is said to have changed to four elements in three groups; this file does not describe that version.
 * Scale: the patent prints the design for f = 100 mm. Every printed radius and thickness is multiplied by 0.75. At
 * 75 mm, 13 of the 17 printed lengths return to values with one decimal, within the rounding of the printed values:
 * R 44.5, 94, 154, -900, 17.6 and -90; d 2.3, 0.2, 5.0, 1.5, 1.5, 7.5 and 1.2.
 * Printed: nine radii, eight thicknesses, five indices, five Abbe numbers, f = 100 mm, 1:2.8 and the 54 degree field.
 * Image plane: no back focus is printed. The last gap is the calculated paraxial back focus, 56.752 mm.
 * Iris: neither listed nor drawn. It stands 5.0 mm behind S6, two thirds of the way across the 7.5 mm air space, where
 * the calculated astigmatism and distortion come closest to Figs. 3 and 4. Its radius follows from f/2.8.
 * Clear radii: none are printed. They are measured on Fig. 1 at the scale of its drawn curvatures. S6 (10.17 mm in the
 * figure) and S7 (10.23 mm) are widened to 10.65 and 10.57 mm so that the axial f/2.8 beam passes.
 * Spectral line: the text gives the indices for 5893 A in one place and for the d line in two others. The printed
 * values are d-line catalog values, so the d line is used.
 * Focus: infinity only. The patent prints no near spacing and does not say what moves.
 */
const LENS_DATA = {
  schema: 2,
  key: "olympus-chrome-six-ii-zuiko-75mm-f28",
  maker: "Olympus",
  name: "OLYMPUS ZUIKO 75mm f/2.8 (Olympus Chrome Six II)",
  subtitle: "JP S25-3066 B, sole example — Olympus / Yanagawa",
  visible: true,

  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "6x6",
    specs: ["5 ELEMENTS / 4 GROUPS", "ALL SPHERICAL", "PATENT f = 100 SCALED × 0.75", "54° FIELD"],
    elementCount: 5,
    groupCount: 4,
    focalLengthMm: { marketing: 75, design: 75 },
    fNumber: { marketing: 2.8, design: 2.8 },
  },

  source: {
    patentNumber: "JP S25-3066 B",
    example: { label: "Sole example", id: null },
    patentYear: 1950,
    authors: ["Saburo Yanagawa"],
    assignees: ["Olympus Optical Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.6228,
      vd: 56.9,
      focalLengthMm: 133.2949,
      glass: "N-SK10 (SCHOTT)",
      role: "Weak front collector, convex to the object; it takes part of the bending off L2.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.6228,
      vd: 56.9,
      focalLengthMm: 40.5189,
      glass: "N-SK10 (SCHOTT)",
      role: "Main positive element of the front half, convex to the object.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.62,
      vd: 36.3,
      focalLengthMm: -27.8291,
      glass: "F2 (SCHOTT)",
      role: "Flint negative with its strong hollow face toward the iris; it corrects the front pair's spherical aberration and color and lowers the Petzval sum.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.5145,
      vd: 54.7,
      focalLengthMm: -38.3519,
      glass: "KF3 (SUMITA)",
      role: "Low-index negative member of the cemented rear pair; the index step to L5 makes the cemented face converging.",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.6228,
      vd: 56.9,
      focalLengthMm: 26.9447,
      glass: "N-SK10 (SCHOTT)",
      role: "Thick high-index positive member of the cemented rear pair; it supplies the rear half's power.",
      cemented: "C1",
    },
  ],

  surfaces: [
    { label: "1", R: 44.4975, d: 2.3025, sd: 14.91, medium: 1 },
    { label: "2", R: 93.9975, d: 0.2025, sd: 14.91 },
    { label: "3", R: 21.9525, d: 5.0025, sd: 14.14, medium: 2 },
    { label: "4", R: 153.9975, d: 1.5, sd: 14.14 },
    { label: "5", R: -900, d: 1.5, sd: 13.47, medium: 3 },
    { label: "6", R: 17.6025, d: 5, sd: 10.65 },
    { label: "STO", R: "flat", d: 2.5 },
    { label: "7", R: -90, d: 1.2, sd: 10.57, medium: 4 },
    { label: "8", R: 25.3875, d: 9.975, sd: 12.6, medium: 5 },
    { label: "9", R: -42.0375, d: 56.752, sd: 12.6 },
  ],

  sensorStack: {
    source: "none",
    note: "This fixed lens forms its image on film. The prescription has no sensor stack. The patent prints no back focus, so the final air gap is the calculated paraxial distance.",
    comparisonAir: true,
  },
  focus: {
    closeFocusM: 1e15,
    description:
      "Infinity focus only. The patent prints no close-focus spacing and does not say which elements move. The camera focuses by turning the front cell of the lens; that movement is not modeled.",
  },

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16] },

  projection: { kind: "rectilinear", fullFieldDeg: 54 },

  doublets: [{ text: "C1", fromSurface: "7", toSurface: "9" }],

  layout: { scFill: 0.55, yScFill: 0.45 },
} satisfies LensDataV2Input;

export default LENS_DATA;
