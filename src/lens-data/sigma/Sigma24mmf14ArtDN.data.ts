import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           LENS DATA — SIGMA 24mm F1.4 DG DN | Art                  ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: JP 2023-074094 A, Example 1 (Sigma / R. Shioda).    ║
 * ║  Five-group fast full-frame wide-angle: N-P-P-N-P, stop after G3. ║
 * ║  17 elements / 14 groups, 8 aspherical surfaces on 4 elements.    ║
 * ║  Focus: G2 only; d10 and d12 exchange 4.0051 mm of spacing.       ║
 * ║                                                                    ║
 * ║  NOTE ON SCALING:                                                  ║
 * ║    Prescription is unscaled from the patent. Patent lists f=23.86 ║
 * ║    mm and F1.46; a d-line spherical-base paraxial trace gives     ║
 * ║    EFL=23.8610 mm and paraxial BFD=21.7798 mm and reproduces the  ║
 * ║    published group focal lengths, with the variable spacings the  ║
 * ║    patent prints under Example 2 (see below).                     ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Patent omits clear apertures. SD values are estimated from a   ║
 * ║    first-order marginal/chief-ray check at half field, then       ║
 * ║    constrained for renderer limits, front-element geometry,       ║
 * ║    edge thickness, and cross-gap sag clearance. The stop radius   ║
 * ║    is derived from the design f-number F1.46; the patent focal    ║
 * ║    length is 23.86 mm.                                            ║
 * ║                                                                    ║
 * ║  NOTE ON PARTIAL DISPERSION:                                       ║
 * ║    The patent's θgF column prints, for every glass, the signed     ║
 * ║    deviation ΔθgF = θgF − (0.648285 − 0.00180123·νd). `dPgF` is    ║
 * ║    the recovered θgF minus the engine's normal line                ║
 * ║    (0.6438 − 0.001682·νd), not the patent's ΔθgF, which the        ║
 * ║    analysis quotes. APD highlighting is limited to the production  ║
 * ║    FLD/SLD elements: L2, L11, and L14.                             ║
 * ║                                                                    ║
 * ║  IMPORTANT: This file describes only the optical design: glass     ║
 * ║  elements, optical surfaces, aperture stop, and focus spacings.   ║
 * ║  The source lists no rear plate between surface 32 and the image.║
 * ╚══════════════════════════════════════════════════════════════════════╝
 *
 * Source misprint (PDF pp. 16 and 18): the patent swaps the variable-spacing
 * blocks (d0, d10, d12, BF) of Examples 1 and 2. With Example 2's block,
 * Example 1 gives f 23.861 and a 113.950 mm track against the stated 23.86
 * and 113.95 mm, and both rows focus on the image plane; its own block gives
 * 24.004 and 116.762 mm. The reverse swap repairs Example 2 the same way.
 * Corrected here (source.errata). See the audit sidecar.
 */

