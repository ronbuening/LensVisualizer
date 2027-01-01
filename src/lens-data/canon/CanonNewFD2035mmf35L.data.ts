import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 4,477,153 A, Embodiment 1, by Shigeyuki Suda and Keiji Ikemori for Canon. Canon's brochure cutaway of the
 * New FD 20-35mm f/3.5 L strongly supports the design that Embodiments 1 and 2 share. Embodiment 1 itself is probable:
 * the two fit the cutaway equally well within the accuracy of the drawing.
 * The 22 radii, the fixed spacings, the glass values and the aspheric terms are as printed, in mm. No scale is applied.
 * Equation (1) prints the first aspheric term as B squared times H^4. It is read as B times H^4: equation (2) is linear
 * in B, B then meets the patent's condition (iv), and the trace gives -4.0% distortion at 46.5 degrees where Figure 9
 * plots about -4.3%. With B squared the trace gives -21%.
 * The group separation l1 is printed at 20.5, 27 and 34.5 mm. The eight separations between them are calculated. No
 * back focus is printed, so all eleven rear-surface-to-film distances are calculated for infinity focus on one fixed
 * film plane. The image stays within 0.020 mm of that plane. Group I reaches its turning point near 33.7 mm.
 * The patent says nothing about focusing and prints no near spacings, so the model focuses at infinity only. Canon
 * gives no spacings or sizes for its floating focus and movable flare stopper, so neither is modeled.
 * The iris stands 1.5 mm behind R10, where Figure 2 draws it. Its radius is calculated for f/3.5.
 * Clear radii are measured on Figure 2 (+/-0.3 mm), except R2, R3 and R4, which stop just inside their drawn ends. The
 * figure seats the tapered edge of L2 in the hollow of L1. The printed R2 and R3 spheres would meet at 17.51 mm, so R3
 * ends at 17.35 mm, 0.25 mm clear of R2, and R4 at 18.0 mm. That fills 97% of the axial air space and needs
 * checks.gapSagFrac 0.98. R2 ends at 18.2 mm, the steepest rim slope the model allows, and R18 at 8.8 mm. Flat lands
 * continue from both to the drawn edges.
 */
