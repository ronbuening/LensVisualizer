import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — SONY FE 70-200mm F2.8 GM OSS II (SEL70200GM2)        ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: JP 2023-039817 A, Example 2 (実施例2).               ║
 * ║  Sony Group Corporation / Naoki Miyagawa, Shūgo Takahashi.        ║
 * ║  Positive-lead telephoto zoom, 8 mechanical groups (GR1–GR8).     ║
 * ║  17 elements / 14 groups, 5 aspherical surfaces on 3 elements.    ║
 * ║  Internal zoom (constant overall length 215.07 mm).               ║
 * ║  Focus: floating inner focus — GR6 (neg.) and GR7 (pos.) move     ║
 * ║    in opposite directions for close focus.                         ║
 * ║  Zoom variable gaps: d6, d8, d11, d13 (zoom only).                ║
 * ║  Focus variable gaps: d23, d26, d28 (zoom + focus).               ║
 * ║                                                                    ║
 * ║  NOTE ON CLOSE FOCUS:                                              ║
 * ║    Patent publishes variable data at 1000 mm object distance.      ║
 * ║    Production lens achieves 0.40 m (Wide) / 0.82 m (Tele).        ║
 * ║    closeFocusM = 1.0 matches the patent's numerical model.        ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Table 6 prints an effective diameter (φi) for every surface;    ║
 * ║    non-stop SD = φi / 2, rounded half-up to 0.01 mm. S2 and S3     ║
 * ║    are 33.08 (φ 66.15): they had been trimmed to 32.09 to pass     ║
 * ║    the default cross-gap limit, which clipped the F/2.88 axial     ║
 * ║    ray at 193.95 mm (33.06 mm at both surfaces; traced f/2.97).    ║
 * ║    L11 rear and L12 front keep 0.011 mm of air at that rim and     ║
 * ║    FIG. 14 draws them meeting there, so gapSagFrac is 0.97.        ║
 * ║                                                                    ║
 * ║  NOTE ON INDEX COLUMN AND GLASS:                                   ║
 * ║    Table 6 heads its index column ndi and ¶0056 calls it the       ║
 * ║    d-line index, but the printed values are e-line indices paired  ║
 * ║    with d-line Abbe numbers. All 17 equal a HOYA or OHARA catalog  ║
 * ║    ne (16 to five decimals, S-TIH11 to 0.00001) with that glass's  ║
 * ║    νd at the printed one decimal; none equals a catalog nd.        ║
 * ║    The printed values are stored unchanged. Every element is       ║
 * ║    indexReference "e", carries its catalog name and traces on the  ║
 * ║    catalog curve anchored to the printed index. The vd slot keeps  ║
 * ║    the printed d-line Abbe number (catalog νe is 0.2–0.4 lower).   ║
 * ║    Table 6 lists no cover glass or filter plate.                   ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "sony-fe-70-200mm-f28-gm-ii",
  maker: "Sony",
  name: "SONY FE 70-200mm f/2.8 GM OSS II",
  subtitle: "JP 2023-039817 A EXAMPLE 2 — SONY / MIYAKAWA, TAKAHASHI",

  catalog: {
    lensMounts: ["sony-fe"],
    imageFormat: "135-full-frame",
    specs: [
      "17 ELEMENTS / 14 GROUPS",
      "f = 72.1–194.0 mm",
      "F/2.88",
      "2ω = 33.4°–12.7°",
      "5 ASPHERICAL SURFACES (3 ELEMENTS)",
    ],
    elementCount: 17,
    groupCount: 14,
    acceptsTeleconverters: true, // Sony lists SEL14TC / SEL20TC teleconverter compatibility
    /* ── Explicit metadata ── */
    focalLengthMm: { marketing: [70, 200], design: [72.14, 193.95] },
    fNumber: { marketing: 2.8, design: 2.88 },
  },

  source: {
    patentNumber: "JP 2023-039817 A",
    example: { label: "Example 2", id: "2" },
    patentYear: 2023,
    authors: ["Naoki Miyagawa", "Shugo Takahashi"],
    assignees: ["Sony Group Corporation"],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.7766,
      vd: 29.7,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column nd, but all 17 of its indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -398.1,
      glass: "NBFD29 (HOYA; catalog ne 1.77660 as printed, vd 29.74 printed as 29.7; supplier unconfirmed)",
      apd: false,
      role: "Front negative meniscus — Petzval field-flattening contribution at largest beam diameter",
    },
    {
      id: 2,
      name: "L12",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.4381,
      vd: 95.1,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column nd, but all 17 of its indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 197.2,
      glass: "FCD100 (HOYA; catalog ne 1.43810 as printed, vd 95.10 printed as 95.1; supplier unconfirmed)",
      apd: "inferred",
      apdNote: "Super ED fluorophosphate class; the patent prints an e-line index and a d-line Abbe number only.",
      role: "First Super ED element — primary axial chromatic and positive power",
    },
    {
      id: 3,
      name: "L13",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.4381,
      vd: 95.1,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column nd, but all 17 of its indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 191.4,
      glass: "FCD100 (HOYA; catalog ne 1.43810 as printed, vd 95.10 printed as 95.1; supplier unconfirmed)",
      apd: "inferred",
      apdNote: "Super ED fluorophosphate class; the patent prints an e-line index and a d-line Abbe number only.",
      role: "Second Super ED element — completes front collector positive power",
    },
    {
      id: 4,
      name: "L21",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.77621,
      vd: 49.6,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column nd, but all 17 of its indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -61.8,
      glass: "S-LAH66 (OHARA; catalog ne 1.77621 as printed, vd 49.60 printed as 49.6; supplier unconfirmed)",
      apd: false,
      role: "First variator (GR2) — single-element negative zoom group, strongest |power| in variator",
    },
    {
      id: 5,
      name: "L31",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.49845,
      vd: 81.6,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column nd, but all 17 of its indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -69.3,
      glass: "FCD1 (HOYA; catalog ne 1.49845 as printed, vd 81.61 printed as 81.6; supplier unconfirmed)",
      apd: "inferred",
      apdNote: "ED fluorophosphate class; the patent prints an e-line index and a d-line Abbe number only.",
      role: "Second variator (GR3) negative element — ED achromatizer",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L32",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.8629,
      vd: 24.8,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column nd, but all 17 of its indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 100.9,
      glass: "S-NBH56 (OHARA; catalog ne 1.86290 as printed, vd 24.80 printed as 24.8; supplier unconfirmed)",
      apd: false,
      role: "Second variator (GR3) positive partner — achromatizes GR3 with ED L31",
      cemented: "D1",
    },
    {
      id: 7,
      name: "L41",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.79191,
      vd: 25.7,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column nd, but all 17 of its indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 192.5,
      glass: "FD110 (HOYA; catalog ne 1.79191 as printed, vd 25.72 printed as 25.7; supplier unconfirmed)",
      apd: false,
      role: "Third variator (GR4) — converges beam entering GR5 relay",
    },
    {
      id: 8,
      name: "L51",
      label: "Element 8",
      type: "Biconvex Positive (2× Asph)",
      nd: 1.49856,
      vd: 81.6,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column nd, but all 17 of its indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 65.1,
      glass: "M-FCD1 (HOYA; catalog ne 1.49856 as printed, vd 81.56 printed as 81.6; supplier unconfirmed)",
      apd: "inferred",
      apdNote: "ED fluorophosphate class; the patent prints an e-line index and a d-line Abbe number only.",
      role: "ED aspherical element — primary GR5 positive power with SA correction",
    },
    {
      id: 9,
      name: "L52",
      label: "Element 9",
      type: "Biconcave Negative",
      nd: 1.8629,
      vd: 24.8,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column nd, but all 17 of its indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -47.5,
      glass: "S-NBH56 (OHARA; catalog ne 1.86290 as printed, vd 24.80 printed as 24.8; supplier unconfirmed)",
      apd: false,
      role: "Post-stop negative — achromatizes GR5 against L51 ED",
    },
    {
      id: 10,
      name: "L53",
      label: "Element 10",
      type: "Negative Meniscus",
      nd: 1.8629,
      vd: 24.8,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column nd, but all 17 of its indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -145.7,
      glass: "S-NBH56 (OHARA; catalog ne 1.86290 as printed, vd 24.80 printed as 24.8; supplier unconfirmed)",
      apd: false,
      role: "OIS doublet negative element — stabilization group",
      cemented: "D2",
    },
    {
      id: 11,
      name: "L54",
      label: "Element 11",
      type: "Biconvex Positive (1× Asph)",
      nd: 1.58547,
      vd: 59.4,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column nd, but all 17 of its indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 40.7,
      glass: "L-BAL42 (OHARA; catalog ne 1.58547 as printed, vd 59.39 printed as 59.4; supplier unconfirmed)",
      apd: false,
      role: "OIS doublet positive element — aspherical rear for decentered correction",
      cemented: "D2",
    },
    {
      id: 12,
      name: "L55",
      label: "Element 12",
      type: "Biconvex Positive (2× Asph)",
      nd: 1.58547,
      vd: 59.4,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column nd, but all 17 of its indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 126.2,
      glass: "L-BAL42 (OHARA; catalog ne 1.58547 as printed, vd 59.39 printed as 59.4; supplier unconfirmed)",
      apd: false,
      role: "XA element — field-dependent aberration and bokeh quality control",
    },
    {
      id: 13,
      name: "L61",
      label: "Element 13",
      type: "Plano-Convex",
      nd: 1.93323,
      vd: 20.9,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column nd, but all 17 of its indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 58.6,
      glass: "E-FDS1 (HOYA; catalog ne 1.93323 as printed, vd 20.88 printed as 20.9; supplier unconfirmed)",
      apd: false,
      role: "1st focus group (GR6) positive element",
      cemented: "D3",
    },
    {
      id: 14,
      name: "L62",
      label: "Element 14",
      type: "Biconcave Negative",
      nd: 1.65803,
      vd: 39.7,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column nd, but all 17 of its indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -29.7,
      glass: "S-NBH5 (OHARA; catalog ne 1.65803 as printed, vd 39.68 printed as 39.7; supplier unconfirmed)",
      apd: false,
      role: "1st focus group (GR6) negative element — net negative GR6 power",
      cemented: "D3",
    },
    {
      id: 15,
      name: "L71",
      label: "Element 15",
      type: "Biconvex Positive",
      nd: 1.61669,
      vd: 44.3,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column nd, but all 17 of its indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 50.5,
      glass: "S-NBM51 (OHARA; catalog ne 1.61669 as printed, vd 44.27 printed as 44.3; supplier unconfirmed)",
      apd: false,
      role: "2nd focus group (GR7) — floating-focus counter-motion positive element",
    },
    {
      id: 16,
      name: "L81",
      label: "Element 16",
      type: "Biconcave Negative",
      nd: 1.49845,
      vd: 81.6,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column nd, but all 17 of its indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -104.9,
      glass: "FCD1 (HOYA; catalog ne 1.49845 as printed, vd 81.61 printed as 81.6; supplier unconfirmed)",
      apd: "inferred",
      apdNote: "ED fluorophosphate class; the patent prints an e-line index and a d-line Abbe number only.",
      role: "GR8 rear negative — ED in negative role for lateral color balance and Petzval",
    },
    {
      id: 17,
      name: "L82",
      label: "Element 17",
      type: "Neg. Meniscus (convex to image)",
      nd: 2.00912,
      vd: 29.1,
      indexReference: "e",
      indexReferenceNote:
        "Patent heads this column nd, but all 17 of its indices equal catalog e-line values; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -84.5,
      glass: "TAFD55 (HOYA; catalog ne 2.00912 as printed, vd 29.13 printed as 29.1; supplier unconfirmed)",
      apd: false,
      role: "Rearmost element — telecentricity and Petzval field control",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ── */
  surfaces: [
    // GR1 — Fixed front collector (L11, L12, L13)
    { label: "1", R: 116.681, d: 2.82, sd: 33.68, medium: 1 }, // L11 front
    { label: "2", R: 83.814, d: 0.29, sd: 33.08 }, // L11 rear → air
    { label: "3", R: 87.118, d: 8.34, sd: 33.08, medium: 2 }, // L12 front
    { label: "4", R: -9920.911, d: 0.2, sd: 32.98 }, // L12 rear → air
    { label: "5", R: 78.201, d: 8.43, sd: 32.37, medium: 3 }, // L13 front
    { label: "6", R: 1122.581, sd: 32.01 }, // L13 rear → air (d6, zoom)

    // GR2 — 1st variator, negative (L21)
    { label: "7", R: 481.705, d: 1.4, sd: 18.58, medium: 4 }, // L21 front
    { label: "8", R: 43.542, sd: 17.78 }, // L21 rear → air (d8, zoom)

    // GR3 — 2nd variator, negative (L31 + L32 cemented)
    { label: "9", R: -76.229, d: 1.4, sd: 18.21, medium: 5 }, // L31 front
    { label: "10", R: 63.489, d: 4.55, sd: 18.94, medium: 6 }, // L31→L32 junction
    { label: "11", R: 226.428, sd: 19.01 }, // L32 rear → air (d11, zoom)

    // GR4 — 3rd variator, positive (L41)
    { label: "12", R: 66.789, d: 2.61, sd: 19.4, medium: 7 }, // L41 front
    { label: "13", R: 116.801, sd: 19.31 }, // L41 rear → air (d13, zoom)

    // GR5 — Fixed relay, positive (L51, stop, L52, L53+L54, L55)
    {
      label: "14A",
      R: 47.448,
      d: 8.26,
      sd: 19.37,
      medium: 8,
      asphere: { K: 0, A4: -1.54432e-7, A6: 5.58124e-10, A8: 4.63363e-13, A10: 0, A12: 0, A14: 0 },
    }, // L51 front (asph)
    {
      label: "15A",
      R: -96.798,
      d: 6.89,
      sd: 18.98,
      asphere: {
        K: 0,
        A4: 5.42944e-6,
        A6: -4.00709e-9,
        A8: 1.18539e-11,
        A10: -4.01118e-14,
        A12: 7.61194e-17,
        A14: -5.77873e-20,
      },
    }, // L51 rear (asph) → air
    // Patent Table 6 prints a 34.14 mm effective diameter at the stop (φ16).
    { label: "STO", R: "flat", d: 3.3 }, // Aperture stop
    { label: "17", R: -192.404, d: 1.37, sd: 16.51, medium: 9 }, // L52 front
    { label: "18", R: 52.285, d: 2.08, sd: 16.17 }, // L52 rear → air
    { label: "19", R: 45.043, d: 1.0, sd: 16.56, medium: 10 }, // L53 front
    { label: "20", R: 32.823, d: 7.88, sd: 16.33, medium: 11 }, // L53→L54 junction
    {
      label: "21A",
      R: -79.003,
      d: 0.7,
      sd: 16.27,
      asphere: {
        K: 0,
        A4: 2.77126e-6,
        A6: 1.11872e-8,
        A8: -1.24574e-10,
        A10: 6.42677e-13,
        A12: -1.62172e-15,
        A14: 1.60781e-18,
      },
    }, // L54 rear (asph) → air
    {
      label: "22A",
      R: 325.773,
      d: 4.52,
      sd: 15.92,
      medium: 12,
      asphere: {
        K: 0,
        A4: 6.52518e-6,
        A6: 2.3838e-10,
        A8: -4.20105e-11,
        A10: 1.79781e-13,
        A12: -2.30019e-16,
        A14: 5.26712e-20,
      },
    }, // L55 front (asph)
    {
      label: "23A",
      R: -95.07,
      sd: 15.61,
      asphere: {
        K: 0,
        A4: 3.54582e-6,
        A6: -7.39037e-9,
        A8: 6.16827e-11,
        A10: -3.49819e-13,
        A12: 1.13261e-15,
        A14: -1.35854e-18,
      },
    }, // L55 rear (asph) → air (d23, zoom+focus)

    // GR6 — 1st focus group, negative (L61 + L62 cemented)
    { label: "24", R: "flat", d: 3.12, sd: 13.62, medium: 13 }, // L61 front (flat)
    { label: "25", R: -54.73, d: 1.0, sd: 13.38, medium: 14 }, // L61→L62 junction
    { label: "26", R: 30.625, sd: 12.11 }, // L62 rear → air (d26, zoom+focus)

    // GR7 — 2nd focus group, positive (L71)
    { label: "27", R: 53.755, d: 6.52, sd: 16.29, medium: 15 }, // L71 front
    { label: "28", R: -70.637, sd: 16.29 }, // L71 rear → air (d28, zoom+focus)

    // GR8 — Fixed rear group, negative (L81, L82)
    { label: "29", R: -321.338, d: 1.25, sd: 15.53, medium: 16 }, // L81 front
    { label: "30", R: 62.501, d: 5.22, sd: 15.25 }, // L81 rear → air
    { label: "31", R: -44.639, d: 1.3, sd: 15.25, medium: 17 }, // L82 front
    { label: "32", R: -95.059, d: 28.79, sd: 15.74 }, // L82 rear → BFD
  ],

  zoom: {
    /* (moved from zoomPositions) ── Zoom lens fields ── */
    // (moved from publishedStations) The close-focus row is source-tabulated.
    stations: [
      { focalLengthMm: 72.14, label: "Wide", published: true, publishedFocus: [1] },
      { focalLengthMm: 120.82, published: true, publishedFocus: [1] },
      { focalLengthMm: 193.95, label: "Tele", published: true, publishedFocus: [1] },
    ],
    step: 0.004,
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 1.0, // Patent model at 1000 mm; production lens achieves 0.40 m (W) / 0.82 m (T)
    description:
      "Floating inner focus — GR6 (neg.) moves image-ward, GR7 (pos.) moves object-ward. 4× XD Linear Motors.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 1000,
        distanceReference: "image-plane",
        source: "JP 2023-039817 A, Example 2, Table 8 (PDF p. 22), close-focus Wide column: d0 = 1000 mm. The table lists d0 as the gap from the object row (0, OBJ) to surface 1, but the state focuses only when the 1000 mm is measured to the image plane (+17.63 quarter waves, against −115.73 from the first surface), so it is declared as an object-to-image distance.",
      },
      {
        zoomStation: 1,
        keyframe: 1,
        objectDistanceMm: 1000,
        distanceReference: "image-plane",
        source: "JP 2023-039817 A, Example 2, Table 8 (PDF p. 22), close-focus Mid column: d0 = 1000 mm. The table lists d0 as the gap from the object row (0, OBJ) to surface 1, but the state focuses only when the 1000 mm is measured to the image plane (−1.15 quarter waves, against −323.87 from the first surface), so it is declared as an object-to-image distance.",
      },
      {
        zoomStation: 2,
        keyframe: 1,
        objectDistanceMm: 1000,
        distanceReference: "image-plane",
        source: "JP 2023-039817 A, Example 2, Table 8 (PDF p. 22), close-focus Tele column: d0 = 1000 mm. The table lists d0 as the gap from the object row (0, OBJ) to surface 1, but the state focuses only when the 1000 mm is measured to the image plane (+14.35 quarter waves, against −696.59 from the first surface), so it is declared as an object-to-image distance.",
      },
    ],
  },

  /* (moved from var) ── Variable air spacings (zoom + focus) ──
   *  Zoom positions: Wide (72.14), Mid (120.82), Tele (193.95).
   *  Each value: [[d_inf_W, d_close_W], [d_inf_M, d_close_M], [d_inf_T, d_close_T]].
   *  Close focus = 1000 mm object distance (patent model).
   *  Zoom-only gaps: d6, d8, d11, d13 — identical inf/close values.
   *  Zoom+focus gaps: d23, d26, d28 — different inf/close values.
   */
  gaps: {
    "6": {
      label: "D6",
      values: [
        [1.49, 1.49],
        [30.13, 30.13],
        [50.19, 50.19],
      ],
    }, // GR1→GR2 (zoom only)
    "8": {
      label: "D8",
      values: [
        [22.95, 22.95],
        [12.99, 12.99],
        [14.85, 14.85],
      ],
    }, // GR2→GR3 (zoom only)
    "11": {
      label: "D11",
      values: [
        [25.12, 25.12],
        [14.91, 14.91],
        [1.03, 1.03],
      ],
    }, // GR3→GR4 (zoom only)
    "13": {
      label: "D13",
      values: [
        [18.0, 18.0],
        [9.53, 9.53],
        [1.49, 1.49],
      ],
    }, // GR4→GR5 (zoom only)
    "23A": {
      label: "D23",
      values: [
        [6.59, 7.73],
        [4.87, 9.07],
        [2.3, 11.53],
      ],
    }, // GR5→GR6 (zoom + focus)
    "26": {
      label: "D26",
      values: [
        [19.74, 17.44],
        [21.12, 14.85],
        [28.28, 13.71],
      ],
    }, // GR6→GR7 (zoom + focus)
    "28": {
      label: "D28",
      values: [
        [7.95, 9.1],
        [8.28, 10.36],
        [3.7, 9.03],
      ],
    }, // GR7→GR8 (zoom + focus)
  },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 2.88, fStops: [2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  sensorStack: { source: "air", note: "The source table lists no cover glass or filter behind the last lens surface." },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "GR1 (FIXED)", fromSurface: "1", toSurface: "6" },
    { text: "GR2", fromSurface: "7", toSurface: "8" },
    { text: "GR3", fromSurface: "9", toSurface: "11" },
    { text: "GR4", fromSurface: "12", toSurface: "13" },
    { text: "GR5 (FIXED)", fromSurface: "14A", toSurface: "23A" },
    { text: "GR6", fromSurface: "24", toSurface: "26" },
    { text: "GR7", fromSurface: "27", toSurface: "28" },
    { text: "GR8 (FIXED)", fromSurface: "29", toSurface: "32" },
  ],
  doublets: [
    { text: "D1", fromSurface: "9", toSurface: "11" },
    { text: "D2", fromSurface: "19", toSurface: "21A" },
    { text: "D3", fromSurface: "24", toSurface: "26" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.48, yScFill: 0.32 },

  checks: {
    gapSagFrac: 0.97, // L11 rear / L12 front rims nearly meet (0.011 mm of air at 33.08 mm); FIG. 14 draws them meeting
  },
} satisfies LensDataV2Input;

export default LENS_DATA;
