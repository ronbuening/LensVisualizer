import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — NIKON PC NIKKOR 19mm f/4E ED                         ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: JP 2017-161685 A, Example 1                         ║
 * ║    (Konica Minolta / Nikon Corporation, published 2017.09.14).     ║
 * ║  Retrofocus ultra-wide-angle perspective control (tilt-shift).     ║
 * ║  18 modeled media / 13 groups, 3 aspherical surfaces.                  ║
 * ║  Focus: rear-group (Gr2 + stop) moves toward object.              ║
 * ║                                                                    ║
 * ║  NOTE ON EXAMPLE SELECTION:                                        ║
 * ║    Example 1 selected over Example 2 because EX1 yields exactly   ║
 * ║    17 elements in 13 groups (Nikon spec), whereas EX2's cemented  ║
 * ║    triplet (L22+L23+L24) gives 12 groups.  Both examples share    ║
 * ║    identical Gr1 construction; EX1 separates L24 as air-spaced.   ║
 * ║    Nikon markets the lens as "17 elements / 13 groups."           ║
 * ║    Count: 18 modeled media (17 marketed — coating L28     ║
 * ║    is modeled separately from body L29; chemistry unspecified).║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Fresh Fig.1/PDF24: front lands S2 26.9→36, S4 20.5→28.8,       ║
 * ║    S6A 15.8→22.3, S8 14.2→18 mm. Source-sized targets exceed         ║
 * ║    unchanged slope/gap guards; adopted bounds are documented.      ║
 * ║    Whole compound rims grow together; no buried opaque land.      ║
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
  key: "nikon-pc-nikkor-19mm-f4e-ed",
  maker: "Nikon",
  name: "NIKON PC NIKKOR 19mm f/4 E ED",
  subtitle: "JP 2017-161685 A Example 1 — Konica Minolta / Nikon",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "17 ELEMENTS / 13 GROUPS (18 modeled media)",
      "f ≈ 19.4 mm",
      "F/4.08 (design) / F/4 (marketed)",
      "2ω ≈ 119.2° (full image circle for ±12 mm shift)",
      "3 ASPHERICAL SURFACES (glass element + coated element)",
      "3 ED POSITIONS (catalog spectral proxies)",
    ],
    elementCount: 17,
    groupCount: 13,
    /* ── Explicit metadata fields ── */
    focalLengthMm: { marketing: 19, design: 19.37 },
    fNumber: { marketing: 4, design: 4.08 },
  },

  source: {
    patentNumber: "JP 2017-161685 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 2017,
    authors: ["Ryosuke Imajima", "Yasunari Fukuda", "Toshinori Take", "Takayuki Sensui"],
    assignees: ["Konica Minolta, Inc.", "Nikon Corporation"],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.6968,
      vd: 55.46,
      focalLengthMm: -154.5,
      glass: "S-LAL14 (Ohara; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Front negative meniscus — begins diverging the on-axis beam across the 119° field",
    },
    {
      id: 2,
      name: "L12",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.6968,
      vd: 55.46,
      focalLengthMm: -105.4,
      glass: "S-LAL14 (Ohara; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Continues beam divergence; same source material coordinates as L11",
    },
    {
      id: 3,
      name: "L13",
      label: "Element 3",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.58313,
      vd: 59.39,
      focalLengthMm: -42.9,
      glass: "L-BAL42 (Ohara; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Double asphere; catalog moldable-glass proxy — height-dependent negative power reduction corrects distortion and field curvature across the ultra-wide field",
    },
    {
      id: 4,
      name: "L14",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: -48.7,
      glass: "S-FPL51 (Ohara; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "ED negative meniscus — contributes negative power for retrofocus balance while suppressing lateral chromatic aberration",
    },
    {
      id: 5,
      name: "L15",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.64769,
      vd: 33.84,
      focalLengthMm: +21.6,
      glass: "E-FD2 (Hoya; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Front element of coma-control doublet Ja; concave-to-object junction controls residual coma",
      cemented: "Ja",
    },
    {
      id: 6,
      name: "L16",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.90366,
      vd: 31.32,
      focalLengthMm: -13.8,
      glass: "S-LAH95 (Ohara; catalog spectral proxy; production supplier unspecified)",
      apd: "inferred",
      dPgF: 0.00358024,
      apdNote: "Example 1/PDF16 prints theta_gF=0.5947; dPgF=+0.00358024 relative to 0.6438-0.001682*vd (theta rounded to four decimals, about +/-0.00005). Catalog C/d/F remain qualified proxy values; no production supplier is identified. Source conditions (10)/(11) select this material numerically; APD classification is inferred.",
      role: "Ultra-high-index APD negative — strong negative power in compact form; aids secondary spectrum correction",
      cemented: "Ja",
    },
    {
      id: 7,
      name: "L17",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.83481,
      vd: 42.72,
      focalLengthMm: -62.4,
      glass: "S-LAH55V (Ohara; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Front element of spherical-aberration-control doublet Jb; convex-to-object junction adjusts residual SA",
      cemented: "Jb",
    },
    {
      id: 8,
      name: "L18",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.65412,
      vd: 39.68,
      focalLengthMm: +19.4,
      glass: "S-NBH5 (Ohara; catalog spectral proxy; production supplier unspecified)",
      apd: "inferred",
      dPgF: -0.00335824,
      apdNote: "Example 1/PDF16 prints theta_gF=0.5737; dPgF=-0.00335824 relative to 0.6438-0.001682*vd (theta rounded to four decimals, about +/-0.00005). Catalog C/d/F remain qualified proxy values; no production supplier is identified. Source conditions (10)/(11) select this material numerically; APD classification is inferred.",
      role: "APD positive — provides positive power with anomalous partial dispersion for secondary spectrum management",
      cemented: "Jb",
    },
    {
      id: 9,
      name: "L19",
      label: "Element 9",
      type: "Positive Meniscus",
      nd: 1.64769,
      vd: 33.84,
      focalLengthMm: +81.3,
      glass: "E-FD2 (Hoya; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Last element of Gr1 — weak positive power begins converging the divergent beam before the stop",
    },
    {
      id: 10,
      name: "L21",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.5927,
      vd: 35.44,
      focalLengthMm: +30.3,
      glass: "S-FTM16 (Ohara; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      dPgF: 0.00841008,
      apdNote: "Example 1/PDF16 prints theta_gF=0.5926; dPgF=+0.00841008 relative to 0.6438-0.001682*vd (theta rounded to four decimals, about +/-0.00005). Catalog C/d/F remain qualified proxy values; no production supplier is identified.",
      role: "First element of focusing group Gr2; substantial positive power with near-APD dispersion",
    },
    {
      id: 11,
      name: "L22",
      label: "Element 11",
      type: "Biconcave Negative",
      nd: 1.7725,
      vd: 49.62,
      focalLengthMm: -11.5,
      glass: "S-LAH66 (Ohara; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "High-index negative in achromatic doublet Jc",
      cemented: "Jc",
    },
    {
      id: 12,
      name: "L23",
      label: "Element 12",
      type: "Biconvex Positive",
      nd: 1.51742,
      vd: 52.15,
      focalLengthMm: +19.1,
      glass: "S-NSL36 (Ohara; approximate catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Low-index positive in achromatic doublet Jc; large Δnd at junction enables buried-surface aberration control",
      cemented: "Jc",
    },
    {
      id: 13,
      name: "L24",
      label: "Element 13",
      type: "Negative Meniscus",
      nd: 1.91082,
      vd: 35.25,
      focalLengthMm: -31.7,
      glass: "TAFD35 (Hoya; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Highest-index element (nd = 1.911) — air-spaced negative meniscus providing field correction in Gr2",
    },
    {
      id: 14,
      name: "L25",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: +28.9,
      glass: "S-FPL51 (Ohara; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      dPgF: 0.03226802,
      apdNote: "Example 1/PDF16 prints theta_gF=0.5388; dPgF=+0.03226802 relative to 0.6438-0.001682*vd (theta rounded to four decimals, about +/-0.00005). Catalog C/d/F remain qualified proxy values; no production supplier is identified.",
      role: "ED biconvex — strongest individual positive power in Gr2; very low dispersion for axial chromatic correction",
    },
    {
      id: 15,
      name: "L26",
      label: "Element 15",
      type: "Negative Meniscus",
      nd: 1.83481,
      vd: 42.72,
      focalLengthMm: -27.1,
      glass: "S-LAH55V (Ohara; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "High-index flint in achromatic doublet Jd; same source material coordinates as L17",
      cemented: "Jd",
    },
    {
      id: 16,
      name: "L27",
      label: "Element 16",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: +22.6,
      glass: "S-FPL51 (Ohara; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      dPgF: 0.03226802,
      apdNote: "Example 1/PDF16 prints theta_gF=0.5388; dPgF=+0.03226802 relative to 0.6438-0.001682*vd (theta rounded to four decimals, about +/-0.00005). Catalog C/d/F remain qualified proxy values; no production supplier is identified.",
      role: "ED biconvex — thick positive element (11 mm) in achromatic doublet Jd; Δνd = 38.89 provides strong chromatic correction",
      cemented: "Jd",
    },
    {
      id: 17,
      name: "L28",
      label: "Element 17 (coating)",
      type: "Asph. Coating Layer (modeled resin)",
      nd: 1.5138,
      vd: 52.97,
      focalLengthMm: +2191.2,
      glass: "Unidentified coating medium; resin interpretation; chemistry and supplier unspecified",
      apd: false,
      role: "Thin aspherical coating on L29; resin chemistry is a model interpretation — corrects field curvature and astigmatism variation during focus travel",
      cemented: "H1",
    },
    {
      id: 18,
      name: "L29",
      label: "Element 17 (glass)",
      type: "Negative Meniscus",
      nd: 1.5168,
      vd: 64.2,
      focalLengthMm: -125.6,
      glass: "BSC7 (Hoya; catalog spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Glass body of composite aspherical element; source coating medium modeled separately",
      cemented: "H1",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ── */
  surfaces: [
    { label: "1", R: 43.971, d: 3.5, sd: 36.0, medium: 1 },
    { label: "2", R: 30.197, d: 7.13, sd: 26.9, rimExtensionSd: 36.0 },
    { label: "3", R: 35.045, d: 3.17, sd: 28.8, medium: 2 },
    { label: "4", R: 22.843, d: 7.0, sd: 20.5, rimExtensionSd: 28.8 },
    {
      label: "5A",
      R: 34.175,
      d: 3.5,
      sd: 22.3,
      medium: 3,
      asphere: {
        K: 1.1933,
        A4: 1.3754e-5,
        A6: -6.3757e-8,
        A8: 9.303e-11,
        A10: -5.9263e-14,
        A12: 5.6844e-17,
        A14: -1.9087e-19,
      },
    },
    {
      label: "6A",
      R: 13.901,
      d: 9.41,
      sd: 15.8, rimExtensionSd: 22.3,
      asphere: {
        K: -0.42274,
        A4: -1.1347e-6,
        A6: -6.8233e-8,
        A8: -6.9108e-10,
        A10: 1.6037e-12,
        A12: 2.0146e-15,
        A14: -1.6393e-17,
      },
    },
    { label: "7", R: 160.346, d: 2.0, sd: 18.0, medium: 4 },
    { label: "8", R: 20.956, d: 5.22, sd: 14.2, rimExtensionSd: 18.0 },
    { label: "9", R: 76.016, d: 8.4, sd: 13.3, medium: 5 }, // L15 front (Ja)
    { label: "10", R: -16.389, d: 5.29, sd: 13.3, medium: 6 }, // L15→L16 junction
    { label: "11", R: 60.949, d: 0.76, sd: 13.3 }, // L16 rear → air
    { label: "12", R: 34.641, d: 5.0, sd: 12.0, medium: 7 }, // L17 front (Jb)
    { label: "13", R: 19.438, d: 6.73, sd: 12.0, medium: 8 }, // L17→L18 junction
    { label: "14", R: -31.576, d: 0.81, sd: 12.0 }, // L18 rear → air
    { label: "15", R: 31.187, d: 2.25, sd: 10.8, medium: 9 }, // L19 front
    { label: "16", R: 74.264, sd: 10.8 }, // L19 rear → air (VARIABLE)
    { label: "STO", R: "flat", d: 2.72 }, // Aperture stop — moves with Gr2
    { label: "18", R: 49.359, d: 3.23, sd: 9.0, medium: 10 }, // L21 front
    { label: "19", R: -27.494, d: 1.02, sd: 9.0 }, // L21 rear → air
    { label: "20", R: -23.268, d: 1.2, sd: 9.0, medium: 11 }, // L22 front (Jc)
    { label: "21", R: 14.617, d: 4.9, sd: 9.0, medium: 12 }, // L22→L23 junction
    { label: "22", R: -27.0, d: 1.09, sd: 9.0 }, // L23 rear → air
    { label: "23", R: -25.008, d: 1.0, sd: 9.5, medium: 13 }, // L24 front
    { label: "24", R: -188.788, d: 0.37, sd: 9.5 }, // L24 rear → air
    { label: "25", R: 35.526, d: 5.51, sd: 11.4, medium: 14 }, // L25 front
    { label: "26", R: -22.931, d: 0.15, sd: 11.4 }, // L25 rear → air
    { label: "27", R: 112.277, d: 1.2, sd: 13.3, medium: 15 }, // L26 front (Jd)
    { label: "28", R: 18.718, d: 11.0, sd: 13.3, medium: 16 }, // L26→L27 junction
    { label: "29", R: -22.556, d: 0.15, sd: 13.3 }, // L27 rear → air
    {
      label: "30A",
      R: -64.378,
      d: 0.1,
      sd: 15.4,
      medium: 17,
      asphere: {
        K: 0,
        A4: -1.2685e-5,
        A6: 1.5258e-8,
        A8: -1.6714e-10,
        A10: 1.1054e-12,
        A12: -2.1127e-15,
        A14: 0,
      },
    }, // L28 front (asph, resin)
    { label: "31", R: -60.928, d: 1.9, sd: 15.4, medium: 18 }, // L28→L29 junction
    { label: "32", R: -1000.0, sd: 15.4 }, // L29 rear → air (BFD, VARIABLE)
  ],
  sensorStack: {
    source: "airEquivalent",
    note: "The source expresses back focus as an air-equivalent distance. The model has no separate sensor plate.",
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.25,
    description:
      "Rear-group focus: Gr2 and aperture stop translate axially toward object (3.67 mm travel). Gr1 remains fixed relative to image plane.",
    // (moved from publishedStations) Patent read 2026-10-06: Close-focus gaps (d16 3.14, d32 60.01) are the patent's Example 1 POS2 row, printed for
    // an object 80.48 mm ahead of surface 1 (about 0.25 m from the image plane).
    published: [1],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 80.48,
        distanceReference: "first-surface",
        source:
          "JP 2017-161685 A, Example 1, surface-data object row 0(OB) and POS2, PDF pp. 15–16: 0(OB), d = ∞〜80.48 mm; D16 [16]=3.14, BF [32]=60.01 mm. Paragraph 0067 (PDF p. 14): 「ＯＢ：物面」 and 「軸上面間隔ｄ（ｍｍ）」; surface row 0(OB) precedes surface 1 and prints d = ∞〜80.48.",
      },
    ],
  },

  /* (moved from var) ── Variable air spacings (focus mechanism) ──
   *  Rear-group focus: Gr2 (including stop) moves toward object.
   *  Gr1 fixed. Two variable gaps: Gr1→stop spacing and BFD.
   *  Focus travel: 3.67 mm (Gr2 advances toward object at close focus).
   */
  gaps: {
    "16": { label: "D16", values: [[6.81, 3.14]] }, // L19 rear → stop: closes as Gr2 advances
    "32": { label: "BF", values: [[56.38, 60.01]] }, // BFD: increases as Gr2 advances
  },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 4.08, fStops: [4.08, 4.5, 5, 5.6, 6.3, 8, 11, 16, 22, 32], maxFNumber: 32 },

  perspectiveControl: {
    /* Nikon Imaging lists shift +/-12 mm and tilt +/-7.5 deg:
     * https://imaging.nikon.com/imaging/lineup/lens/f-mount/specialpurpose/pc_pce/pc_19mmf_4e_ed/ */
    shiftRangeMm: [-12, 12],
    tiltRangeDeg: [-7.5, 7.5],
    shiftStepMm: 0.1,
    tiltStepDeg: 0.1,
    // Reference-state rear vertex fallback; not a measured mechanical tilt hinge.
    tiltPivot: { frame: "camera", basis: "rear-vertex-fallback", zOffsetFromImagePlaneMm: -56.38 },
  },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "Gr1 (+) FIXED", fromSurface: "1", toSurface: "16" },
    { text: "Gr2 (+) FOCUS", fromSurface: "18", toSurface: "32" },
  ],
  doublets: [
    { text: "Ja", fromSurface: "9", toSurface: "11" },
    { text: "Jb", fromSurface: "12", toSurface: "14" },
    { text: "Jc", fromSurface: "20", toSurface: "22" },
    { text: "Jd", fromSurface: "27", toSurface: "29" },
    { text: "H1", fromSurface: "30A", toSurface: "32" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.5, yScFill: 0.28 },
} satisfies LensDataV2Input;

export default LENS_DATA;