const LENS_DATA = {
  schema: 2,
  key: "canon-new-fd-20-35mm-f35-l",
  maker: "Canon",
  name: "CANON NEW FD 20-35mm f/3.5 L",
  subtitle: "US 4,477,153 A, Embodiment 1 — Canon / Suda & Ikemori",
  visible: true,

  catalog: {
    lensMounts: ["canon-fd"],
    imageFormat: "135-full-frame",
    specs: ["11 ELEMENTS / 11 GROUPS", "1 ASPHERICAL SURFACE", "DESIGN f = 20.5–34.5 mm", "TWO MOVING GROUPS"],
    elementCount: 11,
    groupCount: 11,
    focalLengthMm: { marketing: [20, 35], design: [20.5, 34.5] },
    fNumber: { marketing: 3.5, design: 3.5 },
    closeFocusM: { marketing: 0.5 },
  },

  source: {
    patentNumber: "US 4,477,153 A",
    example: { label: "Embodiment 1", id: "1" },
    patentYear: 1984,
    authors: ["Shigeyuki Suda", "Keiji Ikemori"],
    assignees: ["Canon Inc."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus (1× Asph)",
      nd: 1.72342,
      vd: 38,
      indexReference: "d",
      focalLengthMm: -39.39,
      glass: "S-BAH28 (Ohara equivalent)",
      role: "Front negative meniscus. Its aspherical front surface corrects barrel distortion at the wide end.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.59551,
      vd: 39.2,
      indexReference: "d",
      focalLengthMm: 99.89,
      glass: "S-TIM8 (Ohara equivalent)",
      role: "Weak positive lens. The air space between it and L3 acts as a weak diverging lens that corrects astigmatism.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.7725,
      vd: 49.6,
      indexReference: "d",
      focalLengthMm: -30.18,
      glass: "LAH66 (Ohara equivalent)",
      role: "Strongest negative lens of the front group, with most of its power in the rear surface.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.80518,
      vd: 25.4,
      indexReference: "d",
      focalLengthMm: 61.99,
      glass: "PBH6 (Ohara equivalent)",
      role: "High-dispersion positive lens that offsets the color error of the negative lenses in the front group.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.7725,
      vd: 49.6,
      indexReference: "d",
      focalLengthMm: 52.45,
      glass: "LAH66 (Ohara equivalent)",
      role: "First positive lens of the rear group, just ahead of the iris.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.8061,
      vd: 40.9,
      indexReference: "d",
      focalLengthMm: 38.07,
      glass: "LAH53 (Ohara equivalent)",
      role: "Strongest positive element of the lens, just behind the iris.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.84666,
      vd: 23.9,
      indexReference: "d",
      focalLengthMm: -30.78,
      glass: "PBH53 (Ohara equivalent)",
      role: "High-dispersion negative lens that offsets the spherical aberration and color of L5 and L6.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.618,
      vd: 63.4,
      indexReference: "d",
      focalLengthMm: 68.81,
      glass: "S-PHM52 (Ohara equivalent)",
      role: "Low-dispersion positive lens that returns the beam to convergence behind L7.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconcave Negative",
      nd: 1.834,
      vd: 37.2,
      indexReference: "d",
      focalLengthMm: -37.66,
      glass: "S-LAH60 (Ohara equivalent)",
      role: "Second negative lens of the rear group, with nearly all of its power in the rear surface.",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Positive Meniscus",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      focalLengthMm: 56.91,
      glass: "S-FPL51 (Ohara equivalent)",
      apd: "inferred",
      apdNote: "Inferred from the printed index and Abbe number; Canon names no special glass for this lens.",
      role: "Very low-dispersion positive lens, concave to the subject. Its strong rear surface supplies its power.",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.1,
      indexReference: "d",
      focalLengthMm: 78.57,
      glass: "S-FSL5 (Ohara equivalent)",
      role: "Last positive lens, which shares the final convergence with L10.",
    },
  ],

  surfaces: [
    {
      label: "1A",
      R: 72.9,
      d: 2.1,
      sd: 25.8,
      medium: 1,
      asphere: { K: 0, A4: 5.52e-6, A6: -3.09e-9, A8: 4.57e-12, A10: -1.16e-15 },
    },
    { label: "2", R: 20.24, d: 8.89, sd: 18.2, rimExtensionSd: 25.8 },
    { label: "3", R: 128.58, d: 3.78, sd: 17.35, medium: 2 },
    { label: "4", R: -109.49, d: 1.94, sd: 18 },
    { label: "5", R: -81.11, d: 1.94, sd: 17.1, medium: 3 },
    { label: "6", R: 33.06, d: 5.9, sd: 17.1 },
    { label: "7", R: 41.42, d: 3.55, sd: 14.5, medium: 4 },
    { label: "8", R: 234.15, sd: 14.5 },
    { label: "9", R: 44.81, d: 5.85, sd: 9.5, medium: 5 },
    { label: "10", R: -398.69, d: 1.5, sd: 9.5 },
    { label: "STO", R: "flat", d: 0.5 },
    { label: "11", R: 56.82, d: 5.85, sd: 9.4, medium: 6 },
    { label: "12", R: -63.65, d: 2.88, sd: 9.4 },
    { label: "13", R: -27.4, d: 3.06, sd: 8.3, medium: 7 },
    { label: "14", R: 559.54, d: 3.26, sd: 8.3 },
    { label: "15", R: 415, d: 2.36, sd: 9.9, medium: 8 },
    { label: "16", R: -47.28, d: 0.66, sd: 9.9 },
    { label: "17", R: -1900.55, d: 1.6, sd: 10.6, medium: 9 },
    { label: "18", R: 31.95, d: 1.51, sd: 8.8, rimExtensionSd: 10.6 },
    { label: "19", R: -314.71, d: 2.81, sd: 11.1, medium: 10 },
    { label: "20", R: -26.03, d: 0.1, sd: 11.1 },
    { label: "21", R: 187.39, d: 2.85, sd: 12.1, medium: 11 },
    { label: "22", R: -47.9, sd: 12.1 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 20.5, label: "Wide", published: true },
      { focalLengthMm: 21.72, published: false },
      { focalLengthMm: 22.98, published: false },
      { focalLengthMm: 24.28, published: false },
      { focalLengthMm: 25.62, published: false },
      { focalLengthMm: 27, published: true },
      { focalLengthMm: 28.41, published: false },
      { focalLengthMm: 29.88, published: false },
      { focalLengthMm: 31.38, published: false },
      { focalLengthMm: 32.91, published: false },
      { focalLengthMm: 34.5, label: "Telephoto", published: true },
    ],
    step: 0.001,
  },

  sensorStack: {
    source: "none",
    note: "This lens was made for film cameras, and the prescription lists no glass behind the last lens surface. The patent prints no back focus, so the final air gap is the calculated paraxial distance.",
    comparisonAir: true,
  },
  focus: {
    closeFocusM: 1e15,
    description:
      "Infinity focus only. The patent names no focusing group and prints no spacings for near subjects. Canon's floating focus, which reaches 0.5 m, is not modeled.",
  },

  gaps: {
    "8": {
      label: "l1, group I to group II",
      values: [
        [25.31, 25.31],
        [21.9938, 21.9938],
        [18.9512, 18.9512],
        [16.1528, 16.1528],
        [13.5731, 13.5731],
        [11.19, 11.19],
        [8.9554, 8.9554],
        [6.8849, 6.8849],
        [4.9628, 4.9628],
        [3.1753, 3.1753],
        [1.51, 1.51],
      ],
    },
    "22": {
      label: "Rear surface to film",
      values: [
        [36.4188, 36.4188],
        [37.7221, 37.7221],
        [39.0632, 39.0632],
        [40.4422, 40.4422],
        [41.8593, 41.8593],
        [43.3142, 43.3142],
        [44.8274, 44.8274],
        [46.3795, 46.3795],
        [47.9706, 47.9706],
        [49.6006, 49.6006],
        [51.2696, 51.2696],
      ],
    },
  },

  aperture: { nominalFNumber: 3.5, fStops: [3.5, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 6 },

  groups: [
    { text: "I", fromSurface: "1A", toSurface: "8" },
    { text: "II", fromSurface: "9", toSurface: "22" },
  ],

  layout: { yScFill: 0.6 },
  checks: { gapSagFrac: 0.98 },
} satisfies LensDataV2Input;

export default LENS_DATA;
