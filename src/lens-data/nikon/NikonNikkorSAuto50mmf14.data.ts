import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           LENS DATA — NIKON NIKKOR-S AUTO 50mm f/1.4               ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 3,560,079 Example 1 (Nippon Kogaku K.K.).         ║
 * ║  Modified Gauss type for SLR with extended back focus (0.75f).     ║
 * ║  7 elements / 5 groups, 0 aspherical surfaces.                    ║
 * ║  Focus: unit focus (entire lens translates).                       ║
 * ║                                                                    ║
 * ║  NOTE ON SCALING:                                                  ║
 * ║    Patent normalized to f = 1.0. All R, d, sd values scaled       ║
 * ║    ×49.99 to production f ≈ 50 mm.                                ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Patent does not list semi-diameters. Estimated from paraxial    ║
 * ║    marginal ray trace at f/1.4 with ~8–10% mechanical clearance,  ║
 * ║    constrained by 52 mm filter thread (front SD ≈ 23 mm),         ║
 * ║    slope limits, and cross-gap sag intrusion checks.              ║
 * ║                                                                    ║
 * ║  Fresh Fig.1/PDF1: S5 cut6.15/cap12.704/outer16.5; S6 cap12.5    ║
 * ║  land16.5. Rear paired rises remove inherited nominal f/1.4 clips. ║
 * ║  Source-scaled front contours remain bounded by existing caps.    ║
 * ║                                                                    ║
 * ║  IMPORTANT: This file describes ONLY the optical design:           ║
 * ║    ✓ Glass elements and surfaces (front element to image plane)   ║
 * ║    ✓ Aperture stop and variable focus/zoom gaps                   ║
 * ║    ✗ DO NOT include: sensor glass, filters, mechanical parts      ║
 * ║    ✗ DO NOT include: parent/donor designs (use final design only) ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "nikkor-s-auto-50mm-f14",
  maker: "Nikon",
  name: "NIKON NIKKOR-S AUTO 50mm f/1.4",
  subtitle: "US 3,560,079 EXAMPLE 1 — NIPPON KOGAKU / WAKIMOTO & SHIMIZU",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: ["7 ELEMENTS / 5 GROUPS", "f ≈ 50.0 mm", "F/1.4", "2ω ≈ 46°", "ALL SPHERICAL"],
    elementCount: 7,
    groupCount: 5,
    /* ── Explicit metadata fields ── */
    focalLengthMm: { marketing: 50, design: 49.99 },
    fNumber: { marketing: 1.4, design: 1.4 },
    closeFocusM: { marketing: 0.6 },
  },

  source: {
    patentNumber: "US 3,560,079",
    example: { label: "Example 1", id: "1" },
    patentYear: 1971,
    authors: ["Zenji Wakimoto", "Yoshiyuki Shimizu"],
    assignees: ["Nippon Kogaku K.K."],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.66446,
      vd: 35.9,
      focalLengthMm: 80.6,
      glass: "J-BASF2 (Hikari; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Front positive meniscus. Collects incoming light and begins convergence; high-dispersion flint provides chromatic balance globally rather than locally.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.6935,
      vd: 53.4,
      focalLengthMm: 43.1,
      glass: "S-LAL13 (Ohara; approximate catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Front doublet positive component. Thick lanthanum crown near-plano-convex that carries the primary chromatic correction load in the front group.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.64831,
      vd: 33.8,
      focalLengthMm: -25.7,
      glass: "SF12 (Sumita; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Front doublet negative component. Thin dense flint that provides diverging power for Petzval balance and achromatism against L2.",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.69895,
      vd: 30.1,
      focalLengthMm: -22.5,
      glass: "S-TIM35 (Ohara; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Rear doublet negative component. Highest-dispersion glass in the system; its strongly curved front surface r₆ is the dominant source of both spherical aberration and its correction.",
      cemented: "D2",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.713,
      vd: 53.9,
      focalLengthMm: 35.3,
      glass: "S-LAL8 (Ohara; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Rear doublet positive component. Thick lanthanum crown symmetric to L2 about the stop; provides achromatism against L4 and positive convergence for image formation.",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.6779,
      vd: 55.5,
      focalLengthMm: 63.3,
      glass: "LAC12 (Hoya; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "First element of the split rear group. Positive meniscus concave toward object; works with L7 to correct coma introduced by the rear doublet — the key innovation over the predecessor 5.8cm f/1.4.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.713,
      vd: 53.9,
      focalLengthMm: 99.7,
      glass: "S-LAL8 (Ohara; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Final collecting element. Near-plano-convex biconvex with nearly flat rear surface to minimize last-surface aberration contribution. Same source material coordinates as L5.",
    },
  ],

  /* ── Surface prescription ──
   *  Patent US 3,560,079 Example 1, normalized f = 1.0, scaled ×49.99 to 50 mm.
   *  All surfaces spherical. Stop inferred at center of d₅ gap from FIG. 1.
   */
  /* (moved from asph) ── Aspherical coefficients ── */
  surfaces: [
    { label: "1", R: 38.2662, d: 6.2986, sd: 23.0, medium: 1 }, // L1 front
    { label: "2", R: 125.2362, d: 0.095, sd: 23.0 }, // L1 rear → air
    { label: "3", R: 28.6734, d: 8.4281, sd: 19.5, medium: 2 }, // L2 front (D1)
    { label: "4", R: 620.0624, d: 1.6446, sd: 16.5, medium: 3 }, // L2→L3 junction (D1)
    { label: "5", R: 16.1963, d: 8.1381, sd: 16.5, rimCutDepthMm: 6.15 }, // L3 rear → air (to stop)
    { label: "STO", R: "flat", d: 8.1381 }, // Aperture stop — centered in d₅ (inferred from FIG. 1)
    { label: "6", R: -14.4567, d: 2.0345, sd: 12.5, rimExtensionSd: 16.5, medium: 4 }, // L4 front (D2)
    { label: "7", R: -193.7554, d: 8.2331, sd: 16.5, medium: 5 }, // L4→L5 junction (D2)
    { label: "8", R: -22.6698, d: 0.195, sd: 16.5 }, // L5 rear → air
    { label: "9", R: -116.2533, d: 4.164, sd: 17.2, medium: 6 }, // L6 front
    { label: "10", R: -31.7777, d: 0.095, sd: 17.2 }, // L6 rear → air
    { label: "11", R: 77.5022, d: 3.0993, sd: 19.0, medium: 7 }, // L7 front
    { label: "12", R: -843.6759, sd: 19.0 }, // L7 rear → image (BFD)
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 37.489 mm air gap after surface 12 ends within 0.001 mm of paraxial focus.",
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.641,
    description: "Unit focus — entire optical assembly translates along the optical axis. 7-blade aperture diaphragm.",
  },

  /* (moved from var) ── Variable air spacings (unit focus) ──
   *  Unit focus: entire lens translates; only BFD changes.
   *  Close focus at 0.6 m: extension ≈ f²/(MFD − f) ≈ 4.55 mm.
   */
  gaps: { "12": { label: "BF", values: [[37.4886, 42.034]] } },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 1.4, fStops: [1.4, 2, 2.8, 4, 5.6, 8, 11, 16] },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "I", fromSurface: "1", toSurface: "2" },
    { text: "II", fromSurface: "3", toSurface: "5" },
    { text: "III", fromSurface: "6", toSurface: "8" },
    { text: "IV", fromSurface: "9", toSurface: "10" },
    { text: "V", fromSurface: "11", toSurface: "12" },
  ],
  doublets: [
    { text: "D1", fromSurface: "3", toSurface: "5" },
    { text: "D2", fromSurface: "6", toSurface: "8" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.5, yScFill: 0.35 },
} satisfies LensDataV2Input;

export default LENS_DATA;
