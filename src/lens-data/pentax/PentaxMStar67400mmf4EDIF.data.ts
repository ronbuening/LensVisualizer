import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP S61-51117 A, Example 2, is a probable match for the PENTAX SMC M* 67 400mm f/4 ED [IF].
 * The nine separate elements, 2.8 m closest focus, field and length fit this lens more closely than
 * the other examples. A Pentax section drawing has yet to be found.
 * The patent's f = 100 prescription is scaled by four. Its printed back focus sets the image plane
 * at 141.888 mm past S18. The patent does not list the production lens's 67 mm rear filter.
 * The infinity and 2.8 m spacings are printed. Fifteen calculated positions connect them.
 * The clear radii follow Figs. 5 and 7. The patent does not show the iris. The model places it behind
 * the travel of the focusing group, and its radius is calculated for f/4.
 */
const LENS_DATA = {
  schema: 2,
  key: "pentax-smc-m-star-67-400mm-f4-ed-if",
  maker: "Pentax",
  name: "PENTAX SMC M* 67 400mm f/4 ED [IF]",
  subtitle: "JP S61-51117 A, Example 2 — Asahi Kogaku Kogyo / Maruyama",
  visible: true,
  catalog: {
    lensMounts: ["pentax-67"],
    imageFormat: "6x7",
    specs: ["9 ELEMENTS / 9 GROUPS", "ALL SPHERICAL", "2 ED ELEMENTS", "INNER FOCUS"],
    elementCount: 9,
    groupCount: 9,
    focalLengthMm: { marketing: 400, design: 400 },
    fNumber: { marketing: 4, design: 4 },
    closeFocusM: { marketing: 2.8 },
  },
  source: {
    patentNumber: "JP S61-51117 A",
    example: { label: "Example 2", id: "2" },
    patentYear: 1986,
    authors: ["Koichi Maruyama"],
    assignees: ["Asahi Kogaku Kogyo Co., Ltd."],
    sdSource: "figure-measured",
    errata: [
      {
        status: "unresolved",
        note: "The printed Abbe number of the fifth element, 60.1, is probably a misprint of about 61. No catalog glass with nd 1.58913 has 60.1, and the C, F and g curves in Figs. 6 and 8 fit a glass near 61. The file keeps the printed number and takes the dispersion curve from S-BAL35R.",
      },
    ],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.1,
      indexReference: "d",
      focalLengthMm: 386.8,
      glass: "S-FSL5 (OHARA)",
      role: "Shares the front group's positive power and protects the softer glass behind it.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      focalLengthMm: 231.2,
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent specifies anomalous dispersion and gives 1/θ = 0.812 for this glass.",
      role: "First anomalous-dispersion positive in the front group. It helps reduce secondary spectrum.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.72,
      vd: 50.3,
      indexReference: "d",
      focalLengthMm: -109.4,
      glass: "S-LAL10 (OHARA)",
      role: "Offsets the chromatic power of the three positives in the front group.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      focalLengthMm: 174.8,
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent specifies anomalous dispersion and gives 1/θ = 0.812 for this glass.",
      role: "Second anomalous-dispersion positive in the front group. It works with L2 to reduce secondary spectrum.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.58913,
      vd: 60.1,
      indexReference: "d",
      focalLengthMm: -211.4,
      glass: "S-BAL35R (OHARA) spectral proxy",
      role: "Provides the negative power of the moving focus group.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.68893,
      vd: 31.1,
      indexReference: "d",
      focalLengthMm: 477.4,
      glass: "PBM28 (OHARA, discontinued)",
      role: "Positive flint that limits the change in chromatic aberration as the focus group moves.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.7432,
      vd: 49.3,
      indexReference: "d",
      focalLengthMm: 164.0,
      glass: "S-LAM60 (OHARA)",
      role: "Positive element with its stronger curve toward the image. It supplies most of the rear group's converging power.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.56732,
      vd: 42.8,
      indexReference: "d",
      focalLengthMm: -90.7,
      glass: "S-TIL26 (OHARA)",
      role: "Symmetric negative element between the rear group's two positives.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Positive Meniscus",
      nd: 1.6935,
      vd: 50.8,
      indexReference: "d",
      focalLengthMm: 252.2,
      glass: "S-LAL58 (OHARA)",
      role: "Final positive meniscus in the fixed rear group, with its convex face toward the object.",
    },
  ],
  surfaces: [
    { label: "1", R: 206.44, d: 12.28, sd: 52, medium: 1 },
    { label: "2", R: -2132.52, d: 1.0, sd: 52 },
    { label: "3", R: 113.72, d: 16.04, sd: 50, medium: 2 },
    { label: "4", R: 10529.04, d: 1.84, sd: 50 },
    { label: "5", R: 7472.96, d: 8.32, sd: 49.2, medium: 3 },
    { label: "6", R: 77.888, d: 2.04, sd: 44.5, rimExtensionSd: 49.2 },
    { label: "7", R: 80.424, d: 16.64, sd: 44.5, medium: 4 },
    { label: "8", R: 1008.88, sd: 44.5 },
    { label: "9", R: -519.92, d: 5.6, sd: 37.5, medium: 5 },
    { label: "10", R: 164.4, d: 15.24, sd: 37.5 },
    { label: "11", R: 656.4, d: 6.6, sd: 36.5, medium: 6 },
    { label: "12", R: -656.4, sd: 35.2 },
    { label: "STO", R: "flat", d: 16 },
    { label: "13", R: 1117.04, d: 7.12, sd: 29.9, medium: 7 },
    { label: "14", R: -136.44, d: 26.56, sd: 29.9 },
    { label: "15", R: -103.652, d: 4.28, sd: 25.2, medium: 8 },
    { label: "16", R: 103.652, d: 18.36, sd: 25.2 },
    { label: "17", R: 124.24, d: 6.6, sd: 30, medium: 9 },
    { label: "18", R: 419.72, d: 141.888, sd: 30 },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane. The patent leaves room for a rear filter but does not list one.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 2.8,
    keyframes: [
      0, 0.0738866, 0.1459924, 0.2163861, 0.2851889, 0.3524072, 0.4181007, 0.4823011, 0.5450859, 0.6063931, 0.6663866,
      0.7250881, 0.7824004, 0.8385883, 0.893495, 0.9472023, 1,
    ],
    published: [16],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 16,
        objectDistanceMm: 2800,
        distanceReference: "image-plane",
        source:
          "JP S61-51117 A, Example 2, p. 5 table headed 被写体距離（像面より）, object distance from the image plane. The printed distance of 700 gives 2.800 m at the model scale.",
      },
    ],
    description:
      "The patent gives the spacings at infinity and 2.8 m. Between them, fifteen calculated positions move L5 and L6 together up to 43.416 mm toward the image. The front and rear groups stay fixed.",
  },
  gaps: {
    "8": {
      label: "G1–G2 (d8)",
      values: [
        [
          27.72, 30.171, 32.653, 35.167, 37.716, 40.299, 42.917, 45.57, 48.26, 50.983, 53.745, 56.546, 59.38, 62.259,
          65.174, 68.128, 71.136,
        ],
      ],
    },
    "12": {
      label: "G2–iris (part of d12)",
      values: [
        [
          50.48, 48.029, 45.547, 43.033, 40.484, 37.901, 35.283, 32.63, 29.94, 27.217, 24.455, 21.654, 18.82, 15.941,
          13.026, 10.072, 7.064,
        ],
      ],
    },
  },
  aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8, 11, 16, 22, 32, 45], maxFNumber: 45, blades: 9 },
  groups: [
    { text: "G1", fromSurface: "1", toSurface: "8" },
    { text: "G2 (focus)", fromSurface: "9", toSurface: "12" },
    { text: "G3", fromSurface: "13", toSurface: "18" },
  ],
  layout: { scFill: 0.55, yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
