import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 2009/0290227 A1 (Sony Corporation; inventors Isamu Izuhara and Hiromichi Nose; filed 4 May 2009, published
 * 26 November 2009; priority JP 2008-137105, 26 May 2008), first numerical example (zoom lens 1): Tables 1-3 (PDF
 * pp. 28-29), Table 16 (PDF p. 33) and Fig. 1. Unscaled: every radius, thickness, index, Abbe number and asphere
 * coefficient is as printed.
 * Product: Sony DT 18-55mm F3.5-5.6 SAM (SAL1855, on sale June 2009). The 15 lens vertices of this example lie
 * 0.20 mm RMS from Sony's construction diagram of that lens, and the aspherical and ED elements are where Sony marks
 * them. The next closest example, the third, is at 0.31 mm. The SAM II (SAL18552, 2013) has a diagram that agrees with
 * the first within the reading error.
 * Layout: two-group zoom, negative then positive. Both groups move; the front group reverses near the middle of the
 * range. Printed f = 18.5 / 31.52 / 53.5 mm at f/3.59 / 4.59 / 5.75; the trace gives 18.500 / 31.520 / 53.500 mm.
 * Asphere equation (PDF p. 28): x = ch²/[1 + √(1 − (1 + κ)c²h²)] + ΣAi·h^i, so K = κ.
 * Back focus: Table 16 prints 38.5029 mm at the wide end (paraxial 38.5030). The patent prints none at the other two
 * positions; 52.765 and 76.8418 mm are the calculated paraxial image distances.
 * Zoom rows: 18.5, 31.52 and 53.5 mm are printed. The 21 rows between them are calculated so that the image plane
 * stays within 0.02 mm. Their f-numbers follow an iris radius interpolated between the radii that the printed
 * f-numbers give.
 * Focus: the patent moves the front group (paragraphs 97 and 109) and prints no close spacings. The travel to 0.25 m,
 * Sony's minimum focus distance, is calculated for a fixed image plane: 6.58 / 6.15 / 6.55 mm at the printed zoom
 * positions. The calculated telephoto magnification is 0.347; Sony states 0.34.
 * Clear radii: Table 16 prints effective radii for S3 (15.49 mm), S4 (14.2595 mm) and S15 (6.6767 mm). The others are
 * the edges drawn in Fig. 1, upper and lower edges averaged, except S6: it is open to 14.3 mm, where the wide-angle
 * corner ray that meets the printed radii of S3 and S4 crosses it. The figure ends that curve at 12.8 mm.
 * Light shield: Table 1 lists the flare-cutting member C as flat surface 7, 1.5 mm ahead of S8, without a diameter.
 * It is left out, so the gap after S6 is the printed D6 plus 1.5 mm.
 * Glass: the patent names no supplier, but its six glass indices and the Abbe-number differences in Table 16 are those
 * of HOYA's catalog formulas. L2 and L7 are plastic, and the patent names no resin. They keep the printed nd and borrow
 * the dispersion of E48R (νd 56.0), with which the calculated g line follows Figs. 2-4 best.
 */
