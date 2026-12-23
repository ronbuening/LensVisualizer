import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — SIGMA 8mm f/3.5 EX DG CIRCULAR FISHEYE                   ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "sigma-8mm-f35-ex-dg-circular-fisheye-e1-private",
  maker: "Sigma",
  name: "SIGMA 8mm f/3.5 EX DG CIRCULAR FISHEYE",
  subtitle: "JP2008003108A Example 1 — infinity integration candidate; inferred rims/pupil, exact retail prescription unconfirmed",

  catalog: {
    lensMounts: ["sigma-sa", "canon-ef", "nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "Circular fisheye, 180° source/maker field; not a full-frame diagonal target",
      "Exact production prescription not maker-certified; aperture/rims estimated",
      "All18 source interfaces; modeled180° circular field with aperture-limited edge",
      "Inferred S2 rim-angle allowance69.88deg; no gap-sag override",
    ],
    elementCount: 11,
    groupCount: 6,
    focalLengthMm: { marketing: 8, design: 8.1482 },
    fNumber: { marketing: 3.5, design: 3.5 },
  },

  source: {
    patentNumber: "JP 2008-003108 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 2008,
    authors: ["Daigo Katsuragi"],
    assignees: ["Sigma Corporation"],
    sdSource: "heuristic",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Signed glass after S1",
      type: "Lens",
      nd: 1.58913,
      vd: 61.2,
      indexReference: "d",
      glass: "Unmatched signed nd/Vd; no melt assertion",
    },
    {
      id: 2,
      name: "L2",
      label: "Signed glass after S3",
      type: "Lens",
      nd: 1.80518,
      vd: 25.4,
      indexReference: "d",
      glass: "Unmatched signed nd/Vd; no melt assertion",
    },
    {
      id: 3,
      name: "L3",
      label: "Signed glass after S4",
      type: "Lens",
      nd: 1.8042,
      vd: 46.5,
      indexReference: "d",
      glass: "Unmatched signed nd/Vd; no melt assertion",
    },
    {
      id: 4,
      name: "L4",
      label: "Signed glass after S6",
      type: "Lens",
      nd: 1.8042,
      vd: 46.5,
      indexReference: "d",
      glass: "Unmatched signed nd/Vd; no melt assertion",
    },
    {
      id: 5,
      name: "L5",
      label: "Signed glass after S7",
      type: "Lens",
      nd: 1.6727,
      vd: 32.1,
      indexReference: "d",
      glass: "Unmatched signed nd/Vd; no melt assertion",
    },
    {
      id: 6,
      name: "L6",
      label: "Signed glass after S9",
      type: "Lens",
      nd: 1.8042,
      vd: 46.5,
      indexReference: "d",
      glass: "Unmatched signed nd/Vd; no melt assertion",
    },
    {
      id: 7,
      name: "L7",
      label: "Signed glass after S10",
      type: "Lens",
      nd: 1.53172,
      vd: 48.6,
      indexReference: "d",
      glass: "Unmatched signed nd/Vd; no melt assertion",
    },
    {
      id: 8,
      name: "L8",
      label: "Signed glass after S13",
      type: "Lens",
      nd: 1.717,
      vd: 48.1,
      indexReference: "d",
      glass: "Unmatched signed nd/Vd; no melt assertion",
    },
    {
      id: 9,
      name: "L9",
      label: "Signed glass after S14",
      type: "Lens",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      glass: "Unmatched signed nd/Vd; no melt assertion",
    },
    {
      id: 10,
      name: "L10",
      label: "Signed glass after S16",
      type: "Lens",
      nd: 1.8061,
      vd: 33.3,
      indexReference: "d",
      glass: "Unmatched signed nd/Vd; no melt assertion",
    },
    {
      id: 11,
      name: "L11",
      label: "Signed glass after S17",
      type: "Lens",
      nd: 1.48749,
      vd: 70.2,
      indexReference: "d",
      glass: "Unmatched signed nd/Vd; no melt assertion",
    },
  ],
  surfaces: [
    { label: "1", R: 102.1, d: 2.7, sd: 34, medium: 1 },
    { label: "2", R: 17.84, d: 11.47, sd: 16.75 },
    { label: "3", R: 69.18, d: 4.88, sd: 16, medium: 2 },
    { label: "4", R: -69.18, d: 1.5, sd: 16, medium: 3 },
    { label: "5", R: 14.35, d: 14.2, sd: 12.8 },
    { label: "6", R: 91.03, d: 1.93, sd: 11, medium: 4 },
    { label: "7", R: 11, d: 6.42, sd: 8.7, medium: 5 },
    { label: "8", R: -29.15, d: 2.55, sd: 8.7 },
    { label: "9", R: -43.87, d: 2.8, sd: 10.5, medium: 6 },
    { label: "10", R: 10.53, d: 3, sd: 6.5, medium: 7 },
    { label: "11", R: -61.89, d: 7.239, sd: 6.5 },
    { label: "STO", R: "flat", d: 3.011 },
    { label: "13", R: 35.09, d: 1, sd: 8, medium: 8 },
    { label: "14", R: 19.91, d: 4.1, sd: 8, medium: 9 },
    { label: "15", R: -19.91, d: 0.15, sd: 8 },
    { label: "16", R: 44.05, d: 1, sd: 8, medium: 10 },
    { label: "17", R: 16.44, d: 4, sd: 8, medium: 11 },
    { label: "18", R: -28.09, sd: 8 },
  ],

  focus: {
    closeFocusM: 0.135,
    keyframes: [0, 1],
    description: "INFINITY ONLY in this integration file: all focus gap columns identical. Retail13.5cm is metadata, not modeled motion. Source whole-unit Df1.7826mm and calculated134.533mm near pose are retained separately as a finite diagnostic; finite off-axis native aiming remains unverified. Full90deg half-field retained without rectilinear corner target. S2 rim-angle69.88deg is inferred geometry, not a measured production clear aperture; default90% gap guard retained.",
  },
  gaps: { "18": { label: "BF", values: [[40.8006, 40.8006]] } },

  aperture: { nominalFNumber: 3.5, fStops: [3.5, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 6 },

  projection: {
    kind: "fisheye-equisolid",
    focalLengthMm: 8.1482,
    fullFieldDeg: 180,
    imageCircleMm: 23.0466,
    maxTraceFieldDeg: 90,
  },

  layout: { yScFill: 0.85 },
  checks: { maxRimAngleDeg: 69.87786273618015 },
} satisfies LensDataV2Input;

export default LENS_DATA;
