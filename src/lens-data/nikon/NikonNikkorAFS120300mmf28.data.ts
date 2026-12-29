import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — NIKON AF-S NIKKOR 120-300mm f/2.8E FL ED SR VR        ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: JP 2020-177057 A Example 1 (Nikon / Yamashita, Take) ║
 * ║  Five-group zoom: G1(+) G2(−) G3(+) G4(+) G5(−).                  ║
 * ║  25 elements / 19 groups (sub-groups), 0 aspherical surfaces.      ║
 * ║  Focus: G4 moves object-side for close focus (IF).                 ║
 * ║                                                                    ║
 * ║  Internal zoom (constant overall length ~341 mm).                  ║
 * ║  Zoom variable gaps: D1 (G1–G2), D2 (G2–G3) — zoom only.         ║
 * ║  Zoom+focus variable gaps: D3 (G3–G4), D4 (G4–G5).               ║
 * ║  Reversing groups: G4 (D3 and D4 non-monotonic).                  ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Patent lists no effective diameters. Values are estimates: G1   ║
 * ║    capped at 54 mm (FIG. 1 reads ~51–52 mm); G2–G3 set just above  ║
 * ║    the exact f/2.91 axial marginal ray (tele governs) where FIG. 1 ║
 * ║    draws the elements rim-to-rim; G5 rear (L56–L59) sized from     ║
 * ║    FIG. 1 (≈18–20.5 mm, L59 edge thickness matches). The stop      ║
 * ║    radius is derived from the design f-number, F/2.91, and held at ║
 * ║    every zoom station (real-ray value 17.15 mm).                   ║
 * ║                                                                    ║
 * ║  NOTE ON CLOSE FOCUS:                                              ║
 * ║    Patent gives the focusing architecture (G4 moves object-side)   ║
 * ║    but no close-focus table. D3/D4 close values are calculated:    ║
 * ║    paraxial G4 travel for a 2.0 m object-to-image distance (the    ║
 * ║    production MFD) at each station, total track held constant.     ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

