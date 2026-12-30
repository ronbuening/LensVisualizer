import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 4,660,940 A, Example 3, columns 5–6 and Figs. 5–6. Claim 6 repeats the table. The patent gives radii, thicknesses,
 * air spaces, d-line indices and Abbe numbers for f = 100. Multiplying every length by 0.55 gives the 55 mm scale.
 *
 * The patent prints no back focus. The film stands at the calculated paraxial focus, 75.0056 mm behind the last surface.
 * It shows no diaphragm either. The iris stands at 0.90 of the 20.647 mm air space d10, inferred from the astigmatism
 * curves of Fig. 6. Its radius follows from f/4.1.
 *
 * Clear radii are measured on Fig. 5. The rear face of L2 is the one exception: Fig. 5 draws its corner at 19.8 mm,
 * where it touches L3, but the printed faces already meet at 19.43 mm, so the rim ends at 19.2 mm. The faces are
 * close there, which needs checks.gapSagFrac 0.98.
 *
 * Only infinity is modelled. The patent says that the whole lens moves forward for near objects while d10 shortens. It
 * prints no amounts, so there is no source for a near setting.
 *
 * The match with the later 55 mm f/4 for the Pentax 67 (8 elements in 7 groups) is probable. Examples 1 and 2 have the
 * same element count, aperture and nearly the same field, and are not excluded.
 */
const LENS_DATA = {
  schema: 2,
  key: "pentax-smc-67-55mm-f4",
  maker: "Pentax",
  name: "PENTAX SMC 67 55mm f/4",
  subtitle: "US 4,660,940 A, Example 3 — Asahi Kogaku / Ogawa & Sato",
  visible: true,

  catalog: {
    lensMounts: ["pentax-67"],
    imageFormat: "6x7",
    elementCount: 8,
    groupCount: 7,
    focalLengthMm: { marketing: 55, design: 55 },
    fNumber: { marketing: 4, design: 4.1 },
    closeFocusM: { marketing: 0.35 },
    specs: ["8 ELEMENTS / 7 GROUPS", "ALL SPHERICAL", "DESIGN F/4.1", "76.8° FIELD"],
  },

  source: {
    patentNumber: "US 4,660,940 A",
    example: { label: "Example 3", id: "3" },
    patentYear: 1987,
    authors: ["Ryota Ogawa", "Shigetada Sato"],
    assignees: ["Asahi Kogaku Kogyo Co., Ltd."],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      focalLengthMm: 508.47,
      glass: "S-BSL7 (OHARA)",
      role: "The weak positive front element forms the patent's first convergent set.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.67003,
      vd: 47.3,
      indexReference: "d",
      focalLengthMm: -54.83,
      glass: "S-BAH10 (OHARA)",
      role: "The steep rear face of this meniscus begins the divergence that lengthens the back focus.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.62004,
      vd: 36.3,
      indexReference: "d",
      focalLengthMm: -41.97,
      glass: "S-TIM2 (OHARA)",
      role: "The stronger negative element completes the first divergent set.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.71736,
      vd: 29.5,
      indexReference: "d",
      focalLengthMm: 96.51,
      glass: "S-TIH1 (OHARA)",
      role: "A positive element of dispersive glass offsets the chromatic aberration of L2 and L3.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.65844,
      vd: 50.9,
      indexReference: "d",
      focalLengthMm: 44.27,
      glass: "S-BSM25 (OHARA)",
      role: "The thick biconvex element supplies most of the converging power ahead of the diaphragm.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.6968,
      vd: 55.5,
      indexReference: "d",
      focalLengthMm: 22.72,
      glass: "S-LAL14 (OHARA)",
      cemented: "C1",
      role: "The positive half of the cemented pair has the lower index and the lower dispersion.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.834,
      vd: 37.2,
      indexReference: "d",
      focalLengthMm: -16.25,
      glass: "S-LAH60 (OHARA)",
      cemented: "C1",
      role: "The high-index negative half makes the cemented pair diverging and corrects color left by the front section.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Plano-Convex Positive",
      nd: 1.6968,
      vd: 55.5,
      indexReference: "d",
      focalLengthMm: 51.41,
      glass: "S-LAL14 (OHARA)",
      role: "The last element supplies the final convergence toward the film.",
    },
  ],

  surfaces: [
    { label: "1", R: 1463.5995, d: 4.4781, sd: 31.6, medium: 1 },
    { label: "2", R: -319.59125, d: 0.1947, sd: 30.3 },
    { label: "3", R: 76.40765, d: 2.43375, sd: 25.1, medium: 2 },
    { label: "4", R: 24.4926, d: 12.21715, sd: 19.2 },
    { label: "5", R: -72.8838, d: 1.947, sd: 19.4, medium: 3 },
    { label: "6", R: 40.8859, d: 7.01855, sd: 18.8 },
    { label: "7", R: 541.0141, d: 5.1986, sd: 19, medium: 4 },
    { label: "8", R: -79.0691, d: 0.29205, sd: 19 },
    { label: "9", R: 39.27935, d: 11.5841, sd: 18.6, medium: 5 },
    { label: "10", R: -99.81895, d: 18.5823, sd: 17 },
    { label: "STO", R: "flat", d: 2.0647 },
    { label: "11", R: 79.10595, d: 5.4901, sd: 10.2, medium: 6 },
    { label: "12", R: -19.2258, d: 2.95955, sd: 10.2, medium: 7 },
    { label: "13", R: 49.1612, d: 2.43375, sd: 9.35 },
    { label: "14", R: "flat", d: 3.20265, sd: 10.2, medium: 8 },
    { label: "15", R: -35.8237, d: 75.0056, sd: 10.35 },
  ],

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1e15,
    description:
      "The model stays at infinity. The patent says the whole lens moves forward for near objects while the air space between L5 and L6 shortens, but it prints no distances. Pentax lists a minimum focus of 0.35 m.",
  },

  aperture: {
    nominalFNumber: 4.1,
    fStops: [4.1, 5.6, 8, 11, 16, 22],
    maxFNumber: 22,
    blades: 8,
  },

  groups: [
    { text: "1P", fromSurface: "1", toSurface: "2" },
    { text: "1N", fromSurface: "3", toSurface: "6" },
    { text: "2P", fromSurface: "7", toSurface: "10" },
    { text: "2N", fromSurface: "11", toSurface: "13" },
    { text: "3P", fromSurface: "14", toSurface: "15" },
  ],
  doublets: [{ text: "C1", fromSurface: "11", toSurface: "13" }],

  layout: { scFill: 0.56, yScFill: 0.42 },
  checks: { gapSagFrac: 0.98 },
} satisfies LensDataV2Input;

export default LENS_DATA;
