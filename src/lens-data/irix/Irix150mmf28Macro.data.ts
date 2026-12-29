import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * WO 2020/119907 A1, Embodiment 1, Tables 1–2 and Figs. 1–3.
 * Irix's 2018 catalogue section agrees to 0.013 mm RMS across 21 axial vertices.
 * Table 1 gives the infinity prescription, HOYA glass names and iris position.
 * The helium-d indices and Abbe numbers come from the HOYA catalogue. The
 * semi-diameters follow Irix's section, with small clearance allowances at S15
 * and S18 and the flat lands that the section draws. S15 and S16 have only about 0.09 mm of air at their common rim.
 * The iris opening follows f/2.9 from the 154.0 mm focal length and 53.1 mm pupil.
 * The 1.155 mm gap after the cover glass is the calculated d-line paraxial
 * focus. Table 1 gives 1.0 mm, which leaves 0.155 mm of defocus despite the
 * sharp axial focus in Fig. 7. Near spacings are calculated by moving G3 alone,
 * using Irix's 0.345 m minimum focus and 1:1 reproduction as the target.
 */
const LENS_DATA = {
  schema: 2,
  key: "irix-150mm-f28-macro",
  maker: "Irix",
  name: "IRIX 150mm f/2.8 MACRO 1:1",
  subtitle: "WO 2020/119907 A1, Embodiment 1 — TH Swiss AG / Park",
  visible: true,

  catalog: {
    lensMounts: ["canon-ef", "nikon-f", "pentax-k"],
    imageFormat: "135-full-frame",
    elementCount: 12,
    groupCount: 9,
    focalLengthMm: { marketing: 150, design: 154 },
    fNumber: { marketing: 2.8, design: 2.9 },
    closeFocusM: { marketing: 0.345 },
    specs: [
      "12 ELEMENTS / 9 GROUPS",
      "DESIGN f = 154 mm",
      "DESIGN F/2.9",
      "ALL SPHERICAL",
      "3 ED / 4 HR ELEMENTS",
      "INTERNAL FOCUS",
      "1:1 MACRO",
    ],
  },

  source: {
    patentNumber: "WO 2020/119907 A1",
    example: { label: "Embodiment 1", id: "1" },
    patentYear: 2020,
    authors: ["Jong Young Park"],
    assignees: ["TH Swiss AG"],
    sdSource: "figure-measured",
    errata: [
      {
        status: "unresolved",
        note: "Table 1 gives 1.0 mm from the rear cover-glass face to the image plane. The model uses the calculated d-line paraxial gap of 1.155 mm. The printed gap places the image plane 0.155 mm ahead of paraxial focus, while Fig. 7 shows a sharp axial focus. Table 2's focal length for G1 and the Fig. 7 fans suggest that rounding or a small misprint in the S6–S10 spacings causes the difference, and several small changes fit.",
      },
      {
        status: "unresolved",
        note: "Table 2 prints 98.3 mm for the focal length of G4 and 113.1 mm for the last element. The table gives +113.19 mm for G4 and −98.31 mm for L12 at the e line, so the two labels appear exchanged and a minus sign lost. The prescription is not affected.",
      },
    ],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      role: "Weak positive front element of G1",
      nd: 1.62041,
      vd: 60.35,
      indexReference: "d",
      glass: "BACD16 (HOYA)",
      focalLengthMm: 328.6,
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      role: "High-index negative member of the first G1 doublet",
      nd: 1.92119,
      vd: 23.96,
      indexReference: "d",
      glass: "FDS24 (HOYA)",
      focalLengthMm: -82.8,
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      role: "Low-dispersion positive partner in the first G1 doublet",
      nd: 1.497,
      vd: 81.61,
      indexReference: "d",
      glass: "FCD1 (HOYA)",
      focalLengthMm: 89.5,
      cemented: "C1",
      apd: "inferred",
      apdNote: "Irix marks L3 as ED in its 2018 catalogue section.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      role: "High-index positive singlet between the two G1 doublets",
      nd: 1.92286,
      vd: 20.88,
      indexReference: "d",
      glass: "E-FDS1 (HOYA)",
      focalLengthMm: 74.4,
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      role: "Low-dispersion positive front member of the second G1 doublet",
      nd: 1.497,
      vd: 81.61,
      indexReference: "d",
      glass: "FCD1 (HOYA)",
      focalLengthMm: 104.1,
      cemented: "C2",
      apd: "inferred",
      apdNote: "Irix marks L5 as ED in its 2018 catalogue section.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Negative Meniscus",
      role: "High-dispersion negative rear member of the second G1 doublet",
      nd: 1.80518,
      vd: 25.46,
      indexReference: "d",
      glass: "FD60 (HOYA)",
      focalLengthMm: -44.8,
      cemented: "C2",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      role: "Fixed positive singlet immediately behind the iris",
      nd: 1.816,
      vd: 46.57,
      indexReference: "d",
      glass: "TAF5 (HOYA)",
      focalLengthMm: 84.1,
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconcave Negative",
      role: "Strong negative singlet at the front of the focusing group",
      nd: 1.95375,
      vd: 32.32,
      indexReference: "d",
      glass: "TAFD45 (HOYA)",
      focalLengthMm: -52,
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      role: "High-index positive front member of the focusing doublet",
      nd: 1.92286,
      vd: 20.88,
      indexReference: "d",
      glass: "E-FDS1 (HOYA)",
      focalLengthMm: 56.6,
      cemented: "C3",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconcave Negative",
      role: "Low-dispersion negative rear member of the focusing doublet",
      nd: 1.497,
      vd: 81.61,
      indexReference: "d",
      glass: "FCD1 (HOYA)",
      focalLengthMm: -47.7,
      cemented: "C3",
      apd: "inferred",
      apdNote: "Irix marks L10 as ED in its 2018 catalogue section.",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive",
      role: "Strong positive front element of the fixed rear group",
      nd: 1.72916,
      vd: 54.67,
      indexReference: "d",
      glass: "TAC8 (HOYA)",
      focalLengthMm: 54.4,
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Negative Meniscus",
      role: "Negative meniscus at the rear of G4",
      nd: 1.84666,
      vd: 23.78,
      indexReference: "d",
      glass: "FDS90 (HOYA)",
      focalLengthMm: -99.3,
    },
  ],

  surfaces: [
    { label: "1", R: 217.164, d: 3.82, sd: 28.13, medium: 1 },
    { label: "2", R: -3303.608, d: 5.47, sd: 28.13 },
    { label: "3", R: 104.875, d: 2, sd: 27.28, medium: 2 },
    { label: "4", R: 43.768, d: 10, sd: 26.21, medium: 3 },
    { label: "5", R: 2462.17, d: 0.1, sd: 26.21 },
    { label: "6", R: 43.13, d: 6.9, sd: 25.91, medium: 4 },
    { label: "7", R: 107.141, d: 3.27, sd: 24.28, rimExtensionSd: 25.91 },
    { label: "8", R: 40.07, d: 6.72, sd: 22.35, medium: 5 },
    { label: "9", R: 167.936, d: 1.6, sd: 22.35, medium: 6 },
    { label: "10", R: 29.588, d: 8.69, sd: 17.96, rimExtensionSd: 22.35 },
    { label: "STO", R: "flat", d: 1.42 },
    { label: "12", R: 84.731, d: 4, sd: 17.49, medium: 7 },
    { label: "13", R: -352.702, sd: 17.49 },
    { label: "14", R: -475.15, d: 1.8, sd: 16.4, medium: 8 },
    { label: "15", R: 55.492, d: 1.73, sd: 14.48, rimExtensionSd: 16.4 },
    { label: "16", R: 373.766, d: 4, sd: 15.62, medium: 9 },
    { label: "17", R: -60.461, d: 1.8, sd: 15.62, medium: 10 },
    { label: "18", R: 39.39, sd: 13.34, rimExtensionSd: 15.62 },
    { label: "19", R: 110.255, d: 5.46, sd: 17.62, medium: 11 },
    { label: "20", R: -60.582, d: 1.76, sd: 17.62 },
    { label: "21", R: -80.256, d: 3, sd: 16.74, rimExtensionSd: 17.74, medium: 12 },
    { label: "22", R: -1804.797, d: 48.98, sd: 17.74 },
  ],

  focus: {
    closeFocusM: 0.345,
    keyframes: [
      0, 0.0418, 0.082058, 0.1208, 0.1582, 0.194275, 0.22917, 0.2627, 0.2951, 0.326398, 0.3566, 0.3859, 0.4143, 0.4417,
      0.4682, 0.494, 0.518892, 0.543, 0.5664, 0.58907, 0.611134, 0.632496, 0.653271, 0.673477, 0.693, 0.712, 0.73046,
      0.7484, 0.765811, 0.7828, 0.799367, 0.8154, 0.831, 0.8462, 0.86104, 0.875499, 0.889595, 0.9033, 0.9167, 0.9297,
      0.94249, 0.9549, 0.967, 0.97888, 0.990476, 1,
    ],
    description:
      "G3 (L8–L10) moves toward the image by up to 37.78 mm. Infinity spacings are printed. Near spacings are calculated to Irix’s 0.345 m minimum focus, where the model reaches about 1:1.",
  },
  gaps: {
    "13": {
      label: "G2–G3",
      values: [
        [
          1.5, 2.0837, 2.677, 3.2793, 3.8922, 4.5151, 5.1497, 5.7916, 6.4441, 7.1068, 7.779, 8.464, 9.1614, 9.8677,
          10.5844, 11.3164, 12.0569, 12.8086, 13.573, 14.3486, 15.139, 15.94, 16.7551, 17.5845, 18.4225, 19.2751,
          20.1407, 21.0197, 21.9106, 22.8184, 23.7426, 24.6762, 25.624, 26.5873, 27.5682, 28.5648, 29.5778, 30.6044,
          31.6505, 32.7079, 33.7918, 34.8874, 35.9998, 37.1372, 38.2933, 39.2789,
        ],
      ],
    },
    "18": {
      label: "G3–G4",
      values: [
        [
          41.37, 40.7863, 40.193, 39.5907, 38.9778, 38.3549, 37.7203, 37.0784, 36.4259, 35.7632, 35.091, 34.406,
          33.7086, 33.0023, 32.2856, 31.5536, 30.8131, 30.0614, 29.297, 28.5214, 27.731, 26.93, 26.1149, 25.2855,
          24.4475, 23.5949, 22.7293, 21.8503, 20.9594, 20.0516, 19.1274, 18.1938, 17.246, 16.2827, 15.3018, 14.3052,
          13.2922, 12.2656, 11.2195, 10.1621, 9.0782, 7.9826, 6.8702, 5.7328, 4.5767, 3.5911,
        ],
      ],
    },
  },

  aperture: {
    nominalFNumber: 2.9,
    fStops: [2.8, 4, 5.6, 8, 11, 16, 22, 32],
    maxFNumber: 32,
    blades: 11,
    bladeRoundedness: 1,
  },

  rearPlates: [
    {
      label: "Cover glass (S23–24)",
      thicknessMm: 2.5,
      nd: 1.5168,
      vd: 64.17,
      indexReference: "d",
      glass: "BK7",
      gapAfterMm: 1.155,
      source:
        "WO 2020/119907 A1, Table 1, surfaces 23–25. The printed gap after the plate is 1.0 mm. The calculated d-line paraxial gap is 1.155 mm, consistent with the sharp axial focus in Fig. 7.",
      identity: {
        role: "coverGlass",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent's table names the last plate as cover glass and puts it 1 mm ahead of the image plane. The text describes the lens as an interchangeable objective for a digital single-lens reflex camera.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "10" },
    { text: "G2", fromSurface: "12", toSurface: "13" },
    { text: "G3", fromSurface: "14", toSurface: "18" },
    { text: "G4", fromSurface: "19", toSurface: "22" },
  ],
  doublets: [
    { text: "C1", fromSurface: "3", toSurface: "5" },
    { text: "C2", fromSurface: "8", toSurface: "10" },
    { text: "C3", fromSurface: "16", toSurface: "18" },
  ],

  layout: { scFill: 0.55, yScFill: 0.3 },
  checks: { gapSagFrac: 0.96 },
} satisfies LensDataV2Input;

export default LENS_DATA;
