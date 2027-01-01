import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP S55-36863 A, sole example, filed by Tamron on 7 September 1978.
 * The printed prescription gives f = 292.1 mm. The layout, cemented corrector
 * and front-group travel closely match the published sections of the 54B.
 *
 * Focusing moves L1–L4 toward the object. The rear pair, iris and film plane
 * stay fixed, with a 90.5 mm gap from the rear surface to the film. The D7
 * values of 37.20, 47.09 and 71.46 mm are printed. The last gap is listed at
 * 1420 mm and focuses at 1411.9 mm from the film plane using paraxial infinity
 * focus as the reference. Twenty intermediate gaps are calculated.
 *
 * The iris is not in the prescription. The patent's per-surface aberration
 * coefficients fix the chief ray and place it 30.0 mm ahead of surface 8. The
 * published focusing diagram shows it staying fixed. The iris radius gives f/5.6
 * at infinity. Fig. 4 is captioned f/3.6, but its curve is that of f/5.6.
 * Clear radii are measured on Fig. 3, corrected for its 6% vertical compression.
 * L1 is set just inside its drawn edge, which gives f/5.92 at 3790 mm, where
 * the patent prints f/5.9.
 */
const LENS_DATA = {
  schema: 2,
  key: "tamron-sp-300mm-f56-54b",
  maker: "Tamron",
  name: "TAMRON SP 300mm f/5.6 (54B)",
  subtitle: "JP S55-36863 A, sole example — Tamron / Yugi",
  visible: true,
  catalog: {
    lensMounts: [
      "canon-fd",
      "canon-fl",
      "contax-yashica",
      "exakta",
      "konica-ar",
      "m42",
      "minolta-sr",
      "nikon-f",
      "olympus-om",
      "pentax-k",
      "rollei-qbm",
    ],
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2,
    elementCount: 6,
    groupCount: 5,
    focalLengthMm: { marketing: 300, design: 292.1 },
    fNumber: { marketing: 5.6, design: 5.6 },
    closeFocusM: { marketing: 1.4 },
    specs: ["6 ELEMENTS / 5 GROUPS", "DESIGN f = 292.1 mm", "ALL SPHERICAL", "FRONT-GROUP FOCUSING"],
  },
  source: {
    patentNumber: "JP S55-36863 A",
    example: { label: "Sole example", id: null },
    patentYear: 1980,
    authors: ["Shigetaka Yugi"],
    assignees: ["Tamron Co., Ltd."],
    errata: [
      {
        status: "unresolved",
        note: "The printed close spacing of 71.46 mm focuses slightly nearer than the stated 1420 mm. The model uses the printed spacing.",
      },
    ],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "L1",
      type: "Biconvex Positive",
      nd: 1.58913,
      vd: 61.1,
      indexReference: "d",
      glass: "S-BAL35 (OHARA catalog equivalent)",
      focalLengthMm: 94.03,
      role: "Main positive component of the front group.",
    },
    {
      id: 2,
      name: "L2",
      label: "L2",
      type: "Biconcave Negative",
      nd: 1.76182,
      vd: 26.6,
      indexReference: "d",
      glass: "FD140 (HOYA catalog equivalent)",
      focalLengthMm: -137.7,
      role: "Balances the positive front element's chromatic power.",
    },
    {
      id: 3,
      name: "L3",
      label: "L3",
      type: "Negative Meniscus",
      nd: 1.6779,
      vd: 55.3,
      indexReference: "d",
      cemented: "C1",
      glass: "S-LAL12 (OHARA catalog equivalent)",
      focalLengthMm: -74.35,
      role: "Negative member of lens A. Its cemented face supplies the diverging power used to control spherical aberration during focusing.",
    },
    {
      id: 4,
      name: "L4",
      label: "L4",
      type: "Positive Meniscus",
      nd: 1.54072,
      vd: 47.2,
      indexReference: "d",
      cemented: "C1",
      glass: "S-TIL2 (OHARA catalog equivalent)",
      focalLengthMm: 66.67,
      role: "Positive member of lens A. It balances L3 so the doublet has weak positive power overall.",
    },
    {
      id: 5,
      name: "L5",
      label: "L5",
      type: "Biconvex Positive",
      nd: 1.60342,
      vd: 38,
      indexReference: "d",
      glass: "S-TIM5 (OHARA catalog equivalent)",
      focalLengthMm: 85.97,
      role: "Offsets part of L6's negative power in the fixed rear pair.",
    },
    {
      id: 6,
      name: "L6",
      label: "L6",
      type: "Biconcave Negative",
      nd: 1.713,
      vd: 53.9,
      indexReference: "d",
      glass: "S-LAL8 (OHARA catalog equivalent)",
      focalLengthMm: -50.59,
      role: "Supplies the negative power of the rear pair, shortening the lens for its focal length.",
    },
  ],
  surfaces: [
    { label: "1", R: 73.67, d: 8.5, sd: 26.1, medium: 1 },
    { label: "2", R: -213.8, d: 12, sd: 25.8 },
    { label: "3", R: -132.4, d: 2.5, sd: 22.7, rimExtensionSd: 25.2, medium: 2 },
    { label: "4", R: 509.3, d: 48.35, sd: 25.2 },
    { label: "5", R: 75.48, d: 1.5, sd: 18.1, medium: 3 },
    { label: "6", R: 29.98, d: 6, sd: 17.1, medium: 4 },
    { label: "7", R: 165.6, sd: 17.1 },
    { label: "STO", R: "flat", d: 30 },
    { label: "8", R: 80.81, d: 4, sd: 12, medium: 5 },
    { label: "9", R: -142.2, d: 2, sd: 12 },
    { label: "10", R: -143, d: 1.5, sd: 12, medium: 6 },
    { label: "11", R: 48.45, d: 90.5, sd: 12 },
  ],
  gaps: {
    "7": {
      label: "S7 to iris (D7 minus 30.0 mm)",
      values: [
        [
          7.2, 8.6483, 10.2418, 11.8411, 13.4464, 15.0574, 16.6744, 17.09, 18.7143, 20.3443, 21.9803, 23.622, 25.2696,
          26.9229, 28.5821, 30.2471, 31.918, 33.5947, 35.2772, 36.9656, 38.6599, 40.36, 41.46,
        ],
      ],
    },
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 90.500 mm air gap after surface 11 ends within 0.007 mm of paraxial focus.",
  },
  focus: {
    closeFocusM: 1.412,
    keyframes: [
      0, 0.0603722, 0.1242962, 0.186052, 0.2457192, 0.3033741, 0.3590897, 0.3730753, 0.4264528, 0.4780444, 0.5279135,
      0.5761209, 0.6227247, 0.6677809, 0.7113429, 0.7534622, 0.794188, 0.8335677, 0.8716468, 0.9084689, 0.9440759,
      0.9785081, 1,
    ],
    published: [7, 22],
    description:
      "PUBLISHED: The front group moves 34.26 mm toward the subject. The rear pair and iris stay fixed. The patent gives three spacings, with calculated positions between them. Distances are measured from the film plane.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 7,
        objectDistanceMm: 3790,
        distanceReference: "image-plane",
        source: "JP S55-36863 A, p. 339: object 3790 mm from the image plane, D7 = 47.09 mm.",
      },
      {
        zoomStation: 0,
        keyframe: 22,
        objectDistanceMm: 1420,
        distanceReference: "image-plane",
        source: "JP S55-36863 A, p. 339: object 1420 mm from the image plane, D7 = 71.46 mm.",
      },
    ],
  },
  aperture: { nominalFNumber: 5.6, fStops: [5.6, 8, 11, 16, 22, 32], maxFNumber: 32, blades: 8 },
  groups: [
    { text: "G1", fromSurface: "1", toSurface: "7" },
    { text: "G2", fromSurface: "8", toSurface: "11" },
  ],
  doublets: [{ text: "C1", fromSurface: "5", toSurface: "7" }],
  layout: { yScFill: 0.85 },
} satisfies LensDataV2Input;

export default LENS_DATA;
