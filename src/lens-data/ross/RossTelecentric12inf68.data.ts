import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — ROSS Telecentric 305mm f/6.8                             ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "ross-telecentric-305mm-f6-8",
  maker: "Ross",
  name: "ROSS Telecentric 305mm f/6.8",
  subtitle: "Recovered original patent representative; native sodium D, estimated stop/rims, inferred infinity plane; factory identity unconfirmed",

  catalog: {
    imageFormat: "4x5",
    specs: [
      "5 elements / 2 cemented groups; sole 1913 patent example, no numerical repair or scaling",
      "Representative Ross Telecentric 12-inch f/6.8 association; exact production prescription unconfirmed",
      "Recovered November15 candidate; native sodium D reference is explicit, historical G-prime column remains unmapped",
      "Heuristic 25 mm common caps and midpoint iris in the 50.2 mm gap are retained; source-figure front-cap sensitivity is separate",
      "Computed infinity BFL 157.984535 mm is inferred, not the catalog rear-cell datum; no finite-focus motion",
      "Native 5×4 plate corner shows modeled D80 about 0.52 mm at f/6.8 and 0.21 mm at f/16. No field trim or factory corner-quality claim",
      "Catalog mechanical overall 88.9 mm versus optical vertex span 91.3 mm; rear cell-to-screen 158.75 mm versus computed vertex BFL 157.9845 mm. Datums/production adaptation unresolved",
      "maxFNumber32 is the viewer limit matching the inherited stop list, not a sourced factory minimum aperture",
    ],
    elementCount: 5,
    groupCount: 2,
    focalLengthMm: { marketing: 305, design: 305 },
    fNumber: { marketing: 6.8, design: 6.8 },
  },

  source: {
    patentNumber: "US 1,073,950",
    example: { label: "Sole example", id: null },
    patentYear: 1913,
    authors: ["William Bielicke"],
    assignees: ["Ross Limited"],
    sdSource: "heuristic",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.6124,
      vd: 37,
      indexReference: "D",
      focalLengthMm: -238.11775179794134,
      glass: "Unmatched (nd=1.6124, νd=37)",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.5733,
      vd: 57.5,
      indexReference: "D",
      focalLengthMm: 55.12211611780704,
      glass: "Unmatched (nd=1.5733, νd=57.5)",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.5781,
      vd: 41,
      indexReference: "D",
      focalLengthMm: -133.77692813916866,
      glass: "Unmatched (nd=1.5781, νd=41)",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.6118,
      vd: 56.8,
      indexReference: "D",
      focalLengthMm: -38.0982450268821,
      glass: "Unmatched (nd=1.6118, νd=56.8)",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.5202,
      vd: 51.3,
      indexReference: "D",
      focalLengthMm: 55.190070914647805,
      glass: "Unmatched (nd=1.5202, νd=51.3)",
    },
  ],
  surfaces: [
    { label: "1", R: 63, d: 4.5, sd: 25, medium: 1 },
    { label: "2", R: 42.8, d: 13.4, sd: 25, medium: 2 },
    { label: "3", R: -107, d: 3.6, sd: 25, medium: 3 },
    { label: "4", R: 282.4, d: 25.1, sd: 25 },
    { label: "STO", R: "flat", d: 25.1 },
    { label: "5", R: -59.5, d: 3.6, sd: 25, medium: 4 },
    { label: "6", R: 39.2, d: 16, sd: 25, medium: 5 },
    { label: "7", R: -92.3, d: 157.98453495762146, sd: 25 },
  ],

  focus: {
    closeFocusM: 1000000000000000,
    description: "Infinity-only patent example. No close-focus motion reconstructed.",
  },
  gaps: {},

  aperture: { nominalFNumber: 6.8, fStops: [6.8, 8, 11, 16, 22, 32], maxFNumber: 32 },

  groups: [{ text: "G1", fromSurface: "1", toSurface: "4" }, { text: "G2", fromSurface: "5", toSurface: "7" }],
  doublets: [],

  layout: { yScFill: 0.4 },
} satisfies LensDataV2Input;

export default LENS_DATA;
