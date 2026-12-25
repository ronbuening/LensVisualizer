import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * LENS DATA: Carl Zeiss DigiPrime 20mm T1.6
 *
 * Source: US 2003/0189767 A1, Example 2 (Table 2, Fig. 5). Every radius, spacing, nd and vd is the printed value.
 * Printed: focal length 20.10 mm, aperture stop at surface 18, focus group surfaces 11 to 17, image side with the
 * camera's beam-splitter prism. Table 7: front group -32.419, focus group 70.705, rear group 37.610 mm.
 * Computed: EFL 20.1016 mm; group focal lengths -32.419 / 70.706 / 37.610 mm; paraxial focus 0.012 mm behind the
 * printed image plane, which is kept.
 *
 * Camera prism: surfaces 30 to 32 (33 mm + 13.2 mm, in contact) are the camera's prism path and stand in rearPlates.
 * The flat dummy surface 29 is merged into the air ahead of them (1.7 + 7.6 = 9.3 mm), and surface 33 into the air
 * behind them (0.86 + 1.0 = 1.86 mm).
 *
 * Aperture: the patent prints no f-number. Zeiss engraves this lens Distagon 1.5/20 and rates it T1.6; the marginal
 * rays drawn in Fig. 5 enter at f/1.5. The stop opens to f/1.5.
 *
 * Focus: the patent prints the infinity spacings only and names the group. Its travel to 0.5 m (Zeiss's close focus,
 * and the patent's own near limit) is calculated: 3.008 mm toward the image.
 *
 * Clear apertures: measured on Fig. 5 (6.62 px/mm along the axis, 6.48 px/mm across it from the drawn curvatures).
 */

const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-digiprime-20mm-t16",
  maker: "Carl Zeiss Oberkochen",
  name: "CARL ZEISS DIGIPRIME 20mm T1.6",
  subtitle: "US 2003/0189767 A1 Example 2: Zeiss 2/3-inch digital cinema prime",

  catalog: {
    lensMounts: ["b4"],
    imageFormat: "2-3-inch-type",
    imageCircleMm: 11,
    specs: [
      "15 elements / 11 groups",
      "T1.6 (geometric f/1.5)",
      "f = 20.10 mm patent design",
      "30.8° diagonal field on 2/3-inch sensors",
      "Internal focus to 0.5 m",
      "Computed with the camera's beam-splitter prism",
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
    sdSource: "figure-measured",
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
      glass: "N-LAK9 (SCHOTT)",
      role: "Weak collecting element at the front of the fixed front group.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.54817,
      vd: 45.85,
      focalLengthMm: -83.31,
      glass: "LLF1 (SCHOTT)",
      role: "First diverging element of the retrofocus front group.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.48751,
      vd: 70.4,
      focalLengthMm: -56.40,
      glass: "N-FK5 (SCHOTT)",
      role: "Low-index negative element of the front-group doublet.",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.80527,
      vd: 25.36,
      focalLengthMm: 52.98,
      glass: "N-SF6 (SCHOTT)",
      role: "Dense-flint partner that corrects the front group's lateral color.",
      cemented: "D1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 1.80527,
      vd: 25.43,
      focalLengthMm: -40.25,
      glass: "SF6 (SCHOTT)",
      role: "Last element of the fixed front group, concave to the object.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.48751,
      vd: 70.4,
      focalLengthMm: 210.40,
      glass: "N-FK5 (SCHOTT)",
      role: "First element of the moving focus group.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.71304,
      vd: 53.83,
      focalLengthMm: 45.48,
      glass: "N-LAK8 (SCHOTT)",
      role: "Positive crown of the focus-group doublet.",
      cemented: "D2",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.67277,
      vd: 32.25,
      focalLengthMm: -29.30,
      glass: "N-SF5 (SCHOTT)",
      role: "Negative flint of the focus-group doublet.",
      cemented: "D2",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.78481,
      vd: 25.76,
      focalLengthMm: 51.28,
      glass: "SF11 (SCHOTT)",
      role: "Rear positive element of the focus group.",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconcave Negative",
      nd: 1.69104,
      vd: 54.71,
      focalLengthMm: -56.94,
      glass: "N-LAK9 (SCHOTT)",
      role: "Negative element of the first doublet behind the iris.",
      cemented: "D3",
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
      role: "Fluor-crown positive of the first rear doublet.",
      cemented: "D3",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Negative Meniscus",
      nd: 1.74956,
      vd: 34.95,
      focalLengthMm: -73.38,
      glass: "LAFN7 (SCHOTT)",
      role: "Negative element of the second rear doublet.",
      cemented: "D4",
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
      role: "Fluor-crown positive of the second rear doublet.",
      cemented: "D4",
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
      role: "First of the two single positive elements ahead of the camera prism.",
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Positive Meniscus",
      nd: 1.51682,
      vd: 64.17,
      focalLengthMm: 97.01,
      glass: "N-BK7 (SCHOTT)",
      role: "Last positive element; makes the chief rays telecentric at the prism.",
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
      "Internal focus: elements 6 to 9 move 3.0 mm toward the image from infinity to 0.5 m. The patent names the group and prints the infinity spacings; the travel is calculated.",
  },

  gaps: {
    "10": { label: "D10", values: [[4.002, 4.9581, 5.9633, 7.0095]] },
    "17": { label: "D17", values: [[18.588, 17.6319, 16.6267, 15.5805]] },
  },

  aperture: { nominalFNumber: 1.5, fStops: [1.5, 2, 2.8, 4, 5.6, 8, 11, 16] },

  rearPlates: [
    {
      label: "P1",
      thicknessMm: 33,
      nd: 1.60863,
      vd: 46.44,
      gapAfterMm: 0,
      source: "US 2003/0189767 A1, Table 2, surface 30",
      identity: {
        role: "prism",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent draws block 5 behind the last lens and calls it the beam splitter prism of the HDTV camera, which separates the image into color channels.",
      },
    },
    {
      label: "P2",
      thicknessMm: 13.2,
      nd: 1.51682,
      vd: 64.17,
      glass: "N-BK7 (SCHOTT)",
      gapAfterMm: 1.86,
      source: "US 2003/0189767 A1, Table 2, surface 31; gap to the image is surfaces 32 and 33 (0.86 + 1.0 mm)",
      identity: {
        role: "prism",
        owner: "camera",
        basis: "stated",
        evidence:
          "Second glass of the same drawn block 5, in contact with the first: the camera's beam splitter prism path as a plane-parallel equivalent.",
      },
    },
  ],
  sensorStack: {
    source: "unresolved",
    note: "The plates are the camera's color-separation prism. The patent lists no separate sensor cover glass.",
  },

  layout: { scFill: 0.7, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