const LENS_DATA = {
  schema: 2,
  key: "sony-dt-18-55mm-f35-56-sam",
  maker: "Sony",
  name: "SONY DT 18-55mm f/3.5-5.6 SAM",
  subtitle: "US 2009/0290227 A1, Numerical Example 1 — Sony / Izuhara & Nose",
  visible: true,

  catalog: {
    lensMounts: ["sony-a"],
    imageFormat: "aps-c",
    imageCircleMm: 28.4,
    specs: [
      "8 ELEMENTS / 7 GROUPS",
      "DESIGN f = 18.5–53.5 mm",
      "DESIGN F/3.59–5.75",
      "3 ASPHERICAL SURFACES / 2 ELEMENTS",
      "1 ED ELEMENT",
    ],
    elementCount: 8,
    groupCount: 7,
    focalLengthMm: { marketing: [18, 55], design: [18.5, 53.5] },
    fNumber: { marketing: 3.5, design: 3.59 },
    closeFocusM: { marketing: 0.25 },
  },

  source: {
    patentNumber: "US 2009/0290227 A1",
    example: { label: "Numerical Example 1", id: "1" },
    patentYear: 2009,
    authors: ["Isamu Izuhara", "Hiromichi Nose"],
    assignees: ["Sony Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.7725,
      vd: 49.6,
      focalLengthMm: -30.72,
      glass: "TAF1 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Front negative meniscus with a strongly curved rear face; carries most of the negative power of the focusing group",
      diagramLabel: "L1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus (2× Asph)",
      nd: 1.529962,
      vd: 55.8,
      focalLengthMm: -75,
      glass: "E48R (qualified spectral proxy for the plastic; the patent names no resin)",
      role: "Plastic negative meniscus with two aspherical faces; corrects distortion and field curvature at the wide end",
      diagramLabel: "L2",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.846663,
      vd: 23.7,
      focalLengthMm: 79.68,
      glass: "FDS90 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Dense-flint positive meniscus that corrects the color of the negative front group",
      diagramLabel: "L3",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.51823,
      vd: 58.9,
      focalLengthMm: 34.65,
      glass: "E-C3 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Front positive lens of the rear group, ahead of the iris; its rear face is almost flat",
      diagramLabel: "L4",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.496997,
      vd: 81.6,
      focalLengthMm: 25.41,
      glass: "FCD1 (HOYA catalog equivalent; production supplier unspecified)",
      apd: "inferred",
      apdNote:
        "Sony's construction diagram marks this lens as the single ED element, and the printed nd and νd are those of HOYA FCD1, an ED glass.",
      role: "Low-dispersion positive half of the cemented doublet behind the iris",
      diagramLabel: "L5",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.834001,
      vd: 37.3,
      focalLengthMm: -16.94,
      glass: "NBFD10 (HOYA catalog equivalent; production supplier unspecified)",
      role: "High-index negative half of the cemented doublet",
      diagramLabel: "L6",
      cemented: "C1",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Positive Meniscus (1× Asph)",
      nd: 1.529962,
      vd: 55.8,
      focalLengthMm: 252.98,
      glass: "E48R (qualified spectral proxy for the plastic; the patent names no resin)",
      role: "Weak positive plastic lens with an aspherical rear face; corrects the spherical aberration of the rear group",
      diagramLabel: "L7",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Positive Meniscus",
      nd: 1.487489,
      vd: 70.4,
      focalLengthMm: 71.36,
      glass: "FC5 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Rear positive meniscus, convex toward the image",
      diagramLabel: "L8",
    },
  ],

  surfaces: [
    { label: "1", R: 83.2208, d: 1.7, sd: 20.65, medium: 1 },
    { label: "2", R: 18.3028, d: 0.5748, sd: 15.42, rimExtensionSd: 20.65 },
    {
      label: "3A",
      R: 18.5265,
      d: 2.2,
      sd: 16.19,
      clearSd: 15.49,
      medium: 2,
      asphere: { K: 0, A4: 3.4217e-5, A6: -3.1163e-7, A8: 1.2238e-9, A10: -2.1322e-12 },
    },
    {
      label: "4A",
      R: 12.1167,
      d: 9.8036,
      sd: 14.2595,
      rimExtensionSd: 16.19,
      asphere: { K: -0.8204, A4: 5.141e-5, A6: -4.4479e-7, A8: 1.9674e-9, A10: -4.0118e-12 },
    },
    { label: "5", R: 24.2439, d: 3.3268, sd: 15.1, medium: 3 },
    { label: "6", R: 35.4625, sd: 14.3, rimExtensionSd: 15.1 },
    { label: "8", R: 18.5569, d: 4.384, sd: 8.74, medium: 4 },
    { label: "9", R: -508.1872, d: 3, sd: 8.74 },
    { label: "STO", R: "flat", d: 1 },
    { label: "11", R: 26.227, d: 4.5698, sd: 7.97, medium: 5 },
    { label: "12", R: -22.9507, d: 1, sd: 7.4, medium: 6 },
    { label: "13", R: 37.4662, d: 1.7579, sd: 7.4 },
    { label: "14", R: -133.1549, d: 1.4617, sd: 7.36, medium: 7 },
    {
      label: "15A",
      R: -67.0595,
      d: 2.6193,
      sd: 7.36,
      clearSd: 6.6767,
      asphere: { K: 0, A4: 6.0513e-5, A6: 1.7083e-7, A8: -5.7691e-10, A10: 1.0419e-11 },
    },
    { label: "16", R: -28.1119, d: 2.0388, sd: 7.48, medium: 8 },
    { label: "17", R: -15.9169, sd: 7.48 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 18.5, nominalFNumber: 3.59, published: true, label: "Wide" },
      { focalLengthMm: 19.647, nominalFNumber: 3.678, published: false },
      { focalLengthMm: 20.828, nominalFNumber: 3.768, published: false },
      { focalLengthMm: 22.044, nominalFNumber: 3.862, published: false },
      { focalLengthMm: 23.294, nominalFNumber: 3.957, published: false },
      { focalLengthMm: 24.579, nominalFNumber: 4.056, published: false },
      { focalLengthMm: 25.898, nominalFNumber: 4.157, published: false },
      { focalLengthMm: 27.252, nominalFNumber: 4.261, published: false },
      { focalLengthMm: 28.64, nominalFNumber: 4.368, published: false },
      { focalLengthMm: 30.063, nominalFNumber: 4.478, published: false },
      { focalLengthMm: 31.52, nominalFNumber: 4.59, published: true },
      { focalLengthMm: 33.006, nominalFNumber: 4.675, published: false },
      { focalLengthMm: 34.525, nominalFNumber: 4.76, published: false },
      { focalLengthMm: 36.079, nominalFNumber: 4.847, published: false },
      { focalLengthMm: 37.667, nominalFNumber: 4.934, published: false },
      { focalLengthMm: 39.29, nominalFNumber: 5.023, published: false },
      { focalLengthMm: 40.946, nominalFNumber: 5.112, published: false },
      { focalLengthMm: 42.637, nominalFNumber: 5.201, published: false },
      { focalLengthMm: 44.362, nominalFNumber: 5.291, published: false },
      { focalLengthMm: 46.121, nominalFNumber: 5.382, published: false },
      { focalLengthMm: 47.915, nominalFNumber: 5.473, published: false },
      { focalLengthMm: 49.742, nominalFNumber: 5.565, published: false },
      { focalLengthMm: 51.604, nominalFNumber: 5.657, published: false },
      { focalLengthMm: 53.5, nominalFNumber: 5.75, published: true, label: "Tele" },
    ],
  },

  focus: {
    closeFocusM: 0.25,
    keyframes: [0, 0.12, 0.235, 0.34, 0.435, 0.525, 0.61, 0.685, 0.755, 0.82, 0.885, 0.945, 1],
    description:
      "The front group (L1–L3) moves toward the subject to focus, as the patent describes. The patent prints no close-focus spacings, so the travel from infinity to 0.25 m is calculated for a fixed image plane. The iris and the rear group stay in place during focusing.",
  },

  gaps: {
    "6": {
      label: "D6 + D7",
      values: [
        [
          43.82, 44.3265, 44.8577, 45.3882, 45.9117, 46.4519, 47.0081, 47.5418, 48.082, 48.6256, 49.216, 49.8092,
          50.4004,
        ],
        [
          40.3311, 40.8371, 41.3664, 41.8938, 42.4131, 42.9477, 43.4966, 44.0221, 44.5526, 45.085, 45.6616, 46.2392,
          46.813,
        ],
        [
          37.139, 37.6445, 38.1723, 38.6971, 39.2128, 39.7427, 40.2856, 40.8042, 41.3267, 41.8499, 42.4151, 42.9799,
          43.5395,
        ],
        [
          34.211, 34.7161, 35.2426, 35.7653, 36.278, 36.8039, 37.3419, 37.8548, 38.3706, 38.8862, 39.4423, 39.9967,
          40.5448,
        ],
        [
          31.5187, 32.0235, 32.5489, 33.0698, 33.5801, 34.1028, 34.6367, 35.145, 35.6554, 36.1649, 36.7134, 37.2593,
          37.7982,
        ],
        [
          29.0376, 29.5421, 30.0667, 30.5862, 31.0945, 31.6145, 32.1452, 32.6497, 33.1559, 33.6604, 34.2029, 34.7422,
          35.2738,
        ],
        [
          26.746, 27.2503, 27.7742, 28.2926, 28.7993, 29.3174, 29.8454, 30.3471, 30.8499, 31.3506, 31.8885, 32.4226,
          32.9484,
        ],
        [
          24.6251, 25.1292, 25.6526, 26.1701, 26.6758, 27.1923, 27.7184, 28.2179, 28.7182, 29.216, 29.7505, 30.2807,
          30.8024,
        ],
        [
          22.6585, 23.1625, 23.6856, 24.2025, 24.7073, 25.2227, 25.7475, 26.2455, 26.744, 27.2399, 27.772, 28.2996,
          28.8183,
        ],
        [
          20.8314, 21.3353, 21.8582, 22.3747, 22.8791, 23.3939, 23.9179, 24.415, 24.9124, 25.4071, 25.9377, 26.4637,
          26.9807,
        ],
        [
          19.1311, 19.635, 20.1578, 20.6742, 21.1783, 21.6929, 22.2166, 22.7133, 23.2104, 23.7046, 24.2347, 24.7601,
          25.2764,
        ],
        [
          17.5522, 18.0561, 18.5789, 19.0954, 19.5996, 20.1143, 20.6381, 21.1351, 21.6323, 22.1268, 22.6571, 23.1827,
          23.6993,
        ],
        [
          16.0775, 16.5815, 17.1044, 17.6212, 18.1257, 18.6408, 19.1652, 19.6628, 20.1608, 20.6561, 21.1874, 21.7142,
          22.232,
        ],
        [
          14.6981, 15.2021, 15.7254, 16.2425, 16.7477, 17.2636, 17.7889, 18.2876, 18.7868, 19.2835, 19.8166, 20.3453,
          20.8653,
        ],
        [
          13.4059, 13.9101, 14.4336, 14.9514, 15.4573, 15.9743, 16.501, 17.0012, 17.5022, 18.0009, 18.5363, 19.0677,
          19.5906,
        ],
        [
          12.1938, 12.6981, 13.2221, 13.7406, 14.2476, 14.7659, 15.2943, 15.7964, 16.2996, 16.8009, 17.3394, 17.8742,
          18.4009,
        ],
        [
          11.0552, 11.5597, 12.0842, 12.6036, 13.1119, 13.6318, 14.1622, 14.6666, 15.1725, 15.6769, 16.2191, 16.7581,
          17.2892,
        ],
        [
          9.9843, 10.489, 11.0141, 11.5346, 12.0442, 12.5661, 13.0989, 13.606, 14.115, 14.6229, 15.1695, 15.7133,
          16.2498,
        ],
        [
          8.976, 9.4809, 10.0068, 10.5284, 11.0397, 11.5636, 12.0992, 12.6093, 13.1219, 13.6339, 14.1854, 14.7348,
          15.2773,
        ],
        [8.0253, 8.5304, 9.0571, 9.58, 10.0931, 10.6195, 11.158, 11.6716, 12.1882, 12.7047, 13.2618, 13.8174, 14.3669],
        [7.1279, 7.6333, 8.1608, 8.6852, 9.2003, 9.7293, 10.2711, 10.7885, 11.3096, 11.8311, 12.3944, 12.9569, 13.5141],
        [6.2801, 6.7858, 7.3143, 7.8402, 8.3574, 8.8893, 9.4348, 9.9563, 10.4822, 11.0093, 11.5794, 12.1496, 12.7152],
        [5.4781, 5.9841, 6.5136, 7.0412, 7.5607, 8.0957, 8.6452, 9.1712, 9.7023, 10.2355, 10.8131, 11.3917, 11.9666],
        [4.718733, 5.2251, 5.7556, 6.285, 6.8071, 7.3454, 7.8991, 8.43, 8.9668, 9.5066, 10.0922, 10.68, 11.2651],
      ],
    },
    "17": {
      label: "BF",
      values: [
        [
          38.5029, 38.5029, 38.5029, 38.5029, 38.5029, 38.5029, 38.5029, 38.5029, 38.5029, 38.5029, 38.5029, 38.5029,
          38.5029,
        ],
        [
          39.7592, 39.7592, 39.7592, 39.7592, 39.7592, 39.7592, 39.7592, 39.7592, 39.7592, 39.7592, 39.7592, 39.7592,
          39.7592,
        ],
        [
          41.0532, 41.0532, 41.0532, 41.0532, 41.0532, 41.0532, 41.0532, 41.0532, 41.0532, 41.0532, 41.0532, 41.0532,
          41.0532,
        ],
        [42.385, 42.385, 42.385, 42.385, 42.385, 42.385, 42.385, 42.385, 42.385, 42.385, 42.385, 42.385, 42.385],
        [
          43.7546, 43.7546, 43.7546, 43.7546, 43.7546, 43.7546, 43.7546, 43.7546, 43.7546, 43.7546, 43.7546, 43.7546,
          43.7546,
        ],
        [
          45.1619, 45.1619, 45.1619, 45.1619, 45.1619, 45.1619, 45.1619, 45.1619, 45.1619, 45.1619, 45.1619, 45.1619,
          45.1619,
        ],
        [46.607, 46.607, 46.607, 46.607, 46.607, 46.607, 46.607, 46.607, 46.607, 46.607, 46.607, 46.607, 46.607],
        [
          48.0899, 48.0899, 48.0899, 48.0899, 48.0899, 48.0899, 48.0899, 48.0899, 48.0899, 48.0899, 48.0899, 48.0899,
          48.0899,
        ],
        [
          49.6104, 49.6104, 49.6104, 49.6104, 49.6104, 49.6104, 49.6104, 49.6104, 49.6104, 49.6104, 49.6104, 49.6104,
          49.6104,
        ],
        [
          51.1689, 51.1689, 51.1689, 51.1689, 51.1689, 51.1689, 51.1689, 51.1689, 51.1689, 51.1689, 51.1689, 51.1689,
          51.1689,
        ],
        [52.765, 52.765, 52.765, 52.765, 52.765, 52.765, 52.765, 52.765, 52.765, 52.765, 52.765, 52.765, 52.765],
        [
          54.3922, 54.3922, 54.3922, 54.3922, 54.3922, 54.3922, 54.3922, 54.3922, 54.3922, 54.3922, 54.3922, 54.3922,
          54.3922,
        ],
        [56.057, 56.057, 56.057, 56.057, 56.057, 56.057, 56.057, 56.057, 56.057, 56.057, 56.057, 56.057, 56.057],
        [
          57.7592, 57.7592, 57.7592, 57.7592, 57.7592, 57.7592, 57.7592, 57.7592, 57.7592, 57.7592, 57.7592, 57.7592,
          57.7592,
        ],
        [
          59.4989, 59.4989, 59.4989, 59.4989, 59.4989, 59.4989, 59.4989, 59.4989, 59.4989, 59.4989, 59.4989, 59.4989,
          59.4989,
        ],
        [61.276, 61.276, 61.276, 61.276, 61.276, 61.276, 61.276, 61.276, 61.276, 61.276, 61.276, 61.276, 61.276],
        [
          63.0906, 63.0906, 63.0906, 63.0906, 63.0906, 63.0906, 63.0906, 63.0906, 63.0906, 63.0906, 63.0906, 63.0906,
          63.0906,
        ],
        [
          64.9428, 64.9428, 64.9428, 64.9428, 64.9428, 64.9428, 64.9428, 64.9428, 64.9428, 64.9428, 64.9428, 64.9428,
          64.9428,
        ],
        [
          66.8321, 66.8321, 66.8321, 66.8321, 66.8321, 66.8321, 66.8321, 66.8321, 66.8321, 66.8321, 66.8321, 66.8321,
          66.8321,
        ],
        [
          68.7591, 68.7591, 68.7591, 68.7591, 68.7591, 68.7591, 68.7591, 68.7591, 68.7591, 68.7591, 68.7591, 68.7591,
          68.7591,
        ],
        [
          70.7237, 70.7237, 70.7237, 70.7237, 70.7237, 70.7237, 70.7237, 70.7237, 70.7237, 70.7237, 70.7237, 70.7237,
          70.7237,
        ],
        [
          72.7255, 72.7255, 72.7255, 72.7255, 72.7255, 72.7255, 72.7255, 72.7255, 72.7255, 72.7255, 72.7255, 72.7255,
          72.7255,
        ],
        [
          74.7649, 74.7649, 74.7649, 74.7649, 74.7649, 74.7649, 74.7649, 74.7649, 74.7649, 74.7649, 74.7649, 74.7649,
          74.7649,
        ],
        [
          76.8418, 76.8418, 76.8418, 76.8418, 76.8418, 76.8418, 76.8418, 76.8418, 76.8418, 76.8418, 76.8418, 76.8418,
          76.8418,
        ],
      ],
    },
  },

  aperture: { fStops: [3.59, 4, 5.6, 8, 11, 16, 22, 32, 36], maxFNumber: [22, 36], blades: 7, bladeRoundedness: 1 },

  sensorStack: {
    source: "air",
    note: "The patent lists no filter or cover glass, does not call its back focus an air-converted value, and focuses on its own image plane.",
  },

  groups: [
    { text: "GR1 (−) FOCUS", fromSurface: "1", toSurface: "6" },
    { text: "GR2 (+)", fromSurface: "8", toSurface: "17" },
  ],
  doublets: [{ text: "C1", fromSurface: "11", toSurface: "13" }],

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
