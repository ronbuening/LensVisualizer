import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * SAMSUNG 20-50mm f/3.5-5.6 ED: US 2012/0057246 A1 (Samsung Electronics Co., Ltd.; inventors Min Heu and Young-woo
 * Park; published March 8, 2012), Embodiment 5, Table 5 and FIGS. 9–10C, in millimetres at the printed scale.
 *
 * Product: probable. Embodiment 5 is the closest of the patent's six designs to Samsung's published section and to the
 * exploded view in its service manual. The drawn doublet has a thinner edge than the example, so this is not exactly
 * the production lens.
 *
 * Printed: every radius, thickness, index and Abbe number, the asphere on surface 16A, the stop 2.1 mm behind surface
 * 11, and the gaps D1–D4, focal length and f-number at three zoom positions, each at infinity and at one near distance.
 * The patent writes the conic term as 1 + K, so K is entered as printed. Surfaces 19–20, the 2 mm infrared filter, are
 * a rear plate with the printed 1.000 mm to the image plane. The paraxial image lies 0.034, 0.045 and 0.050 mm behind
 * that plane at 20.6, 34.0 and 48.5 mm; the printed gap is kept.
 *
 * Zoom: all four groups move, G2 and G4 as one. Of the 18 zoom positions, 20.6, 34.0 and 48.5 mm are printed. The other
 * 15 are calculated: D4 is stepped, D2 follows a smooth curve through its three printed values, D3 keeps D2 + D3
 * constant and D1 holds the focus. The image stays within 0.02 mm of the printed positions' own offsets.
 *
 * Focus: only G1 moves, toward the subject. The near states at the three printed zoom positions are the patent's, with
 * the object 200 mm ahead of surface 1. The six settings between infinity and near, and all near states at the 15
 * calculated zoom positions, are calculated. With zoom and focus combined the image stays within 0.035 mm of the
 * printed offsets.
 *
 * Iris: its radius at each position follows from the f-number, printed at three positions and interpolated at the rest.
 * Rims: the patent prints none. All are read from FIG. 9 to about 0.1 mm. The rear curve of L1 ends at 10.8 mm in a flat
 * that runs out to the 13 mm rim, and the front curve of L9 ends at 7.1 mm in a flat out to 7.6 mm. The gap-sag limit
 * is 0.94 because L1 and L2 nearly touch at the edge, as FIG. 9 draws them: at 10.7 mm their curves take up 93.2 % of
 * the 6.33 mm between them.
 *
 * Image circle: twice the 14.25 mm image height of FIG. 10A. Glass: the indices are d-line values (FIGS. 10A–10C plot
 * 587.56 nm). Each label names a catalog glass with the same values; the maker's suppliers are not known.
 */
