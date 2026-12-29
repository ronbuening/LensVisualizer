import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * WO 2021/117429 A1, Example 1. Nikon NIKKOR Z 20mm f/1.8 S correlation.
 *
 * Source and modeling notes:
 * - The prescription, variable focus gaps, asphere coefficients, and modeled f-number are transcribed from Example 1.
 * - The patent uses kappa in X(y) = ... sqrt(1 - kappa*y^2/R^2); the data file stores standard conic K = kappa - 1.
 * - L12 is one physical hybrid element in the patent but two optical media here: glass substrate plus a thin resin layer.
 *   Accordingly elementCount remains the patent's physical count of 14 while the authored optical-media list has 15 entries.
 * - No scale factor is applied. Marketing 20 mm / f/1.8 is kept separate from the design EFL / FNO.
 * - Focus status: PUBLISHED. The patent gives infinity, middle, and near focus rows; no internal reconstruction is used.
 * - The infinity, middle, and near rows are stored as exact focus keyframes.
 * - Semi-diameters are derived modeling values because Example 1 publishes no clear-aperture table. The stop radius is
 *   derived from the design f-number, published FNO=1.850; it is an inferred aperture, not a source stop diameter.
 * - Glass names are catalog-coordinate matches or representatives for the patent's nd/vd values, not source-proven Nikon
 *   production melts. The 1.51380 / 52.97 resin layer remains explicitly unmatched.
 * - Table 1 publishes no C/F/g indices or partial-dispersion values. Resolved glasses borrow their shared catalog
 *   coefficient curves; former per-lens catalog line indices and normal-line deviations are not source measurements.
 * - Rim cuts (2026-10-27): Figure 1 draws flat lands at the rims of the concave faces 2 (L11 rear), 15 (L33 front) and
 *   26A (L51 front). Their sd rises to the partner face's (22, 11.5, 14.5) and rimCutDepthMm ends each cap at its old
 *   sd to the 0.01 mm depth: cut radii 17.4988, 10.8958 and 13.4001 mm against the old 17.5, 10.9 and 13.4 mm rims.
 *   The wide-open beams reach 16.9456, 10.2434 and 12.8616 mm there. The L12 figure land stays uncut (audit log).
 *
 * Published middle-focus row retained from the source:
 *   object distance from first surface = 583.6824 mm, beta = -0.0324,
 *   D8 = 4.66117, D10 = 8.86123, D23 = 7.83192, D25 = 8.21231.
 */
