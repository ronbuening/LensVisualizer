import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Carl Zeiss DigiPrime 7mm T1.6: US 2003/0189767 A1, Example 5 (Table 5, Fig. 8), printed in millimeters and used
 * unscaled. 18 elements in 14 groups, all spherical, for three-sensor cameras of the 2/3-inch format.
 *
 * Assignee: the front page names none. An assignment of this application to Carl-Zeiss-Stiftung was recorded on
 * 9 June 2003, before publication.
 *
 * Every radius, thickness, index and Abbe number is as printed. Surface numbers are the patent's. Its flat surfaces
 * 1, 10, 18, 19, 26, 39 and 43 have air on both sides and are neither glass nor stops, so their distances are added
 * to the adjacent air: 4.092 + 0 + 7 = 11.092 mm behind surface 17, 1.14 + 7.6 = 8.74 mm behind surface 38 and
 * 0.86 + 1 = 1.86 mm ahead of the image.
 *
 * Camera glass: surfaces 40 to 42 are the camera's beam splitter prism, listed as straight blocks of 33 mm and
 * 13.2 mm in contact. They are rear plates here: traced, not drawn, and not counted as elements.
 *
 * Image plane: as printed, 1.86 mm behind the prism. The paraxial d-line focus lies 0.015 mm farther back; the f/1.5
 * marginal ray crosses the axis on the printed plane.
 *
 * Aperture: the patent prints no f-number. f/1.5 is the geometric aperture in an early DigiPrime data table
 * ("Distagon 1.5"), and the axial beam drawn in Fig. 8 agrees with it. T1.6 is a transmission rating. The iris
 * (surface 25) is as printed; its radius is calculated for f/1.5.
 *
 * Focus: the patent names surfaces 10 to 17 as the focus group and 0.5 m as the close limit, and prints spacings for
 * infinity only. The two near rows are calculated so that the paraxial focus lies on the printed image plane: the
 * group moves toward the object by 0.627 mm at 0.833 m and by 1.183 mm at 0.5 m.
 *
 * Clear radii are measured on Fig. 8, to about 0.2 mm. The figure ends the curves of surfaces 5, 7, 12 and 17 short
 * of the element's edge and continues them as flat lands, read to about 0.3 mm. Surface 17 is the least certain: its
 * curve ends between 9.4 and 10.4 mm.
 *
 * Glass: the patent prints no glass names. Its indices are the catalog curves at 587.0 nm, not at the d line
 * (587.56 nm), and its Abbe numbers match eleven of the twelve glasses to 0.01. The twelfth is L7: 1.51115 / 60.41 is
 * Schott K7. The model has no curve of it, and Sumita K7 (60.50) stands in.
 *
 * Product: the patent describes a series of six lenses with the focal lengths of the first six DigiPrimes, and
 * Zeiss's own element and group counts, field angles and apertures agree with the example for each. No Zeiss document
 * names the patent.
 */
