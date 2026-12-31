import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Canon EF 100mm f/2.8L Macro IS USM
 *
 * Data source: US 7,864,451 B2, First Numerical Example, Canon / Yoshiyuki Taki.
 * Five-unit floating inner-focus macro design with rear decentered IS subunit.
 * 15 elements / 12 air-spaced groups, all spherical surfaces.
 * Focus: L2 moves imageward and L4 moves objectward; L1, L3, and L5 remain stationary.
 *
 * Scaling: none. Patent focal length is 100 mm; computed paraxial EFL is 99.9958 mm.
 * Semi-diameters: the patent table gives effective diameters, not semidiameters; stored sd values are
 * diameter/2. Surfaces 5 and 10 are reduced very slightly from the literal half-diameter values to keep
 * adjacent thin-air-gap sag intrusion within the renderer's 90% guardrail; optical prescription values are unchanged.
 * Shape review: Fig. 1A/B on original PDF page 2 resolves outer shoulders on S6 and S11;
 * rimExtensionSd=18.15/12.96 preserves the existing optical caps (15.875/12.355).
 * S10 shoulder and literal S5/S10 half-diameter restoration remain constrained by existing gap guards.
 * Source indices/Abbe numbers explicitly use the d-line (587.6 nm), column 8. Catalog names
 * are compatible spectral proxies, not identified supplier/melt/chemistry; no source partials are published.
 * Surface 14 is the patent sub-aperture stop SP2. Surface 15 is the main aperture stop and is labeled STO.
 */