const LENS_DATA = {
  schema: 2,
  key: "nikon-nikkor-z-20mm-f18-s",
  maker: "Nikon",
  name: "NIKON NIKKOR Z 20mm f/1.8 S",
  subtitle: "WO 2021/117429 A1 Example 1 — production match",

  catalog: {
    lensMounts: ["nikon-z"],
    imageFormat: "135-full-frame",
    specs: ["20 mm", "f/1.8", "14 elements / 11 groups", "3 ED elements", "3 aspherical elements", "Multi-FS"],
    elementCount: 14,
    groupCount: 11,
    focalLengthMm: { marketing: 20, design: 19.752556518036094 },
    fNumber: { marketing: 1.8, design: 1.85 },
  },

  source: {
    patentNumber: "WO 2021/117429 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2021,
    authors: ["Fumiaki Ohtake"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "L11",
      type: "Negative Meniscus",
      nd: 1.6968,
      vd: 55.53,
      focalLengthMm: -43.3362168467242,
      glass: "S-LAL14 (OHARA; coordinate match)",
      role: "Large front negative meniscus in negative GA; exact melt is not source-established.",
      diagramLabel: "L11",
    },
    {
      id: 2,
      name: "L12g",
      label: "L12 glass substrate",
      type: "Negative Meniscus",
      nd: 1.7725,
      vd: 49.62,
      focalLengthMm: -66.63164490572774,
      glass: "773496 class (HIKARI J-LASF016 coordinate representative)",
      role: "Glass substrate of the hybrid L12 element.",
      diagramLabel: "L12g",
      cemented: "H12",
    },
    {
      id: 3,
      name: "L12r",
      label: "L12 resin layer",
      type: "Neg. Meniscus (1× Asph)",
      nd: 1.5138,
      vd: 52.97,
      focalLengthMm: -223.74985752866277,
      glass: "Unmatched (hybrid resin layer; patent nd=1.51380, νd=52.97)",
      role: "Thin bonded aspherical resin layer on the rear of L12.",
      diagramLabel: "L12r",
      cemented: "H12",
    },
    {
      id: 4,
      name: "L13",
      label: "L13",
      type: "Biconcave Negative",
      nd: 1.49782,
      vd: 82.57,
      focalLengthMm: -56.55848505901899,
      glass: "J-FKH1 (HIKARI; coordinate match)",
      role: "High-Abbe member of the L13-L14 cemented pair in GA.",
      diagramLabel: "L13",
      cemented: "J14",
    },
    {
      id: 5,
      name: "L14",
      label: "L14",
      type: "Positive Meniscus",
      nd: 1.95375,
      vd: 32.33,
      focalLengthMm: 51.31518314505452,
      glass: "J-LASFH21 (HIKARI; coordinate match)",
      role: "Dense flint partner cemented to L13.",
      diagramLabel: "L14",
      cemented: "J14",
    },
    {
      id: 6,
      name: "L21",
      label: "L21 / GF",
      type: "Biconvex Positive",
      nd: 1.804,
      vd: 46.6,
      focalLengthMm: 54.914733230723684,
      glass: "J-LASF015 (HIKARI; coordinate match)",
      role: "Positive second lens group and front floating focus group.",
      diagramLabel: "L21",
    },
    {
      id: 7,
      name: "L31",
      label: "L31",
      type: "Biconvex Positive",
      nd: 1.95375,
      vd: 32.33,
      focalLengthMm: 22.35014178161662,
      glass: "J-LASFH21 (HIKARI; coordinate match)",
      role: "Strong positive member at the front of fixed G3.",
      diagramLabel: "L31",
      cemented: "J32",
    },
    {
      id: 8,
      name: "L32",
      label: "L32",
      type: "Biconcave Negative",
      nd: 1.84666,
      vd: 23.8,
      focalLengthMm: -28.53848062331417,
      glass: "J-SF03 (HIKARI; coordinate match)",
      role: "High-index flint partner cemented behind L31.",
      diagramLabel: "L32",
      cemented: "J32",
    },
    {
      id: 9,
      name: "L33",
      label: "L33",
      type: "Biconcave Negative",
      nd: 1.6398,
      vd: 34.55,
      focalLengthMm: -30.57510000122651,
      glass: "J-SF7 (HIKARI; coordinate match)",
      role: "Negative element immediately after the aperture stop in G3.",
      diagramLabel: "L33",
    },
    {
      id: 10,
      name: "L34",
      label: "L34",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.57,
      focalLengthMm: 31.92186228644578,
      glass: "J-FKH1 (HIKARI; coordinate match)",
      role: "High-Abbe positive element in fixed G3.",
      diagramLabel: "L34",
    },
    {
      id: 11,
      name: "L35",
      label: "L35",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.57,
      focalLengthMm: 28.99582964329701,
      glass: "J-FKH1 (HIKARI; coordinate match)",
      role: "High-Abbe positive member cemented to L36.",
      diagramLabel: "L35",
      cemented: "J36",
    },
    {
      id: 12,
      name: "L36",
      label: "L36",
      type: "Negative Meniscus",
      nd: 1.95375,
      vd: 32.33,
      focalLengthMm: -26.41296966456281,
      glass: "J-LASFH21 (HIKARI; coordinate match)",
      role: "Dense flint partner at the rear of the G3 cemented pair.",
      diagramLabel: "L36",
      cemented: "J36",
    },
    {
      id: 13,
      name: "L37",
      label: "L37",
      type: "Biconvex Positive",
      nd: 1.963,
      vd: 24.11,
      focalLengthMm: 38.50603245206298,
      glass: "S-TIH57 (OHARA; coordinate match)",
      role: "Dense positive rear member of fixed G3.",
      diagramLabel: "L37",
    },
    {
      id: 14,
      name: "L41",
      label: "L41 / G4",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.861,
      vd: 37.1,
      focalLengthMm: -313.9162927341455,
      glass: "L-LAH94 (OHARA; coordinate match)",
      role: "Negative fourth lens group and rear floating focus group.",
      diagramLabel: "L41",
    },
    {
      id: 15,
      name: "L51",
      label: "L51",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.861,
      vd: 37.1,
      focalLengthMm: -240.36793381029304,
      glass: "L-LAH94 (OHARA; coordinate match)",
      role: "Fixed rear negative aspherical field group.",
      diagramLabel: "L51",
    },
  ],

  surfaces: [
    { label: "1", R: 95.9736, d: 2.2, sd: 22, medium: 1 },
    { label: "2", R: 22.7534, d: 8.128, sd: 22, rimCutDepthMm: 8.21 },
    { label: "3", R: 44.6575, d: 1.55, sd: 15.5, medium: 2 },
    { label: "4", R: 23.5501, d: 0.05, sd: 14.5, medium: 3 },
    {
      label: "5A",
      R: 19.532,
      d: 10.056,
      sd: 14.5,
      asphere: { K: -1, A4: 2.25913e-6, A6: -1.46119e-9, A8: -3.6526e-11, A10: 7.29186e-14, A12: -1.225e-16 },
    },
    { label: "6", R: -2091.0337, d: 1.6, sd: 14, medium: 4 },
    { label: "7", R: 28.5475, d: 5.1, sd: 14, medium: 5 },
    { label: "8", R: 62.533, sd: 14 },
    { label: "9", R: 49.0421, d: 4.8, sd: 13.8, medium: 6 },
    { label: "10", R: -423.4257, sd: 13.5 },
    { label: "11", R: 62.2274, d: 5, sd: 12.3, medium: 7 },
    { label: "12", R: -31.1515, d: 1.1, sd: 12.2, medium: 8 },
    { label: "13", R: 109.4389, d: 7.476, sd: 11.8 },
    { label: "STO", R: "flat", d: 4.522 },
    { label: "15", R: -21.9847, d: 1.1, sd: 11.5, rimCutDepthMm: 2.89, medium: 9 },
    { label: "16", R: 180.9758, d: 0.2, sd: 11.5 },
    { label: "17", R: 28.8999, d: 6.5, sd: 12.2, medium: 10 },
    { label: "18", R: -32.6652, d: 0.2, sd: 12.3 },
    { label: "19", R: 40.2245, d: 7.6, sd: 11.8, medium: 11 },
    { label: "20", R: -21.1001, d: 1.2, sd: 11.6, medium: 12 },
    { label: "21", R: -133.5276, d: 0.2, sd: 11.3 },
    { label: "22", R: 46.5098, d: 4.369, sd: 11.5, medium: 13 },
    { label: "23", R: -174.4889, sd: 11.3 },
    {
      label: "24A",
      R: -114.5192,
      d: 1.6,
      sd: 10.7,
      medium: 14,
      asphere: {
        K: 0,
        A4: -2.36949e-5,
        A6: 4.59449e-8,
        A8: -2.40149e-10,
        A10: 4.37008e-14,
        A12: 0,
      },
    },
    {
      label: "25A",
      R: -200,
      sd: 10.9,
      asphere: {
        K: 0,
        A4: 1.03885e-5,
        A6: -1.05283e-8,
        A8: 2.5373e-10,
        A10: -2.36282e-12,
        A12: 5.6556e-15,
      },
    },
    {
      label: "26A",
      R: -41.2363,
      d: 2,
      sd: 14.5,
      rimCutDepthMm: 2.71,
      medium: 15,
      asphere: {
        K: 0,
        A4: 5.70338e-5,
        A6: -5.96569e-7,
        A8: 1.49791e-9,
        A10: -2.21943e-12,
        A12: 0,
      },
    },
    {
      label: "27A",
      R: -52.6527,
      d: 13.307,
      sd: 14.5,
      asphere: {
        K: 0,
        A4: 6.20655e-5,
        A6: -5.08156e-7,
        A8: 1.34161e-9,
        A10: -1.31454e-12,
        A12: 0,
      },
    },
  ],

  focus: {
    closeFocusM: 0.20096149,
    keyframes: [0, 0.28567786423905145, 1],
    description:
      "PUBLISHED focus model: G2 moves imageward while G4 moves objectward. The patent's infinity, middle, and near rows are exact focus keyframes.",
    // (moved from publishedStations) Every focus keyframe is a source row.
    published: [1, 2],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 583.6824,
        distanceReference: "first-surface",
        source:
          "WO 2021/117429 A1, Example 1, Table 1 variable-spacing data, middle/nearest columns, PDF p. 21 (printed p. 19): 物体距離 = 583.6824 mm; D8 [8]=4.66117, D10 [10]=8.86123, D23 [23]=7.83192, D25 [25A]=8.21231 mm. First-surface distance reference identified by the conjugate audit; the patent does not explicitly define the reference.",
      },
      {
        zoomStation: 0,
        keyframe: 2,
        objectDistanceMm: 81.5339,
        distanceReference: "first-surface",
        source:
          "WO 2021/117429 A1, Example 1, Table 1 variable-spacing data, middle/nearest columns, PDF p. 21 (printed p. 19): 物体距離 = 81.5339 mm; D8 [8]=8.49234, D10 [10]=5.03506, D23 [23]=7.06806, D25 [25A]=8.97413 mm. First-surface distance reference identified by the conjugate audit; the patent does not explicitly define the reference.",
      },
    ],
  },

  gaps: {
    "8": { label: "D8", values: [[3.83333, 4.66117, 8.49234]] },
    "10": { label: "D10", values: [[9.69148, 8.86123, 5.03506]] },
    "23": { label: "D23", values: [[7.98377, 7.83192, 7.06806]] },
    "25A": { label: "D25", values: [[8.05896, 8.21231, 8.97413]] },
  },

  aperture: { nominalFNumber: 1.85, fStops: [1.8, 2, 2.8, 4, 5.6, 8, 11, 16], blades: 9 },

  sensorStack: { source: "air", note: "The source table lists no cover glass or filter behind the last lens surface." },

  groups: [
    { text: "GA / G1", fromSurface: "1", toSurface: "8" },
    { text: "GF / G2", fromSurface: "9", toSurface: "10" },
    { text: "G3", fromSurface: "11", toSurface: "23" },
    { text: "G4", fromSurface: "24A", toSurface: "25A" },
    { text: "G5", fromSurface: "26A", toSurface: "27A" },
  ],
  doublets: [
    { text: "H12", fromSurface: "3", toSurface: "5A" },
    { text: "J14", fromSurface: "6", toSurface: "8" },
    { text: "J32", fromSurface: "11", toSurface: "13" },
    { text: "J36", fromSurface: "19", toSurface: "21" },
  ],

  layout: { scFill: 0.58, yScFill: 0.46 },
} satisfies LensDataV2Input;

export default LENS_DATA;
