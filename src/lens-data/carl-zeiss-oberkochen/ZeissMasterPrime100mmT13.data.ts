import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * LENS DATA: ARRI/ZEISS Master Prime 100mm T1.3
 *
 * Source: US 2007/0236805 A1, Example 4 (paragraphs 0048 to 0054 and 0060, Figs. 4A and 4B). The table is printed four
 * times and all copies agree. No scaling. Surface labels are the patent's numbers; its surface 1, a zero-thickness
 * reference plane, is left out, and 14 is the iris. Surface 12 is read as a sphere with the terms h^4 to h^14 added;
 * the patent prints neither an equation nor a conic constant. See source.omissions.
 *
 * Assignee: the front page of this publication names none. The inventors' assignment to Carl Zeiss AG for the same
 * application is dated 5 to 18 June 2007 and was recorded on 28 June 2007 (reel 019491, frame 0593), before
 * publication on 11 October 2007.
 *
 * Product link: the patent names no camera lens. V. Blahnik of Zeiss draws the Master Prime 100 by name in Fig. 31 of
 * "About the irradiance and apertures of camera lenses" (2014), and Example 4 follows that section to 0.16 mm rms. The
 * other three examples miss it by more than 3.5 mm.
 *
 * Image plane: the printed 40.123 mm back focus. The computed paraxial focus is 40.122 mm.
 *
 * Focus: only the infinity spacings are printed. For three finite distances the patent prints a magnification and a
 * focal length (0.019 / 98.880 mm, 0.062 / 97.122 mm, 0.114 / 95.399 mm) and names the two moving groups, surfaces 10
 * to 13 and 14 to 22. The spacings for those three rows are calculated from the two printed numbers with the last
 * element and the image plane fixed. The row for 1.25 m is also calculated, from a focal length interpolated between
 * the printed ones. Fig. 31 draws the same movements at a magnification of -0.112.
 *
 * Aperture: the patent prints no f-number. Zeiss's paper states a geometric f/1.2 for the Master Primes. The beam and
 * the iris drawn in Fig. 31 for this lens measure f/1.24, which rounds to f/1.2, so f/1.24 is used. T1.3 is the
 * transmission rating.
 *
 * Clear semi-diameters: measured on Fig. 31, reading error about 0.2 mm. The drawing shows flat lands outside surfaces
 * 3, 9, 13 and 15. Fig. 4A of the patent, traced by hand, agrees within about 1 mm. The iris moves with the rear
 * focusing group, as Fig. 31 draws it.
 *
 * Glass: the patent names none; the labels are identified from the printed numbers and supply the dispersion data. The
 * patent says helium d, but its indices are the catalog curves at 587.0 nm, to 0.000005. Its Abbe numbers agree with
 * the catalogs to 0.01, except for L3 (94.99 printed, 94.95 for S-FPL53).
 */

