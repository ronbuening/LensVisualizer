import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * OLYMPUS ZUIKO AUTO-MACRO 50mm f/3.5
 *
 * Source: US 3,884,557 A (Sumio Nakamura; Olympus Optical Co., Ltd.), Embodiment 1, columns 4-5, repeated in claims 1
 * and 3. The patent matches the production lens strongly: Olympus's 1973 section drawing fits it to 0.10 mm RMS. That
 * drawing fits Embodiment 2 equally well (0.10 mm). Embodiment 1 is used because only it prints the floated state.
 *
 * Every R, d, n and v is the printed value, unscaled. The computed focal length is 51.779 mm (printed 51.78) at 0.1×
 * and 51.688 mm (printed 51.688) at 0.2×. The patent's plots name the d line, and all five n/v pairs match catalog
 * nd/vd.
 *
 * Focus: the patent prints two states, 0.1× (d5 = 10.90, d7 = 0.20) and 0.2× (d5 = 10.775, d7 = 0.325), and says that
 * the third component (L4) is coupled to the advance of the whole lens. It prints no object or image distance; both are
 * solved from the prescription at the printed magnifications. The production lens focuses to infinity, but the patent
 * prints no infinity state, so the model starts at the patent's 0.1×, 0.621 m from object to image. It ends at the
 * production lens's 1:2, which is not printed either. Every row between the two printed states, and from 0.2× to 0.5×,
 * is calculated: L4 gains 0.02417 mm on the rest of the lens for each millimeter of extension, the constant rate that
 * the two printed states give. At 0.5× the calculated d7 is 0.6972 mm.
 *
 * Olympus's 1977 macro manual tabulates film-to-subject distances from 1:10 to 1:2, and the model agrees with them
 * within 1 mm. (The 1:7 and 1:6 rows agree at the manual's rounded magnifications, 0.14 and 0.17.)
 *
 * Aperture: the patent prints no f-number. f/3.5 is the production aperture, and the object-side numerical aperture
 * of 0.013 plotted at 0.1× corresponds to it. The iris radius follows from f/3.5. Fig. 1 draws the iris 15.3 mm behind
 * S1, so the printed d5 is split 5.36 mm behind S5. With that position the patent's astigmatism plots are reproduced
 * within about 0.02 mm.
 *
 * Semi-diameters: none are printed; all are measured on Fig. 1. S5 and S6 end at 5.95 and 5.70 mm, where flat lands
 * begin that are drawn out to 8.1 and 7.55 mm. With these radii the off-axis beam at 0.1× has the width of the patent's
 * coma plots within about 0.04 of the pupil radius.
 */
const LENS_DATA = {
  schema: 2,
  key: "olympus-zuiko-auto-macro-50mm-f35",
  maker: "Olympus",
  name: "OLYMPUS ZUIKO AUTO-MACRO 50mm f/3.5",
  subtitle: "US 3,884,557 A, Embodiment 1 — Olympus / Nakamura",
  visible: true,
  catalog: {
    lensMounts: ["olympus-om"],
    imageFormat: "135-full-frame",
    imageCircleMm: 43.26,
    specs: [
      "5 ELEMENTS / 4 GROUPS",
      "DESIGN f = 51.78 mm",
      "ALL SPHERICAL",
      "FLOATING ELEMENT",
      "MODEL RANGE 0.1× TO 0.5×",
    ],
    elementCount: 5,
    groupCount: 4,
    focalLengthMm: { marketing: 50, design: 51.78 },
    fNumber: { marketing: 3.5, design: 3.5 },
    closeFocusM: { marketing: 0.23 },
  },
  source: {
    patentNumber: "US 3,884,557 A",
    example: { label: "Embodiment 1", id: "1" },
    patentYear: 1975,
    authors: ["Sumio Nakamura"],
    assignees: ["Olympus Optical Co., Ltd."],
    sdSource: "figure-measured",
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.72,
      vd: 43.7,
      indexReference: "d",
      focalLengthMm: 66.006,
      glass: "S-LAM52 (OHARA catalog equivalent; production supplier unspecified)",
      role: "Front positive meniscus; with the cemented pair it forms a weak positive unit ahead of the iris",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.67003,
      vd: 47.25,
      indexReference: "d",
      focalLengthMm: 26.144,
      glass: "S-BAH10 (OHARA catalog equivalent; production supplier unspecified)",
      role: "Positive member of the cemented second component",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.6727,
      vd: 32.1,
      indexReference: "d",
      focalLengthMm: -16.706,
      glass: "PBM25 (OHARA catalog equivalent; production supplier unspecified)",
      role: "Flint partner of L2; the pair is a negative meniscus that offsets most of L1's power and balances color ahead of the iris",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.76182,
      vd: 26.55,
      indexReference: "d",
      focalLengthMm: -61.225,
      glass: "S-TIH14 (OHARA catalog equivalent; production supplier unspecified)",
      role: "Floating negative meniscus; it moves toward the iris at close range to control astigmatism",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.67,
      vd: 57.33,
      indexReference: "d",
      focalLengthMm: 30.33,
      glass: "S-LAL52 (OHARA catalog equivalent; production supplier unspecified)",
      role: "Rear positive meniscus, which supplies most of the lens's convergence",
    },
  ],
  surfaces: [
    { label: "1", R: 24.549, d: 4.13, sd: 12.3, medium: 1 },
    { label: "2", R: 47.203, d: 0.25, sd: 11.55 },
    { label: "3", R: 14.356, d: 4.26, sd: 9.4, medium: 2 },
    { label: "4", R: 70.08, d: 1.3, sd: 9.4, medium: 3 },
    { label: "5", R: 9.613, d: 5.36, sd: 5.95, rimExtensionSd: 8.1 },
    { label: "STO", R: "flat" },
    { label: "6", R: -10.177, d: 1.54, sd: 5.7, rimExtensionSd: 7.55, medium: 4 },
    { label: "7", R: -13.869, sd: 7.55 },
    { label: "8", R: -54.008, d: 3.66, sd: 9.2, medium: 5 },
    { label: "9", R: -15.167, sd: 9.2 },
  ],
  sensorStack: {
    source: "none",
    note: "This lens was made for film cameras, and the prescription lists no glass behind the last lens surface. The final air gap ends within 0.001 mm of focus at both printed magnifications.",
    comparisonAir: true,
  },
  focus: {
    closeFocusM: 0.2259,
    range: { kind: "finite", farFocusM: 0.6211 },
    keyframes: [
      0, 0.112073, 0.215009, 0.309614, 0.39648, 0.486887, 0.569082, 0.643569, 0.710992, 0.77228, 0.827599, 0.877572,
      0.922839, 0.963542, 1,
    ],
    published: [0, 4],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 0,
        objectDistanceMm: 552.57,
        distanceReference: "first-surface",
        sourceMagnification: "0.1",
        source:
          "US 3,884,557 A, Embodiment 1 (column 4): the standard design magnification is 0.1, with d5 = 10.90 and d7 = 0.20. The object and image distances are not printed; both are solved from the prescription at that magnification.",
      },
      {
        zoomStation: 0,
        keyframe: 4,
        objectDistanceMm: 293,
        distanceReference: "first-surface",
        sourceMagnification: "0.2",
        source:
          "US 3,884,557 A, Embodiment 1 (column 5): at magnification 0.2 with the third lens floated, d5 = 10.775 and d7 = 0.325. The object and image distances are not printed; both are solved from the prescription at that magnification.",
      },
    ],
    description:
      "The whole lens moves toward the subject, and L4, just behind the iris, moves slightly farther than the rest. The real lens focuses to infinity, but the patent prints no infinity state, so the slider starts at the patent's 0.1×. The patent prints the spacings at 0.1× and 0.2× only. The positions in between, the range from 0.2× to 0.5× and every object and image distance are calculated, with L4 gaining on the lens at the constant rate those two states give.",
  },
  gaps: {
    STO: {
      label: "D5 (iris to L4)",
      values: [
        [
          5.54, 5.509, 5.4778, 5.4465, 5.415, 5.3789, 5.3426, 5.3061, 5.2694, 5.2323, 5.195, 5.1575, 5.1195, 5.0812,
          5.0428,
        ],
      ],
    },
    "7": {
      label: "D7",
      values: [
        [
          0.2, 0.231, 0.2622, 0.2935, 0.325, 0.3611, 0.3974, 0.4339, 0.4706, 0.5077, 0.545, 0.5825, 0.6205, 0.6588,
          0.6972,
        ],
      ],
    },
    "9": {
      label: "BF",
      values: [
        [
          42.3266, 43.6107, 44.9004, 46.1967, 47.4986, 48.9903, 50.4938, 52.0054, 53.5245, 55.0595, 56.6017, 58.1548,
          59.7261, 61.3083, 62.8991,
        ],
      ],
    },
  },
  aperture: { nominalFNumber: 3.5, fStops: [3.5, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 6 },
  groups: [
    { text: "I", fromSurface: "1", toSurface: "2" },
    { text: "II", fromSurface: "3", toSurface: "5" },
    { text: "III", fromSurface: "6", toSurface: "7" },
    { text: "IV", fromSurface: "8", toSurface: "9" },
  ],
  doublets: [{ text: "C1", fromSurface: "3", toSurface: "5" }],
  layout: { yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
