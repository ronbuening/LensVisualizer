import type { LensDataV2Input } from "../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — smc PENTAX-A★85mm f/1.4 — E1 source representative       ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "pentax-a-star85f14-us4508434-e1",
  maker: "Pentax",
  name: "smc PENTAX-A★85mm f/1.4 — E1 source representative",
  subtitle: "Provisional source-associated infinity-only representative; signed BF retained, inferred iris/rims, no factory MTF parity claim",
  visible: false,

  catalog: {
    lensMounts: ["pentax-k"],
    imageFormat: "135-full-frame",
    imageCircleMm: 43.266615305567875,
    specs: [
      "US4508434A E1 signed84.91mm f1.4,14.3degree half-field/BF39.89 retained.",
      "Seven spherical glasses/six groups, no plate signed or added.",
      "Source-d-line Nd/Vd only; no supplier/melt or exact production parity claim.",
      "Iris betweenS6/S7 per source topology; exact split and radius inferred, source-gap midpoint chosen before optical testing.",
      "No source numerical finite gap: inferred beta-.1 and retail.85m are excluded from enabled scope.",
      "Original Fig2 native raster/crop independently received and checked in new verified source-curve addendum. Full original large packet and exact maker brochure remain separately parent verified custody.",
      "Four approximate SA/DS/DM/distortion samples agree with original Fig2 within about10µm and.03percentage point scan/convention uncertainty. No optical tuning.",
      "Signed-plane reference center10/20/40 lp/mm MTF0.7445/0.2487/0.00756 is retained. Best-axial refocus is diagnostic only, not an adopted image plane.",
      "Production specimen MTF has unknown focus/spectral/instrument conventions; do not infer exact manufacturing or measured MTF reproduction.",
    ],
    elementCount: 7,
    groupCount: 6,
    focalLengthMm: { marketing: 85, design: 84.91 },
    fNumber: { marketing: 1.4, design: 1.4 },
  },

  source: {
    patentNumber: "US 4508434 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 1985,
    authors: ["Ryota Ogawa"],
    assignees: ["Asahi Kogaku Kogyo"],
    sdSource: "heuristic",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "L1",
      type: "Spherical lens",
      nd: 1.72916,
      vd: 54.7,
      indexReference: "d",
      glass: "Signed Nd/Vd only, supplier/melt not identified",
    },
    {
      id: 2,
      name: "L2",
      label: "L2",
      type: "Spherical lens",
      nd: 1.72916,
      vd: 54.7,
      indexReference: "d",
      glass: "Signed Nd/Vd only, supplier/melt not identified",
    },
    {
      id: 3,
      name: "L3",
      label: "L3",
      type: "Spherical lens",
      nd: 1.7552,
      vd: 27.5,
      indexReference: "d",
      glass: "Signed Nd/Vd only, supplier/melt not identified",
    },
    {
      id: 4,
      name: "L4",
      label: "L4",
      type: "Spherical lens",
      nd: 1.59551,
      vd: 39.2,
      indexReference: "d",
      glass: "Signed Nd/Vd only, supplier/melt not identified",
    },
    {
      id: 5,
      name: "L5",
      label: "L5",
      type: "Spherical lens",
      nd: 1.7725,
      vd: 49.6,
      indexReference: "d",
      glass: "Signed Nd/Vd only, supplier/melt not identified",
    },
    {
      id: 6,
      name: "L6",
      label: "L6",
      type: "Spherical lens",
      nd: 1.7725,
      vd: 49.6,
      indexReference: "d",
      glass: "Signed Nd/Vd only, supplier/melt not identified",
    },
    {
      id: 7,
      name: "L7",
      label: "L7",
      type: "Spherical lens",
      nd: 1.72916,
      vd: 54.7,
      indexReference: "d",
      glass: "Signed Nd/Vd only, supplier/melt not identified",
    },
  ],
  surfaces: [
    { label: "1", R: 55.762, d: 10.38, sd: 32, medium: 1 },
    { label: "2", R: 571.681, d: 0.15, sd: 32 },
    { label: "3", R: 40.623, d: 10.15, sd: 28, medium: 2 },
    { label: "4", R: 75.873, d: 2.93, sd: 24.0829 },
    { label: "5", R: 226.05, d: 5.93, sd: 24.0829, medium: 3 },
    { label: "6", R: 25.294, d: 10.71, sd: 20 },
    { label: "STO", R: "flat", d: 10.71 },
    { label: "7", R: -31.3, d: 2.76, sd: 20, medium: 4 },
    { label: "8", R: 273.8, d: 7.81, sd: 20, medium: 5 },
    { label: "9", R: -39.091, d: 0.15, sd: 22 },
    { label: "10", R: 87.61, d: 3.26, sd: 23, medium: 6 },
    { label: "11", R: 1080.03, d: 1.4, sd: 23 },
    { label: "12", R: 4058.633, d: 3, sd: 23, medium: 7 },
    { label: "13", R: -334.41, d: 39.89, sd: 23 },
  ],

  focus: {
    closeFocusM: 0.85,
    description: "Infinity only. First six lenses move together in the retail FREE mechanism, but no numerical finite source gap is signed; no focus law authored.",
  },

  aperture: { nominalFNumber: 1.4, fStops: [1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  projection: { kind: "rectilinear", fullFieldDeg: 28.6, maxTraceFieldDeg: 14.3 },

  sensorStack: { source: "air", note: "US4508434A E1 signs no rear plate; no generic sensor glass added." },

  layout: { scFill: 0.65, yScFill: 0.42 },
} satisfies LensDataV2Input;

export default LENS_DATA;
