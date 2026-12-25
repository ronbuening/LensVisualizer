import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * CARL ZEISS MASTER PRIME 100mm T1.3 (ARRI/ZEISS Master Prime, PL mount).
 *
 * Source prescription: US 2007/0236805 A1, Example 4 (paragraphs 0048-0054 and 0060, FIGS. 4A and 4B; the table is
 * printed four times and all copies agree). Unscaled. Surface labels are the patent's; its zero-thickness reference
 * plane 1 is left out. Surface 12 is a sphere plus even powers h^4 to h^14; no conic constant is printed.
 *
 * Image plane: the printed 40.123 mm back focus is kept; the paraxial focus lies at 40.122 mm.
 *
 * Focus: the patent prints magnification and focal length for three finite distances (0.019 / 98.880 mm,
 * 0.062 / 97.122 mm, 0.114 / 95.399 mm) and names the moving groups (surfaces 10-13 and 14-22), but prints no spacings.
 * The two group travels are calculated from those two printed numbers with the last element and the image plane fixed:
 * -2.340 / -3.511, -7.577 / -10.994 and -13.951 / -19.377 mm. They put the object 5.328, 1.705 and 0.990 m from the image.
 * A fourth row at 1.25 m uses a focal length interpolated between the printed ones, to keep the image within 0.012 mm.
 * Fig. 31 of V. Blahnik, "About the irradiance and apertures of camera lenses" (Zeiss, 2014), draws this lens at
 * magnification 0 and -0.112; its groups move -14.1 and -19.2 mm, against -13.7 and -19.1 mm here.
 *
 * Aperture: the patent prints no f-number. Zeiss states 1.2 for the Master Primes; the beam and iris drawn in Fig. 31
 * are f/1.24, which this file uses. T1.3 is the transmission rating.
 *
 * NOTE ON SEMI-DIAMETERS: measured on Zeiss's Fig. 31 (1.7125 px per mm along the axis, 1.70 across it, reading
 * uncertainty about 0.2 mm). The drawing shows flat lands outside surfaces 3, 9, 13 and 15. Patent FIG. 4A, a hand
 * tracing, agrees within about 1 mm. The iris moves with the rear focusing group, as drawn.
 *
 * Glass: names are the OHARA types whose catalog nd and vd match the printed pairs; the printed indices run 0.00001 to
 * 0.00009 above the catalog in step with dispersion. The patent names no glass.
 */

const LENS_DATA = {
  schema: 2,
  key: "zeiss-master-prime-100mm-t13",
  maker: "Carl Zeiss Oberkochen",
  name: "CARL ZEISS MASTER PRIME 100mm T1.3",
  subtitle: "US 2007/0236805 A1 — Example 4; matches Zeiss's published section of the lens",

  catalog: {
    lensMounts: ["arri-pl"],
    imageFormat: "super-35-cinema",
    imageCircleMm: 31.14,
    specs: [
      "12 ELEMENTS / 10 GROUPS",
      "f = 99.8 mm",
      "f/1.24 GEOMETRIC, T1.3 MARKED",
      "2ω ≈ 17.8° (31.14 mm IMAGE CIRCLE)",
      "1 ASPHERICAL SURFACE",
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
      role: "Front negative element; fixed. The front face is almost flat.",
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
      role: "Fixed front positive element.",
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
      apdNote: "Catalog partial dispersion of S-FPL53; the patent does not discuss it.",
      role: "Fixed positive meniscus in very low dispersion glass, convex to the object.",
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
      role: "Fixed high-dispersion meniscus behind L3.",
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
      role: "Front element of the first focusing group.",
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
      glass: "S-NBM51 (OHARA)",
      role: "Rear element of the first focusing group; aspheric front surface ahead of the iris.",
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
      glass: "S-NBM51 (OHARA)",
      role: "Front member of the first cemented doublet, facing the iris.",
      cemented: "D1",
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
      role: "Rear member of the first cemented doublet.",
      cemented: "D1",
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
      role: "Positive element of the rear focusing group.",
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
      role: "Front member of the second cemented doublet.",
      cemented: "D2",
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
      glass: "S-NBH5 (OHARA)",
      role: "Rear member of the second cemented doublet; last element that moves.",
      cemented: "D2",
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
      apdNote: "Catalog partial dispersion of S-FPL51; the patent does not discuss it.",
      role: "Fixed rear element in low-dispersion glass.",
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
      "Two groups move toward the object at different rates while the front four elements and the last element stay fixed. The travels are calculated from the magnifications (0.019, 0.062 and 0.114) and focal lengths the patent prints.",
  },

  gaps: {
    "9": { label: "D9", values: [[14.959, 12.619, 7.382, 4.328, 1.008]] },
    "13": { label: "D13", values: [[16.343, 15.172, 12.925, 11.846, 10.917]] },
    "22": { label: "D22", values: [[1.0, 4.511, 11.995, 16.128, 20.377]] },
  },

  aperture: { nominalFNumber: 1.24, fStops: [1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  projection: { kind: "rectilinear", fullFieldDeg: 17.79, maxTraceFieldDeg: 8.895 },

  sensorStack: { source: "air", note: "The patent lists no filter or cover glass behind the lens." },

  groups: [
    { text: "I (fixed)", fromSurface: "2", toSurface: "5" },
    { text: "II (fixed)", fromSurface: "6", toSurface: "9" },
    { text: "III (focus)", fromSurface: "10", toSurface: "13" },
    { text: "IV (focus)", fromSurface: "STO", toSurface: "22" },
    { text: "L12 (fixed)", fromSurface: "23", toSurface: "24" },
  ],
  doublets: [
    { text: "D1", fromSurface: "15", toSurface: "17" },
    { text: "D2", fromSurface: "20", toSurface: "22" },
  ],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
