import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — NIKON AF ZOOM-NIKKOR 28-80mm f/3.5-5.6D              ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: JP H11-030748 A, Example 1 (Nikon / Keiji Moriyama). ║
 * ║  Negative-positive two-group standard zoom for 135-format SLR use. ║
 * ║  Eight all-spherical, air-spaced glass elements in two zoom groups. ║
 * ║                                                                    ║
 * ║  Zoom variable gaps: D8 (G1-G2 separation) and BF.                 ║
 * ║  A fixed-diameter auxiliary stop behind G2 moves with zoom         ║
 * ║  (¶0025, not drawn). Row 17 models it. See the Bf note below.      ║
 * ║  Focus: unit-focus approximation only. The patent publishes        ║
 * ║  infinity-focus zoom spacings but no close-focus prescription.     ║
 * ║                                                                    ║
 * ║  NOTE ON PRINTED Bf VALUES:                                        ║
 * ║  The patent Table 1 printed Bf row is not used for the data file.  ║
 * ║  Independent paraxial and finite spherical D-line traces of the     ║
 * ║  published prescription give in-focus BFD values of 45.756923,     ║
 * ║  65.249564, and 90.996686 mm at 28.8, 50.0, and 78.0 mm.          ║
 * ║  The printed Bf row (46.553, 57.664, 72.340 mm) does not focus     ║
 * ║  the mid and tele positions, and Fig. 1 draws the longer spaces.    ║
 * ║  Read as the distance from the auxiliary stop to the image, the     ║
 * ║  row puts that stop -0.80, 7.59 and 18.66 mm behind surface 16.     ║
 * ║  The coma curves in Figs. 2-4 end their lower rays on a 7.15 mm     ║
 * ║  circle at those places, independently of the row. The wide-end     ║
 * ║  position lies inside the convex rear rim, so it is held at the     ║
 * ║  vertex plane of surface 16.                                        ║
 * ║                                                                    ║
 * ║  NOTE ON STOP PLACEMENT:                                           ║
 * ║  The patent places the iris substantially midway between L5 and L6. ║
 * ║  The d10 air gap is therefore split 1.25 / STO / 1.25 mm.          ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║  The patent does not publish clear semi-diameters. SDs below are   ║
 * ║  conservative estimates from marginal/chief-ray traces, constrained║
 * ║  by rim slope, edge thickness, element SD ratios, cross-gap sag,   ║
 * ║  and the production 58 mm filter-thread envelope. Several internal ║
 * ║  clear apertures are intentionally vignetted to satisfy renderer    ║
 * ║  cross-gap constraints because the patent gives no aperture data.   ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-af-zoom-nikkor-28-80mm-f35-56d",
  maker: "Nikon",
  name: "NIKON AF ZOOM-NIKKOR 28-80mm f/3.5-5.6 D",
  subtitle: "JP 1999-030748 A Example 1 - Nikon / Keiji Moriyama",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "8 elements / 8 air-spaced groups",
      "2 zoom groups: G1 (-) / G2 (+)",
      "f = 28.8-78.0 mm (patent)",
      "F/3.57-5.81 (patent)",
      "2ω = 76.5°-31.0°",
      "all-spherical prescription",
    ],
    elementCount: 8,
    groupCount: 8,
    focalLengthMm: { marketing: [28, 80], design: [28.798973, 77.998495] },
    fNumber: { marketing: 3.5, design: 3.57 },
  },

  source: {
    patentNumber: "JP H11-030748 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 1999,
    authors: ["Keiji Moriyama"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.51454,
      vd: 54.55,
      focalLengthMm: 231.956,
      glass: "KF3 (SUMITA catalog equivalent for patent coordinate; production supplier unspecified)",
      apd: false,
      role: "Weak front positive corrector in the negative zoom group; reduces wide-angle distortion before the strong negative menisci.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.79668,
      vd: 45.37,
      focalLengthMm: -35.468,
      glass: "J-LASF017 (Hikari catalog-equivalent to patent 797454; supplier not identified)",
      apd: false,
      role: "Principal negative-power element in G1.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.79668,
      vd: 45.37,
      focalLengthMm: -63.191,
      glass: "J-LASF017 (Hikari catalog-equivalent to patent 797454; supplier not identified)",
      apd: false,
      role: "Secondary negative-power element in G1; shares divergence with L2 and controls tele-end spherical balance.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.86074,
      vd: 23.01,
      focalLengthMm: 69.647,
      glass: "J-SFH2 catalog-coordinate proxy (patent 861230; production supplier unspecified)",
      apd: false,
      role: "Positive closing element of G1; offsets part of the negative Petzval contribution of L2-L3.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.6172,
      vd: 54.01,
      focalLengthMm: 39.929,
      glass: "617540 - SSK-class crown",
      apd: false,
      role: "First positive lens in G2 and the front half of the rear converging core.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.6172,
      vd: 54.01,
      focalLengthMm: 63.623,
      glass: "617540 - SSK-class crown",
      apd: false,
      role: "Positive meniscus immediately behind the iris; continues the converging power of G2.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.80518,
      vd: 25.41,
      focalLengthMm: -18.14,
      glass: "Dense flint / SF6-family class (805/254)",
      apd: false,
      role: "Strong negative flint in G2; primary chromatic and Petzval balancing element of the rear group.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.61293,
      vd: 36.98,
      focalLengthMm: 29.126,
      glass: "Moderate-dispersion flint class (613/370)",
      apd: false,
      role: "Final positive relay element completing the rear-group image formation.",
    },
  ],

  surfaces: [
    { label: "1", R: 136.538, d: 4.5, sd: 28.5, medium: 1 },
    { label: "2", R: -937.516, d: 0.1, sd: 26.5 },
    { label: "3", R: 86.189, d: 2.0, sd: 23.4, medium: 2 },
    { label: "4", R: 21.061, d: 8.5, sd: 16.0, rimExtensionSd: 23.4 },
    { label: "5", R: 168.022, d: 1.6, sd: 16.0, medium: 3 },
    { label: "6", R: 38.573, d: 3.5, sd: 15.2 },
    { label: "7", R: 31.861, d: 4.0, sd: 14.6, medium: 4 },
    { label: "8", R: 64.054, sd: 14.6 },
    { label: "9", R: 28.074, d: 3.7, sd: 10.8, medium: 5 },
    { label: "10", R: -191.563, d: 1.25, sd: 10.0 },
    { label: "STO", R: "flat", d: 1.25 },
    { label: "11", R: 24.663, d: 4.2, sd: 10.0, medium: 6 },
    { label: "12", R: 62.0, d: 1.2, sd: 8.2 },
    { label: "13", R: -76.033, d: 8.0, sd: 8.2, medium: 7 },
    { label: "14", R: 18.928, d: 1.6, sd: 7.3 },
    { label: "15", R: 34.353, d: 4.7, sd: 8.6, medium: 8 },
    { label: "16", R: -35.233, sd: 10.5 },
    { label: "17", R: "flat", sd: 7.15 }, // fixed-diameter auxiliary stop, ¶0025; radius read from Figs. 2–4
  ],

  zoom: {
    stations: [
      { focalLengthMm: 28.8, nominalFNumber: 3.57, published: true, label: "28.8 mm" },
      { focalLengthMm: 50.0, nominalFNumber: 4.57, published: true },
      { focalLengthMm: 78.0, nominalFNumber: 5.81, published: true, label: "78.0 mm" },
    ],
    step: 0.004,
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.001 mm of paraxial focus across the modeled zoom stations.",
  },

  focus: {
    closeFocusM: 0.4,
    description:
      "Unit-focus approximation. The patent gives infinity zoom spacings only; close-focus BFD values are paraxially solved for a 0.4 m setting measured from the image plane.",
  },

  gaps: {
    "8": {
      label: "D8",
      values: [
        [34.842, 34.842],
        [12.086, 12.086],
        [0.988, 0.988],
      ],
    },
    // L8 → auxiliary stop: solved back focus minus the printed Bf row, 0 at wide (-0.796 source)
    "16": {
      label: "D16",
      values: [
        [0, 0],
        [7.585564, 7.585564],
        [18.656686, 18.656686],
      ],
    },
    // Auxiliary stop → image: the printed Bf row at mid and tele. The whole lens carries the stop in close focus.
    "17": {
      label: "BF",
      values: [
        [45.756923, 48.706768],
        [57.664, 67.486412],
        [72.34, 104.939915],
      ],
    },
  },

  aperture: { blades: 7, fStops: [3.5, 4, 5.6, 8, 11, 16, 22, 32, 36], maxFNumber: [22, 36], step: 0.004 },

  groups: [
    { text: "G1 (-)", fromSurface: "1", toSurface: "8" },
    { text: "G2 (+)", fromSurface: "9", toSurface: "16" },
  ],
  doublets: [],

  layout: { scFill: 0.56, yScFill: 0.62 },
} satisfies LensDataV2Input;

export default LENS_DATA;
