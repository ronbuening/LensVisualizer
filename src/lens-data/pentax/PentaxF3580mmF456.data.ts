import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 5,546,232 (Jun Hirakawa, Asahi Kogaku), Table 3, third embodiment, Figs. 9 to 12. Every R, d, N, ν, the three d6
 * spacings, the 1.20 mm stop-to-r7 gap, f, FNO and FB are the printed values, unscaled.
 * Groups: I (L1 to L3, negative) and II (L4 to L7, positive). The iris sits ahead of r7 and moves with group II.
 * Printed states: 35.96 / 50.00 / 75.00 mm at f/3.9 / 4.6 / 5.9. The other 15 zoom rows are calculated: d6 follows
 * equal-error steps between the printed values, and the last gap is the paraxial back focus plus the printed rows' own
 * offset from it (+0.006 / +0.007 / +0.032 mm). The image stays within 0.02 mm of that plane between rows.
 * f-number at 50 mm: Table 3 prints 4.6 and Fig. 11 is headed 4.9, the figure of Embodiments 1 and 2. 4.6 is used; it
 * is what the nearly constant iris radius of the other two states gives.
 * Semi-diameters: not printed. They are measured on Pentax's own section of the A 35-80mm F4-5.6 (2006 lens catalog,
 * p. 9), which this example fits to 0.03 mm RMS on all 13 vertices. r11 ends at 6.5 mm, inside a flat land drawn to
 * 7.4 mm. r2 is drawn to 12.6 mm, where the rear edge of L1 meets the front face of L2; checks.gapSagFrac 0.99 allows
 * that drawn contact, and this rim sets the corner light at the wide end.
 * Focus: infinity only. The patent prints no near spacing and names no focusing group.
 */