// Fresh Figure 1 / Table 1: connected continuous cap growth only; rejected gap-limited trials are in the audit.
// All 25 source pairs remain (including already-correct L55 64.14 and L58 70.31); no optical transcription delta.
// Actual source theta_gF 0.583/0.629 is retained at its three-decimal precision, distinct from catalog inference.

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "nikkor-afs-120-300f28e",
  maker: "Nikon",
  name: "NIKON AF-S NIKKOR 120-300mm f/2.8 E FL ED SR VR",
  subtitle: "JP 2020-177057 A EXAMPLE 1 — NIKON / YAMASHITA, TAKE",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "25 ELEMENTS / 19 GROUPS",
      "f = 123.6–291.0 mm (patent)",
      "F/2.91 (constant)",
      "2ω = 19.57°–8.29°",
      "ALL SPHERICAL",
    ],
    elementCount: 25,
    groupCount: 19,
    acceptsTeleconverters: true, // Nikon lists TC-20E III; autofocus limitations depend on host and camera.
    /* ── Explicit metadata ── */
    focalLengthMm: { marketing: [120, 300], design: [123.6, 291.0] },
    fNumber: { marketing: 2.8, design: 2.91 },
  },

  source: {
    patentNumber: "JP 2020-177057 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 2020,
    authors: ["Masashi Yamashita", "Toshinori Take"],
    assignees: ["Nikon Corporation"],
  },

  /* ── Elements ── */
  elements: [
    // G1 — Front objective (positive, fixed)
    {
      id: 1,
      name: "L11",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.90265,
      vd: 35.77,
      focalLengthMm: -322.4,
      glass: "J-LASFH9 (Hikari)",
      apd: false,
      role: "Front negative meniscus; high-index corrector paired with ED element L12.",
      cemented: "J1",
    },
    {
      id: 2,
      name: "L12",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.57,
      focalLengthMm: 254.5,
      glass: "J-FKH1 (Hikari)",
      apd: "inferred",
      apdNote: "νd = 82.57 matches Hikari J-FKH1, a fluor-crown ED glass; the patent lists nd/νd only.",
      role: "ED element; primary chromatic corrector in G1 front doublet.",
      cemented: "J1",
    },
    {
      id: 3,
      name: "L13",
      label: "Element 3",
      type: "Plano-Convex Positive",
      nd: 1.433843,
      vd: 95.27,
      focalLengthMm: 312.1,
      glass: "CaF2 spectral proxy (coordinate inferred; source 1.433843/95.27, supplier unspecified)",
      apd: "inferred",
      apdNote: "nd = 1.433843 / νd = 95.27 is the calcium-fluoride coordinate; the patent lists the index pair only.",
      role: "Fluorite singlet; main positive power of G1 with negligible chromatic contribution.",
    },
    // G2 — Variator (negative, moves for zoom)
    {
      id: 4,
      name: "L21",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.720467,
      vd: 34.71,
      focalLengthMm: 183.9,
      glass: "N-KZFS8 compatible spectral proxy (SCHOTT; source theta_gF retained)",
      apd: "inferred",
      apdNote:
        "Patent θgF = 0.583 (dPgF ≈ −0.0024 derived vs the normal line); KZFS short flint. Patent condition (5) constrains this glass.",
      role: "Chromatic pre-corrector at front of variator G2; positive element in negative group aids secondary spectrum control.",
      dPgF: -0.0024,
    },
    {
      id: 5,
      name: "L22",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.71736,
      vd: 29.53,
      focalLengthMm: 192.7,
      glass: "S-TIH1 (OHARA; exact 717295 coordinate)",
      apd: false,
      role: "Positive element of G2 cemented doublet; corrects monochromatic aberrations.",
      cemented: "J2",
    },
    {
      id: 6,
      name: "L23",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.6968,
      vd: 55.52,
      focalLengthMm: -111.8,
      glass: "J-LAK14 (Hikari)",
      apd: false,
      role: "Negative element of G2 doublet; moderate dispersion for chromatic balance.",
      cemented: "J2",
    },
    {
      id: 7,
      name: "L24",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.804,
      vd: 46.6,
      focalLengthMm: -69.0,
      glass: "J-LASF015 (Hikari)",
      apd: false,
      role: "Main negative power element of G2; cemented with anomalous-dispersion L25.",
      cemented: "J3",
    },
    {
      id: 8,
      name: "L25",
      label: "Element 8",
      type: "Positive Meniscus",
      nd: 1.75575,
      vd: 24.71,
      focalLengthMm: 213.2,
      glass: "J-SFH5 compatible spectral proxy (HIKARI; source APD condition 8, composition unspecified)",
      apd: "patent",
      apdNote:
        "Patent θgF = 0.629 (dPgF ≈ +0.027 derived vs the normal line). Condition (8) is stated by the patent to define this glass's anomalous dispersion for secondary-spectrum correction.",
      role: 'The patent\'s "second lens": positive anomalous-dispersion flint in G2, paired with L24 for secondary-spectrum control across the zoom range.',
      cemented: "J3",
      dPgF: 0.027,
    },
    {
      id: 9,
      name: "L26",
      label: "Element 9",
      type: "Negative Meniscus",
      nd: 1.870705,
      vd: 40.73,
      focalLengthMm: -111.4,
      glass: "TAFD32 (HOYA, 871407)",
      apd: false,
      role: "Rear element of G2; controls beam divergence, corrects field curvature.",
    },
    // G3 — Relay (positive, fixed)
    {
      id: 10,
      name: "L31",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.755,
      vd: 52.34,
      focalLengthMm: 164.8,
      glass: "J-LASKH2 (Hikari)",
      apd: false,
      role: "First converging element of fixed relay group G3.",
    },
    {
      id: 11,
      name: "L32",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.433843,
      vd: 95.27,
      focalLengthMm: 155.4,
      glass: "CaF2 spectral proxy (coordinate inferred; source 1.433843/95.27, supplier unspecified)",
      apd: "inferred",
      apdNote: "νd = 95.27 calcium-fluoride coordinate; second fluorite element (patent lists nd/νd only).",
      role: "Fluorite relay element; strong positive power with ultra-low dispersion in fixed group.",
    },
    {
      id: 12,
      name: "L33",
      label: "Element 12",
      type: "Biconcave Negative",
      nd: 1.65413,
      vd: 39.72,
      focalLengthMm: -76.0,
      glass: "N-KZFS5 (Schott; OHARA S-NBH5 same coordinate)",
      apd: "inferred",
      apdNote: "KZFS short flint; catalog partial dispersion lies slightly below the normal line. No θgF is published.",
      role: "Negative short-flint corrector in fixed relay G3, between fluorite L32 and high-index L34.",
    },
    {
      id: 13,
      name: "L34",
      label: "Element 13",
      type: "Biconvex Positive",
      nd: 1.91082,
      vd: 35.25,
      focalLengthMm: 104.5,
      glass: "TAFD35 (HOYA)",
      apd: false,
      role: "High-index positive element completing G3 relay triplet.",
    },
    // G4 — Focus group (positive, moves for zoom and focus)
    {
      id: 14,
      name: "L41",
      label: "Element 14",
      type: "Plano-Convex Positive",
      nd: 1.804,
      vd: 46.6,
      focalLengthMm: 147.2,
      glass: "J-LASF015 (Hikari)",
      apd: false,
      role: "Front element of focusing group G4; flat object-side surface simplifies barrel mechanics.",
    },
    {
      id: 15,
      name: "L42",
      label: "Element 15",
      type: "Biconvex Positive",
      nd: 1.59349,
      vd: 67.0,
      focalLengthMm: 81.4,
      glass: "J-PSKH4 (Hikari)",
      apd: false,
      role: "Low-dispersion positive crown in G4 achromatic doublet.",
      cemented: "J4",
    },
    {
      id: 16,
      name: "L43",
      label: "Element 16",
      type: "Biconcave Negative",
      nd: 1.84666,
      vd: 23.82,
      focalLengthMm: -117.3,
      glass: "J-SF03 (Hikari)",
      apd: false,
      role: "High-dispersion negative flint in G4 doublet; Δνd ≈ 43 for effective achromatisation.",
      cemented: "J4",
    },
    // G5 — Rear group (negative, fixed, contains aperture stop)
    {
      id: 17,
      name: "L51",
      label: "Element 17",
      type: "Biconcave Negative",
      nd: 2.001,
      vd: 29.12,
      focalLengthMm: -55.8,
      glass: "S-LAH99 / TAFD55 (001291, HRI)",
      apd: false,
      role: "Ultra-high-index negative element before aperture stop; controls pupil position.",
    },
    {
      id: 18,
      name: "L52",
      label: "Element 18",
      type: "Biconvex Positive",
      nd: 1.72916,
      vd: 54.61,
      focalLengthMm: 94.4,
      glass: "J-LAK18 (Hikari)",
      apd: false,
      role: "Positive element immediately after aperture stop.",
    },
    {
      id: 19,
      name: "L53",
      label: "Element 19",
      type: "Negative Meniscus",
      nd: 1.870705,
      vd: 40.73,
      focalLengthMm: -144.4,
      glass: "TAFD32 (HOYA, 871407)",
      apd: false,
      role: "Weak negative corrector near stop; controls field curvature and astigmatism.",
    },
    {
      id: 20,
      name: "L54",
      label: "Element 20",
      type: "Positive Meniscus",
      nd: 1.80518,
      vd: 25.41,
      focalLengthMm: 104.5,
      glass: "S-TIH6 (OHARA)",
      apd: false,
      role: "Positive element of probable VR doublet L54+L55.",
      cemented: "J5",
    },
    {
      id: 21,
      name: "L55",
      label: "Element 21",
      type: "Biconcave Negative",
      nd: 1.5168,
      vd: 64.14,
      focalLengthMm: -69.6,
      glass: "J-BK7A (Hikari)",
      apd: false,
      role: "Negative element of probable VR doublet; Δνd ≈ 39 for chromatic correction during stabilisation.",
      cemented: "J5",
    },
    {
      id: 22,
      name: "L56",
      label: "Element 22",
      type: "Biconvex Positive",
      nd: 2.001,
      vd: 29.12,
      focalLengthMm: 76.4,
      glass: "S-LAH99 / TAFD55 (001291, HRI)",
      apd: false,
      role: "Ultra-high-index positive element; strong power in compact package.",
    },
    {
      id: 23,
      name: "L57",
      label: "Element 23",
      type: "Negative Meniscus",
      nd: 1.804,
      vd: 46.6,
      focalLengthMm: -92.0,
      glass: "J-LASF015 (Hikari)",
      apd: false,
      role: "Negative meniscus in rear cemented doublet L57+L58.",
      cemented: "J6",
    },
    {
      id: 24,
      name: "L58",
      label: "Element 24",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.31,
      focalLengthMm: 49.5,
      glass: "J-FK5 (Hikari)",
      apd: false,
      role: "Low-dispersion fluor-crown positive element completing the rear doublet.",
      cemented: "J6",
    },
    {
      id: 25,
      name: "L59",
      label: "Element 25",
      type: "Biconcave Negative",
      nd: 1.90043,
      vd: 37.38,
      focalLengthMm: -59.6,
      glass: "TAFD37A (HOYA catalog-equivalent; patent vendor unspecified)",
      apd: false,
      role: "Final field-flattening element; corrects Petzval curvature and exit pupil position.",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ── */
  surfaces: [
    // G1 — Front objective (positive, fixed)
    { label: "1", R: 321.6694, d: 5.2, sd: 54.0, medium: 1 }, // L11 front
    { label: "2", R: 151.607, d: 13.4, sd: 54.0, medium: 2 }, // L11–L12 junction
    { label: "3", R: -748.4933, d: 0.1, sd: 54.0 }, // L12 rear → air
    { label: "4", R: 135.4106, d: 13.2, sd: 53.5, medium: 3 }, // L13 front
    { label: "5", R: "flat", sd: 53.5 }, // L13 rear → air (D1)
    // G2 — Variator (negative, moves for zoom)
    { label: "6", R: 124.3594, d: 7.6, sd: 37.0, medium: 4 }, // L21 front
    { label: "7", R: 1981.8668, d: 12.972, sd: 37 }, // L21 rear → air
    { label: "8", R: 275.6157, d: 4.7, sd: 30.0, medium: 5 }, // L22 front
    { label: "9", R: -275.46, d: 2.85, sd: 29.0, medium: 6 }, // L22–L23 junction
    { label: "10", R: 109.0902, d: 3.124, sd: 24.8 }, // L23 rear → air
    { label: "11", R: -1986.3568, d: 2.65, sd: 25.0, medium: 7 }, // L24 front
    { label: "12", R: 57.14, d: 3.7, sd: 25.0, medium: 8 }, // L24–L25 junction
    { label: "13", R: 86.0604, d: 6.757, sd: 23.2 }, // L25 rear → air
    { label: "14", R: -84.2865, d: 2.5, sd: 23.8, medium: 9 }, // L26 front
    { label: "15", R: -651.8818, sd: 23.8 }, // L26 rear → air (D2)
    // G3 — Relay (positive, fixed)
    { label: "16", R: 605.0183, d: 4.7, sd: 24.6, medium: 10 }, // L31 front
    { label: "17", R: -156.1367, d: 0.1, sd: 24.6 }, // L31 rear → air
    { label: "18", R: 88.3742, d: 6.8, sd: 24.5, medium: 11 }, // L32 front
    { label: "19", R: -277.5645, d: 1.626, sd: 24.4 }, // L32 rear → air
    { label: "20", R: -115.6316, d: 4.7, sd: 24.4, medium: 12 }, // L33 front
    { label: "21", R: 88.6408, d: 1.061, sd: 24.3 }, // L33 rear → air
    { label: "22", R: 123.7096, d: 5.3, sd: 24.3, medium: 13 }, // L34 front
    { label: "23", R: -404.2232, sd: 24.3 }, // L34 rear → air (D3)
    // G4 — Focus group (positive, moves for zoom and focus)
    { label: "24", R: "flat", d: 4.0, sd: 24.0, medium: 14 }, // L41 front (flat)
    { label: "25", R: -118.3357, d: 0.1, sd: 24.0 }, // L41 rear → air
    { label: "26", R: 63.0226, d: 6.8, sd: 24.0, medium: 15 }, // L42 front
    { label: "27", R: -199.138, d: 1.8, sd: 24, medium: 16 }, // L42–L43 junction
    { label: "28", R: 199.011, sd: 24 }, // L43 rear → air (D4)
    // G5 — Rear group (negative, fixed, contains aperture stop)
    { label: "29", R: -145.6141, d: 1.9, sd: 18.5, medium: 17 }, // L51 front
    { label: "30", R: 91.0903, d: 5.002, sd: 18.5 }, // L51 rear → air
    { label: "STO", R: "flat", d: 8.0 }, // aperture stop
    { label: "32", R: 375.1468, d: 5.0, sd: 18.0, medium: 18 }, // L52 front
    { label: "33", R: -83.7956, d: 3.919, sd: 18.0 }, // L52 rear → air
    { label: "34", R: 368.0922, d: 2.0, sd: 17.0, medium: 19 }, // L53 front
    { label: "35", R: 93.4714, d: 2.746, sd: 17 }, // L53 rear → air
    { label: "36", R: -148.9288, d: 3.6, sd: 16.5, medium: 20 }, // L54 front
    { label: "37", R: -54.337, d: 1.9, sd: 16.5, medium: 21 }, // L54–L55 junction
    { label: "38", R: 107.7701, d: 5.617, sd: 16.5 }, // L55 rear → air
    { label: "39", R: "flat", d: 8.829, sd: 16.0 }, // air gap
    { label: "40", R: 79.609, d: 4.4, sd: 20.5, medium: 22 }, // L56 front
    { label: "41", R: -1873.4336, d: 0.782, sd: 20.5 }, // L56 rear → air
    { label: "42", R: 64.0354, d: 3.0, sd: 20.5, medium: 23 }, // L57 front
    { label: "43", R: 33.609, d: 10.0, sd: 20.5, medium: 24 }, // L57–L58 junction
    { label: "44", R: -77.3539, d: 6.728, sd: 20.5 }, // L58 rear → air
    { label: "45", R: -70.8535, d: 2.0, sd: 18.4, medium: 25 }, // L59 front
    { label: "46", R: 224.495, d: 54.819, sd: 18.4 }, // L59 rear → BF
  ],

  zoom: {
    /* (moved from zoomPositions) ── Variable air spacings (zoom) ── */
    stations: [
      { focalLengthMm: 123.6, published: true, label: "Wide" },
      { focalLengthMm: 200.0, published: true },
      { focalLengthMm: 291.0, published: true, label: "Tele" },
    ],
    apertureModel: "fixed-iris",
    step: 0.004,
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.003 mm of paraxial focus across the modeled zoom stations.",
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 2.0,
    description:
      "G4 internal focus — G4 moves object-side for close focus (patent ¶0057). Constant overall length. G4 close-focus travel is calculated for the production 2.0 m MFD, not tabulated in the patent.",
  },

  gaps: {
    // D1 (G1–G2): zoom only, no close-focus data
    "5": {
      label: "D1",
      values: [
        [5.114, 5.114],
        [39.909, 39.909],
        [66.471, 66.471],
      ],
    },
    // D2 (G2–G3): zoom only, no close-focus data
    "15": {
      label: "D2",
      values: [
        [62.916, 62.916],
        [28.122, 28.122],
        [1.56, 1.56],
      ],
    },
    // D3 (G3–G4): zoom + focus (non-monotonic; close-focus values derived)
    "23": {
      label: "D3",
      values: [
        [21.244, 18.622],
        [17.6, 10.969],
        [18.669, 4.191],
      ],
    },
    // D4 (G4–G5): zoom + focus (non-monotonic; close-focus values derived)
    "28": {
      label: "D4",
      values: [
        [5.968, 8.59],
        [9.611, 16.242],
        [8.542, 23.02],
      ],
    },
  },

  /* ── Aperture configuration ── */
  // Stop sits in fixed G5 and everything behind it is fixed, so one physical iris gives F/2.91 at all
  // three stations (derived); the patent publishes no iris diameter, so zoom.apertureModel declares that fixed iris.
  aperture: { nominalFNumber: 2.91, fStops: [2.91, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "G1 (+) Fixed", fromSurface: "1", toSurface: "5" },
    { text: "G2 (−) Zoom", fromSurface: "6", toSurface: "15" },
    { text: "G3 (+) Fixed", fromSurface: "16", toSurface: "23" },
    { text: "G4 (+) Zoom/Focus", fromSurface: "24", toSurface: "28" },
    { text: "G5 (−) Fixed", fromSurface: "29", toSurface: "46" },
  ],
  doublets: [
    { text: "J1", fromSurface: "1", toSurface: "3" },
    { text: "J2", fromSurface: "8", toSurface: "10" },
    { text: "J3", fromSurface: "11", toSurface: "13" },
    { text: "J4", fromSurface: "26", toSurface: "28" },
    { text: "J5", fromSurface: "36", toSurface: "38" },
    { text: "J6", fromSurface: "42", toSurface: "44" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.45, yScFill: 0.38 },

  // G2 (L23/L24, L25/L26) and G3 (L32/L33, L33/L34) rims nearly touch at the f/2.91 axial clear aperture;
  // the patent figure draws these pairs rim-to-rim. 0.97 admits the traced clearance without editing spacings.
  checks: { gapSagFrac: 0.97 },
} satisfies LensDataV2Input;

export default LENS_DATA;
