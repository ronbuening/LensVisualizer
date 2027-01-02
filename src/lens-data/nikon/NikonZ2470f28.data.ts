import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * WO 2020/136749 A1, Example 1; Table 1 and Figure 4.
 * 17 elements in 15 air-separated components and seven motion groups.
 * D5/D13/D18 and BF vary only with zoom; D21/D25/D27 also vary with focus.
 * Source near conjugates vary with zoom; G5/G6 focus toward the object.
 * Rims inferred from the original figure and checked across zoom/focus.
 * Physical iris schedule is explicitly inferred from source nominal f-numbers.
 * Rim cuts (2026-10-27): Figure 4 draws flat lands at the rims of the concave
 * faces 9 (L22 rear) and 22 (L51 front); rimCutDepthMm ends those caps at
 * 13.85 and 11.80 mm, just clear of the traced beams and outside the figure's
 * 13.21 / 11.58 mm lands, which would stop rays.
 * Rim extension (2026-10-29): Figure 4 (PDF p. 83; 11.49 native px/mm
 * from S1 to the image) gives L21's rear face 7 an opaque shoulder from
 * its existing 16.3 mm cap to the 21.5 mm front-face edge.
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "nikkor-z-24-70-f28",
  maker: "Nikon",
  name: "NIKON NIKKOR Z 24-70mm f/2.8 S",
  subtitle: "WO2020/136749 A1 EXAMPLE 1 — NIKON / MACHIDA, GOMIBUCHI",

  catalog: {
    lensMounts: ["nikon-z"],
    imageFormat: "135-full-frame",
    specs: ["17 ELEMENTS / 15 GROUPS", "f = 24.8–67.9 mm", "F/2.92", "2ω = 85.10°–33.84°", "4 ASPHERICAL SURFACES"],
    elementCount: 17,
    groupCount: 15,
    focalLengthMm: { marketing: [24, 70], design: [24.8, 67.9] },
    fNumber: { marketing: 2.8, design: 2.92 },
  },

  source: {
    patentNumber: "WO 2020/136749 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2020,
    authors: [
      "Kosuke Machida",
      "Osamu Gomibuchi",
      "Kenichi Kitano",
      "Mizuki Wayu",
      "Tsuneo Watanabe",
      "Makoto Horikoshi",
      "Ichiro Imaei",
    ],
    assignees: ["Nikon Corporation"],
  },

  /* ── Elements ── */
  elements: [
    // ── Group 1 — Front Positive (f = +119.1 mm) ──
    {
      id: 1,
      name: "L11",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.84666,
      vd: 23.8,
      focalLengthMm: -245.1,
      glass: "S-TIH53 (catalog-compatible inference; patent supplier unspecified)",
      apd: false,
      role: "Achromatic corrector — high-dispersion flint, cemented to L12",
      cemented: "D1",
    },
    {
      id: 2,
      name: "L12",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.755,
      vd: 52.34,
      focalLengthMm: 200.2,
      glass: "S-LAH97 (catalog-compatible inference; patent supplier unspecified)",
      apd: false,
      role: "Crown element of front achromatic doublet",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L13",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.7725,
      vd: 49.62,
      focalLengthMm: 131.4,
      glass: "S-LAH66 (catalog-compatible inference; patent supplier unspecified)",
      apd: false,
      role: "Principal converging element of G1",
    },

    // ── Group 2 — Variator, Negative (f = −22.1 mm) ──
    {
      id: 4,
      name: "L21",
      label: "Element 4",
      type: "Neg. Meniscus (1× Asph)",
      nd: 1.74389,
      vd: 49.53,
      focalLengthMm: -27.6,
      glass: "M-NBF1 (catalog-compatible inference; patent supplier unspecified)",
      apd: false,
      role: "Strong negative, aspherical front; manufacturing process unspecified",
    },
    {
      id: 5,
      name: "L22",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.7725,
      vd: 49.62,
      focalLengthMm: -38.4,
      glass: "S-LAH66 (catalog-compatible inference; patent supplier unspecified)",
      apd: false,
      role: "Symmetric biconcave — distributes negative power evenly",
    },
    {
      id: 6,
      name: "L23",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.72825,
      vd: 28.38,
      focalLengthMm: 30.8,
      glass: "J-SF10 (catalog-compatible inference; patent supplier unspecified)",
      apd: false,
      role: "Chromatic correction within variator — high-dispersion glass",
    },
    {
      id: 7,
      name: "L24",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.618,
      vd: 63.34,
      focalLengthMm: -68.4,
      glass: "S-PHM52 (catalog-compatible inference; patent supplier unspecified)",
      apd: "inferred",
      role: "Petzval correction, phosphate crown with mild anomalous dispersion",
    },

    // ── Group 3 — Compensator, Positive (f = +40.9 mm) ──
    {
      id: 8,
      name: "L31",
      label: "Element 8",
      type: "Pos. Meniscus (1× Asph)",
      nd: 1.6937,
      vd: 53.32,
      focalLengthMm: 233.0,
      glass: "LAC13 (catalog-compatible inference; patent supplier unspecified)",
      apd: false,
      role: "Weak positive near stop, aspherical front for zonal SA correction",
    },
    {
      id: 9,
      name: "L32",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.59319,
      vd: 67.9,
      focalLengthMm: 48.5,
      glass: "J-PSKH1 (catalog-compatible inference; patent supplier unspecified)",
      apd: false,
      role: "Main positive power of G3, ED glass candidate",
    },

    // ── Group 4 — Positive Relay (f = +115.7 mm) ──
    {
      id: 10,
      name: "L41",
      label: "Element 10",
      type: "Negative Meniscus",
      nd: 1.738,
      vd: 32.33,
      focalLengthMm: -37.7,
      glass: "J-KZFH9 (catalog-compatible inference; patent supplier unspecified)",
      apd: false,
      role: "Chromatic corrector in cemented doublet — niobium dense flint",
      cemented: "D2",
    },
    {
      id: 11,
      name: "L42",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.57,
      focalLengthMm: 29.6,
      glass: "J-FKH1 (catalog-compatible inference; patent supplier unspecified)",
      apd: false,
      role: "Primary ED element — fluorophosphate crown",
      cemented: "D2",
    },

    // ── Group 5 — 1st Focus Group, Positive (f = +124.7 mm) ──
    {
      id: 12,
      name: "L51",
      label: "Element 12",
      type: "Negative Meniscus",
      nd: 1.72047,
      vd: 34.71,
      focalLengthMm: -58.7,
      glass: "S-NBH8 (catalog-compatible inference; patent supplier unspecified)",
      apd: false,
      role: "Reduces SA sensitivity to focus position — niobium flint",
    },
    {
      id: 13,
      name: "L52",
      label: "Element 13",
      type: "Biconvex Positive",
      nd: 1.59349,
      vd: 67.0,
      focalLengthMm: 42.8,
      glass: "J-PSKH4 (catalog-compatible inference; patent supplier unspecified)",
      apd: false,
      role: "Main positive power of G5 focus group",
    },

    // ── Group 6 — 2nd Focus Group, Positive (f = +100.4 mm) ──
    {
      id: 14,
      name: "L61",
      label: "Element 14",
      type: "Pos. Meniscus (1× Asph)",
      nd: 1.79189,
      vd: 45.04,
      focalLengthMm: 100.4,
      glass: "792450 — dense lanthanum crown (patent nd=1.79189, νd=45.04; no exact public catalog match)",
      apd: false,
      role: "Single-element focus group, aspherical rear — largest aspheric departure",
    },

    // ── Group 7 — Rear Negative (f = −47.4 mm) ──
    {
      id: 15,
      name: "L71",
      label: "Element 15",
      type: "Positive Meniscus",
      nd: 1.94595,
      vd: 17.98,
      focalLengthMm: 115.8,
      glass: "FDS18 (catalog-compatible inference; patent supplier unspecified)",
      apd: false,
      role: "Extreme flint (nd≈1.95) — secondary spectrum correction via strong chromatic contribution",
    },
    {
      id: 16,
      name: "L72",
      label: "Element 16",
      type: "Biconcave Neg. (1× Asph)",
      nd: 1.85207,
      vd: 40.15,
      focalLengthMm: -54.9,
      glass: "M-TAFD305 (catalog-compatible inference; patent supplier unspecified)",
      apd: false,
      role: "Aspherical front corrects field curvature and astigmatism",
    },
    {
      id: 17,
      name: "L73",
      label: "Element 17",
      type: "Negative Meniscus",
      nd: 1.58913,
      vd: 61.22,
      focalLengthMm: -99.5,
      glass: "S-BAL35 (catalog-compatible inference; patent supplier unspecified)",
      apd: false,
      role: "Final element — telecentricity and field curvature trim",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ──
   *  Patent convention: Z(h) = h²/R / [1 + √(1−κ(h/R)²)] + ΣAᵢhⁱ
   *  Equation (A), PDF p. 30: κ = 1.0 corresponds to standard K = 0.
   *  Template K field uses standard conic constant K where (1+K) appears in sag equation.
   */
  surfaces: [
    // ── Group 1 ──
    { label: "1", R: 234.3873, d: 2.5, sd: 34, medium: 1 }, // L11 front (cemented doublet D1)
    { label: "2", R: 109.518, d: 5.2, sd: 34, medium: 2 }, // L11→L12 junction
    { label: "3", R: 389.6852, d: 0.2, sd: 31.5 }, // L12 rear → air
    { label: "4", R: 59.0627, d: 5.7, sd: 28.8, medium: 3 }, // L13 front
    { label: "5", R: 135.3649, sd: 28.8 }, // L13 rear → air (VARIABLE: zoom D5)

    // ── Group 2 ──
    {
      label: "6A",
      R: 218.442,
      d: 2.0,
      sd: 21.5,
      medium: 4,
      asphere: {
        K: 0,
        A4: 5.27866e-6,
        A6: -5.41835e-9,
        A8: 1.33113e-11,
        A10: -2.04736e-14,
        A12: 2.0509e-17,
      },
    }, // L21 front (aspherical)
    { label: "7", R: 18.6957, d: 9.658, sd: 16.3, rimExtensionSd: 21.5 }, // L21 rear → air
    { label: "8", R: -59.6856, d: 1.3, sd: 14.5, medium: 5 }, // L22 front
    { label: "9", R: 59.6856, d: 0.442, sd: 14.5, rimCutDepthMm: 1.63 }, // L22 rear → air
    { label: "10", R: 39.2099, d: 6.4, sd: 14.2, medium: 6 }, // L23 front
    { label: "11", R: -48.6731, d: 1.933, sd: 14.2 }, // L23 rear → air
    { label: "12", R: -26.4065, d: 1.3, sd: 13, medium: 7 }, // L24 front
    { label: "13", R: -71.7612, sd: 13 }, // L24 rear → air (VARIABLE: zoom D13)

    // ── Aperture Stop ──
    { label: "STO", R: "flat", d: 1.712 }, // aperture stop (patent surface 14)

    // ── Group 3 ──
    {
      label: "15A",
      R: 71.8876,
      d: 2.5,
      sd: 14.2,
      medium: 8,
      asphere: {
        K: 0,
        A4: -4.55747e-6,
        A6: -1.40092e-10,
        A8: -8.81384e-13,
        A10: -8.42653e-15,
      },
    }, // L31 front (aspherical)
    { label: "16", R: 127.6411, d: 0.716, sd: 14.2 }, // L31 rear → air
    { label: "17", R: 38.7492, d: 5.9, sd: 14.8, medium: 9 }, // L32 front
    { label: "18", R: -105.4274, sd: 14.8 }, // L32 rear → air (VARIABLE: zoom D18)

    // ── Group 4 ──
    { label: "19", R: 67.0276, d: 1.3, sd: 14.5, medium: 10 }, // L41 front (cemented doublet D2)
    { label: "20", R: 19.5126, d: 9.7, sd: 14.5, medium: 11 }, // L41→L42 junction
    { label: "21", R: -50.5609, sd: 13.7 }, // L42 rear → air (VARIABLE: zoom+focus D21)

    // ── Group 5 ──
    { label: "22", R: -23.9237, d: 1.2, sd: 12.2, rimCutDepthMm: 3.11, medium: 12 }, // L51 front
    { label: "23", R: -56.2081, d: 0.2, sd: 12.2 }, // L51 rear → air
    { label: "24", R: 103.1749, d: 5.9, sd: 13.5, medium: 13 }, // L52 front
    { label: "25", R: -33.0197, sd: 13.5 }, // L52 rear → air (VARIABLE: zoom+focus D25)

    // ── Group 6 ──
    { label: "26", R: -70.6288, d: 3.5, sd: 14.5, medium: 14 }, // L61 front
    {
      label: "27A",
      R: -38.2153,
      sd: 14.5,
      asphere: {
        K: 0,
        A4: 1.09543e-5,
        A6: -2.36281e-8,
        A8: 1.42728e-10,
        A10: -5.02724e-13,
        A12: 7.518e-16,
      },
    }, // L61 rear → air (aspherical, VARIABLE: zoom+focus D27)

    // ── Group 7 ──
    { label: "28", R: -43.9824, d: 3.0, sd: 15, medium: 15 }, // L71 front
    { label: "29", R: -32.4253, d: 0.2, sd: 15 }, // L71 rear → air
    {
      label: "30A",
      R: -100.5837,
      d: 1.5,
      sd: 15,
      medium: 16,
      asphere: {
        K: 0,
        A4: -2.18913e-6,
        A6: -2.29301e-8,
        A8: 3.94582e-11,
        A10: -9.842e-14,
      },
    }, // L72 front (aspherical)
    { label: "31", R: 88.1634, d: 7.847, sd: 15 }, // L72 rear → air
    { label: "32", R: -25.2838, d: 1.4, sd: 16.7, medium: 17 }, // L73 front
    { label: "33", R: -45.3661, sd: 16.7 }, // L73 rear → air (VARIABLE: BF)
  ],

  zoom: {
    /* (moved from zoomPositions) ── Zoom lens fields ── */
    // (moved from publishedStations) The close-focus row is source-tabulated.
    // (moved from zoomCloseFocusM) Derived object-to-image conjugates of the published near states (approximately β = −1/30).
    stations: [
      { focalLengthMm: 24.8, closeFocusM: 0.8442451232175309, label: "Wide", published: true, publishedFocus: [1] },
      { focalLengthMm: 50, closeFocusM: 1.5820322546720436, published: true, publishedFocus: [1] },
      { focalLengthMm: 67.9, closeFocusM: 2.095597522564697, label: "Tele", published: true, publishedFocus: [1] },
    ],
    // Physical iris schedule inferred by tracing the source f/2.92 entrance pupil at each zoom station.
    step: 0.004,
  },
  sensorStack: {
    source: "airEquivalent",
    note: "The source expresses back focus as an air-equivalent distance. The model has no separate sensor plate.",
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.8442451232175309,
    description:
      "Dual-group inner focus: G5 and G6 move independently toward object. Patent near states correspond to about 1:30 magnification; displayed endpoint distance varies with zoom and is calculated from the prescription.",
  },

  /* (moved from var) ── Variable air spacings (zoom + focus) ──
   *  3 zoom positions: Wide (24.8mm), Mid (50mm), Tele (67.9mm).
   *  Each value is [d_infinity, d_close_focus] at that zoom position.
   *
   *  D5, D13, D18: zoom-only gaps (identical inf/close values).
   *  D21, D25, D27: zoom + focus gaps; BF: zoom only (different inf/close).
   *
   *  Focus groups: G5 (gaps D21, D25) and G6 (gaps D25, D27).
   *  G4 and G7 are stationary during focus.
   *  Sum of focus gap changes = 0 at each zoom position (verified ±0.001mm).
   */
  gaps: {
    // Zoom-only gaps
    "5": {
      label: "G1–G2",
      values: [
        [1.78, 1.78],
        [21.22, 21.22],
        [30.246, 30.246],
      ],
    }, // G1→G2
    "13": {
      label: "G2–STO",
      values: [
        [19.285, 19.285],
        [6.132, 6.132],
        [2.013, 2.013],
      ],
    }, // G2→Stop/G3
    "18": {
      label: "G3–G4",
      values: [
        [9.167, 9.167],
        [3.866, 3.866],
        [1.493, 1.493],
      ],
    }, // G3→G4
    // Zoom + focus gaps
    "21": {
      label: "G4–G5",
      values: [
        [5.179, 4.137],
        [14.279, 12.991],
        [19.018, 17.666],
      ],
    }, // G4→G5
    "25": {
      label: "G5–G6",
      values: [
        [2.679, 3.249],
        [3.515, 4.079],
        [2.616, 3.027],
      ],
    }, // G5→G6
    "27A": {
      label: "G6–G7",
      values: [
        [6.128, 6.6],
        [2.807, 3.53],
        [1.953, 2.893],
      ],
    }, // G6→G7
    "33": {
      label: "BF",
      values: [
        [11.93, 11.93],
        [23.42, 23.42],
        [28.62, 28.62],
      ],
    }, // BF (G7→image)
  },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 2.92, fStops: [2.92, 3.2, 3.5, 4, 4.5, 5, 5.6, 6.3, 8, 11, 16] },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "G1 (+119)", fromSurface: "1", toSurface: "5" },
    { text: "G2 (−22)", fromSurface: "6A", toSurface: "13" },
    { text: "G3 (+41)", fromSurface: "STO", toSurface: "18" },
    { text: "G4 (+116)", fromSurface: "19", toSurface: "21" },
    { text: "G5 (+125)", fromSurface: "22", toSurface: "25" },
    { text: "G6 (+100)", fromSurface: "26", toSurface: "27A" },
    { text: "G7 (−47)", fromSurface: "28", toSurface: "33" },
  ],
  doublets: [
    { text: "D1", fromSurface: "1", toSurface: "3" },
    { text: "D2", fromSurface: "19", toSurface: "21" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.48, yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
