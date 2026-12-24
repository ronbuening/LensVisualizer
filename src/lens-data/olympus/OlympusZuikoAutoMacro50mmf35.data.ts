import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * OLYMPUS ZUIKO AUTO-MACRO 50mm f/3.5
 *
 * Source: US 3,884,557 (Sumio Nakamura; Olympus Optical Co., Ltd.), Embodiment 1, repeated in claims 1 and 3. This is
 * a patent design associated with the production lens, not a confirmed factory prescription.
 *
 * Every R, d, n and v is the printed value, unscaled. The computed focal length is 51.779 mm (printed 51.78) at 0.1×
 * and 51.688 mm (printed 51.688) at 0.2×. The patent's plots name the d line as their reference and all five n/v pairs
 * match catalog nd/vd.
 *
 * Focus: the patent prints two states, 0.1× (d5 = 10.90, d7 = 0.20) and 0.2× (d5 = 10.775, d7 = 0.325), and says the
 * third component is coupled to the advance of the whole lens. It prints no image distance. All other rows are
 * calculated: the third component moves 0.02417 mm toward the object, relative to the rest, for each millimetre of
 * lens extension, the rate the two printed states give. Olympus lists a straight helicoid. Its 1977 macro manual gives
 * lens-to-subject distances from 53.0 cm at 1:10 to 11.4 cm at 1:2, and this law follows them within 0.5 mm. The
 * infinity gap (0.0746 mm) and 0.5× gap (0.6972 mm) are not printed.
 *
 * Stop: Fig. 1 draws it 15.3 mm behind S1, 5.36 mm behind S5. The printed d5 is split there. The patent's astigmatism
 * plots at 0.1× and 0.2× are reproduced with it. The iris radius follows from f/3.5; the printed object-side NA of
 * 0.013 at 0.1× gives the same f-number.
 *
 * Semi-diameters: measured on Fig. 1 (cover print, 23.6 px/mm). S5 and S6 end at 5.95 and 5.70 mm, short of flat lands
 * drawn out to 8.1 and 7.55 mm. With them the corner beam matches the span of the patent's coma plots.
 */
const LENS_DATA = {
  schema: 2,
  key: "olympus-zuiko-auto-macro-50f35",
  maker: "Olympus",
  name: "OLYMPUS ZUIKO AUTO-MACRO 50mm f/3.5",
  subtitle: "US 3,884,557, Embodiment 1 — five-element macro with a floating third component",
  visible: true,
  catalog: {
    lensMounts: ["olympus-om"],
    imageFormat: "135-full-frame",
    specs: ["5 ELEMENTS / 4 GROUPS", "DESIGN f = 51.78 mm", "F/3.5", "ALL SPHERICAL", "FLOATING ELEMENT", "1:2 MAXIMUM"],
    elementCount: 5,
    groupCount: 4,
    focalLengthMm: { marketing: 50, design: 51.78 },
    fNumber: { marketing: 3.5, design: 3.5 },
    closeFocusM: { marketing: 0.23 },
  },
  source: {
    patentNumber: "US 3,884,557",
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
      role: "Front positive meniscus",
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
      role: "Positive half of the cemented second component",
      cemented: "D1",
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
      role: "Negative half of the cemented second component; it keeps the glass ahead of the iris nearly afocal",
      cemented: "D1",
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
      role: "Floating component; it moves toward the iris at close range to hold astigmatism down",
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
      role: "Rear positive component, the main source of power",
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
  focus: {
    closeFocusM: 0.2259,
    keyframes: [
      0, 0.1032, 0.1977, 0.2843, 0.363686, 0.435, 0.5005, 0.5607, 0.615973, 0.6735, 0.7258, 0.7732, 0.8161, 0.8551,
      0.8903, 0.9221, 0.9509, 0.9768, 1,
    ],
    published: [4, 8],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 4,
        objectDistanceMm: 552.57,
        distanceReference: "first-surface",
        sourceMagnification: "0.1",
        source:
          "US 3,884,557, Embodiment 1: the standard design magnification is 0.1, with d5 = 10.90 and d7 = 0.20. The object and image distances are not printed; both are solved from the prescription at that magnification.",
      },
      {
        zoomStation: 0,
        keyframe: 8,
        objectDistanceMm: 293,
        distanceReference: "first-surface",
        sourceMagnification: "0.2",
        source:
          "US 3,884,557, Embodiment 1: at magnification 0.2 with the third component floated, d5 = 10.775 and d7 = 0.325. The object and image distances are not printed; both are solved from the prescription at that magnification.",
      },
    ],
    description:
      "The whole lens moves toward the subject, and L4 moves slightly farther than the rest. The patent prints the spacings at 0.1× and 0.2× only. Infinity, the range to 0.5× and every image distance are calculated by moving L4 in proportion to the lens extension, at the rate those two states give.",
  },
  gaps: {
    STO: {
      label: "D5 (rear part)",
      values: [
        [
          5.6654, 5.6343, 5.603, 5.5716, 5.54, 5.509, 5.4778, 5.4465, 5.415, 5.3789, 5.3426, 5.3061, 5.2694, 5.2323,
          5.195, 5.1575, 5.1195, 5.0812, 5.0428,
        ],
      ],
    },
    "7": {
      label: "D7",
      values: [
        [
          0.0746, 0.1057, 0.137, 0.1684, 0.2, 0.231, 0.2622, 0.2935, 0.325, 0.3611, 0.3974, 0.4339, 0.4706, 0.5077,
          0.545, 0.5825, 0.6205, 0.6588, 0.6972,
        ],
      ],
    },
    "9": {
      label: "BF",
      values: [
        [
          37.1361, 38.4259, 39.7205, 41.0206, 42.3266, 43.6107, 44.9004, 46.1967, 47.4986, 48.9903, 50.4938, 52.0054,
          53.5245, 55.0595, 56.6017, 58.1548, 59.7261, 61.3083, 62.8991,
        ],
      ],
    },
  },
  aperture: { nominalFNumber: 3.5, fStops: [3.5, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },
  doublets: [{ text: "D1", fromSurface: "3", toSurface: "5" }],
  layout: { scFill: 0.55, yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