const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-digiprime-7mm-t16",
  maker: "Carl Zeiss Oberkochen",
  name: "CARL ZEISS DIGIPRIME 7mm T1.6",
  subtitle: "US 2003/0189767 A1, Example 5 — Carl Zeiss / Achtner, Noffke, Gängler, Schmidt, Möller",
  visible: true,

  catalog: {
    lensMounts: ["b4"],
    imageFormat: "2-3-inch-type",
    specs: [
      "18 ELEMENTS / 14 GROUPS",
      "ALL SPHERICAL",
      "7 ANOMALOUS-DISPERSION ELEMENTS",
      "DESIGN f = 7.05 mm",
      "GEOMETRIC f/1.5",
      "76.6° FIELD",
    ],
    elementCount: 18,
    groupCount: 14,
    focalLengthMm: { marketing: 7, design: 7.05 },
    fNumber: { marketing: 1.5, design: 1.5 },
    closeFocusM: { marketing: 0.5 },
  },

  source: {
    patentNumber: "US 2003/0189767 A1",
    example: { label: "Example 5", id: "5" },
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
      type: "Positive Meniscus",
      nd: 1.72007,
      vd: 50.62,
      focalLengthMm: 299.24,
      glass: "N-LAK10 (Schott)",
      apd: false,
      role: "Large, weak positive front element of the fixed front group.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.49702,
      vd: 81.54,
      focalLengthMm: -70.41,
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent calls its 1.49702 glass a fluor crown with abnormal dispersion (paragraph 0065).",
      role: "Low-dispersion negative meniscus that starts to turn the wide field toward the axis.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.80819,
      vd: 22.76,
      focalLengthMm: -37.21,
      glass: "S-NPH1 (OHARA)",
      apd: false,
      role: "Second negative meniscus of the front group, in dense flint.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.71743,
      vd: 29.51,
      focalLengthMm: 41.31,
      glass: "SF1 (Schott)",
      apd: false,
      role: "Positive flint element that closes the front group.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 1.49702,
      vd: 81.54,
      focalLengthMm: -41.78,
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent calls its 1.49702 glass a fluor crown with abnormal dispersion (paragraph 0065).",
      role: "Low-dispersion negative meniscus at the front of the focus group.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.49702,
      vd: 81.54,
      focalLengthMm: -36.07,
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent calls its 1.49702 glass a fluor crown with abnormal dispersion (paragraph 0065).",
      role: "Low-dispersion negative half of the focus group's cemented pair.",
      cemented: "C1",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.51115,
      vd: 60.41,
      focalLengthMm: 23.19,
      glass: "K7 (Sumita)",
      apd: false,
      role: "Thick positive half of the focus group's cemented pair.",
      cemented: "C1",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.49702,
      vd: 81.54,
      focalLengthMm: -35.34,
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent calls its 1.49702 glass a fluor crown with abnormal dispersion (paragraph 0065).",
      role: "Low-dispersion negative element that closes the focus group.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.64774,
      vd: 33.85,
      focalLengthMm: 43.12,
      glass: "SF2 (Schott)",
      apd: false,
      role: "Fixed positive element between the focus group and the iris.",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconcave Negative",
      nd: 1.80425,
      vd: 46.5,
      focalLengthMm: -14.75,
      glass: "N-LASF44 (Schott)",
      apd: false,
      role: "High-index negative half of the cemented pair ahead of the iris.",
      cemented: "C2",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.60347,
      vd: 38.03,
      focalLengthMm: 25.28,
      glass: "F5 (Schott)",
      apd: false,
      role: "Positive flint half of the cemented pair ahead of the iris.",
      cemented: "C2",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Biconcave Negative",
      nd: 1.83507,
      vd: 43.13,
      focalLengthMm: -27.1,
      glass: "N-LASF41 (Schott)",
      apd: false,
      role: "High-index negative half of the first cemented pair behind the iris.",
      cemented: "C3",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Positive Meniscus",
      nd: 1.75528,
      vd: 27.58,
      focalLengthMm: 38.35,
      glass: "SF4 (Schott)",
      apd: false,
      role: "Thick positive flint half of the first cemented pair behind the iris.",
      cemented: "C3",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.48751,
      vd: 70.4,
      focalLengthMm: 43.19,
      glass: "N-FK5 (Schott)",
      apd: false,
      role: "Positive crown element between the two rear cemented pairs.",
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Biconcave Negative",
      nd: 1.80106,
      vd: 34.97,
      focalLengthMm: -31.69,
      glass: "S-LAM66 (OHARA)",
      apd: false,
      role: "Negative half of the second cemented pair behind the iris.",
      cemented: "C4",
    },
    {
      id: 16,
      name: "L16",
      label: "Element 16",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      focalLengthMm: 43.57,
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent calls its 1.49702 glass a fluor crown with abnormal dispersion (paragraph 0065).",
      role: "Low-dispersion positive half of the second cemented pair behind the iris.",
      cemented: "C4",
    },
    {
      id: 17,
      name: "L17",
      label: "Element 17",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      focalLengthMm: 78.11,
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent calls its 1.49702 glass a fluor crown with abnormal dispersion (paragraph 0065).",
      role: "First of the two single positive elements at the image end, in low-dispersion glass.",
    },
    {
      id: 18,
      name: "L18",
      label: "Element 18",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      focalLengthMm: 72.57,
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent calls its 1.49702 glass a fluor crown with abnormal dispersion (paragraph 0065).",
      role: "Last element: the second single positive lens at the image end, in low-dispersion glass.",
    },
  ],

  surfaces: [
    { label: "2", R: 199.53, d: 6.3, sd: 38.45, medium: 1 },
    { label: "3", R: 2660.7, d: 0.35, sd: 38.45 },
    { label: "4", R: 74.989, d: 3.0, sd: 30.0, medium: 2 },
    { label: "5", R: 23.544, d: 14.0, sd: 20.6, rimExtensionSd: 30.0 },
    { label: "6", R: 258.52, d: 3.0, sd: 20.75, medium: 3 },
    { label: "7", R: 26.799, d: 6.05, sd: 16.9, rimExtensionSd: 20.75 },
    { label: "8", R: 57.461, d: 8.4, sd: 18.35, medium: 4 },
    { label: "9", R: -57.461, sd: 18.35 },
    { label: "11", R: 307.26, d: 3.0, sd: 15.8, medium: 5 },
    { label: "12", R: 19.387, d: 7.0, sd: 12.9, rimExtensionSd: 15.8 },
    { label: "13", R: -1412.5, d: 3.0, sd: 13.6, medium: 6 },
    { label: "14", R: 18.171, d: 17.4, sd: 13.6, medium: 7 },
    { label: "15", R: -23.041, d: 0.4, sd: 13.6 },
    { label: "16", R: -50.481, d: 2.5, sd: 12.1, medium: 8 },
    { label: "17", R: 27.384, sd: 9.5, rimExtensionSd: 12.1 },
    { label: "20", R: 55.033, d: 4.15, sd: 9.9, medium: 9 },
    { label: "21", R: -55.033, d: 1.65, sd: 9.9 },
    { label: "22", R: -33.982, d: 2.0, sd: 9.05, medium: 10 },
    { label: "23", R: 18.701, d: 5.0, sd: 8.8, medium: 11 },
    { label: "24", R: -74.452, d: 15.2, sd: 8.8 },
    { label: "STO", R: "flat", d: 4.5 },
    { label: "27", R: -275.82, d: 2.7, sd: 12.55, medium: 12 },
    { label: "28", R: 24.76, d: 13.2, sd: 12.55, medium: 13 },
    { label: "29", R: 131.45, d: 0.56, sd: 14.1 },
    { label: "30", R: 54.639, d: 8.3, sd: 14.9, medium: 14 },
    { label: "31", R: -32.546, d: 0.2, sd: 14.9 },
    { label: "32", R: -97.163, d: 3.0, sd: 15.1, medium: 15 },
    { label: "33", R: 34.843, d: 8.25, sd: 15.1, medium: 16 },
    { label: "34", R: -52.708, d: 0.2, sd: 15.55 },
    { label: "35", R: 71.306, d: 5.75, sd: 15.85, medium: 17 },
    { label: "36", R: -82.937, d: 0.2, sd: 15.85 },
    { label: "37", R: 38.404, d: 6.05, sd: 15.8, medium: 18 },
    { label: "38", R: -562.34, d: 8.74, sd: 15.8 },
  ],

  focus: {
    closeFocusM: 0.5,
    keyframes: [0, 0.6, 1],
    description:
      "Internal focus: elements 5 to 8 move together toward the object while the front group, the iris, the rear group and the image plane stay fixed. The patent names this group and a 0.5 m close limit but prints spacings for infinity only; the 1.18 mm travel to 0.5 m is calculated.",
  },

  gaps: {
    "9": { label: "D9", values: [[2.408, 1.7812, 1.2246]] },
    "17": { label: "D17", values: [[11.092, 11.7188, 12.2754]] },
  },

  aperture: { nominalFNumber: 1.5, fStops: [1.5, 2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16, blades: 9 },

  projection: { kind: "rectilinear", fullFieldDeg: 76.6, maxTraceFieldDeg: 38.3 },

  rearPlates: [
    {
      label: "P1",
      thicknessMm: 33,
      nd: 1.60863,
      vd: 46.44,
      glass: "BAF52 (Schott)",
      gapAfterMm: 0,
      source: "US 2003/0189767 A1, Table 5, surfaces 40–41",
      identity: {
        role: "prism",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent's reference numeral 5 is the prism arrangement of the HDTV camera, a beam splitter that separates the image into color channels (paragraphs 0030 and 0050). Table 5 lists it as two flat glass blocks in contact; this is the first.",
      },
    },
    {
      label: "P2",
      thicknessMm: 13.2,
      nd: 1.51682,
      vd: 64.17,
      glass: "N-BK7 (Schott)",
      gapAfterMm: 1.86,
      source: "US 2003/0189767 A1, Table 5, surfaces 41–44",
      identity: {
        role: "prism",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent's reference numeral 5 is the prism arrangement of the HDTV camera, a beam splitter that separates the image into color channels (paragraphs 0030 and 0050). Table 5 lists it as two flat glass blocks in contact; this is the second.",
      },
    },
  ],
  sensorStack: {
    source: "unresolved",
    note: "The two plates stand for the color-separation prism of a three-sensor camera. The patent lists no separate cover glass or filter on the sensors.",
  },

  groups: [
    { text: "FRONT", fromSurface: "2", toSurface: "9" },
    { text: "FOCUS", fromSurface: "11", toSurface: "17" },
    { text: "REAR", fromSurface: "20", toSurface: "38" },
  ],
  doublets: [
    { text: "C1", fromSurface: "13", toSurface: "15" },
    { text: "C2", fromSurface: "22", toSurface: "24" },
    { text: "C3", fromSurface: "27", toSurface: "29" },
    { text: "C4", fromSurface: "32", toSurface: "34" },
  ],

  layout: { scFill: 0.7, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
