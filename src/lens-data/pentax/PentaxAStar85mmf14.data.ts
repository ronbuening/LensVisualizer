import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * smc PENTAX-A* 85mm f/1.4, from US 4,508,434 A (Ryota Ogawa, Asahi Kogaku Kogyo), Example 1, repeated in claim 3.
 *
 * Printed: R, d, n and v for 13 surfaces; f = 84.91, fB = 39.89, F/1.4, 14.3 degrees. The model gives 84.908 and
 * 39.888. fB is used as printed.
 *
 * Stop: the patent names an aperture between L3 and L4 but gives no distance and draws none. STO is 13.0 mm behind
 * r6, where the traced astigmatism fits Figs. 2 and 4 together to 0.01 mm; the fit allows about +/-1.5 mm.
 *
 * sd: measured on Fig. 1 (18.97 px/mm at 600 dpi) at the drawn edges, L7 from Fig. 3. Not factory apertures. The
 * f/1.4 axial beam passes them all, with 0.04 mm to spare at r4.
 *
 * Focus: the patent says L1-L6 move together and L7 is left out of focusing, and prints no near spacing. The D11 rows
 * are calculated with L7 and the image plane fixed. At 0.1x they give 11.75 mm; Fig. 3 is drawn with 11.63 mm.
 */
const LENS_DATA = {
  schema: 2,
  key: "pentax-a-star-85mm-f14",
  maker: "Pentax",
  name: "PENTAX SMC A* 85mm f/1.4",
  subtitle: "US 4,508,434 A Example 1 — Asahi Kogaku / Ryota Ogawa",

  catalog: {
    lensMounts: ["pentax-k"],
    imageFormat: "135-full-frame",
    specs: ["7 elements / 6 groups", "f = 84.91 mm", "F/1.4", "2ω = 28.6°", "all-spherical", "fixed rear element focus"],
    elementCount: 7,
    groupCount: 6,
    focalLengthMm: { marketing: 85, design: 84.91 },
    fNumber: { marketing: 1.4, design: 1.4 },
  },

  source: {
    patentNumber: "US 4,508,434 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 1985,
    authors: ["Ryota Ogawa"],
    assignees: ["Asahi Kogaku Kogyo Co., Ltd."],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.72916,
      vd: 54.7,
      focalLengthMm: 84.03,
      glass: "S-LAL18 (OHARA catalog equivalent; production supplier unspecified)",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.72916,
      vd: 54.7,
      focalLengthMm: 106.93,
      glass: "S-LAL18 (OHARA catalog equivalent; production supplier unspecified)",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.7552,
      vd: 27.5,
      focalLengthMm: -38.20,
      glass: "SF4 (catalog-compatible spectral proxy; production supplier unresolved)",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.59551,
      vd: 39.2,
      focalLengthMm: -47.01,
      glass: "S-TIM8 (Ohara)",
      cemented: "D1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.7725,
      vd: 49.6,
      focalLengthMm: 44.77,
      glass: "S-LAH66 (OHARA catalog equivalent; production supplier unspecified)",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.7725,
      vd: 49.6,
      focalLengthMm: 123.25,
      glass: "S-LAH66 (OHARA catalog equivalent; production supplier unspecified)",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.72916,
      vd: 54.7,
      focalLengthMm: 423.83,
      glass: "S-LAL18 (OHARA catalog equivalent; production supplier unspecified)",
    },
  ],

  surfaces: [
    { label: "1", R: 55.762, d: 10.38, sd: 30.7, medium: 1 },
    { label: "2", R: 571.681, d: 0.15, sd: 30.2 },
    { label: "3", R: 40.623, d: 10.15, sd: 26.3, medium: 2 },
    { label: "4", R: 75.873, d: 2.93, sd: 23.4 },
    { label: "5", R: 226.05, d: 5.93, sd: 23.25, medium: 3 },
    { label: "6", R: 25.294, d: 13, sd: 18.2 },
    { label: "STO", R: "flat", d: 8.42 },
    { label: "7", R: -31.3, d: 2.76, sd: 16.7, medium: 4 },
    { label: "8", R: 273.8, d: 7.81, sd: 18.1, medium: 5 },
    { label: "9", R: -39.091, d: 0.15, sd: 18.1 },
    { label: "10", R: 87.61, d: 3.26, sd: 17.3, medium: 6 },
    { label: "11", R: 1080.03, sd: 17.3 },
    { label: "12", R: 4058.633, d: 3, sd: 18.6, medium: 7 },
    { label: "13", R: -334.41, d: 39.89, sd: 18.6 },
  ],

  gaps: { "11": { label: "D11", values: [[1.4, 3.551, 5.651, 7.799, 9.992, 12.227, 14.496]] } },

  focus: {
    closeFocusM: 0.85,
    keyframes: [0, 0.2, 0.38, 0.55, 0.71, 0.86, 1],
    description: "The first six elements move forward together while the rear element stays fixed. Near positions are calculated; the patent prints none.",
  },

  aperture: { nominalFNumber: 1.4, fStops: [1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 9 },

  groups: [
    { text: "Moving group (L1-L6)", fromSurface: "1", toSurface: "11" },
    { text: "Fixed rear (L7)", fromSurface: "12", toSurface: "13" },
  ],
  doublets: [{ text: "D1", fromSurface: "7", toSurface: "9" }],

  layout: { scFill: 0.65, yScFill: 0.6 },
} satisfies LensDataV2Input;

export default LENS_DATA;
