import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * LENS DATA - CARL ZEISS DIGIPRIME DISTAGON 10mm T1.6 (scratch model of the validation pass)
 *
 * US 2003/0189767 A1, Example 4 (Table 4, Fig. 7): 17 elements in 13 groups, all spherical, unscaled.
 * Surface labels are the patent's; its surface 1 (zero distance), 33 and 37 (flat, air on both sides) are merged into the air.
 * Surfaces 34-36 are the camera's glass path (33 mm + 13.2 mm) and are the rear plates.
 * Image plane: printed, 226.000 mm behind surface 2. The paraxial focus lies 0.012 mm behind it.
 * Aperture: the patent prints no f-number; the axial rays of Fig. 7 follow f/1.5, the geometric aperture in Zeiss's own table (T1.6).
 * Focus: the patent names surfaces 8-14 as the focus group and 0.5 m object to image, no spacings. The travel is calculated:
 * 1.757 mm toward the object, image plane held.
 * Semi-diameters: read on Fig. 7 (6.01 px/mm along the axis, 5.89 px/mm across it), +/-0.3 mm.
 * Surface 13 is kept open to the element edge: the flat the figure draws from 8.6 mm would cost 9 points of corner light.
 */

const LENS_DATA = {
  schema: 2,
  key: "zeiss-digiprime-10-t16",
  maker: "Carl Zeiss Oberkochen",
  name: "CARL ZEISS DIGIPRIME DISTAGON 10mm T1.6",
  subtitle: "US 2003/0189767 A1, Example 4",

  catalog: {
    lensMounts: ["b4"],
    imageFormat: "2-3-inch-type",
    imageCircleMm: 11,
    specs: ["17 ELEMENTS / 13 GROUPS", "f = 10.01 mm", "f/1.5 (T1.6)", "2ω = 58°", "ALL SPHERICAL"],
    elementCount: 17,
    groupCount: 13,
    focalLengthMm: { marketing: 10, design: 10.01 },
    fNumber: { design: 1.5 },
    closeFocusM: { marketing: 0.5 },
  },

  source: {
    patentNumber: "US 2003/0189767 A1",
    example: { label: "Example 4", id: "4" },
    patentYear: 2003,
    authors: ["Bertram Achtner", "Jürgen Noffke", "Dietmar Gängler", "Elke Schmidt", "Bo Möller"],
    assignees: ["Carl-Zeiss-Stiftung"],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.74402,
      vd: 44.85,
      glass: "N-LAF2 (Schott)",
      role: "",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.83411,
      vd: 37.3,
      glass: "NBFD10 (Hoya; near match for Schott N-LASF40)",
      role: "",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.83507,
      vd: 43.13,
      glass: "TAFD5 (Hoya; near match for Schott N-LASF41)",
      role: "",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.56909,
      vd: 71.22,
      glass: "K-GFK70 (Sumita; near match for Schott N-PSK58)",
      role: "",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.61803,
      vd: 63.33,
      glass: "S-PHM52 (OHARA)",
      role: "",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.74104,
      vd: 52.64,
      glass: "S-LAL61 (OHARA)",
      role: "",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.61803,
      vd: 63.33,
      glass: "S-PHM52 (OHARA)",
      role: "",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.74956,
      vd: 34.95,
      glass: "LAFN7 (Schott)",
      role: "",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconcave Negative",
      nd: 1.83507,
      vd: 43.13,
      glass: "TAFD5 (Hoya; near match for Schott N-LASF41)",
      role: "",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.62009,
      vd: 36.37,
      glass: "F2 (Schott)",
      role: "",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconcave Negative",
      nd: 1.83507,
      vd: 43.13,
      glass: "TAFD5 (Hoya; near match for Schott N-LASF41)",
      role: "",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Positive Meniscus",
      nd: 1.75528,
      vd: 27.58,
      glass: "SF4 (Schott)",
      role: "",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Biconvex Positive",
      nd: 1.48751,
      vd: 70.4,
      glass: "N-FK5 (Schott)",
      role: "",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Biconcave Negative",
      nd: 1.80106,
      vd: 34.97,
      glass: "S-LAM66 (OHARA)",
      role: "",
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      glass: "S-FPL51 (OHARA)",
      role: "",
    },
    {
      id: 16,
      name: "L16",
      label: "Element 16",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      glass: "S-FPL51 (OHARA)",
      role: "",
    },
    {
      id: 17,
      name: "L17",
      label: "Element 17",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      glass: "S-FPL51 (OHARA)",
      role: "",
    },
  ],

  surfaces: [
    { label: "2", R: 937.29, d: 8, sd: 33.6, medium: 1 },
    { label: "3", R: -177.83, d: 7.08, sd: 33.6 },
    { label: "4", R: -167.88, d: 2.5, sd: 24.6, medium: 2 },
    { label: "5", R: 32.781, d: 8.76, sd: 20.4, rimExtensionSd: 24.6 },
    { label: "6", R: 269.93, d: 9.5, sd: 21.5, medium: 3 },
    { label: "7", R: -56.234, sd: 21.5 },
    { label: "8", R: 2585.2, d: 2.1, sd: 15.8, medium: 4 },
    { label: "9", R: 24.76, d: 13, sd: 13.5, rimExtensionSd: 15.8 },
    { label: "10", R: -31.851, d: 3.1, sd: 13, rimExtensionSd: 15, medium: 5 },
    { label: "11", R: 60.866, d: 11.6, sd: 15, medium: 6 },
    { label: "12", R: -27.781, d: 15.4, sd: 15.7 },
    { label: "13", R: -30.947, d: 2.6, sd: 10.2, medium: 7 },
    { label: "14", R: -349.74, sd: 10.2 },
    { label: "15", R: 60.866, d: 2.8, sd: 9.4, medium: 8 },
    { label: "16", R: -68.786, d: 2.94, sd: 9.4 },
    { label: "17", R: -26.993, d: 1.2, sd: 8.6, rimExtensionSd: 9.9, medium: 9 },
    { label: "18", R: 28.184, d: 4, sd: 9.9, medium: 10 },
    { label: "19", R: -45.973, d: 7.07, sd: 10.2 },
    { label: "STO", R: "flat", d: 4.5 },
    { label: "21", R: -275.82, d: 2.7, sd: 12.9, medium: 11 },
    { label: "22", R: 24.76, d: 13.2, sd: 12.9, medium: 12 },
    { label: "23", R: 131.45, d: 0.56, sd: 14.4 },
    { label: "24", R: 54.639, d: 8.3, sd: 15.4, medium: 13 },
    { label: "25", R: -32.546, d: 0.2, sd: 15.4 },
    { label: "26", R: -97.163, d: 3, sd: 15.5, medium: 14 },
    { label: "27", R: 34.843, d: 8.25, sd: 15.5, medium: 15 },
    { label: "28", R: -52.708, d: 0.2, sd: 15.9 },
    { label: "29", R: 71.306, d: 5.75, sd: 16.1, medium: 16 },
    { label: "30", R: -82.937, d: 0.2, sd: 16.1 },
    { label: "31", R: 38.404, d: 6.05, sd: 16.1, medium: 17 },
    { label: "32", R: -562.34, d: 8.74, sd: 16.1 },
  ],

  gaps: {
    "7": { label: "D7", values: [[10.772, 10.08, 9.0154]] },
    "14": { label: "D14", values: [[3.868, 4.56, 5.6246]] },
  },

  rearPlates: [
    {
      label: "P1",
      thicknessMm: 33,
      nd: 1.60863,
      vd: 46.44,
      gapAfterMm: 0,
      source: "US 2003/0189767 A1, Example 4, Table 4, surfaces 34-35",
      identity: {
        role: "prism",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent draws numeral 5 behind the last lens and calls it the beam splitter prism of the HDTV camera, which separates the image into the color channels.",
      },
    },
    {
      label: "P2",
      thicknessMm: 13.2,
      nd: 1.51682,
      vd: 64.17,
      glass: "N-BK7 (Schott)",
      gapAfterMm: 1.86,
      source: "US 2003/0189767 A1, Example 4, Table 4, surfaces 35-36",
      identity: {
        role: "prism",
        owner: "camera",
        basis: "stated",
        evidence:
          "Second block of the same glass path, in contact with the first; the patent's numeral 5 covers both as the camera's beam splitter prism.",
      },
    },
  ],
  sensorStack: {
    source: "unresolved",
    note: "The listed glass is the camera's color separation prism. The patent names no sensor cover glass or filter.",
  },

  focus: {
    closeFocusM: 0.5,
    keyframes: [0, 0.5, 1],
    description:
      "Internal focus: the group of elements 4 to 7 moves toward the subject. The patent names the group and the 0.5 m limit; the 1.76 mm travel is calculated.",
  },

  aperture: { nominalFNumber: 1.5, fStops: [1.5, 2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16 },

  projection: { kind: "rectilinear", fullFieldDeg: 58, maxTraceFieldDeg: 29 },

  groups: [
    { text: "FRONT", fromSurface: "2", toSurface: "7" },
    { text: "FOCUS", fromSurface: "8", toSurface: "14" },
    { text: "REAR", fromSurface: "15", toSurface: "32" },
  ],
  doublets: [
    { text: "D1", fromSurface: "10", toSurface: "12" },
    { text: "D2", fromSurface: "17", toSurface: "19" },
    { text: "D3", fromSurface: "21", toSurface: "23" },
    { text: "D4", fromSurface: "26", toSurface: "28" },
  ],

  layout: { scFill: 0.7, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
