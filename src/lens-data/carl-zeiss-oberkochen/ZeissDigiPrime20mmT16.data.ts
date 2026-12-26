import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Carl Zeiss DigiPrime 20mm T1.6: US 2003/0189767 A1, Example 2 (Table 2, Fig. 5), at the printed scale.
 *
 * Printed: every radius, spacing, index and Abbe number, the focal length of 20.10 mm, the iris at surface 18 and the
 * focus group, surfaces 11 to 17. Surface labels are the patent's; "STO" is its surface 18. The model gives 20.102 mm
 * and group focal lengths of -32.419, 70.706 and 37.610 mm (Table 7: -32.419, 70.705 and 37.610 mm).
 *
 * Product: the patent describes a series of six lenses, and Zeiss's own data for the DigiPrimes agree with the example
 * for each focal length. Only Example 2 is a 20 mm lens. No Zeiss document names the patent.
 *
 * Assignee: the front page names none. An assignment of this application to Carl-Zeiss-Stiftung was recorded on
 * 9 June 2003, before publication.
 *
 * Image plane: the printed one, 219.200 mm behind the first lens vertex; the paraxial focus lies 0.012 mm behind it.
 *
 * Camera glass: surfaces 30 to 32 are two flat blocks in contact (33 mm and 13.2 mm) that stand for the beam-splitter
 * prism of a three-sensor camera. They are traced as rearPlates and not drawn. Surfaces 1, 29 and 33 are flat reference
 * planes in air; 29 and 33 are merged into the spacings beside them (1.7 + 7.6 = 9.3 mm and 0.86 + 1.0 = 1.86 mm).
 *
 * Aperture: the patent prints no f-number. Zeiss calls the lens a Distagon 1.5/20, and the axial beam drawn in Fig. 5
 * enters at about f/1.5, so the iris is sized for f/1.5. The T-number in the name is a transmission rating.
 *
 * Field: 30.8° is the diagonal angle Zeiss gives. The 5.5 mm image corner is reached at 15.35° off axis.
 *
 * Focus: the patent names the focus group and a near limit of 0.5 m from object to image, and prints the infinity
 * spacings only. The three near positions are calculated to focus on the printed image plane: the group moves 3.039 mm
 * toward the image. Between those positions the focus stays within 0.010 mm of the plane, and toward infinity within the
 * 0.012 mm of the printed spacings.
 *
 * Clear semi-diameters: measured on Fig. 5 to about 0.25 mm. Surfaces 5, 8, 9, 15 and 19 end in a flat land out to the
 * edge of the element, as drawn. Surface 19 reads 13.1 to 13.7 mm and is set to 13.85 mm, just clear of the f/1.5 axial
 * beam (13.81 mm), which the figure draws passing the lens.
 *
 * Glass: the patent names no supplier and only the type of the 1.49702 glass, a fluor crown. The printed indices equal
 * those of the named catalog glasses at 587.0 nm to about 0.000005, which puts them 0.00002 to 0.00009 above the
 * catalog nd, and the Abbe numbers agree within 0.01. Element 2 is the exception: no available catalog curve has its
 * Abbe number, and S-TIL1, 0.07 lower, stands for it. The names are catalog matches.
 */
