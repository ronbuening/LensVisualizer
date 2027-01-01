import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * WO 2014/007298 A1, Example 2 (printed pp. 14-18, Figs. 3 and 4). Dimensions are as printed, without scaling.
 * Ten glass elements in eight groups, plus a 0.2 mm aspherical resin layer bonded to the rear of L2.
 *
 * Index line: the table heads its indices nd, but ten of the eleven equal HOYA catalog values at the e line, and
 * Example 3 prints the same eleven Abbe numbers with the matching d-line indices. The printed numbers are kept and
 * read as e-line indices with d-line Abbe numbers.
 * Conic constant: the printed K is 1 + k, so the file stores K = printed K - 1. Four of the five aspherical faces
 * print K = 1.0000, a spherical base only in this reading, and only this reading gives the spherical aberration of
 * Fig. 4. The equation in paragraph 0122 is misprinted; it contains (1 + k), but Fig. 4 excludes that reading.
 * Telephoto D(13): printed 4.6373, applied 4.8373. The applied value gives the stated 17.52 mm focal length, the
 * stated 13.502 mm focal length of G2 and G3 together, the printed back focus, and the sum D(13) + D(15) = 7.079 mm
 * of the other two rows.
 *
 * Cover plate: the patent lists none, but the field curves of Fig. 4 need about 2 mm of plane glass in front of the
 * image. The model adds the 2.0 mm plate that Sony prints for its E 50mm f/1.8 (JP 2012-242690 A). The printed back
 * focus is kept as its equivalent in air, so D20 = back focus - 2.0 / 1.51872 - 1.0. Where the plate stands in that
 * space has no optical effect.
 *
 * Printed: the wide, middle and telephoto rows at infinity, the iris position and the back focus.
 * Calculated: eight further zoom rows, the travel of G3 to 0.25 m, and the iris radius for f/4.1.
 * Clear radii end where the curved faces end in Sony's own optical section (1.469 mm per PDF point, both axes), to about
 * 0.1 mm; the hidden glass-to-resin joint takes the radius of the resin face. S7 is drawn to 9.8 mm and set to 10.0 mm.
 * The flat rims drawn outside S2, S7, S8, S14, S15, S16, S19 and S20 are rimExtensionSd. L1 and L2 nearly touch at the
 * rim, so their profiles may fill 97% of the gap.
 */
