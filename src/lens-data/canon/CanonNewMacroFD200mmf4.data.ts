import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 4,508,433, Example 1 and claim 11. All lengths in the f = 100 prescription
 * are multiplied by 2 for the 200 mm lens. The tables give the radii, spacings,
 * d-line glass data and the group separations at infinity and life size.
 * The glass rims follow Figure 1A. The third-order aberration coefficients place
 * the diaphragm 5.168 mm ahead of R13. Its radius follows from f/4 at infinity.
 * The fixed film plane lies at the paraxial back focus. At the eleven calculated
 * positions, group I travel is proportional to magnification and the position
 * of group II brings the image to that plane.
 */

const LENS_DATA = {
  schema: 2,
  key: "canon-new-macro-fd-200mm-f4",
  maker: "Canon",
  name: "CANON NEW MACRO FD 200mm f/4",
  subtitle: "US 4,508,433, Example 1 — Canon / Kitagishi & Tsuji",
  visible: true,
  catalog: {
    lensMounts: ["canon-fd"],
    imageFormat: "135-full-frame",
    elementCount: 9,
    groupCount: 6,
    focalLengthMm: {
      marketing: 200,
      design: 200.03,
    },
    fNumber: {
      marketing: 4,
      design: 4,
    },
    closeFocusM: {
      marketing: 0.58,
    },
    specs: ["9 ELEMENTS / 6 GROUPS", "DESIGN f = 200.03 mm", "ALL SPHERICAL", "1:1 MACRO"],
  },
  source: {
    patentNumber: "US 4,508,433",
    example: {
      label: "Example 1",
      id: "1",
    },
    patentYear: 1985,
    authors: ["Nozomu Kitagishi", "Sadahiko Tsuji"],
    assignees: ["Canon Inc."],
    sdSource: "figure-measured",
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.1,
      glass: "S-FSL5 (OHARA)",
      indexReference: "d",
      focalLengthMm: 185.53,
      role: "Collects light at the front of the positive first group.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.69895,
      vd: 30.1,
      glass: "SF15 (SUMITA)",
      indexReference: "d",
      focalLengthMm: -162.95,
      role: "High-dispersion negative member of the front doublet.",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.48749,
      vd: 70.1,
      glass: "S-FSL5 (OHARA)",
      indexReference: "d",
      focalLengthMm: 103.8,
      role: "Low-dispersion positive member of the front doublet.",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.72342,
      vd: 38,
      glass: "BASF8 (SUMITA)",
      indexReference: "d",
      focalLengthMm: -982.54,
      role: "Weak negative meniscus at the rear of the first group, where the patent uses its bending to limit aberration changes with focus.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.48749,
      vd: 70.1,
      glass: "S-FSL5 (OHARA)",
      indexReference: "d",
      focalLengthMm: -123.04,
      role: "Diverges the beam entering the moving second group.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.834,
      vd: 37.2,
      glass: "S-LAH60 (OHARA)",
      indexReference: "d",
      focalLengthMm: 114.35,
      role: "High-index positive member of the middle doublet.",
      cemented: "C2",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.48749,
      vd: 70.1,
      glass: "S-FSL5 (OHARA)",
      indexReference: "d",
      focalLengthMm: -84.25,
      role: "Low-index negative member that gives the middle doublet its net negative power.",
      cemented: "C2",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Negative Meniscus",
      nd: 1.80518,
      vd: 25.4,
      glass: "SF6 (SCHOTT)",
      indexReference: "d",
      focalLengthMm: -232.87,
      role: "High-dispersion negative member of the fixed rear doublet.",
      cemented: "C3",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.6968,
      vd: 55.5,
      glass: "J-LAK14 (HIKARI)",
      indexReference: "d",
      focalLengthMm: 89.55,
      role: "Positive final element that converges the beam toward the film.",
      cemented: "C3",
    },
  ],
  surfaces: [
    { label: "1", R: 96.136, sd: 28.65, medium: 1, d: 6.58 },
    { label: "2", R: -1493.836, sd: 28.65, d: 0.202 },
    { label: "3", R: 74.716, sd: 27.88, medium: 2, d: 4.048 },
    { label: "4", R: 44.112, sd: 27.88, medium: 3, d: 10.124 },
    { label: "5", R: 318.086, sd: 27.88, d: 7.642 },
    { label: "6", R: 36.382, sd: 22.37, medium: 4, d: 4.048 },
    { label: "7", R: 32.994, sd: 22.37 },
    { label: "8", R: -144.784, sd: 17.46, medium: 5, d: 2.53 },
    { label: "9", R: 102.996, sd: 17.46, d: 3.296 },
    { label: "10", R: -275.906, sd: 16.7, medium: 6, d: 4.048 },
    { label: "11", R: -71.346, sd: 16.7, medium: 7, d: 2.024 },
    { label: "12", R: 97.688, sd: 16.7 },
    { label: "STO", R: "flat", d: 5.168 },
    { label: "13", R: 255.682, sd: 15.18, medium: 8, d: 2.53 },
    { label: "14", R: 107.696, sd: 15.18, medium: 9, d: 4.048 },
    { label: "15", R: -146.068, sd: 15.18, d: 115.813251 },
  ],
  focus: {
    closeFocusM: 0.58424251,
    keyframes: [
      0, 0.13429841, 0.24847336, 0.39037393, 0.50000024, 0.59950086, 0.68958532, 0.76308457, 0.83144408, 0.886845,
      0.932107, 0.9693054, 1,
    ],
    published: [12],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 12,
        objectDistanceMm: 320.3,
        distanceReference: "first-surface",
        sourceMagnification: "1.0",
        source:
          "US 4,508,433, Example 1 gives β = −1.0. The spacings in claim 11 give an object 320.30 mm ahead of R1, or 584.24 mm from the film.",
      },
    ],
    description:
      "To reach life size, group I moves 38.58 mm toward the subject and group II moves 38.57 mm toward the film. Group III stays fixed. Claim 11 gives the spacings at infinity and life size. Intermediate spacings are calculated.",
  },
  gaps: {
    "7": {
      label: "D7 · Group I to group II",
      values: [
        [
          10.416, 14.08, 17.7615, 23.3175, 28.6342, 34.5563, 41.1943, 47.896, 55.6367, 63.469, 71.3978, 79.4286,
          87.5676,
        ],
      ],
    },
    "12": {
      label: "Group II to diaphragm",
      values: [
        [
          42.85, 41.1149, 39.3623, 36.6995, 34.1314, 31.2473, 27.9848, 24.6587, 20.7757, 16.8012, 12.7302, 8.557,
          4.2758,
        ],
      ],
    },
  },
  aperture: {
    nominalFNumber: 4,
    fStops: [4, 5.6, 8, 11, 16, 22, 32],
    maxFNumber: 32,
    blades: 8,
  },
  groups: [
    { text: "I", fromSurface: "1", toSurface: "7" },
    { text: "II", fromSurface: "8", toSurface: "12" },
    { text: "III", fromSurface: "13", toSurface: "15" },
  ],
  doublets: [
    { text: "C1", fromSurface: "3", toSurface: "5" },
    { text: "C2", fromSurface: "10", toSurface: "12" },
    { text: "C3", fromSurface: "13", toSurface: "15" },
  ],
  layout: {
    yScFill: 0.6,
  },
} satisfies LensDataV2Input;

export default LENS_DATA;
