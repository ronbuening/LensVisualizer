import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — PANASONIC LUMIX S PRO 70-200mm f/4 O.I.S.                            ║
 * ╠══════════════════════════════════════════════════════════════════════════════════════╣
 * ║  Patent source: JP 2020-086133 A, Numerical Example 6 (Sigma Corporation).         ║
 * ║  Product correlation: strong inference, not an explicit statement in the patent.   ║
 * ║  Native-scale model: 23 elements / 17 air-spaced groups / 7 functional groups.     ║
 * ║  One aspherical surface: source surface 40, labeled 40A below.                      ║
 * ║                                                                                      ║
 * ║  Focus status: PUBLISHED. The file encodes the patent's infinity and 1.000 m        ║
 * ║  object-to-image states. G6 (L13-L14) moves objectward by 2.6344, 6.2169, and       ║
 * ║  16.7858 mm at wide, middle, and tele. The marketed 0.92 m state is not rebuilt.    ║
 * ║                                                                                      ║
 * ║  Internal zoom: source first-surface-to-image track is fixed at 193.72 mm. G1, G5,  ║
 * ║  and G7 are fixed; G2 is the principal variator; G3 and STO move together. G3, G4, ║
 * ║  and G6 reverse direction between the middle and tele positions.                    ║
 * ║  Zoom-only gaps: 5, 12, STO (source d15), 18. Zoom + focus gaps: 22, 25, and 41.   ║
 * ║                                                                                      ║
 * ║  Source correction: the close-focus table prints d16; geometry and repeated values  ║
 * ║  establish that this is d15, represented by the STO key.                            ║
 * ║                                                                                      ║
 * ║  Rear filter F (source surfaces 42-43: 2.1074 mm, nd 1.51680, vd 64.17) is           ║
 * ║  modeled in `rearPlates` (traced, not drawn). Wide-infinity BF 0.3481 mm is the      ║
 * ║  fixed plate-to-image gap; the printed BF excess at other states (up to +0.0023      ║
 * ║  mm) is carried in gap 41 = 30.3551 + (BF - 0.3481).                                 ║
 * ║                                                                                      ║
 * ║  Semi-diameters: inferred from reduced-angle axial and full-field bundles in all    ║
 * ║  six published states, checked against Figure 66, then constrained by positive edge ║
 * ║  thickness, actual rim slope, conic validity, cross-gap clearance, and first-clip   ║
 * ║  location. gapSagFrac 0.93 is required only by the 0.6288 mm G5 inter-element gap;  ║
 * ║  the modeled shared rim band retains 0.0468 mm physical clearance.                  ║
 * ║                                                                                      ║
 * ║  Glass labels use six-digit nd/vd codes because the patent names no vendor.         ║
 * ║  nC, nF, ng, and dPgF are not authored: the patent does not publish them and the    ║
 * ║  code coordinates do not establish a unique vendor dispersion curve.               ║
 * ╚══════════════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "panasonic-lumix-s-pro-70-200-f4-ois",
  maker: "Panasonic",
  name: "PANASONIC LUMIX S PRO 70-200mm f/4 O.I.S.",
  subtitle: "JP 2020-086133 A, Numerical Example 6 — strong inferred S-R70200 match",

  catalog: {
    lensMounts: ["l-mount"],
    imageFormat: "135-full-frame",
    specs: [
      "23 ELEMENTS / 17 GROUPS",
      "DESIGN f = 72.50-193.95 mm",
      "MODELED F/4.11-4.15",
      "2ω = 33.12°-12.34°",
      "1 ASPHERICAL SURFACE",
      "PUBLISHED 1.000 m FOCUS STATE",
    ],
    elementCount: 23,
    groupCount: 17,
    focalLengthMm: { marketing: [70, 200], design: [72.501598, 193.954168] },
    fNumber: { marketing: 4 },
  },

  source: {
    patentNumber: "JP 2020-086133 A",
    example: { label: "Numerical Example 6", id: "6" },
    patentYear: 2020,
    authors: ["Ryosuke Sato", "Takehisa Koyama"],
    assignees: ["Sigma Corporation"],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus, convex to object",
      nd: 1.7552,
      vd: 27.53,
      focalLengthMm: -288.336339,
      glass: "755275 — vendor unresolved",
      role: "Front negative component of fixed positive group G1.",
      cemented: "D1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 122.288958,
      glass: "497816 — vendor unresolved",
      role: "Positive partner of the front cemented pair in G1.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus, convex to object",
      nd: 1.437,
      vd: 95.1,
      focalLengthMm: 213.861998,
      glass: "437951 — vendor unresolved",
      role: "Low-dispersion positive meniscus completing fixed group G1.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus, convex to object",
      nd: 1.8061,
      vd: 33.27,
      focalLengthMm: -84.386055,
      glass: "806333 — vendor unresolved",
      role: "G2a negative variator singlet.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.48749,
      vd: 70.44,
      focalLengthMm: -46.180983,
      glass: "487704 — vendor unresolved",
      role: "Negative front component of G2b.",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus, convex to object",
      nd: 1.84666,
      vd: 23.78,
      focalLengthMm: 48.149391,
      glass: "847238 — vendor unresolved",
      role: "Positive cemented partner within negative subgroup G2b.",
      cemented: "D2",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Negative Meniscus, concave to object",
      nd: 1.7725,
      vd: 49.62,
      focalLengthMm: -69.183504,
      glass: "773496 — vendor unresolved",
      role: "Rear negative singlet of G2b.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.8045,
      vd: 39.64,
      focalLengthMm: 92.071445,
      glass: "805396 — vendor unresolved",
      role: "Positive G3 compensator moving with the aperture stop.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Negative Meniscus, convex to object",
      nd: 2.001,
      vd: 29.13,
      focalLengthMm: -72.869426,
      glass: "001291 — vendor unresolved",
      role: "Negative front component of positive group G4.",
      cemented: "D3",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.59282,
      vd: 68.62,
      focalLengthMm: 38.425457,
      glass: "593686 — vendor unresolved",
      role: "Positive partner producing the net positive power of G4.",
      cemented: "D3",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Positive Meniscus, convex to object",
      nd: 1.91082,
      vd: 35.25,
      focalLengthMm: 92.489013,
      glass: "911353 — vendor unresolved",
      role: "Positive component in fixed negative relay group G5.",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Biconcave Negative",
      nd: 1.8,
      vd: 29.84,
      focalLengthMm: -62.488074,
      glass: "800298 — vendor unresolved",
      role: "Negative component establishing the net negative power of G5.",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.44,
      focalLengthMm: 51.109916,
      glass: "487704 — vendor unresolved",
      role: "Positive front component of the translating G6 focus group.",
      cemented: "D4",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Negative Meniscus, concave to object",
      nd: 1.69895,
      vd: 30.05,
      focalLengthMm: -130.446405,
      glass: "699301 — vendor unresolved",
      role: "Negative cemented partner in positive focus group G6.",
      cemented: "D4",
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Positive Meniscus, concave to object",
      nd: 1.84666,
      vd: 23.78,
      focalLengthMm: 50.236389,
      glass: "847238 — vendor unresolved",
      role: "Positive front component of negative image-stabilizing subgroup G7a.",
      cemented: "D5",
    },
    {
      id: 16,
      name: "L16",
      label: "Element 16",
      type: "Biconcave Negative",
      nd: 1.59349,
      vd: 67,
      focalLengthMm: -28.039852,
      glass: "593670 — vendor unresolved",
      role: "Negative cemented partner in the transversely moving G7a subgroup.",
      cemented: "D5",
    },
    {
      id: 17,
      name: "L17",
      label: "Element 17",
      type: "Biconcave Negative",
      nd: 1.801,
      vd: 34.97,
      focalLengthMm: -60.599174,
      glass: "801350 — vendor unresolved",
      role: "Rear negative singlet completing OIS subgroup G7a.",
    },
    {
      id: 18,
      name: "L18",
      label: "Element 18",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 36.608793,
      glass: "497816 — vendor unresolved",
      role: "Low-dispersion positive entrance element of G7b.",
    },
    {
      id: 19,
      name: "L19",
      label: "Element 19",
      type: "Biconvex Positive",
      nd: 1.69895,
      vd: 30.05,
      focalLengthMm: 26.268966,
      glass: "699301 — vendor unresolved",
      role: "Positive front component of the central G7b cemented pair.",
      cemented: "D6",
    },
    {
      id: 20,
      name: "L20",
      label: "Element 20",
      type: "Negative Meniscus, concave to object",
      nd: 1.84666,
      vd: 23.78,
      focalLengthMm: -45.897638,
      glass: "847238 — vendor unresolved",
      role: "Negative cemented partner in G7b.",
      cemented: "D6",
    },
    {
      id: 21,
      name: "L21",
      label: "Element 21",
      type: "Biconcave Negative",
      nd: 1.72916,
      vd: 54.67,
      focalLengthMm: -72.201483,
      glass: "729547 — vendor unresolved",
      role: "Negative correction element in G7b.",
    },
    {
      id: 22,
      name: "L22",
      label: "Element 22",
      type: "Negative Meniscus, concave to object",
      nd: 1.83481,
      vd: 42.72,
      focalLengthMm: -32.012512,
      glass: "835427 — vendor unresolved",
      role: "Strong negative meniscus preceding the final aspherical element.",
    },
    {
      id: 23,
      name: "L23",
      label: "Element 23",
      type: "Positive Meniscus (1× Asph), convex to object",
      nd: 1.58913,
      vd: 61.25,
      focalLengthMm: 66.845521,
      glass: "589613 — vendor unresolved",
      role: "Final positive meniscus and sole aspherical correction element.",
    },
  ],

  /* ── Surface prescription ── */
  surfaces: [
    { label: "1", R: 110.8869, d: 1.7013, sd: 34, medium: 1 },
    { label: "2", R: 72.9872, d: 10.5583, sd: 34, medium: 2 },
    { label: "3", R: -345.871, d: 0.1501, sd: 34 },
    { label: "4", R: 59.1964, d: 6.405, sd: 32, medium: 3 },
    { label: "5", R: 156.1623, sd: 32 },
    { label: "6", R: 40.1615, d: 0.9007, sd: 21.5, medium: 4 },
    { label: "7", R: 24.9996, d: 11.3089, sd: 21.5 },
    { label: "8", R: -148.116, d: 0.9007, sd: 16.4, medium: 5 },
    { label: "9", R: 26.6008, d: 4.0532, sd: 16.4, medium: 6 },
    { label: "10", R: 71.2058, d: 3.3026, sd: 16.4 },
    { label: "11", R: -49.5188, d: 0.9007, sd: 13, medium: 7 },
    { label: "12", R: -679.5324, sd: 13 },
    { label: "13", R: 224.676, d: 2.3518, sd: 13.1, medium: 8 },
    { label: "14", R: -109.9862, d: 1.0008, sd: 13.1 },
    { label: "STO", R: "flat" },
    { label: "16", R: 39.7929, d: 0.9007, sd: 13.9, medium: 9 },
    { label: "17", R: 25.4554, d: 5.104, sd: 13.9, medium: 10 },
    { label: "18", R: -200.5164, sd: 13.9 },
    { label: "19", R: 66.9425, d: 1.9938, sd: 13.0, medium: 11 },
    { label: "20", R: 321.3737, d: 0.6288, sd: 11.8 },
    { label: "21", R: -180.7817, d: 0.9007, sd: 11.6, medium: 12 },
    { label: "22", R: 69.2506, sd: 13.0 },
    { label: "23", R: 70.2323, d: 5.4543, sd: 15.5, medium: 13 },
    { label: "24", R: -37.6316, d: 0.8006, sd: 15.5, medium: 14 },
    { label: "25", R: -64.6406, sd: 15.5 },
    { label: "26", R: -386.1025, d: 2.8022, sd: 14.3, medium: 15 },
    { label: "27", R: -38.4401, d: 0.8006, sd: 14.3, medium: 16 },
    { label: "28", R: 29.5732, d: 2.9623, sd: 14.3 },
    { label: "29", R: -131.0627, d: 0.8006, sd: 11.1, medium: 17 },
    { label: "30", R: 77.3006, d: 1.4411, sd: 12.0 },
    { label: "31", R: 35.1776, d: 7.0555, sd: 14.8, medium: 18 },
    { label: "32", R: -35.1776, d: 0.1501, sd: 14.8 },
    { label: "33", R: 192.8511, d: 7.5559, sd: 14.7, medium: 19 },
    { label: "34", R: -19.9656, d: 0.9007, sd: 14.7, medium: 20 },
    { label: "35", R: -41.9128, d: 0.1501, sd: 14.7 },
    { label: "36", R: -68.4736, d: 0.9007, sd: 14.5, medium: 21 },
    { label: "37", R: 229.0294, d: 6.0247, sd: 14.5 },
    { label: "38", R: -24.1789, d: 0.9007, sd: 14.5, medium: 22 },
    { label: "39", R: -258.1522, d: 0.1501, sd: 14.5 },
    {
      label: "40A",
      R: 33.5263,
      d: 4.9539,
      sd: 16.7,
      medium: 23,
      asphere: { K: 0, A4: -1.1205e-5, A6: 2.28367e-8, A8: -6.93799e-11, A10: 9.63136e-14, A12: 0, A14: 0 },
    },
    { label: "41", R: 213.167, sd: 16.7 }, // gap to filter F
  ],

  zoom: {
    // (moved from publishedStations) The close-focus row is source-tabulated.
    stations: [
      { focalLengthMm: 72.5, nominalFNumber: 4.15, label: "Wide", published: true, publishedFocus: [1] },
      { focalLengthMm: 117.6, nominalFNumber: 4.11, published: true, publishedFocus: [1] },
      { focalLengthMm: 193.95, nominalFNumber: 4.14, label: "Tele", published: true, publishedFocus: [1] },
    ],
    apertureModel: "fixed-iris",
    step: 0.004,
  },

  focus: {
    closeFocusM: 1,
    description:
      "PUBLISHED: G6 (L13-L14) translates objectward between infinity and the patent's 1.000 m object-to-image state; travel is 2.6344 / 6.2169 / 16.7858 mm at wide / middle / tele. The marketed 0.92 m state is not reconstructed.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 806.2799,
        distanceReference: "first-surface",
        source:
          "JP 2020-086133 A, Numerical Example 6, 可変間隔データ second block, 広角 column: d0 806.2799 mm; d5=0.7606, d12=33.3561, d16 [source label]=3.8230, d18=3.9631, d22=16.5109, d25=5.6367, BF=0.3482 mm (authored gap 41=30.3552 mm). PDF p. 28: \"単位：mm\" and surface table \"物面 ∞ ∞\" immediately before surface 1; PDF p. 30 variable-spacing table names the object-side interval d0.",
      },
      {
        zoomStation: 1,
        keyframe: 1,
        objectDistanceMm: 806.2795,
        distanceReference: "first-surface",
        source:
          "JP 2020-086133 A, Numerical Example 6, 可変間隔データ second block, 中間 column: d0 806.2795 mm; d5=20.4344, d12=17.9581, d16 [source label]=1.5039, d18=2.0064, d22=8.8545, d25=13.2914, BF=0.3504 mm (authored gap 41=30.3574 mm). PDF p. 28: \"単位：mm\" and surface table \"物面 ∞ ∞\" immediately before surface 1; PDF p. 30 variable-spacing table names the object-side interval d0.",
      },
      {
        zoomStation: 2,
        keyframe: 1,
        objectDistanceMm: 806.2793,
        distanceReference: "first-surface",
        source:
          "JP 2020-086133 A, Numerical Example 6, 可変間隔データ second block, 望遠 column: d0 806.2793 mm; d5=35.3177, d12=1.2210, d16 [source label]=1.5012, d18=3.8630, d22=2.3153, d25=19.8325, BF=0.3486 mm (authored gap 41=30.3556 mm). PDF p. 28: \"単位：mm\" and surface table \"物面 ∞ ∞\" immediately before surface 1; PDF p. 30 variable-spacing table names the object-side interval d0.",
      },
    ],
  },

  gaps: {
    "5": {
      label: "D5",
      values: [
        [0.7606, 0.7606],
        [20.4344, 20.4344],
        [35.3177, 35.3177],
      ],
    },
    "12": {
      label: "D12",
      values: [
        [33.3561, 33.3561],
        [17.9581, 17.9581],
        [1.221, 1.221],
      ],
    },
    STO: {
      label: "D15",
      values: [
        [3.823, 3.823],
        [1.5039, 1.5039],
        [1.5012, 1.5012],
      ],
    },
    "18": {
      label: "D18",
      values: [
        [3.9631, 3.9631],
        [2.0064, 2.0064],
        [3.863, 3.863],
      ],
    },
    "22": {
      label: "D22",
      values: [
        [19.1453, 16.5109],
        [15.0714, 8.8545],
        [19.1011, 2.3153],
      ],
    },
    "25": {
      label: "D25",
      values: [
        [3.0024, 5.6367],
        [7.0744, 13.2914],
        [3.0468, 19.8325],
      ],
    },
    "41": {
      label: "D41",
      values: [
        [30.3551, 30.3552],
        [30.3574, 30.3574],
        [30.3555, 30.3556],
      ],
    },
  },

  aperture: { fStops: [4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 9 },

  /* ── Filter F (patent surfaces 42–43): traced, not drawn ── */
  rearPlates: [
    {
      label: "F",
      thicknessMm: 2.1074,
      nd: 1.5168,
      vd: 64.17,
      glass: "N-BK7",
      gapAfterMm: 0.3481,
      source: "JP 2020-086133 A, Numerical Example 6 surfaces 42–43",
      identity: {
        role: "opticalFilter",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent's reference signs call F a filter ahead of the image plane without saying whose it is. It stands 0.348 mm ahead of the image, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "5" },
    { text: "G2", fromSurface: "6", toSurface: "12" },
    { text: "G3", fromSurface: "13", toSurface: "14" },
    { text: "G4", fromSurface: "16", toSurface: "18" },
    { text: "G5", fromSurface: "19", toSurface: "22" },
    { text: "G6", fromSurface: "23", toSurface: "25" },
    { text: "G7", fromSurface: "26", toSurface: "41" },
  ],
  doublets: [
    { text: "D1", fromSurface: "1", toSurface: "3" },
    { text: "D2", fromSurface: "8", toSurface: "10" },
    { text: "D3", fromSurface: "16", toSurface: "18" },
    { text: "D4", fromSurface: "23", toSurface: "25" },
    { text: "D5", fromSurface: "26", toSurface: "28" },
    { text: "D6", fromSurface: "33", toSurface: "35" },
  ],

  layout: { yScFill: 0.44 },

  checks: { gapSagFrac: 0.93 },
} satisfies LensDataV2Input;

export default LENS_DATA;
