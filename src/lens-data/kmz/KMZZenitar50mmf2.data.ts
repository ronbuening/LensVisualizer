import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * RU 2290675 C1, Example 1, Fig. 1 and Table 1. The link to the MC Zenitar 2/50 family is strong.
 * Example 1 is a probable match to the production optics. Its 36.30 mm span agrees with the KMZ
 * data sheet. The patent was filed in 2005, ten years after production began.
 *
 * The prescription uses the printed dimensions in millimeters at full size. Table 1 gives the radii,
 * spacings, clear diameters and sodium D indices and Abbe numbers. The printed 52.2 mm focal length
 * compares with 52.26427 mm calculated. The printed 38.15 mm back focus is 0.00204 mm behind
 * paraxial focus. At 23° the meridional and sagittal foci are 0.359 and 0.087 mm ahead of the image
 * plane, against 0.345 and 0.097 mm in Table 3. The cause of the differences remains open.
 *
 * The LZOS names are catalog equivalents. The production glass supplier is unknown.
 * TK21 (LZOS) and STK3 (LZOS) provide dispersion curves for four elements. The model uses
 * the printed sodium D indices and Abbe numbers alone for BF24 (L3) and F19 (L4).
 * The patent describes anomalous dispersion in F19 without quantifying it.
 *
 * The clear radii are half the printed diameters. Short inferred lands on surfaces 2 and 9
 * give the singlets the square edges shown in Fig. 1. The cemented faces, surfaces 4 and 7, are
 * drawn to the edge of each doublet with their printed openings kept. The iris is 4.3 mm behind
 * surface 5. Its 9.072 mm radius follows from f/2. Surface 5 limits the axial beam to about f/2.03.
 * Example 1 lists no glass in the 38.15 mm air space between the last surface and the image.
 * The aperture scale follows the later six-blade f/16 version. Infinity is the only printed state.
 * Eight calculated settings extend the whole lens to 0.35 m, preserving the infinity focus offset.
 */
