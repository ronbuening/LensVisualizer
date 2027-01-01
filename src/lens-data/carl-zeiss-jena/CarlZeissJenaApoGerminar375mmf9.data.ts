import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Carl Zeiss Jena Apo-Germinar 375mm f/9, a process lens of the first six-element series.
 * Source: DD 24 255 (Harry Zöllner and Fritz Disep), Example 2 and Fig. 2.
 *
 * The patent prints the example at f = 100. Every radius, thickness and air space here is the printed value times 3.75;
 * indices and Abbe numbers are unchanged. The paraxial focal length is 375.16 mm.
 *
 * The iris position is printed: the middle of the central air space, b1 = b2 = 0.665 at f = 100. The iris diameter is
 * derived from f/9.
 *
 * The one modeled state is 1:1 reproduction, the scale for which Arne Cröll says the Apo-Germinars were optimized. The
 * patent prints no object distance, back focus or magnification. The object and image distances, 723.436 mm from the
 * outer vertices, are calculated for 1:1.
 *
 * The clear radii are read from the 9/375 section on Zeiss Jena's own optical data sheet, reproduced by Marco Kröger.
 * Surfaces 4 and 9 read 18.1 mm and stand at 18.4 mm so that the f/9 axial beam passes; the difference is within the
 * reading error.
 *
 * Image circle: Cröll, table 6a, calculated for 1:1 and f/22. Aperture range f/9 to f/256: Marco Cavina.
 */
const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-jena-apo-germinar-375mm-f9",
  maker: "Carl Zeiss Jena",
  name: "CARL ZEISS JENA APO-GERMINAR 375mm f/9",
  subtitle: "DD 24 255, Example 2 — Zöllner, Disep",
  visible: true,

  catalog: {
    lensMounts: ["large-format-lens-board"],
    imageCircleMm: 621,
    specs: ["6 ELEMENTS / 6 GROUPS", "ALL SPHERICAL", "PROCESS LENS, 1:1 REPRODUCTION"],
    elementCount: 6,
    groupCount: 6,
    focalLengthMm: { marketing: 375, design: 375 },
    fNumber: { marketing: 9, design: 9 },
  },

  source: {
    patentNumber: "DD 24 255",
    example: { label: "Example 2", id: "2" },
    patentYear: 1962,
    authors: ["Harry Zöllner", "Fritz Disep"],
    assignees: [],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.62146,
      vd: 57.4,
      focalLengthMm: 84.44,
      glass: "Unmatched (nd 1.62146 / νd 57.4)",
      role: "Dense-crown positive that supplies most of the power of the front half.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.5496,
      vd: 50.0,
      focalLengthMm: -79.1,
      glass: "Unmatched (nd 1.5496 / νd 50.0)",
      apd: "inferred",
      apdNote:
        "The patent asks for short flint in at least one pair of lenses, and Kröger's history places it in the negative elements. No partial dispersion is printed.",
      role: "Short-flint negative that corrects the color of L1 across a thin air space.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Plano-Convex Positive",
      nd: 1.49715,
      vd: 66.9,
      focalLengthMm: 967.46,
      glass: "Unmatched (nd 1.49715 / νd 66.9)",
      role: "Weak low-index positive with its plane face toward the iris.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Plano-Convex Positive",
      nd: 1.49715,
      vd: 66.9,
      focalLengthMm: 967.46,
      glass: "Unmatched (nd 1.49715 / νd 66.9)",
      role: "Mirror image of L3 behind the iris.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.5496,
      vd: 50.0,
      focalLengthMm: -79.1,
      glass: "Unmatched (nd 1.5496 / νd 50.0)",
      apd: "inferred",
      apdNote:
        "The patent asks for short flint in at least one pair of lenses, and Kröger's history places it in the negative elements. No partial dispersion is printed.",
      role: "Mirror image of L2; corrects the color of L6.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.62146,
      vd: 57.4,
      focalLengthMm: 84.44,
      glass: "Unmatched (nd 1.62146 / νd 57.4)",
      role: "Mirror image of L1; supplies most of the power of the rear half.",
    },
  ],

  surfaces: [
    { label: "1", R: 76.95, d: 12.9375, sd: 22, medium: 1 },
    { label: "2", R: -154.3875, d: 0.34875, sd: 20 },
    { label: "3", R: -143.775, d: 8.1375, sd: 23.4, medium: 2 },
    { label: "4", R: 63.5625, d: 3, sd: 18.4 },
    { label: "5", R: 480.975, d: 5.325, sd: 25, medium: 3 },
    { label: "6", R: "flat", d: 2.49375, sd: 22.6 },
    { label: "STO", R: "flat", d: 2.49375 },
    { label: "7", R: "flat", d: 5.325, sd: 22.6, medium: 4 },
    { label: "8", R: -480.975, d: 3, sd: 25 },
    { label: "9", R: -63.5625, d: 8.1375, sd: 18.4, medium: 5 },
    { label: "10", R: 143.775, d: 0.34875, sd: 23.4 },
    { label: "11", R: 154.3875, d: 12.9375, sd: 20, medium: 6 },
    { label: "12", R: -76.95, d: 723.436, sd: 22 },
  ],

  sensorStack: {
    source: "none",
    note: "This finite-conjugate reproduction lens has no sensor assembly in the source.",
  },

  focus: {
    closeFocusM: 1.511357,
    range: { kind: "fixed" },
    description:
      "One fixed state, 1:1 reproduction. The patent prints no object distance, so the object and image distances are calculated for 1:1.",
  },

  aperture: { nominalFNumber: 9, fStops: [9, 11, 16, 22, 32, 45, 64, 90, 128, 180, 256], maxFNumber: 256 },

  layout: { scFill: 0.72, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
