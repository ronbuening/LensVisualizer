import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Leica Macro-Elmarit-R 60mm f/2.8
 *
 * Source prescription: US 3,552,833, sole numerical example / claim table.
 * The patent uses e-line indices (ne, νe); the renderer schema stores them in nd/vd fields.
 *
 * Scaling: the normalized patent prescription computes EFL = 0.999134763 because of four-decimal
 * prescription rounding. All radii, axial distances, and inferred semi-diameters are scaled by
 * 61.45317155 so the paraxial EFL equals Leica's published 61.4 mm focal length.
 *
 * Transcription note: the upper patent table prints d3 = 0.0339, but the claim table prints d3 = 0.0331.
 * The latter is used here because it is the only value that reproduces both the patent's Σ(d+a)=0.5871
 * and s' = 0.6838 through an independent paraxial trace.
 *
 * Stop and semi-diameters: the aperture stop is inserted inside a2. Its position is inferred from
 * Leica's published entrance-pupil position of 24.2 mm from the first surface. Semi-diameters are
 * inferred from f/2.8 marginal rays plus the patent's ±18° design half-field, then trimmed where
 * necessary to satisfy spherical-rim, edge-thickness, and thin-air-gap constraints. Native close focus
 * is modeled as unit focusing by increasing the final BFD by 0.5 × 61.4 mm for the production 1:2 limit.
 */

const LENS_DATA = {
  schema: 2,
  key: "leica-macro-elmarit-r-60mm-f28",
  maker: "Leica",
  name: "LEICA MACRO-ELMARIT-R 60mm f/2.8",
  subtitle: "US 3,552,833 — Ernst Leitz / Heinz Marquardt",

  catalog: {
    lensMounts: ["leica-r"],
    imageFormat: "135-full-frame",
    specs: [
      "6 elements / 5 groups",
      "f = 61.4 mm design, 60 mm nominal",
      "F/2.8",
      "40° diagonal field (published)",
      "All-spherical modified Gauss",
      "Unit focus",
    ],
    elementCount: 6,
    groupCount: 5,
    focalLengthMm: { marketing: 60, design: 61.4 },
    fNumber: { marketing: 2.8, design: 2.8 },
  },

  source: {
    patentNumber: "US 3,552,833",
    example: { label: "Sole example", id: null },
    patentYear: 1971,
    authors: ["Heinz Marquardt"],
    assignees: ["Ernst Leitz GmbH"],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.74795,
      vd: 44.5,
      indexReference: "e",
      focalLengthMm: 98.92,
      glass: "N-LAF2 (Schott catalog equivalent; patent vendor not named)",
      role: "Front positive meniscus collector; high-index moderate-dispersion glass reduces curvature for the required front power.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.69282,
      vd: 49.5,
      indexReference: "e",
      focalLengthMm: 32.7,
      glass: "Unmatched (693/495 e-line; positive member of front cemented doublet)",
      role: "Positive member of the cemented negative meniscus doublet before the stop.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.67764,
      vd: 32.0,
      indexReference: "e",
      focalLengthMm: -21.3,
      glass: "SF5 (Schott catalog equivalent; patent vendor not named)",
      role: "High-dispersion negative member of the front cemented doublet; supplies most of the doublet's negative power.",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.7407,
      vd: 26.2,
      indexReference: "e",
      focalLengthMm: -70.29,
      glass: "Unmatched (dense flint, 741/262 e-line; no close current HOYA/OHARA match)",
      role: "Rear-side negative meniscus immediately behind the stop; strong field-flattening and chromatic overcorrection member.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.62287,
      vd: 60.1,
      indexReference: "e",
      focalLengthMm: 69.83,
      glass: "BACD16 / S-BSM16 class (e-line catalog match; patent vendor not named)",
      role: "First rear positive meniscus; balances the L4 flint power while limiting chromatic residuals.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.61521,
      vd: 58.4,
      indexReference: "e",
      focalLengthMm: 66.54,
      glass: "BACD4 class (e-line catalog match; patent vendor not named)",
      role: "Final positive meniscus and rear field-correcting element.",
    },
  ],

  surfaces: [
    { label: "1", R: 39.1641, d: 3.6872, sd: 20.0, medium: 1 },
    { label: "2", R: 79.8584, d: 2.3967, sd: 18.0 },
    { label: "3", R: 17.7907, d: 6.3235, sd: 14.0, medium: 2 },
    { label: "4", R: 70.8002, d: 2.0341, sd: 12.8, medium: 3 },
    { label: "5", R: 11.8482, d: 5.6058, sd: 10.5 },
    { label: "STO", R: "flat", d: 8.1228 },
    { label: "6", R: -12.4135, d: 2.2062, sd: 11.0, medium: 4 },
    { label: "7", R: -17.5326, d: 0.1721, sd: 12.3 },
    { label: "8", R: -70.2287, d: 2.6548, sd: 12.5, medium: 5 },
    { label: "9", R: -27.2483, d: 0.1721, sd: 13.4 },
    { label: "10", R: -36.6937, d: 2.7039, sd: 12.8, medium: 6 },
    { label: "11", R: -19.8924, sd: 12.8 },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 0.27,
    description:
      "Unit focus. The production lens focuses from infinity to 0.27 m / 1:2 natively, and reaches 1:1 with the Macro-Adapter-R.",
  },

  gaps: { "11": { label: "BF", values: [[42.0224, 72.7224]] } },

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "2" },
    { text: "G2", fromSurface: "3", toSurface: "5" },
    { text: "G3", fromSurface: "6", toSurface: "7" },
    { text: "G4", fromSurface: "8", toSurface: "9" },
    { text: "G5", fromSurface: "10", toSurface: "11" },
  ],
  doublets: [{ text: "D1", fromSurface: "3", toSurface: "5" }],

  layout: { scFill: 0.55, yScFill: 0.42 },
} satisfies LensDataV2Input;

export default LENS_DATA;
