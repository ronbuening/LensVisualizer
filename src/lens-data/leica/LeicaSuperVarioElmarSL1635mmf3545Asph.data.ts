import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — LEICA SUPER-VARIO-ELMAR-SL 16-35mm f/3.5-4.5 ASPH.           ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║ Source: JP 2018-087903 A, Example 1 (Konica Minolta).                     ║
 * ║ Correlation to the Leica production lens is strong but not manufacturer-   ║
 * ║ confirmed; Leica's published single-element AF description conflicts with   ║
 * ║ the patent's cemented two-element Gr2a focusing group.                     ║
 * ║                                                                              ║
 * ║ 18 elements / 12 air-separated groups; 4 aspherical surfaces on 2 elements.║
 * ║ Optical zoom groups: negative-positive-positive-negative.                   ║
 * ║ Focus status: PUBLISHED. The modeled close state is the patent's nominal    ║
 * ║ 0.35 m state only; no 0.25 m production-MFD reconstruction is invented.    ║
 * ║                                                                              ║
 * ║ Zoom/focus variable gaps:                                                    ║
 * ║   D9  — zoom + Gr2a focus                                                    ║
 * ║   D12 — Gr2a focus                                                           ║
 * ║   D18, D26, D31 — zoom only                                                  ║
 * ║ G1 reverses between W and T; the published M state brackets the reversal.   ║
 * ║ G2 and G4 have linked W→T displacement in the selected embodiment.          ║
 * ║                                                                              ║
 * ║ Rear plate: patent PT (surfaces 32/33; 1.400 mm, nd 1.51680, νd 64.20)       ║
 * ║ is modeled in `rearPlates` (traced, not drawn) with the printed 0.500 mm     ║
 * ║ BF to the image. D31 is the printed physical gap to PT,                      ║
 * ║ 16.500 / 23.224 / 33.386 mm (W/M/T); stored track includes the plate.        ║
 * ║ No uniform prescription scaling is applied (s = 1).                         ║
 * ║                                                                              ║
 * ║ Aperture stop: the patent publishes the stop plane but no diameter. The stop ║
 * ║ radius is derived from the design f-number at each station, with the         ║
 * ║ published wide-end f/3.55 target. The nominalFno array calibrates the        ║
 * ║ state-dependent wide-open pupil model; this is not independent evidence of   ║
 * ║ the manufactured iris diameter.                                              ║
 * ║                                                                              ║
 * ║ NOTE ON SEMI-DIAMETERS: not patent-published. Middle groups (L6-L15) keep  ║
 * ║ the original exact-ray-envelope values (within ~15% of Fig. 1). Gr1 (S1-S9)║
 * ║ and Gr4 (S27-S31) were re-sized 2026-09-23 from JP Fig. 1 (W), measured at  ║
 * ║ 300 dpi, 0.190 mm/px (S1-S31 vertex span 681 px = 129.539 mm): L1 26.6/17.9║
 * ║ (flat rear annulus), L2 19.8/16.0, D1 16.5/16.0/13.6, L5 15.0/15.0, D6     ║
 * ║ 11.8/11.5/11.5, L18 10.9/12.8. S2, S4A and S30 sit a little below the      ║
 * ║ drawn rims, capped by the 90% cross-gap sag-intrusion limit. S31 was also  ║
 * ║ below the tele chief-ray height (9.62 mm) before the change.               ║
 * ║                                                                              ║
 * ║ NOTE ON PARTIAL DISPERSION: the patent prints no absolute PgF, only the      ║
 * ║ Example 1 deviation ΔPgf = 0.028 (Table 1) against its own line, ΔPgf =      ║
 * ║ Pgf + 0.0018·νd − 0.64842 (¶0041). For L16 (νd 20.88), the only positive     ║
 * ║ Gr4 element, that is PgF = 0.638836. `dPgF` stores PgF minus the engine's    ║
 * ║ normal line (0.6438 − 0.001682·νd), i.e. +0.030156, not the patent's ΔPgf,   ║
 * ║ which the analysis quotes.                                                   ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "leica-super-vario-elmar-sl-16-35mm-f35-45-asph",
  maker: "Leica",
  name: "LEICA SUPER-VARIO-ELMAR-SL 16-35mm f/3.5-4.5 ASPH.",
  subtitle: "JP 2018-087903 A Example 1 — strong production match, not maker-confirmed",

  catalog: {
    lensMounts: ["l-mount"],
    imageFormat: "135-full-frame",
    specs: [
      "18 ELEMENTS / 12 GROUPS",
      "16-35mm marketed; 16.399-34.194mm computed design EFL",
      "f/3.5-4.5 marketed; f/3.55-4.60 modeled",
      "4 ASPHERICAL SURFACES / 2 ELEMENTS",
      "0.35 m PUBLISHED MODEL FOCUS ENDPOINT; 0.25 m MARKETED MFD",
    ],
    elementCount: 18,
    groupCount: 12,
    focalLengthMm: { marketing: [16, 35], design: [16.398554, 34.194222] },
    fNumber: { marketing: 3.5, design: 3.55 },
  },

  source: {
    patentNumber: "JP 2018-087903 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 2018,
    authors: ["Yoshihito Souma"],
    assignees: ["Konica Minolta, Inc."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.83481,
      vd: 42.72,
      indexReference: "d",
      focalLengthMm: -46.352102,
      glass: "TAFD5G (HOYA catalog equivalent; supplier unspecified)",
      role: "Front negative element of Gr1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.58313,
      vd: 59.39,
      indexReference: "d",
      focalLengthMm: -39.698505,
      glass: "L-BAL42 (OHARA catalog equivalent; supplier unspecified)",
      role: "Double-sided aspherical negative element of Gr1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.64769,
      vd: 33.84,
      indexReference: "d",
      focalLengthMm: 45.089668,
      glass: "E-FD2 (HOYA catalog equivalent; supplier unspecified)",
      role: "Positive member of Gr1 cemented pair D1",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.72916,
      vd: 54.67,
      indexReference: "d",
      focalLengthMm: -23.411293,
      glass: "TAC8 (HOYA catalog equivalent; supplier unspecified)",
      role: "Negative member of Gr1 cemented pair D1",
      cemented: "D1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.74077,
      vd: 27.76,
      indexReference: "d",
      focalLengthMm: 48.74463,
      glass: "E-FD13 (HOYA catalog equivalent; supplier unspecified)",
      role: "Rear positive meniscus of Gr1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.48749,
      vd: 70.44,
      indexReference: "d",
      focalLengthMm: 54.922455,
      glass: "FC5 (HOYA catalog equivalent; supplier unspecified)",
      role: "Positive member of the published Gr2a focus group",
      cemented: "D2",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.7725,
      vd: 49.62,
      indexReference: "d",
      focalLengthMm: -108.681447,
      glass: "N-LAF34 (SCHOTT catalog equivalent of the HOYA TAF1 coordinate; supplier unspecified)",
      role: "Negative member of the published Gr2a focus group",
      cemented: "D2",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.44,
      indexReference: "d",
      focalLengthMm: 39.046699,
      glass: "FC5 (HOYA catalog equivalent; supplier unspecified)",
      role: "Front positive element of Gr2b behind the stop",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Positive Meniscus",
      nd: 1.76182,
      vd: 26.61,
      indexReference: "d",
      focalLengthMm: 65.664972,
      glass: "FD140 (HOYA catalog equivalent; supplier unspecified)",
      role: "Positive member of Gr2b cemented pair D3",
      cemented: "D3",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Negative Meniscus",
      nd: 1.91082,
      vd: 35.25,
      indexReference: "d",
      focalLengthMm: -21.78556,
      glass: "TAFD35 (HOYA catalog equivalent; supplier unspecified)",
      role: "Negative member of Gr2b cemented pair D3",
      cemented: "D3",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive (2× Asph)",
      nd: 1.58313,
      vd: 59.39,
      indexReference: "d",
      focalLengthMm: 28.559184,
      glass: "L-BAL42 (OHARA catalog equivalent; supplier unspecified)",
      role: "Double-sided aspherical front positive element of Gr3",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.44,
      indexReference: "d",
      focalLengthMm: 21.566812,
      glass: "FC5 (HOYA catalog equivalent; supplier unspecified)",
      role: "Positive member of Gr3 cemented pair D4",
      cemented: "D4",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Negative Meniscus",
      nd: 1.91082,
      vd: 35.25,
      indexReference: "d",
      focalLengthMm: -60.169521,
      glass: "TAFD35 (HOYA catalog equivalent; supplier unspecified)",
      role: "Negative member of Gr3 cemented pair D4",
      cemented: "D4",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Biconcave Negative",
      nd: 1.91082,
      vd: 35.25,
      indexReference: "d",
      focalLengthMm: -13.560009,
      glass: "TAFD35 (HOYA catalog equivalent; supplier unspecified)",
      role: "Negative member of Gr3 cemented pair D5",
      cemented: "D5",
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Biconvex Positive",
      nd: 1.5168,
      vd: 64.2,
      indexReference: "d",
      focalLengthMm: 24.86216,
      glass: "N-BK7 (SCHOTT catalog equivalent of the HOYA BSC7 coordinate; supplier unspecified)",
      role: "Positive member of Gr3 cemented pair D5",
      cemented: "D5",
    },
    {
      id: 16,
      name: "L16",
      label: "Element 16",
      type: "Positive Meniscus",
      nd: 1.92286,
      vd: 20.88,
      indexReference: "d",
      focalLengthMm: 15.29294,
      glass: "E-FDS1 (HOYA catalog equivalent; supplier unspecified)",
      apd: "patent",
      apdNote:
        "Patent Table 1 ΔPgf = +0.028 by the patent's line (Pgf + 0.0018·νd − 0.64842), so PgF = 0.6388; runtime dPgF +0.03016.",
      role: "Positive member of Gr4 cemented pair D6; patent condition-(6) glass",
      cemented: "D6",
      dPgF: 0.030156,
    },
    {
      id: 17,
      name: "L17",
      label: "Element 17",
      type: "Negative Meniscus",
      nd: 1.91082,
      vd: 35.25,
      indexReference: "d",
      focalLengthMm: -21.901881,
      glass: "TAFD35 (HOYA catalog equivalent; supplier unspecified)",
      role: "Negative member of Gr4 cemented pair D6",
      cemented: "D6",
    },
    {
      id: 18,
      name: "L18",
      label: "Element 18",
      type: "Plano-Concave Negative",
      nd: 1.91082,
      vd: 35.25,
      indexReference: "d",
      focalLengthMm: -22.44461,
      glass: "TAFD35 (HOYA catalog equivalent; supplier unspecified)",
      role: "Rear negative element of Gr4",
    },
  ],

  surfaces: [
    { label: "1", R: 50.203, d: 3.0, sd: 26.6, medium: 1 },
    { label: "2", R: 21.258, d: 8.955, sd: 17.9 },
    {
      label: "3A",
      R: 102.763,
      d: 2.5,
      sd: 19.8,
      medium: 2,
      asphere: { K: 0, A4: 9.35436e-6, A6: -2.36867e-8, A8: -3.81596e-11, A10: 1.25911e-13, A12: 0, A14: 0 },
    },
    {
      label: "4A",
      R: 18.724,
      d: 6.128,
      sd: 16.0,
      asphere: { K: 0, A4: -1.01736e-5, A6: -2.73739e-8, A8: -3.93424e-10, A10: 5.42735e-13, A12: 0, A14: 0 },
    },
    { label: "5", R: 93.02, d: 5.786, sd: 16.5, medium: 3 },
    { label: "6", R: -41.528, d: 2.0, sd: 16.0, medium: 4 },
    { label: "7", R: 29.574, d: 2.577, sd: 13.6 },
    { label: "8", R: 32.375, d: 4.084, sd: 15.0, medium: 5 },
    { label: "9", R: 296.302, sd: 15.0 },
    { label: "10", R: -530.796, d: 2.766, sd: 10.7, medium: 6 },
    { label: "11", R: -25.532, d: 1.0, sd: 10.8, medium: 7 },
    { label: "12", R: -37.316, sd: 10.9 },
    { label: "STO", R: "flat", d: 2.0 },
    { label: "14", R: 25.829, d: 6.719, sd: 11.7, medium: 8 },
    { label: "15", R: -66.195, d: 5.9, sd: 11.6 },
    { label: "16", R: -29.265, d: 2.417, sd: 11.1, medium: 9 },
    { label: "17", R: -19.123, d: 1.013, sd: 11.3, medium: 10 },
    { label: "18", R: -540.532, sd: 11.9 },
    {
      label: "19A",
      R: 42.882,
      d: 6.247,
      sd: 12.5,
      medium: 11,
      asphere: { K: 0, A4: -4.72963e-6, A6: -2.06187e-8, A8: 8.70833e-10, A10: -7.66952e-12, A12: 0, A14: 0 },
    },
    {
      label: "20A",
      R: -25.767,
      d: 0.15,
      sd: 12.7,
      asphere: { K: 0, A4: 2.08902e-5, A6: -2.67501e-8, A8: 1.02156e-9, A10: -8.04252e-12, A12: 0, A14: 0 },
    },
    { label: "21", R: 40.485, d: 9.026, sd: 11.6, medium: 12 },
    { label: "22", R: -13.164, d: 1.035, sd: 11.6, medium: 13 },
    { label: "23", R: -17.975, d: 0.15, sd: 12.3 },
    { label: "24", R: -42.442, d: 1.007, sd: 10.7, medium: 14 },
    { label: "25", R: 17.617, d: 6.06, sd: 10.1, medium: 15 },
    { label: "26", R: -41.908, sd: 10.1 },
    { label: "27", R: -171.418, d: 6.994, sd: 11.8, medium: 16 },
    { label: "28", R: -13.295, d: 1.5, sd: 11.5, medium: 17 },
    { label: "29", R: -42.004, d: 1.937, sd: 11.5 },
    { label: "30", R: -20.443, d: 1.5, sd: 10.9, medium: 18 },
    { label: "31", R: "flat", sd: 12.8 }, // D31 var — gap to the PT plate
  ],

  zoom: {
    // (moved from publishedStations) The close-focus row is source-tabulated.
    stations: [
      { focalLengthMm: 16.4, nominalFNumber: 3.55, label: "Wide", published: true, publishedFocus: [1] },
      { focalLengthMm: 23.7, nominalFNumber: 4.1, published: true, publishedFocus: [1] },
      { focalLengthMm: 34.2, nominalFNumber: 4.6, label: "Tele", published: true, publishedFocus: [1] },
    ],
  },

  focus: {
    closeFocusM: 0.35,
    description:
      "PUBLISHED: Gr2a (cemented L6+L7, surfaces 10-12) translates imageward to the patent's nominal 0.35 m state. The marketed 0.25 m MFD is metadata only; no internal 0.25 m reconstruction is authored.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 195,
        distanceReference: "first-surface",
        source:
          "JP 2018-087903 A, Example 1, paragraph 0068 (PDF p. 16), W column, photographing-distance 350mm block: d0=195.000 mm, d9=26.783 mm, d12=5.750 mm; first-surface reference identified by the conjugate audit (audit-resolved).",
      },
      {
        zoomStation: 1,
        keyframe: 1,
        objectDistanceMm: 200.726,
        distanceReference: "first-surface",
        source:
          "JP 2018-087903 A, Example 1, paragraph 0068 (PDF p. 16), M column, photographing-distance 350mm block: d0=200.726 mm, d9=14.553 mm, d12=5.530 mm; first-surface reference identified by the conjugate audit (audit-resolved).",
      },
      {
        zoomStation: 2,
        keyframe: 1,
        objectDistanceMm: 198.279,
        distanceReference: "first-surface",
        source:
          "JP 2018-087903 A, Example 1, paragraph 0068 (PDF p. 16), T column, photographing-distance 350mm block: d0=198.279 mm, d9=7.123 mm, d12=5.246 mm; first-surface reference identified by the conjugate audit (audit-resolved).",
      },
    ],
  },

  gaps: {
    "9": {
      label: "D9 / Gr1–Gr2a",
      values: [
        [24.477, 26.783],
        [12.027, 14.553],
        [4.313, 7.123],
      ],
    },
    "12": {
      label: "D12 / Gr2a–STO",
      values: [
        [8.055, 5.75],
        [8.055, 5.53],
        [8.055, 5.246],
      ],
    },
    "18": {
      label: "D18 / Gr2–Gr3",
      values: [
        [4.056, 4.056],
        [2.141, 2.141],
        [0.5, 0.5],
      ],
    },
    "26": {
      label: "D26 / Gr3–Gr4",
      values: [
        [0.5, 0.5],
        [2.415, 2.415],
        [4.056, 4.056],
      ],
    },
    "31": {
      label: "D31 / Gr4–PT",
      values: [
        [16.5, 16.5],
        [23.224, 23.224],
        [33.386, 33.386],
      ],
    },
  },

  aperture: { fStops: [3.5, 4, 4.5, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  /* ── Parallel plate PT (patent surfaces 32–33): traced, not drawn ── */
  rearPlates: [
    {
      label: "PT",
      thicknessMm: 1.4,
      nd: 1.5168,
      vd: 64.2,
      glass: "N-BK7",
      gapAfterMm: 0.5,
      source: "JP 2018-087903 A, Example 1 surfaces 32–33 (BF 0.500)",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent describes PT as a glass plate equivalent to the total optical thickness of the image sensor's cover glass and optical filters.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "Gr1", fromSurface: "1", toSurface: "9" },
    { text: "Gr2", fromSurface: "10", toSurface: "18" },
    { text: "Gr3", fromSurface: "19A", toSurface: "26" },
    { text: "Gr4", fromSurface: "27", toSurface: "31" },
  ],
  doublets: [
    { text: "D1", fromSurface: "5", toSurface: "7" },
    { text: "D2", fromSurface: "10", toSurface: "12" },
    { text: "D3", fromSurface: "16", toSurface: "18" },
    { text: "D4", fromSurface: "21", toSurface: "23" },
    { text: "D5", fromSurface: "24", toSurface: "26" },
    { text: "D6", fromSurface: "27", toSurface: "29" },
  ],

  layout: { yScFill: 0.42 },
} satisfies LensDataV2Input;

export default LENS_DATA;
