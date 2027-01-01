import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 2003/0189767 A1 (Achtner, Noffke, Gängler, Schmidt, Möller), Example 4: Table 4 and Fig. 7, printed in
 * millimetres for f = 10.01 mm. No scale is applied. Every radius, thickness, index and Abbe number is as printed. The
 * table computes f = 10.013 mm. Its paraxial focus lies 0.012 mm behind the printed image plane, which is kept.
 *
 * PRODUCT: the patent describes a series of six lenses with the focal lengths of the six DigiPrimes announced in 2002.
 * Zeiss's data for the 10mm T1.6 (17 elements in 13 groups, field angles, aperture) agree with Example 4. No Zeiss
 * document names the patent, and no section drawing of the 10 mm was found.
 *
 * ASSIGNEE: the front page names none. An assignment of this application to Carl-Zeiss-Stiftung, dated 27 April
 * to 16 May 2003, was recorded on 9 June 2003, before publication.
 *
 * CAMERA PRISM: surfaces 34 to 36 are the camera's beam-splitter prism (numeral 5), listed as 33 mm and 13.2 mm of
 * glass in contact. They are rear plates here. The flat air-to-air planes 1, 33 and 37 are neither glass nor stops and
 * are merged: 1.140 + 7.600 = 8.740 mm ahead of the prism and 0.860 + 1.000 = 1.860 mm behind it.
 *
 * FOCUS (calculated): the patent names surfaces 8 to 14 as the focusing group, gives 0.5 m from object to image as the
 * near limit and prints spacings for infinity only. The travel is calculated to focus on the printed image plane:
 * 0.763 mm toward the object at 1 m and 1.828 mm at 0.5 m.
 *
 * APERTURE: the patent prints no f-number. Zeiss's T1.6 is a transmission value. A period DigiPrime data table names
 * the 10 mm "Distagon 1.5", and the axial rays drawn in Fig. 7 follow f/1.5. The iris is surface 20 of the table.
 *
 * CLEAR RADII: measured on Fig. 7, to about 0.3 mm. The figure ends the curves of surfaces 5, 9, 10 and 17 at 20.0,
 * 13.5, 13.0 and 8.6 mm and continues them as flat lands. It draws a land on surface 13 as well, from 8.6 mm outward.
 * That surface is left open to the edge of its element, 10.2 mm, because the drawn land would block light at the edge
 * of the field. The clear radii therefore do not all follow the figure, and no single origin is recorded for them.
 *
 * GLASS: the printed indices are not the d-line values of the catalogs but the catalog curves at 587.0 nm. For sixteen
 * of the seventeen elements and both prism blocks the named glass agrees to within 0.000005 there and to within 0.01 in
 * Abbe number. The exception is L4: K-GFK70 is 0.00001 and, by its curve, 0.12 away. The printed values are kept and
 * treated as d-line data. The names are matches by data; the patent names no glass, only the 1.49702 glass as a fluor
 * crown.
 */