const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-digiprime-20mm-t16",
  maker: "Carl Zeiss Oberkochen",
  name: "CARL ZEISS DIGIPRIME 20mm T1.6",
  subtitle: "US 2003/0189767 A1, Example 2 — Carl Zeiss / Achtner, Noffke, Gängler, Schmidt, Möller",
  visible: true,

  catalog: {
    lensMounts: ["b4"],
    imageFormat: "2-3-inch-type",
    specs: [
      "15 ELEMENTS / 11 GROUPS",
      "ALL SPHERICAL",
      "3 ANOMALOUS-DISPERSION ELEMENTS",
      "DESIGN f = 20.10 mm",
      "GEOMETRIC f/1.5",
      "30.8° FIELD",
    ],
    elementCount: 15,
    groupCount: 11,
    focalLengthMm: { marketing: 20, design: 20.1 },
    fNumber: { marketing: 1.5, design: 1.5 },
    closeFocusM: { marketing: 0.5 },
  },

  source: {
    patentNumber: "US 2003/0189767 A1",
    example: { label: "Example 2", id: "2" },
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
      nd: 1.69104,
      vd: 54.71,
      focalLengthMm: 160.24,
      glass: "N-LAK9 (Schott)",
      role: "Weak positive front element of the fixed front group; it offsets most of the distortion of the negative elements behind it.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.54817,
      vd: 45.85,
      focalLengthMm: -83.31,
      glass: "S-TIL1 (OHARA)",
      role: "First negative element of the front group; its steep rear face starts to widen the axial beam.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.48751,
      vd: 70.4,
      focalLengthMm: -56.4,
      glass: "N-FK5 (Schott)",
      role: "Low-index, low-dispersion negative half of the front group's cemented doublet.",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.80527,
      vd: 25.36,
      focalLengthMm: 52.98,
      glass: "N-SF6 (Schott)",
      role: "Dense flint positive half of the first doublet; it offsets the lateral color of the front group's negative elements.",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 1.80527,
      vd: 25.43,
      focalLengthMm: -40.25,
      glass: "SF6 (Schott)",
      role: "Strongest negative element of the front group, concave to the object; it sends a diverging beam into the focus group.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.48751,
      vd: 70.4,
      focalLengthMm: 210.4,
      glass: "N-FK5 (Schott)",
      role: "Weak positive element at the front of the moving focus group.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.71304,
      vd: 53.83,
      focalLengthMm: 45.48,
      glass: "N-LAK8 (Schott)",
      role: "Positive crown half of the focus group's cemented doublet.",
      cemented: "C2",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.67277,
      vd: 32.25,
      focalLengthMm: -29.3,
      glass: "N-SF5 (Schott)",
      role: "Negative flint half of the focus group's doublet and the strongest negative element of the lens.",
      cemented: "C2",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.78481,
      vd: 25.76,
      focalLengthMm: 51.28,
      glass: "SF11 (Schott)",
      role: "High-index positive element at the rear of the focus group; it brings the beam close to parallel ahead of the iris.",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconcave Negative",
      nd: 1.69104,
      vd: 54.71,
      focalLengthMm: -56.94,
      glass: "N-LAK9 (Schott)",
      role: "Negative half of the first cemented doublet behind the iris.",
      cemented: "C3",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      focalLengthMm: 59.12,
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent calls the glass of index 1.49702 a fluor crown with abnormal dispersion.",
      role: "Fluor crown positive half of the first rear doublet.",
      cemented: "C3",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Negative Meniscus",
      nd: 1.74956,
      vd: 34.95,
      focalLengthMm: -73.38,
      glass: "LAFN7 (Schott)",
      role: "Negative flint half of the second rear doublet; it supplies much of the rear group's color correction.",
      cemented: "C4",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      focalLengthMm: 67.65,
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent calls the glass of index 1.49702 a fluor crown with abnormal dispersion.",
      role: "Fluor crown positive half of the second rear doublet.",
      cemented: "C4",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.49702,
      vd: 81.54,
      focalLengthMm: 83.23,
      glass: "S-FPL51 (OHARA)",
      apd: "patent",
      apdNote: "The patent calls the glass of index 1.49702 a fluor crown with abnormal dispersion.",
      role: "First of the two single positive elements ahead of the camera prism; fluor crown.",
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Positive Meniscus",
      nd: 1.51682,
      vd: 64.17,
      focalLengthMm: 97.01,
      glass: "N-BK7 (Schott)",
      role: "Last element; with element 14 it supplies the convergence toward the camera prism.",
    },
  ],

  surfaces: [
    { label: "2", R: 139.24, d: 6.3, sd: 28.7, medium: 1 },
    { label: "3", R: -530.88, d: 7.5, sd: 28.7 },
    { label: "4", R: 60.866, d: 2.8, sd: 22.1, medium: 2 },
    { label: "5", R: 25.667, d: 10, sd: 17.8, rimExtensionSd: 22.1 },
    { label: "6", R: 82.343, d: 2.75, sd: 18.2, medium: 3 },
    { label: "7", R: 20.388, d: 10, sd: 16.55, medium: 4 },
    { label: "8", R: 30.505, d: 12.83, sd: 12.7, rimExtensionSd: 16.55 },
    { label: "9", R: -29.854, d: 2.6, sd: 11.3, rimExtensionSd: 12.65, medium: 5 },
    { label: "10", R: -392.42, sd: 12.65 },
    { label: "11", R: -83.536, d: 8.95, sd: 13.9, medium: 6 },
    { label: "12", R: -47.657, d: 0.25, sd: 13.9 },
    { label: "13", R: 87.852, d: 8.2, sd: 13.85, medium: 7 },
    { label: "14", R: -49.403, d: 2.6, sd: 13.55, medium: 8 },
    { label: "15", R: 33.497, d: 6.63, sd: 11.5, rimExtensionSd: 13.55 },
    { label: "16", R: 57.461, d: 5.5, sd: 14.25, medium: 9 },
    { label: "17", R: -128.64, sd: 14.25 },
    { label: "STO", R: "flat", d: 20.39 },
    { label: "19", R: -51.955, d: 2.6, sd: 13.85, rimExtensionSd: 15.45, medium: 10 },
    { label: "20", R: 165.48, d: 7, sd: 15.45, medium: 11 },
    { label: "21", R: -35.227, d: 0.8, sd: 15.8 },
    { label: "22", R: 1295.7, d: 3.3, sd: 16.3, medium: 12 },
    { label: "23", R: 52.708, d: 6.4, sd: 16.25, medium: 13 },
    { label: "24", R: -89.125, d: 0.3, sd: 16.25 },
    { label: "25", R: 58.294, d: 6.4, sd: 16.6, medium: 14 },
    { label: "26", R: -137.25, d: 0.15, sd: 16.6 },
    { label: "27", R: 37.314, d: 5, sd: 15.9, medium: 15 },
    { label: "28", R: 139.24, d: 9.3, sd: 15.9 },
  ],

  focus: {
    closeFocusM: 0.5,
    keyframes: [0, 0.39, 0.72, 1],
    description:
      "Internal focus: elements 6 to 9 move 3.0 mm toward the image from infinity to 0.5 m, while the front group, the iris and the rear group stay fixed. The patent names the group and the 0.5 m limit but prints the infinity spacings only; the near positions are calculated.",
  },

  gaps: {
    "10": { label: "D10", values: [[4.002, 4.99, 5.9949, 7.0409]] },
    "17": { label: "D17", values: [[18.588, 17.6, 16.5951, 15.5491]] },
  },

  aperture: { nominalFNumber: 1.5, fStops: [1.5, 2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16, blades: 9 },

  projection: { kind: "rectilinear", fullFieldDeg: 30.8, maxTraceFieldDeg: 15.4 },

  rearPlates: [
    {
      label: "P1",
      thicknessMm: 33,
      nd: 1.60863,
      vd: 46.44,
      glass: "BAF52 (Schott)",
      gapAfterMm: 0,
      source: "US 2003/0189767 A1, Example 2, Table 2 surface 30",
      identity: {
        role: "prism",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent draws block 5 behind the last lens and calls it the beam splitter prism of the HDTV camera, which separates the image into color channels (paragraphs 0030 and 0050). EBU Tech 3294 gives the prism of 2/3-inch HDTV cameras the same thickness, 33 mm, and names BaF52 as its glass.",
      },
    },
    {
      label: "P2",
      thicknessMm: 13.2,
      nd: 1.51682,
      vd: 64.17,
      glass: "N-BK7 (Schott)",
      gapAfterMm: 1.86,
      source:
        "US 2003/0189767 A1, Example 2, Table 2 surface 31; the gap to the image is surfaces 32 and 33 (0.86 + 1.0 mm)",
      identity: {
        role: "prism",
        owner: "camera",
        basis: "stated",
        evidence:
          "Second glass of the same drawn block 5, in contact with the first. EBU Tech 3294 lists 13.2 mm of BK7 in 2/3-inch HDTV cameras as filters and other elements, so part of this block may stand for filters; the patent does not say.",
      },
    },
  ],
  sensorStack: {
    source: "unresolved",
    note: "The two plates stand for the camera's color-separation prism. The patent lists no separate sensor cover glass.",
  },

  groups: [
    { text: "FRONT", fromSurface: "2", toSurface: "10" },
    { text: "FOCUS", fromSurface: "11", toSurface: "17" },
    { text: "REAR", fromSurface: "19", toSurface: "28" },
  ],
  doublets: [
    { text: "C1", fromSurface: "6", toSurface: "8" },
    { text: "C2", fromSurface: "13", toSurface: "15" },
    { text: "C3", fromSurface: "19", toSurface: "21" },
    { text: "C4", fromSurface: "22", toSurface: "24" },
  ],

  layout: { scFill: 0.7, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
