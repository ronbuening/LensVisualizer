import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 4,923,292 A, Example 2. Hirofumi Matsuo for Asahi Kogaku Kogyo. Printed millimeter scale, no scale factor.
 * A 50 mm f/2.8 macro lens of eight spherical elements in seven groups that focuses from infinity to life size.
 * Pentax's section of the smc PENTAX-FA Macro 50mm f/2.8 agrees with the spacings to 0.17 mm RMS.
 * Printed: radii, thicknesses, d-line indices and Abbe numbers; the space d11 and the back focus at infinity
 * (0.65 and 38.02 mm) and at life size (12.75 and 68.82 mm).
 * Focus: both groups move toward the object and d11 opens. The first and last of the 35 focus positions are printed.
 * The 33 between them are calculated: d11 opens in proportion to the travel of the rear group, which is an assumption,
 * and each position is in paraxial focus at its own distance. Between positions the image moves by at most 0.02 mm.
 * Iris: no position is printed. The patent places it about halfway along d6. Pentax's section of the later D FA Macro
 * 50mm f/2.8, whose front group has the same spacings, draws it 5.67 mm behind S6, and that position is used.
 * Its radius follows from f/2.8 at infinity and stays the same at every distance.
 * Clear radii: not printed. They are read from Fig. 4, where the rear faces of L1 and L3 and the front face of L4 end
 * in flat lands. S5 and S6 are 0.2 and 0.3 mm larger than drawn, so that the f/2.8 beam on the axis passes.
 * Glass: no names are printed. The dispersion curves are those of catalog glasses with the printed values; the one used
 * for L1 has an Abbe number 0.2 higher than printed. L4, L6 and L8 use glasses that Ohara has discontinued; for L4 and
 * L6 they follow the color curves of Figs. 5 and 6 better than the current ones.
 * Image circle: twice the image height of 21.64 mm printed in Fig. 6.
 */
