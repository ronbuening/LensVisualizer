import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           LENS DATA — Carl Zeiss Hologon 15 mm f/8                 ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: DE 1,241,637 B, single example (Glatzel & Schulz).   ║
 * ║  Inverted symmetric triplet — negative menisci flanking a          ║
 * ║  biconvex positive — covering 120° design field (110° on 35 mm).   ║
 * ║  3 elements / 3 groups, 0 aspherical surfaces.                     ║
 * ║  Focus: unit focus — entire lens translates (Leica M version).     ║
 * ║  Contarex version was fixed-focus at the hyperfocal distance.      ║
 * ║                                                                    ║
 * ║  NOTE ON SCALING:                                                  ║
 * ║    Patent prescription normalized to f = 1.0000.                   ║
 * ║    All R, d, sd values scaled ×15 to f ≈ 15 mm production.        ║
 * ║                                                                    ║
 * ║  NOTE ON STOP PLACEMENT:                                           ║
 * ║    The aperture stop is physically inside the central element       ║
 * ║    L_II at its center plane — there is no air gap at the stop.     ║
 * ║    L_II is modeled as one physical element whose explicit surface   ║
 * ║    span crosses an optically neutral internal STO plane. Both       ║
 * ║    sides of the stop remain in nd = 1.71300 (LAK8) glass.           ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Patent does not list SDs. These values are measured from a       ║
 * ║    patent redraw whose spherical arcs match the tabulated radii,    ║
 * ║    then scaled to f ≈ 15 mm. Near-hemispherical rims are kept       ║
 * ║    just inside exact tangent/full-radius limits so renderer and     ║
 * ║    validation geometry remain stable. The embedded stop radius      ║
 * ║    is inferred from the patent f/8 entrance pupil via the           ║
 * ║    paraxial height ratio 0.817927 at the center of L_II.            ║
 * ║                                                                    ║
 * ║  IMPORTANT: This file describes ONLY the optical design:           ║
 * ║    ✓ Glass elements and surfaces (front element to image plane)   ║
 * ║    ✗ DO NOT include: sensor glass, filters, mechanical parts      ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "zeiss-hologon-15f8",
  maker: "Carl Zeiss Oberkochen",
  name: "CARL ZEISS HOLOGON 15mm f/8 (Contarex Hologon / Leica M)",
  subtitle: "DE 1,241,637 B — GLATZEL & SCHULZ / CARL ZEISS",
  visible: true,

  catalog: {
    lensMounts: ["fixed-lens-camera", "leica-m"],
    imageFormat: "135-full-frame",
    specs: ["3 ELEMENTS / 3 GROUPS", "f ≈ 15.0 mm", "F/8.0 (FIXED)", "2ω = 110°", "ALL SPHERICAL"],
    elementCount: 3,
    groupCount: 3,
    /* ── Explicit metadata fields ── */
    focalLengthMm: { marketing: 15, design: 15 },
    fNumber: { marketing: 8, design: 8 },
    closeFocusM: { marketing: 0.2 },
  },

  source: {
    patentNumber: "DE 1,241,637 B",
    example: { label: "Sole example", id: null },
    patentYear: 1967,
    authors: ["Erhard Glatzel", "Hans Schulz"],
    assignees: ["Carl-Zeiss-Stiftung"],
  },

  /* ── Elements ──
   *  L_II explicitly spans across the internal aperture stop. The STO surface
   *  is an optically neutral aperture plane inside the physical glass.
   */
  elements: [
    {
      id: 1,
      name: "L_I",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: -13.1,
      glass: "SF6 (Schott)",
      apd: false,
      role: "Front negative meniscus — field expansion, Petzval flattening, near-concentric oblique-ray control",
    },
    {
      id: 2,
      name: "L_II",
      label: "Element 2",
      type: "Biconvex Positive (internal stop)",
      nd: 1.713,
      vd: 53.89,
      focalLengthMm: 5.5,
      glass: "N-LAK8 catalog equivalent (historical LAK8 family; production supplier unspecified)",
      apd: false,
      role: "Central positive element with internal stop — converging power, chromatic anchor",
      span: ["3", "4"],
    },
    {
      id: 3,
      name: "L_III",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: -13.4,
      glass: "SF6 (Schott)",
      apd: false,
      role: "Rear negative meniscus — symmetry partner to L_I, field compression, Petzval flattening",
    },
  ],

  /* ── Surface prescription ──
   *  Patent surfaces r₁–r₆ → labels 1–6.
   *  STO inserted at center of L_II (d₃ split into two equal halves).
   *  All surfaces spherical.
   */
  /* (moved from asph) ── Aspherical coefficients ── */
  surfaces: [
    { label: "1", R: 11.64, d: 7.9785, sd: 11.45, medium: 1 }, // L_I front (r₁)
    { label: "2", R: 3.843, d: 2.703, sd: 3.82 }, // L_I rear → air (r₂)
    { label: "3", R: 5.6685, d: 3.8243, sd: 3.83, medium: 2 }, // L_II front (r₃)
    { label: "STO", R: "flat", d: 3.8243, sd: 0.766858, medium: 2, stopPlacement: "inside-element" }, // Internal stop inside L_II
    { label: "4", R: -5.508, d: 2.4045, sd: 3.83 }, // L_II rear → air (r₄)
    { label: "5", R: -3.6285, d: 5.2365, sd: 3.6, medium: 3 }, // L_III front (r₅)
    { label: "6", R: -8.9835, sd: 8.84 }, // L_III rear → BFD (r₆)
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 4.545 mm air gap after surface 6 ends within 0.001 mm of paraxial focus.",
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.218,
    description:
      "Unit focus — entire optical assembly translates on helicoid (Leica M version). Fixed focus at hyperfocal distance in Contarex version.",
  },

  /* (moved from var) ── Variable air spacings (unit focus) ──
   *  Leica M version: entire lens translates, only BFD changes.
   *  Close focus at 0.2 m increases BFD by ≈15²/(200−15) = 1.2162 mm.
   */
  gaps: { "6": { label: "BF", values: [[4.545, 5.7612]] } },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 8, fStops: [8], maxFNumber: 8 },

  projection: { kind: "rectilinear", fullFieldDeg: 120, maxTraceFieldDeg: 60 },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "L_I", fromSurface: "1", toSurface: "2" },
    { text: "L_II", fromSurface: "3", toSurface: "4" },
    { text: "L_III", fromSurface: "5", toSurface: "6" },
  ],
  doublets: [],

  /* ── Layout tuning ── */
  layout: { scFill: 0.5, yScFill: 0.58 },

  checks: { maxRimAngleDeg: 84 },
} satisfies LensDataV2Input;

export default LENS_DATA;
