import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           LENS DATA — SONY FE 135mm F1.8 GM (SEL135F18GM)          ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: WO 2019/187633 A1 Example 1 (Sony Corporation).      ║
 * ║  Four-group P–N–P–N prime with dual floating inner focus.          ║
 * ║  13 elements / 10 groups, 1 aspherical surface (XA element).       ║
 * ║  Focus: GR2 moves toward image, GR3 moves toward object.          ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Estimated from marginal + chief ray trace at the design         ║
 * ║    f/1.854 and ω = 9.38°, with 8% mechanical clearance on the     ║
 * ║    front group and combined ray-height allocation for the rear     ║
 * ║    group.  Adjusted to satisfy edge thickness ≥ 0.3 mm and        ║
 * ║    cross-gap sag intrusion < 90% at all gaps.  82 mm filter       ║
 * ║    thread constrains front element SD ≈ 37 mm.                    ║
 * ║                                                                    ║
 * ║  NOTE ON FILTER:                                                   ║
 * ║    Patent Table 1 surfaces 25–26 (filter FL, 2.5 mm, nd 1.51680,   ║
 * ║    νd 64.20) and the 1.0 mm air gap to IMG are modeled in          ║
 * ║    `rearPlates` (traced, not drawn). Surface 24 keeps the          ║
 * ║    patent's 17.8946 mm gap to the filter.                          ║
 * ║                                                                    ║
 * ║  IMPORTANT: This file describes ONLY the optical design:           ║
 * ║    ✓ Glass elements and surfaces (front element to image plane)   ║
 * ║    ✓ Aperture stop and variable focus gaps                        ║
 * ║    ✗ DO NOT include: mechanical parts (cover glass: `rearPlates`)  ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "sony-fe-135-f18-gm",
  maker: "Sony",
  name: "SONY FE 135mm f/1.8 GM",
  subtitle: "WO 2019/187633 EXAMPLE 1 — SONY / MATSUOKA, MIYAGAWA, MATSUMOTO",

  catalog: {
    lensMounts: ["sony-fe"],
    imageFormat: "135-full-frame",
    specs: ["13 ELEMENTS / 10 GROUPS", "f ≈ 131.0 mm", "F/1.854", "2ω ≈ 18.8°", "1 ASPHERICAL SURFACE (XA)"],
    elementCount: 13,
    groupCount: 10,
    focalLengthMm: { marketing: 135, design: 130.95 },
    fNumber: { marketing: 1.8, design: 1.854 },
  },

  source: {
    patentNumber: "WO 2019/187633 A1",
    example: { label: "Numerical Example 1", id: "1" },
    patentYear: 2019,
    authors: ["Dai Matsuoka", "Naoki Miyagawa", "Hiroyuki Matsumoto"],
    assignees: ["Sony Corporation"],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.61997,
      vd: 63.88,
      focalLengthMm: 169.1,
      glass: "S-PHM52 (OHARA)",
      apd: false,
      role: "Front collector; weak positive power keeps marginal-ray angles low at the outermost surface.",
    },
    {
      id: 2,
      name: "L12",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.437,
      vd: 95.1,
      focalLengthMm: 160.2,
      glass: "FPL53 class (fluorophosphate, Super ED — 437/951)",
      apd: "inferred",
      apdNote: "νd = 95.1, anomalous partial dispersion; closest catalog match S-FPL53 (OHARA 439/950), Δnd ≈ 0.002",
      role: "Super ED element; very high Abbe number minimizes chromatic contribution while carrying positive power.",
    },
    {
      id: 3,
      name: "L13",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.72047,
      vd: 34.71,
      focalLengthMm: -72.3,
      glass: "S-NBH8 (OHARA)",
      apd: false,
      role: "Sole negative element in GR1; controls Petzval sum and provides chromatic partnering to the ED elements.",
    },
    {
      id: 4,
      name: "L14",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.59282,
      vd: 68.63,
      focalLengthMm: 82.7,
      glass: "S-FPM2 (OHARA)",
      apd: "inferred",
      apdNote: "ED fluorophosphate class; patent publishes nd/vd only for this element.",
      role: "ED element; strongest positive singlet in GR1, recollects the beam after G3 with low dispersion.",
    },
    {
      id: 5,
      name: "L15",
      label: "Element 5",
      type: "Pos. Meniscus (1× Asph)",
      nd: 1.58313,
      vd: 59.38,
      focalLengthMm: 196.9,
      glass: "S-BAL42 (OHARA)",
      apd: false,
      role: "XA aspherical element; front surface asphere corrects residual spherical aberration and sagittal coma flare from GR1.",
    },
    {
      id: 6,
      name: "L21",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.95906,
      vd: 17.47,
      focalLengthMm: 171.3,
      glass: "Dense flint (959/175, vendor uncertain — anomalous dispersion, θgF ≈ 0.660)",
      apd: "patent",
      apdNote:
        "θgF = 0.660 per patent condition (3); extreme anomalous dispersion flint used as positive element for axial color control",
      role: "Anomalous-dispersion positive flint in focus group GR2; high θgF enables secondary spectrum correction at the point of maximum axial ray diameter within GR2.",
      cemented: "D1",
    },
    {
      id: 7,
      name: "L22",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.7725,
      vd: 49.62,
      focalLengthMm: -48.2,
      glass: "Lanthanum crown (772/496, class S-LAM)",
      apd: false,
      role: "Achromatizing partner to G6; combined doublet forms GR2 object-side sub-component with net negative power.",
      cemented: "D1",
    },
    {
      id: 8,
      name: "L23",
      label: "Element 8",
      type: "Negative Meniscus",
      nd: 1.72916,
      vd: 54.67,
      focalLengthMm: -190.2,
      glass: "S-LAL18 (OHARA)",
      apd: false,
      role: "GR2 image-side sub-component; weakly negative trailing singlet in the first focus group.",
    },
    {
      id: 9,
      name: "L31",
      label: "Element 9",
      type: "Negative Meniscus",
      nd: 1.74077,
      vd: 27.76,
      focalLengthMm: -127.9,
      glass: "Titanium flint (741/278, class S-TIH)",
      apd: false,
      role: "Front element of GR3 doublet; achromatizing partner to G10 immediately behind the aperture stop.",
      cemented: "D2",
    },
    {
      id: 10,
      name: "L32",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.61997,
      vd: 63.88,
      focalLengthMm: 46.8,
      glass: "S-PHM52 (OHARA)",
      apd: false,
      role: "Principal positive-power element of GR3; biconvex shape near the stop minimizes coma and astigmatism.",
      cemented: "D2",
    },
    {
      id: 11,
      name: "L41",
      label: "Element 11",
      type: "Positive Meniscus",
      nd: 1.8061,
      vd: 33.27,
      focalLengthMm: 50.9,
      glass: "NBFD15 (HOYA, 806333)",
      apd: false,
      role: "Front element of GR4 doublet; strongly converges axial rays, separating them from peripheral rays for independent correction.",
      cemented: "D3",
    },
    {
      id: 12,
      name: "L42",
      label: "Element 12",
      type: "Biconcave Negative",
      nd: 1.51742,
      vd: 52.15,
      focalLengthMm: -66.0,
      glass: "S-NSL36 (OHARA)",
      apd: false,
      role: "Rear element of GR4 doublet; provides negative power for chromatic correction within the final group.",
      cemented: "D3",
    },
    {
      id: 13,
      name: "L43",
      label: "Element 13",
      type: "Negative Meniscus",
      nd: 1.8919,
      vd: 37.13,
      focalLengthMm: -70.9,
      glass: "Lanthanum heavy flint (892/371, class S-LAH)",
      apd: false,
      role: "Rearmost element; field flattener and peripheral-aberration corrector. Convex image-side surface suppresses ghost reflections (¶0090).",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ── */
  surfaces: [
    // ── GR1: Front group (fixed) ──
    { label: "1", R: 67.6359, d: 8.6799, sd: 37.0, medium: 1 }, // G1 front
    { label: "2", R: 181.1834, d: 0.4, sd: 35.5 }, // G1 rear → air
    { label: "3", R: 54.6341, d: 11.4782, sd: 35.0, medium: 2 }, // G2 front (Super ED)
    { label: "4", R: 233.0436, d: 1.8824, sd: 31.5 }, // G2 rear → air
    { label: "5", R: 208.5222, d: 2.65, sd: 29.5, medium: 3 }, // G3 front
    { label: "6", R: 41.4576, d: 0.3, sd: 27.0 }, // G3 rear → air
    { label: "7", R: 42.3083, d: 11.5, sd: 27.0, medium: 4 }, // G4 front (ED)
    { label: "8", R: 276.9603, d: 0.4, sd: 26.5 }, // G4 rear → air
    {
      label: "9A",
      R: 71.084,
      d: 5.5858,
      sd: 26.5,
      medium: 5,
      asphere: { K: 0, A4: -1.343732e-6, A6: -3.875437e-10, A8: -7.218747e-14, A10: 1.266821e-16 },
    }, // G5 front (XA asph)
    { label: "10", R: 181.156, sd: 24.5 }, // G5 rear → air (d1)

    // ── GR2: First focus group (moves toward image) ──
    { label: "11", R: 122.3523, d: 3.1014, sd: 23.0, medium: 6 }, // G6 front
    { label: "12", R: 473.0091, d: 1.9, sd: 22.0, medium: 7 }, // G6→G7 junction
    { label: "13", R: 34.4892, d: 5.9178, sd: 20.5 }, // G7 rear → air
    { label: "14", R: 294.4306, d: 1.6, sd: 19.0, medium: 8 }, // G8 front
    { label: "15", R: 94.0758, sd: 18.5 }, // G8 rear → air (d2)

    // ── Aperture stop (fixed) ──
    { label: "STO", R: "flat" }, // d3

    // ── GR3: Second focus group (moves toward object) ──
    { label: "17", R: 79.1944, d: 1.25, sd: 15.5, medium: 9 }, // G9 front
    { label: "18", R: 42.8515, d: 5.5, sd: 15.3, medium: 10 }, // G9→G10 junction
    { label: "19", R: -85.5729, sd: 15.0 }, // G10 rear → air (d4)

    // ── GR4: Final group (fixed) ──
    { label: "20", R: -692.7243, d: 9.1465, sd: 15.0, medium: 11 }, // G11 front
    { label: "21", R: -38.95, d: 1.29, sd: 14.5, medium: 12 }, // G11→G12 junction
    { label: "22", R: 278.8445, d: 5.0, sd: 14.0 }, // G12 rear → air
    { label: "23", R: -51.8751, d: 1.28, sd: 13.5, medium: 13 }, // G13 front
    { label: "24", R: -292.7369, d: 17.8946, sd: 13.5 }, // G13 rear → filter FL
  ],

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.7,
    /* ── Variable air spacings (floating inner focus) ──
     *  d1 (surface 10): GR1 → GR2 gap
     *  d2 (surface 15): GR2 → Stop gap
     *  d3 (surface STO): Stop → GR3 gap
     *  d4 (surface 19): GR3 → GR4 gap
     *
     *  Patent Table 4:
     *    β = 0.0 (∞):    d1=3.000  d2=17.088  d3=12.691  d4=11.964
     *    β = −0.25 (MFD): d1=10.850 d2=9.238   d3=5.927   d4=18.728
     *  Sum d1+d2+d3+d4 = 44.743 (constant — internal focus)
     */
    keyframes: [0, 0.17049995969977386, 1],
    description:
      "Floating inner focus: GR2 (3 elements) moves toward image, GR3 (2 elements) moves toward object. Four XD linear motors, two per group.",
    // (moved from publishedStations) Every focus keyframe is a source row.
    published: [1, 2],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 3944.8322,
        distanceReference: "first-surface",
        source:
          "JP WO2019/187633 A1 (WO 2019/187633 A1), Numerical Example 1, Tables 1/4, PDF pp. 17-18; Table 4, 撮影倍率 -0.03 column, d0 row: d0 = 3944.8322 mm. The surface table lists d0 as the object-plane gap before surface 1. D1=3.96 mm, D2=16.128 mm, BF=13.057 mm, D3=11.599 mm.",
      },
      {
        zoomStation: 0,
        keyframe: 2,
        objectDistanceMm: 559.6264,
        distanceReference: "first-surface",
        source:
          "JP WO2019/187633 A1 (WO 2019/187633 A1), Numerical Example 1, Tables 1/4, PDF pp. 17-18; Table 4, 撮影倍率 -0.25 column, d0 row: d0 = 559.6264 mm. The surface table lists d0 as the object-plane gap before surface 1. D1=10.85 mm, D2=9.2381 mm, BF=18.7282 mm, D3=5.9273 mm.",
      },
    ],
  },

  gaps: {
    "10": { label: "D1", values: [[3.0, 3.96, 10.85]] },
    "15": { label: "D2", values: [[17.088, 16.128, 9.2381]] },
    STO: { label: "D3", values: [[12.6914, 11.599, 5.9273]] },
    "19": { label: "BF", values: [[11.964, 13.057, 18.7282]] },
  },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 1.854, fStops: [1.854, 2, 2.5, 2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  /* ── Filter FL (patent Table 1 surfaces 25–26): traced, not drawn ── */
  rearPlates: [
    {
      label: "FL",
      thicknessMm: 2.5,
      nd: 1.5168,
      vd: 64.2,
      glass: "N-BK7",
      gapAfterMm: 1.0,
      source: "WO 2019/187633 A1, Example 1 Table 1 surfaces 25–26",
      identity: {
        role: "opticalFilter",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent places an optical filter FL between the last lens group and the image plane without saying whose it is. It stands 1 mm ahead of the image, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "GR1 (+)", fromSurface: "1", toSurface: "10" },
    { text: "GR2 (−) FOCUS 1", fromSurface: "11", toSurface: "15" },
    { text: "GR3 (+) FOCUS 2", fromSurface: "17", toSurface: "19" },
    { text: "GR4 (−)", fromSurface: "20", toSurface: "24" },
  ],
  doublets: [
    { text: "D1", fromSurface: "11", toSurface: "13" },
    { text: "D2", fromSurface: "17", toSurface: "19" },
    { text: "D3", fromSurface: "20", toSurface: "22" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.52, yScFill: 0.38 },
} satisfies LensDataV2Input;

export default LENS_DATA;
