import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — MINOLTA MD ROKKOR 45mm f/2                           ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 4,277,149 Example 7 (Minolta / Kunihiko Konoma). ║
 * ║  Modified Gauss type, 5-group 6-element, all-spherical.           ║
 * ║  6 elements / 5 groups, 0 aspherical surfaces.                    ║
 * ║  Focus: unit focus (entire lens translates).                      ║
 * ║                                                                    ║
 * ║  NOTE ON SCALING:                                                  ║
 * ║    Patent at f = 1.0 (normalized).  All R, d, sd values scaled    ║
 * ║    ×45.0 to the production focal length f ≈ 45 mm.               ║
 * ║    Computed EFL at f = 1.0: 0.99994 (Δ = −0.006%).               ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                          ║
 * ║    Patent does not list SDs.  Estimated from combined marginal    ║
 * ║    ray (F/2) + chief ray (60% field) traces with ~8–12%           ║
 * ║    mechanical clearance, then constrained against cross-gap sag   ║
 * ║    (≤ 90% intrusion), edge thickness (≥ 0.5 mm), and sd/|R|      ║
 * ║    (< 0.90).  Front-group SDs reduced to satisfy L1 edge          ║
 * ║    thickness; S4–S5 and S6–S7 gaps are the binding cross-gap      ║
 * ║    constraints.                                                   ║
 * ║                                                                    ║
 * ║  NOTE ON STOP POSITION:                                           ║
 * ║    Patent does not specify the exact stop location within the     ║
 * ║    central air gap d6.  STO placed at the midpoint of d6,        ║
 * ║    inferred from the FIG. 1 cross-section drawing.               ║
 * ║                                                                    ║
 * ║  IMPORTANT: This file describes ONLY the optical design:          ║
 * ║    ✓ Glass elements and surfaces (front element to image plane)  ║
 * ║    ✓ Aperture stop and variable focus gap                        ║
 * ║    ✗ DO NOT include: sensor glass, filters, mechanical parts     ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "minolta-md-rokkor-45f2",
  maker: "Minolta",
  name: "MINOLTA MD ROKKOR 45mm f/2",
  subtitle: "US 4,277,149 Example 7 — Minolta / Kunihiko Konoma",

  catalog: {
    lensMounts: ["minolta-sr"],
    imageFormat: "135-full-frame",
    specs: ["6 ELEMENTS / 5 GROUPS", "f ≈ 45.0 mm", "F/2.0", "2ω ≈ 51.4°", "ALL SPHERICAL"],
    elementCount: 6,
    groupCount: 5,
    /* ── Explicit metadata ── */
    focalLengthMm: { marketing: 45, design: 45 },
    fNumber: { marketing: 2, design: 2.0 },
    closeFocusM: { marketing: 0.6 },
  },

  source: {
    patentNumber: "US 4,277,149",
    example: { label: "Embodiment 7", id: "7" },
    patentYear: 1981,
    authors: ["Kunihiko Konoma"],
    assignees: ["Minolta Camera Co., Ltd."],
  },

  /* ── Elements ──
   *  Modified Gauss: L1–L3 singlets (front half), L4+L5 cemented doublet,
   *  L6 singlet (rear half).  The patent gives nd/vd values, not glass
   *  trade names; code labels stay on Abbe fallback until exact public
   *  catalog matches are sourced.
   */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.781,
      vd: 44.5,
      focalLengthMm: 53.9,
      glass: "781445 - lanthanum flint (catalog unresolved)",
      apd: false,
      role: "Front collector. Strongest single-surface power in the front half; high-index lanthanum flint reduces curvature for a given power, limiting SA and coma at full aperture.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.7495,
      vd: 50.1,
      focalLengthMm: 67.6,
      glass: "750501 - lanthanum crown (catalog unresolved)",
      apd: false,
      role: "Separated positive meniscus — the patent's key structural innovation. Provides an extra degree of freedom (air gap d4) for independent coma and astigmatism balancing.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.7006,
      vd: 30.1,
      focalLengthMm: -28.6,
      glass: "701301 - dense flint (catalog unresolved)",
      apd: false,
      role: "Principal diverging element of the front half. Strongest individual element by absolute power. Controls Petzval sum, provides chromatic over-correction, and forms the front surface of the central air lens.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.6398,
      vd: 35.3,
      focalLengthMm: -24.9,
      glass: "640353 - medium flint (catalog unresolved)",
      apd: false,
      role: "Front (negative) component of the cemented doublet. Its strongly curved front surface (r7) is the primary source of negative SA in the rear group and forms the rear surface of the diverging air lens.",
      cemented: "D1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.7545,
      vd: 50.1,
      focalLengthMm: 30.0,
      glass: "755501 - lanthanum crown (catalog unresolved)",
      apd: false,
      role: "Rear (positive) component of the cemented doublet. Shares νd = 50.1 with L2, forming a symmetric achromatic pair across the stop. The doublet L4+L5 is nearly afocal (f ≈ −535 mm combined), functioning as an aberration corrector.",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.6968,
      vd: 55.5,
      focalLengthMm: 44.7,
      glass: "697555 - lanthanum crown (catalog unresolved)",
      apd: false,
      role: "Final converging element and the principal contributor to the long BFD. Nearly flat front surface (R ≈ 622 mm) with a strongly curved rear; this reversed-curvature configuration (|r10| > |r11|) is a key patent innovation.",
    },
  ],

  /* ── Surface prescription ──
   *  All values scaled ×45 from the normalized (f = 1.0) patent data.
   *  Patent sign convention: positive R = convex toward object (center of
   *  curvature to the right), matching the project standard.
   *
   *  L4 + L5 form a cemented doublet (Group 4).
   *  Surface 8 is the cemented junction: nd = N5 (L5 glass), elemId = 5.
   *
   *  STO placed at the midpoint of patent gap d6 (see file header note).
   */
  /* (moved from asph) ── Aspherical coefficients ── */
  surfaces: [
    // ── Group 1: L1 (positive meniscus, convex to object) ──
    { label: "1", R: 37.485, d: 2.925, sd: 14.0, medium: 1 },
    { label: "2", R: 332.748, d: 0.113, sd: 13.5 },

    // ── Group 2: L2 (positive meniscus, convex to object) ──
    { label: "3", R: 19.454, d: 3.353, sd: 13.0, medium: 2 },
    { label: "4", R: 29.255, d: 1.35, sd: 11.0 },

    // ── Group 3: L3 (negative meniscus, convex to object) ──
    { label: "5", R: 69.602, d: 1.17, sd: 10.5, medium: 3 },
    { label: "6", R: 15.444, d: 4.572, sd: 10.5 },

    // ── Aperture stop (midpoint of patent d6 gap) ──
    { label: "STO", R: "flat", d: 4.572 },

    // ── Group 4: L4 + L5 cemented doublet (meniscus, concave to object) ──
    { label: "7", R: -13.01, d: 1.17, sd: 9.9, medium: 4 }, // capped by S6→S7 cross-gap sag
    { label: "8", R: -72.986, d: 3.825, sd: 10.5, medium: 5 },
    { label: "9", R: -17.667, d: 0.113, sd: 12.0 },

    // ── Group 5: L6 (biconvex positive) ──
    { label: "10", R: 622.35, d: 2.97, sd: 12.0, medium: 6 },
    { label: "11", R: -32.76, sd: 12.5 },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.646,
    description: "Unit focus — entire optical assembly translates forward along the optical axis.",
  },

  /* (moved from var) ── Variable air spacings (unit focus) ──
   *  Unit focus: entire lens translates; only BFD changes.
   *  Extension at MFD (0.6 m): Δ = f²/(d_o − f) ≈ 3.65 mm.
   */
  gaps: { "11": { label: "BF", values: [[36.063, 39.71]] } },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 2, fStops: [2, 2.8, 4, 5.6, 8, 11, 16], blades: 5 },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "G1", fromSurface: "1", toSurface: "2" },
    { text: "G2", fromSurface: "3", toSurface: "4" },
    { text: "G3", fromSurface: "5", toSurface: "6" },
    { text: "G4", fromSurface: "7", toSurface: "9" },
    { text: "G5", fromSurface: "10", toSurface: "11" },
  ],
  doublets: [{ text: "D1", fromSurface: "7", toSurface: "9" }],

  /* ── Layout tuning ── */
  layout: { scFill: 0.5, yScFill: 0.4 },
} satisfies LensDataV2Input;

export default LENS_DATA;
