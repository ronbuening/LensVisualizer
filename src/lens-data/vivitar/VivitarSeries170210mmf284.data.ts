import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — VIVITAR SERIES 1 70–210mm f/2.8–4 VMC (Version 4)       ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 4,758,073 Example 4 / Table IV (Moskovich /         ║
 * ║  Vivitar Corp.). Three-group telephoto zoom, plus–minus–plus.        ║
 * ║  14 elements / 10 groups, all spherical.                             ║
 * ║  Focus: front-group unit focus (G1 moves; G2, G3 stationary).        ║
 * ║                                                                      ║
 * ║  Zoom variable gaps: D1 (S5), D2 (S11), BFL (S24).                   ║
 * ║  G2 moves rearward, G3 moves forward; G1 stationary during zoom.     ║
 * ║  All zoom motions are monotonic — no reversing groups.               ║
 * ║                                                                      ║
 * ║  NOTE ON D2 AT WIDE:                                                 ║
 * ║    Patent Table IV prints D2 = 3.490 mm at the wide position.        ║
 * ║    Total-track conservation across zoom positions yields             ║
 * ║    D2_wide ≈ 37.49 mm (consistent with mid/tele tracks to            ║
 * ║    ±0.006 mm). The same digit-drop error appears in Table III.       ║
 * ║    The Certificate of Correction (Aug 15, 1989) does not address     ║
 * ║    this value. The corrected D2 = 37.490 is used here.               ║
 * ║                                                                      ║
 * ║  NOTE ON CLOSE-FOCUS DATA:                                           ║
 * ║    The patent does not publish close-focus spacing data for          ║
 * ║    Example 4. Close-focus S5 values are derived from a paraxial      ║
 * ║    finite-conjugate solve at the production 0.9 m MFD, treating      ║
 * ║    G1 as the front focusing unit and keeping G2/G3/BFL fixed.        ║
 * ║                                                                      ║
 * ║  NOTE ON IMAGE PLANE (2026-11-03):                                   ║
 * ║    With Table IV's three-decimal indices the printed BFL rows left   ║
 * ║    paraxial focus +0.066 / +0.223 / +0.822 mm behind the plane       ║
 * ║    (6.7 / 15.6 / 43.5 depths). BFL is re-solved per station for      ║
 * ║    paraxial focus at infinity: 38.997 / 52.352 / 64.025 ->           ║
 * ║    39.063135 / 52.575201 / 64.847396 mm; the 0.9 m close S5 rows     ║
 * ║    follow: 10.069 / 18.259 / 22.071 -> 10.007476 / 18.201373 /       ║
 * ║    21.984461 mm. Radii, indices, infinity D1/D2 rows unchanged.      ║
 * ║                                                                      ║
 * ║  NOTE ON APERTURE:                                                   ║
 * ║    Table IV prints f/NO. 2.89 / 3.49 / 4.01 and no stop diameter.    ║
 * ║    zoomApertureModel "fixed-iris": the engine opens the iris to      ║
 * ║    the wide-end real-ray radius, 15.9182 mm, and holds it. Traced    ║
 * ║    on axis: f/2.89 at 72.13 mm and f/3.46 at 134.91 mm, both on      ║
 * ║    the iris; f/4.36 at 203.79 mm on the rim of surface 8 (see        ║
 * ║    NOTE ON SEMI-DIAMETERS).                                          ║
 * ║                                                                      ║
 * ║  NOTE ON SEMI-DIAMETERS:                                             ║
 * ║    The patent prints no semi-diameters. SDs estimated from           ║
 * ║    combined marginal + chief ray traces at 60% field across all      ║
 * ║    three zoom positions, with ~8–10% mechanical clearance. Front     ║
 * ║    group constrained by the 62 mm filter thread of the later         ║
 * ║    Cosina production variant.                                        ║
 * ║    S8/S9, the facing concave surfaces of L5 and L6, are the          ║
 * ║    exception. With the printed R8 = 37.576, R9 = −40.656 and         ║
 * ║    6.210 mm spacing they meet 15.26 mm from the axis, below the      ║
 * ║    15.62 mm the f/4.01 on-axis ray reaches at 203.79 mm, so no       ║
 * ║    rim value passes that ray. Both are held at 14.45 mm, inside      ║
 * ║    the cross-gap sag limit (90% of the gap, reached at 14.506 mm).   ║
 * ║                                                                      ║
 * ║  IMPORTANT: This file describes ONLY the optical design:             ║
 * ║    ✓ Glass elements and surfaces (front element to image plane)      ║
 * ║    ✓ Aperture stop and variable zoom gaps                            ║
 * ║    ✗ DO NOT include: sensor glass, filters, mechanical parts         ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "vivitar-s1-70-210-f28-4",
  maker: "Vivitar",
  name: "VIVITAR SERIES 1 70-210mm f/2.8-4 VMC",
  subtitle: "US 4,758,073 Example 4 — Moskovich / Vivitar Corp.",

  catalog: {
    imageFormat: "135-full-frame",
    specs: ["14 ELEMENTS / 10 GROUPS", "f = 72.1–203.8 mm", "F/2.89–4.01", "2ω ≈ 33.4–12.2°", "ALL SPHERICAL"],
    elementCount: 14,
    groupCount: 10,
    focalLengthMm: { marketing: [70, 210], design: [72.13, 203.79] },
    fNumber: { marketing: 2.8, design: 2.89 },
  },

  source: {
    patentNumber: "US 4,758,073",
    example: { label: "Example 4", id: "4" },
    patentYear: 1988,
    authors: ["Jacob Moskovich"],
    assignees: ["Vivitar Corporation"],
  },

  /* ── Elements ── */
  elements: [
    // ── Group G1: Positive focusing group ──
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.785,
      vd: 26.1,
      focalLengthMm: -169.2,
      glass: "SF56A (Schott) — dense flint (catalog equivalent; supplier unspecified)",
      apd: false,
      role: "Front achromatic corrector; cemented to L2. High-dispersion partner to the FK5 crown.",
      cemented: "D1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.487,
      vd: 70.4,
      focalLengthMm: 67.6,
      glass: "FK5 (Schott) / S-FSL5 (Ohara)",
      apd: false,
      role: "Principal positive power element of G1. Low-dispersion fluor crown; cemented to L1.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.487,
      vd: 70.4,
      focalLengthMm: 164.3,
      glass: "FK5 (Schott) / S-FSL5 (Ohara)",
      apd: false,
      role: "Supplementary positive power for G1; same FK5 glass as L2.",
    },
    // ── Group G2: Negative zooming group ──
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.834,
      vd: 37.3,
      focalLengthMm: 81.2,
      glass: "834373 — dense flint (M-NBFD10 catalog match; S-LAH60/LaSF5 class)",
      apd: false,
      role: "High-index dense flint; front element of G2 first doublet. Cemented to L5.",
      cemented: "D2a",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.773,
      vd: 49.6,
      focalLengthMm: -29.6,
      glass: "S-LAH66 (OHARA)",
      apd: false,
      role: "Primary negative power of G2. High-index lanthanum crown; cemented to L4.",
      cemented: "D2a",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.64,
      vd: 60.2,
      focalLengthMm: -31.7,
      glass: "S-BSM81 (OHARA)",
      apd: false,
      role: "Secondary negative power in G2. Barium crown; cemented to L7.",
      cemented: "D2b",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.805,
      vd: 25.5,
      focalLengthMm: 57.2,
      glass: "SF6 (Schott) / S-TIH6 (Ohara)",
      apd: false,
      role: "High-dispersion chromatic corrector in G2 second doublet; cemented to L6.",
      cemented: "D2b",
    },
    // ── Group G3a: Main positive power subgroup ──
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.487,
      vd: 70.4,
      focalLengthMm: 128.6,
      glass: "FK5 (Schott) / S-FSL5 (Ohara)",
      apd: false,
      role: "Weak positive element at front of G3a; low-dispersion fluor crown.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Positive Meniscus",
      nd: 1.589,
      vd: 61.3,
      focalLengthMm: 148.7,
      glass: "SK5 (Schott)",
      apd: false,
      role: "Supplementary positive in G3a relay. Barium crown for oblique-aberration control.",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.487,
      vd: 70.4,
      focalLengthMm: 55.5,
      glass: "FK5 (Schott) / S-FSL5 (Ohara)",
      apd: false,
      role: "Strong positive in G3a achromatic doublet; cemented to L11.",
      cemented: "D3a",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconcave Negative",
      nd: 1.805,
      vd: 25.5,
      focalLengthMm: -69.2,
      glass: "SF6 (Schott) / S-TIH6 (Ohara)",
      apd: false,
      role: "Chromatic corrector in G3a doublet; FK5/SF6 achromat pairing. Cemented to L10.",
      cemented: "D3a",
    },
    // ── Group G3b: Field corrector subgroup ──
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Biconvex Positive",
      nd: 1.603,
      vd: 38.0,
      focalLengthMm: 77.6,
      glass: "F5 (Schott) / S-TIM5 (Ohara)",
      apd: false,
      role: "Unusual positive in high-dispersion barium flint; pre-corrects lateral chromatic aberration.",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Negative Meniscus",
      nd: 1.834,
      vd: 37.3,
      focalLengthMm: -39.2,
      glass: "834373 — dense flint (M-NBFD10 catalog match; S-LAH60/LaSF5 class)",
      apd: false,
      role: "Field flattener. Strong high-index negative power near the image plane counteracts Petzval curvature.",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.762,
      vd: 26.6,
      focalLengthMm: 140.8,
      glass: "SF14 (Schott) / S-TIH14 (Ohara)",
      apd: false,
      role: "Final element; high-dispersion glass in a positive element corrects lateral color.",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients (all-spherical design) ── */
  surfaces: [
    // ── G1: Positive focusing group (L1–L3) ──
    { label: "1", R: 58.324, d: 3.0, sd: 29.0, medium: 1 },
    { label: "2", R: 39.608, d: 12.0, sd: 28.0, medium: 2 }, // L1→L2 cemented junction
    { label: "3", R: -175.64, d: 0.1, sd: 26.0 }, // L2 rear → air
    { label: "4", R: 61.445, d: 4.3, sd: 26.0, medium: 3 },
    { label: "5", R: 258.513, sd: 24.5 }, // L3 rear → air (D1, variable)

    // ── G2: Negative zooming group (L4–L7) ──
    { label: "6", R: -491.316, d: 3.4, sd: 20.0, medium: 4 },
    { label: "7", R: -59.685, d: 1.8, sd: 19.0, medium: 5 }, // L4→L5 cemented junction
    { label: "8", R: 37.576, d: 6.21, sd: 14.45 }, // L5 rear → air
    { label: "9", R: -40.656, d: 1.8, sd: 14.45, medium: 6 },
    { label: "10", R: 41.069, d: 4.4, sd: 19.0, medium: 7 }, // L6→L7 cemented junction
    { label: "11", R: 364.418, sd: 19.0 }, // L7 rear → air (D2, variable; corrected from 3.490)

    // ── G3a: Main positive power subgroup (L8–L11) ──
    { label: "12", R: 115.149, d: 3.8, sd: 21.5, medium: 8 },
    { label: "13", R: -135.833, d: 0.1, sd: 21.5 }, // L8 rear → air
    { label: "14", R: 63.229, d: 3.6, sd: 21.5, medium: 9 },
    { label: "15", R: 222.51, d: 0.1, sd: 21.0 }, // L9 rear → air
    { label: "16", R: 47.681, d: 7.7, sd: 21.0, medium: 10 },
    { label: "17", R: -59.094, d: 2.2, sd: 19.5, medium: 11 }, // L10→L11 cemented junction
    { label: "18", R: 981.386, d: 6.7, sd: 18.5 }, // L11 rear → air (6.70 mm to stop)

    // ── Aperture stop (6.70 mm after S18; 19.258 mm before S19) ──
    { label: "STO", R: "flat", d: 19.258 },

    // ── G3b: Field corrector subgroup (L12–L14) ──
    { label: "19", R: 251.278, d: 4.1, sd: 15.5, medium: 12 },
    { label: "20", R: -57.139, d: 14.178, sd: 15.0 }, // L12 rear → air
    { label: "21", R: -25.51, d: 2.2, sd: 12.5, medium: 13 },
    { label: "22", R: -120.287, d: 0.2, sd: 12.8 }, // L13 rear → air
    { label: "23", R: 321.054, d: 2.4, sd: 12.8, medium: 14 },
    { label: "24", R: -160.611, sd: 13.0 }, // L14 rear → air (BFL, variable)
  ],

  zoom: {
    /* (moved from zoomPositions) ── Zoom positions ── */
    /* (moved from nominalFno) ── Aperture configuration ── */
    stations: [
      { focalLengthMm: 72.132, nominalFNumber: 2.89, published: true, label: "Wide" },
      { focalLengthMm: 134.911, nominalFNumber: 3.49, published: true },
      { focalLengthMm: 203.786, nominalFNumber: 4.01, published: true, label: "Tele" },
    ],
    apertureModel: "fixed-iris",
    step: 0.004,
  },
  sensorStack: {
    source: "none",
    note: "This historical prescription specifies no digital camera or sensor glass at the image plane.",
    comparisonAir: true,
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.9,
    description: "Front-group unit focus. G1 extends forward for close focus; G2 and G3 stationary during focus.",
  },

  /* (moved from var) ── Variable air spacings (zoom + front-group focus) ──
   *  D1 (S5): G1–G2 gap. Increases wide→tele (G2 moves rearward), and
   *    increases again during close focus as G1 extends toward the object.
   *    Close-focus endpoints are derived from a paraxial finite-conjugate
   *    solve at the production 0.9 m MFD: ΔG1 = 7.507 / 7.509 / 7.516 mm.
   *  D2 (S11): G2–G3 gap. Decreases wide→tele (G3 moves forward).
   *    Wide-position D2 corrected from patent's 3.490 to 37.490 (total-track conservation).
   *  BFL (S24): Back focal length. Increases wide→tele; unchanged by front-group focus.
   *    Re-solved per station for paraxial focus at infinity (printed 38.997 / 52.352 / 64.025).
   */
  gaps: {
    // app-derived close (kf1) rows were 10.069 / 18.259 / 22.071; re-solved at 0.9 m after the BF re-solve
    "5": {
      label: "D1",
      values: [
        [2.5, 10.007476],
        [10.692, 18.201373],
        [14.468, 21.984461],
      ],
    },
    "11": {
      label: "D2",
      values: [
        [37.49, 37.49],
        [15.947, 15.947],
        [0.5, 0.5],
      ],
    },
    // printed 38.997 / 52.352 / 64.025 (Table IV); re-solved for paraxial focus at infinity, zoom-only
    "24": {
      label: "BF",
      values: [
        [39.063135, 39.063135],
        [52.575201, 52.575201],
        [64.847396, 64.847396],
      ],
    },
  },

  aperture: { fStops: [2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 9 },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "G1 (focus)", fromSurface: "1", toSurface: "5" },
    { text: "G2 (zoom)", fromSurface: "6", toSurface: "11" },
    { text: "G3 (zoom)", fromSurface: "12", toSurface: "24" },
  ],
  doublets: [
    { text: "L1–L2", fromSurface: "1", toSurface: "3" },
    { text: "L4–L5", fromSurface: "6", toSurface: "8" },
    { text: "L6–L7", fromSurface: "9", toSurface: "11" },
    { text: "L10–L11", fromSurface: "16", toSurface: "18" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.45, yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
