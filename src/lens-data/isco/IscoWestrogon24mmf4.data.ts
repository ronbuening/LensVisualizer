import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ISCO Westrogon 24mm f/4, a reversed-telephoto wide-angle for 35 mm single-lens reflex cameras.
 * DE 1,063,826 B, the only numerical example. Every length is the printed value × 0.24 (f = 100 to 24 mm).
 * Printed: 14 radii, 13 spacings, d-line indices and Abbe numbers, f, back focus and 1:4. The printed back focus is kept.
 * The patent places the iris in the space behind L4 without a dimension. The position 0.56 mm behind L4 is measured on
 * the drawing of the US patent of the same family, US 2,878,724 A, and the iris radius follows from f/4.
 * Clear radii are measured on that drawing, with surface 10 checked on the Swiss one. Surfaces 12 to 14 are wider than
 * drawn (5.0 against 4.2 mm, 6.8 against 6.3 mm) so that the beam to the corner of the 24 × 36 mm frame passes.
 * The patent gives the infinity setting only.
 */
const LENS_DATA = {
  schema: 2,
  key: "isco-westrogon-24mm-f4",
  maker: "ISCO",
  name: "ISCO WESTROGON 24mm f/4",
  subtitle: "DE 1,063,826 B, sole example — Isco / Solisch",
  visible: true,

  catalog: {
    imageFormat: "135-full-frame",
    lensMounts: ["exakta", "m42"],
    specs: ["8 ELEMENTS / 6 GROUPS", "ALL SPHERICAL", "82° FIELD"],
    elementCount: 8,
    groupCount: 6,
    focalLengthMm: { marketing: 24, design: 24 },
    fNumber: { marketing: 4, design: 4 },
    closeFocusM: { marketing: 0.5 },
  },

  source: {
    patentNumber: "DE 1,063,826 B",
    example: { label: "Sole example", id: null },
    patentYear: 1959,
    authors: ["Rudolf Solisch"],
    assignees: ["Isco Optische Werke GmbH"],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      diagramLabel: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.4989,
      vd: 65.2,
      indexReference: "d",
      focalLengthMm: -149.51,
      glass: "Unmatched (nd 1.4989 / νd 65.2)",
      role: "Large front meniscus that starts to flatten the steep off-axis beams.",
    },
    {
      id: 2,
      name: "L2",
      diagramLabel: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.6989,
      vd: 30.1,
      indexReference: "d",
      focalLengthMm: 67.92,
      glass: "SF15 (Sumita)",
      role: "Thick flint positive at the front of the second meniscus; offsets part of the color and distortion of the negative front group.",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      diagramLabel: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.5014,
      vd: 56.5,
      indexReference: "d",
      focalLengthMm: -34.37,
      glass: "K10 (Schott)",
      role: "Supplies most of the negative power of the front group.",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      diagramLabel: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.7387,
      vd: 28.2,
      indexReference: "d",
      focalLengthMm: 30.89,
      glass: "Unmatched (nd 1.7387 / νd 28.2)",
      role: "Converges the widened beam just ahead of the iris.",
    },
    {
      id: 5,
      name: "L5",
      diagramLabel: "L5",
      label: "Element 5",
      type: "Plano-Convex Positive",
      nd: 1.4707,
      vd: 67.2,
      indexReference: "d",
      focalLengthMm: 21.72,
      glass: "Unmatched (nd 1.4707 / νd 67.2)",
      role: "Low-index crown at the front of the cemented pair behind the iris.",
      cemented: "C2",
    },
    {
      id: 6,
      name: "L6",
      diagramLabel: "L6",
      label: "Element 6",
      type: "Plano-Concave Negative",
      nd: 1.8069,
      vd: 25.5,
      indexReference: "d",
      focalLengthMm: -12.85,
      glass: "Unmatched (nd 1.8069 / νd 25.5)",
      role: "Dense flint that makes the cemented pair negative and corrects color in the rear group.",
      cemented: "C2",
    },
    {
      id: 7,
      name: "L7",
      diagramLabel: "L7",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.7603,
      vd: 26.5,
      indexReference: "d",
      focalLengthMm: -69.03,
      glass: "Unmatched (nd 1.7603 / νd 26.5)",
      role: "Weak, strongly curved meniscus that faces L6 across a biconvex air space.",
    },
    {
      id: 8,
      name: "L8",
      diagramLabel: "L8",
      label: "Element 8",
      type: "Positive Meniscus",
      nd: 1.6385,
      vd: 55.5,
      indexReference: "d",
      focalLengthMm: 25.34,
      glass: "K-SK18 (Sumita)",
      role: "Thick crown that brings the beam to focus behind the reflex mirror.",
    },
  ],

  surfaces: [
    { label: "1", R: 53.6376, d: 3.3912, sd: 29.6, medium: 1 },
    { label: "2", R: 30.5448, d: 16.4736, sd: 25 },
    { label: "3", R: 140.0856, d: 9.5928, sd: 21.1, medium: 2 },
    { label: "4", R: -69.7704, d: 3.3912, sd: 21.1, medium: 3 },
    { label: "5", R: 23.256, d: 28.5864, sd: 17.1 },
    { label: "6", R: 32.5104, d: 1.9392, sd: 5.3, medium: 4 },
    { label: "7", R: -74.616, d: 0.56, sd: 5.3 },
    { label: "STO", R: "flat", d: 3.316 },
    { label: "8", R: 10.2216, d: 2.52, sd: 4.7, medium: 5 },
    { label: "9", R: "flat", d: 0.8712, sd: 4.7, medium: 6 },
    { label: "10", R: 10.368, d: 2.2296, sd: 3.98 },
    { label: "11", R: -6.7824, d: 1.164, sd: 4.1, medium: 7 },
    { label: "12", R: -8.3664, d: 0.096, sd: 5 },
    { label: "13", R: -45.5448, d: 4.5552, sd: 6.8, medium: 8 },
    { label: "14", R: -12.4032, d: 36.552, sd: 6.8 },
  ],

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane. The printed back focus is kept; the calculated paraxial focus lies 0.041 mm behind it.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1e15,
    description:
      "Infinity focus only; the patent gives no finite-focus spacings or focusing travel. The production lens focuses to 0.5 m.",
  },

  aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 8 },

  groups: [
    { text: "I", fromSurface: "1", toSurface: "5" },
    { text: "II", fromSurface: "6", toSurface: "14" },
  ],

  doublets: [
    { text: "C1", fromSurface: "3", toSurface: "5" },
    { text: "C2", fromSurface: "8", toSurface: "10" },
  ],

  projection: { kind: "rectilinear", fullFieldDeg: 84.2, maxTraceFieldDeg: 42.1 },
  layout: { yScFill: 0.6 },
  checks: { gapSagFrac: 0.94 },
} satisfies LensDataV2Input;

export default LENS_DATA;
