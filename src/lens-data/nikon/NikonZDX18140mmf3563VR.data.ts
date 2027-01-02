import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — NIKON NIKKOR Z DX 18-140mm f/3.5-6.3 VR              ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: WO 2022/264542 A1, Example 1 (Table 1).             ║
 * ║  Nikon Corporation (Sashima, Yokoi, Ishikawa).                     ║
 * ║  Priority: JP 2021-099589, 15 June 2021.                          ║
 * ║  Published: 22 December 2022.                                      ║
 * ║                                                                    ║
 * ║  5-group zoom: G1(+) G2(−) G3(+) G4(−) G5(−).                    ║
 * ║  17 elements in 13 groups, 2 ED, 2 aspherical (hybrid composite). ║
 * ║  Zoom ratio 7.327×.                                                ║
 * ║                                                                    ║
 * ║  Focus: G4 (cemented doublet L41+L42) moves image-ward for        ║
 * ║    close focus. STM AF motor. MFD 0.20 m.                         ║
 * ║  VR: GVR sub-group (L35+L36) within G3, perpendicular shift.      ║
 * ║                                                                    ║
 * ║  Zoom variable gaps: D5, D13 (zoom only).                         ║
 * ║  Focus variable gaps: D26, D29 (zoom + focus).                    ║
 * ║  Rear gap D33 (zoom only) ends at the cover glass (`rearPlates`).  ║
 * ║                                                                    ║
 * ║  NOTE ON COVER GLASS:                                              ║
 * ║    Patent surfaces 34-35 (plate PP, nd=1.51680, νd=64.14,          ║
 * ║    d=1.600, then 1.000 mm air to the image plane) are modeled in   ║
 * ║    `rearPlates` (traced, not drawn). D33 = patent 8.272 / 18.869 / ║
 * ║    33.216 mm; air-equivalent Bf matches the patent's printed       ║
 * ║    10.327 / 20.923 / 35.271 mm.                                    ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Estimated via combined marginal + chief ray trace at all three  ║
 * ║    zoom positions. Maximum SD across zoom used per surface.        ║
 * ║    Front group constrained by 62 mm filter thread.                 ║
 * ║    All validated: sd/|R| < 0.90, element SD ratio ≤ 1.25,         ║
 * ║    edge thickness ≥ 0.3 mm, cross-gap sag intrusion ≤ 90% gap.   ║
 * ║                                                                    ║
 * ║  NOTE ON RIM CUTS (2026-10-27):                                    ║
 * ║    Fig. 1 draws flat lands at the rims of concave faces 7 (L21)    ║
 * ║    and 30 (L51). Face 30 carries rimCutDepthMm 3.38 (cut radius    ║
 * ║    9.96 mm); face 7 stays uncut: it would vignette the wide end.   ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