const LENS_DATA = {
  schema: 2,
  key: "sigma-24mm-f14-art-dn",
  maker: "Sigma",
  name: "SIGMA 24mm f/1.4 DG DN | Art",
  subtitle: "JP 2023-074094 A Example 1 — Sigma / R. Shioda",

  catalog: {
    lensMounts: ["l-mount", "sony-fe"],
    imageFormat: "135-full-frame",
    specs: [
      "17 elements / 14 groups",
      "f = 23.86 mm patent / 24 mm nominal",
      "F1.46 design / F1.4 nominal",
      "2ω = 84.43° patent",
      "8 aspherical surfaces",
    ],
    elementCount: 17,
    groupCount: 14,
    focalLengthMm: { marketing: 24, design: 23.86 },
    fNumber: { marketing: 1.4, design: 1.46 },
    closeFocusM: { marketing: 0.25 },
  },

  source: {
    patentNumber: "JP 2023-074094 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 2023,
    authors: ["Ryo Shioda"],
    assignees: ["Sigma Corporation"],
    errata: [
      {
        status: "corrected",
        surface: "10A",
        field: "d",
        printed: 3.7171,
        applied: 3.9697,
        evidence: ["source-summary", "sibling-example"],
        note: "The patent swaps the variable-spacing blocks of Examples 1 and 2. With Example 2's block (d10 3.9697 / 7.9748, d12 6.3557 / 2.3506, BF 21.7787, object at 134.7 mm), Example 1 gives f = 23.861 mm and a 113.950 mm track against the stated 23.86 and 113.95 mm; its own block gives 24.004 and 116.762 mm. Example 2 with Example 1's block gives its stated 27.50 and 113.50 mm.",
      },
      {
        status: "corrected",
        surface: "12",
        field: "d",
        printed: 8.1632,
        applied: 6.3557,
        evidence: ["source-summary", "sibling-example"],
        note: "Same block swap as d10.",
      },
      {
        status: "corrected",
        surface: "32A",
        field: "d",
        printed: 23.0355,
        applied: 21.7787,
        evidence: ["source-summary", "sibling-example"],
        note: "Same block swap as d10. The corrected back focus is 0.001 mm from paraxial focus; the printed one was 1.05 mm behind it.",
      },
    ],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Neg. Meniscus (2x Asph)",
      nd: 1.58313,
      vd: 59.38,
      focalLengthMm: -54.9,
      glass: "583594 crown class (S-BAL42 / SK12 / D-ZK2 equivalents; patent vendor unspecified)",
      role: "Front aspheric negative meniscus; primary wide-field distortion and astigmatism control.",
      dPgF: -0.001673,
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus (FLD class)",
      nd: 1.437,
      vd: 95.1,
      focalLengthMm: -125.0,
      glass: "437951 fluorophosphate ED class (FCD100 / S-FPL53 equivalents; Sigma FLD class)",
      apd: "patent",
      apdNote:
        "FLD-class fluorophosphate; patent ΔθgF = +0.056526 by the patent's line (θgF − 0.648285 + 0.00180123·νd), so θgF = 0.533514; runtime dPgF +0.049672.",
      role: "Low-dispersion negative meniscus in G1; lateral-color and secondary-spectrum correction.",
      dPgF: 0.049672,
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 2.00069,
      vd: 25.46,
      focalLengthMm: 83.2,
      glass: "001255 high-index dense flint class (TAFD40 / H-ZLaF90A equivalents)",
      role: "High-index positive element in G1; contributes convergence and Petzval control.",
      dPgF: 0.012511,
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.6134,
      vd: 44.27,
      focalLengthMm: -33.8,
      glass: "613443 lanthanum-flint class (S-NBM51 / LAF45 equivalents)",
      role: "Negative element balancing the front-group positive power.",
      dPgF: -0.006082,
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Pos. Meniscus (2x Asph)",
      nd: 1.73077,
      vd: 40.5,
      focalLengthMm: 92.7,
      glass: "731405 lanthanum glass class (M-LAF81 / D-LaF79 equivalents)",
      role: "Rear aspheric positive meniscus in G1; residual spherical and coma correction before the focus group.",
      dPgF: -0.004322,
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.59349,
      vd: 67.0,
      focalLengthMm: 48.6,
      glass: "593670 low-dispersion crown class (PCD51 / PSKH4 equivalents)",
      role: "Single moving focus element in G2.",
      dPgF: 0.005437,
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.77047,
      vd: 29.74,
      focalLengthMm: -60.9,
      glass: "770297 dense flint class (NBFD29 equivalent class)",
      role: "Leading negative meniscus of G3; pre-diverges the bundle before the strong positive G3 lenses.",
      dPgF: 0.00121,
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive (2x Asph)",
      nd: 1.7725,
      vd: 49.5,
      focalLengthMm: 38.0,
      glass: "773495 high-index lanthanum glass class (M-TAF105 equivalent class)",
      role: "Strong aspheric positive lens in G3; principal pre-stop spherical-aberration correction.",
      dPgF: -0.008733,
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 2.001,
      vd: 29.13,
      focalLengthMm: 52.6,
      glass: "001291 high-index lanthanum glass class (TAFD55 / S-LAH99 equivalents)",
      role: "Positive member of the G3 cemented doublet; high-index Petzval control.",
      cemented: "D1",
      dPgF: 0.004578,
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconcave Negative",
      nd: 1.6134,
      vd: 44.27,
      focalLengthMm: -89.4,
      glass: "613443 lanthanum-flint class (S-NBM51 / LAF45 equivalents)",
      role: "Negative member of the G3 cemented doublet.",
      cemented: "D1",
      dPgF: -0.006082,
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive (SLD class)",
      nd: 1.55032,
      vd: 75.5,
      focalLengthMm: 37.6,
      glass: "550755 ED crown class (FCD705 / H-FK55 equivalents; Sigma SLD class)",
      apd: "patent",
      apdNote:
        "SLD-class ED crown; patent ΔθgF = +0.027580 by the patent's line (θgF − 0.648285 + 0.00180123·νd), so θgF = 0.539872; runtime dPgF +0.023063.",
      role: "Positive ED member of the first G4 doublet; axial-color correction.",
      cemented: "D2",
      dPgF: 0.023063,
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Biconcave Negative",
      nd: 1.85451,
      vd: 25.15,
      focalLengthMm: -21.2,
      glass: "855252 dense flint class (NBFD25 / S-NBH56 equivalents)",
      role: "Dense-flint negative member of the first G4 doublet.",
      cemented: "D2",
      dPgF: 0.008669,
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Negative Meniscus",
      nd: 1.77047,
      vd: 29.74,
      focalLengthMm: -70.8,
      glass: "770297 dense flint class (NBFD29 equivalent class)",
      role: "Negative high-index member of the second G4 doublet.",
      cemented: "D3",
      dPgF: 0.00121,
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Positive Meniscus (FLD class)",
      nd: 1.437,
      vd: 95.1,
      focalLengthMm: 67.4,
      glass: "437951 fluorophosphate ED class (FCD100 / S-FPL53 equivalents; Sigma FLD class)",
      apd: "patent",
      apdNote:
        "FLD-class fluorophosphate; patent ΔθgF = +0.056526 by the patent's line (θgF − 0.648285 + 0.00180123·νd), so θgF = 0.533514; runtime dPgF +0.049672.",
      role: "Positive fluorophosphate member of the second G4 doublet; anomalous-dispersion correction.",
      cemented: "D3",
      dPgF: 0.049672,
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Biconvex Positive",
      nd: 2.001,
      vd: 29.13,
      focalLengthMm: 24.5,
      glass: "001291 high-index lanthanum glass class (TAFD55 / S-LAH99 equivalents)",
      role: "Leading and only positive element in G5; high-index field/Petzval control.",
      dPgF: 0.004578,
    },
    {
      id: 16,
      name: "L16",
      label: "Element 16",
      type: "Negative Meniscus",
      nd: 1.6134,
      vd: 44.27,
      focalLengthMm: -127.5,
      glass: "613443 lanthanum-flint class (S-NBM51 / LAF45 equivalents)",
      role: "Weak negative meniscus in G5.",
      dPgF: -0.006082,
    },
    {
      id: 17,
      name: "L17",
      label: "Element 17",
      type: "Biconcave Negative (2x Asph)",
      nd: 1.8061,
      vd: 40.73,
      focalLengthMm: -118.9,
      glass: "806407 lanthanum-flint class (M-NBFD130 equivalent class)",
      role: "Rear biconcave aspheric field element; field curvature and distortion correction.",
      dPgF: -0.006028,
    },
  ],

  surfaces: [
    {
      label: "1A",
      R: 161.4805,
      d: 2.8015,
      sd: 29.2,
      medium: 1,
      asphere: {
        K: 0,
        A4: 9.70576e-6,
        A6: -1.86433e-8,
        A8: 2.75229e-11,
        A10: -2.96311e-14,
        A12: 2.10699e-17,
        A14: -6.7539e-21,
        A16: 0,
      },
    },
    {
      label: "2A",
      R: 26.527,
      d: 2.7786,
      sd: 23.8,
      asphere: {
        K: 0,
        A4: 2.95756e-6,
        A6: -1.6629e-8,
        A8: 2.9821e-11,
        A10: -1.49159e-13,
        A12: 2.74816e-16,
        A14: -1.9374e-19,
        A16: 0,
      },
    },
    { label: "3", R: 31.5334, d: 1.5, sd: 21.0, medium: 2 },
    { label: "4", R: 19.7048, d: 9.4216, sd: 17.0 },
    { label: "5", R: 102.0441, d: 3.2383, sd: 19.5, medium: 3 },
    { label: "6", R: -444.8551, d: 6.9281, sd: 18.5 },
    { label: "7", R: -28.894, d: 1.05, sd: 17.8, medium: 4 },
    { label: "8", R: 74.0668, d: 0.45, sd: 17.8 },
    {
      label: "9A",
      R: 32.7524,
      d: 3.0446,
      sd: 18.0,
      medium: 5,
      asphere: { K: 0, A4: -2.42866e-5, A6: 5.00209e-8, A8: 6.27171e-11, A10: -3.63242e-13, A12: 3.31214e-16, A14: 0, A16: 0 },
    },
    {
      label: "10A",
      R: 60.9305,
      sd: 18.0,
      asphere: { K: 0, A4: -2.30319e-5, A6: 5.5494e-8, A8: 4.43002e-11, A10: -2.63258e-13, A12: 2.18796e-16, A14: 0, A16: 0 },
    },
    { label: "11", R: 173.5602, d: 5.9483, sd: 17.0, medium: 6 },
    { label: "12", R: -34.1836, sd: 17.0 },
    { label: "13", R: -36.8596, d: 0.95, sd: 17.5, medium: 7 },
    { label: "14", R: -173.8209, d: 0.15, sd: 17.5 },
    {
      label: "15A",
      R: 44.3951,
      d: 6.811,
      sd: 17.5,
      medium: 8,
      asphere: { K: 0, A4: -5.38648e-6, A6: 7.55003e-9, A8: 7.81632e-12, A10: -1.85817e-14, A12: -1.74128e-17, A14: 0, A16: 0 },
    },
    {
      label: "16A",
      R: -80.7953,
      d: 0.15,
      sd: 17.2,
      asphere: { K: 0, A4: 1.60401e-6, A6: 7.34939e-10, A8: 6.17228e-12, A10: 2.52853e-14, A12: -8.4259e-17, A14: 0, A16: 0 },
    },
    { label: "17", R: 67.0933, d: 3.8187, sd: 16.8, medium: 9 },
    { label: "18", R: -237.0573, d: 0.95, sd: 15.8, medium: 10 },
    { label: "19", R: 71.4524, d: 3.3044, sd: 15.4 },
    { label: "STO", R: "flat", d: 1.4 },
    { label: "21", R: 225.1592, d: 7.2264, sd: 13.5, medium: 11 },
    { label: "22", R: -22.5226, d: 0.9, sd: 13.5, medium: 12 },
    { label: "23", R: 93.2011, d: 0.15, sd: 13.5 },
    { label: "24", R: 40.7178, d: 0.9, sd: 13.7, medium: 13 },
    { label: "25", R: 23.0838, d: 4.7828, sd: 14.2, medium: 14 },
    { label: "26", R: 99.7497, d: 0.5, sd: 14.2 },
    { label: "27", R: 47.5495, d: 6.152, sd: 15.0, medium: 15 },
    { label: "28", R: -47.5495, d: 0.15, sd: 15.0 },
    { label: "29", R: 65.5334, d: 0.9, sd: 14.8, medium: 16 },
    { label: "30", R: 35.4713, d: 3.9899, sd: 13.0 },
    {
      label: "31A",
      R: -160.0,
      d: 1.5,
      sd: 13.0,
      medium: 17,
      asphere: { K: 0, A4: -2.74145e-5, A6: 1.40603e-7, A8: -8.91781e-10, A10: 2.43875e-12, A12: -2.31913e-15, A14: 0, A16: 0 },
    },
    {
      label: "32A",
      R: 240.0,
      d: 21.7787, // printed BF 23.0355 (Example 2's block); erratum
      sd: 13.0,
      asphere: { K: 0, A4: -1.43072e-6, A6: 1.49542e-7, A8: -7.26583e-10, A10: 1.86133e-12, A12: -2.03497e-15, A14: 0, A16: 0 },
    },
  ],

  focus: {
    closeFocusM: 0.2487,
    description:
      "Internal focus by the single positive G2 element; d10 increases and d12 decreases by 4.0051 mm from infinity to the patent's 249 mm close-focus state (object 134.7 mm from the first surface). The patent prints these spacings under Example 2, whose block it swaps with Example 1's.",
    // (moved from publishedStations) The close-focus row is source-tabulated.
    published: [1],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 134.7,
        distanceReference: "first-surface",
        source:
          "JP 2023-074094 A, variable-spacing block printed under Example 2 (PDF p. 18) and belonging to Example 1: d0 = 134.7000 from the object to surface 1, d10 = 7.9748, d12 = 2.3506, BF = 21.7787. With Example 1's 113.95 mm lens length the object is 248.65 mm from the image, the 249mm heading of Example 1's column.",
      },
    ],
  },

  gaps: {
    "10A": { label: "d10 (G1-G2)", values: [[3.9697, 7.9748]] }, // printed 3.7171 / 9.2968 (Example 2's block); erratum
    "12": { label: "d12 (G2-G3)", values: [[6.3557, 2.3506]] }, // printed 8.1632 / 2.5835 (Example 2's block); erratum
  },

  aperture: { nominalFNumber: 1.46, fStops: [1.46, 2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16, blades: 11 },

  sensorStack: { source: "air", note: "The source table lists no cover glass or filter behind the last lens surface." },

  groups: [
    { text: "G1", fromSurface: "1A", toSurface: "10A" },
    { text: "G2 focus", fromSurface: "11", toSurface: "12" },
    { text: "G3", fromSurface: "13", toSurface: "19" },
    { text: "G4", fromSurface: "21", toSurface: "26" },
    { text: "G5", fromSurface: "27", toSurface: "32A" },
  ],
  doublets: [
    { text: "D1", fromSurface: "17", toSurface: "19" },
    { text: "D2", fromSurface: "21", toSurface: "23" },
    { text: "D3", fromSurface: "24", toSurface: "26" },
  ],

  layout: { scFill: 0.62, yScFill: 0.74 },
} satisfies LensDataV2Input;

export default LENS_DATA;
