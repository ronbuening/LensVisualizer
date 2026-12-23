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
 * Adaptall-2.com's section places the iris 31.7 mm ahead of surface 8, and
 * its focusing diagram shows the iris staying fixed. The iris radius gives
 * f/5.6 at infinity. Clear radii follow Fig. 3, with the two faces of L1
 * enlarged by 0.9 and 0.6 mm to pass the f/5.6 axial beam.
 */
const LENS_DATA = {
  schema: 2,
  key: "tamron-sp-300mm-f56-54b",
  maker: "Tamron",
  name: "TAMRON SP 300mm f/5.6 (54B)",
  subtitle: "JP S55-36863 A, sole example — Tamron / Yugi",
  visible: true,
  catalog: {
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
      glass: "S-BAL35 (OHARA)",
      focalLengthMm: 94.03,
      role: "Supplies most of the positive power of the front group.",
    },
    {
      id: 2,
      name: "L2",
      label: "L2",
      type: "Biconcave Negative",
      nd: 1.76182,
      vd: 26.6,
      indexReference: "d",
      glass: "S-TIH14 (OHARA)",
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
      glass: "S-LAL12 (OHARA)",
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
      glass: "S-TIL2 (OHARA)",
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
      glass: "S-TIM5 (OHARA)",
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
      glass: "S-LAL8 (OHARA)",
      focalLengthMm: -50.59,
      role: "Dominates the negative power of the rear pair, shortening the lens for its focal length.",
    },
  ],
  surfaces: [
    { label: "1", R: 73.67, d: 8.5, sd: 26.1, medium: 1 },
    { label: "2", R: -213.8, d: 12, sd: 25.8 },
    { label: "3", R: -132.4, d: 2.5, sd: 23.7, medium: 2 },
    { label: "4", R: 509.3, d: 48.35, sd: 23.7 },
    { label: "5", R: 75.48, d: 1.5, sd: 17.2, medium: 3 },
    { label: "6", R: 29.98, d: 6, sd: 16.5, medium: 4 },
    { label: "7", R: 165.6, sd: 16.5 },
    { label: "STO", R: "flat", d: 31.7 },
    { label: "8", R: 80.81, d: 4, sd: 11.3, medium: 5 },
    { label: "9", R: -142.2, d: 2, sd: 11.3 },
    { label: "10", R: -143, d: 1.5, sd: 11.3, medium: 6 },
    { label: "11", R: 48.45, d: 90.5, sd: 11.3 },
  ],
  gaps: {
    "7": {
      label: "S7 to iris (D7 minus 31.7 mm)",
      values: [
        [
          5.5, 6.9483, 8.5418, 10.1411, 11.7464, 13.3574, 14.9744, 15.39, 17.0143, 18.6443, 20.2803, 21.922, 23.5696,
          25.2229, 26.8821, 28.5471, 30.218, 31.8947, 33.5772, 35.2656, 36.9599, 38.66, 39.76,
        ],
      ],
    },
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
      "PUBLISHED. The front group moves 34.26 mm toward the subject. The rear pair and iris stay fixed. The patent gives three spacings, with calculated positions between them. Distances are measured from the film plane.",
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
