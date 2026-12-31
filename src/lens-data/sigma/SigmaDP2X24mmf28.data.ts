import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           LENS DATA — SIGMA DP2X 24mm f/2.8                       ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: JP 2010-101979 A (特開2010-101979), Example 5       ║
 * ║  (Sigma Corporation / Noriyuki Ogasahara).                         ║
 * ║  Retrofocus imaging system for large digital sensors.              ║
 * ║  7 elements / 6 groups, 2 aspherical surfaces.                     ║
 * ║  Focus: Rear focus — G2 (L7) moves toward object for close focus. ║
 * ║                                                                    ║
 * ║  NOTE ON CLOSE-FOCUS SPACINGS:                                     ║
 * ║    The patent tables variable gaps at ∞, 1000 mm, and 500 mm      ║
 * ║    only. The Sigma DP2x close focus is 280 mm. The close-focus    ║
 * ║    var values (D12 = 5.7909, Bf = 26.1696) were computed by       ║
 * ║    paraxial back-solve at 280 mm object distance; they are not     ║
 * ║    patent-listed.                                                  ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    SDs for L1–L4 (surfaces 1–8) are constrained below the raw     ║
 * ║    10%-clearance ray-trace values by cross-gap sag intrusion       ║
 * ║    limits. The binding constraints are the L1r→L2f air gap        ║
 * ║    (3.768 mm) limiting both surfaces to ≤ 7.71 mm, and the        ║
 * ║    L2r→L3f air gap (0.916 mm) limiting both surfaces to ≤ 7.80   ║
 * ║    mm. The L6 rear SD is limited to 8.8 mm by element edge        ║
 * ║    thickness (ET = 0.24 mm at that SD). The stop radius is        ║
 * ║    derived from the design f-number F2.9129 (5.30 mm), with no    ║
 * ║    clearance margin; the marketed aperture is f/2.8.              ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "sigma-dp2x-24mmf28",
  maker: "Sigma",
  name: "SIGMA 24mm f/2.8 (Sigma DP2x)",
  subtitle: "JP 2010-101979 A EXAMPLE 5 — SIGMA / OGASAHARA",

  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "aps-c",
    specs: ["7 ELEMENTS / 6 GROUPS", "f ≈ 24.1 mm", "F/2.8", "2ω ≈ 56.8°", "2 ASPHERICAL SURFACES"],
    elementCount: 7,
    groupCount: 6,
    /* ── Metadata ── */
    focalLengthMm: { marketing: 24.2, design: 24.1472 },
    fNumber: { marketing: 2.8, design: 2.9129 },
    closeFocusM: { marketing: 0.28 },
  },

  source: {
    patentNumber: "JP 2010-101979 A",
    example: { label: "Numerical Example 5", id: "5" },
    patentYear: 2010,
    authors: ["Noriyuki Ogasawara"],
    assignees: ["Sigma Corporation"],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Neg. Meniscus (convex front)",
      nd: 1.713,
      vd: 53.94,
      focalLengthMm: -26.9,
      glass: "S-LAL8 (OHARA)",
      apd: false,
      role: "Primary retrofocus negative element; bends chief rays outward to establish the characteristic large principal-ray divergence of the G1a pre-stop group.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.60342,
      vd: 38.01,
      focalLengthMm: -25.1,
      glass: "S-TIM5 (≈) (OHARA)",
      apd: false,
      role: "Symmetric biconcave secondary negative element; adds retrofocus power while its equal-and-opposite radii suppress intrinsic coma contribution to third order.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.83481,
      vd: 42.72,
      focalLengthMm: 45.9,
      glass: "S-LAH55 / TAFD5 (OHARA / HOYA)",
      apd: false,
      role: "First positive element in G1a; begins convergence of the ray bundle after the two negatives. High index (nd = 1.835) keeps element thin and compact.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 40.8,
      focalLengthMm: 18.2,
      glass: "N-LASF41A / TaFD30 (Schott / HOYA)",
      apd: false,
      role: "Dominant collector; the strongest single element (fl ≈ 18 mm) and the highest-index glass in the design. Its strongly asymmetric biconvex form places maximum refractive work immediately before the aperture stop to minimise high-order spherical aberration.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.72825,
      vd: 28.32,
      focalLengthMm: -13.1,
      glass: "E-FD10 (HOYA) / S-TIH10 class (728283 dense flint; exact coordinate, supplier unspecified)",
      apd: false,
      role: "Flint-first front element of the cemented achromatic doublet G1b. High-dispersion dense flint (νd = 28.3) provides the chromatic corrector's diverging component and the primary spectral balancing for G1a's accumulated chromatic imbalance.",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive (1× Asph)",
      nd: 1.7418,
      vd: 49.23,
      focalLengthMm: 12.7,
      glass: "S-LAM60 (OHARA)",
      apd: false,
      role: "Crown rear element of doublet G1b. Combined with L5 (Δν = 20.9), corrects axial colour. Its aspherical rear surface (surface 12A) corrects spherical aberration in a stop-proximate position that minimises coma introduction.",
      cemented: "D1",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Pos. Meniscus (1× Asph)",
      nd: 1.58763,
      vd: 61.09,
      focalLengthMm: 69.4,
      glass: "BaCD / SK family (various)",
      apd: false,
      role: "Sole focusing element (G2). Rear-focus meniscus with convex image-side face; translates toward object for close focus. Low-dispersion glass (νd = 61) minimises chromatic focus shift during independent axial travel. Aspherical rear surface (14A) corrects distortion and field curvature.",
    },
  ],

  /* ── Surfaces ── */
  /* (moved from asph) ── Aspherical coefficients ── */
  surfaces: [
    { label: "1", R: 46.7657, d: 1.0, sd: 10.5, medium: 1 }, // L1 front
    { label: "2", R: 13.617, d: 3.7677, sd: 9.0 }, // L1 rear → air
    { label: "3", R: -30.3452, d: 0.8, sd: 7.5, medium: 2 }, // L2 front
    { label: "4", R: 30.3452, d: 0.9158, sd: 7.5 }, // L2 rear → air
    { label: "5", R: 156.21, d: 2.2164, sd: 8.0, medium: 3 }, // L3 front
    { label: "6", R: -50.8028, d: 0.7032, sd: 8.5 }, // L3 rear → air
    { label: "7", R: 22.9236, d: 3.3836, sd: 9.0, medium: 4 }, // L4 front
    { label: "8", R: -53.9477, d: 5.3, sd: 8.5 }, // L4 rear → air
    { label: "STO", R: "flat", d: 5.3072 }, // aperture stop; radius derived from the design f-number
    { label: "10", R: -15.3911, d: 0.8, sd: 7.7, medium: 5 }, // L5 front (doublet)
    { label: "11", R: 24.9748, d: 4.4049, sd: 8.1, medium: 6 }, // L5/L6 junction — elemId: 6
    {
      label: "12A",
      R: -15.1814,
      sd: 8.8,
      asphere: { K: 0, A4: 3.046922e-5, A6: 1.288985e-7, A8: -8.073659e-10, A10: 1.215549e-11 },
    }, // L6 rear (asph) → air; var D12
    { label: "13", R: -127.469, d: 2.5658, sd: 12.3, medium: 7 }, // L7 front
    {
      label: "14A",
      R: -31.1114,
      sd: 12.8,
      asphere: { K: 0, A4: 9.111786e-6, A6: -6.004492e-9, A8: 1.09587e-9, A10: -5.418634e-12, A12: 0, A14: 0 },
    }, // L7 rear (asph) → image; var Bf
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 22.635 mm air gap after surface 14A ends within 0.001 mm of paraxial focus.",
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.343,
    description:
      "Rear focus: G2 (L7) translates toward object for close focus, shortening D12 while BF increases. G1 (including stop and doublet G1b) is mechanically fixed.",
  },

  /* (moved from var) ── Variable air spacings ── */
  // G2 (L7) translates toward object for close focus.
  // D12 (surface 12A → L7 front) shortens; Bf (L7 rear → image) lengthens.
  // Close-focus values at 280 mm are paraxially back-solved (not patent-tabulated;
  // patent documents to 500 mm only). D12 + Bf = 31.9605 mm at all distances.
  gaps: {
    "12A": { label: "D12", values: [[9.3255, 5.7909]] }, // [d_∞, d_280mm]
    "14A": { label: "BF", values: [[22.635, 26.1696]] }, // [Bf_∞, Bf_280mm]
  },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 2.9129, fStops: [2.9129, 4, 5.6, 8, 11] },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "G1a", fromSurface: "1", toSurface: "8" },
    { text: "G1b", fromSurface: "10", toSurface: "12A" },
    { text: "G2", fromSurface: "13", toSurface: "14A" },
  ],
  doublets: [{ text: "D1", fromSurface: "10", toSurface: "12A" }],

  /* ── Layout tuning ── */
  layout: { scFill: 0.5, yScFill: 0.35 },
} satisfies LensDataV2Input;

export default LENS_DATA;
