import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 2003/0189767 A1 (Achtner, Noffke, Gängler, Schmidt, Möller), Example 6: Table 6 and Fig. 9, printed in
 * millimeters for f = 5.20 mm. No scale is applied. Every radius, thickness, index and Abbe number is as printed. The
 * table computes f = 5.198 mm. Its paraxial focus lies 0.007 mm behind the printed image plane, which is kept.
 *
 * PRODUCT: the patent describes a series of six lenses with the focal lengths of the six DigiPrimes announced in 2002.
 * Zeiss's data for the 5mm T1.9 (19 elements in 13 groups, field angles, aperture) agree with Example 6. No Zeiss
 * document names the patent, and no section drawing of the 5 mm is known.
 *
 * ASSIGNEE: the front page names none. An assignment of this application to Carl-Zeiss-Stiftung, dated 27 April to
 * 16 May 2003, was recorded on 9 June 2003, before publication (record of the grant, US 7,016,120 B2).
 *
 * ASPHERE: surface 2 has "development constants" A, B and C in the patent, without an equation or a conic. They are
 * read as the h^4, h^6 and h^8 terms on a sphere, because that reproduces the profile drawn in Fig. 9 (0.18 mm RMS out
 * to a height of 24 mm). A conic constant of 1 would change the profile by only 0.013 mm there.
 *
 * CAMERA PRISM: surfaces 36 to 38 are the camera's beam-splitter prism (numeral 5), listed as 33 mm and 13.2 mm of
 * glass in contact. They are rear plates here. The flat air-to-air planes 1, 35 and 39 are neither glass nor stops and
 * are merged: 0.520 + 7.600 = 8.120 mm ahead of the prism and 0.860 + 1.000 = 1.860 mm behind it.
 *
 * FOCUS (calculated): the patent names surfaces 10 to 17 as the focusing group, gives 0.5 m from object to image as
 * the near limit and prints spacings for infinity only. The travel is calculated so that each near distance focuses on
 * the printed image plane: 0.469 mm toward the object at 0.909 m and 1.023 mm at 0.5 m.
 *
 * APERTURE: the patent prints no f-number. Zeiss's T1.9 is a transmission value; a period DigiPrime data table names
 * the 5 mm "Distagon 1.7", which the model uses. The iris radius is the paraxial 9.45 mm, so exactly traced rays give
 * a beam of about f/1.76. The axial ray drawn in Fig. 9 (9.41 mm at the iris) agrees with that beam.
 *
 * CLEAR RADII: measured on Fig. 9, to about 0.2 mm. The figure ends the curves of surfaces 3, 9 and 20 at about 18.0,
 * 8.1 and 8.1 mm, each read to 0.3 or 0.4 mm, and continues them as flat lands. The model uses 18.3, 8.5 and 8.2 mm,
 * the upper part of those readings, because smaller ends would take light from the edge of the field.
 *
 * GLASS: the patent prints no glass names. Its indices are the catalog curves at 587.0 nm, not at the d line
 * (587.56 nm), and its Abbe numbers match ten of the thirteen glasses to 0.01. The names given to L3 and L4, to L5 and
 * L17, and to L15, L18 and L19 fit in index only; their Abbe numbers differ by 0.05 to 0.08.
 */