const LENS_DATA = {
  schema: 2,
  key: "arri-zeiss-master-prime-100mm-t13",
  maker: "Carl Zeiss Oberkochen",
  name: "CARL ZEISS MASTER PRIME 100mm T1.3",
  subtitle: "US 2007/0236805 A1, Example 4 — Carl Zeiss / Klein, Noffke & Gängler",
  visible: true,

  catalog: {
    lensMounts: ["arri-pl"],
    imageFormat: "super-35-cinema",
    imageCircleMm: 31.14,
    specs: [
      "12 ELEMENTS / 10 GROUPS",
      "1 ASPHERICAL ELEMENT",
      "DESIGN f = 99.80 mm",
      "GEOMETRIC f/1.24",
      "TWO FLOATING FOCUS GROUPS",
    ],
    elementCount: 12,
    groupCount: 10,
    focalLengthMm: { marketing: 100, design: 99.797 },
    fNumber: { design: 1.24 },
    closeFocusM: { marketing: 1 },
  },

  source: {
    patentNumber: "US 2007/0236805 A1",
    example: { label: "Example 4", id: "4" },
    patentYear: 2007,
    authors: ["Jürgen Klein", "Jürgen Noffke", "Dietmar Gängler"],
    assignees: ["Carl Zeiss AG"],
    omissions: [
      {
        kind: "asphere-equation",
        surfaces: ["12A"],
        note: "The patent prints six series constants A to F in Code V notation, without an equation or a conic constant. The model reads them as the h^4 to h^14 terms added to a sphere. Read this way, the edge ray of the f/1.24 beam crosses the axis 0.004 mm from the paraxial focus; with the sphere alone it would cross 9.2 mm behind it.",
      },
    ],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconcave Negative",
      nd: 1.54075,
      vd: 47.23,
      indexReference: "d",
      focalLengthMm: -177.87,
      glass: "S-TIL2 (OHARA)",
      role: "Fixed front negative element. Its front face is almost flat; the rear face supplies nearly all the power.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.61803,
      vd: 63.33,
      indexReference: "d",
      focalLengthMm: 144.32,
      glass: "S-PHM52 (OHARA)",
      role: "Strongest positive element ahead of the focusing groups; with L1 it forms the weakly positive group I.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.43876,
      vd: 94.99,
      indexReference: "d",
      focalLengthMm: 217.77,
      glass: "S-FPL53 (OHARA)",
      apd: "inferred",
      apdNote:
        "Fluorophosphate crown by its printed nd and νd. dPgF is the catalog value of S-FPL53; the patent prints no partial dispersion.",
      dPgF: 0.0503,
      role: "Fixed very-low-dispersion positive element, placed where the axial beam is near its widest.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.80527,
      vd: 25.42,
      indexReference: "d",
      focalLengthMm: -558.9,
      glass: "S-TIH6 (OHARA)",
      role: "Weak dense-flint meniscus that helps L1 offset the axial color of L2 and L3.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.75704,
      vd: 47.82,
      indexReference: "d",
      focalLengthMm: 78.66,
      glass: "S-LAM54 (OHARA)",
      role: "Positive element of the front focusing group; narrows the beam toward the iris.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconcave Negative (1× Asph)",
      nd: 1.61344,
      vd: 44.29,
      indexReference: "d",
      focalLengthMm: -42.63,
      glass: "KZFSN4 (Schott)",
      role: "Strong negative element that makes the front focusing group negative. Its aspherical front face controls spherical aberration.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.61344,
      vd: 44.29,
      indexReference: "d",
      focalLengthMm: -40.86,
      glass: "KZFSN4 (Schott)",
      cemented: "C1",
      role: "Front member of doublet C1. Its deeply concave front face stands behind the iris and faces the hollow rear face of L6.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.69104,
      vd: 54.82,
      indexReference: "d",
      focalLengthMm: 53.69,
      glass: "S-LAL9 (OHARA)",
      cemented: "C1",
      role: "Rear member of doublet C1; the strongest positive element, which starts the convergence behind the iris.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.69104,
      vd: 54.82,
      indexReference: "d",
      focalLengthMm: 79.42,
      glass: "S-LAL9 (OHARA)",
      role: "Positive singlet of the rear focusing group, set where the beam behind the iris is widest.",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.60303,
      vd: 65.44,
      indexReference: "d",
      focalLengthMm: 55.55,
      glass: "S-PHM53 (OHARA)",
      cemented: "C2",
      role: "Low-dispersion positive member of doublet C2.",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconcave Negative",
      nd: 1.65416,
      vd: 39.63,
      indexReference: "d",
      focalLengthMm: -54.12,
      glass: "KZFSN5 (Schott)",
      cemented: "C2",
      role: "Negative member of doublet C2, which corrects color with almost no net power; the last moving element.",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Positive Meniscus",
      nd: 1.49702,
      vd: 81.54,
      indexReference: "d",
      focalLengthMm: 274.17,
      glass: "S-FPL51 (OHARA)",
      apd: "inferred",
      apdNote:
        "Fluorophosphate crown by its printed nd and νd. dPgF is the catalog value of S-FPL51; the patent prints no partial dispersion.",
      dPgF: 0.0308,
      role: "Weak low-dispersion positive element that stays fixed while the group ahead of it moves.",
    },
  ],

  surfaces: [
    { label: "2", R: -1883.6, d: 4.7, sd: 44.7, medium: 1 },
    { label: "3", R: 101.45, d: 3.14, sd: 43.9, rimExtensionSd: 44.7 },
    { label: "4", R: 127.72, d: 15.68, sd: 43.6, medium: 2 },
    { label: "5", R: -281.84, d: 0.2, sd: 43.6 },
    { label: "6", R: 66.355, d: 14.78, sd: 40.4, medium: 3 },
    { label: "7", R: 202.42, d: 0.1, sd: 40.4 },
    { label: "8", R: 113.83, d: 4.85, sd: 38.4, medium: 4 },
    { label: "9", R: 89.125, sd: 36.5, rimExtensionSd: 38.4 },
    { label: "10", R: 52.33, d: 14.19, sd: 32.5, medium: 5 },
    { label: "11", R: 381.29, d: 7.54, sd: 32.5 },
    {
      label: "12A",
      R: -230.02127,
      d: 2.8,
      sd: 26.2,
      medium: 6,
      asphere: { K: 0, A4: 8.669e-7, A6: 9.23e-11, A8: 2.783e-14, A10: -9.209e-16, A12: 1.576e-18, A14: -8.587e-22 },
    },
    { label: "13", R: 29.64, sd: 21.2, rimExtensionSd: 26.2 },
    { label: "STO", R: "flat", d: 18.938 },
    { label: "15", R: -27.582, d: 2.97, sd: 19.7, rimExtensionSd: 23.4, medium: 7 },
    { label: "16", R: 285.92, d: 12.52, sd: 24.5, medium: 8 },
    { label: "17", R: -41.867, d: 0.55, sd: 24.5 },
    { label: "18", R: 188.36, d: 8.18, sd: 24.9, medium: 9 },
    { label: "19", R: -76.076, d: 0.1, sd: 24.9 },
    { label: "20", R: 110.6, d: 10.69, sd: 22.6, medium: 10 },
    { label: "21", R: -46.305, d: 2.8, sd: 22.6, medium: 11 },
    { label: "22", R: 153.99, sd: 21.5 },
    { label: "23", R: 73.918, d: 4.22, sd: 19.4, medium: 12 },
    { label: "24", R: 158.49, d: 40.123, sd: 19.4 },
  ],

  focus: {
    closeFocusM: 0.98955,
    keyframes: [0, 0.18572, 0.58035, 0.79164, 1],
    description:
      "Internal focus with two moving groups: L5 and L6, and L7 to L11 with the iris, move toward the subject at different rates while L1 to L4 and L12 stay fixed. At 0.99 m they have moved 13.95 mm and 19.38 mm. The near positions are calculated from the magnification and focal length the patent prints for three finite distances; it prints no near spacings.",
  },

  gaps: {
    "9": { label: "D9", values: [[14.959, 12.619, 7.382, 4.328, 1.008]] },
    "13": { label: "D13", values: [[16.343, 15.172, 12.925, 11.846, 10.917]] },
    "22": { label: "D22", values: [[1.0, 4.511, 11.995, 16.128, 20.377]] },
  },

  aperture: {
    nominalFNumber: 1.24,
    fStops: [1.24, 1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22],
    maxFNumber: 22,
    bladeRoundedness: 1,
  },

  projection: { kind: "rectilinear", fullFieldDeg: 17.79, maxTraceFieldDeg: 8.895 },

  sensorStack: { source: "air", note: "The patent lists no filter or cover glass behind the lens." },

  groups: [
    { text: "I", fromSurface: "2", toSurface: "5" },
    { text: "II", fromSurface: "6", toSurface: "9" },
    { text: "III", fromSurface: "10", toSurface: "13" },
    { text: "IV", fromSurface: "STO", toSurface: "22" },
  ],
  doublets: [
    { text: "C1", fromSurface: "15", toSurface: "17" },
    { text: "C2", fromSurface: "20", toSurface: "22" },
  ],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
