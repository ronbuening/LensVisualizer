import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — VOIGTLÄNDER NOKTON 60mm f/0.95                                ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║ Source: JP 2021-076740 A, Example 2 (Cosina Co., Ltd.).                    ║
 * ║ Production correlation: Voigtländer NOKTON 60mm F0.95 for Micro Four      ║
 * ║ Thirds. The patent prescription is retained without uniform scaling.       ║
 * ║ 11 elements / 8 air-spaced groups / all-spherical.                         ║
 * ║                                                                            ║
 * ║ Focus status: PUBLISHED. G1+G2 move together; the stop and G3 move as a    ║
 * ║ second unit. Infinity, 0.10×, and 0.20× are exact focus keyframes.         ║
 * ║ The production 0.25×/0.34 m endpoint is not reconstructed.                 ║
 * ║                                                                            ║
 * ║ Source corrections carried forward:                                       ║
 * ║ - Table 2 ZD0 at 0.00× is modeled as Infinity, not the printed 0.10.       ║
 * ║ - The Jb pair is negative L10 followed by positive L9, per ¶0072, Fig. 5,  ║
 * ║   and the numerical prescription; ¶0073 reverses those labels.             ║
 * ║ - The repeated 586.56 nm d-line label is treated as a typo for the         ║
 * ║   standard 587.56 nm d line.                                               ║
 * ║                                                                            ║
 * ║ Sensor plate: patent surfaces 21–22 (4.20 mm, nd 1.51680, νd 64.20; the    ║
 * ║ image lies on surface 22, d22 = 0.00) are modeled in `rearPlates`          ║
 * ║ (traced, not drawn). Surface 20 keeps the printed ZD20 gap to the plate.   ║
 * ║                                                                            ║
 * ║ Semi-diameters: the patent publishes none. Values were derived from the    ║
 * ║ original inferred f/0.93 stop, exact                                       ║
 * ║ spherical ray envelopes at all three published focus states, the 11.15 mm  ║
 * ║ image height, the default 0.60 field bundle, and the official Cosina       ║
 * ║ optical section. They were then checked for edge thickness, actual rim     ║
 * ║ slope, cross-gap intrusion, off-axis containment, and render-trim          ║
 * ║ precursors. The stop radius is derived from the design f-number.           ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "voigtlander-nokton-60mm-f095-mft",
  maker: "Voigtländer",
  name: "VOIGTLÄNDER NOKTON 60mm f/0.95",
  subtitle: "JP 2021-076740 A Example 2 — Cosina production match",

  catalog: {
    lensMounts: ["micro-four-thirds"],
    imageFormat: "four-thirds",
    specs: [
      "11 ELEMENTS / 8 GROUPS",
      "EFL 58.145 mm MODEL / 58.15 mm PATENT",
      "60 mm / f/0.95 MARKETED",
      "F/0.93 / 2ω = 21.58° PATENT",
      "21.5° MARKETED AOV",
      "2 APD ELEMENTS (MANUFACTURER-MARKED)",
      "ALL-SPHERICAL",
    ],
    elementCount: 11,
    groupCount: 8,
    focalLengthMm: { marketing: 60, design: 58.145372162408336 },
    fNumber: { marketing: 0.95, design: 0.93 },
    closeFocusM: { marketing: 0.34 },
  },

  source: {
    patentNumber: "JP 2021-076740 A",
    example: { label: "Example 2", id: "2" },
    patentYear: 2021,
    authors: ["Yasuyuki Sugano", "Hirokazu Shimada"],
    assignees: ["Cosina Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconcave Negative",
      nd: 1.65568,
      vd: 33.69,
      focalLengthMm: -237.81447486844792,
      glass: "Unmatched (656337 medium-flint class)",
      apd: false,
      role: "Front negative field-expanding element in group 101.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.49873,
      vd: 81.17,
      focalLengthMm: 159.9696526102727,
      glass: "FCD1 (HOYA optical equivalent; patent vendor unspecified)",
      apd: "inferred",
      apdNote: "Official Cosina production diagram marks this element as APD; line indices and dPgF are unpublished.",
      role: "Low-dispersion positive collector in group 101.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.85167,
      vd: 42.76,
      focalLengthMm: 116.23647409032617,
      glass: "Unmatched (852428 high-index lanthanum-crown class)",
      apd: false,
      role: "High-index positive meniscus completing group 101.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.76994,
      vd: 49.7,
      focalLengthMm: 192.71062345302175,
      glass: "MC-TAF101-100 (HOYA optical equivalent; patent vendor unspecified)",
      apd: false,
      role: "Front positive meniscus of group 102.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Near-Plano-Convex Positive",
      nd: 1.57774,
      vd: 67.11,
      focalLengthMm: 59.268908647951875,
      glass: "Unmatched (578671 low-dispersion crown class)",
      apd: false,
      role: "Strong positive member of the cemented Jc pair.",
      cemented: "Jc",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.80639,
      vd: 33.35,
      focalLengthMm: -24.405977026562446,
      glass: "NBFD15 (HOYA optical equivalent; patent vendor unspecified)",
      apd: false,
      role: "Strong negative stop-facing member of Jc; the Jc cemented net power is negative.",
      cemented: "Jc",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Near-Plano-Concave Negative",
      nd: 1.66172,
      vd: 33.13,
      focalLengthMm: -37.142837939473296,
      glass: "Unmatched (662331 APD flint; maker-marked, line data unpublished)",
      apd: "inferred",
      apdNote: "Official Cosina production diagram marks this element as APD; line indices and dPgF are unpublished.",
      role: "Stop-facing negative member of the cemented Ja pair.",
      cemented: "Ja",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Near-Plano-Convex Positive",
      nd: 1.87648,
      vd: 36.27,
      focalLengthMm: 37.57325360334434,
      glass: "Unmatched (876363 high-index lanthanum-flint class)",
      apd: false,
      role: "High-index positive member of Ja; the cemented pair has weak positive net power.",
      cemented: "Ja",
    },
    {
      id: 9,
      name: "L10",
      label: "Element 9 (patent L10)",
      type: "Biconcave Negative",
      nd: 1.75449,
      vd: 27.15,
      focalLengthMm: -31.808362243941453,
      glass: "E-FD4 (HOYA optical equivalent; patent vendor unspecified)",
      apd: false,
      role: "Negative member of Jb; the patent prose at ¶0073 reverses the L9/L10 names.",
      cemented: "Jb",
    },
    {
      id: 10,
      name: "L9",
      label: "Element 10 (patent L9)",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 40.8,
      focalLengthMm: 24.860892694690783,
      glass: "S-LAH58 (OHARA optical equivalent; patent vendor unspecified)",
      apd: false,
      role: "Strong positive member of Jb; the cemented pair has positive net power.",
      cemented: "Jb",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Positive Meniscus",
      nd: 1.883,
      vd: 40.8,
      focalLengthMm: 83.85475560619624,
      glass: "S-LAH58 (OHARA optical equivalent; patent vendor unspecified)",
      apd: false,
      role: "Rear positive meniscus and final powered element.",
    },
  ],

  surfaces: [
    { label: "1", R: -300, d: 2.3, sd: 33.5, medium: 1 },
    { label: "2", R: 325.683, d: 0.2, sd: 33.5 },
    { label: "3", R: 102.782, d: 8.23, sd: 34, medium: 2 },
    { label: "4", R: -347.022, d: 0.2, sd: 34 },
    { label: "5", R: 71.685, d: 6.64, sd: 33, medium: 3 },
    { label: "6", R: 248.777, d: 1.3, sd: 33 },
    { label: "7", R: 54.42, d: 4.79, sd: 30, medium: 4 },
    { label: "8", R: 82.65, d: 0.2, sd: 29.5 },
    { label: "9", R: 34.433, d: 15.23, sd: 25.5, medium: 5 },
    { label: "10", R: -5173.765, d: 3, sd: 25.5, medium: 6 },
    { label: "11", R: 19.761, sd: 16 },
    { label: "STO", R: "flat", d: 6.37 },
    { label: "13", R: -24.711, d: 2.5, sd: 15.5, medium: 7 },
    { label: "14", R: 4756.197, d: 6.7, sd: 17, medium: 8 },
    { label: "15", R: -33.14, d: 0.2, sd: 17.4 },
    { label: "16", R: -143.488, d: 2, sd: 17.5, medium: 9 },
    { label: "17", R: 28.992, d: 7.68, sd: 17.5, medium: 10 },
    { label: "18", R: -79.175, d: 0.2, sd: 17 },
    { label: "19", R: 37.592, d: 3.52, sd: 15.8, medium: 11 },
    { label: "20", R: 73.007, sd: 15.4 },
  ],

  focus: {
    closeFocusM: 0.424,
    keyframes: [0, 0.4792059482960617, 1],
    description:
      "PUBLISHED two-unit floating focus: G1+G2 move together while STO+G3 move independently. The infinity, 0.10×, and 0.20× patent rows are exact focus keyframes. The 0.20× row focuses at 0.424 m object to image; the 0.34 m manufacturer product specification is kept as catalog metadata, and no 0.25× internal state is reconstructed.",
    // (moved from publishedStations) Every focus keyframe is a source row.
    published: [1, 2],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 600,
        distanceReference: "first-surface",
        source:
          "JP 2021-076740 A, Example 2, Table 2, フォーカス可変間隔, 撮影倍率 0.10 column (PDF p. 19): ZD 0=600.00 mm is the object-to-first-surface gap (Table 2, OBJ row, PDF p. 19); ZD11=14.29 mm, ZD20=20.05 mm.",
      },
      {
        zoomStation: 0,
        keyframe: 2,
        objectDistanceMm: 300,
        distanceReference: "first-surface",
        source:
          "JP 2021-076740 A, Example 2, Table 2, フォーカス可変間隔, 撮影倍率 0.20 column (PDF p. 19): ZD 0=300.00 mm is the object-to-first-surface gap (Table 2, OBJ row, PDF p. 19); ZD11=22.74 mm, ZD20=25.44 mm.",
      },
    ],
  },

  gaps: {
    "11": { label: "ZD11", values: [[8.1, 14.29, 22.74]] },
    "20": { label: "ZD20", values: [[15.44, 20.05, 25.44]] },
  },

  aperture: { nominalFNumber: 0.93, fStops: [0.95, 1.4, 2, 2.8, 4, 5.6, 8, 11, 16], blades: 10 },

  /* ── Sensor plate (patent surfaces 21–22): traced, not drawn ── */
  rearPlates: [
    {
      thicknessMm: 4.2,
      nd: 1.5168,
      vd: 64.2,
      glass: "BSC7",
      gapAfterMm: 0,
      source: "JP 2021-076740 A, Example 2 Table 2 surfaces 21–22 (d22 = 0.00 to IMG)",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent gives one plate as the optically equivalent total thickness of the faceplate, infrared-cut filter and low-pass filter ahead of the image sensor.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "G1 (101)", fromSurface: "1", toSurface: "6" },
    { text: "G2 (102)", fromSurface: "7", toSurface: "11" },
    { text: "G3 (103)", fromSurface: "13", toSurface: "20" },
  ],
  doublets: [
    { text: "Jc", fromSurface: "9", toSurface: "11" },
    { text: "Ja", fromSurface: "13", toSurface: "15" },
    { text: "Jb", fromSurface: "16", toSurface: "18" },
  ],

  layout: { yScFill: 0.72 },
} satisfies LensDataV2Input;

export default LENS_DATA;