const LENS_DATA = {
  schema: 2,
  key: "canon-ef-100mm-f28l-is-macro",
  maker: "Canon",
  name: "CANON EF 100mm f/2.8 L Macro IS USM",
  subtitle: "US 7,864,451 B2 - First Numerical Example",

  catalog: {
    lensMounts: ["canon-ef"],
    imageFormat: "135-full-frame",
    specs: [
      "15 elements / 12 groups",
      "f = 99.996 mm design",
      "F/2.92 design, f/2.8 marketed",
      "23.4° diagonal angle of view",
      "1× macro, floating inner focus",
      "All spherical, 1 UD element",
    ],
    elementCount: 15,
    groupCount: 12,
    focalLengthMm: { marketing: 100, design: 100 },
    fNumber: { marketing: 2.8, design: 2.92 },
  },

  source: {
    patentNumber: "US 7,864,451 B2",
    example: { label: "Numerical Example 1", id: "1" },
    patentYear: 2011,
    authors: ["Yoshiyuki Taki"],
    assignees: ["Canon Inc."],
  },

  elements: [
    {
      id: 1,
      name: "E1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.72916,
      vd: 54.7,
      focalLengthMm: 89.0,
      glass: "S-LAL18 (OHARA spectral proxy; source supplier unspecified)",
      role: "Front positive collector in the stationary L1 group.",
    },
    {
      id: 2,
      name: "E2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.72916,
      vd: 54.7,
      focalLengthMm: 70.33,
      glass: "S-LAL18 (OHARA spectral proxy; source supplier unspecified)",
      role: "Strong positive meniscus in L1, convex to the object side.",
    },
    {
      id: 3,
      name: "E3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.801,
      vd: 35.0,
      focalLengthMm: -41.45,
      glass: "S-LAM66 (OHARA spectral proxy; source supplier unspecified)",
      role: "High-index flint corrector preceding the UD positive element in L1.",
    },
    {
      id: 4,
      name: "E4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.5,
      focalLengthMm: 61.28,
      glass: "S-FPL51 (OHARA spectral proxy; source supplier unspecified)",
      apd: "inferred",
      apdNote:
        "Inferred only from the compatible S-FPL51 catalog proxy. The patent publishes no partial-dispersion or per-line indices and does not identify production chemistry, supplier or melt.",
      role: "UD/ED positive element closing the stationary L1 group.",
    },
    {
      id: 5,
      name: "E5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.72047,
      vd: 34.7,
      focalLengthMm: -34.21,
      glass: "S-NBH8 (OHARA spectral proxy; source supplier unspecified)",
      role: "Primary negative component of the imageward-moving L2 focus group.",
    },
    {
      id: 6,
      name: "E6",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.53172,
      vd: 48.8,
      focalLengthMm: -39.99,
      glass: "S-TIL6 (OHARA spectral proxy; source supplier unspecified)",
      role: "Negative component of the weakly positive L2 cemented doublet.",
      cemented: "D1",
    },
    {
      id: 7,
      name: "E7",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.84666,
      vd: 23.9,
      focalLengthMm: 35.81,
      glass: "S-TIH53 (OHARA spectral proxy; source supplier unspecified)",
      role: "High-index positive component of the L2 cemented doublet.",
      cemented: "D1",
    },
    {
      id: 8,
      name: "E8",
      label: "Element 8",
      type: "Positive Meniscus",
      nd: 1.801,
      vd: 35.0,
      focalLengthMm: 252.7,
      glass: "S-LAM66 (OHARA spectral proxy; source supplier unspecified)",
      role: "Weak positive field lens in L3, immediately behind SP2 and the main aperture stop.",
    },
    {
      id: 9,
      name: "E9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.618,
      vd: 63.4,
      focalLengthMm: 72.98,
      glass: "S-PHM52 (OHARA spectral proxy; source supplier unspecified)",
      role: "Low-dispersion positive element opening the objectward-moving L4 focus group.",
    },
    {
      id: 10,
      name: "E10",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.72916,
      vd: 54.7,
      focalLengthMm: 42.09,
      glass: "S-LAL18 (OHARA spectral proxy; source supplier unspecified)",
      role: "Positive component of the L4 achromatizing doublet.",
      cemented: "D2",
    },
    {
      id: 11,
      name: "E11",
      label: "Element 11",
      type: "Biconcave Negative",
      nd: 1.84666,
      vd: 23.9,
      focalLengthMm: -51.64,
      glass: "S-TIH53 (OHARA spectral proxy; source supplier unspecified)",
      role: "High-dispersion negative component of the L4 cemented doublet.",
      cemented: "D2",
    },
    {
      id: 12,
      name: "E12",
      label: "Element 12",
      type: "Positive Meniscus",
      nd: 1.84666,
      vd: 23.9,
      focalLengthMm: 110.57,
      glass: "S-TIH53 (OHARA spectral proxy; source supplier unspecified)",
      role: "Positive component of the decentered L5a image-stabilization doublet.",
      cemented: "D3",
    },
    {
      id: 13,
      name: "E13",
      label: "Element 13",
      type: "Biconcave Negative",
      nd: 1.71999,
      vd: 50.2,
      focalLengthMm: -35.53,
      glass: "S-LAL10 (OHARA spectral proxy; source supplier unspecified)",
      role: "Dominant negative component of the L5a image-stabilization doublet.",
      cemented: "D3",
    },
    {
      id: 14,
      name: "E14",
      label: "Element 14",
      type: "Negative Meniscus",
      nd: 1.6134,
      vd: 44.3,
      focalLengthMm: -147.23,
      glass: "S-NBM51 (OHARA spectral proxy; source supplier unspecified)",
      role: "Weak negative meniscus in the stationary L5b rear corrector.",
    },
    {
      id: 15,
      name: "E15",
      label: "Element 15",
      type: "Biconvex Positive",
      nd: 1.7432,
      vd: 49.3,
      focalLengthMm: 67.77,
      glass: "S-LAM60 (OHARA spectral proxy; source supplier unspecified)",
      role: "Final positive rear-field and BFD-setting element.",
    },
  ],

  surfaces: [
    { label: "1", R: 131.951, d: 5.7, sd: 23.1, medium: 1 },
    { label: "2", R: -125.378, d: 0.15, sd: 22.785 },
    { label: "3", R: 44.495, d: 5.2, sd: 19.095, medium: 2 },
    { label: "4", R: 319.495, d: 1.58, sd: 18.345 },
    { label: "5", R: -182.557, d: 1.8, sd: 18.15, medium: 3 },
    { label: "6", R: 40.762, d: 0.78, sd: 15.875, rimExtensionSd: 18.15 },
    { label: "7", R: 38.343, d: 5.78, sd: 15.565, medium: 4 },
    { label: "8", R: -140.691, sd: 14.91 },
    { label: "9", R: -248.519, d: 1.4, sd: 13.595, medium: 5 },
    { label: "10", R: 27.422, d: 4.3, sd: 12.2 },
    { label: "11", R: -74.738, d: 1.31, sd: 12.355, rimExtensionSd: 12.96, medium: 6 },
    { label: "12", R: 29.897, d: 4.4, sd: 12.945, medium: 7 },
    { label: "13", R: 1984.002, sd: 12.96 },
    { label: "14", R: "flat", d: 2.14, sd: 13.415 },
    // US 7,864,451 B2, First Numerical Example surface table, surface 15: printed effective
    // diameter 26.92 mm at the stop.
    { label: "STO", R: "flat", d: 3.53 },
    { label: "16", R: -64.028, d: 2.12, sd: 13.5, medium: 8 },
    { label: "17", R: -49.358, sd: 13.675 },
    { label: "18", R: 124.805, d: 3.85, sd: 14.105, medium: 9 },
    { label: "19", R: -69.793, d: 0.48, sd: 14.275 },
    { label: "20", R: 62.29, d: 5.28, sd: 14.44, medium: 10 },
    { label: "21", R: -58.324, d: 1.93, sd: 14.31, medium: 11 },
    { label: "22", R: 177.251, sd: 14.085 },
    { label: "23", R: -252.715, d: 2.89, sd: 14.025, medium: 12 },
    { label: "24", R: -68.669, d: 1.44, sd: 14.045, medium: 13 },
    { label: "25", R: 41.129, sd: 14.015 },
    { label: "26", R: -57.78, d: 2.41, sd: 14.735, medium: 14 },
    { label: "27", R: -162.955, d: 0.15, sd: 15.695 },
    { label: "28", R: 79.421, d: 4.4, sd: 16.74, medium: 15 },
    { label: "29", R: -134.415, sd: 16.91 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 48.350 mm air gap after surface 29 ends within 0.025 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 0.3,
    description:
      "Floating inner focus: negative L2 moves imageward and positive L4 moves objectward from infinity to 1×; L1, L3, and L5 remain stationary.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 134.75,
        distanceReference: "first-surface",
        sourceMagnification: "1",
        source: "US 7,864,451 B2, Numerical Example 1 (PDF p. 19): prints “−1x” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription at that magnification; focused on its image plane the state gives 0.99990.",
      },
    ],
    // (moved from publishedStations) The close-focus row is source-tabulated.
    published: [1],
  },

  gaps: {
    "8": { label: "D8", values: [[1.31, 20.32]] },
    "13": { label: "D13", values: [[21.73, 2.71]] },
    "17": { label: "D17", values: [[18.54, 1.91]] },
    "22": { label: "D22", values: [[3.0, 19.63]] },
    "25": { label: "D25", values: [[6.97, 6.97]] },
    "29": { label: "BF", values: [[48.35, 48.35]] },
  },

  aperture: { nominalFNumber: 2.92, fStops: [2.92, 4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32, blades: 9 },

  groups: [
    { text: "L1", fromSurface: "1", toSurface: "8" },
    { text: "L2", fromSurface: "9", toSurface: "13" },
    { text: "L3", fromSurface: "14", toSurface: "17" },
    { text: "L4", fromSurface: "18", toSurface: "22" },
    { text: "L5a IS", fromSurface: "23", toSurface: "25" },
    { text: "L5b", fromSurface: "26", toSurface: "29" },
  ],
  doublets: [
    { text: "D1", fromSurface: "11", toSurface: "13" },
    { text: "D2", fromSurface: "20", toSurface: "22" },
    { text: "D3 / IS", fromSurface: "23", toSurface: "25" },
  ],

  layout: { scFill: 0.62, yScFill: 0.56 },
} satisfies LensDataV2Input;

export default LENS_DATA;
