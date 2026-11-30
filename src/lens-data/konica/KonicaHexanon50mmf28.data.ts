import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP S27-3023 B, Tomokazu Kazamaki's sole example. The patent gives the
 * infinity prescription at F = 100 mm and f/2.8. Its radii and spacings are
 * scaled uniformly by ×0.5 for the 50 mm Hexanon. The d-line glass data
 * retain their printed values. The Schott names identify catalog equivalents.
 *
 * The clear semi-diameters come from Figure 1. The front doublet measures
 * 8.68 mm from the axis and uses 8.72 mm, within the drawing's reading
 * uncertainty, to pass the f/2.8 beam. The figure omits the iris. The Konica II
 * manual locates it about 2.74 mm behind R5, compared with 2.76 mm here.
 * Its radius follows from the stated aperture. The unprinted infinity image
 * distance is the 40.1258 mm paraxial back focus from R8.
 *
 * The manual describes movement of the whole lens mount. The patent gives
 * infinity only. The calculated rear gap at the 3.3 ft mark is 42.8946 mm,
 * taking the marked distance from object to film.
 */
const LENS_DATA = {
  schema: 2,
  key: "konica-hexanon-50mm-f28",
  maker: "Konica",
  name: "KONICA HEXANON 50mm f/2.8 (Konica II)",
  subtitle: "JP S27-3023 B, sole example — Kazamaki",
  visible: true,
  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "135-full-frame",
    elementCount: 5,
    groupCount: 3,
    focalLengthMm: { marketing: 50, design: 49.99 },
    fNumber: { marketing: 2.8, design: 2.8 },
    specs: ["5 ELEMENTS / 3 GROUPS", "DESIGN f = 49.99 mm", "ALL SPHERICAL", "UNIT FOCUS"],
    closeFocusM: { marketing: 1 },
  },
  source: {
    patentNumber: "JP S27-3023 B",
    example: { label: "Sole example", id: null },
    patentYear: 1952,
    authors: ["Tomokazu Kazamaki"],
    assignees: [],
    sdSource: "figure-measured",
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.67042,
      vd: 47.1,
      indexReference: "d",
      focalLengthMm: 19.76,
      glass: "Unmatched (nd 1.67042 / νd 47.1)",
      role: "Supplies the positive power of the front doublet.",
      cemented: "C1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Plano-Concave Negative",
      nd: 1.60342,
      vd: 38,
      indexReference: "d",
      focalLengthMm: -58.62,
      glass: "F5 (Schott)",
      role: "More dispersive partner of L1, with a plane rear face.",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.64769,
      vd: 33.9,
      indexReference: "d",
      focalLengthMm: -17.49,
      glass: "SF2 (Schott)",
      role: "Diverges the beam between the two positive doublets.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.58144,
      vd: 40.8,
      indexReference: "d",
      focalLengthMm: -31.1,
      glass: "LF5 (Schott)",
      role: "Negative member of the rear doublet, immediately behind the iris.",
      cemented: "C2",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.67042,
      vd: 47.1,
      indexReference: "d",
      focalLengthMm: 15.58,
      glass: "Unmatched (nd 1.67042 / νd 47.1)",
      role: "Converges the beam from L4 toward the film.",
      cemented: "C2",
    },
  ],
  surfaces: [
    { label: "1", R: 19.96, d: 5.05, sd: 8.72, medium: 1 },
    { label: "2", R: -35.375, d: 0.755, sd: 8.72, medium: 2 },
    { label: "3", R: "flat", d: 2.88, sd: 8.72 },
    { label: "4", R: -32.165, d: 1.655, sd: 7.39, medium: 3 },
    { label: "5", R: 17.84, d: 2.76, sd: 7.39 },
    { label: "STO", R: "flat", d: 1.28 },
    { label: "6", R: 313.335, d: 0.755, sd: 7.43, medium: 4 },
    { label: "7", R: 17.08, d: 4.545, sd: 7.43, medium: 5 },
    { label: "8", R: -24.005, sd: 7.43 },
  ],
  focus: {
    closeFocusM: 1.00584,
    description:
      "The focusing lever moves the whole lens toward the subject. At the 3.3 ft mark, the calculated extension is 2.77 mm from infinity.",
  },
  gaps: { "8": { label: "BF", values: [[40.1258, 42.8946]] } },
  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },
  doublets: [
    { text: "C1", fromSurface: "1", toSurface: "3" },
    { text: "C2", fromSurface: "6", toSurface: "8" },
  ],
  layout: { yScFill: 0.6 },
} satisfies LensDataV2Input;

export default LENS_DATA;
