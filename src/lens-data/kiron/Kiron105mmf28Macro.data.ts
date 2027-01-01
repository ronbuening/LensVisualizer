import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP S61-67815 A, sole example, Table 1 and Fig. 1. The inventor is Inoue (井上 欣知).
 * The reading of the given name is unconfirmed. The prescription gives 104.10 mm at
 * infinity, compared with 103.98 mm in the patent text. The cause is unresolved.
 * The fixed film plane is at the calculated infinity back focus of 41.1398 mm.
 *
 * The patent places the iris 1.5 mm behind r8. Its radius follows from f/2.8 at infinity.
 * L1–L4 and the iris move together, with L5–L6 fixed. The printed r8–r9 gap is 5.0 mm
 * at infinity and 70.37 mm at 1:1, where the object is 139.89 mm ahead of r1.
 * The 41 calculated positions between them follow the paraxial image plane between
 * the two printed states, including the 0.1255 mm near-focus offset from the film.
 *
 * L1's clear radius follows Fig. 1. The figure draws L2–L6 schematically.
 * L2–L5 clear the f/2.8 axial beam and L6 clears the full-frame corner chief ray at 1:1.
 * The specifications and focusing behavior strongly link the design to the Kiron macro.
 */
const LENS_DATA = {
  schema: 2,
  key: "kiron-105mm-f28-macro",
  maker: "Kiron",
  name: "KIRON 105mm f/2.8 MACRO 1:1",
  subtitle: "JP S61-67815 A, sole example — Kino Seimitsu Kogyo / Inoue",
  visible: true,
  catalog: {
    lensMounts: ["canon-fd", "contax-yashica", "konica-ar", "minolta-sr", "nikon-f", "olympus-om", "pentax-k"],
    imageFormat: "135-full-frame",
    specs: ["6 ELEMENTS / 6 GROUPS", "DESIGN f = 103.98 mm", "ALL SPHERICAL", "1:1 MACRO"],
    elementCount: 6,
    groupCount: 6,
    focalLengthMm: { marketing: 105, design: 103.98 },
    fNumber: { marketing: 2.8, design: 2.8 },
    closeFocusM: { marketing: 0.347 },
  },
  source: {
    patentNumber: "JP S61-67815 A",
    example: { label: "Sole example", id: null },
    patentYear: 1986,
    authors: ["Inoue"],
    assignees: ["Kino Seimitsu Kogyo K.K."],
    errata: [
      {
        status: "unresolved",
        note: "Table 1 computes to f = 104.10 mm; the text states 103.98 mm.",
      },
    ],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.7725,
      vd: 49.2,
      glass: "Unmatched (nd 1.77250 / νd 49.20)",
      indexReference: "d",
      focalLengthMm: 90.53,
      role: "Collects light at the front of the moving group. Its high index helps control spherical aberration.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.80518,
      vd: 25.5,
      glass: "FD60 (HOYA catalog equivalent)",
      indexReference: "d",
      focalLengthMm: -37.09,
      role: "Strong diverging singlet that offsets the positive power of the moving group.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.7859,
      vd: 43.9,
      glass: "NBFD11 (HOYA catalog equivalent)",
      indexReference: "d",
      focalLengthMm: 149.42,
      role: "Steep positive meniscus that helps correct coma and astigmatism across the focusing range.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.7725,
      vd: 49.2,
      glass: "Unmatched (nd 1.77250 / νd 49.20)",
      indexReference: "d",
      focalLengthMm: 55.33,
      role: "Strong positive singlet ahead of the moving iris. It shares L1's glass values for color correction.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.69835,
      vd: 30.1,
      glass: "Unmatched (nd 1.69835 / νd 30.10)",
      indexReference: "d",
      focalLengthMm: 188.68,
      role: "High-dispersion positive meniscus that helps control lateral color in the fixed rear group.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.697,
      vd: 48.5,
      glass: "LAFN2 (SUMITA catalog equivalent)",
      indexReference: "d",
      focalLengthMm: -94.96,
      role: "Final meniscus whose diverging power makes the fixed rear group negative overall.",
    },
  ],
  surfaces: [
    { label: "1", R: 74.3, d: 9.04, sd: 21.4, medium: 1 },
    { label: "2", R: -1126.685, d: 22.68, sd: 21.4 },
    { label: "3", R: -42.296, d: 9.85, sd: 14, medium: 2 },
    { label: "4", R: 112.115, d: 3.5, sd: 14 },
    { label: "5", R: -45.507, d: 3.5, sd: 14.65, medium: 3 },
    { label: "6", R: -33.907, d: 3, sd: 14.65 },
    { label: "7", R: 83.79, d: 7.6, sd: 15.1, medium: 4 },
    { label: "8", R: -83.79, d: 1.5, sd: 15.1 },
    { label: "STO", R: "flat" },
    { label: "9", R: -74.3, d: 11.3, sd: 13.7, medium: 5 },
    { label: "10", R: -50.481, d: 15.53, sd: 13.7 },
    { label: "11", R: -38.488, d: 9, sd: 13.5, medium: 6 },
    { label: "12", R: -100.8, d: 41.1398, sd: 13.5 },
  ],
  sensorStack: {
    source: "air",
    note: "The patent lists no camera glass and prints no back focus. The 41.140 mm air gap after surface 12 is calculated for infinity focus.",
  },
  focus: {
    closeFocusM: 0.3463998,
    keyframes: [
      0, 0.06815839, 0.13200805, 0.19184174, 0.24792894, 0.30051806, 0.34983832, 0.39610142, 0.43950311, 0.48022457,
      0.51843364, 0.55428596, 0.58792599, 0.61948791, 0.64909648, 0.67686779, 0.70290993, 0.72732365, 0.75020291,
      0.7716354, 0.79170302, 0.81048231, 0.82804486, 0.84445765, 0.85978341, 0.8740809, 0.8874052, 0.89980798,
      0.91133773, 0.92203995, 0.93195739, 0.94113021, 0.94959618, 0.95739079, 0.96454744, 0.97109752, 0.97707062,
      0.98249454, 0.98739548, 0.99179808, 0.99572555, 0.99919972, 1,
    ],
    published: [42],
    description:
      "PUBLISHED: L1–L4 and the iris move 65.37 mm toward the subject while L5 and L6 stay fixed. The patent gives the gap between the groups at infinity and at 1:1, with the subject 0.346 m from the film. The spacings between those positions are calculated.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 42,
        objectDistanceMm: 139.89,
        distanceReference: "first-surface",
        source:
          "JP S61-67815 A, page 2: d0 = 139.89 mm, β = -1.0, d8 = 70.37 mm. The stated 0.346 m photographic distance confirms that d0 is measured from the first surface. The 41.1398 mm image spacing is calculated from infinity focus.",
      },
    ],
  },
  gaps: {
    STO: {
      label: "IRIS TO REAR GROUP",
      values: [
        [
          3.5, 4.8845, 6.278, 7.6804, 9.0917, 10.5119, 11.9411, 13.3792, 14.8263, 16.2823, 17.7474, 19.2216, 20.705,
          22.1977, 23.6996, 25.2111, 26.732, 28.2626, 29.8031, 31.3534, 32.9138, 34.4845, 36.0655, 37.6572, 39.2596,
          40.873, 42.4977, 44.1337, 45.7815, 47.4412, 49.1131, 50.7976, 52.4949, 54.2053, 55.9293, 57.6671, 59.4192,
          61.1861, 62.968, 64.7656, 66.5793, 68.4097, 68.87,
        ],
      ],
    },
  },
  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32, blades: 8 },
  groups: [
    { text: "MOVING FRONT GROUP", fromSurface: "1", toSurface: "STO" },
    { text: "FIXED REAR GROUP", fromSurface: "9", toSurface: "12" },
  ],
  layout: { yScFill: 0.72 },
} satisfies LensDataV2Input;

export default LENS_DATA;
