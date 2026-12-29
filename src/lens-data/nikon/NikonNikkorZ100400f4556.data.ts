import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP2022092388A Example 1, Table 1 and Figures 1–2.
 * Patent nd values are authored; every vd and glass identity is inferred.
 * Filter FL (source surfaces 47–48, t = 1.6 mm, nd = 1.5168; νd inferred as
 * J-BK7A, like every element's vd) is modeled in `rearPlates` (traced, not
 * drawn), 29.62 mm behind surface 46 and 0.000 mm before the image plane.
 * SDs remain estimated optical rims, reviewed against both source figures.
 * Rim cuts (2026-10-27): Figure 1 draws flat lands at the rims of the concave
 * rear faces 7 (L4) and 12 (L7); rimCutDepthMm puts each cap's end at the
 * figure's land, 27.9 and 20.0 mm, outside the stated on-axis beam.
 */
const LENS_DATA = {
  schema: 2,
  key: "nikkor-z-100-400-f4556",
  maker: "Nikon",
  name: "NIKON NIKKOR Z 100-400mm f/4.5-5.6 VR S",
  subtitle: "JP2022-92388A Example 1",

  catalog: {
    lensMounts: ["nikon-z"],
    imageFormat: "135-full-frame",
    specs: [
      "25 elements / 20 groups",
      "Patent nd; Abbe numbers inferred",
      "All spherical",
      "Dual-group floating inner focus (G5 + G6)",
      "In-barrel VR (L17 + L18 cemented doublet)",
      "Centered VR configuration",
    ],
    elementCount: 25,
    groupCount: 20,
    acceptsTeleconverters: true, // Nikon lists Z TELECONVERTER TC-1.4x compatibility
    focalLengthMm: { marketing: [100, 400], design: [103.09, 388.17] },
    fNumber: { marketing: 4.5, design: 5.76 },
  },

  source: {
    patentNumber: "JP 2022-092388 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 2022,
    authors: ["Hiroshi Yabumoto"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    // G1: Front Positive (f = +220.2 mm)
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.4,
      focalLengthMm: 477.6,
      glass: "N-FK5 — inferred vd and catalog counterpart; patent gives nd only",
      role: "Positive front singlet of G1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Plano-Convex Positive",
      nd: 1.437001,
      vd: 95.0,
      focalLengthMm: 407.5,
      glass: "S-FPL55 — inferred vd and catalog counterpart; patent gives nd only",
      apd: false,
      role: "Plano-convex rear singlet of G1",
    },
    // G2: Second Positive (f = +412.7 mm)
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 81.1,
      focalLengthMm: 116.2,
      glass: "S-FPL51 — inferred vd and catalog counterpart; patent gives nd only",
      apd: false,
      role: "Positive front element of cemented doublet D1 in G2",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.8044,
      vd: 39.6,
      focalLengthMm: -65.7,
      glass: "S-LAH63 — inferred vd and catalog counterpart; patent gives nd only",
      role: "Negative rear element of cemented doublet D1",
      cemented: "D1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.437001,
      vd: 95.0,
      focalLengthMm: 115.4,
      glass: "S-FPL55 — inferred vd and catalog counterpart; patent gives nd only",
      apd: false,
      role: "Positive singlet in G2",
    },
    // G3: Zoom Variator (f = -37.7 mm)
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.720467,
      vd: 50.2,
      focalLengthMm: 63.4,
      glass: "S-LAL10 — inferred vd and catalog counterpart; patent gives nd only",
      role: "Positive front element of cemented doublet D2 in G3",
      cemented: "D2",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.49782,
      vd: 81.1,
      focalLengthMm: -56.1,
      glass: "S-FPL51 — inferred vd and catalog counterpart; patent gives nd only",
      apd: false,
      role: "Negative rear element of cemented doublet D2",
      cemented: "D2",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.741,
      vd: 52.6,
      focalLengthMm: -42.0,
      glass: "TAC2 — inferred vd and catalog counterpart; patent gives nd only",
      role: "Negative front element of cemented doublet D3",
      cemented: "D3",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Positive Meniscus",
      nd: 1.854505,
      vd: 39.9,
      focalLengthMm: 65.1,
      glass: "L-LAH85V — inferred vd and catalog counterpart; patent gives nd only",
      role: "Positive rear element of cemented doublet D3",
      cemented: "D3",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconcave Negative",
      nd: 1.755,
      vd: 52.3,
      focalLengthMm: -62.4,
      glass: "S-LAH97 — inferred vd and catalog counterpart; patent gives nd only",
      role: "Negative singlet in G3",
    },
    // G4: Relay + Stop + VR (f = +46.0 mm)
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.59319,
      vd: 60.5,
      focalLengthMm: 129.2,
      glass: "FCD600 — inferred vd and catalog counterpart; patent gives nd only",
      role: "Positive singlet in G4",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Plano-Convex Positive",
      nd: 1.49782,
      vd: 81.1,
      focalLengthMm: 129.7,
      glass: "S-FPL51 — inferred vd and catalog counterpart; patent gives nd only",
      apd: false,
      role: "Plano-convex singlet in G4",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Plano-Convex Positive",
      nd: 1.49782,
      vd: 81.1,
      focalLengthMm: 96.9,
      glass: "S-FPL51 — inferred vd and catalog counterpart; patent gives nd only",
      apd: false,
      role: "Plano-convex singlet in G4",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Biconcave Negative",
      nd: 1.8061,
      vd: 40.9,
      focalLengthMm: -110.1,
      glass: "S-LAH53 — inferred vd and catalog counterpart; patent gives nd only",
      role: "Negative singlet before the stop in G4",
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Positive Meniscus",
      nd: 1.80809,
      vd: 22.8,
      focalLengthMm: 142.0,
      glass: "S-NPH1 — inferred vd and catalog counterpart; patent gives nd only",
      role: "Positive meniscus after the stop in G4",
    },
    {
      id: 16,
      name: "L16",
      label: "Element 16",
      type: "Negative Meniscus",
      nd: 2.00069,
      vd: 25.5,
      focalLengthMm: -46.9,
      glass: "TAFD40L-W — inferred vd and catalog counterpart; patent gives nd only",
      role: "Negative meniscus in G4",
    },
    {
      id: 17,
      name: "L17",
      label: "Element 17 (VR)",
      type: "Biconvex Positive",
      nd: 1.552981,
      vd: 55.5,
      focalLengthMm: 42.7,
      glass: "J-KZFH4 — inferred vd and catalog counterpart; patent gives nd only",
      role: "Positive front element of the source VR doublet; centered here",
      cemented: "VR",
    },
    {
      id: 18,
      name: "L18",
      label: "Element 18 (VR)",
      type: "Negative Meniscus",
      nd: 1.95375,
      vd: 32.3,
      focalLengthMm: -92.6,
      glass: "S-LAH98 — inferred vd and catalog counterpart; patent gives nd only",
      role: "Negative rear element of the source VR doublet; centered here",
      cemented: "VR",
    },
    {
      id: 19,
      name: "L19",
      label: "Element 19",
      type: "Positive Meniscus",
      nd: 1.60342,
      vd: 56.4,
      focalLengthMm: 77.0,
      glass: "603564 — inferred vd and unresolved identity; patent gives nd only",
      role: "Positive meniscus at rear of G4",
    },
    // G5: Focus Group A (f = -81.7 mm)
    {
      id: 20,
      name: "L20",
      label: "Element 20",
      type: "Biconvex Positive",
      nd: 1.85026,
      vd: 32.3,
      focalLengthMm: 71.2,
      glass: "S-LAH71 — inferred vd and catalog counterpart; patent gives nd only",
      role: "Positive element of the G5 focusing doublet",
      cemented: "D5",
    },
    {
      id: 21,
      name: "L21",
      label: "Element 21",
      type: "Biconcave Negative",
      nd: 1.72916,
      vd: 54.7,
      focalLengthMm: -37.5,
      glass: "S-LAL18 — inferred vd and catalog counterpart; patent gives nd only",
      role: "Negative element of the G5 focusing doublet",
      cemented: "D5",
    },
    // G6: Focus Group B (f = -153.3 mm)
    {
      id: 22,
      name: "L22",
      label: "Element 22",
      type: "Biconvex Positive",
      nd: 1.654115,
      vd: 39.7,
      focalLengthMm: 70.4,
      glass: "S-NBH5 — inferred vd and catalog counterpart; patent gives nd only",
      role: "Positive singlet in G6 focusing group",
    },
    {
      id: 23,
      name: "L23",
      label: "Element 23",
      type: "Biconcave Negative",
      nd: 1.90265,
      vd: 35.4,
      focalLengthMm: -46.5,
      glass: "J-LASFH9 — inferred vd and catalog counterpart; patent gives nd only",
      role: "Negative singlet in G6 focusing group",
    },
    // G7: Field Flattener (f = +502.7 mm)
    {
      id: 24,
      name: "L24",
      label: "Element 24",
      type: "Biconcave Negative",
      nd: 1.49782,
      vd: 81.1,
      focalLengthMm: -75.3,
      glass: "S-FPL51 — inferred vd and catalog counterpart; patent gives nd only",
      apd: false,
      role: "Negative singlet in G7",
    },
    {
      id: 25,
      name: "L25",
      label: "Element 25",
      type: "Positive Meniscus",
      nd: 1.738,
      vd: 49.3,
      focalLengthMm: 66.7,
      glass: "738493 — inferred vd and unresolved identity; patent gives nd only",
      role: "Positive meniscus in G7",
    },
  ],

  surfaces: [
    // G1
    { label: "1", R: 464.984, d: 3.83, sd: 35.0, medium: 1 },
    { label: "2", R: -464.984, d: 0.15, sd: 34.5 },
    { label: "3", R: 178.061, d: 4.56, sd: 34.5, medium: 2 },
    { label: "4", R: "flat", sd: 33.0 },
    // G2
    { label: "5", R: 63.221, d: 7.03, sd: 27.5, medium: 3 },
    { label: "6", R: -658.5, d: 1.0, sd: 29.5, medium: 4 },
    { label: "7", R: 57.457, d: 1.53, sd: 29.0, rimCutDepthMm: 7.23 },
    { label: "8", R: 56.53, d: 7.42, sd: 26.5, medium: 5 },
    { label: "9", R: -447.44, sd: 26.5 },
    // G3
    { label: "10", R: 137.036, d: 6.11, sd: 23.0, medium: 6 },
    { label: "11", R: -67.293, d: 1.3, sd: 23.0, medium: 7 },
    { label: "12", R: 47.996, d: 5.73, sd: 23.0, rimCutDepthMm: 4.37 },
    { label: "13", R: -84.272, d: 1.2, sd: 17.5, medium: 8 },
    { label: "14", R: 49.681, d: 3.41, sd: 18.5, medium: 9 },
    { label: "15", R: 447.567, d: 3.15, sd: 17.1 },
    { label: "16", R: -60.243, d: 1.2, sd: 19.0, medium: 10 },
    { label: "17", R: 218.52, sd: 19.0 },
    // G4
    { label: "18", R: 152.668, d: 3.22, sd: 20.0, medium: 11 },
    { label: "19", R: -152.668, d: 0.15, sd: 20.0 },
    { label: "20", R: 64.555, d: 3.69, sd: 20.0, medium: 12 },
    { label: "21", R: "flat", d: 0.45, sd: 19.0 },
    { label: "22", R: 48.227, d: 4.34, sd: 19.0, medium: 13 },
    { label: "23", R: "flat", d: 2.42, sd: 17.5 },
    { label: "24", R: -93.779, d: 1.65, sd: 16.5, medium: 14 },
    { label: "25", R: 1675.249, d: 2.8, sd: 16.0 },
    { label: "STO", R: "flat", d: 11.71 },
    { label: "27", R: -125.942, d: 2.31, sd: 16.0, medium: 15 },
    { label: "28", R: -60.541, d: 0.6, sd: 16.0 },
    { label: "29", R: 134.57, d: 1.4, sd: 16.0, medium: 16 },
    { label: "30", R: 34.633, d: 2.73, sd: 16.0 },
    { label: "31", R: 59.403, d: 5.16, sd: 13.2, medium: 17 },
    { label: "32", R: -38.045, d: 1.25, sd: 13.2, medium: 18 },
    { label: "33", R: -67.886, d: 0.66, sd: 13.2 },
    { label: "34", R: 35.224, d: 3.5, sd: 13, medium: 19 },
    { label: "35", R: 140.226, sd: 13 },
    // G5
    { label: "36", R: 120.647, d: 2.26, sd: 11.2, medium: 20 },
    { label: "37", R: -120.465, d: 1.0, sd: 11.2, medium: 21 },
    { label: "38", R: 35.481, sd: 11.2 },
    // G6
    { label: "39", R: 560.475, d: 2.63, sd: 11.2, medium: 22 },
    { label: "40", R: -50.042, d: 2.31, sd: 11.2 },
    { label: "41", R: -44.883, d: 1.0, sd: 11.2, medium: 23 },
    { label: "42", R: 660.951, sd: 11.2 },
    // G7
    { label: "43", R: -285.763, d: 1.0, sd: 20.5, medium: 24 },
    { label: "44", R: 43.194, d: 1.46, sd: 20.5 },
    { label: "45", R: 47.384, d: 5.67, sd: 21.0, medium: 25 },
    { label: "46", R: 1194.653, d: 29.62, sd: 21.5 }, // gap to the FL plate
  ],

  zoom: {
    // (moved from publishedStations) The close-focus row is source-tabulated.
    stations: [
      { focalLengthMm: 103.09, nominalFNumber: 4.58, label: "103.09 mm", published: true, publishedFocus: [1] },
      { focalLengthMm: 388.17, nominalFNumber: 5.76, label: "388.17 mm", published: true, publishedFocus: [1] },
    ],
    step: 0.004,
  },

  focus: {
    closeFocusM: 0.98, // Figure2 finite object distances plus system track, rounded.
    description:
      "Patent G5/G6 floating focus: imageward travel is 1.39/9.708 mm at wide and 30.617/30.999 mm at tele. The 0.382 mm tele D38 change is relative group separation, not G6 travel. Near source figures describe about 0.98 m; VR lateral motion is not simulated.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 745.5,
        distanceReference: "first-surface",
        source:
          "JP 2022-092388 A, Example 1, Table 1 near wide/tele gaps (PDF p. 15), Figure 2(b)/(d), PDF p. 26: D0 = 745.5 mm; D4 [4]=1.5, D9 [9]=1.3, D17 [17]=43.095, D35 [35]=4.59, D38 [38]=22.618, D42 [42]=17.275 mm. First-surface distance reference identified by the conjugate audit; the patent does not explicitly define the reference.",
      },
      {
        zoomStation: 1,
        keyframe: 1,
        objectDistanceMm: 695.5,
        distanceReference: "first-surface",
        source:
          "JP 2022-092388 A, Example 1, Table 1 near wide/tele gaps (PDF p. 15), Figure 2(b)/(d), PDF p. 26: D0 = 695.5 mm; D4 [4]=51.5, D9 [9]=25.6, D17 [17]=2.1, D35 [35]=34.084, D38 [38]=9.182, D42 [42]=17.915 mm. First-surface distance reference identified by the conjugate audit; the patent does not explicitly define the reference.",
      },
    ],
  },

  gaps: {
    "4": {
      label: "D4",
      values: [
        [1.5, 1.5],
        [51.5, 51.5],
      ],
    },
    "9": {
      label: "D9",
      values: [
        [1.3, 1.3],
        [25.6, 25.6],
      ],
    },
    "17": {
      label: "D17",
      values: [
        [43.095, 43.095],
        [2.1, 2.1],
      ],
    },
    "35": {
      label: "D35",
      values: [
        [3.2, 4.59],
        [3.467, 34.084],
      ],
    },
    "38": {
      label: "D38",
      values: [
        [14.3, 22.618],
        [8.8, 9.182],
      ],
    },
    "42": {
      label: "D42",
      values: [
        [26.984, 17.275],
        [48.913, 17.915],
      ],
    },
  },

  aperture: { fStops: [4.58, 5.76, 8, 11, 16, 22, 32], maxFNumber: 32 },

  /* ── Filter FL (patent surfaces 47–48): traced, not drawn ── */
  rearPlates: [
    {
      label: "FL",
      thicknessMm: 1.6,
      nd: 1.5168,
      vd: 64.1,
      glass: "J-BK7A",
      gapAfterMm: 0,
      source: "JP 2022-092388 A, Example 1 Table 1 surfaces 47–48 (νd inferred; Table 1 prints nd only)",
      identity: {
        role: "opticalFilter",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent places a filter FL between the lens and the image plane without saying whose it is; its rear face lies on the image plane, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "G1 (+)", fromSurface: "1", toSurface: "4" },
    { text: "G2 (+)", fromSurface: "5", toSurface: "9" },
    { text: "G3 (\u2212)", fromSurface: "10", toSurface: "17" },
    { text: "G4 (+)", fromSurface: "18", toSurface: "35" },
    { text: "G5 (\u2212) Focus", fromSurface: "36", toSurface: "38" },
    { text: "G6 (\u2212) Focus", fromSurface: "39", toSurface: "42" },
    { text: "G7 (+)", fromSurface: "43", toSurface: "46" },
  ],
  doublets: [
    { text: "D1", fromSurface: "5", toSurface: "7" },
    { text: "D2", fromSurface: "10", toSurface: "12" },
    { text: "D3", fromSurface: "13", toSurface: "15" },
    { text: "VR", fromSurface: "31", toSurface: "33" },
    { text: "D5", fromSurface: "36", toSurface: "38" },
  ],

  layout: { scFill: 0.48, yScFill: 0.42, maxAspectRatio: 1.6, lensShiftFrac: 0.06 },
} satisfies LensDataV2Input;

export default LENS_DATA;
