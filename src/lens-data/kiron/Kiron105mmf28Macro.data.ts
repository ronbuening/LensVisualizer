import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — KIRON 105mm f/2.8 Macro 1:1                              ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "kiron-105mm-f28-macro-jps6167815a-reference",
  maker: "Kiron",
  name: "KIRON 105mm f/2.8 Macro 1:1",
  subtitle: "JPS6167815A sole example; provisional patent-based production association",
  visible: false,

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "6 elements / 6 groups",
      "Patent f = 103.98 mm; computed 104.097 mm",
      "Provisional attribution; inferred clear apertures",
      "Source iris 1.5 mm behind r8; rear group fixed",
    ],
    elementCount: 6,
    groupCount: 6,
    focalLengthMm: { marketing: 105, design: 103.98 },
    fNumber: { marketing: 2.8, design: 2.8 },
  },

  source: {
    patentNumber: "JP S61-67815 A",
    example: { label: "Sole example", id: null },
    patentYear: 1986,
    authors: ["Inoue"],
    assignees: ["Kino Precision Industries, Ltd."],
    sdSource: "heuristic",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Source glass 1",
      type: "Biconvex Positive",
      nd: 1.7725,
      vd: 49.2,
      glass: "Unidentified source glass; nd/Vd only",
    },
    {
      id: 2,
      name: "L2",
      label: "Source glass 2",
      type: "Biconcave Negative",
      nd: 1.80518,
      vd: 25.5,
      glass: "Unidentified source glass; nd/Vd only",
    },
    {
      id: 3,
      name: "L3",
      label: "Source glass 3",
      type: "Meniscus Positive",
      nd: 1.7859,
      vd: 43.9,
      glass: "Unidentified source glass; nd/Vd only",
    },
    {
      id: 4,
      name: "L4",
      label: "Source glass 4",
      type: "Biconvex Positive",
      nd: 1.7725,
      vd: 49.2,
      glass: "Unidentified source glass; nd/Vd only",
    },
    {
      id: 5,
      name: "L5",
      label: "Source glass 5",
      type: "Meniscus Positive",
      nd: 1.69835,
      vd: 30.1,
      glass: "Unidentified source glass; nd/Vd only",
    },
    {
      id: 6,
      name: "L6",
      label: "Source glass 6",
      type: "Meniscus Negative",
      nd: 1.697,
      vd: 48.5,
      glass: "Unidentified source glass; nd/Vd only",
    },
  ],
  surfaces: [
    { label: "1", R: 74.3, d: 9.04, sd: 23, medium: 1 },
    { label: "2", R: -1126.685, d: 22.68, sd: 23 },
    { label: "3", R: -42.296, d: 9.85, sd: 14, medium: 2 },
    { label: "4", R: 112.115, d: 3.5, sd: 14 },
    { label: "5", R: -45.507, d: 3.5, sd: 13.63, medium: 3 },
    { label: "6", R: -33.907, d: 3, sd: 14.2 },
    { label: "7", R: 83.79, d: 7.6, sd: 14.63, medium: 4 },
    { label: "8", R: -83.79, d: 1.5, sd: 14.4 },
    { label: "STO", R: "flat" },
    { label: "9", R: -74.3, d: 11.3, sd: 15, medium: 5 },
    { label: "10", R: -50.481, d: 15.53, sd: 15 },
    { label: "11", R: -38.488, d: 9, sd: 14, medium: 6 },
    { label: "12", R: -100.8, d: 41.139763342562645, sd: 14 },
  ],

  focus: {
    closeFocusM: 0.34639976334256267,
    keyframes: [0, 1],
    description: "Front four elements and iris move together; rear two fixed. Signed d8 = 5.00 / 70.37 mm. Fixed image gap 41.1398 mm is derived at infinity; near first-order residual +0.1255 mm is retained. Intermediate motion is inferred, not a measured cam.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 139.89,
        distanceReference: "first-surface",
        sourceMagnification: "1.0",
        source: "JPS6167815A p2 printed d0 and beta; small focus residual retained",
      },
    ],
    published: [1],
  },
  gaps: { STO: { label: "d8 minus signed 1.5 mm iris offset", values: [[3.5, 68.87]] } },

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32 },

  layout: { yScFill: 0.72 },
} satisfies LensDataV2Input;

export default LENS_DATA;
