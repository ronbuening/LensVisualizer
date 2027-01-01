import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║      LENS DATA — Canon EF 70-300mm f/4-5.6L IS USM                 ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: JP 2013-140404 A, Numerical Example 1 (Canon).       ║
 * ║  Six-unit positive-negative-positive-negative-positive-negative     ║
 * ║  telephoto zoom, all-spherical: 19 elements / 14 groups.           ║
 * ║  Zoom: infinity-focus variable gaps D5, D10, D16, D19, D26, BF.    ║
 * ║  Focus: patent publishes no close-focus prescription; close-focus   ║
 * ║  entries are intentionally kept identical to infinity entries.      ║
 * ║  Semi-diameters: patent lists 有効径 as full clear diameters; this  ║
 * ║  file stores sd = 有効径 / 2 as required by LensVisualizer.          ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 *
 * Original-PDF shape/glass review 2026-10-30: Numerical Example 1 is on PDF pp.13-14;
 * paragraph 0058 p.11 explicitly defines d-line indices and effective diameters. Figure 1
 * is the matching wide section, PDF p.21: native 953x514 JPEG at 150 ppi, approximately
 * 4.6 px/mm with +/-0.6 mm practical rim uncertainty. All printed clear diameters remain.
 * One resolved S31 front outer shoulder uses rimExtensionSd 12.8 with clear sd 12.15 mm.
 * No bonded-interface land or inferred cut is added. All source R/d, gaps, stop and controls stay.
 * All 19 d-line pairs retain qualified compatible catalog proxies, not historical identities.
 * L2 dPgF -0.00599 is genuinely printed as condition (8), Table 1 p.20; it is retained.
 * The source's total-length wording ends at the last lens, while summary values/condition (9)
 * numerically include BF. This unresolved source definition is disclosed; no source value changes.
 * Source endpoints pass aperture/field checks. Geometry-identical 65-state interpolation has
 * 25 stations above the 3% aperture criterion (S15, maximum +9.072%) and +12.290 mm defocus.
 * No continuous cam or finite-focus prescription is available; interpolated states are illustrative.
 *
 * Scoped catalog follow-up2026-10-31: L2 uses existing S-NBM51 as a closer
 * coordinate/partial proxy; the genuine source dPgF−.00599 stays authoritative.
 * JP2013140404A ¶0058 p11, numerical row3 p13, condition(8) p20.
 * See audit for source-partial residuals and rejected CDGM/NHG trials.
 * All source numbers, geometry and controls remain unchanged.
 */

