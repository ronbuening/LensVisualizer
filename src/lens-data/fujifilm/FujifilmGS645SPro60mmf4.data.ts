import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * LENS DATA: Fuji GS645S Professional, EBC Fujinon W 60mm f/4
 *
 * Source: US 5,548,447 A, Example 6 (Table VI, Fig. 11; the same table is reprinted in Claim 8), scaled by 0.6 from
 * f = 100 mm. Table VI prints three radii with the wrong sign (R3, R11 and R13); Claim 8, the text and Fig. 11 agree on
 * the signs used here. The printed full field of 68.8 degrees is a misprint for 60.8: Fig. 12 is plotted to 30.4.
 * Back focus: printed overall length less the printed spacings, 62.24 x 0.6 = 37.344 mm (paraxial focus 37.369 mm).
 * Focus: the patent prints infinity only and names no focusing group. Whole-lens focus to 1 m is assumed, calculated.
 * Iris: midway between L4 and L5, where Fig. 11 draws it. Rims: read from the lens section in Fuji's 1984 brochure.
 */

const LENS_DATA = {
  schema: 2,
  key: "fujifilm-gs645s-pro-60mm-f4",
  maker: "Fujifilm",
  name: "FUJIFILM EBC FUJINON W 60mm f/4 (Fuji GS645S Professional)",
  subtitle: "US 5,548,447 A, Example 6 — Fuji Photo Optical / Toyama",
  visible: true,

  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "645",
    specs: ["7 ELEMENTS / 5 GROUPS", "ALL SPHERICAL", "2ω = 60.8°"],
    elementCount: 7,
    groupCount: 5,
    focalLengthMm: { marketing: 60, design: 60 },
    fNumber: { marketing: 4, design: 4 },
    closeFocusM: { marketing: 1 },
  },

  source: {
    patentNumber: "US 5,548,447 A",
    example: { label: "Example 6", id: "6" },
    patentYear: 1996,
    authors: ["Nobuaki Toyama"],
    assignees: ["Fuji Photo Optical Co., Ltd."],
    sdSource: "figure-measured",
  },

  elements: [
    { id: 1, name: "L1", label: "L1", type: "Biconvex Positive", nd: 1.6968, vd: 55.6, glass: "LAC14 (HOYA)", cemented: "D1" },
    { id: 2, name: "L2", label: "L2", type: "Biconcave Negative", nd: 1.69895, vd: 30, glass: "E-FD15 (HOYA)", cemented: "D1" },
    { id: 3, name: "L3", label: "L3", type: "Biconcave Negative", nd: 1.54072, vd: 47.2, glass: "E-FEL2 (HOYA)" },
    { id: 4, name: "L4", label: "L4", type: "Biconvex Positive", nd: 1.62606, vd: 39.1, glass: "BAFD1 (HOYA)" },
    { id: 5, name: "L5", label: "L5", type: "Positive Meniscus", nd: 1.6228, vd: 56.9, glass: "N-SK10 (Schott)" },
    { id: 6, name: "L6", label: "L6", type: "Biconcave Negative", nd: 1.58144, vd: 40.8, glass: "E-FL5 (HOYA)", cemented: "D2" },
    { id: 7, name: "L7", label: "L7", type: "Biconvex Positive", nd: 1.67003, vd: 47.2, glass: "BAF10 (HOYA)", cemented: "D2" },
  ],

  surfaces: [
    { label: "1", R: 15.8592, d: 5.724, sd: 10.2, medium: 1 },
    { label: "2", R: -276.6486, d: 0.708, sd: 10.2, medium: 2 },
    { label: "3", R: 25.0236, d: 1.374, sd: 8.4, rimExtensionSd: 9 },
    { label: "4", R: -59.8152, d: 0.744, sd: 6.8, medium: 3 },
    { label: "5", R: 16.353, d: 1.242, sd: 7.5 },
    { label: "6", R: 24.7746, d: 2.706, sd: 7.1, medium: 4 },
    { label: "7", R: -44.9634, d: 3.24, sd: 7.1 },
    { label: "STO", R: "flat", d: 3.24 },
    { label: "8", R: -34.8228, d: 2.322, sd: 7.45, medium: 5 },
    { label: "9", R: -18.8268, d: 1.476, sd: 7.45 },
    { label: "10", R: -13.6056, d: 1.176, sd: 7.45, rimExtensionSd: 8.1, medium: 6 },
    { label: "11", R: 948.5004, d: 4.482, sd: 11, medium: 7 },
    { label: "12", R: -28.332, sd: 11 },
  ],

  focus: {
    closeFocusM: 1,
    keyframes: [0, 0.362, 0.695, 1],
    description: "Whole-lens focus, calculated: the patent prints infinity only.",
  },

  gaps: { "12": { label: "BF", values: [[37.344, 38.7101, 40.0887, 41.4732]] } },

  aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "7" },
    { text: "G2", fromSurface: "8", toSurface: "12" },
  ],
  doublets: [
    { text: "D1", fromSurface: "1", toSurface: "3" },
    { text: "D2", fromSurface: "10", toSurface: "12" },
  ],
  checks: { gapSagFrac: 0.97 },
  layout: { scFill: 0.56, yScFill: 0.48 },
} satisfies LensDataV2Input;

export default LENS_DATA;