const LENS_DATA = {
  schema: 2,
  key: "pentax-f-35-80mm-f4-56",
  maker: "Pentax",
  name: "PENTAX SMC F ZOOM 35-80mm f/4-5.6",
  subtitle: "US 5,546,232, Example 3 — matches Pentax's section of the SMC A 35-80mm f/4-5.6, the manual-focus version",
  catalog: {
    lensMounts: ["pentax-k"],
    imageFormat: "135-full-frame",
    specs: ["7 ELEMENTS / 6 GROUPS", "DESIGN f = 35.96–75.00 mm", "DESIGN F/3.9–5.9", "ALL SPHERICAL"],
    elementCount: 7,
    groupCount: 6,
    focalLengthMm: { marketing: [35, 80], design: [35.96, 75] },
    fNumber: { marketing: 4, design: 3.9 },
    closeFocusM: { marketing: 0.4 },
  },
  source: {
    patentNumber: "US 5,546,232 A",
    example: { label: "Example 3", id: "3" },
    patentYear: 1996,
    authors: ["Jun Hirakawa"],
    assignees: ["Asahi Kogaku Kogyo Co., Ltd."],
    sdSource: "figure-measured",
    errata: [
      {
        status: "unresolved",
        note: "Table 3 prints f/4.6 at 50 mm; Fig. 11 is headed 1:4.9. The model uses the table.",
      },
    ],
  },
  elements: [
    { id: 1, name: "L1", label: "Element 1", diagramLabel: "L1", type: "Negative Meniscus", nd: 1.7725, vd: 49.6, indexReference: "d", focalLengthMm: -39.321, glass: "S-LAH66 (OHARA catalog equivalent; production supplier unspecified)", role: "Front negative meniscus, convex to the object: most of the first group's diverging power" },
    { id: 2, name: "L2", label: "Element 2", diagramLabel: "L2", type: "Negative Meniscus", nd: 1.8061, vd: 40.9, indexReference: "d", focalLengthMm: -161.497, glass: "S-LAH53 (OHARA catalog equivalent; production supplier unspecified)", role: "Weak negative meniscus, concave to the object; the patent gives its convex rear face the job of limiting wide-angle distortion" },
    { id: 3, name: "L3", label: "Element 3", diagramLabel: "L3", type: "Positive Meniscus", nd: 1.80518, vd: 25.4, indexReference: "d", focalLengthMm: 88.126, glass: "S-TIH6 (OHARA catalog equivalent; production supplier unspecified)", role: "Dense-flint positive meniscus correcting the color of the first group" },
    { id: 4, name: "L4", label: "Element 4", diagramLabel: "L4", type: "Biconvex Positive", nd: 1.6968, vd: 55.5, indexReference: "d", focalLengthMm: 34.854, glass: "S-LAL14 (OHARA catalog equivalent; production supplier unspecified)", role: "Equiconvex front element of the rear group, just behind the iris" },
    { id: 5, name: "L5", label: "Element 5", diagramLabel: "L5", type: "Biconvex Positive", nd: 1.51633, vd: 64.1, indexReference: "d", focalLengthMm: 22.659, glass: "S-BSL7 (OHARA catalog equivalent; production supplier unspecified)", role: "Positive crown of the rear-group cemented doublet", cemented: "D1" },
    { id: 6, name: "L6", label: "Element 6", diagramLabel: "L6", type: "Biconcave Negative", nd: 1.834, vd: 37.2, indexReference: "d", focalLengthMm: -12.878, glass: "S-LAH60 (OHARA catalog equivalent; production supplier unspecified)", role: "Thick high-index negative of the cemented doublet; its cemented face corrects spherical aberration", cemented: "D1" },
    { id: 7, name: "L7", label: "Element 7", diagramLabel: "L7", type: "Positive Meniscus", nd: 1.58267, vd: 46.4, indexReference: "d", focalLengthMm: 68.433, glass: "S-BAM3 (OHARA catalog equivalent; production supplier unspecified)", role: "Rear positive meniscus, concave to the object" },
  ],
  surfaces: [
    { label: "1", R: 39.54, d: 1.65, sd: 14.9, medium: 1 },
    { label: "2", R: 16.866, d: 6.51, sd: 12.6 },
    { label: "3", R: -103.932, d: 1.6, sd: 13.4, medium: 2 },
    { label: "4", R: -518.96, d: 0.1, sd: 13.4 },
    { label: "5", R: 22.598, d: 2.77, sd: 11.9, medium: 3 },
    { label: "6", R: 31.345, sd: 11.4 },
    { label: "STO", R: "flat", d: 1.2 },
    { label: "7", R: 47.904, d: 3.21, sd: 8.9, medium: 4 },
    { label: "8", R: -47.904, d: 0.1, sd: 8.9 },
    { label: "9", R: 15.447, d: 4.81, sd: 8.4, medium: 5 },
    { label: "10", R: -43.109, d: 5.61, sd: 8.4, medium: 6 },
    { label: "11", R: 15.15, d: 3.68, sd: 6.5, rimExtensionSd: 7.4 },
    { label: "12", R: -67.864, d: 2.44, sd: 7.9, medium: 7 },
    { label: "13", R: -25.449, sd: 7.9 },
  ],
  zoom: {
    stations: [
      { focalLengthMm: 35.96, nominalFNumber: 3.9, published: true },
      { focalLengthMm: 37.816, nominalFNumber: 3.993, published: false },
      { focalLengthMm: 39.727, nominalFNumber: 4.088, published: false },
      { focalLengthMm: 41.686, nominalFNumber: 4.185, published: false },
      { focalLengthMm: 43.692, nominalFNumber: 4.285, published: false },
      { focalLengthMm: 45.744, nominalFNumber: 4.388, published: false },
      { focalLengthMm: 47.844, nominalFNumber: 4.493, published: false },
      { focalLengthMm: 50, nominalFNumber: 4.6, published: true },
      { focalLengthMm: 52.261, nominalFNumber: 4.718, published: false },
      { focalLengthMm: 54.582, nominalFNumber: 4.838, published: false },
      { focalLengthMm: 56.952, nominalFNumber: 4.962, published: false },
      { focalLengthMm: 59.374, nominalFNumber: 5.087, published: false },
      { focalLengthMm: 61.845, nominalFNumber: 5.216, published: false },
      { focalLengthMm: 64.367, nominalFNumber: 5.347, published: false },
      { focalLengthMm: 66.94, nominalFNumber: 5.481, published: false },
      { focalLengthMm: 69.562, nominalFNumber: 5.617, published: false },
      { focalLengthMm: 72.235, nominalFNumber: 5.756, published: false },
      { focalLengthMm: 75, nominalFNumber: 5.9, published: true },
    ],
  },
  gaps: {
    "6": { label: "D6", values: [[27.99, 27.99], [25.6623, 25.6623], [23.5026, 23.5026], [21.4951, 21.4951], [19.6259, 19.6259], [17.8824, 17.8824], [16.2538, 16.2538], [14.73, 14.73], [13.2551, 13.2551], [11.8743, 11.8743], [10.5797, 10.5797], [9.3643, 9.3643], [8.2218, 8.2218], [7.1464, 7.1464], [6.133, 6.133], [5.1768, 5.1768], [4.2738, 4.2738], [3.42, 3.42]] },
    "13": { label: "BF", values: [[42.6, 42.6], [43.9146, 43.9146], [45.2625, 45.2625], [46.6435, 46.6435], [48.0578, 48.0578], [49.5053, 49.5053], [50.986, 50.986], [52.5, 52.5], [54.1031, 54.1031], [55.7418, 55.7418], [57.4159, 57.4159], [59.1256, 59.1256], [60.8708, 60.8708], [62.6515, 62.6515], [64.4678, 64.4678], [66.3198, 66.3198], [68.2071, 68.2071], [70.13, 70.13]] },
  },
  focus: {
    closeFocusM: 1e15,
    description: "Infinity only: the patent gives no close-focus spacings and does not say which group focuses.",
  },
  aperture: { fStops: [3.9, 5.6, 8, 11, 16, 22, 32], maxFNumber: [22, 32], blades: 6 },
  checks: { gapSagFrac: 0.99 },
  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