const LENS_DATA = {
  schema: 2,
  key: "kmz-mc-zenitar-50mm-f2",
  maker: "KMZ",
  name: "KMZ MC ZENITAR 50mm f/2",
  subtitle: "RU 2290675 C1, Example 1 — KMZ / Byshkin, Kushnarev, Strakhov, Shcheglov, Levitsky",
  visible: true,
  catalog: {
    lensMounts: ["m42", "pentax-k"],
    imageFormat: "135-full-frame",
    specs: [
      "6 ELEMENTS / 4 GROUPS",
      "DESIGN f = 52.2 mm",
      "DESIGN F/2",
      "ALL SPHERICAL",
      "2ω = 46°",
    ],
    elementCount: 6,
    groupCount: 4,
    focalLengthMm: { marketing: 50, design: 52.2 },
    fNumber: { marketing: 2, design: 2 },
    closeFocusM: { marketing: 0.35 },
  },
  source: {
    patentNumber: "RU 2290675 C1",
    patentYear: 2006,
    example: { label: "Example 1", id: "1" },
    authors: [
      "Sergey Borisovich Byshkin",
      "Konstantin Gennadyevich Kushnarev",
      "Vyacheslav Viktorovich Strakhov",
      "Sergey Ivanovich Shcheglov",
      "Petr Tadeyovich Levitsky",
    ],
    assignees: ["PJSC Krasnogorsky Zavod named after S. A. Zverev"],
    sdSource: "source-table",
    errata: [
      {
        status: "unresolved",
        note: "The prescription in Table 1 yields a paraxial focal length of 52.2643 mm against the stated 52.2 mm. At 23° the meridional and sagittal foci lie 0.359 and 0.087 mm ahead of the image plane, against 0.345 and 0.097 mm in Table 3. The printed prescription is retained.",
      },
    ],
  },
  elements: [
    {
      id: 1, name: "L1", label: "Element 1", type: "Positive Meniscus",
      role: "Collects the incoming beam ahead of the front doublet",
      nd: 1.6568, vd: 51.11, indexReference: "D", glass: "TK21 (LZOS)", focalLengthMm: 96.4,
    },
    {
      id: 2, name: "L2", label: "Element 2", type: "Positive Meniscus",
      role: "Converges the beam at the front of the first doublet",
      nd: 1.6568, vd: 51.11, indexReference: "D", glass: "TK21 (LZOS)", focalLengthMm: 40.31, cemented: "D1",
    },
    {
      id: 3, name: "L3", label: "Element 3", type: "Negative Meniscus",
      role: "Supplies negative power just ahead of the iris",
      nd: 1.6344, vd: 36.76, indexReference: "D", glass: "Unmatched (nd 1.6344 / νd 36.76)", focalLengthMm: -26.95, cemented: "D1",
    },
    {
      id: 4, name: "L4", label: "Element 4", type: "Biconcave Negative",
      role: "Diverges the beam just behind the iris",
      nd: 1.613369, vd: 34.28, indexReference: "D", glass: "Unmatched (nd 1.613369 / νd 34.28)", focalLengthMm: -23.52, cemented: "D2",
      apd: "patent",
      apdNote: "The patent describes anomalous dispersion in F19 without giving its partial dispersion.",
    },
    {
      id: 5, name: "L5", label: "Element 5", type: "Biconvex Positive",
      role: "Balances the dispersive power of the rear negative element",
      nd: 1.6594, vd: 57.33, indexReference: "D", glass: "STK3 (LZOS)", focalLengthMm: 30.35, cemented: "D2",
    },
    {
      id: 6, name: "L6", label: "Element 6", type: "Biconvex Positive",
      role: "Brings the beam to focus behind the rear doublet",
      nd: 1.6568, vd: 51.11, indexReference: "D", glass: "TK21 (LZOS)", focalLengthMm: 49.19,
    },
  ],
  surfaces: [
    { label: "1", R: 44.264, d: 2.7, sd: 13, medium: 1 },
    { label: "2", R: 143.56, d: 2.2, sd: 12.85, rimExtensionSd: 13 },
    { label: "3", R: 23.879, d: 5.8, sd: 12.1, medium: 2 },
    { label: "4", R: 220.274, d: 4.45, sd: 12.1, clearSd: 11.25, medium: 3 },
    { label: "5", R: 15.74, d: 4.3, sd: 9.05 },
    { label: "STO", R: "flat", d: 5.05 },
    { label: "6", R: -15.17, d: 2.25, sd: 8.75, medium: 4 },
    { label: "7", R: 311.937, d: 5.6, sd: 10.35, clearSd: 9.8, medium: 5 },
    { label: "8", R: -21.23, d: 0.2, sd: 10.35 },
    { label: "9", R: 115.61, d: 3.75, sd: 11.8, rimExtensionSd: 12.1, medium: 6 },
    { label: "10", R: -44.264, sd: 12.1 },
  ],
  doublets: [
    { text: "D1", fromSurface: "3", toSurface: "5" },
    { text: "D2", fromSurface: "6", toSurface: "8" },
  ],
  focus: {
    closeFocusM: 0.35,
    keyframes: [0, 0.17068, 0.32564, 0.46641, 0.594345, 0.710652, 0.816406, 0.912569, 1],
    description: "The patent gives the infinity setting. Eight calculated settings move all six elements and the iris together toward the subject, down to 0.35 m.",
  },
  gaps: {
    "10": {
      label: "Back focus",
      values: [
        [38.15, 39.550817, 40.958073, 42.372253, 43.793805, 45.223191, 46.66086, 48.107285, 49.562912],
      ],
    },
  },
  aperture: { nominalFNumber: 2, fStops: [2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16, blades: 6 },
  sensorStack: {
    source: "air",
    note: "Example 1 lists no filter or cover glass. Its 38.15 mm back focus agrees with the calculated 38.148 mm in air.",
  },
  layout: { yScFill: 0.7 },
} satisfies LensDataV2Input;

export default LENS_DATA;
