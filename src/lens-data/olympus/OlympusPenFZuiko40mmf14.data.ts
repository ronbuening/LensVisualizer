import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP S41-17176 B, sole example. Multiplying the printed radii and spacings
 * by 0.4 gives millimetres on the nominal 40 mm scale. The gazette prints
 * the corrected r9 as −61.95. The scaled table gives a calculated focal
 * length of 40.21 mm. The patent specifies f/1.4 and a 41° field.
 * Figure 1 supplies the rim estimates, with extra clearance for the f/1.4
 * beam. A flat land on r7, from its 9.24 mm edge to 11.23 mm, draws the
 * cemented group's single outer edge where Figure 1 chamfers the front
 * corner of L4. The model places the iris halfway across d6 and
 * calculates its opening from the aperture. Paraxial focus sets the rear
 * gap at infinity and the whole-lens extension for an object 0.35 m from
 * the film plane.
 */
const LENS_DATA = {
  schema: 2,
  key: "olympus-pen-f-g-zuiko-auto-s-40mm-f14",
  maker: "Olympus",
  name: "OLYMPUS G.ZUIKO AUTO-S 40mm f/1.4",
  subtitle: "JP S41-17176 B, sole example — Olympus / Sakamoto",
  visible: true,
  catalog: {
    lensMounts: ["olympus-pen-f"],
    imageFormat: "half-frame-135",
    elementCount: 7,
    groupCount: 6,
    focalLengthMm: { marketing: 40, design: 40.21 },
    fNumber: { marketing: 1.4, design: 1.4 },
    closeFocusM: { marketing: 0.35 },
    specs: ["7 ELEMENTS / 6 GROUPS", "ALL SPHERICAL", "41° FIELD"],
  },
  source: {
    patentNumber: "JP S41-17176 B",
    example: { label: "Sole example", id: null },
    patentYear: 1966,
    authors: ["Satoru Sakamoto"],
    assignees: ["Olympus Optical Co., Ltd."],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.757,
      vd: 47.7,
      indexReference: "d",
      focalLengthMm: 59.2,
      glass: "S-LAM54 (OHARA equivalent)",
      role: "Collects light at the front of the lens.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.744,
      vd: 44.9,
      indexReference: "d",
      focalLengthMm: 46.34,
      glass: "LAF2 (HOYA equivalent)",
      role: "Adds positive power ahead of the air gap to L3.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.7552,
      vd: 27.5,
      indexReference: "d",
      focalLengthMm: -23.61,
      glass: "S-TIH4 (OHARA equivalent)",
      role: "Reduces convergence at the front of the iris space.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.6989,
      vd: 30.1,
      indexReference: "d",
      focalLengthMm: -16.51,
      glass: "SF15 (SUMITA equivalent)",
      role: "Diverges the beam as it enters the doublet behind the iris.",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.8061,
      vd: 40.7,
      indexReference: "d",
      focalLengthMm: 21.38,
      glass: "NBFD13 (HOYA equivalent)",
      role: "Offsets much of L4’s negative power in the cemented doublet.",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.713,
      vd: 53.9,
      indexReference: "d",
      focalLengthMm: 95.45,
      glass: "S-LAL8 (OHARA equivalent)",
      role: "Shares the final convergence with the more strongly curved biconvex L7.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.713,
      vd: 53.9,
      indexReference: "d",
      focalLengthMm: 52.16,
      glass: "S-LAL8 (OHARA equivalent)",
      role: "Supplies the final convergence toward the image.",
    },
  ],
  surfaces: [
    { label: "1", R: 39, d: 3.8, sd: 14.88, medium: 1 },
    { label: "2", R: 288, d: 0.16, sd: 14.88 },
    { label: "3", R: 18.7, d: 5, sd: 13.03, medium: 2 },
    { label: "4", R: 36.2, d: 1.4, sd: 13.03 },
    { label: "5", R: 46.53, d: 1.6, sd: 11.55, medium: 3 },
    { label: "6", R: 12.698, d: 4.8, sd: 9.5 },
    { label: "STO", R: "flat", d: 4.8 },
    { label: "7", R: -15.2, d: 1.6, sd: 9.24, rimExtensionSd: 11.23, medium: 4 },
    { label: "8", R: 50, d: 6.5, sd: 11.23, medium: 5 },
    { label: "9", R: -24.78, d: 0.16, sd: 11.23 },
    { label: "10", R: -199.4, d: 2, sd: 11.3, medium: 6 },
    { label: "11", R: -50.95, d: 0.16, sd: 11.3 },
    { label: "12", R: 152.74, d: 3.1, sd: 11.93, medium: 7 },
    { label: "13", R: -48.75, sd: 11.93 },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },
  focus: {
    closeFocusM: 0.35,
    description:
      "The patent gives the internal spacings at infinity. To focus 0.35 m from the film plane, all seven elements and the iris move 5.94 mm toward the subject. This travel is calculated.",
  },
  gaps: { "13": { label: "BF", values: [[26.5124, 32.4542]] } },
  aperture: {
    nominalFNumber: 1.4,
    fStops: [1.4, 2, 2.8, 4, 5.6, 8, 11, 16],
    maxFNumber: 16,
    blades: 5,
  },
  groups: [
    { text: "I", fromSurface: "1", toSurface: "2" },
    { text: "II", fromSurface: "3", toSurface: "4" },
    { text: "III", fromSurface: "5", toSurface: "6" },
    { text: "IV", fromSurface: "7", toSurface: "9" },
    { text: "V", fromSurface: "10", toSurface: "11" },
    { text: "VI", fromSurface: "12", toSurface: "13" },
  ],
  doublets: [{ text: "C1", fromSurface: "7", toSurface: "9" }],
  layout: { yScFill: 0.4 },
} satisfies LensDataV2Input;

export default LENS_DATA;
