import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * SX-70 taking lens from James G. Baker's US 3,695,750, sole example (Fig. 2 and column 5).
 * Lengths are scaled by 116 mm from F = 1. The patent prints the radii, glass data, axial
 * spacings and both limits of s1. The intermediate gaps are calculated for the fixed
 * paraxial image plane, including the gap at the patent's 9.2F correction distance.
 * Figure 1 guides the clear radii, the lands and the placement of the f/8 stop, whose radius is
 * calculated. R4 and R5 nearly meet at the rim, as drawn. The front clear radii allow the full
 * axial beam at the closest printed setting.
 * Plummer's account and Polaroid's guide identify the taking lens. The model follows its
 * straight optical path through the four elements to the image plane.
 */
const LENS_DATA = {
  schema: 2,
  key: "polaroid-116mm-f8-sx-70",
  maker: "Polaroid",
  name: "POLAROID 116mm f/8 (Polaroid SX-70)",
  subtitle: "US 3,695,750, sole example — Polaroid / Baker",
  visible: true,
  catalog: {
    specs: ["4 ELEMENTS / 4 GROUPS", "ALL SPHERICAL", "FRONT ELEMENT FOCUS"],
    elementCount: 4,
    groupCount: 4,
    lensMounts: ["fixed-lens-camera"],
    focalLengthMm: { marketing: 116, design: 116 },
    fNumber: { marketing: 8, design: 8 },
    closeFocusM: { marketing: 0.264 },
    imageCircleMm: 116,
  },
  source: {
    patentNumber: "US 3,695,750",
    example: { label: "Sole example", id: null },
    patentYear: 1972,
    authors: ["James G. Baker"],
    assignees: ["Polaroid Corporation"],
  },
  elements: [
    {
      id: 1,
      name: "I",
      label: "Element I",
      type: "Plano-Convex Positive",
      nd: 1.678,
      vd: 55.2,
      indexReference: "d",
      focalLengthMm: 37.33,
      glass: "S-LAL12 (Ohara)",
      role: "Positive front element that moves toward the object to focus closer.",
    },
    {
      id: 2,
      name: "II",
      label: "Element II",
      type: "Biconcave Negative",
      nd: 1.511,
      vd: 60.4,
      indexReference: "d",
      focalLengthMm: -47.22,
      glass: "K7 (Sumita)",
      role: "First fixed diverging element behind the variable front gap.",
    },
    {
      id: 3,
      name: "III",
      label: "Element III",
      type: "Biconcave Negative",
      nd: 1.626,
      vd: 35.7,
      indexReference: "d",
      focalLengthMm: -38.15,
      glass: "F1 (Sumita)",
      role: "Stronger, more dispersive of the two diverging elements, just ahead of the stop.",
    },
    {
      id: 4,
      name: "IV",
      label: "Element IV",
      type: "Biconvex Positive",
      nd: 1.651,
      vd: 55.9,
      indexReference: "d",
      focalLengthMm: 38.54,
      glass: "N-LAK22 (Schott)",
      role: "Fixed rear converging element, with its stronger surface facing the image.",
    },
  ],
  surfaces: [
    { label: "1", R: 25.3112, d: 2.1808, sd: 8.44, medium: 1 },
    { label: "2", R: "flat", sd: 8.44 },
    { label: "3", R: -66.9552, d: 0.9164, sd: 7.35, rimExtensionSd: 7.8, medium: 2 },
    { label: "4", R: 37.8972, d: 1.218, sd: 7.4, rimExtensionSd: 7.8 },
    { label: "5", R: -61.5032, d: 0.9164, sd: 7.4, rimExtensionSd: 7.8, medium: 3 },
    { label: "6", R: 39.266, d: 2, sd: 7, rimExtensionSd: 7.8 },
    { label: "STO", R: "flat", d: 1.132 },
    { label: "7", R: 130.1172, d: 1.9372, sd: 7.85, medium: 4 },
    { label: "8", R: -30.9024, d: 115.62607244, sd: 7.85 },
  ],
  sensorStack: {
    source: "none",
    note: "This fixed lens forms its image on film. The prescription has no sensor stack.",
    comparisonAir: true,
  },
  focus: {
    closeFocusM: 0.39267619,
    keyframes: [
      0, 0.07211271, 0.14083935, 0.2063777, 0.26888868, 0.32856046, 0.38590406, 0.44067454, 0.49300012, 0.54299705,
      0.59082308, 0.63657579, 0.68033441, 0.72223041, 0.76235727, 0.8007785, 0.83759114, 0.87286279, 0.90667883,
      0.9390984, 0.97018767, 1,
    ],
    published: [21],
    description:
      "PUBLISHED front-element focus. Element I moves 6.264 mm toward the object while the rear three elements stay fixed. The patent gives both endpoint gaps and the intermediate gaps are calculated. The printed near gap focuses at 0.393 m from the image plane. That puts the subject 0.260 m from the front of the lens, in line with the camera's 10.4-inch (0.264 m) minimum subject distance.",
  },
  gaps: {
    "2": {
      label: "s1",
      values: [
        [
          0.6612, 0.9251, 1.1924, 1.4631, 1.7371, 2.0145, 2.297, 2.5829, 2.8721, 3.1645, 3.4603, 3.7594, 4.0616, 4.3671,
          4.6759, 4.9878, 5.3029, 5.6211, 5.9425, 6.267, 6.5946, 6.9252,
        ],
      ],
    },
  },
  aperture: { nominalFNumber: 8, fStops: [8, 11, 16, 22, 32, 45, 64, 74], maxFNumber: 74, blades: 2 },
  layout: { yScFill: 0.5 },
  checks: { gapSagFrac: 0.97 },
} satisfies LensDataV2Input;

export default LENS_DATA;