const LENS_DATA = {
  schema: 2,
  key: "canon-ef-70-300mm-f4-56l-is-usm",
  maker: "Canon",
  name: "CANON EF 70-300mm f/4-5.6 L IS USM",
  subtitle: "JP 2013-140404 A — Numerical Example 1",

  catalog: {
    lensMounts: ["canon-ef"],
    imageFormat: "135-full-frame",
    specs: [
      "19 elements / 14 groups",
      "72.20–290.00 mm design EFL",
      "f/4.20–5.86 design aperture",
      "2 UD elements",
      "All-spherical",
    ],
    elementCount: 19,
    groupCount: 14,
    focalLengthMm: { marketing: [70, 300], design: [72.2, 290] },
  },

  source: {
    patentNumber: "JP 2013-140404 A",
    example: { label: "Numerical Example 1", id: "1" },
    patentYear: 2013,
    authors: ["Shigenobu Sugita"],
    assignees: ["Canon Inc."],
    errata: [
      {
        status: "unresolved",
        note: "Paragraphs 0052/0059 define total length to the final lens surface, but the printed 185.20/214.53/239.20 mm summaries and Table 1 condition (9)=0.825 agree with first-surface-to-image distances including BF. Summed first-to-final-surface distances are 138.46/166.71/181.79 mm. Keep all literal R/d, BF and summary numbers; no isolated numeric correction is supported.",
      },
    ],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus (effectively plano-convex)",
      nd: 1.48749,
      vd: 70.2,
      focalLengthMm: 189.9,
      glass: "S-FSL5 (OHARA) — qualified spectral proxy; historical identity unresolved",
      role: "Low-index front collector for the positive first zoom unit.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.6134,
      vd: 44.3,
      focalLengthMm: -131.0,
      glass: "S-NBM51 (OHARA) — qualified spectral proxy; historical identity unresolved",
      apd: "patent",
      apdNote:
        "Patent condition (8): θgF - 0.6438 + 0.001682×νdN = -0.00599; S-NBM51 is a closer published coordinate/partial-dispersion proxy; historical material identity remains unestablished.",
      role: "Front-unit negative anomalous-dispersion element cemented to the UD positive meniscus.",
      cemented: "D1",
      dPgF: -0.00599,
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.497,
      vd: 81.5,
      focalLengthMm: 99.9,
      glass: "S-FPL51 (OHARA) — qualified spectral proxy; historical identity unresolved",
      apd: "inferred",
      apdNote:
        "Production-correlated inferred UD position with an S-FPL51-compatible spectral proxy; historical chemistry and source APD measurement are unresolved. The published partial-dispersion condition applies to L2.",
      role: "UD positive meniscus forming the rear element of the first zoom unit.",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.83481,
      vd: 42.7,
      focalLengthMm: -51.4,
      glass: "S-LAH55V (OHARA) — qualified spectral proxy; historical identity unresolved",
      role: "High-index leading negative element of the stationary second zoom unit.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.63854,
      vd: 55.4,
      focalLengthMm: -40.4,
      glass: "S-BSM18 (OHARA) — qualified spectral proxy; historical identity unresolved",
      role: "Negative crown-like partner in the L2 cemented doublet.",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.84666,
      vd: 23.8,
      focalLengthMm: 58.2,
      glass: "S-TIH53 (OHARA) — qualified spectral proxy; historical identity unresolved",
      role: "High-dispersion positive partner completing the net-negative second zoom unit doublet.",
      cemented: "D2",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.5,
      focalLengthMm: 76.6,
      glass: "S-FPL51 (OHARA) — qualified spectral proxy; historical identity unresolved",
      apd: "inferred",
      apdNote:
        "Second production-correlated inferred UD position with an S-FPL51-compatible spectral proxy; no individual source partial-dispersion value or historical chemistry is established.",
      role: "Second UD element; leading positive element of the relay unit ahead of the stop.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.60311,
      vd: 60.6,
      focalLengthMm: 49.6,
      glass: "S-BSM14 (OHARA) — qualified spectral proxy; historical identity unresolved",
      role: "Moderate-index positive element in the L3 cemented achromat.",
      cemented: "D3",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Negative Meniscus",
      nd: 1.85026,
      vd: 32.3,
      focalLengthMm: -63.3,
      glass: "S-LAH71 (OHARA) — qualified spectral proxy; historical identity unresolved",
      role: "High-index negative partner in the positive third zoom unit doublet.",
      cemented: "D3",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconcave Negative",
      nd: 1.70154,
      vd: 41.2,
      focalLengthMm: -27.6,
      glass: "S-BAH27 (OHARA) — qualified spectral proxy; historical identity unresolved",
      role: "Negative element of the compact fourth zoom unit / probable IS doublet.",
      cemented: "D4",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.80518,
      vd: 25.4,
      focalLengthMm: 38.0,
      glass: "S-TIH6 (OHARA) — qualified spectral proxy; historical identity unresolved",
      role: "High-dispersion positive partner in the compact fourth zoom unit doublet.",
      cemented: "D4",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Positive Meniscus",
      nd: 1.6968,
      vd: 55.5,
      focalLengthMm: 80.2,
      glass: "S-LAL14 (OHARA) — qualified spectral proxy; historical identity unresolved",
      role: "Leading positive meniscus of the stationary fifth zoom unit.",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Biconvex Positive",
      nd: 1.60311,
      vd: 60.6,
      focalLengthMm: 41.6,
      glass: "S-BSM14 (OHARA) — qualified spectral proxy; historical identity unresolved",
      role: "Positive partner in the fifth-unit cemented achromat.",
      cemented: "D5",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Negative Meniscus",
      nd: 1.84666,
      vd: 23.8,
      focalLengthMm: -48.1,
      glass: "S-TIH53 (OHARA) — qualified spectral proxy; historical identity unresolved",
      role: "High-dispersion negative partner in the fifth-unit cemented achromat.",
      cemented: "D5",
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Positive Meniscus",
      nd: 1.7725,
      vd: 49.6,
      focalLengthMm: 108.6,
      glass: "S-LAH66 (OHARA) — qualified spectral proxy; historical identity unresolved",
      role: "Rear positive field-correcting meniscus of the fifth zoom unit.",
    },
    {
      id: 16,
      name: "L16",
      label: "Element 16",
      type: "Negative Meniscus",
      nd: 1.883,
      vd: 40.8,
      focalLengthMm: -48.7,
      glass: "S-LAH58 (OHARA) — qualified spectral proxy; historical identity unresolved",
      role: "High-index negative leading element of the rear negative zoom unit.",
    },
    {
      id: 17,
      name: "L17",
      label: "Element 17",
      type: "Positive Meniscus",
      nd: 1.80518,
      vd: 25.4,
      focalLengthMm: 58.8,
      glass: "S-TIH6 (OHARA) — qualified spectral proxy; historical identity unresolved",
      role: "Positive chromatic-balancing element within the rear negative unit.",
    },
    {
      id: 18,
      name: "L18",
      label: "Element 18",
      type: "Biconcave Negative",
      nd: 1.883,
      vd: 40.8,
      focalLengthMm: -29.9,
      glass: "S-LAH58 (OHARA) — qualified spectral proxy; historical identity unresolved",
      role: "Strong rear negative element providing much of the final unit's diverging power.",
    },
    {
      id: 19,
      name: "L19",
      label: "Element 19",
      type: "Biconvex Positive",
      nd: 1.69895,
      vd: 30.1,
      focalLengthMm: 69.1,
      glass: "S-TIM35 (OHARA) — qualified spectral proxy; historical identity unresolved",
      role: "Final positive rear corrector controlling rear-group power and field curvature.",
    },
  ],

  surfaces: [
    { label: "1", R: 92.444, d: 6.5, sd: 28.5, medium: 1 },
    { label: "2", R: 54691.362, d: 0.15, sd: 28.2 },
    { label: "3", R: 97.867, d: 2.4, sd: 27.41, medium: 2 },
    { label: "4", R: 43.715, d: 9.82, sd: 25.825, medium: 3 },
    { label: "5", R: 337.72, sd: 25.375 },
    { label: "6", R: -358.052, d: 1.3, sd: 12.2, medium: 4 },
    { label: "7", R: 48.879, d: 3.36, sd: 11.85 },
    { label: "8", R: -47.573, d: 1.2, sd: 11.85, medium: 5 },
    { label: "9", R: 57.047, d: 2.9, sd: 12.26, medium: 6 },
    { label: "10", R: -351.696, sd: 12.35 },
    { label: "11", R: 119.293, d: 4.28, sd: 13.065, medium: 7 },
    { label: "12", R: -55.282, d: 0.15, sd: 13.06 },
    { label: "13", R: 79.913, d: 4.69, sd: 12.715, medium: 8 },
    { label: "14", R: -46.795, d: 1.3, sd: 12.435, medium: 9 },
    { label: "15", R: -361.577, d: 1, sd: 12.2 },
    // JP 2013-140404 A, Numerical Example 1 surface table, surface 16: printed effective
    // diameter 24.40 mm at the stop.
    { label: "STO", R: "flat" },
    { label: "17", R: -40.084, d: 1.2, sd: 11.4, medium: 10 },
    { label: "18", R: 37.914, d: 3.81, sd: 11.735, medium: 11 },
    { label: "19", R: -151.434, sd: 11.8 },
    { label: "20", R: -236.025, d: 2.9, sd: 12.6, medium: 12 },
    { label: "21", R: -45.412, d: 0.15, sd: 12.805 },
    { label: "22", R: 91.423, d: 4.77, sd: 12.9, medium: 13 },
    { label: "23", R: -33.874, d: 1.2, sd: 12.86, medium: 14 },
    { label: "24", R: -204.484, d: 0.15, sd: 12.95 },
    { label: "25", R: 56.181, d: 2.32, sd: 12.945, medium: 15 },
    { label: "26", R: 166.987, sd: 12.8 },
    { label: "27", R: 105.084, d: 1.2, sd: 12.325, medium: 16 },
    { label: "28", R: 30.346, d: 4.69, sd: 11.97 },
    { label: "29", R: -141.521, d: 2.99, sd: 12.23, medium: 17 },
    { label: "30", R: -35.789, d: 3.64, sd: 12.395 },
    {
      label: "31",
      R: -31.158,
      d: 1.2,
      sd: 12.15,
      rimExtensionSd: 12.8,
      medium: 18,
    },
    { label: "32", R: 177.055, d: 2.14, sd: 12.8 },
    { label: "33", R: 62.632, d: 3.42, sd: 14.145, medium: 19 },
    { label: "34", R: -205.77, sd: 14.315 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 72.2, nominalFNumber: 4.2, published: true },
      { focalLengthMm: 135, nominalFNumber: 4.67, published: true },
      { focalLengthMm: 290, nominalFNumber: 5.86, published: true },
    ],
    step: 0.004,
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.060 mm of paraxial focus across the modeled zoom stations.",
  },

  focus: {
    closeFocusM: 1.2,
    description:
      "Canon specifies 1.2 m minimum focus; JP2013140404A Numerical Example 1 publishes only infinity-focus zoom spacings, so this transcription models zoom at infinity and keeps close-focus spacing entries equal to infinity values.",
  },

  gaps: {
    "5": {
      label: "D5 L1–L2",
      values: [
        [2.78, 2.78],
        [32.18, 32.18],
        [56.78, 56.78],
      ],
    },
    "10": {
      label: "D10 L2–L3",
      values: [
        [26.47, 26.47],
        [14.15, 14.15],
        [1.28, 1.28],
      ],
    },
    STO: {
      label: "D16 STO–L4",
      values: [
        [6.01, 6.01],
        [24.56, 24.56],
        [44.99, 44.99],
      ],
    },
    "19": {
      label: "D19 L4–L5",
      values: [
        [16.39, 16.39],
        [10.16, 10.16],
        [2.6, 2.6],
      ],
    },
    "26": {
      label: "D26 L5–L6",
      values: [
        [11.97, 11.97],
        [10.82, 10.82],
        [1.3, 1.3],
      ],
    },
    "34": {
      label: "BF",
      values: [
        [46.74, 46.74],
        [47.82, 47.82],
        [57.41, 57.41],
      ],
    },
  },

  aperture: { fStops: [4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32, blades: 8 },

  groups: [
    { text: "L1 +133.29", fromSurface: "1", toSurface: "5" },
    { text: "L2 −36.99", fromSurface: "6", toSurface: "10" },
    { text: "L3 +56.33", fromSurface: "11", toSurface: "15" },
    { text: "L4 −108.86", fromSurface: "17", toSurface: "19" },
    { text: "L5 +40.19", fromSurface: "20", toSurface: "26" },
    { text: "L6 −47.63", fromSurface: "27", toSurface: "34" },
  ],
  doublets: [
    { text: "D1", fromSurface: "3", toSurface: "5" },
    { text: "D2", fromSurface: "8", toSurface: "10" },
    { text: "D3", fromSurface: "13", toSurface: "15" },
    { text: "D4", fromSurface: "17", toSurface: "19" },
    { text: "D5", fromSurface: "22", toSurface: "24" },
  ],

  layout: { scFill: 0.62, yScFill: 0.72 },
} satisfies LensDataV2Input;

export default LENS_DATA;
