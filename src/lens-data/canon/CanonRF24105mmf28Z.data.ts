import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * LENS DATA — Canon RF24-105mm F2.8 L IS USM Z
 *
 * Data source: US 2024/0192474 A1 (Canon / Shunji Iwamoto), Numerical Example 4 (¶0082, FIG. 7, FIGS. 8A/8B).
 * JP priority 2022-192641 (Dec. 1, 2022). Prescription stored at the patent's native scale (f = 24.78–102.06).
 * Positive–negative–positive + rear group (L4 +, L5 −, L6 +, L7 −); 24 optical bodies = 23 elements in 18 groups
 * when the 0.05 mm bonded aspheric layer on L13 (material unidentified) is not counted separately. Three aspherical surfaces (S22 bonded
 * layer, S32, S37; K = 0 in the patent's (1+K) conic formula). The GMo / replica identification is Canon's
 * published construction, not patent text.
 *
 * ZOOM: L1 is fixed to the image plane (¶0069) and the overall length is 211.98 mm at all three tabulated stations
 * (wide / middle / tele, all published — no interpolated stations). Every other unit moves: L2 +33.90 mm toward the
 * image; L3 −5.88 mm, L4 −24.72 mm, L5 −26.12 mm, L6 −27.00 mm toward the object; L7 −14.11 mm toward the object
 * from wide to middle then +6.74 mm back toward the image (derived from the patent gap table). Zoom gaps d8, d15,
 * d24, d34, d36, d38, d43.
 *
 * FOCUS: ¶0069 — during focusing to a short distance L5 (S35–S36) and L6 (S37–S38) both move toward the image
 * side (FIG. 7 arrows agree). The patent publishes no close-focus gaps for any example, so the finite-focus
 * entries repeat the infinity values; focus travel is not modeled (never invented). closeFocusM = 0.45 m is
 * Canon's production minimum focus distance, shown for reference only.
 *
 * BACK FOCUS: the patent lists no cover glass or filter; d43 is the patent's air back focus (stored values focus
 * within 0.015 mm paraxially at every station).
 *
 * APERTURE: patent Fno 2.90 at all stations. The stop (S16, in L3) moves with L3 and no iris diameters are
 * published, so the builder infers the iris per station (traced radii ≈ 10.9 / 13.7 /
 * 15.1 mm, wide / middle / tele). The stop radius is derived from the design f-number at each zoom station.
 *
 * NOTE ON SEMI-DIAMETERS:
 *   Not published. Values were first estimated from a marginal + chief-ray envelope and refined against Canon's
 *   construction diagram; the 2026-09-23 audit re-checked them against FIG. 7 (scale 7.63 px/mm at 300 dpi, from
 *   the S1–image vertex span) and an exact real-ray trace at Y = 21.6 mm, Fno 2.9. S9/S10 were enlarged to the
 *   figure (the wide-angle corner chief ray was blocked), S32A was reduced to its asphere turnover (it was past
 *   it), and L24 was reduced to the figure. Other rims are within ~15 % of FIG. 7 and were kept; the L4 rims run
 *   ~8–11 % larger than the figure. The bonded aspheric layer (S22A/S23) stays capped at 15.5 mm because it is only
 *   0.05 mm thick on axis.
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "canon-rf24-105f28z",
  maker: "Canon",
  name: "CANON RF 24-105mm f/2.8 L IS USM Z",
  subtitle: "US 2024/0192474 A1 Example 4 — Canon / Iwamoto",

  catalog: {
    lensMounts: ["canon-rf"],
    imageFormat: "135-full-frame",
    specs: [
      "23 ELEMENTS / 18 GROUPS",
      "f = 24.78–102.06 mm",
      "F/2.9 (constant)",
      "2ω ≈ 82.2–24.0°",
      "3 ASPHERICAL SURFACES (2 GMo + 1 Replica)",
    ],
    elementCount: 23,
    groupCount: 18,
    /* ── Explicit metadata ── */
    focalLengthMm: { marketing: [24, 105], design: [24.78, 102.06] },
    fNumber: { marketing: 2.8, design: 2.9 },
  },

  source: {
    patentNumber: "US 2024/0192474 A1",
    example: { label: "Numerical Example 4", id: "4" },
    patentYear: 2024,
    authors: ["Shunji Iwamoto"],
    assignees: ["Canon Inc."],
  },

  /* ── Elements ── */
  elements: [
    // ── Lens Unit L1 (fixed front positive, f = +90.57 mm) ──
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconcave Negative",
      nd: 1.90043,
      vd: 37.4,
      focalLengthMm: -79.6,
      glass: "TAFD37A (Hoya catalog equivalent; production supplier unspecified)",
      role: "Single negative lens L11; retrofocus lead, diverges marginal ray for wide-angle coverage",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.53775,
      vd: 74.7,
      focalLengthMm: 199.9,
      glass: "S-FPM3 (Ohara catalog equivalent; production supplier unspecified)",
      role: "Low-dispersion positive; adds power with minimal chromatic contribution",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.72916,
      vd: 54.7,
      focalLengthMm: 153.3,
      glass: "S-LAL18 (Ohara catalog equivalent; production supplier unspecified)",
      role: "Distributed positive power with low curvatures",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.72916,
      vd: 54.7,
      focalLengthMm: 96.4,
      glass: "S-LAL18 (Ohara catalog equivalent; production supplier unspecified)",
      role: "Strongest positive element in L1; same glass as Element 3",
    },

    // ── Lens Unit L2 (negative variator, f = −27.00 mm) ──
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 1.883,
      vd: 40.8,
      focalLengthMm: -35.0,
      glass: "S-LAH58 (Ohara catalog equivalent; production supplier unspecified)",
      role: "Primary negative in variator; strongest negative element in L2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.59522,
      vd: 67.7,
      focalLengthMm: -82.4,
      glass: "S-FPM2 (Ohara catalog equivalent; production supplier unspecified)",
      role: "Secondary negative in variator",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.497,
      vd: 81.5,
      focalLengthMm: -53.0,
      glass: "S-FPL51 (Ohara catalog equivalent; production supplier unspecified)",
      apd: "inferred",
      apdNote:
        "Product-correlated UD position; source nd/vd only, no numerical partial dispersion. Chemistry and supplier unidentified.",
      role: "Product-correlated UD position; negative crown in reversed achromatic doublet",
      cemented: "Da",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.77047,
      vd: 29.7,
      focalLengthMm: 44.8,
      glass: "NBFD29 (Hoya catalog equivalent; production supplier unspecified)",
      role: "Positive flint in reversed achromatic doublet; chromatic corrector for L2",
      cemented: "Da",
    },

    // ── Lens Unit L3 (positive compensator with stop, f = +119.23 mm) ──
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.84666,
      vd: 23.8,
      focalLengthMm: 82.1,
      glass: "S-TIH53 (Ohara catalog equivalent; production supplier unspecified)",
      role: "Positive near stop; high-dispersion glass deliberately exploited for chromatic balance",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Negative Meniscus",
      nd: 2.001,
      vd: 29.1,
      focalLengthMm: -98.2,
      glass: "S-LAH99 (Ohara catalog equivalent; production supplier unspecified)",
      role: "Highest-index glass in design; negative meniscus front of cemented doublet Db, strong index step at the junction",
      cemented: "Db",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.51742,
      vd: 52.4,
      focalLengthMm: 50.3,
      glass: "S-NSL36 (Ohara catalog equivalent; production supplier unspecified)",
      role: "Crown partner in cemented doublet near stop",
      cemented: "Db",
    },
    {
      id: 12,
      name: "L12r",
      label: "Element 12 (bonded layer)",
      type: "Neg. Meniscus (1× Asph)",
      nd: 1.59022,
      vd: 30.1,
      focalLengthMm: -1256.1,
      glass: "Unmatched (source bonded medium 1.59022/30.1; chemistry and process unidentified)",
      role: "Thin bonded aspheric layer (0.05 mm on axis) on L13; source material chemistry and manufacturing process unidentified.",
      cemented: "Ha",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Negative Meniscus",
      nd: 1.7725,
      vd: 49.6,
      focalLengthMm: -65.9,
      glass: "S-LAH66 (Ohara catalog equivalent; production supplier unspecified)",
      role: "Underlying medium for the bonded aspheric composite; current catalog curve is a qualified proxy.",
      cemented: "Ha",
    },

    // ── Lens Unit L4 (rear positive relay, f = +35.02 mm) ──
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.5,
      focalLengthMm: 50.4,
      glass: "S-FPL51 (Ohara catalog equivalent; production supplier unspecified)",
      apd: "inferred",
      role: "Product-correlated UD position; positive crown in cemented doublet for chromatic correction",
      cemented: "Dc",
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Negative Meniscus",
      nd: 1.90043,
      vd: 37.4,
      focalLengthMm: -34.9,
      glass: "TAFD37A (Hoya catalog equivalent; production supplier unspecified)",
      role: "Negative flint partner for UD achromatization",
      cemented: "Dc",
    },
    {
      id: 16,
      name: "L16",
      label: "Element 16",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.5,
      focalLengthMm: 61.2,
      glass: "S-FPL51 (Ohara catalog equivalent; production supplier unspecified)",
      apd: "inferred",
      role: "Product-correlated UD position; standalone positive singlet in L4",
    },
    {
      id: 17,
      name: "L17",
      label: "Element 17",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.5,
      focalLengthMm: 78.2,
      glass: "S-FPL51 (Ohara catalog equivalent; production supplier unspecified)",
      apd: "inferred",
      role: "Product-correlated UD position; distributed positive power with Element 16",
    },
    {
      id: 18,
      name: "L18",
      label: "Element 18",
      type: "Neg. Meniscus (1× Asph)",
      nd: 1.854,
      vd: 40.4,
      focalLengthMm: -70.8,
      glass: "L-LAH85V (Ohara catalog equivalent; production supplier unspecified)",
      role: "Aspherical element; GMo is a production-correlated designation, not proof of the source medium or fabrication process.",
      cemented: "Dd",
    },
    {
      id: 19,
      name: "L19",
      label: "Element 19",
      type: "Biconvex Positive",
      nd: 1.60311,
      vd: 60.6,
      focalLengthMm: 41.2,
      glass: "S-BSM14 (Ohara catalog equivalent; production supplier unspecified)",
      role: "Positive partner in GMo aspherical doublet; dominant positive power in rear of L4",
      cemented: "Dd",
    },

    // ── Lens Unit L5 (focus group A, f = −47.42 mm) ──
    {
      id: 20,
      name: "L20",
      label: "Element 20",
      type: "Negative Meniscus",
      nd: 1.72916,
      vd: 54.7,
      focalLengthMm: -47.4,
      glass: "S-LAL18 (Ohara catalog equivalent; production supplier unspecified)",
      role: "Focus group A (Nano USM #1); moves image-ward when focusing close (¶0069)",
    },

    // ── Lens Unit L6 (focus group B, f = +112.74 mm) ──
    {
      id: 21,
      name: "L21",
      label: "Element 21",
      type: "Pos. Meniscus (1× Asph)",
      nd: 1.58313,
      vd: 59.4,
      focalLengthMm: 112.7,
      glass: "L-BAL42 (Ohara catalog equivalent; production supplier unspecified)",
      role: "Focus group B (Nano USM #2); aspherical S37, moves image-ward when focusing close (¶0069)",
    },

    // ── Lens Unit L7 (rear field corrector, f = −90.78 mm) ──
    {
      id: 22,
      name: "L22",
      label: "Element 22",
      type: "Biconvex Positive",
      nd: 1.80518,
      vd: 25.4,
      focalLengthMm: 48.1,
      glass: "S-TIH6 (Ohara catalog equivalent; production supplier unspecified)",
      role: "Flint-lead in rear doublet; chromatic overcorrection for residual color balance",
      cemented: "De",
    },
    {
      id: 23,
      name: "L23",
      label: "Element 23",
      type: "Biconcave Negative",
      nd: 1.48749,
      vd: 70.2,
      focalLengthMm: -53.4,
      glass: "S-FSL5 (Ohara catalog equivalent; production supplier unspecified)",
      role: "Crown partner near image; lateral color correction at field edge",
      cemented: "De",
    },
    {
      id: 24,
      name: "L24",
      label: "Element 24",
      type: "Negative Meniscus",
      nd: 2.00069,
      vd: 25.5,
      focalLengthMm: -70.9,
      glass: "TAFD40 (Hoya catalog equivalent; production supplier unspecified)",
      role: "Final element; extreme index for field curvature and lateral color correction near image plane",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ── */
  surfaces: [
    // ── L1: Fixed front positive group ──
    { label: "1", R: -266.746, d: 1.6, sd: 38.0, medium: 1 }, // E1 front
    { label: "2", R: 98.34, d: 2.81, sd: 31.1 }, // E1 rear → air
    { label: "3", R: 192.058, d: 6.58, sd: 31.1, medium: 2 }, // E2 front
    { label: "4", R: -241.263, d: 0.15, sd: 33.0 }, // E2 rear → air
    { label: "5", R: 119.575, d: 5.31, sd: 30.4, medium: 3 }, // E3 front
    { label: "6", R: -1682.093, d: 0.15, sd: 30.4 }, // E3 rear → air
    { label: "7", R: 76.157, d: 6.72, sd: 26.4, medium: 4 }, // E4 front
    { label: "8", R: -880.3, sd: 26.4 }, // E4 rear → air [var d8]

    // ── L2: Negative variator ──
    { label: "9", R: 915.083, d: 1.2, sd: 20.0, medium: 5 }, // E5 front
    { label: "10", R: 29.841, d: 5.73, sd: 17.0 }, // E5 rear → air
    { label: "11", R: -218.33, d: 1.0, sd: 15.8, medium: 6 }, // E6 front
    { label: "12", R: 63.389, d: 3.69, sd: 14.9 }, // E6 rear → air
    { label: "13", R: -74.215, d: 1.1, sd: 14.9, medium: 7 }, // E7 front (UD, cemented Da)
    { label: "14", R: 41.057, d: 4.98, sd: 15.8, medium: 8 }, // E7→E8 junction (cemented Da)
    { label: "15", R: -204.631, sd: 16.6 }, // E8 rear → air [var d15]

    // ── L3: Positive compensator with aperture stop ──
    { label: "STO", R: "flat", d: 1.0 }, // Aperture stop
    { label: "17", R: 78.578, d: 3.15, sd: 16.4, medium: 9 }, // E9 front
    { label: "18", R: -594.031, d: 0.6, sd: 16.8 }, // E9 rear → air
    { label: "19", R: 59.615, d: 1.2, sd: 16.9, medium: 10 }, // E10 front (cemented Db)
    { label: "20", R: 36.734, d: 7.47, sd: 16.9, medium: 11 }, // E10→E11 junction
    { label: "21", R: -83.322, d: 3.11, sd: 17.7 }, // E11 rear → air
    {
      label: "22A",
      R: -44.261,
      d: 0.05,
      sd: 15.5,
      medium: 12,
      asphere: { K: 0, A4: 3.72124e-6, A6: 3.39835e-10, A8: 6.96887e-13 },
    }, // E12 front (replica asph, cemented Ha)
    { label: "23", R: -47.091, d: 1.2, sd: 15.5, medium: 13 }, // E12→E13 junction
    { label: "24", R: -640.625, sd: 17.4 }, // E13 rear → air [var d24]

    // ── L4: Rear positive relay ──
    { label: "25", R: 255.634, d: 8.1, sd: 18.3, medium: 14 }, // E14 front (UD, cemented Dc)
    { label: "26", R: -27.474, d: 1.3, sd: 18.3, medium: 15 }, // E14→E15 junction
    { label: "27", R: -222.061, d: 0.15, sd: 20.1 }, // E15 rear → air
    { label: "28", R: 41.537, d: 8.18, sd: 21.2, medium: 16 }, // E16 front (UD)
    { label: "29", R: -105.932, d: 2.3, sd: 21.2 }, // E16 rear → air
    { label: "30", R: 63.231, d: 6.49, sd: 21.9, medium: 17 }, // E17 front (UD)
    { label: "31", R: -97.379, d: 0.15, sd: 21.9 }, // E17 rear → air
    {
      label: "32A",
      R: 85.354,
      d: 2.4,
      sd: 18.0,
      medium: 18,
      asphere: { K: 0, A4: -7.10364e-6, A6: -3.27713e-9, A8: -1.38031e-12 },
    }, // E18 front (GMo asph, cemented Dd)
    { label: "33", R: 34.925, d: 8.89, sd: 19.7, medium: 19 }, // E18→E19 junction
    { label: "34", R: -78.017, sd: 19.7 }, // E19 rear → air [var d34]

    // ── L5: Focus group A (Nano USM #1) ──
    { label: "35", R: 157.315, d: 1.2, sd: 19.4, medium: 20 }, // E20 front
    { label: "36", R: 28.256, sd: 18.6 }, // E20 rear → air [var d36]

    // ── L6: Focus group B (Nano USM #2) ──
    {
      label: "37A",
      R: 47.159,
      d: 4.54,
      sd: 18.2,
      medium: 21,
      asphere: { K: 0, A4: 1.68172e-6, A6: 3.21879e-9, A8: 5.86323e-12, A10: -1.2647e-14 },
    }, // E21 front (GMo asph)
    { label: "38", R: 160.935, sd: 18.2 }, // E21 rear → air [var d38]

    // ── L7: Rear field corrector ──
    { label: "39", R: 210.344, d: 5.69, sd: 17.4, medium: 22 }, // E22 front (cemented De)
    { label: "40", R: -46.896, d: 1.5, sd: 17.4, medium: 23 }, // E22→E23 junction
    { label: "41", R: 59.11, d: 9.57, sd: 17.0 }, // E23 rear → air
    { label: "42", R: -33.883, d: 1.2, sd: 18.0, medium: 24 }, // E24 front
    { label: "43", R: -66.006, sd: 18.0 }, // E24 rear → image [var d43]
  ],

  zoom: {
    /* (moved from zoomPositions) ── Zoom configuration ── */
    stations: [
      { focalLengthMm: 24.78, published: true, label: "Wide" },
      { focalLengthMm: 50.31, published: true },
      { focalLengthMm: 102.06, published: true, label: "Tele" },
    ],
    // Physical iris schedule inferred by tracing the patent's f/2.90 entrance pupil at each zoom station.
    step: 0.004,
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.45,
    description:
      "Dual-group floating focus: L5 (negative meniscus) and L6 (positive meniscus, aspherical S37) both move toward the image when focusing close (patent ¶0069), driven by two Nano USM motors. The patent publishes no close-focus gaps, so focus travel is not modeled; 0.45 m is Canon's production minimum focus distance.",
  },

  /* (moved from var) ── Variable air spacings (zoom; patent Various Data, all three stations tabulated) ──
   *  No close-focus spacing data in the patent for any example, so every
   *  [infinity, close] pair repeats the infinity value (focus travel not modeled).
   */
  gaps: {
    "8": {
      label: "D8",
      values: [
        [0.8, 0.8],
        [16.58, 16.58],
        [34.7, 34.7],
      ],
    },
    "15": {
      label: "D15",
      values: [
        [42.76, 42.76],
        [21.9, 21.9],
        [2.98, 2.98],
      ],
    },
    "24": {
      label: "D24",
      values: [
        [19.63, 19.63],
        [10.61, 10.61],
        [0.79, 0.79],
      ],
    },
    "34": {
      label: "D34",
      values: [
        [2.5, 2.5],
        [1.78, 1.78],
        [1.1, 1.1],
      ],
    },
    "36": {
      label: "D36",
      values: [
        [8.07, 8.07],
        [7.9, 7.9],
        [7.19, 7.19],
      ],
    },
    "38": {
      label: "D38",
      values: [
        [6.12, 6.12],
        [7.0, 7.0],
        [25.75, 25.75],
      ],
    },
    "43": {
      label: "D43",
      values: [
        [11.63, 11.63],
        [25.76, 25.76],
        [19.01, 19.01],
      ],
    },
  },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 2.9, fStops: [2.9, 3.2, 3.5, 4, 4.5, 5, 5.6, 6.3, 8, 11, 16, 22], maxFNumber: 22 },

  sensorStack: {
    source: "airEquivalent",
    note: "The source expresses back focus as an air-equivalent distance. The model has no separate sensor plate.",
  },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "L1 (fixed)", fromSurface: "1", toSurface: "8" },
    { text: "L2 (variator)", fromSurface: "9", toSurface: "15" },
    { text: "L3 (compensator)", fromSurface: "STO", toSurface: "24" },
    { text: "L4", fromSurface: "25", toSurface: "34" },
    { text: "L5", fromSurface: "35", toSurface: "36" },
    { text: "L6", fromSurface: "37A", toSurface: "38" },
    { text: "L7", fromSurface: "39", toSurface: "43" },
  ],
  doublets: [
    { text: "Da", fromSurface: "13", toSurface: "15" },
    { text: "Db", fromSurface: "19", toSurface: "21" },
    { text: "Ha", fromSurface: "22A", toSurface: "24" },
    { text: "Dc", fromSurface: "25", toSurface: "27" },
    { text: "Dd", fromSurface: "32A", toSurface: "34" },
    { text: "De", fromSurface: "39", toSurface: "41" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.42, yScFill: 0.28 },
} satisfies LensDataV2Input;

export default LENS_DATA;
