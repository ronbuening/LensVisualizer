import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP S25-3066 B, sole example (filed 1948-11-04, published 1950-09-30), printed for f = 100 mm.
 * Every radius and thickness is scaled x0.75. At that scale 13 of the 17 printed lengths return to one-decimal or
 * half-millimetre values (R 44.5 / 94 / 154 / -900 / 17.6 / -90, d 2.3 / 0.2 / 5 / 1.5 / 1.5 / 7.5 / 1.2).
 * The table prints no back focus; the last gap is the computed paraxial back focus (75.6694 mm at f = 100).
 * The iris is not drawn or listed. S6 + 5.0 mm is the position that best repeats the patent's Fig. 3 and Fig. 4 curves.
 * Clear radii are measured on Fig. 1 at the scale of its curvatures; S6 and S7 are 0.4 mm wider to pass the f/2.8 axial beam.
 * The text names 5893 A, but all three glass pairs are the d-line catalog values.
 */
const LENS_DATA = {
  schema: 2,
  key: "olympus-chrome-six-ii-zuiko-75mm-f28",
  maker: "Olympus",
  name: "OLYMPUS ZUIKO 75mm f/2.8 (Olympus Chrome Six II)",
  subtitle: "JP S25-3066 B, Sole Example — probable production match",
  visible: true,

  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "6x6",
    specs: ["5 ELEMENTS / 4 GROUPS", "f = 74.97 mm", "F/2.8", "2ω = 54°", "ALL SPHERICAL"],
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
    sdSource: "figure-measured",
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
      role: "Front positive meniscus, convex to the object.",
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
      role: "Second positive meniscus, the strongest front collector.",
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
      role: "Flint negative with its strong hollow surface facing the iris.",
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
      role: "Low-index negative front member of the cemented rear pair.",
      cemented: "D1",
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
      role: "Thick rear positive of the cemented pair.",
      cemented: "D1",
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
    { label: "8", R: 25.3875, d: 9.975, sd: 12.56, medium: 5 },
    { label: "9", R: -42.0375, d: 56.752038, sd: 12.67 },
  ],

  focus: {
    closeFocusM: 1e15,
    description: "Infinity only. The patent prints no close-focus spacing and does not say which elements move for focusing.",
  },

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  projection: { kind: "rectilinear", fullFieldDeg: 54 },

  doublets: [{ text: "D1", fromSurface: "7", toSurface: "9" }],

  layout: { scFill: 0.55, yScFill: 0.45 },
} satisfies LensDataV2Input;

export default LENS_DATA;