const LENS_DATA = {
  schema: 2,
  key: "samsung-nx-20-50mm-f35-56-ed",
  maker: "Samsung",
  name: "SAMSUNG 20-50mm f/3.5-5.6 ED",
  subtitle: "US 2012/0057246 A1, Embodiment 5 — Samsung / Heu & Park",
  visible: true,
  catalog: {
    lensMounts: ["samsung-nx"],
    imageFormat: "aps-c",
    imageCircleMm: 28.5,
    elementCount: 9,
    groupCount: 8,
    focalLengthMm: {
      marketing: [20, 50],
      design: [20.6, 48.5],
    },
    fNumber: {
      marketing: 3.5,
      design: 3.57,
    },
    closeFocusM: {
      marketing: 0.28,
    },
    specs: [
      "9 ELEMENTS / 8 GROUPS",
      "DESIGN f = 20.6–48.5 mm",
      "DESIGN F/3.57–5.82",
      "1 ED ELEMENT",
      "1 ASPHERICAL ELEMENT",
    ],
  },
  source: {
    patentNumber: "US 2012/0057246 A1",
    patentYear: 2012,
    example: {
      label: "Embodiment 5",
      id: "5",
    },
    authors: ["Min Heu", "Young-woo Park"],
    assignees: ["Samsung Electronics Co., Ltd."],
    sdSource: "figure-measured",
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.7433,
      vd: 49.2,
      indexReference: "d",
      focalLengthMm: -30.33,
      glass: "NBF1 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Front negative meniscus; supplies the larger share of the negative power of G1.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.56883,
      vd: 56,
      indexReference: "d",
      focalLengthMm: -52.19,
      glass: "BAC4 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Equiconcave element; supplies the rest of the negative power of G1.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.92286,
      vd: 20.9,
      indexReference: "d",
      focalLengthMm: 58.13,
      glass: "E-FDS1 (HOYA catalog equivalent; production supplier unspecified)",
      role: "High-index, high-dispersion positive meniscus; corrects the colour of L1 and L2 and helps to shorten the lens.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.4,
      indexReference: "d",
      focalLengthMm: 28.94,
      glass: "FC5 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Low-dispersion biconvex front element of G2.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.70154,
      vd: 41.1,
      indexReference: "d",
      focalLengthMm: 17.78,
      glass: "BAFD7 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Positive element of the doublet ahead of the stop.",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.84666,
      vd: 23.8,
      indexReference: "d",
      focalLengthMm: -20.99,
      glass: "FDS90 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Dense-flint negative element of the doublet; corrects the colour of G2.",
      cemented: "C1",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      focalLengthMm: -36.87,
      glass: "FCD1 (HOYA catalog equivalent; production supplier unspecified)",
      apd: "inferred",
      apdNote:
        "Samsung lists one low-dispersion element. This is the only element of the example with an Abbe number above 80 (1.49700/81.6), a value typical of ED glass. Samsung's graphic of the later ED II colours only this element and the aspherical L8.",
      role: "Low-dispersion negative element; forms G3 alone, so its colour changes little during zooming.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive (1× Asph)",
      nd: 1.58913,
      vd: 61.1,
      indexReference: "d",
      focalLengthMm: 24.92,
      glass: "L-BAL35 (Ohara catalog equivalent; production supplier unspecified)",
      role: "Positive element of G4; its aspherical rear surface corrects coma and astigmatism.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Negative Meniscus",
      nd: 1.58144,
      vd: 40.9,
      indexReference: "d",
      focalLengthMm: -52.25,
      glass: "E-FL5 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Negative meniscus that closes the lens and offsets about half the power of L8.",
    },
  ],
  surfaces: [
    {
      label: "1",
      R: 38.815,
      d: 1.22,
      sd: 13,
      medium: 1,
    },
    {
      label: "2",
      R: 14.071,
      d: 6.33,
      sd: 10.8,
      rimExtensionSd: 13,
    },
    {
      label: "3",
      R: -59.574,
      d: 1.1,
      sd: 10.7,
      medium: 2,
    },
    {
      label: "4",
      R: 59.574,
      d: 0.1,
      sd: 10.7,
    },
    {
      label: "5",
      R: 26.665,
      d: 2.1,
      sd: 10.35,
      medium: 3,
    },
    {
      label: "6",
      R: 51.016,
      sd: 10.35,
    },
    {
      label: "7",
      R: 22.772,
      d: 2.35,
      sd: 6.2,
      medium: 4,
    },
    {
      label: "8",
      R: -35.813,
      d: 0.91,
      sd: 6.2,
    },
    {
      label: "9",
      R: 19.836,
      d: 3,
      sd: 6.55,
      medium: 5,
    },
    {
      label: "10",
      R: -31.529,
      d: 0.65,
      sd: 6.55,
      medium: 6,
    },
    {
      label: "11",
      R: 41.101,
      d: 2.1,
      sd: 6.55,
    },
    {
      label: "STO",
      R: "flat",
    },
    {
      label: "13",
      R: -36.801,
      d: 0.9,
      sd: 4.45,
      medium: 7,
    },
    {
      label: "14",
      R: 36.801,
      sd: 4.45,
    },
    {
      label: "15",
      R: 50.382,
      d: 2.8,
      sd: 7,
      medium: 8,
    },
    {
      label: "16A",
      R: -20.289,
      d: 1.16,
      sd: 7,
      asphere: {
        K: 3.2,
        A4: 0.00008325631,
        A6: 2.758356e-7,
        A8: 6.011031e-9,
      },
    },
    {
      label: "17",
      R: -15.495,
      d: 1.4,
      sd: 7.1,
      rimExtensionSd: 7.6,
      medium: 9,
    },
    {
      label: "18",
      R: -32.678,
      sd: 7.6,
    },
  ],
  zoom: {
    stations: [
      {
        focalLengthMm: 20.6,
        nominalFNumber: 3.57,
        closeFocusM: 0.284679,
        label: "Wide",
        published: true,
        publishedFocus: [7],
      },
      {
        focalLengthMm: 21.94,
        nominalFNumber: 3.67,
        closeFocusM: 0.283547,
        published: false,
      },
      {
        focalLengthMm: 23.29,
        nominalFNumber: 3.78,
        closeFocusM: 0.28263,
        published: false,
      },
      {
        focalLengthMm: 24.69,
        nominalFNumber: 3.89,
        closeFocusM: 0.281907,
        published: false,
      },
      {
        focalLengthMm: 26.14,
        nominalFNumber: 4,
        closeFocusM: 0.281359,
        published: false,
      },
      {
        focalLengthMm: 27.63,
        nominalFNumber: 4.12,
        closeFocusM: 0.280969,
        published: false,
      },
      {
        focalLengthMm: 29.16,
        nominalFNumber: 4.24,
        closeFocusM: 0.280724,
        published: false,
      },
      {
        focalLengthMm: 30.74,
        nominalFNumber: 4.36,
        closeFocusM: 0.280611,
        published: false,
      },
      {
        focalLengthMm: 32.36,
        nominalFNumber: 4.49,
        closeFocusM: 0.280619,
        published: false,
      },
      {
        focalLengthMm: 34,
        nominalFNumber: 4.62,
        closeFocusM: 0.280739,
        published: true,
        publishedFocus: [7],
      },
      {
        focalLengthMm: 35.68,
        nominalFNumber: 4.76,
        closeFocusM: 0.280951,
        published: false,
      },
      {
        focalLengthMm: 37.38,
        nominalFNumber: 4.9,
        closeFocusM: 0.281252,
        published: false,
      },
      {
        focalLengthMm: 39.13,
        nominalFNumber: 5.04,
        closeFocusM: 0.281636,
        published: false,
      },
      {
        focalLengthMm: 40.92,
        nominalFNumber: 5.19,
        closeFocusM: 0.282097,
        published: false,
      },
      {
        focalLengthMm: 42.75,
        nominalFNumber: 5.34,
        closeFocusM: 0.282627,
        published: false,
      },
      {
        focalLengthMm: 44.63,
        nominalFNumber: 5.5,
        closeFocusM: 0.283226,
        published: false,
      },
      {
        focalLengthMm: 46.56,
        nominalFNumber: 5.66,
        closeFocusM: 0.283886,
        published: false,
      },
      {
        focalLengthMm: 48.5,
        nominalFNumber: 5.82,
        closeFocusM: 0.284604,
        label: "Tele",
        published: true,
        publishedFocus: [7],
      },
    ],
  },
  focus: {
    closeFocusM: 0.284679,
    keyframes: [0, 0.14, 0.29, 0.43, 0.57, 0.71, 0.86, 1],
    description:
      "The front group G1 moves toward the subject and the other groups stay still. The patent prints infinity and a near state, with the object 200 mm ahead of the first surface and about 0.28 m from the image, at 20.6, 34.0 and 48.5 mm. G1 travels 3.36 mm at each. The settings between them, and the near states at the other zoom positions, are calculated.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 7,
        objectDistanceMm: 200,
        distanceReference: "first-surface",
        source:
          "US 2012/0057246 A1, Embodiment 5, Table 5 (p. 6), Wide (close) column: D0 = 200 from the object to surface 1, D1 = 24.827.",
      },
      {
        zoomStation: 9,
        keyframe: 7,
        objectDistanceMm: 200,
        distanceReference: "first-surface",
        source:
          "US 2012/0057246 A1, Embodiment 5, Table 5 (p. 6), Middle (close) column: D0 = 200 from the object to surface 1, D1 = 10.962.",
      },
      {
        zoomStation: 17,
        keyframe: 7,
        objectDistanceMm: 200,
        distanceReference: "first-surface",
        source:
          "US 2012/0057246 A1, Embodiment 5, Table 5 (p. 6), Tele (close) column: D0 = 200 from the object to surface 1, D1 = 4.856.",
      },
    ],
  },
  gaps: {
    6: {
      label: "D1",
      values: [
        [21.471, 21.8599, 22.3004, 22.7362, 23.1988, 23.6915, 24.2577, 24.827],
        [19.3361, 19.7264, 20.168, 20.6045, 21.0672, 21.5597, 22.1247, 22.6921],
        [17.3902, 17.7816, 18.2241, 18.6611, 19.1241, 19.6162, 20.1804, 20.7462],
        [15.6132, 16.0056, 16.4488, 16.8863, 17.3494, 17.8413, 18.4048, 18.9692],
        [13.9846, 14.3776, 14.8214, 15.2591, 15.7223, 16.2141, 16.7771, 17.3406],
        [12.491, 12.8845, 13.3287, 13.7667, 14.23, 14.7217, 15.2843, 15.847],
        [11.1167, 11.5106, 11.955, 12.3932, 12.8566, 13.3482, 13.9105, 14.4727],
        [9.8507, 10.2446, 10.6892, 11.1274, 11.5908, 12.0824, 12.6447, 13.2067],
        [8.6837, 9.0777, 9.5223, 9.9605, 10.4239, 10.9156, 11.4779, 12.0397],
        [7.605, 7.9988, 8.4433, 8.8815, 9.3449, 9.8366, 10.399, 10.962],
        [6.6391, 7.0327, 7.4769, 7.9149, 8.3782, 8.87, 9.4326, 9.9951],
        [5.7415, 6.1347, 6.5786, 7.0164, 7.4796, 7.9714, 8.5343, 9.0975],
        [4.9062, 5.2989, 5.7424, 6.1799, 6.6431, 7.135, 7.6982, 8.2622],
        [4.1276, 4.5196, 4.9627, 5.4, 5.863, 6.355, 6.9187, 7.4836],
        [3.403, 3.7944, 4.2369, 4.6739, 5.1369, 5.629, 6.1932, 6.759],
        [2.7242, 3.1148, 3.5567, 3.9934, 4.4562, 4.9486, 5.5133, 6.0802],
        [2.0913, 2.4812, 2.9224, 3.3587, 3.8214, 4.3139, 4.8793, 5.4473],
        [1.5, 1.889, 2.3295, 2.7654, 3.228, 3.7207, 4.2868, 4.856],
      ],
    },
    14: {
      label: "D3",
      values: [
        [7.153, 7.153, 7.153, 7.153, 7.153, 7.153, 7.153, 7.153],
        [6.9705, 6.9705, 6.9705, 6.9705, 6.9705, 6.9705, 6.9705, 6.9705],
        [6.7819, 6.7819, 6.7819, 6.7819, 6.7819, 6.7819, 6.7819, 6.7819],
        [6.5874, 6.5874, 6.5874, 6.5874, 6.5874, 6.5874, 6.5874, 6.5874],
        [6.3865, 6.3865, 6.3865, 6.3865, 6.3865, 6.3865, 6.3865, 6.3865],
        [6.1797, 6.1797, 6.1797, 6.1797, 6.1797, 6.1797, 6.1797, 6.1797],
        [5.9666, 5.9666, 5.9666, 5.9666, 5.9666, 5.9666, 5.9666, 5.9666],
        [5.7473, 5.7473, 5.7473, 5.7473, 5.7473, 5.7473, 5.7473, 5.7473],
        [5.5222, 5.5222, 5.5222, 5.5222, 5.5222, 5.5222, 5.5222, 5.5222],
        [5.291, 5.291, 5.291, 5.291, 5.291, 5.291, 5.291, 5.291],
        [5.0617, 5.0617, 5.0617, 5.0617, 5.0617, 5.0617, 5.0617, 5.0617],
        [4.8265, 4.8265, 4.8265, 4.8265, 4.8265, 4.8265, 4.8265, 4.8265],
        [4.5855, 4.5855, 4.5855, 4.5855, 4.5855, 4.5855, 4.5855, 4.5855],
        [4.3385, 4.3385, 4.3385, 4.3385, 4.3385, 4.3385, 4.3385, 4.3385],
        [4.0863, 4.0863, 4.0863, 4.0863, 4.0863, 4.0863, 4.0863, 4.0863],
        [3.8274, 3.8274, 3.8274, 3.8274, 3.8274, 3.8274, 3.8274, 3.8274],
        [3.5634, 3.5634, 3.5634, 3.5634, 3.5634, 3.5634, 3.5634, 3.5634],
        [3.293, 3.293, 3.293, 3.293, 3.293, 3.293, 3.293, 3.293],
      ],
    },
    18: {
      label: "D4",
      values: [
        [20.834, 20.834, 20.834, 20.834, 20.834, 20.834, 20.834, 20.834],
        [21.837, 21.837, 21.837, 21.837, 21.837, 21.837, 21.837, 21.837],
        [22.866, 22.866, 22.866, 22.866, 22.866, 22.866, 22.866, 22.866],
        [23.92, 23.92, 23.92, 23.92, 23.92, 23.92, 23.92, 23.92],
        [25, 25, 25, 25, 25, 25, 25, 25],
        [26.104, 26.104, 26.104, 26.104, 26.104, 26.104, 26.104, 26.104],
        [27.233, 27.233, 27.233, 27.233, 27.233, 27.233, 27.233, 27.233],
        [28.386, 28.386, 28.386, 28.386, 28.386, 28.386, 28.386, 28.386],
        [29.561, 29.561, 29.561, 29.561, 29.561, 29.561, 29.561, 29.561],
        [30.759, 30.759, 30.759, 30.759, 30.759, 30.759, 30.759, 30.759],
        [31.938, 31.938, 31.938, 31.938, 31.938, 31.938, 31.938, 31.938],
        [33.137, 33.137, 33.137, 33.137, 33.137, 33.137, 33.137, 33.137],
        [34.356, 34.356, 34.356, 34.356, 34.356, 34.356, 34.356, 34.356],
        [35.595, 35.595, 35.595, 35.595, 35.595, 35.595, 35.595, 35.595],
        [36.85, 36.85, 36.85, 36.85, 36.85, 36.85, 36.85, 36.85],
        [38.128, 38.128, 38.128, 38.128, 38.128, 38.128, 38.128, 38.128],
        [39.421, 39.421, 39.421, 39.421, 39.421, 39.421, 39.421, 39.421],
        [40.73, 40.73, 40.73, 40.73, 40.73, 40.73, 40.73, 40.73],
      ],
    },
    STO: {
      label: "D2",
      values: [
        [2.745, 2.745, 2.745, 2.745, 2.745, 2.745, 2.745, 2.745],
        [2.9275, 2.9275, 2.9275, 2.9275, 2.9275, 2.9275, 2.9275, 2.9275],
        [3.1161, 3.1161, 3.1161, 3.1161, 3.1161, 3.1161, 3.1161, 3.1161],
        [3.3106, 3.3106, 3.3106, 3.3106, 3.3106, 3.3106, 3.3106, 3.3106],
        [3.5115, 3.5115, 3.5115, 3.5115, 3.5115, 3.5115, 3.5115, 3.5115],
        [3.7183, 3.7183, 3.7183, 3.7183, 3.7183, 3.7183, 3.7183, 3.7183],
        [3.9314, 3.9314, 3.9314, 3.9314, 3.9314, 3.9314, 3.9314, 3.9314],
        [4.1507, 4.1507, 4.1507, 4.1507, 4.1507, 4.1507, 4.1507, 4.1507],
        [4.3758, 4.3758, 4.3758, 4.3758, 4.3758, 4.3758, 4.3758, 4.3758],
        [4.607, 4.607, 4.607, 4.607, 4.607, 4.607, 4.607, 4.607],
        [4.8363, 4.8363, 4.8363, 4.8363, 4.8363, 4.8363, 4.8363, 4.8363],
        [5.0715, 5.0715, 5.0715, 5.0715, 5.0715, 5.0715, 5.0715, 5.0715],
        [5.3125, 5.3125, 5.3125, 5.3125, 5.3125, 5.3125, 5.3125, 5.3125],
        [5.5595, 5.5595, 5.5595, 5.5595, 5.5595, 5.5595, 5.5595, 5.5595],
        [5.8117, 5.8117, 5.8117, 5.8117, 5.8117, 5.8117, 5.8117, 5.8117],
        [6.0706, 6.0706, 6.0706, 6.0706, 6.0706, 6.0706, 6.0706, 6.0706],
        [6.3346, 6.3346, 6.3346, 6.3346, 6.3346, 6.3346, 6.3346, 6.3346],
        [6.604, 6.604, 6.604, 6.604, 6.604, 6.604, 6.604, 6.604],
      ],
    },
  },
  aperture: {
    fStops: [3.57, 4, 5.6, 8, 11, 16, 22],
    maxFNumber: 22,
    blades: 7,
    bladeRoundedness: 1,
  },
  projection: {
    kind: "rectilinear",
  },
  rearPlates: [
    {
      label: "Filter",
      thicknessMm: 2,
      nd: 1.5168,
      vd: 64.2,
      indexReference: "d",
      glass: "BSC7 (HOYA catalog equivalent; production supplier unspecified)",
      gapAfterMm: 1,
      source:
        "US 2012/0057246 A1, Embodiment 5, Table 5, surfaces 19 and 20 (infrared filter 500 in FIG. 9), with the printed 1.000 mm to the image plane.",
      identity: {
        role: "infraredCutFilter",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent installs an infrared filter 500 between the last lens group and the image plane (¶0036) without saying whose it is; it stands 1 mm ahead of the image, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },
  groups: [
    {
      text: "G1",
      fromSurface: "1",
      toSurface: "6",
    },
    {
      text: "G2",
      fromSurface: "7",
      toSurface: "11",
    },
    {
      text: "G3",
      fromSurface: "13",
      toSurface: "14",
    },
    {
      text: "G4",
      fromSurface: "15",
      toSurface: "18",
    },
  ],
  doublets: [
    {
      text: "C1",
      fromSurface: "9",
      toSurface: "11",
    },
  ],
  layout: {
    yScFill: 0.6,
  },
  checks: {
    gapSagFrac: 0.94,
  },
} satisfies LensDataV2Input;

export default LENS_DATA;