const LENS_DATA = {
  schema: 2,
  key: "pentax-smc-fa-50mm-f28-macro",
  maker: "Pentax",
  name: "PENTAX SMC FA 50mm f/2.8 MACRO",
  subtitle: "US 4,923,292 A, Example 2 — Asahi Kogaku / Matsuo",
  visible: true,
  catalog: {
    lensMounts: ["pentax-k"],
    imageFormat: "135-full-frame",
    imageCircleMm: 43.28,
    specs: ["8 ELEMENTS / 7 GROUPS", "ALL SPHERICAL", "FLOATING FOCUS TO 1:1"],
    elementCount: 8,
    groupCount: 7,
    focalLengthMm: { marketing: 50, design: 50.01 },
    fNumber: { marketing: 2.8, design: 2.8 },
    closeFocusM: { marketing: 0.195 },
  },
  source: {
    patentNumber: "US 4,923,292 A",
    example: { label: "Example 2", id: "2" },
    patentYear: 1990,
    authors: ["Hirofumi Matsuo"],
    assignees: ["Asahi Kogaku Kogyo Co., Ltd."],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.62012,
      vd: 49.6,
      indexReference: "d",
      focalLengthMm: -87.47,
      glass: "K-SSK9 (SUMITA catalog equivalent; patent νd 49.6, catalog 49.8; production supplier unspecified)",
      role: "Weak front meniscus that lengthens the back focus.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.6968,
      vd: 55.5,
      indexReference: "d",
      focalLengthMm: 43.45,
      glass: "S-LAL14 (OHARA catalog equivalent; production supplier unspecified)",
      role: "Main positive element ahead of the iris, with nearly all its power on the front surface.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.5927,
      vd: 35.3,
      indexReference: "d",
      focalLengthMm: -121.58,
      glass: "S-FTM16 (OHARA catalog equivalent; production supplier unspecified)",
      role: "Weak meniscus curved around the iris; the patent limits its power and radii.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.69895,
      vd: 30.1,
      indexReference: "d",
      focalLengthMm: -16.78,
      glass: "PBM35 (OHARA catalog equivalent; production supplier unspecified)",
      cemented: "D1",
      role: "Dense-flint half of the cemented doublet behind the iris; the strongest negative element.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.6968,
      vd: 55.5,
      indexReference: "d",
      focalLengthMm: 22.81,
      glass: "S-LAL14 (OHARA catalog equivalent; production supplier unspecified)",
      cemented: "D1",
      role: "Lanthanum-crown half of the cemented doublet.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.79952,
      vd: 42.2,
      indexReference: "d",
      focalLengthMm: 40.11,
      glass: "LAH52 (OHARA catalog equivalent; production supplier unspecified)",
      role: "High-index positive element that closes the front group.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.6935,
      vd: 53.2,
      indexReference: "d",
      focalLengthMm: -69.18,
      glass: "S-LAL13 (OHARA catalog equivalent; production supplier unspecified)",
      role: "Negative element of the weak rear group.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.60323,
      vd: 42.3,
      indexReference: "d",
      focalLengthMm: 98.26,
      glass: "BAM25 (OHARA catalog equivalent; production supplier unspecified)",
      role: "Positive element of the rear group that offsets most of the power of L7.",
    },
  ],
  surfaces: [
    { label: "1", R: 61.748, d: 1.5, sd: 17, medium: 1 },
    { label: "2", R: 28.608, d: 14.34, sd: 15.3, rimExtensionSd: 17 },
    { label: "3", R: 26.525, d: 4.94, sd: 12.8, medium: 2 },
    { label: "4", R: 197.685, d: 7.57, sd: 12.8 },
    { label: "5", R: 18.425, d: 3.79, sd: 8.9, medium: 3 },
    { label: "6", R: 13.55, d: 5.67, sd: 7.7, rimExtensionSd: 8.9 },
    { label: "STO", R: "flat", d: 6.39 },
    { label: "7", R: -12.947, d: 1.3, sd: 7.2, rimExtensionSd: 9.8, medium: 4 },
    { label: "8", R: 129.576, d: 5.05, sd: 9.8, medium: 5 },
    { label: "9", R: -17.827, d: 0.05, sd: 9.8 },
    { label: "10", R: 67.312, d: 3.68, sd: 12, medium: 6 },
    { label: "11", R: -59.77, sd: 12 },
    { label: "12", R: 125.474, d: 1.3, sd: 13.2, medium: 7 },
    { label: "13", R: 34.56, d: 3.72, sd: 13.2 },
    { label: "14", R: 171.423, d: 3, sd: 13.5, medium: 8 },
    { label: "15", R: -90, sd: 13.5 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 38.020 mm air gap after surface 15 ends within 0.004 mm of paraxial focus.",
  },
  focus: {
    closeFocusM: 0.19461,
    keyframes: [
      0, 0.0971, 0.1807, 0.2571, 0.327, 0.3909, 0.4494, 0.503, 0.552, 0.5968, 0.6379, 0.6755, 0.7099, 0.7413, 0.77,
      0.7962, 0.8201, 0.8419, 0.8617, 0.8797, 0.896, 0.9107, 0.924, 0.9359, 0.9466, 0.9561, 0.9645, 0.9719, 0.9783,
      0.9838, 0.9885, 0.9925, 0.9957, 0.9982, 1,
    ],
    description:
      "Floating focus: both groups move toward the object and the space between them opens from 0.65 to 12.75 mm. The patent prints the infinity and life-size positions; the positions between them are calculated.",
    published: [34],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 34,
        objectDistanceMm: 50.75,
        distanceReference: "first-surface",
        sourceMagnification: "1:1",
        source:
          "US 4,923,292 A, Example 2 (col. 4, PDF p. 7): prints “d11 = 12.75 (for a life-size shot), fB = 68.82”, a magnification with no object distance. The object distance is solved from the prescription at that magnification.",
      },
    ],
  },
  gaps: {
    "11": {
      label: "D11",
      values: [
        [
          0.65, 0.9794, 1.2924, 1.6077, 1.9255, 2.2454, 2.5678, 2.893, 3.2201, 3.5492, 3.8814, 4.2161, 4.5534,
          4.8926, 5.2345, 5.5791, 5.9264, 6.277, 6.63, 6.9865, 7.3458, 7.7074, 8.0736, 8.4419, 8.8155, 9.1919,
          9.5717, 9.9565, 10.3424, 10.731, 11.1257, 11.5333, 11.9396, 12.3487, 12.75,
        ],
      ],
    },
    "15": {
      label: "BF",
      values: [
        [
          38.02, 38.8586, 39.6552, 40.4577, 41.2666, 42.081, 42.9017, 43.7294, 44.562, 45.3997, 46.2455, 47.0974,
          47.9558, 48.8193, 49.6897, 50.5668, 51.4509, 52.3434, 53.2419, 54.1492, 55.0637, 55.9842, 56.9165, 57.8538,
          58.805, 59.7631, 60.7299, 61.7092, 62.6915, 63.6808, 64.6854, 65.723, 66.7571, 67.7986, 68.82,
        ],
      ],
    },
  },
  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32 },
  groups: [
    { text: "G1 (+)", fromSurface: "1", toSurface: "11" },
    { text: "G2 (−)", fromSurface: "12", toSurface: "15" },
  ],
  doublets: [{ text: "D1", fromSurface: "7", toSurface: "9" }],
  layout: { scFill: 0.5, yScFill: 0.35 },
} satisfies LensDataV2Input;

export default LENS_DATA;