// Table 1 (PDF pp. 28–30) supplies d-line coordinates; catalog names are spectral proxies only.
// Resin chemistry/curing and the low-dispersion elements' partial dispersion are not source measurements.
const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "nikon-z-dx-18-140-f35-63-vr",
  maker: "Nikon",
  name: "NIKON NIKKOR Z DX 18-140mm f/3.5-6.3 VR",
  subtitle: "WO 2022/264542 A1 Example 1 — Nikon Corporation",

  catalog: {
    lensMounts: ["nikon-z"],
    imageFormat: "aps-c",
    specs: [
      "17 ELEMENTS / 13 GROUPS",
      "f = 18.5–135.8 mm (design)",
      "F/3.5–6.3",
      "2ω ≈ 78.4°–11.5°",
      "2 ASPHERICAL SURFACES (hybrid composite)",
      "2 ED ELEMENTS",
    ],
    elementCount: 17,
    groupCount: 13,
    /* ── Metadata ── */
    focalLengthMm: { marketing: [18, 140], design: [18.54, 135.845] },
    fNumber: { marketing: 3.5, design: 3.604 },
  },

  source: {
    patentNumber: "WO 2022/264542 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2022,
    authors: ["Tomoyuki Sashima", "Norikazu Yokoi", "Takahiro Ishikawa"],
    assignees: ["Nikon Corporation"],
  },

  /* ── Elements ── */
  elements: [
    /* ── G1 (+) — 3 elements, cemented doublet L11+L12 plus singlet L13 ── */
    {
      id: 1,
      name: "L11",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.80518,
      vd: 25.45,
      focalLengthMm: -187.7,
      glass: "S-TIH6 (OHARA)",
      role: "Front negative meniscus of G1 cemented doublet; convex toward object",
      cemented: "D1",
    },
    {
      id: 2,
      name: "L12",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.57,
      focalLengthMm: 99.2,
      glass: "J-FKH1 (HIKARI catalog spectral proxy; production supplier unspecified)",
      apd: "inferred",
      apdNote: "Anomalous dispersion inferred from the J-FKH1 catalog proxy; the source supplies nd/vd, not a partial-dispersion measurement or named production glass.",
      role: "Positive element of G1 cemented doublet; primary chromatic correction partner",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L13",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.48749,
      vd: 70.31,
      focalLengthMm: 119.1,
      glass: "S-FSL5 (OHARA)",
      role: "Positive meniscus singlet; convex toward object",
    },

    /* ── G2 (−) — 4 elements, all air-spaced ── */
    {
      id: 4,
      name: "L21",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.83481,
      vd: 42.73,
      focalLengthMm: -18.7,
      glass: "S-LAH55V (OHARA)",
      role: "Strong negative meniscus; convex toward object, variator front",
    },
    {
      id: 5,
      name: "L22",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.744,
      vd: 44.81,
      focalLengthMm: -27.0,
      glass: "S-LAM2 (OHARA)",
      role: "Biconcave negative; variator Petzval contribution",
    },
    {
      id: 6,
      name: "L23",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.80809,
      vd: 22.74,
      focalLengthMm: 20.6,
      glass: "J-SFH1 (Hikari)",
      role: "Biconvex positive; dense flint chromatic corrector in variator",
    },
    {
      id: 7,
      name: "L24",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.7725,
      vd: 49.62,
      focalLengthMm: -33.9,
      glass: "S-LAH66 (OHARA)",
      role: "Negative meniscus; concave toward object, variator rear",
    },

    /* ── G3 (+) — 8 elements: L31(hybrid) + L32 + L33+L34(cemented ED) + L35(hybrid)+L36(cemented VR) ── */
    {
      id: 8,
      name: "L31r",
      label: "Element 8",
      type: "Pos. Meniscus (1× Asph)",
      nd: 1.56093,
      vd: 36.64,
      focalLengthMm: 630.6,
      glass: "Optical resin (patent hybrid layer; chemistry, curing method and supplier unspecified)",
      role: "Aspherical resin layer on L31g; composite aspheric corrector",
      cemented: "H1",
    },
    {
      id: 9,
      name: "L31g",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.51742,
      vd: 52.2,
      focalLengthMm: 32.5,
      glass: "S-NSL36 (OHARA; patent coordinate match)",
      role: "Glass body of hybrid composite L31; positive power contributor",
      cemented: "H1",
    },
    {
      id: 10,
      name: "L32",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.60342,
      vd: 38.03,
      focalLengthMm: 86.3,
      glass: "S-TIM5 (OHARA)",
      role: "Biconvex positive singlet in G3",
    },
    {
      id: 11,
      name: "L33",
      label: "Element 11",
      type: "Negative Meniscus",
      nd: 2.001,
      vd: 29.12,
      focalLengthMm: -15.8,
      glass: "S-LAH99 (OHARA catalog spectral proxy; production supplier unspecified)",
      role: "Strong negative meniscus; convex toward object, front of ED doublet",
      cemented: "D2",
    },
    {
      id: 12,
      name: "L34",
      label: "Element 12",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.57,
      focalLengthMm: 21.3,
      glass: "J-FKH1 (HIKARI catalog spectral proxy; production supplier unspecified)",
      apd: "inferred",
      apdNote: "Anomalous dispersion inferred from the J-FKH1 catalog proxy; the source supplies nd/vd, not a partial-dispersion measurement or named production glass.",
      role: "ED positive element; rear of cemented doublet, primary chromatic correction",
      cemented: "D2",
    },
    {
      id: 13,
      name: "L35r",
      label: "Element 13",
      type: "Neg. Meniscus (1× Asph)",
      nd: 1.56093,
      vd: 36.64,
      focalLengthMm: -1580.6,
      glass: "Optical resin (patent hybrid layer; chemistry, curing method and supplier unspecified)",
      role: "Aspherical resin layer on L35g; VR sub-group front",
      cemented: "T1",
    },
    {
      id: 14,
      name: "L35g",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.5168,
      vd: 64.14,
      focalLengthMm: 23.4,
      glass: "J-BK7A (Hikari)",
      role: "Glass body of hybrid composite L35; positive power in VR sub-group",
      cemented: "T1",
    },
    {
      id: 15,
      name: "L36",
      label: "Element 15",
      type: "Negative Meniscus",
      nd: 1.66755,
      vd: 41.87,
      focalLengthMm: -131.9,
      glass: "J-BASF6 (Hikari)",
      role: "Negative meniscus; concave toward object, VR sub-group rear, cemented to L35g",
      cemented: "T1",
    },

    /* ── G4 (−) — 2 elements, cemented doublet, focusing group ── */
    {
      id: 16,
      name: "L41",
      label: "Element 16",
      type: "Biconvex Positive",
      nd: 2.001,
      vd: 29.12,
      focalLengthMm: 30.7,
      glass: "S-LAH99 (OHARA catalog spectral proxy; production supplier unspecified)",
      role: "Biconvex positive; front of focus doublet",
      cemented: "D3",
    },
    {
      id: 17,
      name: "L42",
      label: "Element 17",
      type: "Biconcave Negative",
      nd: 1.804,
      vd: 46.6,
      focalLengthMm: -17.8,
      glass: "S-LAH65V (OHARA)",
      role: "Biconcave negative; rear of focus doublet, dense lanthanum flint (νd < 50)",
      cemented: "D3",
    },

    /* ── G5 (−) — 2 elements, air-spaced ── */
    {
      id: 18,
      name: "L51",
      label: "Element 18",
      type: "Negative Meniscus",
      nd: 1.90265,
      vd: 35.77,
      focalLengthMm: -37.7,
      glass: "J-LASFH9 (Hikari)",
      role: "Negative meniscus; concave toward object, field flattener",
    },
    {
      id: 19,
      name: "L52",
      label: "Element 19",
      type: "Positive Meniscus",
      nd: 1.84666,
      vd: 23.8,
      focalLengthMm: 69.7,
      glass: "S-TIH53 (OHARA catalog spectral proxy; production supplier unspecified)",
      role: "Positive meniscus; concave toward object, dense flint chromatic/Petzval corrector",
    },
  ],

  /* ── Surface Prescription ── */
  /* (moved from asph) ── Aspherical Coefficients ──
   *  Patent convention: κ = 1.0000 → K = κ − 1 = 0 (sphere base).
   *  Both aspherical surfaces are hybrid composite resin layers.
   */
  surfaces: [
    /* ── G1 ── */
    { label: "1", R: 78.364, d: 1.65, sd: 25.5, medium: 1 },
    { label: "2", R: 51.125, d: 6.08, sd: 24.5, medium: 2 },
    { label: "3", R: -1387.433, d: 0.1, sd: 23.5 },
    { label: "4", R: 51.002, d: 3.95, sd: 23.0, medium: 3 },
    { label: "5", R: 408.278, sd: 20.1 },

    /* ── G2 ── */
    { label: "6", R: 105.667, d: 1.0, sd: 14.0, medium: 4 },
    { label: "7", R: 13.538, d: 5.877, sd: 12.0 },
    { label: "8", R: -40.384, d: 1.0, sd: 9.5, medium: 5 },
    { label: "9", R: 40.384, d: 0.71, sd: 9.5 },
    { label: "10", R: 26.016, d: 3.25, sd: 10.5, medium: 6 },
    { label: "11", R: -43.626, d: 0.84, sd: 10.0 },
    { label: "12", R: -21.186, d: 0.9, sd: 7.5, medium: 7 },
    { label: "13", R: -113.505, sd: 7.5 },

    /* ── Aperture Stop (between G2 and G3, travels with G3) ── */
    { label: "STO", R: "flat", d: 1.5 },

    /* ── G3 ── */
    /* L31 hybrid composite (resin + glass) */
    {
      label: "15A",
      R: 16.582,
      d: 0.15,
      sd: 6.8,
      medium: 8,
      asphere: {
        K: 0,
        A4: -2.96855e-5,
        A6: -5.04688e-8,
        A8: -4.78359e-12,
        A10: 0,
      },
    },
    { label: "16", R: 17.341, d: 3.35, sd: 6.8, medium: 9 },
    { label: "17", R: -499.849, d: 1.0, sd: 7.0 },

    /* L32 singlet */
    { label: "18", R: 54.519, d: 1.56, sd: 7.5, medium: 10 },
    { label: "19", R: -1162.912, d: 4.249, sd: 7.5 },

    /* L33+L34 cemented ED doublet */
    { label: "20", R: 287.817, d: 0.95, sd: 8.0, medium: 11 },
    { label: "21", R: 15.0, d: 3.9, sd: 8.5, medium: 12 },
    { label: "22", R: -33.047, d: 1.0, sd: 9.5 },

    /* L35 hybrid composite (resin + glass) + L36 cemented — VR sub-group */
    {
      label: "23A",
      R: 20.944,
      d: 0.15,
      sd: 9.5,
      medium: 13,
      asphere: {
        K: 0,
        A4: -1.94678e-5,
        A6: -1.10034e-8,
        A8: -1.10745e-10,
        A10: 0,
      },
    },
    { label: "24", R: 20.408, d: 4.56, sd: 9.5, medium: 14 },
    { label: "25", R: -27.508, d: 0.9, sd: 9.5, medium: 15 },
    { label: "26", R: -40.524, sd: 9.5 },

    /* ── G4 — focusing group (cemented doublet L41+L42) ── */
    { label: "27", R: 164.872, d: 1.8, sd: 9.5, medium: 16 },
    { label: "28", R: -37.498, d: 0.9, sd: 9.0, medium: 17 },
    { label: "29", R: 23.384, sd: 9.0 },

    /* ── G5 ── */
    { label: "30", R: -16.37, d: 1.1, sd: 11.0, rimCutDepthMm: 3.38, medium: 18 },
    { label: "31", R: -32.544, d: 0.1, sd: 11.5 },
    { label: "32", R: -502.457, d: 2.08, sd: 11.5, medium: 19 },
    { label: "33", R: -52.88, sd: 12.0 }, // D33 var — gap to the PP plate
  ],

  zoom: {
    /* (moved from zoomPositions) ── Zoom Configuration ── */
    // (moved from publishedStations) Patent read 2026-10-06: Close-focus gaps at W/M/T are WO 2022/264542 A1 Example 1 Table 1 close-distance rows (β
    // = -0.151/-0.147/-0.333; object distance 96.613/280.487/248.897 mm).
    stations: [
      { focalLengthMm: 18.54, nominalFNumber: 3.604, closeFocusM: 0.2, label: "Wide", published: true, publishedFocus: [1] },
      { focalLengthMm: 50.034, nominalFNumber: 4.938, closeFocusM: 0.4, published: true, publishedFocus: [1] },
      { focalLengthMm: 135.845, nominalFNumber: 6.486, closeFocusM: 0.4, label: "Tele", published: true, publishedFocus: [1] },
    ],
    step: 0.004,
  },

  /* ── Focus & Aperture ── */
  focus: {
    closeFocusM: 0.2,
    description: "G4 inner focus (cemented doublet L41+L42 moves image-ward). STM AF motor.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 96.613,
        distanceReference: "first-surface",
        source:
          "WO 2022/264542 A1, Example 1, Table 1, 可変間隔データ, 至近距離合焦状態, W column (gaps continue PDF p31); mm per ¶0107, PDF p30: 物体距離 96.613; gaps (mm): 5=1.137, 13=20.855, 26=3.492, 29=12.425, 33=8.272. Reference identified by the conjugate audit (audit-resolved).",
      },
      {
        zoomStation: 1,
        keyframe: 1,
        objectDistanceMm: 280.487,
        distanceReference: "first-surface",
        source:
          "WO 2022/264542 A1, Example 1, Table 1, 可変間隔データ, 至近距離合焦状態, M column (gaps continue PDF p31); mm per ¶0107, PDF p30: 物体距離 280.487; gaps (mm): 5=18.064, 13=6.402, 26=8.922, 29=10.049, 33=18.869. Reference identified by the conjugate audit (audit-resolved).",
      },
      {
        zoomStation: 2,
        keyframe: 1,
        objectDistanceMm: 248.897,
        distanceReference: "first-surface",
        source:
          "WO 2022/264542 A1, Example 1, Table 1, 可変間隔データ, 至近距離合焦状態, T column (gaps continue PDF p31); mm per ¶0107, PDF p30: 物体距離 248.897; gaps (mm): 5=38.687, 13=2.04, 26=10.681, 29=9.274, 33=33.216. Reference identified by the conjugate audit (audit-resolved).",
      },
    ],
  },

  /* (moved from var) ── Variable Air Spacings ──
   *  3 zoom positions: Wide (18.540), Mid (50.034), Tele (135.845).
   *  Format: [[d_inf, d_close], [d_inf, d_close], [d_inf, d_close]]
   *
   *  D5, D13: zoom only (identical inf/close).
   *  D26, D29: zoom + focus (G4 moves image-ward for close focus).
   *  D33: zoom only, gap to the PP cover glass (`rearPlates`).
   *
   *  Focus travel (D26 close − D26 inf):
   *    Wide:  1.557 mm
   *    Mid:   2.632 mm
   *    Tele:  8.772 mm
   *
   *  Gap conservation check (D26 + D29 = const per zoom position):
   *    Wide:  1.935 + 13.983 = 15.918,  3.492 + 12.425 = 15.917 ✓
   *    Mid:   6.290 + 12.681 = 18.971,  8.922 + 10.049 = 18.971 ✓
   *    Tele:  1.909 + 18.046 = 19.955, 10.681 +  9.274 = 19.955 ✓
   */
  gaps: {
    "5": {
      label: "D5",
      values: [
        [1.137, 1.137],
        [18.064, 18.064],
        [38.687, 38.687],
      ],
    },
    "13": {
      label: "D13",
      values: [
        [20.855, 20.855],
        [6.402, 6.402],
        [2.04, 2.04],
      ],
    },
    "26": {
      label: "D26",
      values: [
        [1.935, 3.492],
        [6.29, 8.922],
        [1.909, 10.681],
      ],
    },
    "29": {
      label: "D29",
      values: [
        [13.983, 12.425],
        [12.681, 10.049],
        [18.046, 9.274],
      ],
    },
    "33": {
      label: "BF",
      values: [
        [8.272, 8.272],
        [18.869, 18.869],
        [33.216, 33.216],
      ],
    },
  },

  aperture: { fStops: [3.5, 4, 4.5, 5, 5.6, 6.3, 8, 11, 16, 22], maxFNumber: 22, blades: 7 },

  /* ── Cover glass PP (patent surfaces 34–35): traced, not drawn ── */
  rearPlates: [
    {
      label: "PP",
      thicknessMm: 1.6,
      nd: 1.5168,
      vd: 64.14,
      glass: "J-BK7A",
      gapAfterMm: 1.0,
      source: "WO 2022/264542 A1, Example 1 Table 1 surfaces 34–35",
      identity: {
        role: "coverGlass",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent lists a parallel plate PP between the last lens group and the image plane, read as sensor cover glass. It stands 1 mm ahead of the image, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  /* ── Group & Doublet Annotations ── */
  groups: [
    { text: "G1 (+)", fromSurface: "1", toSurface: "5" },
    { text: "G2 (−)", fromSurface: "6", toSurface: "13" },
    { text: "G3 (+)", fromSurface: "15A", toSurface: "26" },
    { text: "G4 (−)", fromSurface: "27", toSurface: "29" },
    { text: "G5 (−)", fromSurface: "30", toSurface: "33" },
  ],
  doublets: [
    { text: "D1", fromSurface: "1", toSurface: "3" },
    { text: "H1", fromSurface: "15A", toSurface: "17" },
    { text: "D2", fromSurface: "20", toSurface: "22" },
    { text: "T1", fromSurface: "23A", toSurface: "26" },
    { text: "D3", fromSurface: "27", toSurface: "29" },
  ],

  /* ── Layout Tuning ── */
  layout: { scFill: 0.45, yScFill: 0.28 },
} satisfies LensDataV2Input;

export default LENS_DATA;