const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-digiprime-10mm-t16",
  maker: "Carl Zeiss Oberkochen",
  name: "CARL ZEISS DIGIPRIME 10mm T1.6",
  subtitle: "US 2003/0189767 A1, Example 4 — Carl Zeiss / Achtner, Noffke, Gängler, Schmidt, Möller",
  visible: true,

  catalog: {
    lensMounts: ["b4"],
    imageFormat: "2-3-inch-type",
    specs: [
      "17 ELEMENTS / 13 GROUPS",
      "ALL SPHERICAL",
      "4 ANOMALOUS-DISPERSION ELEMENTS",
      "DESIGN f = 10.01 mm",
      "GEOMETRIC f/1.5",
      "58.0° FIELD",
    ],
    elementCount: 17,
    groupCount: 13,
    focalLengthMm: { marketing: 10, design: 10.01 },
    fNumber: { marketing: 1.5, design: 1.5 },
    closeFocusM: { marketing: 0.5 },
  },

  source: {
    patentNumber: "US 2003/0189767 A1",
    example: { label: "Example 4", id: "4" },
    patentYear: 2003,
    authors: ["Bertram Achtner", "Jürgen Noffke", "Dietmar Gängler", "Elke Schmidt", "Bo Möller"],
    assignees: ["Carl-Zeiss-Stiftung"],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.74402,
      vd: 44.85,
      focalLengthMm: 201.51,
      glass: "N-LAF2 (Schott)",
      role: "Large, weak positive front element; it offsets about half of the distortion of L2.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.83411,
      vd: 37.3,
      focalLengthMm: -32.69,
      glass: "N-LASF40 (Schott)",
      role: "Supplies the negative power of the front group, most of it at the strongly curved rear face.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.83507,
      vd: 43.13,
      focalLengthMm: 56.48,
      glass: "N-LASF41 (Schott)",
      role: "Positive element that, with L1, offsets L2 and leaves the front group nearly without power.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.56909,
      vd: 71.22,
      focalLengthMm: -43.94,
      glass: "K-GFK70 (Sumita)",
      apd: "inferred",
      apdNote: "The index and Abbe number are those of a fluorophosphate crown with abnormal dispersion.",
      role: "First negative element of the focusing group; its rear face opens a 13 mm air space.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.61803,
      vd: 63.33,
      focalLengthMm: -33.41,
      glass: "S-PHM52 (OHARA)",
      role: "Negative front half of the cemented pair in the focusing group.",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.74104,
      vd: 52.64,
      focalLengthMm: 27.26,
      glass: "S-LAL61 (OHARA)",
      role: "The only positive element of the focusing group, cemented to L5.",
      cemented: "C1",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.61803,
      vd: 63.33,
      focalLengthMm: -55.11,
      glass: "S-PHM52 (OHARA)",
      role: "Rear negative element of the focusing group; it spreads the beam toward the rear group.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.74956,
      vd: 34.95,
      focalLengthMm: 43.48,
      glass: "LAFN7 (Schott)",
      role: "Positive element at the front of the rear group, ahead of the iris.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconcave Negative",
      nd: 1.83507,
      vd: 43.13,
      focalLengthMm: -16.35,
      glass: "N-LASF41 (Schott)",
      role: "Strongest element of the lens; negative half of the cemented pair just ahead of the iris.",
      cemented: "C2",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.62009,
      vd: 36.37,
      focalLengthMm: 28.77,
      glass: "F2 (Schott)",
      role: "Positive flint half of the pair ahead of the iris; it offsets more than half of the power and color of L9.",
      cemented: "C2",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconcave Negative",
      nd: 1.83507,
      vd: 43.13,
      focalLengthMm: -27.1,
      glass: "N-LASF41 (Schott)",
      role: "Negative front half of the first cemented pair behind the iris.",
      cemented: "C3",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Positive Meniscus",
      nd: 1.75528,
      vd: 27.58,
      focalLengthMm: 38.35,
      glass: "SF4 (Schott)",
      role: "Thick positive meniscus of dense flint, cemented to L11.",
      cemented: "C3",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Biconvex Positive",
      nd: 1.48751,
      vd: 70.4,
      focalLengthMm: 43.19,
      glass: "N-FK5 (Schott)",
      role: "Biconvex element that begins the convergence of the beam behind the iris.",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Biconcave Negative",
      nd: 1.80106,
      vd: 34.97,
      focalLengthMm: -31.69,
      glass: "S-LAM66 (OHARA)",
      role: "Negative half of the second cemented pair; it corrects much of the axial color of the elements behind the iris.",
      cemented: "C4",
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      focalLengthMm: 43.57,
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent describes the 1.49702 glass as fluor crown with abnormal dispersion (paragraph 0065).",
      role: "Fluor crown positive half of the second cemented pair.",
      cemented: "C4",
    },
    {
      id: 16,
      name: "L16",
      label: "Element 16",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      focalLengthMm: 78.11,
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent describes the 1.49702 glass as fluor crown with abnormal dispersion (paragraph 0065).",
      role: "First of the two single positive elements ahead of the camera prism; fluor crown.",
    },
    {
      id: 17,
      name: "L17",
      label: "Element 17",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      focalLengthMm: 72.57,
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent describes the 1.49702 glass as fluor crown with abnormal dispersion (paragraph 0065).",
      role: "Rear element, fluor crown; the oblique beams leave it with their central rays nearly parallel to the axis.",
    },
  ],

  surfaces: [
    { label: "2", R: 937.29, d: 8, sd: 33.6, medium: 1 },
    { label: "3", R: -177.83, d: 7.08, sd: 33.6 },
    { label: "4", R: -167.88, d: 2.5, sd: 24.6, medium: 2 },
    { label: "5", R: 32.781, d: 8.76, sd: 20, rimExtensionSd: 24.6 },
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
    "7": { label: "D7", values: [[10.772, 10.0089, 8.944]] },
    "14": { label: "D14", values: [[3.868, 4.6311, 5.696]] },
  },

  rearPlates: [
    {
      label: "P1",
      thicknessMm: 33,
      nd: 1.60863,
      vd: 46.44,
      glass: "BAF52 (Schott)",
      gapAfterMm: 0,
      source: "US 2003/0189767 A1, Example 4, Table 4, surfaces 34 and 35",
      identity: {
        role: "prism",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent places the beam splitter prism 5, which separates the image into color channels, in the camera behind the lens (paragraph 0030). Table 4 lists it as two flat glass blocks in contact; this is the first.",
      },
    },
    {
      label: "P2",
      thicknessMm: 13.2,
      nd: 1.51682,
      vd: 64.17,
      glass: "N-BK7 (Schott)",
      gapAfterMm: 1.86,
      source: "US 2003/0189767 A1, Example 4, Table 4, surfaces 35 to 38",
      identity: {
        role: "prism",
        owner: "camera",
        basis: "stated",
        evidence:
          "Second glass block of the same prism arrangement 5, in contact with the first. EBU Tech 3294 (2002) gives 33 mm of BaF52 and 13.2 mm of BK7 for 2/3-inch HDTV cameras and counts the 13.2 mm as filters and other elements.",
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
      "Internal focus: elements 4 to 7 move toward the subject between a fixed front group and a fixed rear group. The patent names the group and the 0.5 m limit but prints no near spacings; the 1.828 mm travel is calculated.",
  },

  aperture: { nominalFNumber: 1.5, fStops: [1.5, 2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16, blades: 9 },

  projection: { kind: "rectilinear", fullFieldDeg: 58, maxTraceFieldDeg: 29 },

  groups: [
    { text: "FRONT", fromSurface: "2", toSurface: "7" },
    { text: "FOCUS", fromSurface: "8", toSurface: "14" },
    { text: "REAR", fromSurface: "15", toSurface: "32" },
  ],
  doublets: [
    { text: "C1", fromSurface: "10", toSurface: "12" },
    { text: "C2", fromSurface: "17", toSurface: "19" },
    { text: "C3", fromSurface: "21", toSurface: "23" },
    { text: "C4", fromSurface: "26", toSurface: "28" },
  ],

  layout: { scFill: 0.7, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
