import type { LensDataV2Input } from "../../types/lensDataV2.js";

// Nikon AI Nikkor 180mm f/2.8 ED
// Source prescription: US 4,338,001, Embodiment 2 (Sei Matsui / Nippon Kogaku).
// Patent prescription is normalized to f = 100; all radii and axial spacings below are scaled by 1.8.
// Clear apertures are inferred for rendering from paraxial ray envelopes and the 72 mm front filter constraint;
// the patent does not publish semi-diameters. The stop position is inferred from Fig. 1 in the long d6 air gap.

// All five source n/ν pairs are retained. No explicit table wavelength or partial-dispersion data is printed.
// Current compatible coefficient curves cover four; L1 stays unresolved. Fig. 1 is the common architecture
// drawing for all three embodiments, not a uniformly scaled numerical drawing of Embodiment 2.
// Its concave curves show no independently resolved new flat end lands; inferred SDs are retained.

const LENS_DATA = {
  schema: 2,
  key: "nikon-ai-nikkor-180mm-f28-ed",
  maker: "Nikon",
  name: "NIKON AI NIKKOR 180mm f/2.8 ED",
  subtitle: "US 4,338,001 Embodiment 2 — Sei Matsui / Nippon Kogaku",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    acceptsTeleconverters: true,
    specs: [
      "5 elements / 5 groups",
      "f = 180.00 mm, scaled from patent f = 100",
      "f/2.8, all-spherical",
      "2ω = 13.6°",
      "Unit focus model",
    ],
    elementCount: 5,
    groupCount: 5,
    focalLengthMm: { marketing: 180, design: 180.004 },
    fNumber: { marketing: 2.8, design: 2.8 },
  },

  source: {
    patentNumber: "US 4,338,001",
    example: { label: "Embodiment 2", id: "2" },
    patentYear: 1982,
    authors: ["Sei Matsui"],
    assignees: ["Nippon Kogaku K.K."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.50032,
      vd: 81.9,
      focalLengthMm: 118.099,
      glass: "Unresolved low-dispersion glass (source 1.50032/81.9; ED class inferred, composition unspecified)",
      apd: "inferred",
      apdNote: "ED/APD inference from the correlated production design and high Abbe number; source does not name composition or publish partial-dispersion constants.",
      role: "Front ED collector and low-dispersion member of the L1-L2 achromatizing pair.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.7495,
      vd: 35.0,
      focalLengthMm: -134.023,
      glass: "LAFN7 / E-LAF7 class (750/350 lanthanum flint)",
      role: "High-index flint partner to L1; its front surface nearly matches L1's rear curvature for chromatic correction.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.65844,
      vd: 50.8,
      focalLengthMm: 170.9,
      glass: "N-SSK5 / S-BSM25 class (658/509 dense barium crown)",
      role: "Completes the convergent forward group and balances spherical aberration and field curvature.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.51454,
      vd: 54.6,
      focalLengthMm: -73.841,
      glass: "KF3 (SUMITA catalog equivalent for patent coordinate; production supplier unspecified)",
      role: "Primary divergent rear telephoto element; shortens total track and drives the rear-group distortion balance.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.79668,
      vd: 45.4,
      focalLengthMm: 117.873,
      glass: "J-LASF017 catalog proxy (HIKARI, 795/453; source 1.79668/45.4, nonidentical)",
      role: "Rear positive corrector; reduces L4 pincushion distortion and contributes to field flattening.",
    },
  ],

  surfaces: [
    { label: "1", R: 99.0216, d: 11.5002, sd: 35.0, medium: 1 },
    { label: "2", R: -140.8392, d: 2.1006, sd: 32.0 },
    { label: "3", R: -138.0564, d: 3.7008, sd: 31.5, medium: 2 },
    { label: "4", R: 372.9996, d: 6.3, sd: 31.0 },
    { label: "5", R: 77.7744, d: 9.1998, sd: 31.0, medium: 3 },
    { label: "6", R: 239.9994, d: 54.0, sd: 29.5 },
    { label: "STO", R: "flat", d: 36.9 },
    { label: "7", R: -35.4996, d: 1.8, sd: 18.5, medium: 4 },
    { label: "8", R: -550.0008, d: 0.5004, sd: 18.5 },
    { label: "9", R: 219.9996, d: 5.0004, sd: 19.0, medium: 5 },
    { label: "10", R: -162.1926, sd: 19.5 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 41.261 mm air gap after surface 10 ends within 0.001 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 1.8,
    description:
      "Unit focus. The whole optical unit translates; only the final back-focus gap varies from infinity to the 1.8 m close-focus setting.",
  },

  gaps: { "10": { label: "BF", values: [[41.260824, 65.378011]] } },

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32 },

  groups: [
    { text: "FORWARD", fromSurface: "1", toSurface: "6" },
    { text: "REAR", fromSurface: "7", toSurface: "10" },
  ],
  doublets: [],

  layout: { scFill: 0.54, yScFill: 0.48 },
} satisfies LensDataV2Input;

export default LENS_DATA;
