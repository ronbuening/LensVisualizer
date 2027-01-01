import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ NIKON 1 NIKKOR VR 10-100mm f/4-5.6                                ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Data source: US 2020/0348497 A1, Example 8, Table 8 (Nikon).        ║
 * ║ Close-focus spacings are from the numerically identical Example 3.  ║
 * ║ 19 patent/manufacturer lens elements / 12 air-spaced groups.       ║
 * ║ The L21 compound asphere resin layer is modeled as a separate       ║
 * ║ optical medium, so this file has 20 element entries while           ║
 * ║ elementCount remains the physical/published count of 19.            ║
 * ║ 3 aspherical surfaces: 6A, 23A, 33A.                                ║
 * ║ Focus: inner focus by G3 (L31/L32), moving imageward at close focus.║
 * ║ Zoom variable gaps: 5, 13, STO, 17, and 33A/BF.                    ║
 * ║ Non-monotonic zoom gaps: STO/d14 and 17/d17.                       ║
 * ║ Sensor cover glass / OLPF intentionally excluded.                  ║
 * ║ Semi-diameters are inferred from marginal + chief ray envelopes     ║
 * ║ and then constrained by rim slope and cross-gap sag checks.         ║
 * ║ Surfaces 6A, 7 and 8 (L21) were raised to pass the traced           ║
 * ║ wide-angle chief ray to the 1-inch corner (patent Y = 8.19 mm;      ║
 * ║ 2026-09-24 field-coverage audit).                                   ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-1-nikkor-10-100-f4-56-vr",
  maker: "Nikon",
  name: "NIKON 1 NIKKOR VR 10-100mm f/4-5.6",
  subtitle: "US 2020/0348497 A1 - Example 8 / Table 8",

  catalog: {
    lensMounts: ["nikon-1"],
    imageFormat: "1-inch-type",
    specs: [
      "10-100mm marketed range",
      "f/4-5.6 marketed maximum aperture",
      "19 elements / 12 groups",
      "2 ED, 3 aspherical, HRI elements",
      "Nikon CX / 1-inch type format",
    ],
    elementCount: 19,
    groupCount: 12,
    focalLengthMm: { marketing: [10, 100], design: [10.3026, 96.99284] },
    fNumber: { marketing: 4, design: 4.12 },
    closeFocusM: { marketing: 0.35 },
  },

  source: {
    patentNumber: "US 2020/0348497 A1",
    example: { label: "Example 8", id: "8" },
    patentYear: 2020,
    authors: ["Akihiko Obama", "Masashi Yamashita"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "L11",
      type: "Negative Meniscus",
      nd: 2.001,
      vd: 29.14,
      focalLengthMm: -49.344,
      glass: "S-LAH99 (OHARA)",
      role: "HRI negative front element in the G1 achromat.",
      cemented: "D1",
    },
    {
      id: 2,
      name: "L12",
      label: "L12",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.57,
      focalLengthMm: 67.833,
      glass: "J-FKH1 (HIKARI)",
      role: "ED positive element in the first-group cemented doublet.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L13",
      label: "L13",
      type: "Plano-Convex Positive",
      nd: 1.883,
      vd: 40.66,
      focalLengthMm: 48.933,
      glass: "S-LAH58 equivalent (Hikari J-LASF08A class)",
      role: "High-index positive singlet completing G1.",
    },
    {
      id: 4,
      name: "L21r",
      label: "L21 resin",
      type: "Neg. Meniscus (Asph resin layer)",
      nd: 1.55389,
      vd: 38.09,
      focalLengthMm: -196.188,
      glass: "Patent-listed compound asphere resin",
      role: "Thin resin layer forming aspherical surface 6A.",
      cemented: "H1",
    },
    {
      id: 5,
      name: "L21g",
      label: "L21 glass substrate",
      type: "Negative Meniscus",
      nd: 1.83481,
      vd: 42.73,
      focalLengthMm: -11.061,
      glass: "S-LAH55V equivalent (Hikari J-LASF05 class)",
      role: "High-index glass substrate carrying the main L21 variator power.",
      cemented: "H1",
    },
    {
      id: 6,
      name: "L22",
      label: "L22",
      type: "Negative Meniscus",
      nd: 1.755,
      vd: 52.34,
      focalLengthMm: -27.715,
      glass: "J-LASKH2 (HIKARI; Sumita K-LaSKn1 equivalent)",
      role: "Second negative variator element.",
    },
    {
      id: 7,
      name: "L23",
      label: "L23",
      type: "Biconvex Positive",
      nd: 1.80809,
      vd: 22.74,
      focalLengthMm: 16.792,
      glass: "J-SFH1 (HIKARI)",
      role: "High-dispersion positive member of the G2 cemented corrector.",
      cemented: "D2",
    },
    {
      id: 8,
      name: "L24",
      label: "L24",
      type: "Negative Meniscus",
      nd: 1.883,
      vd: 40.66,
      focalLengthMm: -30.574,
      glass: "S-LAH58 equivalent (Hikari J-LASF08A class)",
      role: "Negative member completing the G2 cemented corrector.",
      cemented: "D2",
    },
    {
      id: 9,
      name: "L31",
      label: "L31",
      type: "Negative Meniscus",
      nd: 1.90265,
      vd: 35.73,
      focalLengthMm: -31.199,
      glass: "J-LASFH9 (HIKARI)",
      role: "Negative member of the G3 inner-focus doublet.",
      cemented: "D3",
    },
    {
      id: 10,
      name: "L32",
      label: "L32",
      type: "Biconvex Positive",
      nd: 1.67003,
      vd: 47.14,
      focalLengthMm: 15.447,
      glass: "J-BAF10 / N-BAF10 class",
      role: "Positive member of the G3 inner-focus doublet.",
      cemented: "D3",
    },
    {
      id: 11,
      name: "L401",
      label: "L401",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.57,
      focalLengthMm: 18.334,
      glass: "J-FKH1 (HIKARI)",
      role: "ED positive lens at the front of G4.",
      cemented: "D4",
    },
    {
      id: 12,
      name: "L402",
      label: "L402",
      type: "Negative Meniscus",
      nd: 2.00069,
      vd: 25.46,
      focalLengthMm: -27.364,
      glass: "J-LASFH17 / TAFD40 class",
      role: "HRI negative member paired with L401.",
      cemented: "D4",
    },
    {
      id: 13,
      name: "L403",
      label: "L403",
      type: "Positive Meniscus",
      nd: 1.84666,
      vd: 23.8,
      focalLengthMm: 21.665,
      glass: "S-TIH53 equivalent (Hikari J-SF03 class)",
      role: "Positive member of the negative VR doublet.",
      cemented: "D5",
    },
    {
      id: 14,
      name: "L404",
      label: "L404",
      type: "Biconcave Negative (Asph)",
      nd: 1.77377,
      vd: 47.25,
      focalLengthMm: -12.302,
      glass: "M-TAF401 (HOYA; moldable lanthanum-flint equivalent)",
      role: "Negative aspherical member of the VR doublet.",
      cemented: "D5",
    },
    {
      id: 15,
      name: "L405",
      label: "L405",
      type: "Biconvex Positive",
      nd: 1.56883,
      vd: 56,
      focalLengthMm: 22.306,
      glass: "N-BAK4 equivalent (Hikari J-BAK4 class)",
      role: "Air-spaced positive relay singlet.",
    },
    {
      id: 16,
      name: "L406",
      label: "L406",
      type: "Biconvex Positive",
      nd: 1.51742,
      vd: 52.2,
      focalLengthMm: 22.307,
      glass: "E-CF6 equivalent (Hikari J-KF6 class)",
      role: "Positive member of a net-negative relay doublet.",
      cemented: "D6",
    },
    {
      id: 17,
      name: "L407",
      label: "L407",
      type: "Biconcave Negative",
      nd: 1.90366,
      vd: 31.27,
      focalLengthMm: -11.059,
      glass: "TAFD25 equivalent (Hikari J-LASFH13 class)",
      role: "Dense negative flint in the relay group.",
      cemented: "D6",
    },
    {
      id: 18,
      name: "L408",
      label: "L408",
      type: "Biconvex Positive",
      nd: 1.6727,
      vd: 32.19,
      focalLengthMm: 9.174,
      glass: "J-SF5 / SF5 class",
      role: "Strong positive rear relay element.",
      cemented: "D7",
    },
    {
      id: 19,
      name: "L409",
      label: "L409",
      type: "Negative Meniscus",
      nd: 2.00069,
      vd: 25.46,
      focalLengthMm: -15.212,
      glass: "J-LASFH17 / TAFD40 class",
      role: "HRI negative member near the image side.",
      cemented: "D7",
    },
    {
      id: 20,
      name: "L410",
      label: "L410",
      type: "Negative Meniscus (Asph)",
      nd: 1.85135,
      vd: 40.1,
      focalLengthMm: -29.307,
      glass: "M-TAFD305 moldable dense-flint class",
      role: "Final aspherical field-correction element.",
    },
  ],

  // Fig. 18A. S6A–9 span about 35 px / 6.55 mm. S8 carries the shoulder of the compound element.
  surfaces: [
    { label: "1", R: 145.1831, d: 1.7, sd: 19.9, medium: 1 },
    { label: "2", R: 36.639, d: 8.1, sd: 19.8, medium: 2 },
    { label: "3", R: -399.3519, d: 0.1, sd: 20.2 },
    { label: "4", R: 43.2076, d: 6, sd: 20.2, medium: 3 },
    { label: "5", R: "flat", sd: 19.1 },
    {
      label: "6A",
      R: 436.5967,
      d: 0.1,
      sd: 8.2,
      medium: 4,
      asphere: { K: 19, A4: 9.17458e-5, A6: -6.51986e-7, A8: 2.6989e-9, A10: -1.23751e-11 },
    },
    { label: "7", R: 87.0031, d: 1.1, sd: 8.1, medium: 5 },
    { label: "8", R: 8.3001, d: 5.35, sd: 6.1, rimExtensionSd: 8.1 },
    { label: "9", R: -12.6073, d: 1, sd: 5.3, medium: 6 },
    { label: "10", R: -32.7993, d: 0.8, sd: 5.4 },
    { label: "11", R: 41.1197, d: 2.95, sd: 5.5, medium: 7 },
    { label: "12", R: -19.6043, d: 0.9, sd: 5.5, medium: 8 },
    { label: "13", R: -73.1316, sd: 5.5 },
    { label: "STO", R: "flat" },
    { label: "15", R: 22.3725, d: 0.9, sd: 5.55, medium: 9 },
    { label: "16", R: 12.2299, d: 3.45, sd: 5.55, medium: 10 },
    { label: "17", R: -59.6992, sd: 5.8 },
    { label: "18", R: 13.739, d: 3.6, sd: 6.25, medium: 11 },
    { label: "19", R: -24.8201, d: 0.9, sd: 6.05, medium: 12 },
    { label: "20", R: -270.0138, d: 2.2, sd: 6.05 },
    { label: "21", R: -117.0547, d: 2.05, sd: 5.85, medium: 13 },
    { label: "22", R: -15.985, d: 1, sd: 5.85, medium: 14 },
    {
      label: "23A",
      R: 24.175,
      d: 2.0836,
      sd: 5.85,
      asphere: {
        K: -0.5177,
        A4: -7.24815e-6,
        A6: -3.60139e-7,
        A8: 4.0563e-9,
        A10: 0,
      },
    },
    { label: "24", R: 66.3654, d: 2.8, sd: 6.0, medium: 15 },
    { label: "25", R: -15.4473, d: 0.1, sd: 6.1 },
    { label: "26", R: 44.9939, d: 2.75, sd: 6.05, medium: 16 },
    { label: "27", R: -15.2012, d: 0.9, sd: 5.75, medium: 17 },
    { label: "28", R: 29.9926, d: 0.3, sd: 5.75 },
    { label: "29", R: 14.6093, d: 5.05, sd: 5.85, medium: 18 },
    { label: "30", R: -9.1997, d: 0.9, sd: 5.45, medium: 19 },
    { label: "31", R: -24.3892, d: 1.4, sd: 5.45 },
    { label: "32", R: -12.8617, d: 1, sd: 5.25, medium: 20 },
    {
      label: "33A",
      R: -27.4946,
      sd: 5.35,
      asphere: { K: -21, A4: -1.2278e-4, A6: 8.2836e-7, A8: -6.05245e-9, A10: -9.88805e-11 },
    },
  ],

  zoom: {
    // (moved from publishedStations) The close-focus row is source-tabulated.
    stations: [
      { focalLengthMm: 10.3026, nominalFNumber: 4.12, closeFocusM: 0.398, label: "Wide", published: true, publishedFocus: [1] },
      { focalLengthMm: 30, nominalFNumber: 5.48, closeFocusM: 0.498, published: true, publishedFocus: [1] },
      { focalLengthMm: 96.99284, nominalFNumber: 5.81, closeFocusM: 0.698, label: "Tele", published: true, publishedFocus: [1] },
    ],
    step: 0.004,
  },
  sensorStack: {
    source: "airEquivalent",
    note: "The source describes the low-pass filter without a separate layer in the modeled table. The last gap represents the path to the image in air.",
  },

  focus: {
    closeFocusM: 0.398,
    description:
      "Inner focus by G3 (L31/L32 cemented doublet). Close-focus offsets are taken from the numerically identical Example 3.",
  },

  gaps: {
    "5": {
      label: "D5",
      values: [
        [2.10606, 2.10606],
        [20.13084, 20.13084],
        [40.20889, 40.20889],
      ],
    },
    "13": {
      label: "D13",
      values: [
        [19.66416, 19.66416],
        [6.24359, 6.24359],
        [1.8, 1.8],
      ],
    },
    STO: {
      label: "D14",
      values: [
        [4.27874, 4.983],
        [4.97381, 5.899],
        [1.8, 5.217],
      ],
    },
    "17": {
      label: "D17",
      values: [
        [3.43763, 2.733],
        [2.74256, 1.818],
        [5.91637, 2.499],
      ],
    },
    "33A": {
      label: "BF",
      values: [
        [14.05688, 14.05688],
        [27.80535, 27.80535],
        [34.11509, 34.11509],
      ],
    },
  },

  aperture: { fStops: [4, 5.6, 8, 11, 16] },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "5" },
    { text: "G2", fromSurface: "6A", toSurface: "13" },
    { text: "G3", fromSurface: "15", toSurface: "17" },
    { text: "G4", fromSurface: "18", toSurface: "33A" },
  ],
  doublets: [
    { text: "L11-L12", fromSurface: "1", toSurface: "3" },
    { text: "L21 resin/glass", fromSurface: "6A", toSurface: "8" },
    { text: "L23-L24", fromSurface: "11", toSurface: "13" },
    { text: "L31-L32", fromSurface: "15", toSurface: "17" },
    { text: "L401-L402", fromSurface: "18", toSurface: "20" },
    { text: "L403-L404", fromSurface: "21", toSurface: "23A" },
    { text: "L406-L407", fromSurface: "26", toSurface: "28" },
    { text: "L408-L409", fromSurface: "29", toSurface: "31" },
  ],

  layout: { scFill: 0.72, yScFill: 0.44 },
} satisfies LensDataV2Input;

export default LENS_DATA;
