import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — Nikon AF-P NIKKOR 70-300mm f/4.5-5.6E ED VR           ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 2019/0353880 A1, First Example / Table 1.         ║
 * ║  18 elements / 14 production air-separated groups.                 ║
 * ║  Five zoom groups: G1(+), G2(-), G3(+), G4(- focus), G5(+).        ║
 * ║  No aspherical surfaces in the numerical example.                  ║
 * ║                                                                    ║
 * ║  Zoom variables from Table 1: D5 and D13 are zoom-only gaps;       ║
 * ║  D25 and D29 are zoom + focus gaps around the G4 rear-focus group. ║
 * ║  BF is stored as a zoom-only variable because the table gives a    ║
 * ║  different back focus at W/M/T; the short-distance columns keep    ║
 * ║  the same BF for each zoom state while D25/D29 exchange travel.    ║
 * ║                                                                    ║
 * ║  Surface 20 in the patent is labeled STO here as required by the   ║
 * ║  project schema.                                                   ║
 * ║                                                                    ║
 * ║  Aperture: nominalFNumber holds the Table 1 FNO row,               ║
 * ║  4.49 / 4.86 / 5.88 at W / M / T, and fNumber.design the wide      ║
 * ║  value. The stop is one fixed opening (fixed-iris): the radius the ║
 * ║  runtime stop model derives for FNO 4.49 at the wide station,         ║
 * ║  11.1940 mm, is kept at every station and traces f/4.49, f/4.86    ║
 * ║  and f/5.87, limited by the iris at all three. The patent prints   ║
 * ║  no stop diameter.                                                 ║
 * ║                                                                    ║
 * ║  Semi-diameters are inferred. The patent omits clear apertures, so ║
 * ║  the SDs below were estimated from paraxial marginal/chief-ray     ║
 * ║  envelopes, constrained by the production 67 mm filter class and   ║
 * ║  then reduced where necessary to satisfy renderer edge-thickness   ║
 * ║  and cross-gap sag-clearance checks. These SDs are rendering       ║
 * ║  apertures, not patent-published mechanical diameters.             ║
 * ║  Fig. 1 S7 cap end: inferred 6.50 mm cut, outer rim 20 mm.         ║
 * ║  S11/S12 figure-sized lands fail the literal 4.30 mm gap.          ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-af-p-70-300-f45-56e-ed-vr",
  maker: "Nikon",
  name: "NIKON AF-P NIKKOR 70-300mm f/4.5-5.6 E ED VR",
  subtitle: "US 2019/0353880 A1 — Example 1 / Nikon Machida",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "18 elements / 14 groups",
      "Patent design f=72.10-292.01 mm",
      "Marketed 70-300 mm f/4.5-5.6",
      "One ED element in Nikon production specification",
      "Rear internal focus; optical VR group",
      "All-spherical prescription",
    ],
    elementCount: 18,
    groupCount: 14,
    focalLengthMm: { marketing: [70, 300], design: [72.099, 292.007] },
    fNumber: { design: 4.49 },
    closeFocusM: { marketing: 1.2 },
  },

  source: {
    patentNumber: "US 2019/0353880 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2019,
    authors: ["Kosuke Machida"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "L11 front collector",
      type: "Plano-Convex Positive",
      nd: 1.48749,
      vd: 70.31,
      focalLengthMm: 224.6,
      glass: "J-FK5 (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Weak positive front collector in low-dispersion FK crown glass.",
    },
    {
      id: 2,
      name: "L12",
      label: "L12 front-doublet negative",
      type: "Negative Meniscus",
      nd: 1.62004,
      vd: 36.4,
      focalLengthMm: -160.4,
      glass: "J-F2 (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Flint member of the front cemented achromat.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L13",
      label: "L13 front-doublet ED candidate",
      type: "Positive Meniscus",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 114.3,
      glass: "J-FK01A (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: "inferred",
      apdNote:
        "ED candidate from patent nd/vd and Nikon's one-ED production spec; patent gives no partial-dispersion table.",
      role: "Very-low-dispersion positive member of the front achromat; most plausible counterpart to Nikon's one ED element.",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L21",
      label: "L21 variator entrance",
      type: "Negative Meniscus",
      nd: 1.6968,
      vd: 55.52,
      focalLengthMm: -55.0,
      glass: "J-LAK14 (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: false,
      role: "High-index negative meniscus at the entrance of the principal variator group.",
    },
    {
      id: 5,
      name: "L22",
      label: "L22 variator positive compensator",
      type: "Biconvex Positive",
      nd: 1.78472,
      vd: 25.64,
      focalLengthMm: 33.7,
      glass: "J-SF11 (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Dense-flint positive compensator inside the net-negative G2 variator.",
    },
    {
      id: 6,
      name: "L23",
      label: "L23 variator biconcave",
      type: "Biconcave Negative",
      nd: 1.7725,
      vd: 49.62,
      focalLengthMm: -41.0,
      glass: "N-LAF34 (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Strong negative dense lanthanum-flint element in G2.",
    },
    {
      id: 7,
      name: "L24",
      label: "L24 variator exit",
      type: "Negative Meniscus",
      nd: 1.85026,
      vd: 32.35,
      focalLengthMm: -46.7,
      glass: "J-LASF021 (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: false,
      role: "High-index negative meniscus completing the G2 variator.",
    },
    {
      id: 8,
      name: "L31",
      label: "L31 VR negative member",
      type: "Negative Meniscus",
      nd: 1.801,
      vd: 34.92,
      focalLengthMm: -66.9,
      glass: "J-LAF016 (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Negative member of the positive cemented vibration-reduction group.",
      cemented: "D2",
    },
    {
      id: 9,
      name: "L32",
      label: "L32 VR positive member",
      type: "Biconvex Positive",
      nd: 1.64,
      vd: 60.2,
      focalLengthMm: 33.8,
      glass: "S-BSM81 (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Positive crown member of the vibration-reduction cemented group.",
      cemented: "D2",
    },
    {
      id: 10,
      name: "L33",
      label: "L33 pre-stop positive",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.31,
      focalLengthMm: 39.9,
      glass: "J-FK5 (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Low-dispersion positive member of the pre-stop cemented pair.",
      cemented: "D3",
    },
    {
      id: 11,
      name: "L34",
      label: "L34 pre-stop negative",
      type: "Biconcave Negative",
      nd: 1.8061,
      vd: 40.97,
      focalLengthMm: -47.7,
      glass: "H-ZLaF52A (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Dense lanthanum-flint negative partner to L33.",
      cemented: "D3",
    },
    {
      id: 12,
      name: "L35",
      label: "L35 post-stop negative",
      type: "Negative Meniscus",
      nd: 1.834,
      vd: 37.18,
      focalLengthMm: -39.6,
      glass: "S-LAH60 (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: false,
      role: "High-index negative member of the weak post-stop negative cemented pair.",
      cemented: "D4",
    },
    {
      id: 13,
      name: "L36",
      label: "L36 post-stop positive",
      type: "Biconvex Positive",
      nd: 1.5168,
      vd: 63.88,
      focalLengthMm: 44.9,
      glass: "J-BK7A (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Borosilicate-crown positive partner in the post-stop achromat.",
      cemented: "D4",
    },
    {
      id: 14,
      name: "L37",
      label: "L37 G3 rear positive",
      type: "Biconvex Positive",
      nd: 1.801,
      vd: 34.92,
      focalLengthMm: 55.5,
      glass: "J-LAF016 (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: false,
      role: "High-index positive rear element of the M2/G3 group.",
    },
    {
      id: 15,
      name: "L41",
      label: "L41 focus-group positive",
      type: "Positive Meniscus",
      nd: 1.80518,
      vd: 25.45,
      focalLengthMm: 102.6,
      glass: "H-ZF7LA (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Positive dense-flint member of the moving rear-focus group.",
    },
    {
      id: 16,
      name: "L42",
      label: "L42 focus-group negative",
      type: "Biconcave Negative",
      nd: 1.7725,
      vd: 49.62,
      focalLengthMm: -30.9,
      glass: "N-LAF34 (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Dominant negative member of the moving rear-focus group.",
    },
    {
      id: 17,
      name: "L51",
      label: "L51 rear relay negative",
      type: "Negative Meniscus",
      nd: 1.62004,
      vd: 36.4,
      focalLengthMm: -100.9,
      glass: "J-F2 (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Fixed negative meniscus immediately behind the moving focus group.",
    },
    {
      id: 18,
      name: "L52",
      label: "L52 final positive relay",
      type: "Biconvex Positive",
      nd: 1.67003,
      vd: 47.14,
      focalLengthMm: 79.7,
      glass: "N-BAF10 (catalog-compatible spectral proxy; production supplier unspecified)",
      apd: false,
      role: "Final positive relay and field-shaping element.",
    },
  ],

  surfaces: [
    { label: "1", R: 109.487, d: 4.6, sd: 30.0, medium: 1 },
    { label: "2", R: "flat", d: 0.2, sd: 29.7 },
    { label: "3", R: 101.18, d: 1.8, sd: 29.0, medium: 2 },
    { label: "4", R: 49.8109, d: 7.2, sd: 26.3, medium: 3 },
    { label: "5", R: 385.8166, sd: 26.3 },
    { label: "6", R: 176.0187, d: 1.7, sd: 20.0, medium: 4 },
    { label: "7", R: 31.368, d: 5.15, sd: 20.0, rimCutDepthMm: 6.5 },
    { label: "8", R: 32.6087, d: 5.5, sd: 15.8, medium: 5 },
    { label: "9", R: -129.7634, d: 1.447, sd: 15.8 },
    { label: "10", R: -415.4105, d: 1.3, sd: 13.5, medium: 6 },
    { label: "11", R: 34.3083, d: 4.3, sd: 11.0 },
    { label: "12", R: -33.1502, d: 1.2, sd: 11.0, medium: 7 },
    { label: "13", R: -203.5644, sd: 13.5 },
    { label: "14", R: 70.904, d: 1.2, sd: 15.0, medium: 8 },
    { label: "15", R: 30.2785, d: 5.9, sd: 15.0, medium: 9 },
    { label: "16", R: -70.1396, d: 1.5, sd: 15.0 },
    { label: "17", R: 34.0885, d: 6.0, sd: 14.2, medium: 10 },
    { label: "18", R: -42.6106, d: 1.3, sd: 13.8, medium: 11 },
    { label: "19", R: 401.2557, d: 2.7, sd: 13.5 },
    { label: "STO", R: "flat", d: 14.11 },
    { label: "21", R: 350.0, d: 1.2, sd: 13.8, medium: 12 },
    { label: "22", R: 30.1592, d: 4.8, sd: 13.8, medium: 13 },
    { label: "23", R: -94.9908, d: 0.2, sd: 13.8 },
    { label: "24", R: 66.3243, d: 2.8, sd: 14.5, medium: 14 },
    { label: "25", R: -132.5118, sd: 14.5 },
    { label: "26", R: -92.0997, d: 2.2, sd: 14.2, medium: 15 },
    { label: "27", R: -44.009, d: 6.5, sd: 14.2 },
    { label: "28", R: -36.9702, d: 1.0, sd: 13.2, medium: 16 },
    { label: "29", R: 68.3346, sd: 13.2 },
    { label: "30", R: -24.5, d: 1.4, sd: 13.2, medium: 17 },
    { label: "31", R: -41.1519, d: 0.2, sd: 13.2 },
    { label: "32", R: 106.0, d: 3.8, sd: 18.5, medium: 18 },
    { label: "33", R: -106.0, sd: 18.5 },
  ],

  zoom: {
    // (moved from publishedStations) The close-focus row is source-tabulated.
    stations: [
      { focalLengthMm: 72.1, nominalFNumber: 4.49, closeFocusM: 2.289, label: "Wide", published: true, publishedFocus: [1] },
      { focalLengthMm: 100.0, nominalFNumber: 4.86, closeFocusM: 3.113, label: "Middle", published: true, publishedFocus: [1] },
      { focalLengthMm: 292.0, nominalFNumber: 5.88, closeFocusM: 8.797, label: "Tele", published: true, publishedFocus: [1] },
    ],
    apertureModel: "fixed-iris",
    step: 0.004,
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.004 mm of paraxial focus across the modeled zoom stations.",
  },

  focus: {
    closeFocusM: 2.289,
    description:
      "Rear internal focus: the negative G4/RN group (L41-L42) translates imageward. Patent short-distance travel is 0.657 mm at wide, 0.820 mm at middle, and 1.719 mm at telephoto; Nikon's production MFD is 1.2 m.",
  },

  gaps: {
    "5": {
      label: "D5",
      values: [
        [6.204, 6.204],
        [21.15, 21.15],
        [61.895, 61.895],
      ],
    },
    "13": {
      label: "D13",
      values: [
        [30.0, 30.0],
        [22.666, 22.666],
        [2.0, 2.0],
      ],
    },
    "25": {
      label: "D25",
      values: [
        [2.18, 2.837],
        [3.742, 4.562],
        [3.895, 5.614],
      ],
    },
    "29": {
      label: "D29",
      values: [
        [21.418, 20.761],
        [19.856, 19.036],
        [19.703, 17.984],
      ],
    },
    "33": {
      label: "BF",
      values: [
        [39.12, 39.12],
        [46.45, 46.45],
        [67.12, 67.12],
      ],
    },
  },

  aperture: { fStops: [4.49, 5, 5.6, 6.3, 8, 11, 16, 22, 32, 40], maxFNumber: 40, blades: 9, bladeRoundedness: 1 },

  groups: [
    { text: "G1 (+)", fromSurface: "1", toSurface: "5" },
    { text: "G2 (-)", fromSurface: "6", toSurface: "13" },
    { text: "G3 (+)", fromSurface: "14", toSurface: "25" },
    { text: "G4 focus (-)", fromSurface: "26", toSurface: "29" },
    { text: "G5 relay (+)", fromSurface: "30", toSurface: "33" },
  ],
  doublets: [
    { text: "D1", fromSurface: "3", toSurface: "5" },
    { text: "D2 / VR", fromSurface: "14", toSurface: "16" },
    { text: "D3", fromSurface: "17", toSurface: "19" },
    { text: "D4", fromSurface: "21", toSurface: "23" },
  ],

  layout: { scFill: 0.62, yScFill: 0.44 },
} satisfies LensDataV2Input;

export default LENS_DATA;
