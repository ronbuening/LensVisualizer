import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP H11-142740 A, Example 1, Table 1 and Figures 1–4 (Haruo Sato, Nikon). No scale factor is applied.
 *
 * Counts: 16 glass elements in 12 groups. The 0.05 mm aspherical resin layer on the front of L21 is listed as an
 * element of its own, so 17 bodies are modeled.
 *
 * Asphere 6A: the patent's equation has the square root of 1 − κ(y/R)² and prints κ = 400, so K = κ − 1 = 399. With
 * that value the traced d-line spherical aberration follows Figures 2–4. The terms in |y|³, |y|⁵ and |y|⁷ are printed
 * and are kept.
 *
 * Focus: G2 (surfaces 6A to 15) moves toward the subject, so D5 shrinks and D15 grows by the same amount. Table 1
 * prints infinity at 29, 50 and 102 mm and seven near rows, two at 29 mm, two at 50 mm and three at 102 mm, each with
 * its own back focus. All ten are used as printed. The printed magnifications do not belong to the printed object
 * distances: the last telephoto row is printed as −0.5 and computes to −0.533. They fit an object about 5.9 mm farther
 * away, with the film plane left at its infinity place.
 *
 * Calculated, not printed: the 16 zoom positions between the three printed ones, their f-numbers and near limits, and
 * every focus row that is not in Table 1. D21 and the back focus follow smooth curves in the logarithm of the focal
 * length through the printed values. D5 and D15 are solved for focal length and focus. Figures 2–4 print f/3.58, 4.19
 * and 4.57. The calculated f-numbers keep the iris radius on a smooth curve between them.
 *
 * Clear radii are read from Figure 1, to about 0.1 mm, except on seven surfaces that the resin or a contact limits (6A,
 * 12, 13, 23, 24, 28 and 29). The rear curve of L21 (surface 8) ends at a drawn flat. The figure draws the rims of four
 * pairs touching: L21/L22, L23/L24, L1/L2 and L3/L4. Surfaces 12, 13, 23, 24, 28 and 29 stop just short of the contact,
 * each with a flat out to the drawn edge. A facing pair may take up 97.5% of its air gap, which L21 and L22 need as
 * drawn. The resin is drawn out to 13.93 mm but would run out of thickness at 13.75 mm, so surface 6A ends at 13.4 mm.
 *
 * Glass: L22, L2a and L4 (nd 1.796681), L24a (1.772789) and L24b (1.804581) have no exact catalog row. A close glass is
 * named for color only, because it keeps the g-line focus within about 0.02 mm of Figures 2–4.
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-af-zoom-nikkor-28-105mm-f35-45d-if",
  maker: "Nikon",
  name: "NIKON AF ZOOM-NIKKOR 28-105mm f/3.5-4.5 D IF",
  subtitle: "JP H11-142740 A, Example 1 — Nikon / Sato",
  visible: true,

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2,
    specs: [
      "16 ELEMENTS / 12 GROUPS",
      "1 ASPHERICAL ELEMENT",
      "DESIGN f = 29–102 mm",
      "DESIGN F/3.58–4.57",
      "INTERNAL FOCUS / 1:2 MACRO",
    ],
    elementCount: 16,
    groupCount: 12,
    focalLengthMm: { marketing: [28, 105], design: [29, 102] },
    fNumber: { marketing: 3.5, design: 3.58 },
    closeFocusM: { marketing: [0.5, 0.22] },
  },

  source: {
    patentNumber: "JP H11-142740 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 1999,
    authors: ["Haruo Sato"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11a",
      label: "Element 1",
      diagramLabel: "L11a",
      type: "Negative Meniscus",
      nd: 1.860741,
      vd: 23.01,
      indexReference: "d",
      focalLengthMm: -165.5,
      glass: "J-SFH2 (Hikari)",
      role: "Dense flint at the front of the lens. It offsets the color error of the positive lenses of G1.",
      cemented: "C1",
    },
    {
      id: 2,
      name: "L11b",
      label: "Element 2",
      diagramLabel: "L11b",
      type: "Positive Meniscus",
      nd: 1.603001,
      vd: 65.42,
      indexReference: "d",
      focalLengthMm: 105.59,
      glass: "S-PHM53 (OHARA)",
      role: "Low-dispersion positive half of the front cemented pair.",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L12",
      label: "Element 3",
      diagramLabel: "L12",
      type: "Positive Meniscus",
      nd: 1.620409,
      vd: 60.14,
      indexReference: "d",
      focalLengthMm: 104.78,
      glass: "J-SK16 (Hikari)",
      role: "Supplies most of the converging power of G1.",
    },
    {
      id: 4,
      name: "L21r",
      label: "Element 4 — aspherical resin",
      diagramLabel: "L21r",
      type: "Hybrid Aspherical Resin Layer (1× Asph)",
      nd: 1.49521,
      vd: 56.34,
      indexReference: "d",
      focalLengthMm: -207.84,
      glass: "Unmatched (nd 1.49521 / νd 56.34)",
      role: "Thin resin bonded to the front of L21. Its outer face is the only aspherical surface of the lens.",
      cemented: "C2",
    },
    {
      id: 5,
      name: "L21",
      label: "Element 4 — glass body",
      diagramLabel: "L21",
      type: "Negative Meniscus",
      nd: 1.840421,
      vd: 43.35,
      indexReference: "d",
      focalLengthMm: -20.33,
      glass: "Unmatched (nd 1.84042 / νd 43.35)",
      role: "Strongest negative lens of the focusing group. Its steep rear face bends the wide-angle beam toward the axis.",
      cemented: "C2",
    },
    {
      id: 6,
      name: "L22",
      label: "Element 5",
      diagramLabel: "L22",
      type: "Biconcave Negative",
      nd: 1.796681,
      vd: 45.37,
      indexReference: "d",
      focalLengthMm: -28.22,
      glass: "J-LASF017 (Hikari), nearest catalog glass to nd 1.79668 / νd 45.37",
      role: "Second negative lens of G2. It shares the diverging power with L21.",
    },
    {
      id: 7,
      name: "L23",
      label: "Element 6",
      diagramLabel: "L23",
      type: "Biconvex Positive",
      nd: 1.68893,
      vd: 31.08,
      indexReference: "d",
      focalLengthMm: 24.03,
      glass: "S-TIM28 (OHARA)",
      role: "Positive flint that offsets color and spherical aberration of the negative lenses in G2.",
    },
    {
      id: 8,
      name: "L24a",
      label: "Element 7",
      diagramLabel: "L24a",
      type: "Biconcave Negative",
      nd: 1.772789,
      vd: 49.45,
      indexReference: "d",
      focalLengthMm: -20.34,
      glass: "M-TAF105 (HOYA), close catalog glass to nd 1.77279 / νd 49.45",
      role: "Negative half of the rear cemented pair of G2.",
      cemented: "C3",
    },
    {
      id: 9,
      name: "L24b",
      label: "Element 8",
      diagramLabel: "L24b",
      type: "Biconvex Positive",
      nd: 1.804581,
      vd: 25.5,
      indexReference: "d",
      focalLengthMm: 40.4,
      glass: "SF6 (Schott), nearest catalog glass to nd 1.80458 / νd 25.50",
      role: "Dense flint positive half of the pair. It balances the color of G2 so that focusing and zooming change it little.",
      cemented: "C3",
    },
    {
      id: 10,
      name: "L31",
      label: "Element 9",
      diagramLabel: "L31",
      type: "Biconvex Positive",
      nd: 1.61272,
      vd: 58.54,
      indexReference: "d",
      focalLengthMm: 54.68,
      glass: "BACD4 (HOYA)",
      role: "First lens behind the iris. It supplies most of the converging power of G3.",
    },
    {
      id: 11,
      name: "L32a",
      label: "Element 10",
      diagramLabel: "L32a",
      type: "Biconvex Positive",
      nd: 1.620409,
      vd: 60.14,
      indexReference: "d",
      focalLengthMm: 23.21,
      glass: "J-SK16 (Hikari)",
      role: "Positive half of the cemented pair in G3.",
      cemented: "C4",
    },
    {
      id: 12,
      name: "L32b",
      label: "Element 11",
      diagramLabel: "L32b",
      type: "Biconcave Negative",
      nd: 1.834,
      vd: 37.35,
      indexReference: "d",
      focalLengthMm: -24.17,
      glass: "NBFD10 (HOYA)",
      role: "High-index negative half of the pair. It corrects color and spherical aberration near the iris.",
      cemented: "C4",
    },
    {
      id: 13,
      name: "L1",
      label: "Element 12",
      diagramLabel: "L1",
      type: "Positive Meniscus",
      nd: 1.603001,
      vd: 65.42,
      indexReference: "d",
      focalLengthMm: 132.03,
      glass: "S-PHM53 (OHARA)",
      role: "Weak, strongly bent meniscus at the front of Gm. Its rear face forms the front air lens with L2.",
    },
    {
      id: 14,
      name: "L2a",
      label: "Element 13",
      diagramLabel: "L2a",
      type: "Negative Meniscus",
      nd: 1.796681,
      vd: 45.37,
      indexReference: "d",
      focalLengthMm: -28.16,
      glass: "J-LASF017 (Hikari), nearest catalog glass to nd 1.79668 / νd 45.37",
      role: "Negative half of the cemented pair in Gm. Its front face closes the front air lens.",
      cemented: "C5",
    },
    {
      id: 15,
      name: "L2b",
      label: "Element 14",
      diagramLabel: "L2b",
      type: "Biconvex Positive",
      nd: 1.5168,
      vd: 64.1,
      indexReference: "d",
      focalLengthMm: 18.71,
      glass: "J-BK7A (Hikari)",
      role: "Thick crown with the strongest positive power in the lens.",
      cemented: "C5",
    },
    {
      id: 16,
      name: "L3",
      label: "Element 15",
      diagramLabel: "L3",
      type: "Positive Meniscus",
      nd: 1.48749,
      vd: 70.41,
      indexReference: "d",
      focalLengthMm: 48.69,
      glass: "J-FK5 (Hikari)",
      role: "Low-dispersion positive lens. Its rear face forms the rear air lens with L4.",
    },
    {
      id: 17,
      name: "L4",
      label: "Element 16",
      diagramLabel: "L4",
      type: "Negative Meniscus",
      nd: 1.796681,
      vd: 45.37,
      indexReference: "d",
      focalLengthMm: -34.27,
      glass: "J-LASF017 (Hikari), nearest catalog glass to nd 1.79668 / νd 45.37",
      role: "Rear negative lens. It gives Gm a telephoto form and corrects coma and distortion of oblique beams.",
    },
  ],

  surfaces: [
    { label: "1", R: 64.59733, d: 1.6, sd: 28, medium: 1 },
    { label: "2", R: 43.93468, d: 7.0, sd: 26.4, medium: 2 },
    { label: "3", R: 133.25217, d: 0.1, sd: 26.4 },
    { label: "4", R: 44.96142, d: 6.0, sd: 24.2, medium: 3 },
    { label: "5", R: 138.3605, sd: 24.2 },
    {
      label: "6A",
      R: 359.22497,
      d: 0.05,
      sd: 13.4,
      medium: 4,
      asphere: {
        K: 399,
        A3: -2.456e-5,
        A4: 2.8177e-5,
        A5: 6.5534e-7,
        A6: -1.1808e-7,
        A7: -8.955e-10,
        A8: 5.0981e-10,
        A10: -1.0874e-12,
        A12: 3.1692e-15,
      },
    },
    { label: "7", R: 80.0, d: 1.6, sd: 13.9, medium: 5 },
    { label: "8", R: 13.94783, d: 5.0, sd: 9.36, rimExtensionSd: 13.9 },
    { label: "9", R: -50.56575, d: 1.0, sd: 11.2, medium: 6 },
    { label: "10", R: 40.83988, d: 0.5, sd: 11.2 },
    { label: "11", R: 27.38145, d: 4.0, sd: 9.3, medium: 7 },
    { label: "12", R: -39.38317, d: 1.6, sd: 8.8, rimExtensionSd: 9.3 },
    { label: "13", R: -16.515, d: 1.1, sd: 8.8, rimExtensionSd: 9.3, medium: 8 },
    { label: "14", R: 336.30779, d: 2.35, sd: 9.3, medium: 9 },
    { label: "15", R: -35.86929, sd: 9.3 },
    { label: "STO", R: "flat", d: 1.25 },
    { label: "17", R: 96.46656, d: 3.2, sd: 11, medium: 10 },
    { label: "18", R: -50.68213, d: 0.1, sd: 11 },
    { label: "19", R: 33.10808, d: 6.0, sd: 11.1, medium: 11 },
    { label: "20", R: -23.70721, d: 1.5, sd: 11.1, medium: 12 },
    { label: "21", R: 138.45459, sd: 11.1 },
    { label: "22", R: 15.0479, d: 3.2, sd: 11, medium: 13 },
    { label: "23", R: 17.07072, d: 1.3, sd: 9.8, rimExtensionSd: 11 },
    { label: "24", R: 27.02352, d: 1.85, sd: 9.8, rimExtensionSd: 11, medium: 14 },
    { label: "25", R: 11.88653, d: 8.5, sd: 9.05, medium: 15 },
    { label: "26", R: -39.19592, d: 1.0, sd: 9.05 },
    { label: "27", R: -92.6264, d: 6.0, sd: 10.5, medium: 16 },
    { label: "28", R: -19.29532, d: 1.2, sd: 10.3, rimExtensionSd: 10.5 },
    { label: "29", R: -14.89949, d: 1.5, sd: 10.3, rimExtensionSd: 10.8, medium: 17 },
    { label: "30", R: -34.25972, sd: 10.8 },
  ],

  zoom: {
    stations: [
      {
        focalLengthMm: 29,
        nominalFNumber: 3.58,
        closeFocusM: 0.4931288,
        label: "Wide",
        published: true,
        publishedFocus: [9, 15],
      },
      { focalLengthMm: 30.6, nominalFNumber: 3.65, closeFocusM: 0.4931351, published: false },
      { focalLengthMm: 32.4, nominalFNumber: 3.722, closeFocusM: 0.4931413, published: false },
      { focalLengthMm: 34.4, nominalFNumber: 3.795, closeFocusM: 0.4931476, published: false },
      { focalLengthMm: 36.7, nominalFNumber: 3.872, closeFocusM: 0.4931538, published: false },
      { focalLengthMm: 39.3, nominalFNumber: 3.949, closeFocusM: 0.49316, published: false },
      { focalLengthMm: 42.3, nominalFNumber: 4.028, closeFocusM: 0.4931663, published: false },
      { focalLengthMm: 45.8, nominalFNumber: 4.108, closeFocusM: 0.4931725, published: false },
      { focalLengthMm: 50, nominalFNumber: 4.19, closeFocusM: 0.4931788, published: true, publishedFocus: [6, 15] },
      { focalLengthMm: 55.2, nominalFNumber: 4.274, closeFocusM: 0.4345016, published: false },
      { focalLengthMm: 60.4, nominalFNumber: 4.342, closeFocusM: 0.3883024, published: false },
      { focalLengthMm: 65.6, nominalFNumber: 4.397, closeFocusM: 0.3509834, published: false },
      { focalLengthMm: 70.8, nominalFNumber: 4.441, closeFocusM: 0.3202087, published: false },
      { focalLengthMm: 76.0, nominalFNumber: 4.477, closeFocusM: 0.2943957, published: false },
      { focalLengthMm: 81.2, nominalFNumber: 4.506, closeFocusM: 0.272434, published: false },
      { focalLengthMm: 86.4, nominalFNumber: 4.529, closeFocusM: 0.2535215, published: false },
      { focalLengthMm: 91.6, nominalFNumber: 4.547, closeFocusM: 0.2370643, published: false },
      { focalLengthMm: 96.8, nominalFNumber: 4.56, closeFocusM: 0.2226136, published: false },
      {
        focalLengthMm: 102,
        nominalFNumber: 4.57,
        closeFocusM: 0.2098233,
        label: "Tele",
        published: true,
        publishedFocus: [2, 8, 15],
      },
    ],
  },

  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.001 mm of paraxial focus across the modeled zoom stations.",
  },

  focus: {
    closeFocusM: 0.2098233,
    keyframes: [
      0, 0.034, 0.070395014, 0.12, 0.177, 0.241, 0.317514342, 0.367, 0.425329993, 0.522237281, 0.676, 0.765, 0.837,
      0.898, 0.952, 1,
    ],
    description:
      "G2 moves toward the subject and the other groups stay in place. The patent prints near positions down to 0.49 m at 29, 50 and 102 mm, and one macro position at 102 mm, 0.21 m from the film. All other positions are calculated.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 9,
        objectDistanceMm: 818.4666,
        distanceReference: "first-surface",
        source:
          "JP H11-142740 A, Example 1, Table 1 (p. 7), f = 29 mm, column β = −0.03333: D0 = 818.4666 mm. Table 1 does not define where D0 starts. The first-surface reference is identified by the conjugate audit.",
      },
      {
        zoomStation: 0,
        keyframe: 15,
        objectDistanceMm: 367.3112,
        distanceReference: "first-surface",
        source:
          "JP H11-142740 A, Example 1, Table 1 (p. 7), f = 29 mm, column β = −0.06945: D0 = 367.3112 mm. Table 1 does not define where D0 starts. The first-surface reference is identified by the conjugate audit.",
      },
      {
        zoomStation: 8,
        keyframe: 6,
        objectDistanceMm: 1411.8082,
        distanceReference: "first-surface",
        source:
          "JP H11-142740 A, Example 1, Table 1 (p. 7), f = 50 mm, column β = −0.03333: D0 = 1411.8082 mm. Table 1 does not define where D0 starts. The first-surface reference is identified by the conjugate audit.",
      },
      {
        zoomStation: 8,
        keyframe: 15,
        objectDistanceMm: 351.666,
        distanceReference: "first-surface",
        source:
          "JP H11-142740 A, Example 1, Table 1 (p. 7), f = 50 mm, column β = −0.11481: D0 = 351.6660 mm. Table 1 does not define where D0 starts. The first-surface reference is identified by the conjugate audit.",
      },
      {
        zoomStation: 18,
        keyframe: 2,
        objectDistanceMm: 2817.227,
        distanceReference: "first-surface",
        source:
          "JP H11-142740 A, Example 1, Table 1 (p. 7), f = 102 mm, column β = −0.03333: D0 = 2817.2270 mm. Table 1 does not define where D0 starts. The first-surface reference is identified by the conjugate audit.",
      },
      {
        zoomStation: 18,
        keyframe: 8,
        objectDistanceMm: 329.6774,
        distanceReference: "first-surface",
        source:
          "JP H11-142740 A, Example 1, Table 1 (p. 7), f = 102 mm, column β = −0.19148: D0 = 329.6774 mm. Table 1 does not define where D0 starts. The first-surface reference is identified by the conjugate audit.",
      },
      {
        zoomStation: 18,
        keyframe: 15,
        objectDistanceMm: 44.835,
        distanceReference: "first-surface",
        source:
          "JP H11-142740 A, Example 1, Table 1 (p. 7), f = 102 mm, column β = −0.50000: D0 = 44.8350 mm. Table 1 does not define where D0 starts. The first-surface reference is identified by the conjugate audit.",
      },
    ],
  },

  gaps: {
    "5": {
      label: "D5",
      values: [
        [
          1.82043, 1.78979, 1.75669, 1.71105, 1.65785, 1.59712, 1.52309, 1.47435, 1.416, 1.31685, 1.15345, 1.05526,
          0.97375, 0.90317, 0.83948, 0.78191,
        ],
        [
          2.51939, 2.4879, 2.45388, 2.407, 2.35236, 2.29, 2.21401, 2.16399, 2.10413, 2.00243, 1.83496, 1.73436, 1.65088,
          1.57862, 1.51343, 1.45448,
        ],
        [
          3.38727, 3.35467, 3.31947, 3.27096, 3.21445, 3.14998, 3.07145, 3.01978, 2.95797, 2.853, 2.68026, 2.57657,
          2.49057, 2.41615, 2.34903, 2.28836,
        ],
        [
          4.41595, 4.38197, 4.34527, 4.29473, 4.23587, 4.16876, 4.08706, 4.03333, 3.96908, 3.86004, 3.68078, 3.57328,
          3.48416, 3.40709, 3.33761, 3.27482,
        ],
        [
          5.64431, 5.60854, 5.56994, 5.5168, 5.45494, 5.38447, 5.29873, 5.24238, 5.17504, 5.06086, 4.87337, 4.76108,
          4.66806, 4.58767, 4.51523, 4.44981,
        ],
        [
          7.05331, 7.01532, 6.97434, 6.91795, 6.85237, 6.77771, 6.68698, 6.6274, 6.55626, 6.43574, 6.23819, 6.12005,
          6.0223, 5.93788, 5.86187, 5.79326,
        ],
        [
          8.66894, 8.62812, 8.58412, 8.52363, 8.45336, 8.37344, 8.27644, 8.21282, 8.13692, 8.00852, 7.79853, 7.6732,
          7.56964, 7.48029, 7.39993, 7.32744,
        ],
        [
          10.5055, 10.46106, 10.4132, 10.34747, 10.27121, 10.18462, 10.0797, 10.01099, 9.92912, 9.79087, 9.56541,
          9.4312, 9.3205, 9.22513, 9.13944, 9.06223,
        ],
        [
          12.60993, 12.5607, 12.50774, 12.43511, 12.351, 12.2557, 12.14048, 12.06518, 11.97561, 11.82474, 11.5796,
          11.4342, 11.31453, 11.21163, 11.11932, 11.03629,
        ],
        [
          15.04253, 14.97912, 14.91101, 14.81775, 14.70993, 14.58798, 14.44082, 14.3448, 14.2307, 14.03874, 13.72728,
          13.54264, 13.39065, 13.25991, 13.14255, 13.03687,
        ],
        [
          17.27933, 17.199, 17.11289, 16.99528, 16.8597, 16.70678, 16.52283, 16.40308, 16.26104, 16.02261, 15.63674,
          15.4083, 15.22031, 15.05855, 14.91328, 14.78238,
        ],
        [
          19.32919, 19.22884, 19.1216, 18.97562, 18.80801, 18.61974, 18.39421, 18.24788, 18.07474, 17.78498, 17.31768,
          17.04157, 16.81444, 16.61896, 16.44329, 16.28486,
        ],
        [
          21.20658, 21.08273, 20.9509, 20.77228, 20.56824, 20.34028, 20.06864, 19.89314, 19.6861, 19.34089, 18.78645,
          18.45957, 18.19074, 17.95926, 17.75105, 17.56303,
        ],
        [
          22.92752, 22.77625, 22.61607, 22.40031, 22.15544, 21.88361, 21.56177, 21.35484, 21.11159, 20.70765, 20.06178,
          19.68175, 19.3692, 19.09982, 18.85716, 18.63763,
        ],
        [
          24.50768, 24.32461, 24.13203, 23.87446, 23.58442, 23.26486, 22.88928, 22.64911, 22.36787, 21.90287, 21.16261,
          20.72771, 20.36978, 20.0608, 19.78186, 19.52883,
        ],
        [
          25.96163, 25.74187, 25.51253, 25.20841, 24.86905, 24.49836, 24.06618, 23.79143, 23.471, 22.9435, 22.10706,
          21.61602, 21.21128, 20.86105, 20.54386, 20.25509,
        ],
        [
          27.30253, 27.0406, 26.76989, 26.41448, 26.02198, 25.5973, 25.10643, 24.79628, 24.436, 23.84538, 22.9119,
          22.36371, 21.91075, 21.5174, 21.15964, 20.8323,
        ],
        [
          28.54211, 28.23191, 27.91498, 27.50367, 27.05465, 26.57376, 26.02292, 25.67699, 25.27671, 24.62302, 23.59229,
          22.98599, 22.48319, 22.04446, 21.64313, 21.27352,
        ],
        [
          29.69067, 29.32542, 28.95724, 28.48566, 27.97729, 27.43869, 26.82735, 26.44571, 26.00578, 25.28955, 24.16166,
          23.49615, 22.94146, 22.45439, 22.00551, 21.58877,
        ],
      ],
    },
    "15": {
      label: "D15",
      values: [
        [
          11.73242, 11.76306, 11.79616, 11.8418, 11.895, 11.95573, 12.02976, 12.0785, 12.13685, 12.236, 12.3994,
          12.49759, 12.5791, 12.64968, 12.71337, 12.77094,
        ],
        [
          10.95993, 10.99142, 11.02544, 11.07232, 11.12696, 11.18932, 11.26531, 11.31533, 11.37519, 11.47689, 11.64436,
          11.74496, 11.82844, 11.9007, 11.96589, 12.02484,
        ],
        [
          10.20877, 10.24137, 10.27657, 10.32508, 10.38159, 10.44606, 10.52459, 10.57626, 10.63807, 10.74304, 10.91578,
          11.01947, 11.10547, 11.17989, 11.24701, 11.30768,
        ],
        [
          9.48842, 9.5224, 9.5591, 9.60964, 9.6685, 9.73561, 9.81731, 9.87104, 9.93529, 10.04433, 10.22359, 10.33109,
          10.42021, 10.49728, 10.56676, 10.62955,
        ],
        [
          8.77486, 8.81063, 8.84923, 8.90237, 8.96423, 9.0347, 9.12044, 9.17679, 9.24413, 9.35831, 9.5458, 9.65809,
          9.75111, 9.8315, 9.90394, 9.96936,
        ],
        [
          8.08137, 8.11936, 8.16034, 8.21673, 8.28231, 8.35697, 8.4477, 8.50728, 8.57842, 8.69894, 8.89649, 9.01463,
          9.11238, 9.1968, 9.27281, 9.34142,
        ],
        [
          7.39378, 7.4346, 7.4786, 7.53909, 7.60936, 7.68928, 7.78628, 7.8499, 7.9258, 8.0542, 8.26419, 8.38952,
          8.49308, 8.58243, 8.66279, 8.73528,
        ],
        [
          6.70507, 6.74951, 6.79737, 6.8631, 6.93936, 7.02595, 7.13087, 7.19958, 7.28145, 7.4197, 7.64516, 7.77937,
          7.89007, 7.98544, 8.07113, 8.14834,
        ],
        [
          5.99633, 6.04556, 6.09852, 6.17115, 6.25526, 6.35056, 6.46578, 6.54108, 6.63065, 6.78152, 7.02666, 7.17206,
          7.29173, 7.39463, 7.48694, 7.56997,
        ],
        [
          5.24528, 5.30869, 5.3768, 5.47006, 5.57788, 5.69983, 5.84699, 5.94301, 6.05711, 6.24907, 6.56053, 6.74517,
          6.89716, 7.0279, 7.14526, 7.25094,
        ],
        [
          4.59285, 4.67318, 4.75929, 4.8769, 5.01248, 5.1654, 5.34935, 5.4691, 5.61114, 5.84957, 6.23544, 6.46388,
          6.65187, 6.81363, 6.9589, 7.0898,
        ],
        [
          4.0107, 4.11105, 4.21829, 4.36427, 4.53188, 4.72015, 4.94568, 5.09201, 5.26515, 5.55491, 6.02221, 6.29832,
          6.52545, 6.72093, 6.8966, 7.05503,
        ],
        [
          3.48022, 3.60407, 3.7359, 3.91452, 4.11856, 4.34652, 4.61816, 4.79366, 5.0007, 5.34591, 5.90035, 6.22723,
          6.49606, 6.72754, 6.93575, 7.12377,
        ],
        [
          2.98869, 3.13996, 3.30014, 3.5159, 3.76077, 4.0326, 4.35444, 4.56137, 4.80462, 5.20856, 5.85443, 6.23446,
          6.54701, 6.81639, 7.05905, 7.27858,
        ],
        [
          2.52714, 2.71021, 2.90279, 3.16036, 3.4504, 3.76996, 4.14554, 4.38571, 4.66695, 5.13195, 5.87221, 6.30711,
          6.66504, 6.97402, 7.25296, 7.50599,
        ],
        [
          2.08904, 2.3088, 2.53814, 2.84226, 3.18162, 3.55231, 3.98449, 4.25924, 4.57967, 5.10717, 5.94361, 6.43465,
          6.83939, 7.18962, 7.50681, 7.79558,
        ],
        [
          1.66956, 1.93149, 2.2022, 2.55761, 2.95011, 3.37479, 3.86566, 4.17581, 4.53609, 5.12671, 6.06019, 6.60838,
          7.06134, 7.45469, 7.81245, 8.13979,
        ],
        [
          1.26501, 1.57521, 1.89214, 2.30345, 2.75247, 3.23336, 3.7842, 4.13013, 4.53041, 5.1841, 6.21483, 6.82113,
          7.32393, 7.76266, 8.16399, 8.5336,
        ],
        [
          0.87257, 1.23782, 1.606, 2.07758, 2.58595, 3.12455, 3.73589, 4.11753, 4.55746, 5.27369, 6.40158, 7.06709,
          7.62178, 8.10885, 8.55773, 8.97447,
        ],
      ],
    },
    "21": {
      label: "D21",
      values: [
        [
          5.79309, 5.79309, 5.79309, 5.79309, 5.79309, 5.79309, 5.79309, 5.79309, 5.79309, 5.79309, 5.79309, 5.79309,
          5.79309, 5.79309, 5.79309, 5.79309,
        ],
        [
          5.41042, 5.41042, 5.41042, 5.41042, 5.41042, 5.41042, 5.41042, 5.41042, 5.41042, 5.41042, 5.41042, 5.41042,
          5.41042, 5.41042, 5.41042, 5.41042,
        ],
        [
          5.01984, 5.01984, 5.01984, 5.01984, 5.01984, 5.01984, 5.01984, 5.01984, 5.01984, 5.01984, 5.01984, 5.01984,
          5.01984, 5.01984, 5.01984, 5.01984,
        ],
        [
          4.62905, 4.62905, 4.62905, 4.62905, 4.62905, 4.62905, 4.62905, 4.62905, 4.62905, 4.62905, 4.62905, 4.62905,
          4.62905, 4.62905, 4.62905, 4.62905,
        ],
        [
          4.22806, 4.22806, 4.22806, 4.22806, 4.22806, 4.22806, 4.22806, 4.22806, 4.22806, 4.22806, 4.22806, 4.22806,
          4.22806, 4.22806, 4.22806, 4.22806,
        ],
        [
          3.82802, 3.82802, 3.82802, 3.82802, 3.82802, 3.82802, 3.82802, 3.82802, 3.82802, 3.82802, 3.82802, 3.82802,
          3.82802, 3.82802, 3.82802, 3.82802,
        ],
        [
          3.42564, 3.42564, 3.42564, 3.42564, 3.42564, 3.42564, 3.42564, 3.42564, 3.42564, 3.42564, 3.42564, 3.42564,
          3.42564, 3.42564, 3.42564, 3.42564,
        ],
        [
          3.0229, 3.0229, 3.0229, 3.0229, 3.0229, 3.0229, 3.0229, 3.0229, 3.0229, 3.0229, 3.0229, 3.0229, 3.0229,
          3.0229, 3.0229, 3.0229,
        ],
        [
          2.61711, 2.61711, 2.61711, 2.61711, 2.61711, 2.61711, 2.61711, 2.61711, 2.61711, 2.61711, 2.61711, 2.61711,
          2.61711, 2.61711, 2.61711, 2.61711,
        ],
        [
          2.20823, 2.20823, 2.20823, 2.20823, 2.20823, 2.20823, 2.20823, 2.20823, 2.20823, 2.20823, 2.20823, 2.20823,
          2.20823, 2.20823, 2.20823, 2.20823,
        ],
        [
          1.88106, 1.88106, 1.88106, 1.88106, 1.88106, 1.88106, 1.88106, 1.88106, 1.88106, 1.88106, 1.88106, 1.88106,
          1.88106, 1.88106, 1.88106, 1.88106,
        ],
        [
          1.61853, 1.61853, 1.61853, 1.61853, 1.61853, 1.61853, 1.61853, 1.61853, 1.61853, 1.61853, 1.61853, 1.61853,
          1.61853, 1.61853, 1.61853, 1.61853,
        ],
        [
          1.408, 1.408, 1.408, 1.408, 1.408, 1.408, 1.408, 1.408, 1.408, 1.408, 1.408, 1.408, 1.408, 1.408, 1.408,
          1.408,
        ],
        [
          1.23991, 1.23991, 1.23991, 1.23991, 1.23991, 1.23991, 1.23991, 1.23991, 1.23991, 1.23991, 1.23991, 1.23991,
          1.23991, 1.23991, 1.23991, 1.23991,
        ],
        [
          1.10688, 1.10688, 1.10688, 1.10688, 1.10688, 1.10688, 1.10688, 1.10688, 1.10688, 1.10688, 1.10688, 1.10688,
          1.10688, 1.10688, 1.10688, 1.10688,
        ],
        [
          1.0031, 1.0031, 1.0031, 1.0031, 1.0031, 1.0031, 1.0031, 1.0031, 1.0031, 1.0031, 1.0031, 1.0031, 1.0031,
          1.0031, 1.0031, 1.0031,
        ],
        [
          0.92397, 0.92397, 0.92397, 0.92397, 0.92397, 0.92397, 0.92397, 0.92397, 0.92397, 0.92397, 0.92397, 0.92397,
          0.92397, 0.92397, 0.92397, 0.92397,
        ],
        [
          0.86577, 0.86577, 0.86577, 0.86577, 0.86577, 0.86577, 0.86577, 0.86577, 0.86577, 0.86577, 0.86577, 0.86577,
          0.86577, 0.86577, 0.86577, 0.86577,
        ],
        [
          0.82545, 0.82545, 0.82545, 0.82545, 0.82545, 0.82545, 0.82545, 0.82545, 0.82545, 0.82545, 0.82545, 0.82545,
          0.82545, 0.82545, 0.82545, 0.82545,
        ],
      ],
    },
    "30": {
      label: "BF",
      values: [
        [
          37.94289, 37.94291, 37.94299, 37.94319, 37.94356, 37.94416, 37.94515, 37.94597, 37.9471, 37.94948, 37.95451,
          37.95827, 37.9618, 37.96517, 37.96846, 37.97169,
        ],
        [
          39.48248, 39.48251, 39.48259, 39.48282, 39.48323, 39.4839, 39.485, 39.4859, 39.48717, 39.48978, 39.49539,
          39.49956, 39.50348, 39.50722, 39.51086, 39.51439,
        ],
        [
          41.07731, 41.07734, 41.07744, 41.07769, 41.07815, 41.0789, 41.08013, 41.08114, 41.08255, 41.08548, 41.09174,
          41.09639, 41.10077, 41.10494, 41.109, 41.11293,
        ],
        [
          42.70012, 42.70015, 42.70026, 42.70055, 42.70106, 42.7019, 42.70329, 42.70443, 42.70602, 42.7093, 42.71633,
          42.72154, 42.72644, 42.7311, 42.73565, 42.74005,
        ],
        [
          44.39784, 44.39788, 44.398, 44.39832, 44.39891, 44.39987, 44.40144, 44.40273, 44.40453, 44.40824, 44.41619,
          44.42208, 44.4276, 44.43286, 44.43799, 44.44294,
        ],
        [
          46.13035, 46.13039, 46.13054, 46.13091, 46.13158, 46.13267, 46.13447, 46.13593, 46.13799, 46.14222, 46.15125,
          46.15793, 46.16419, 46.17015, 46.17595, 46.18156,
        ],
        [
          47.92014, 47.92019, 47.92036, 47.92078, 47.92156, 47.92282, 47.92489, 47.92658, 47.92894, 47.93379, 47.94414,
          47.95177, 47.95892, 47.96571, 47.97232, 47.97869,
        ],
        [
          49.77021, 49.77027, 49.77047, 49.77096, 49.77187, 49.77334, 49.77575, 49.77771, 49.78044, 49.78607, 49.79801,
          49.8068, 49.81502, 49.82281, 49.83039, 49.83769,
        ],
        [
          51.7107, 51.71077, 51.711, 51.71159, 51.71267, 51.7144, 51.71726, 51.71956, 51.72277, 51.72937, 51.74331,
          51.75354, 51.76307, 51.7721, 51.78087, 51.78941,
        ],
        [
          53.77127, 53.77138, 53.77175, 53.77267, 53.77436, 53.77708, 53.78154, 53.78516, 53.79021, 53.80057, 53.82255,
          53.83872, 53.85387, 53.86825, 53.88225, 53.89576,
        ],
        [
          55.52864, 55.52881, 55.52935, 55.53073, 55.53325, 55.5373, 55.54395, 55.54934, 55.55685, 55.57227, 55.60506,
          55.62928, 55.65202, 55.67369, 55.69485, 55.71534,
        ],
        [
          57.04227, 57.04251, 57.0433, 57.04528, 57.04888, 57.05468, 57.06415, 57.07183, 57.08252, 57.10447, 57.1512,
          57.18582, 57.21844, 57.24963, 57.28021, 57.30993,
        ],
        [
          58.35662, 58.35695, 58.35805, 58.3608, 58.36579, 58.37378, 58.38681, 58.39734, 58.412, 58.44206, 58.50613,
          58.55376, 58.59879, 58.64204, 58.68462, 58.72619,
        ],
        [
          59.5057, 59.50615, 59.50764, 59.51135, 59.51805, 59.52873, 59.54609, 59.56008, 59.57952, 59.61937, 59.70438,
          59.76781, 59.82807, 59.8862, 59.94375, 60.00023,
        ],
        [
          60.51602, 60.51662, 60.51859, 60.52347, 60.53223, 60.54614, 60.56862, 60.58669, 60.61177, 60.6631, 60.7728,
          60.85504, 60.93357, 61.00981, 61.08574, 61.16077,
        ],
        [
          61.40858, 61.40936, 61.41191, 61.41819, 61.42938, 61.44706, 61.47547, 61.49826, 61.52982, 61.59435, 61.73259,
          61.83683, 61.93705, 62.03502, 62.13338, 62.23136,
        ],
        [
          62.2003, 62.2013, 62.20454, 62.21246, 62.22647, 62.24845, 62.28361, 62.31172, 62.35058, 62.43002, 62.60076,
          62.73047, 62.85617, 62.98015, 63.10579, 63.23222,
        ],
        [
          62.90491, 62.90617, 62.91021, 62.92002, 62.93724, 62.96406, 63.00674, 63.04076, 63.08773, 63.18376, 63.39111,
          63.55007, 63.70563, 63.8607, 64.01966, 64.18164,
        ],
        [
          63.53376, 63.53532, 63.54029, 63.55225, 63.57304, 63.60523, 63.65616, 63.69664, 63.7528, 63.86677, 64.11504,
          64.30751, 64.49805, 64.69043, 64.89046, 65.09963,
        ],
      ],
    },
  },

  aperture: { fStops: [3.58, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "5" },
    { text: "G2 (focus)", fromSurface: "6A", toSurface: "15" },
    { text: "G3", fromSurface: "STO", toSurface: "21" },
    { text: "Gm", fromSurface: "22", toSurface: "30" },
  ],
  doublets: [
    { text: "C1", fromSurface: "1", toSurface: "3" },
    { text: "C2", fromSurface: "6A", toSurface: "8" },
    { text: "C3", fromSurface: "13", toSurface: "15" },
    { text: "C4", fromSurface: "19", toSurface: "21" },
    { text: "C5", fromSurface: "24", toSurface: "26" },
  ],

  layout: { yScFill: 0.5 },

  checks: { gapSagFrac: 0.975 },
} satisfies LensDataV2Input;

export default LENS_DATA;