const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-digiprime-5mm-t19",
  maker: "Carl Zeiss Oberkochen",
  name: "CARL ZEISS DIGIPRIME 5mm T1.9",
  subtitle: "US 2003/0189767 A1, Example 6 — Carl Zeiss / Achtner, Noffke, Gängler, Schmidt, Möller",
  visible: true,

  catalog: {
    lensMounts: ["b4"],
    imageFormat: "2-3-inch-type",
    specs: [
      "19 ELEMENTS / 13 GROUPS",
      "1 ASPHERICAL ELEMENT",
      "5 ANOMALOUS-DISPERSION ELEMENTS",
      "DESIGN f = 5.20 mm",
      "GEOMETRIC f/1.7",
      "94.2° FIELD",
    ],
    elementCount: 19,
    groupCount: 13,
    focalLengthMm: { marketing: 5, design: 5.2 },
    fNumber: { marketing: 1.7, design: 1.7 },
    closeFocusM: { marketing: 0.5 },
  },

  source: {
    patentNumber: "US 2003/0189767 A1",
    example: { label: "Example 6", id: "6" },
    patentYear: 2003,
    authors: ["Bertram Achtner", "Jürgen Noffke", "Dietmar Gängler", "Elke Schmidt", "Bo Möller"],
    assignees: ["Carl-Zeiss-Stiftung"],
    omissions: [
      {
        kind: "asphere-equation",
        surfaces: ["2A"],
        note: "The patent prints three development constants A, B and C for this surface, without an equation or a conic constant. The model reads them as the h^4, h^6 and h^8 terms added to a sphere, which reproduces the profile drawn in Fig. 9.",
      },
    ],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Neg. Meniscus (1× Asph)",
      nd: 1.74402,
      vd: 44.85,
      indexReference: "d",
      focalLengthMm: -35.37,
      glass: "N-LAF2 (Schott)",
      role: "Front meniscus. Its strongly curved rear face bends the wide field toward the axis, and the aspherical front face corrects distortion and oblique aberrations.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.88306,
      vd: 40.76,
      indexReference: "d",
      focalLengthMm: -14.61,
      glass: "S-LAH58 (OHARA)",
      cemented: "C1",
      role: "High-index negative half of the first cemented pair; the strongest negative element of the front group.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.54817,
      vd: 45.85,
      indexReference: "d",
      focalLengthMm: 27.04,
      glass: "S-TIL1 (OHARA)",
      cemented: "C1",
      role: "Positive half of the first cemented pair; offsets part of the color of L1 and L2.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.54817,
      vd: 45.85,
      indexReference: "d",
      focalLengthMm: 24.24,
      glass: "S-TIL1 (OHARA)",
      cemented: "C2",
      role: "Positive half of the second cemented pair.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.49702,
      vd: 81.63,
      indexReference: "d",
      focalLengthMm: -19.3,
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent calls the 1.49702 glass a fluor crown with an abnormal dispersion (paragraph 0065).",
      cemented: "C2",
      role: "Negative half of the second cemented pair, in fluor crown, which adds little color for its negative power.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.88306,
      vd: 40.76,
      indexReference: "d",
      focalLengthMm: -19.64,
      glass: "S-LAH58 (OHARA)",
      cemented: "C3",
      role: "Negative half of the cemented pair at the front of the focusing group.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.59275,
      vd: 35.31,
      indexReference: "d",
      focalLengthMm: 14.8,
      glass: "S-FTM16 (OHARA)",
      cemented: "C3",
      role: "Positive half of the same pair; the strongest positive element of the lens.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.88306,
      vd: 40.76,
      indexReference: "d",
      focalLengthMm: -15.68,
      glass: "S-LAH58 (OHARA)",
      role: "Single negative lens between the two cemented pairs of the focusing group.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Negative Meniscus",
      nd: 1.923,
      vd: 18.9,
      indexReference: "d",
      focalLengthMm: -44.96,
      glass: "S-NPH2 (OHARA)",
      cemented: "C4",
      role: "Negative half of the cemented pair at the rear of the focusing group, in very dense flint.",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.63985,
      vd: 34.47,
      indexReference: "d",
      focalLengthMm: 17.47,
      glass: "S-TIM27 (OHARA)",
      cemented: "C4",
      role: "Positive half of the same pair, which leads the beam into the fixed rear group.",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.65416,
      vd: 39.63,
      indexReference: "d",
      focalLengthMm: 23.12,
      glass: "KZFSN5 (Schott)",
      role: "Positive lens at the front of the fixed rear group.",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Biconcave Negative",
      nd: 1.78595,
      vd: 44.2,
      indexReference: "d",
      focalLengthMm: -9.38,
      glass: "S-LAH51 (OHARA)",
      cemented: "C5",
      role: "Long negative half of the cemented pair ahead of the iris; the strongest element of the lens.",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Biconvex Positive",
      nd: 1.75528,
      vd: 27.51,
      indexReference: "d",
      focalLengthMm: 21.34,
      glass: "S-TIH4 (OHARA)",
      cemented: "C5",
      role: "Positive half of the pair ahead of the iris.",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Plano-Concave",
      nd: 1.83411,
      vd: 37.3,
      indexReference: "d",
      focalLengthMm: -56.73,
      glass: "N-LASF40 (Schott)",
      role: "Thick plano-concave lens directly behind the iris; it spreads the beam before the positive lenses that follow.",
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Biconvex Positive",
      nd: 1.45601,
      vd: 90.34,
      indexReference: "d",
      focalLengthMm: 50.4,
      glass: "S-FPL52 (OHARA)",
      apd: "inferred",
      apdNote: "The index and Abbe number are those of a fluorophosphate crown with abnormal dispersion.",
      role: "Positive lens in very low dispersion glass; starts to converge the beam behind the iris.",
    },
    {
      id: 16,
      name: "L16",
      label: "Element 16",
      type: "Negative Meniscus",
      nd: 1.80106,
      vd: 34.97,
      indexReference: "d",
      focalLengthMm: -43.33,
      glass: "S-LAM66 (OHARA)",
      cemented: "C6",
      role: "Negative half of the last cemented pair.",
    },
    {
      id: 17,
      name: "L17",
      label: "Element 17",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.63,
      indexReference: "d",
      focalLengthMm: 42.43,
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent calls the 1.49702 glass a fluor crown with an abnormal dispersion (paragraph 0065).",
      cemented: "C6",
      role: "Positive half of the last cemented pair, in fluor crown.",
    },
    {
      id: 18,
      name: "L18",
      label: "Element 18",
      type: "Biconvex Positive",
      nd: 1.45601,
      vd: 90.34,
      indexReference: "d",
      focalLengthMm: 96.05,
      glass: "S-FPL52 (OHARA)",
      apd: "inferred",
      apdNote: "The index and Abbe number are those of a fluorophosphate crown with abnormal dispersion.",
      role: "First of the two single positive lenses that the patent places ahead of the camera prism.",
    },
    {
      id: 19,
      name: "L19",
      label: "Element 19",
      type: "Biconvex Positive",
      nd: 1.45601,
      vd: 90.34,
      indexReference: "d",
      focalLengthMm: 61.01,
      glass: "S-FPL52 (OHARA)",
      apd: "inferred",
      apdNote: "The index and Abbe number are those of a fluorophosphate crown with abnormal dispersion.",
      role: "Second single positive lens. It helps send the principal rays nearly parallel to the axis into the prism.",
    },
  ],

  surfaces: [
    { label: "2A", R: 147.3, d: 4, sd: 25.8, medium: 1, asphere: { K: 0, A4: 1.12e-5, A6: -8.92e-9, A8: 7.78e-12 } },
    { label: "3", R: 22.067, d: 22.19, sd: 18.3, rimExtensionSd: 25.8 },
    { label: "4", R: -33.018, d: 3, sd: 11.4, medium: 2 },
    { label: "5", R: 22.067, d: 7, sd: 11.4, medium: 3 },
    { label: "6", R: -40.098, d: 6.55, sd: 10.8 },
    { label: "7", R: 50.119, d: 6.3, sd: 9.9, medium: 4 },
    { label: "8", R: -17.278, d: 2, sd: 9.9, medium: 5 },
    { label: "9", R: 22.387, sd: 8.5, rimExtensionSd: 9.7 },
    { label: "10", R: 91.07, d: 3.2, sd: 8.8, medium: 6 },
    { label: "11", R: 14.33, d: 6.7, sd: 8.8, medium: 7 },
    { label: "12", R: -18.701, d: 1.52, sd: 8.8 },
    { label: "13", R: -22.876, d: 2, sd: 8.85, medium: 8 },
    { label: "14", R: 36.517, d: 2.02, sd: 8.85 },
    { label: "15", R: 19.387, d: 3, sd: 9.95, medium: 9 },
    { label: "16", R: 12.232, d: 6.85, sd: 9.95, medium: 10 },
    { label: "17", R: -101.08, sd: 9.5 },
    { label: "18", R: 36.517, d: 5.7, sd: 9.8, medium: 11 },
    { label: "19", R: -24.231, d: 4.03, sd: 9.8 },
    { label: "20", R: -17.655, d: 16.6, sd: 8.2, rimExtensionSd: 10.0, medium: 12 },
    { label: "21", R: 17.911, d: 5.7, sd: 10.0, medium: 13 },
    { label: "22", R: -139.24, d: 2.06, sd: 10.1 },
    { label: "STO", R: "flat", d: 1.95 },
    { label: "24", R: "flat", d: 23, sd: 11.95, medium: 14 },
    { label: "25", R: 47.315, d: 1.53, sd: 11.95 },
    { label: "26", R: 39.242, d: 6.23, sd: 13.0, medium: 15 },
    { label: "27", R: -52.708, d: 0.5, sd: 13.0 },
    { label: "28", R: 160.79, d: 2, sd: 13.0, medium: 16 },
    { label: "29", R: 28.387, d: 6.8, sd: 13.4, medium: 17 },
    { label: "30", R: -75.531, d: 0.5, sd: 13.4 },
    { label: "31", R: 95.775, d: 4.85, sd: 13.4, medium: 18 },
    { label: "32", R: -79.433, d: 0.51, sd: 13.4 },
    { label: "33", R: 39.525, d: 5.65, sd: 13.4, medium: 19 },
    { label: "34", R: -89.769, d: 8.12, sd: 13.4 },
  ],

  focus: {
    closeFocusM: 0.5,
    keyframes: [0, 0.55, 1],
    description:
      "Internal focus: elements 6 to 10, two cemented pairs with a single lens between them, move 1.02 mm toward the subject from infinity to 0.5 m. The patent names the group and the 0.5 m limit and prints the infinity spacings only; the travel is calculated.",
  },

  gaps: {
    "9": { label: "D9", values: [[4.066, 3.597, 3.0429]] },
    "17": { label: "D17", values: [[1.924, 2.393, 2.9471]] },
  },

  aperture: { nominalFNumber: 1.7, fStops: [1.7, 2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16, blades: 9 },

  projection: { kind: "rectilinear", fullFieldDeg: 94.2, maxTraceFieldDeg: 47.1 },

  rearPlates: [
    {
      label: "P1",
      thicknessMm: 33,
      nd: 1.60863,
      vd: 46.44,
      glass: "BAF52 (Schott)",
      gapAfterMm: 0,
      source: "US 2003/0189767 A1, Example 6, Table 6, surfaces 36 and 37",
      identity: {
        role: "prism",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent places the beam splitter prism 5, which separates the image into color channels, in the camera behind the lens (paragraph 0030). Table 6 lists it as two flat glass blocks in contact; this is the first.",
      },
    },
    {
      label: "P2",
      thicknessMm: 13.2,
      nd: 1.51682,
      vd: 64.17,
      glass: "N-BK7 (Schott)",
      gapAfterMm: 1.86,
      source: "US 2003/0189767 A1, Example 6, Table 6, surfaces 37 to 40",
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
    note: "The two plates stand for the beam-splitter prism of a three-sensor camera. The patent lists no separate sensor glass.",
  },

  groups: [
    { text: "FRONT", fromSurface: "2A", toSurface: "9" },
    { text: "FOCUS", fromSurface: "10", toSurface: "17" },
    { text: "REAR", fromSurface: "18", toSurface: "34" },
  ],
  doublets: [
    { text: "C1", fromSurface: "4", toSurface: "6" },
    { text: "C2", fromSurface: "7", toSurface: "9" },
    { text: "C3", fromSurface: "10", toSurface: "12" },
    { text: "C4", fromSurface: "15", toSurface: "17" },
    { text: "C5", fromSurface: "20", toSurface: "22" },
    { text: "C6", fromSurface: "28", toSurface: "30" },
  ],

  layout: { scFill: 0.7, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
