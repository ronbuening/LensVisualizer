import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * NIKON NIKKOR Z 180-600mm f/5.6-6.3 VR - WO 2024/062958 A1 Example 2.
 *
 * Strong production correlation, not an explicit product identification in the patent. The active model
 * preserves the patent prescription without scaling: 25 physical lenses in 17 air-separated groups, one
 * aspherical hybrid element, six zoom groups, a lateral VR subgroup, and inner focusing by G5.
 *
 * Focus status: PUBLISHED. The focus pairs reproduce the complete 2.4 m patent state at wide, middle, and
 * tele. Nikon markets a 1.3 m minimum distance at 180 mm, but that unprinted state is not reconstructed.
 *
 * Variable gaps: 7, 12, 14, and 44 are zoom-only. Gaps 33 and 35 vary with zoom and focus while their
 * sum remains conserved at each zoom position. Gaps 12, 33, and 35 are non-monotonic across the three
 * tabulated zoom stations; no group station reverses direction.
 *
 * The stop diameter is not printed. The stop radius is derived from the design f-number at each zoom
 * station; nominalFNumber supplies the published aperture state at each station. Semi-diameters were
 * derived from the Figure 5 optical section, paraxial marginal/chief-ray envelopes, the 21.6330 mm
 * image height, and edge/rim/cross-gap constraints. A 300 dpi Figure 5 rim audit refined the front
 * collector, G2/G3, front G4, and G6 outlines. Deliberate front-group vignetting follows the patent
 * silhouette.
 * Rim cuts (2026-10-27): Figure 5 draws flat lands at the rims of the concave rear faces 5 (L3), 10 (L6),
 * 21 (L12) and 35 (L20); rimCutDepthMm ends those caps at 38.9, 22.2, 18.2 and 11.6 mm. Faces 10 and 21 now
 * run to their cemented partners' 25.3 / 20.1 mm edges, square as drawn, with the cut at the former 22.25 /
 * 18.25 mm rim: their clear radius goes to the 22.2396 / 18.2358 mm cut radius, where the beams reach 20.7411 /
 * 16.1904 mm. Cuts 5 and 35 sit just clear of the traced beams, outside the figure's 37.5 / 10.4 mm lands, which
 * would stop rays.
 *
 * The physical L25 hybrid counts as one production/patent lens but is represented by two modeled media
 * records (L25r resin and L25g glass), as required for the bonded aspherical layer. The source gives
 * no individual nC/nF/ng set. Its Table 33 condition DeltaPgF1b=-0.0067 belongs to L3, the sole negative
 * lens in G1b (paragraph 0155). Converted from the source C7/F2 baseline to the runtime line, L3's
 * dPgF is -0.00731635, derived from the rounded source condition rather than measured to eight decimals.
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-nikkor-z-180-600mm-f56-63-vr",
  maker: "Nikon",
  name: "NIKON NIKKOR Z 180-600mm f/5.6-6.3 VR",
  subtitle: "WO 2024/062958 A1 Example 2 - strong production match; published 2.4 m focus state",

  catalog: {
    lensMounts: ["nikon-z"],
    imageFormat: "135-full-frame",
    specs: [
      "25 ELEMENTS / 17 GROUPS",
      "180-600mm (DESIGN 185.0086-582.1636mm)",
      "f/5.6-6.3 (DESIGN f/5.8014-6.5296)",
      "6 ED ELEMENTS / 1 ASPHERICAL ELEMENT",
      "PUBLISHED 2.4 m FOCUS STATE",
    ],
    elementCount: 25,
    groupCount: 17,
    acceptsTeleconverters: true, // Nikon lists Z TELECONVERTER TC-1.4x compatibility
    focalLengthMm: { marketing: [180, 600], design: [185.0086, 582.1636] },
    fNumber: { marketing: 5.6, design: 5.8014 },
  },

  source: {
    patentNumber: "WO 2024/062958 A1",
    example: { label: "Example 2", id: "2" },
    patentYear: 2024,
    authors: ["Hisayuki Yamanaka", "Atsushi Takahashi", "Toshinori Take", "Keigo Koida"],
    assignees: ["Tamron Co., Ltd.", "Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element L1",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.44,
      focalLengthMm: 259.536490,
      glass: "FC5 (HOYA)",
      role: "Front positive collector in fixed G1a.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element L2",
      type: "Biconvex Positive",
      nd: 1.49700,
      vd: 81.61,
      focalLengthMm: 209.510798,
      glass: "FCD1 / S-FPL51 class (HOYA/OHARA)",
      role: "Positive ED-class component of the G1b cemented pair.",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element L3",
      type: "Biconcave Negative",
      nd: 1.83481,
      vd: 42.72,
      focalLengthMm: -142.238129,
      glass: "TAFD5F/TAFD5G class (HOYA)",
      apd: "patent",
      apdNote:
        "WO 2024/062958 A1 paragraph 0155 makes L3 the sole negative lens of G1b. Table 33 Example 2 gives DeltaPgF1b=-0.0067 on the C7/F2 line defined in paragraph 0083, implying PgF≈0.56463 and runtime dPgF≈-0.00732 at vd=42.72. Stored -0.00731635 is the mathematical conversion of the rounded source condition, not new measurement precision; the catalog label remains a spectral proxy.",
      dPgF: -0.00731635,
      role: "Negative partner of the G1b cemented pair.",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element L4",
      type: "Biconvex Positive",
      nd: 1.49700,
      vd: 81.61,
      focalLengthMm: 325.680234,
      glass: "FCD1 / S-FPL51 class (HOYA/OHARA)",
      role: "Rear positive ED-class element of G1b.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element L5",
      type: "Biconvex Positive",
      nd: 1.80610,
      vd: 33.27,
      focalLengthMm: 63.357870,
      glass: "NBFD15 class (HOYA)",
      role: "Positive component of the negative-power G2 cemented pair.",
      cemented: "C2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element L6",
      type: "Biconcave Negative",
      nd: 1.48749,
      vd: 70.44,
      focalLengthMm: -89.863981,
      glass: "FC5 (HOYA)",
      role: "Negative component of the G2 cemented pair.",
      cemented: "C2",
    },
    {
      id: 7,
      name: "L7",
      label: "Element L7",
      type: "Biconcave Negative",
      nd: 1.80420,
      vd: 46.50,
      focalLengthMm: -91.102109,
      glass: "TAF3D (HOYA)",
      role: "Rear negative element of G2.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element L8",
      type: "Biconcave Negative",
      nd: 1.83481,
      vd: 42.72,
      focalLengthMm: -77.861575,
      glass: "TAFD5F/TAFD5G class (HOYA)",
      role: "Single-element negative G3 zoom group.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element L9",
      type: "Biconvex Positive",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: 113.382086,
      glass: "FD60 class (HOYA)",
      role: "Front positive element of G4.",
    },
    {
      id: 10,
      name: "L10",
      label: "Element L10",
      type: "Positive Meniscus",
      nd: 1.49700,
      vd: 81.61,
      focalLengthMm: 102.364058,
      glass: "FCD1 / S-FPL51 class (HOYA/OHARA)",
      role: "ED-class positive meniscus in G4.",
    },
    {
      id: 11,
      name: "L11",
      label: "Element L11",
      type: "Biconvex Positive",
      nd: 1.49700,
      vd: 81.61,
      focalLengthMm: 67.785556,
      glass: "FCD1 / S-FPL51 class (HOYA/OHARA)",
      role: "Positive ED-class component of the G4 cemented pair.",
      cemented: "C3",
    },
    {
      id: 12,
      name: "L12",
      label: "Element L12",
      type: "Biconcave Negative",
      nd: 1.83400,
      vd: 37.34,
      focalLengthMm: -48.891455,
      glass: "NBFD10 (HOYA)",
      role: "Negative partner of the G4 cemented pair.",
      cemented: "C3",
    },
    {
      id: 13,
      name: "L13",
      label: "Element L13",
      type: "Biconvex Positive",
      nd: 1.60562,
      vd: 43.71,
      focalLengthMm: 117.869236,
      glass: "606437 — barium-flint class",
      role: "Positive element immediately behind the stop.",
    },
    {
      id: 14,
      name: "L14",
      label: "Element L14",
      type: "Negative Meniscus",
      nd: 2.00069,
      vd: 25.46,
      focalLengthMm: -31.268758,
      glass: "TAFD40 class (HOYA)",
      role: "High-index negative front component of the G4 triplet.",
      cemented: "C4",
    },
    {
      id: 15,
      name: "L15",
      label: "Element L15",
      type: "Biconvex Positive",
      nd: 1.51823,
      vd: 58.96,
      focalLengthMm: 25.895578,
      glass: "E-C3 (HOYA)",
      role: "Strong positive center component of the G4 triplet.",
      cemented: "C4",
    },
    {
      id: 16,
      name: "L16",
      label: "Element L16",
      type: "Biconcave Negative",
      nd: 1.83481,
      vd: 42.72,
      focalLengthMm: -43.282106,
      glass: "TAFD5F/TAFD5G class (HOYA)",
      role: "Negative rear component of the G4 triplet.",
      cemented: "C4",
    },
    {
      id: 17,
      name: "L17",
      label: "Element L17",
      type: "Positive Meniscus",
      nd: 1.80610,
      vd: 33.27,
      focalLengthMm: 78.618860,
      glass: "NBFD15 class (HOYA)",
      role: "Positive component of the lateral VR subgroup.",
      cemented: "C5",
    },
    {
      id: 18,
      name: "L18",
      label: "Element L18",
      type: "Biconcave Negative",
      nd: 1.63930,
      vd: 44.87,
      focalLengthMm: -41.451758,
      glass: "S-BAM12 class (OHARA)",
      role: "Negative component of the lateral VR subgroup.",
      cemented: "C5",
    },
    {
      id: 19,
      name: "L19",
      label: "Element L19",
      type: "Biconvex Positive",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: 45.026773,
      glass: "FD60 class (HOYA)",
      role: "Rear positive element of G4.",
    },
    {
      id: 20,
      name: "L20",
      label: "Element L20",
      type: "Negative Meniscus",
      nd: 1.59282,
      vd: 68.62,
      focalLengthMm: -74.512695,
      glass: "FCD515/FCD505 class (HOYA)",
      role: "Single-element inner-focus group G5.",
    },
    {
      id: 21,
      name: "L21",
      label: "Element L21",
      type: "Biconcave Negative",
      nd: 1.92286,
      vd: 20.88,
      focalLengthMm: -16.851712,
      glass: "E-FDS1 class (HOYA)",
      role: "High-index negative component of the first G6 cemented pair.",
      cemented: "C6",
    },
    {
      id: 22,
      name: "L22",
      label: "Element L22",
      type: "Biconvex Positive",
      nd: 1.68893,
      vd: 31.16,
      focalLengthMm: 21.099661,
      glass: "E-FD8 class (HOYA)",
      role: "Positive partner of the first G6 cemented pair.",
      cemented: "C6",
    },
    {
      id: 23,
      name: "L23",
      label: "Element L23",
      type: "Biconvex Positive",
      nd: 1.75211,
      vd: 25.05,
      focalLengthMm: 23.485885,
      glass: "FF8 (HOYA)",
      role: "Positive component of the second G6 cemented pair.",
      cemented: "C7",
    },
    {
      id: 24,
      name: "L24",
      label: "Element L24",
      type: "Biconcave Negative",
      nd: 1.59282,
      vd: 68.62,
      focalLengthMm: -32.461611,
      glass: "FCD515/FCD505 class (HOYA)",
      role: "ED-class negative partner of the second G6 cemented pair.",
      cemented: "C7",
    },
    {
      id: 25,
      name: "L25r",
      label: "Element L25r",
      type: "Aspherical Resin Layer",
      nd: 1.53610,
      vd: 41.21,
      focalLengthMm: -1533.057909,
      glass: "Unmatched (optical resin layer)",
      role: "Molded aspherical resin film on the L25 glass substrate.",
      cemented: "H1",
    },
    {
      id: 26,
      name: "L25g",
      label: "Element L25g",
      type: "Negative Meniscus Substrate",
      nd: 1.87070,
      vd: 40.73,
      focalLengthMm: -87.159026,
      glass: "TAFD32 (HOYA)",
      role: "Glass substrate of the physical L25 hybrid composite element.",
      cemented: "H1",
    },
  ],

  surfaces: [
    { label: "1", R: 172.3685, d: 10.0000, sd: 47.0, medium: 1 },
    { label: "2", R: -466.6312, d: 26.9019, sd: 47.0 },
    { label: "3", R: 187.3246, d: 9.2687, sd: 40.7, medium: 2 },
    { label: "4", R: -230.5965, d: 2.5000, sd: 40.7, medium: 3 },
    { label: "5", R: 246.0023, d: 3.0000, sd: 40.7, rimCutDepthMm: 3.09 },
    { label: "6", R: 190.2720, d: 6.2969, sd: 38.9, medium: 4 },
    { label: "7", R: -1072.1852, sd: 38.9 },
    { label: "8", R: 77.8587, d: 7.3231, sd: 25.3, medium: 5 },
    { label: "9", R: -142.2214, d: 1.5000, sd: 25.3, medium: 6 },
    { label: "10", R: 63.5272, d: 4.7685, sd: 25.3, rimCutDepthMm: 4.02 },
    { label: "11", R: -244.1937, d: 1.7000, sd: 20.5, medium: 7 },
    { label: "12", R: 104.9919, sd: 20.5 },
    { label: "13", R: -97.9818, d: 1.5000, sd: 22.0, medium: 8 },
    { label: "14", R: 194.4426, sd: 22.0 },
    { label: "15", R: 105.6778, d: 4.1057, sd: 21.6, medium: 9 },
    { label: "16", R: -659.0602, d: 0.2000, sd: 21.6 },
    { label: "17", R: 44.4203, d: 5.8251, sd: 21.2, medium: 10 },
    { label: "18", R: 334.8743, d: 0.2000, sd: 21.2 },
    { label: "19", R: 46.5822, d: 7.9673, sd: 20.1, medium: 11 },
    { label: "20", R: -114.8096, d: 1.5000, sd: 20.1, medium: 12 },
    { label: "21", R: 63.6089, d: 6.7379, sd: 20.1, rimCutDepthMm: 2.67 },
    { label: "STO", R: "flat", d: 2.5000 },
    { label: "23", R: 234.0486, d: 3.3421, sd: 16.75, medium: 13 },
    { label: "24", R: -102.1570, d: 0.6914, sd: 16.75 },
    { label: "25", R: 53.1148, d: 1.2000, sd: 14.0, medium: 14 },
    { label: "26", R: 19.4680, d: 8.3914, sd: 13.7, medium: 15 },
    { label: "27", R: -36.8410, d: 1.2000, sd: 13.4, medium: 16 },
    { label: "28", R: 1906.2293, d: 2.6088, sd: 13.4 },
    { label: "29", R: -119.1446, d: 2.9444, sd: 13.6, medium: 17 },
    { label: "30", R: -41.8259, d: 1.1000, sd: 13.6, medium: 18 },
    { label: "31", R: 73.0637, d: 2.2178, sd: 13.6 },
    { label: "32", R: 45.2983, d: 3.9688, sd: 14.2, medium: 19 },
    { label: "33", R: -174.4977, sd: 14.2 },
    { label: "34", R: 152.9104, d: 1.0000, sd: 11.8, medium: 20 },
    { label: "35", R: 34.1887, sd: 11.8, rimCutDepthMm: 2.03 },
    { label: "36", R: -37.7950, d: 1.1000, sd: 13.7, medium: 21 },
    { label: "37", R: 26.7942, d: 7.4286, sd: 13.7, medium: 22 },
    { label: "38", R: -28.1806, d: 0.7000, sd: 13.7 },
    { label: "39", R: 155.7716, d: 7.7609, sd: 14.8, medium: 23 },
    { label: "40", R: -19.4971, d: 1.2000, sd: 14.8, medium: 24 },
    { label: "41", R: 1515.7308, d: 4.4453, sd: 14.8 },
    {
      label: "42A",
      R: -30.8499,
      d: 0.2500,
      sd: 14.5,
      medium: 25,
      asphere: {
        K: 0,
        A4: 5.33455e-6,
        A6: 7.84308e-9,
        A8: -2.79958e-11,
        A10: 2.54947e-13,
        A12: -4.75745e-16,
        A14: 0,
      },
    },
    { label: "43", R: -32.1437, d: 1.5000, sd: 14.5, medium: 26 },
    { label: "44", R: -56.9736, sd: 14.5 },
  ],

  zoom: {
    // (moved from publishedStations) The close-focus row is source-tabulated.
    stations: [
      { focalLengthMm: 185.0086, nominalFNumber: 5.8014, label: "Wide", published: true, publishedFocus: [1] },
      { focalLengthMm: 350.0125, nominalFNumber: 6.165, published: true, publishedFocus: [1] },
      { focalLengthMm: 582.1636, nominalFNumber: 6.5296, label: "Tele", published: true, publishedFocus: [1] },
    ],
  },

  focus: {
    closeFocusM: 2.4,
    description:
      "PUBLISHED: G5 (L20) moves imageward to the complete 2.4 m patent state at each zoom position; " +
      "the marketed 1.3 m wide-end MFD is not reconstructed.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 2070.5448,
        distanceReference: "first-surface",
        source:
          "WO 2024/062958 A1, Example 2, Table 6, near wide/middle/tele columns, PDF p. 47 (printed p. 45): d(0) = 2070.5448 mm; D7 [7]=12.5172, D12 [12]=4.6966, D14 [14]=74.8686, D33 / FOCUS FRONT [33]=5.9374, D35 / FOCUS REAR [35]=28.7165, BF [44]=45.8745 mm. Table 5, PDF p. 45 (printed p. 43), lists 「物体面」 with d(0) immediately before surface 1. Paragraph 0140 (PDF p. 38) defines d as 「レンズ面の光軸上の間隔」.",
      },
      {
        zoomStation: 1,
        keyframe: 1,
        objectDistanceMm: 2070.5449,
        distanceReference: "first-surface",
        source:
          "WO 2024/062958 A1, Example 2, Table 6, near wide/middle/tele columns, PDF p. 47 (printed p. 45): d(0) = 2070.5449 mm; D7 [7]=39.4888, D12 [12]=5.6756, D14 [14]=33.7845, D33 / FOCUS FRONT [33]=15.8708, D35 / FOCUS REAR [35]=18.7832, BF [44]=59.0079 mm. Table 5, PDF p. 45 (printed p. 43), lists 「物体面」 with d(0) immediately before surface 1. Paragraph 0140 (PDF p. 38) defines d as 「レンズ面の光軸上の間隔」.",
      },
      {
        zoomStation: 2,
        keyframe: 1,
        objectDistanceMm: 2070.5446,
        distanceReference: "first-surface",
        source:
          "WO 2024/062958 A1, Example 2, Table 6, near wide/middle/tele columns, PDF p. 47 (printed p. 45): d(0) = 2070.5446 mm; D7 [7]=56.7686, D12 [12]=4.9219, D14 [14]=1.2, D33 / FOCUS FRONT [33]=27.4934, D35 / FOCUS REAR [35]=7.1606, BF [44]=75.0666 mm. Table 5, PDF p. 45 (printed p. 43), lists 「物体面」 with d(0) immediately before surface 1. Paragraph 0140 (PDF p. 38) defines d as 「レンズ面の光軸上の間隔」.",
      },
    ],
  },

  gaps: {
    "7": {
      label: "D7",
      values: [
        [12.5172, 12.5172],
        [39.4888, 39.4888],
        [56.7686, 56.7686],
      ],
    },
    "12": {
      label: "D12",
      values: [
        [4.6966, 4.6966],
        [5.6756, 5.6756],
        [4.9219, 4.9219],
      ],
    },
    "14": {
      label: "D14",
      values: [
        [74.8686, 74.8686],
        [33.7845, 33.7845],
        [1.2, 1.2],
      ],
    },
    "33": {
      label: "D33 / FOCUS FRONT",
      values: [
        [2.9989, 5.9374],
        [6.4865, 15.8708],
        [4.694, 27.4934],
      ],
    },
    "35": {
      label: "D35 / FOCUS REAR",
      values: [
        [31.655, 28.7165],
        [28.1675, 18.7832],
        [29.9599, 7.1606],
      ],
    },
    "44": {
      label: "BF",
      values: [
        [45.8745, 45.8745],
        [59.0079, 59.0079],
        [75.0666, 75.0666],
      ],
    },
  },

  aperture: { fStops: [5.6, 6.3, 8, 11, 16, 22, 32, 36], maxFNumber: 36, blades: 9 },

  sensorStack: {
    source: "airEquivalent",
    note: "The source expresses back focus as an air-equivalent distance. The model has no separate sensor plate.",
  },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "7" },
    { text: "G2", fromSurface: "8", toSurface: "12" },
    { text: "G3", fromSurface: "13", toSurface: "14" },
    { text: "G4", fromSurface: "15", toSurface: "33" },
    { text: "G5 FOCUS", fromSurface: "34", toSurface: "35" },
    { text: "G6", fromSurface: "36", toSurface: "44" },
  ],
  doublets: [
    { text: "C1", fromSurface: "3", toSurface: "5" },
    { text: "C2", fromSurface: "8", toSurface: "10" },
    { text: "C3", fromSurface: "19", toSurface: "21" },
    { text: "C4 TRIPLET", fromSurface: "25", toSurface: "28" },
    { text: "C5 VR", fromSurface: "29", toSurface: "31" },
    { text: "C6", fromSurface: "36", toSurface: "38" },
    { text: "C7", fromSurface: "39", toSurface: "41" },
    { text: "H1 HYBRID", fromSurface: "42A", toSurface: "44" },
  ],

  layout: { yScFill: 0.36 },
} satisfies LensDataV2Input;

export default LENS_DATA;
