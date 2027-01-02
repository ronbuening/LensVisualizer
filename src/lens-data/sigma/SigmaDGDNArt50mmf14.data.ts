import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           LENS DATA — SIGMA 50mm F1.4 DG DN | Art                  ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: JP 2023-183894 A, Example 1 (Sigma / Y. Yamamoto).  ║
 * ║  Modified double-Gauss variant: positive front GF, positive rear   ║
 * ║  GR with single-element inner focus.                               ║
 * ║  14 elements / 11 groups, 3 aspherical lenses (5 surfaces).       ║
 * ║  Focus: single-element inner focus (GR1, L8 moves).               ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Outer heights estimated from JP2023183894A Fig. 1 and         ║
 * ║    Sigma's production section. S4/5 and S24/25 retain their        ║
 * ║    clear radii with flat lands. S16A has a rear shoulder.          ║
 * ║                                                                    ║
 * ║  NOTE ON CLOSE FOCUS:                                              ║
 * ║    Patent documents infinity and 1.0 m only. Close-focus gaps      ║
 * ║    at MFD = 0.45 m (manufacturer spec) solved via paraxial         ║
 * ║    marginal-ray brentq on the patent prescription.                 ║
 * ║                                                                    ║
 * ║  IMPORTANT: This file describes ONLY the optical design:           ║
 * ║    ✓ Glass elements and surfaces (front element to image plane)   ║
 * ║    ✓ Aperture stop and variable focus gaps                        ║
 * ║    ✗ DO NOT include: sensor glass, filters, mechanical parts      ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "sigma-50f14-dgdn-art",
  maker: "Sigma",
  name: "SIGMA 50mm f/1.4 DG DN | Art",
  subtitle: "JP 2023-183894 A Example 1 — Sigma / Yamamoto",

  catalog: {
    lensMounts: ["sony-fe", "l-mount"],
    imageFormat: "135-full-frame",
    specs: [
      "14 ELEMENTS / 11 GROUPS",
      "f = 48.72 mm",
      "F/1.45",
      "2ω = 46.49°",
      "3 ASPHERICAL LENSES (5 SURFACES)",
      "1 SLD ELEMENT",
    ],
    elementCount: 14,
    groupCount: 11,
    focalLengthMm: { marketing: 50, design: 48.72 },
    fNumber: { marketing: 1.4, design: 1.45 },
  },

  source: {
    patentNumber: "JP 2023-183894 A",
    example: { label: "Numerical Example 1", id: "1" },
    patentYear: 2023,
    authors: ["Yukihiro Yamamoto"],
    assignees: ["Sigma Corporation"],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.92286,
      vd: 20.88,
      focalLengthMm: 73.5,
      glass: "E-FDS1 (HOYA)",
      apd: false,
      role: "Ultra-high-index front positive; reduces curvatures and downstream element diameters (GF11).",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.51742,
      vd: 52.15,
      focalLengthMm: -48.0,
      glass: "E-CF6 (HOYA)",
      apd: false,
      role: "Low-index negative for distortion and Petzval correction (GF12).",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: -41.5,
      glass: "S-TIH6 (OHARA)",
      apd: false,
      role: "Dense flint; paired with L2 for distortion / Petzval balance (GF13). f_L23 = −19.52 mm.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive (2× Asph)",
      nd: 1.7645,
      vd: 49.1,
      focalLengthMm: 45.6,
      glass: "L-LAH91 (OHARA catalog-equivalent; patent supplier unspecified)",
      apd: false,
      role: "Primary spherical aberration corrector; hyperboloidal front surface (K = −2.02) (GF2).",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.59282,
      vd: 68.62,
      focalLengthMm: 43.1,
      glass: "FCD515 (HOYA) — SLD fluorophosphate crown",
      apd: "inferred",
      apdNote: "Highest νd in prescription; manufacturer designates this as the SLD element.",
      role: "SLD crown in axial-color-correcting cemented doublet with L6 (GF2). Doublet f = +151.5 mm.",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.69895,
      vd: 30.05,
      focalLengthMm: -57.1,
      glass: "E-FD15 (HOYA)",
      apd: false,
      role: "Short flint partner to L5 SLD crown; chromatic correction in GF2.",
      cemented: "D1",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 40.8,
      focalLengthMm: 60.7,
      glass: "S-LAH58 (OHARA)",
      apd: false,
      role: "Lanthanum crown; final convergence in GF2 before aperture stop.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.59201,
      vd: 67.02,
      focalLengthMm: -64.2,
      glass: "Aspherical mold glass (592/670, FCD505 class)",
      apd: false,
      role: "FOCUS ELEMENT (GR1). Single negative meniscus driven by HLA linear motor. Low-dispersion mold glass minimizes chromatic focus shift.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.755,
      vd: 52.32,
      focalLengthMm: 25.2,
      glass: "J-LASKH2 (Hikari, 755523 lanthanum crown)",
      apd: false,
      role: "Crown element of rear achromatic doublet (GR2F). Doublet f = +223.7 mm.",
      cemented: "D2",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Negative Meniscus",
      nd: 1.85451,
      vd: 25.15,
      focalLengthMm: -27.6,
      glass: "NBFD25 (HOYA, 855252)",
      apd: false,
      role: "Flint partner in rear achromatic doublet (GR2F).",
      cemented: "D2",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 2.001,
      vd: 29.13,
      focalLengthMm: 34.5,
      glass: "TAFD55 (HOYA)",
      apd: false,
      role: "Ultra-high-index positive; strongest converging singlet in rear group. nd = 2.001 minimizes Petzval per unit power (GR2F).",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Biconvex Positive",
      nd: 1.94595,
      vd: 17.98,
      focalLengthMm: 61.5,
      glass: "FDS18 (HOYA, ultra-dispersive flint)",
      apd: false,
      role: "Ultra-dispersive short flint (νd < 18); lateral chromatic correction at large chief ray heights (GR2R). Doublet f = −97.8 mm.",
      cemented: "D3",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Biconcave Negative",
      nd: 1.62004,
      vd: 36.3,
      focalLengthMm: -37.2,
      glass: "S-TIM2 (OHARA)",
      apd: false,
      role: "Medium flint; chromatic and Petzval partner to L12 in field-flattening doublet (GR2R).",
      cemented: "D3",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Neg. Meniscus (1× Asph)",
      nd: 1.68948,
      vd: 31.02,
      focalLengthMm: -109.8,
      glass: "L-TIM28 (OHARA)",
      apd: false,
      role: "Final field-flattening element with aspherical rear surface; shapes residual field curvature and astigmatism across the image circle (GR2R).",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ── */
  surfaces: [
    // ── GF1: Negative front subgroup (L1, L2, L3) ──
    { label: "1", R: 75.1052, d: 8.0761, sd: 30.3, medium: 1 },
    { label: "2", R: -663.2678, d: 3.2104, sd: 30.3 },
    { label: "3", R: -221.0442, d: 1.3, sd: 25.9, medium: 2 },
    { label: "4", R: 28.0267, d: 12.2601, sd: 18.3, rimExtensionSd: 25.9 },
    { label: "5", R: -43.0741, d: 1.2859, sd: 18.3, rimExtensionSd: 20.4, medium: 3 },
    { label: "6", R: 150.887, d: 1.0283, sd: 20.4 },

    // ── GF2: Positive rear subgroup (L4 asph, L5+L6 cemented, L7) ──
    {
      label: "7A",
      R: 89.29,
      d: 7.4823,
      sd: 20.6,
      medium: 4,
      asphere: {
        K: -2.0205,
        A4: -2.8022e-6,
        A6: -1.9538e-9,
        A8: 3.3127e-11,
        A10: -2.6429e-13,
        A12: 1.2732e-15,
        A14: -3.5497e-18,
        A16: 5.3556e-21,
        A18: -3.3225e-24,
        A20: 0,
      },
    },
    {
      label: "8A",
      R: -55.1739,
      d: 0.5621,
      sd: 20.6,
      asphere: {
        K: 0.3182,
        A4: 1.1423e-6,
        A6: -1.6319e-9,
        A8: 1.2848e-11,
        A10: -8.069e-14,
        A12: 3.8126e-16,
        A14: -1.1181e-18,
        A16: 1.8667e-21,
        A18: -1.2695e-24,
        A20: 0,
      },
    },
    { label: "9", R: 76.095, d: 10.974, sd: 21.1, medium: 5 },
    { label: "10", R: -36.3741, d: 1.2, sd: 21.1, medium: 6 },
    { label: "11", R: -419.5413, d: 0.15, sd: 21.1 },
    { label: "12", R: 249.5104, d: 5.3632, sd: 21.1, medium: 7 },
    { label: "13", R: -67.6164, d: 2.3076, sd: 21.1 },

    // ── Aperture stop ──
    { label: "STO", R: "flat" },

    // ── GR1: Focus element (L8, both surfaces aspherical) ──
    {
      label: "15A",
      R: 89.357,
      d: 1.8779,
      sd: 17.8,
      medium: 8,
      asphere: {
        K: 0,
        A4: -3.00787e-5,
        A6: 1.93193e-7,
        A8: -1.11198e-9,
        A10: 4.90017e-12,
        A12: -1.69805e-14,
        A14: 4.46514e-17,
        A16: -7.37293e-20,
        A18: 5.31567e-23,
        A20: 0,
      },
    },
    {
      label: "16A",
      R: 26.4444,
      sd: 16.0,
      rimExtensionSd: 17.8,
      asphere: { K: 0, A4: -3.2846e-5, A6: 1.8693e-7, A8: -9.2909e-10, A10: 2.5316e-12, A12: -2.7979e-15, A14: 0 },
    },

    // ── GR2F: Positive relay (L9+L10 cemented, L11) ──
    { label: "17", R: 143.6922, d: 10.0848, sd: 15.8, medium: 9 },
    { label: "18", R: -21.2474, d: 0.9, sd: 15.8, medium: 10 },
    { label: "19", R: -220.4492, d: 0.15, sd: 15.8 },
    { label: "20", R: 78.1343, d: 5.6421, sd: 16.5, medium: 11 },
    { label: "21", R: -59.5828, d: 0.15, sd: 16.5 },

    // ── GR2R: Negative field flattener (L12+L13 cemented, L14 asph) ──
    { label: "22", R: 202.6288, d: 3.5861, sd: 16.3, medium: 12 },
    { label: "23", R: -80.8939, d: 1.0025, sd: 16.3, medium: 13 },
    { label: "24", R: 32.3684, d: 6.7925, sd: 14.0, rimExtensionSd: 16.3 },
    { label: "25", R: -35.5202, d: 2.1, sd: 14.0, rimExtensionSd: 16.7, medium: 14 },
    {
      label: "26A",
      R: -68.5557,
      d: 19.3272,
      sd: 16.7,
      asphere: {
        K: 0,
        A4: 1.0284e-5,
        A6: 6.2726e-9,
        A8: -7.0515e-11,
        A10: 1.8284e-12,
        A12: -1.6967e-14,
        A14: 7.8024e-17,
        A16: -1.7394e-19,
        A18: 1.4654e-22,
        A20: 0,
      },
    },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 19.327 mm air gap after surface 26A ends within 0.001 mm of paraxial focus.",
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.45,
    description:
      "Single-element inner focus. L8 (GR1) — negative meniscus with 2× aspherical surfaces — translates toward image. GF, stop, and GR2 fixed. HLA linear motor drive.",
  },

  /* (moved from var) ── Variable air spacings (inner focus) ──
   *  L8 (GR1) translates toward image during infinity → close focus.
   *  d14 (STO → L8) increases, d16 (L8 → L9) decreases. BF is fixed.
   *  Patent documents INF and 1.0 m; close-focus at MFD = 0.45 m
   *  solved by paraxial brentq on the patent prescription.
   *
   *  INF:    d14 = 3.5500,  d16 = 16.8119
   *  1.0 m:  d14 = 6.7551,  d16 = 13.6068  (patent)
   *  0.45 m: d14 = 12.3996, d16 =  7.9623  (computed)
   */
  gaps: { STO: { label: "D14", values: [[3.55, 12.3996]] }, "16A": { label: "BF", values: [[16.8119, 7.9623]] } },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 1.45, fStops: [1.45, 2, 2.8, 4, 5.6, 8, 11, 16] },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "GF (Front)", fromSurface: "1", toSurface: "13" },
    { text: "GR (Rear)", fromSurface: "15A", toSurface: "26A" },
  ],
  doublets: [
    { text: "D1", fromSurface: "9", toSurface: "11" },
    { text: "D2", fromSurface: "17", toSurface: "19" },
    { text: "D3", fromSurface: "22", toSurface: "24" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.5, yScFill: 0.35 },
} satisfies LensDataV2Input;

export default LENS_DATA;
