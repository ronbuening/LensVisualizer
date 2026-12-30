import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Ricoh XR Rikenon 28mm f/2.8, seven-element K-mount wide-angle lens.
 * JP S56-12612 A, Example 1, printed at f = 100, f/2.8, 76° and back focus 134.23. Every length is scaled by 0.28.
 * The patent prints the radii, spacings, indices, Abbe numbers and back focus. Everything below is inferred.
 * Iris: neither drawn nor described. It stands one third of the way from surface 8 to surface 9, where the model
 * reproduces the astigmatism and distortion curves of Fig. 2.
 * Rims: the element heights drawn in Fig. 1. Surfaces 2 and 6 end in a flat that runs out to the edge of the element.
 * Focus: the patent prints no near spacings and no source states how the lens focuses. The rows are calculated on
 * the assumption that the whole lens moves, to Ricoh's 0.3 m minimum distance.
 */
const LENS_DATA = {
  schema: 2,
  key: "ricoh-xr-rikenon-28mm-f28",
  maker: "Ricoh",
  name: "RICOH XR RIKENON 28mm f/2.8",
  subtitle: "JP S56-12612 A, Example 1 — Ricoh / Fujioka",
  visible: true,

  catalog: {
    lensMounts: ["pentax-k"],
    imageFormat: "135-full-frame",
    specs: ["7 ELEMENTS / 7 GROUPS", "2ω = 76°", "ALL SPHERICAL"],
    elementCount: 7,
    groupCount: 7,
    focalLengthMm: { marketing: 28, design: 28 },
    fNumber: { marketing: 2.8, design: 2.8 },
    closeFocusM: { marketing: 0.3 },
  },

  source: {
    patentNumber: "JP S56-12612 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 1981,
    authors: ["Yoshisato Fujioka"],
    assignees: ["Ricoh Co., Ltd."],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.58913,
      vd: 61.3,
      indexReference: "d",
      focalLengthMm: -54.9,
      glass: "BACD5 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Bends the wide field toward the axis and starts the long back focus.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.72,
      vd: 43.9,
      indexReference: "d",
      focalLengthMm: 52.74,
      glass: "LAFL5 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Balances the distortion and lateral color of the two negative menisci around it.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.58913,
      vd: 61.3,
      indexReference: "d",
      focalLengthMm: -26.96,
      glass: "BACD5 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Strongest diverging element of the front part; it makes the first three elements negative as a whole.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.7433,
      vd: 49.2,
      indexReference: "d",
      focalLengthMm: 20.17,
      glass: "NBF1 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Very thick main positive element; its thickness and the gap ahead of it govern field flatness and spherical aberration.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.7618,
      vd: 26.9,
      indexReference: "d",
      focalLengthMm: -19.28,
      glass: "SF55 (SCHOTT catalog equivalent; production supplier unspecified)",
      role: "The only dense flint; it corrects the color and spherical aberration of the positive elements.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.713,
      vd: 53.9,
      indexReference: "d",
      focalLengthMm: 37.86,
      glass: "LAC8 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Converges the beam behind the flint; its concave front face meets the oblique rays gently.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.64,
      vd: 60.2,
      indexReference: "d",
      focalLengthMm: 51.81,
      glass: "LACL60 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Shares the rear positive power with element 6; its front face is almost flat.",
    },
  ],

  surfaces: [
    { label: "1", R: 35.6384, d: 1.9796, sd: 15.33, medium: 1 },
    { label: "2", R: 16.60708, d: 4.1748, sd: 12.64, rimExtensionSd: 15.33 },
    { label: "3", R: 30.34948, d: 3.2648, sd: 12.17, medium: 2 },
    { label: "4", R: 144.34196, d: 0.238, sd: 12.17 },
    { label: "5", R: 54.20184, d: 1.5932, sd: 10.97, medium: 3 },
    { label: "6", R: 12.14976, d: 8.26, sd: 8.53, rimExtensionSd: 10.97 },
    { label: "7", R: 29.7864, d: 12.0372, sd: 7.33, medium: 4 },
    { label: "8", R: -24.99, d: 1.092, sd: 7.33 },
    { label: "STO", R: "flat", d: 2.184 },
    { label: "9", R: -21.96712, d: 4.9056, sd: 6.8, medium: 5 },
    { label: "10", R: 48.62004, d: 1.1536, sd: 6.8 },
    { label: "11", R: -41.75052, d: 2.5816, sd: 7.15, medium: 6 },
    { label: "12", R: -16.8168, d: 0.098, sd: 7.15 },
    { label: "13", R: 581.44212, d: 2.1756, sd: 8.33, medium: 7 },
    { label: "14", R: -35.11256, sd: 8.33 },
  ],

  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 37.584 mm air gap after surface 14 ends within 0.001 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 0.3,
    keyframes: [0, 0.306, 0.571, 0.8, 1],
    description:
      "Calculated: the whole lens moves forward 3.62 mm from infinity to 0.3 m. The patent prints no focus spacings, and whole-lens movement is an assumption.",
  },

  gaps: {
    "14": { label: "BF", values: [[37.5844, 38.4561, 39.352, 40.2672, 41.2091]] },
  },

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16 },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
