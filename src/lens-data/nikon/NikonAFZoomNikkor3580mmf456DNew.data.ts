import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 5,539,581, Example 1 (Table 1 and Fig. 1). The prescription is in millimetres as printed.
 * Haruo Sato's patent is a probable source for the 1995 lens. Against the small section on mir.com.my,
 * which carries no Nikon credit, the RMS differences are about 0.3 mm for Example 1, 0.4 mm for
 * Example 3 and 0.7 mm for Example 2. Example 3 remains possible and fits better if the section shows
 * the wide end.
 *
 * Table 1 gives zoom spacings at 36, 50 and 77.6 mm. The 17 intermediate rows are calculated for a
 * fixed film plane. Only f/3.9 and f/5.9 at the endpoints are printed. The other apertures, including
 * f/4.57 at 50 mm, are calculated. The iris radius is derived from the f-number at each station.
 * Figure 1 places the iris about 0.5 mm ahead of L4, moving with G2. Clear radii and the flat lands
 * at S2 and S13 follow the figure. S13 is 6.65 mm to pass the on-axis f/5.9 beam. L1 and L2 touch
 * at the rim in Fig. 1, so the 0.98 gap sag fraction retains the drawn shape with about 0.16 mm clearance.
 */
const LENS_DATA = {
  schema: 2,
  key: "nikon-af-zoom-nikkor-35-80mm-f4-56d-new",
  maker: "Nikon",
  name: "NIKON AF ZOOM-NIKKOR 35-80mm f/4-5.6 D (New)",
  subtitle: "US 5,539,581, Example 1 — Nikon / Sato, probable design (Example 3 also possible)",
  visible: true,

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: ["8 ELEMENTS / 7 GROUPS", "DESIGN f = 36–77.6 mm", "DESIGN F/3.9–5.9", "ALL SPHERICAL"],
    elementCount: 8,
    groupCount: 7,
    focalLengthMm: { marketing: [35, 80], design: [36, 77.6] },
    fNumber: { marketing: 4, design: 3.9 },
    closeFocusM: { marketing: 0.35 },
  },

  source: {
    patentNumber: "US 5,539,581",
    example: { label: "Example 1", id: "1" },
    patentYear: 1996,
    authors: ["Haruo Sato"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.834,
      vd: 37.2,
      focalLengthMm: -39.329,
      glass: "J-LASF010 (HIKARI catalog equivalent; production supplier unspecified)",
      role: "Front negative meniscus of G1, convex toward the subject.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.834,
      vd: 37.2,
      focalLengthMm: -53.455,
      glass: "J-LASF010 (HIKARI catalog equivalent; production supplier unspecified)",
      role: "Strong negative element with most of its curvature on the rear face.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.80518,
      vd: 25.4,
      focalLengthMm: 46.874,
      glass: "J-SF6 (HIKARI catalog equivalent; production supplier unspecified)",
      role: "High-dispersion positive element that offsets the color of L1 and L2.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.72,
      vd: 50.3,
      focalLengthMm: 76.571,
      glass: "J-LAK10 (HIKARI catalog equivalent; production supplier unspecified)",
      role: "First converging element behind the iris.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.51823,
      vd: 59,
      focalLengthMm: 55.385,
      glass: "E-C3 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Positive meniscus that adds convergence before the cemented pair.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.5168,
      vd: 64.1,
      focalLengthMm: 33.499,
      glass: "J-BK7A (HIKARI catalog equivalent; production supplier unspecified)",
      role: "Low-dispersion positive member of the negative cemented pair.",
      cemented: "C1",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.8061,
      vd: 33.3,
      focalLengthMm: -15.22,
      glass: "J-LASFH6 (HIKARI catalog equivalent; production supplier unspecified)",
      role: "High-dispersion negative member with a strongly curved rear face.",
      cemented: "C1",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.58913,
      vd: 61.2,
      focalLengthMm: 58.292,
      glass: "J-SK5 (HIKARI catalog equivalent; production supplier unspecified)",
      role: "Rear positive element that brings the rays to the film.",
    },
  ],

  surfaces: [
    { label: "1", R: 65.941, d: 1.6, sd: 16.7, medium: 1 },
    { label: "2", R: 21.663, d: 6, sd: 13.8, rimExtensionSd: 16.7 },
    { label: "3", R: -119.939, d: 1.5, sd: 14.5, medium: 2 },
    { label: "4", R: 71.36, d: 2.15, sd: 14.5 },
    { label: "5", R: 40.732, d: 3.7, sd: 14.3, medium: 3 },
    { label: "6", R: -493.366, sd: 14.3 },
    { label: "STO", R: "flat", d: 0.5 },
    { label: "7", R: 48.87, d: 2, sd: 9.4, medium: 4 },
    { label: "8", R: 422.928, d: 0.1, sd: 9.4 },
    { label: "9", R: 20.803, d: 2.7, sd: 9.5, medium: 5 },
    { label: "10", R: 72.239, d: 0.1, sd: 9.5 },
    { label: "11", R: 19.805, d: 6.8, sd: 9.5, medium: 6 },
    { label: "12", R: -121.457, d: 1.7, sd: 9.5, medium: 7 },
    { label: "13", R: 13.733, d: 6.25, sd: 6.65, rimExtensionSd: 9.5 },
    { label: "14", R: 101.398, d: 2.2, sd: 7.4, medium: 8 },
    { label: "15", R: -51.511, sd: 7.4 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 36, nominalFNumber: 3.9, label: "Wide", published: true },
      { focalLengthMm: 37.73, nominalFNumber: 3.98, published: false },
      { focalLengthMm: 39.7, nominalFNumber: 4.08, published: false },
      { focalLengthMm: 41.71, nominalFNumber: 4.17, published: false },
      { focalLengthMm: 43.78, nominalFNumber: 4.27, published: false },
      { focalLengthMm: 45.89, nominalFNumber: 4.37, published: false },
      { focalLengthMm: 48.06, nominalFNumber: 4.48, published: false },
      { focalLengthMm: 50, nominalFNumber: 4.57, published: true },
      { focalLengthMm: 51.83, nominalFNumber: 4.66, published: false },
      { focalLengthMm: 54, nominalFNumber: 4.76, published: false },
      { focalLengthMm: 56.21, nominalFNumber: 4.87, published: false },
      { focalLengthMm: 58.47, nominalFNumber: 4.98, published: false },
      { focalLengthMm: 60.77, nominalFNumber: 5.09, published: false },
      { focalLengthMm: 63.12, nominalFNumber: 5.2, published: false },
      { focalLengthMm: 65.51, nominalFNumber: 5.32, published: false },
      { focalLengthMm: 67.94, nominalFNumber: 5.43, published: false },
      { focalLengthMm: 70.42, nominalFNumber: 5.55, published: false },
      { focalLengthMm: 72.94, nominalFNumber: 5.67, published: false },
      { focalLengthMm: 75.51, nominalFNumber: 5.8, published: false },
      { focalLengthMm: 77.6, nominalFNumber: 5.9, label: "Tele", published: true },
    ],
  },

  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.012 mm of paraxial focus across the modeled zoom stations.",
  },

  focus: {
    closeFocusM: 1e15,
    description:
      "Infinity focus only. The patent gives no near-focus spacings and does not state which group focuses. The production lens focuses to 0.35 m.",
  },

  gaps: {
    6: {
      label: "G1 to iris",
      values: [
        [31.0162, 31.0162],
        [28.4788, 28.4788],
        [25.8666, 25.8666],
        [23.4557, 23.4557],
        [21.2042, 21.2042],
        [19.1182, 19.1182],
        [17.164, 17.164],
        [15.566, 15.566],
        [14.158, 14.158],
        [12.6181, 12.6181],
        [11.172, 11.172],
        [9.8062, 9.8062],
        [8.5206, 8.5206],
        [7.3037, 7.3037],
        [6.1557, 6.1557],
        [5.0713, 5.0713],
        [4.0418, 4.0418],
        [3.0674, 3.0674],
        [2.1406, 2.1406],
        [1.4355, 1.4355],
      ],
    },
    15: {
      label: "Back focus",
      values: [
        [46.9186, 46.9186],
        [48.2595, 48.2595],
        [49.7896, 49.7896],
        [51.3507, 51.3507],
        [52.9585, 52.9585],
        [54.5973, 54.5973],
        [56.2827, 56.2827],
        [57.7923, 57.7923],
        [59.2108, 59.2108],
        [60.8962, 60.8962],
        [62.6127, 62.6127],
        [64.368, 64.368],
        [66.1543, 66.1543],
        [67.9797, 67.9797],
        [69.836, 69.836],
        [71.7233, 71.7233],
        [73.6494, 73.6494],
        [75.6066, 75.6066],
        [77.6027, 77.6027],
        [79.2292, 79.2292],
      ],
    },
  },

  aperture: { fStops: [4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 7 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "6" },
    { text: "G2", fromSurface: "7", toSurface: "15" },
  ],
  doublets: [{ text: "C1", fromSurface: "11", toSurface: "13" }],

  layout: { scFill: 0.56, yScFill: 0.62 },

  checks: { gapSagFrac: 0.98 },
} satisfies LensDataV2Input;

export default LENS_DATA;