const LENS_DATA = {
  schema: 2,
  key: "sony-e-10-18mm-f4-oss",
  maker: "Sony",
  name: "SONY E 10-18mm f/4 OSS",
  subtitle: "WO 2014/007298 A1, Example 2 — Tamron & Sony / Li & Miyagawa",
  visible: true,
  catalog: {
    lensMounts: ["sony-fe"],
    imageFormat: "aps-c",
    specs: [
      "10 ELEMENTS / 8 GROUPS",
      "3 ASPHERICAL ELEMENTS",
      "1 SUPER ED ELEMENT",
      "DESIGN f = 10.30–17.52 mm",
      "DESIGN F/4.1",
      "OPTICAL STEADYSHOT",
    ],
    elementCount: 10,
    groupCount: 8,
    focalLengthMm: { marketing: [10, 18], design: [10.3, 17.52] },
    fNumber: { marketing: 4, design: 4.1 },
    closeFocusM: { marketing: 0.25 },
  },
  source: {
    patentNumber: "WO 2014/007298 A1",
    example: { label: "Example 2", id: "2" },
    patentYear: 2014,
    authors: ["Dayong Li", "Naoki Miyagawa"],
    assignees: ["Tamron Co., Ltd.", "Sony Corporation"],
    sdSource: "figure-measured",
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.83945,
      vd: 42.72,
      indexReference: "e",
      indexReferenceNote:
        "The patent heads this column nd and names the d line, but ten of its eleven indices equal HOYA catalog e-line values and none equals a d-line value; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -35.82,
      glass: "TAFD5G (HOYA; catalog ne 1.83945 and vd 42.72 as printed; supplier unconfirmed)",
      role: "Largest element and first negative meniscus of G1; spherical on both faces.",
      diagramLabel: "L1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.6998,
      vd: 55.46,
      indexReference: "e",
      indexReferenceNote:
        "The patent heads this column nd and names the d line, but ten of its eleven indices equal HOYA catalog e-line values and none equals a d-line value; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -24.41,
      glass: "LAC14 (HOYA; catalog ne 1.69980 and vd 55.46 as printed; supplier unconfirmed)",
      role: "Second and stronger negative meniscus of G1; its rear face carries the aspherical resin layer.",
      diagramLabel: "L2",
      cemented: "H1",
    },
    {
      id: 3,
      name: "L2r",
      label: "Element 2 resin layer",
      type: "Resin Layer (1× Asph)",
      nd: 1.5392,
      vd: 41.21,
      indexReference: "e",
      indexReferenceNote:
        "The patent heads this column nd and names the d line, but ten of its eleven indices equal HOYA catalog e-line values and none equals a d-line value; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -86.45,
      glass: "Unmatched (nd 1.5392 / vd 41.21 as printed; bonded resin, supplier not published)",
      role: "Thin moulded layer on the rear of L2; its aspherical face acts mainly on distortion and the outer field.",
      diagramLabel: "L2r",
      cemented: "H1",
    },
    {
      id: 4,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.85505,
      vd: 23.78,
      indexReference: "e",
      indexReferenceNote:
        "The patent heads this column nd and names the d line, but ten of its eleven indices equal HOYA catalog e-line values and none equals a d-line value; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 49.25,
      glass: "FDS90 (HOYA; catalog ne 1.85505 and vd 23.78 as printed; supplier unconfirmed)",
      role: "High-dispersion positive meniscus that offsets the colour of the two front negatives and closes G1.",
      diagramLabel: "L3",
    },
    {
      id: 5,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.76857,
      vd: 26.61,
      indexReference: "e",
      indexReferenceNote:
        "The patent heads this column nd and names the d line, but ten of its eleven indices equal HOYA catalog e-line values and none equals a d-line value; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -100.56,
      glass: "FD140 (HOYA; catalog ne 1.76857 and vd 26.61 as printed; supplier unconfirmed)",
      role: "Weak negative meniscus ahead of the iris; it shifts across the axis for image stabilization.",
      diagramLabel: "L4",
    },
    {
      id: 6,
      name: "L5",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 2.00912,
      vd: 29.13,
      indexReference: "e",
      indexReferenceNote:
        "The patent heads this column nd and names the d line, but ten of its eleven indices equal HOYA catalog e-line values and none equals a d-line value; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -27.76,
      glass: "TAFD55 (HOYA; catalog ne 2.00912 and vd 29.13 as printed; supplier unconfirmed)",
      role: "Front member of the cemented pair behind the iris; its index is 0.44 higher than L6 at their steep joint.",
      diagramLabel: "L5",
      cemented: "C1",
    },
    {
      id: 7,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.57046,
      vd: 42.84,
      indexReference: "e",
      indexReferenceNote:
        "The patent heads this column nd and names the d line, but ten of its eleven indices equal HOYA catalog e-line values and none equals a d-line value; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 13.6,
      glass: "E-FL6 (HOYA; catalog ne 1.57046 and vd 42.84 as printed; supplier unconfirmed)",
      role: "Positive member of the cemented pair and the main converging power of G2.",
      diagramLabel: "L6",
      cemented: "C1",
    },
    {
      id: 8,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive (2× Asph)",
      nd: 1.58547,
      vd: 59.46,
      indexReference: "e",
      indexReferenceNote:
        "The patent heads this column nd and names the d line, but ten of its eleven indices equal HOYA catalog e-line values and none equals a d-line value; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 17.66,
      glass: "M-BACD12 (HOYA; catalog ne 1.58547 and vd 59.46 as printed; supplier unconfirmed)",
      role: "The whole of G3: a single light element that moves toward the subject to focus.",
      diagramLabel: "L7",
    },
    {
      id: 9,
      name: "L8",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.83945,
      vd: 42.72,
      indexReference: "e",
      indexReferenceNote:
        "The patent heads this column nd and names the d line, but ten of its eleven indices equal HOYA catalog e-line values and none equals a d-line value; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -10.24,
      glass: "TAFD5G (HOYA; catalog ne 1.83945 and vd 42.72 as printed; supplier unconfirmed)",
      role: "Strongest negative element; cemented to L9 at the front of G4.",
      diagramLabel: "L8",
      cemented: "C2",
    },
    {
      id: 10,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.4381,
      vd: 95.1,
      indexReference: "e",
      indexReferenceNote:
        "The patent heads this column nd and names the d line, but ten of its eleven indices equal HOYA catalog e-line values and none equals a d-line value; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: 14.3,
      glass: "FCD100 (HOYA; catalog ne 1.43810 and vd 95.10 as printed; supplier unconfirmed)",
      apd: "inferred",
      apdNote:
        "Sony's optical section marks this element as Super ED glass; the printed index and Abbe number match HOYA FCD100.",
      role: "Thick low-dispersion positive element cemented to L8; the pair balances colour behind the focusing element.",
      diagramLabel: "L9",
      cemented: "C2",
    },
    {
      id: 11,
      name: "L10",
      label: "Element 10",
      type: "Biconcave Negative (2× Asph)",
      nd: 1.85639,
      vd: 40.1,
      indexReference: "e",
      indexReferenceNote:
        "The patent heads this column nd and names the d line, but ten of its eleven indices equal HOYA catalog e-line values and none equals a d-line value; traced at the e line with the printed d-line Abbe numbers.",
      focalLengthMm: -28.66,
      glass: "M-TAFD305 (HOYA; catalog ne 1.85639 and vd 40.10 as printed; supplier unconfirmed)",
      role: "Rear negative element of G4; its aspherical faces act on the outer field, where the beams have separated.",
      diagramLabel: "L10",
    },
  ],
  surfaces: [
    { label: "1", R: 28.4, d: 1.3, sd: 17.5, medium: 1 },
    { label: "2", R: 14.3, d: 7.07, sd: 12.7, rimExtensionSd: 17.5 },
    { label: "3", R: 90.8, d: 1.2, sd: 13.7, medium: 2 },
    { label: "4", R: 14.3, d: 0.2, sd: 10.7, medium: 3 },
    { label: "5A", R: 10.8893, d: 7.58, sd: 10.7, asphere: { K: -0.2453, A4: -0.000108309, A6: 3.68582e-07, A8: -1.39806e-08, A10: 1.13388e-10, A12: -4.62724e-13 } },
    { label: "6", R: 30.69, d: 3, sd: 11, medium: 4 },
    { label: "7", R: 108.03, sd: 10, rimExtensionSd: 11 },
    { label: "8", R: -30, d: 0.8, sd: 5.1, rimExtensionSd: 5.8, medium: 5 },
    { label: "9", R: -49.6, d: 4, sd: 5.8 },
    { label: "STO", R: "flat", d: 1 },
    { label: "11", R: 12.864, d: 0.8, sd: 7.1, medium: 6 },
    { label: "12", R: 8.54, d: 4, sd: 6.1, medium: 7 },
    { label: "13", R: -70.2, sd: 5.9 },
    { label: "14A", R: 18.7628, d: 4, sd: 7.1, rimExtensionSd: 8, medium: 8, asphere: { K: 0, A4: -0.000112128, A6: -7.81232e-07, A8: -1.35955e-08, A10: 2.05117e-10 } },
    { label: "15A", R: -21.2252, sd: 7.15, rimExtensionSd: 8, asphere: { K: 0, A4: -3.37582e-05, A6: -1.18538e-06, A8: 3.29568e-09, A10: 3.35122e-11 } },
    { label: "16", R: -64.7, d: 1.2, sd: 7.4, rimExtensionSd: 8.8, medium: 9 },
    { label: "17", R: 10, d: 7.5, sd: 6.85, medium: 10 },
    { label: "18", R: -12.9374, d: 0.2, sd: 7.4 },
    { label: "19A", R: -27.0707, d: 1.2, sd: 7.35, rimExtensionSd: 8.5, medium: 11, asphere: { K: 0, A4: 0.000447125, A6: -1.09685e-05, A8: 1.51057e-07, A10: -7.30602e-10 } },
    { label: "20A", R: 268.11, sd: 7.8, rimExtensionSd: 8.5, asphere: { K: 0, A4: 0.000532074, A6: -1.02229e-05, A8: 1.37741e-07, A10: -7.44289e-10 } },
  ],
  zoom: {
    stations: [
      { focalLengthMm: 10.3, label: "Wide" },
      { focalLengthMm: 11.01, published: false },
      { focalLengthMm: 11.75, published: false },
      { focalLengthMm: 12.51 },
      { focalLengthMm: 13.17, published: false },
      { focalLengthMm: 13.85, published: false },
      { focalLengthMm: 14.55, published: false },
      { focalLengthMm: 15.27, published: false },
      { focalLengthMm: 16.0, published: false },
      { focalLengthMm: 16.75, published: false },
      { focalLengthMm: 17.52, label: "Tele" },
    ],
  },
  focus: {
    closeFocusM: 0.25,
    keyframes: [0, 0.3, 0.55, 0.78, 1],
    description:
      "G3, a single aspherical element, moves toward the subject to focus. The patent prints infinity spacings only, so the travel is calculated for Sony's 0.25 m minimum distance: 0.12 mm at the wide end and 0.24 mm at the telephoto end.",
  },
  gaps: {
    "7": {
      label: "D7",
      values: [
        [20.0121, 20.0121, 20.0121, 20.0121, 20.0121],
        [17.3965, 17.3965, 17.3965, 17.3965, 17.3965],
        [15.0052, 15.0052, 15.0052, 15.0052, 15.0052],
        [12.8134, 12.8134, 12.8134, 12.8134, 12.8134],
        [11.1077, 11.1077, 11.1077, 11.1077, 11.1077],
        [9.5158, 9.5158, 9.5158, 9.5158, 9.5158],
        [8.0281, 8.0281, 8.0281, 8.0281, 8.0281],
        [6.6359, 6.6359, 6.6359, 6.6359, 6.6359],
        [5.3317, 5.3317, 5.3317, 5.3317, 5.3317],
        [4.1085, 4.1085, 4.1085, 4.1085, 4.1085],
        [2.9601, 2.9601, 2.9601, 2.9601, 2.9601],
      ],
    },
    "13": {
      label: "D13",
      values: [
        [5.137, 5.1087, 5.0804, 5.0496, 5.0145],
        [5.1149, 5.0839, 5.0531, 5.0196, 4.9817],
        [5.09, 5.0561, 5.0226, 4.9863, 4.9453],
        [5.0623, 5.0254, 4.989, 4.9498, 4.9057],
        [5.0367, 4.9971, 4.9583, 4.9165, 4.8695],
        [5.0089, 4.9667, 4.9252, 4.8807, 4.8307],
        [4.979, 4.9339, 4.8898, 4.8424, 4.7893],
        [4.9468, 4.8989, 4.8519, 4.8016, 4.7453],
        [4.9125, 4.8615, 4.8117, 4.7583, 4.6987],
        [4.876, 4.8219, 4.7691, 4.7125, 4.6494],
        [4.8373, 4.7801, 4.7242, 4.6643, 4.5975],
      ],
    },
    "15A": {
      label: "D15",
      values: [
        [1.9422, 1.9705, 1.9988, 2.0296, 2.0647],
        [1.9643, 1.9953, 2.0261, 2.0596, 2.0975],
        [1.9891, 2.023, 2.0565, 2.0928, 2.1338],
        [2.0168, 2.0537, 2.0901, 2.1293, 2.1734],
        [2.0424, 2.082, 2.1208, 2.1626, 2.2096],
        [2.0702, 2.1124, 2.1539, 2.1984, 2.2484],
        [2.1001, 2.1452, 2.1893, 2.2367, 2.2898],
        [2.1323, 2.1802, 2.2272, 2.2775, 2.3338],
        [2.1666, 2.2176, 2.2674, 2.3208, 2.3804],
        [2.2031, 2.2572, 2.31, 2.3666, 2.4297],
        [2.2418, 2.299, 2.3549, 2.4148, 2.4816],
      ],
    },
    "20A": {
      label: "D20",
      values: [
        [14.8397, 14.8397, 14.8397, 14.8397, 14.8397],
        [15.6003, 15.6003, 15.6003, 15.6003, 15.6003],
        [16.3790, 16.3790, 16.3790, 16.3790, 16.3790],
        [17.1745, 17.1745, 17.1745, 17.1745, 17.1745],
        [17.8555, 17.8555, 17.8555, 17.8555, 17.8555],
        [18.5467, 18.5467, 18.5467, 18.5467, 18.5467],
        [19.2468, 19.2468, 19.2468, 19.2468, 19.2468],
        [19.9547, 19.9547, 19.9547, 19.9547, 19.9547],
        [20.6692, 20.6692, 20.6692, 20.6692, 20.6692],
        [21.3889, 21.3889, 21.3889, 21.3889, 21.3889],
        [22.1126, 22.1126, 22.1126, 22.1126, 22.1126],
      ],
    },
  },
  rearPlates: [
    {
      label: "CG",
      thicknessMm: 2,
      nd: 1.51872,
      vd: 63.96,
      indexReference: "e",
      glass: "N-BK7",
      gapAfterMm: 1,
      source:
        "Not listed in WO 2014/007298 A1. Inferred from the field curves of Fig. 4 and taken from Sony's plate in JP 2012-242690 A, Example 2 (2.0 mm, nd 1.5168, νd 64.2).",
      identity: {
        role: "coverGlass",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent lists no plate for this example, but its field curves need about 2 mm of plane glass ahead of the image. The values are those of the cover glass that Sony's patent JP 2012-242690 A prints for the E 50mm f/1.8.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },
  aperture: { nominalFNumber: 4.1, fStops: [4.1, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 7, bladeRoundedness: 1 },
  groups: [
    { text: "G1", fromSurface: "1", toSurface: "7" },
    { text: "G2", fromSurface: "8", toSurface: "13" },
    { text: "G3", fromSurface: "14A", toSurface: "15A" },
    { text: "G4", fromSurface: "16", toSurface: "20A" },
  ],
  doublets: [
    { text: "H1", fromSurface: "3", toSurface: "5A" },
    { text: "C1", fromSurface: "11", toSurface: "13" },
    { text: "C2", fromSurface: "16", toSurface: "18" },
  ],
  checks: { gapSagFrac: 0.97 },
  layout: { yScFill: 0.43 },
} satisfies LensDataV2Input;

export default LENS_DATA;
