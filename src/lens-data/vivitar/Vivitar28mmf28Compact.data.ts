import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Vivitar MC 28mm f/2.8 Compact — Table I diagnostic       ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "vivitar-28-f28-compact-us4333714-e1-review-stop6",
  maker: "Vivitar",
  name: "Vivitar MC 28mm f/2.8 Compact — Table I diagnostic",
  subtitle: "49mm-filter seven/seven variant; provisional patent association, inferred iris/rims; infinity only",
  visible: false,

  catalog: {
    lensMounts: ["canon-fd"],
    imageFormat: "135-full-frame",
    imageCircleMm: 43.266615305567875,
    specs: [
      "TableI/claim5 literal source; not E3 or other supplier/CloseFocusvariants",
      "Sevenair-spacedglass elements, spherical, fixed signedBF39mm",
      "Estimatedclearapertures/iris; no manufacturing identity or calibrated finite motion",
      "Primary original packet in parent custody, local transfer closed; publicindexedtable/claim independently read",
    ],
    elementCount: 7,
    groupCount: 7,
    focalLengthMm: { marketing: 28, design: 28 },
    fNumber: { marketing: 2.8, design: 2.8 },
  },

  source: {
    patentNumber: "US 4,333,714 A",
    example: { label: "Table 1", id: "1" },
    patentYear: 1982,
    authors: ["Melvyn H. Kreitzer"],
    assignees: ["Vivitar Corporation"],
    sdSource: "heuristic",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "L1",
      type: "Lens element",
      nd: 1.564,
      vd: 60.8,
      indexReference: "d",
      glass: "Signed rounded nd/Vd; no named glass or melt substitution",
    },
    {
      id: 2,
      name: "L2",
      label: "L2",
      type: "Lens element",
      nd: 1.658,
      vd: 57.3,
      indexReference: "d",
      glass: "Signed rounded nd/Vd; no named glass or melt substitution",
    },
    {
      id: 3,
      name: "L3",
      label: "L3",
      type: "Lens element",
      nd: 1.723,
      vd: 38,
      indexReference: "d",
      glass: "Signed rounded nd/Vd; no named glass or melt substitution",
    },
    {
      id: 4,
      name: "L4",
      label: "L4",
      type: "Lens element",
      nd: 1.613,
      vd: 58.6,
      indexReference: "d",
      glass: "Signed rounded nd/Vd; no named glass or melt substitution",
    },
    {
      id: 5,
      name: "L5",
      label: "L5",
      type: "Lens element",
      nd: 1.785,
      vd: 26.1,
      indexReference: "d",
      glass: "Signed rounded nd/Vd; no named glass or melt substitution",
    },
    {
      id: 6,
      name: "L6",
      label: "L6",
      type: "Lens element",
      nd: 1.72,
      vd: 50.3,
      indexReference: "d",
      glass: "Signed rounded nd/Vd; no named glass or melt substitution",
    },
    {
      id: 7,
      name: "L7",
      label: "L7",
      type: "Lens element",
      nd: 1.697,
      vd: 55.5,
      indexReference: "d",
      glass: "Signed rounded nd/Vd; no named glass or melt substitution",
    },
  ],
  surfaces: [
    { label: "1", R: 61.85, d: 3.08, sd: 13.5, medium: 1 },
    { label: "2", R: 525.96, d: 0.2, sd: 13.5 },
    { label: "3", R: 43.704, d: 2, sd: 13.3, medium: 2 },
    { label: "4", R: 10.686, d: 13.51, sd: 9.4 },
    { label: "5", R: 27.96, d: 5, sd: 9.5, medium: 3 },
    { label: "6", R: -88.64, d: 0.69, sd: 9.5 },
    { label: "STO", R: "flat", d: 0.69 },
    { label: "7", R: -51.1, d: 4, sd: 8.5, medium: 4 },
    { label: "8", R: -19.674, d: 4.22, sd: 8.5 },
    { label: "9", R: -15.412, d: 1.5, sd: 8.5, medium: 5 },
    { label: "10", R: 56.41, d: 0.85, sd: 6.8 },
    { label: "11", R: -71.028, d: 2.6, sd: 6.8, medium: 6 },
    { label: "12", R: -17.375, d: 0.2, sd: 9.3 },
    { label: "13", R: -239.3, d: 2.46, sd: 10.3, medium: 7 },
    { label: "14", R: -26.573, d: 39, sd: 10.3 },
  ],

  focus: { closeFocusM: 1000000000000000, description: "Infinity only; no signed finite poses or production motion law" },

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16 },

  projection: { kind: "rectilinear", fullFieldDeg: 75.28, maxTraceFieldDeg: 37.64 },

  layout: { scFill: 0.55, yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
