import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Canon EF 300mm f/4 L USM — JP 2812005 B2, Numerical Example 1 (pp. 3–4; Figs. 1 and 4).
 * Radii and spacings follow the printed infinity table in millimetres. The glass values also follow that table.
 * The plots use the d and g lines. The iris is at R11 as printed, with its radius calculated for f/4.
 * Clear radii follow Fig. 1. At R12–R14 the shared 15.89 mm radius is 0.16 mm larger than drawn to pass the f/4 axial beam.
 * E5's concave rear face (R10) ends at 20.2 mm, with a flat land out to the 21.41 mm edge read from Fig. 1.
 * Canon's section also ends this face short of the element's edge, which it draws at about 21.9 mm.
 * The infinity back focus of 121.26 mm is calculated. The model has 11 focus positions, including the printed infinity layout.
 * The patent (claim 1, §0012) moves L3 alone toward the image. Canon's service section shows the iris fixed and L3 about
 * 18 mm behind its infinity position.
 * The calculated 2.5 m position moves L3 by 17.61 mm.
 * Canon's 8-element, 7-group count includes G1, a flat front protective glass about 4 mm thick in the service section.
 * The patent omits G1, so the model contains seven powered elements in six air-separated groups.
 */
const LENS_DATA = {
  schema: 2,
  key: "canon-ef-300mm-f4l-usm",
  maker: "Canon",
  name: "CANON EF 300mm f/4 L USM",
  subtitle: "JP 2812005 B2, Numerical Example 1 — Canon / Tanaka",
  visible: true,
  catalog: {
    lensMounts: ["canon-ef"],
    imageFormat: "135-full-frame",
    elementCount: 7,
    groupCount: 6,
    acceptsTeleconverters: true, // Canon lists Extender EF1.4x / EF2x compatibility
    focalLengthMm: { marketing: 300, design: 295.05 },
    fNumber: { marketing: 4, design: 4 },
    closeFocusM: { marketing: 2.5 },
    specs: ["7 ELEMENTS / 6 GROUPS", "DESIGN f = 295.05 mm", "ALL SPHERICAL", "2 UD ELEMENTS"],
  },
  source: {
    patentNumber: "JP 2812005 B2",
    example: { label: "Numerical Example 1", id: "1" },
    patentYear: 1998,
    authors: ["Tsunefumi Tanaka"],
    assignees: ["Canon Inc."],
  },
  elements: [
    {
      id: 1,
      name: "E1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      glass: "S-FPL51 (OHARA catalog equivalent; production supplier unspecified)",
      apd: "inferred",
      apdNote: "Its high Abbe number supports identifying it as one of Canon's two reported UD elements.",
      focalLengthMm: 161.36,
      role: "Strong positive front element of unit L1.",
    },
    {
      id: 2,
      name: "E2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.48749,
      vd: 70.2,
      indexReference: "d",
      glass: "S-FSL5 (OHARA catalog equivalent; production supplier unspecified)",
      focalLengthMm: 245.17,
      role: "Low-dispersion positive meniscus sharing the convergence of unit L1.",
    },
    {
      id: 3,
      name: "E3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.8061,
      vd: 41,
      indexReference: "d",
      glass: "S-LAH53 (OHARA catalog equivalent; production supplier unspecified)",
      focalLengthMm: -120.78,
      role: "High-index negative element balancing the positive front pair.",
    },
    {
      id: 4,
      name: "E4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      glass: "S-FPL51 (OHARA catalog equivalent; production supplier unspecified)",
      apd: "inferred",
      apdNote: "Its high Abbe number supports identifying it as one of Canon's two reported UD elements.",
      focalLengthMm: 139.76,
      role: "Positive low-dispersion meniscus supplying the net power of unit L2.",
    },
    {
      id: 5,
      name: "E5",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 1.61484,
      vd: 51.2,
      indexReference: "d",
      glass: "BSM23 (OHARA catalog equivalent; production supplier unspecified)",
      focalLengthMm: -316.38,
      role: "Negative meniscus that balances the change in aberrations of unit L2 as focus changes.",
    },
    {
      id: 6,
      name: "E6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.80518,
      vd: 25.4,
      indexReference: "d",
      glass: "S-TIH6 (OHARA catalog equivalent; production supplier unspecified)",
      focalLengthMm: 173.58,
      role: "Positive dense-flint member of the rear focusing doublet.",
      cemented: "C1",
    },
    {
      id: 7,
      name: "E7",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.6223,
      vd: 53.2,
      indexReference: "d",
      glass: "S-BSM22 (OHARA catalog equivalent; production supplier unspecified)",
      focalLengthMm: -77.1,
      role: "Biconcave member supplying the net negative power of the rear focusing doublet.",
      cemented: "C1",
    },
  ],
  surfaces: [
    { label: "1", R: 111.51, d: 11.51, sd: 36.21, medium: 1 },
    { label: "2", R: -275.82, d: 1, sd: 36.21 },
    { label: "3", R: 102.17, d: 8.1, sd: 33.76, medium: 2 },
    { label: "4", R: 685.63, d: 5.95, sd: 33.76 },
    { label: "5", R: -342.39, d: 4, sd: 31.39, medium: 3 },
    { label: "6", R: 136.76, d: 54.59, sd: 31.39 },
    { label: "7", R: 64.71, d: 6.33, sd: 23.49, medium: 4 },
    { label: "8", R: 915.27, d: 0.26, sd: 23.49 },
    { label: "9", R: 45.35, d: 3, sd: 21.41, medium: 5 },
    { label: "10", R: 35.85, d: 20.53, sd: 20.2, rimExtensionSd: 21.41 },
    { label: "STO", R: "flat" },
    { label: "12", R: 219.09, d: 3.43, sd: 15.89, medium: 6 },
    { label: "13", R: -383.31, d: 1.7, sd: 15.89, medium: 7 },
    { label: "14", R: 54.94, sd: 15.89 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 121.260 mm air gap after surface 14 ends within 0.001 mm of paraxial focus.",
  },
  focus: {
    closeFocusM: 2.5,
    keyframes: [0, 0.11, 0.2176, 0.323, 0.426, 0.5269, 0.6256, 0.7223, 0.8168, 0.9094, 1],
    description:
      "Rear focus. The cemented doublet L3 moves toward the image while the iris stays fixed. The patent gives the infinity spacings and plots a near state at 0.15×. The ten finite positions are calculated. At Canon's 2.5 m minimum focus, measured from the image plane, the doublet moves 17.61 mm and gives about 0.13× magnification.",
  },
  gaps: {
    STO: {
      label: "D11",
      values: [[2, 3.628, 5.2832, 6.9683, 8.6801, 10.4233, 12.1961, 14.0021, 15.8376, 17.7082, 19.6122]],
    },
    "14": {
      label: "BF",
      values: [
        [121.26, 119.632, 117.9768, 116.2917, 114.5799, 112.8367, 111.0639, 109.2579, 107.4224, 105.5518, 103.6478],
      ],
    },
  },
  aperture: {
    nominalFNumber: 4,
    fStops: [4, 5.6, 8, 11, 16, 22, 32],
    maxFNumber: 32,
    blades: 8,
  },
  layout: {
    yScFill: 0.5,
  },
  doublets: [{ text: "C1", fromSurface: "12", toSurface: "14" }],
  groups: [
    { text: "L1", fromSurface: "1", toSurface: "6" },
    { text: "L2", fromSurface: "7", toSurface: "10" },
    { text: "L3", fromSurface: "12", toSurface: "14" },
  ],
} satisfies LensDataV2Input;

export default LENS_DATA;
