import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 4,333,714 A (Melvyn H. Kreitzer, Vivitar Corporation), Table I, repeated in claim 5 without the back focus.
 * Every radius, thickness, air space, index and Abbe number is the printed value, in millimetres at f = 28 mm. No
 * scale is applied. The patent prints the d-line index and Abbe number to three and one decimals and names no glass;
 * each label is a catalogue glass that equals the printed pair.
 *
 * PRODUCT: strongly linked to the Vivitar 28mm f/2.8 with seven elements in seven groups and a 49 mm filter thread.
 * The element centres lie within 0.09 mm RMS (0.15 mm at worst) of a published section of that lens. The section draws
 * each element about 0.4 mm thinner than Table I. Vivitar's lenses came from several contract makers, and the
 * section belongs to the version with serial numbers beginning 42. Which maker's version uses Table I is not settled,
 * and no source found ties the patent number to the lens.
 *
 * IMAGE PLANE: the printed back focus, 39.0 mm. Paraxial focus falls 0.04 mm behind it.
 *
 * IRIS (inferred): the patent neither draws nor mentions one. The model places it 0.9 mm behind surface 8, where the
 * traced field curves fit Fig. 2A best and the ray fans stay close to Fig. 3 (about 0.4 mm either way). Its radius is
 * calculated for f/2.8.
 *
 * CLEAR RADII (inferred): the glass edges drawn in Fig. 1 less 0.5 mm, an allowance that also reproduces the ends of
 * the ray fans in Fig. 3. Surfaces 10 and 11 are the exception: L5 and L6 curve toward each other across 0.85 mm of
 * air and would touch at a height of 7.30 mm, so both faces end at 7.0 mm, just above the f/2.8 axial beam at 6.95 and
 * 6.97 mm. checks.gapSagFrac is 0.92 for that one air space. Flat lands on surfaces 4, 10 and 11 follow the square
 * edges drawn in Fig. 1.
 *
 * FOCUS (calculated): the patent prints the infinity spacing only and names no focusing group. The model moves the
 * whole lens with its iris 3.606 mm toward the subject for 0.3 m, which gives 1:7.8 against Vivitar's stated 1:7.5.
 */
const LENS_DATA = {
  schema: 2,
  key: "vivitar-28mm-f28-compact",
  maker: "Vivitar",
  name: "VIVITAR 28mm f/2.8 (49 mm FILTER COMPACT)",
  subtitle: "US 4,333,714 A, Table I — Vivitar / Kreitzer",
  visible: true,
  catalog: {
    lensMounts: ["canon-fd", "nikon-f", "olympus-om", "pentax-k", "minolta-sr", "konica-ar", "contax-yashica"],
    imageFormat: "135-full-frame",
    specs: ["7 ELEMENTS / 7 GROUPS", "ALL SPHERICAL", "RETROFOCUS"],
    elementCount: 7,
    groupCount: 7,
    focalLengthMm: { marketing: 28, design: 28 },
    fNumber: { marketing: 2.8, design: 2.8 },
    closeFocusM: { marketing: 0.3 },
  },
  source: {
    patentNumber: "US 4,333,714 A",
    example: { label: "Table I", id: "1" },
    patentYear: 1982,
    authors: ["Melvyn H. Kreitzer"],
    assignees: ["Vivitar Corporation"],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.564,
      vd: 60.8,
      indexReference: "d",
      focalLengthMm: 123.98,
      glass: "BACD11 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Weak positive front element of the negative group G1.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.658,
      vd: 57.3,
      indexReference: "d",
      focalLengthMm: -22.03,
      glass: "K-LaK11 (SUMITA catalog equivalent; production supplier unspecified)",
      role: "Gives G1 its negative power; its rear surface is the most steeply curved in the lens.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.723,
      vd: 38,
      indexReference: "d",
      focalLengthMm: 29.94,
      glass: "BAFD8 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Strongest positive element, gathering the beam after the long air space behind L2.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.613,
      vd: 58.6,
      indexReference: "d",
      focalLengthMm: 49.78,
      glass: "BACD4 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Second positive element of G2, concave to the object, just ahead of the iris.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.785,
      vd: 26.1,
      indexReference: "d",
      focalLengthMm: -15.28,
      glass: "SF56A (SCHOTT catalog equivalent; production supplier unspecified)",
      role: "Strongest element and most dispersive glass in the lens, opening the weak rear group G3.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.72,
      vd: 50.3,
      indexReference: "d",
      focalLengthMm: 31.31,
      glass: "LAC10 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Offsets about half of the negative power of L5; the facing edges of the two almost touch.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.697,
      vd: 55.5,
      indexReference: "d",
      focalLengthMm: 42.68,
      glass: "LAC14 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Rear element, nearly flat in front, that completes the convergence toward the film.",
    },
  ],
  surfaces: [
    { label: "1", R: 61.85, d: 3.08, sd: 15.9, medium: 1 },
    { label: "2", R: 525.96, d: 0.2, sd: 15.9 },
    { label: "3", R: 43.704, d: 2, sd: 13.2, medium: 2 },
    { label: "4", R: 10.686, d: 13.51, sd: 8.9, rimExtensionSd: 13.2 },
    { label: "5", R: 27.96, d: 5, sd: 7.95, medium: 3 },
    { label: "6", R: -88.64, d: 1.38, sd: 7.95 },
    { label: "7", R: -51.1, d: 4, sd: 7.95, medium: 4 },
    { label: "8", R: -19.674, d: 0.9, sd: 7.95 },
    { label: "STO", R: "flat", d: 3.32 },
    { label: "9", R: -15.412, d: 1.5, sd: 7.25, medium: 5 },
    { label: "10", R: 56.41, d: 0.85, sd: 7, rimExtensionSd: 7.25 },
    { label: "11", R: -71.028, d: 2.6, sd: 7, rimExtensionSd: 7.75, medium: 6 },
    { label: "12", R: -17.375, d: 0.2, sd: 7.75 },
    { label: "13", R: -239.3, d: 2.46, sd: 8.2, medium: 7 },
    { label: "14", R: -26.573, sd: 8.2 },
  ],
  gaps: {
    "14": { label: "BF", values: [[39, 39.8693, 40.762, 41.6745, 42.6059]] },
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 39.000 mm air gap after surface 14 ends within 0.040 mm of paraxial focus.",
  },
  focus: {
    closeFocusM: 0.3,
    keyframes: [0, 0.305, 0.57, 0.8, 1],
    description:
      "The patent prints the infinity spacing only. The near positions are calculated: all seven elements and the iris move 3.606 mm toward the subject to focus at 0.3 m from the film plane.",
  },
  aperture: {
    nominalFNumber: 2.8,
    fStops: [2.8, 4, 5.6, 8, 11, 16],
    maxFNumber: 16,
    blades: 6,
  },
  groups: [
    { text: "G1", fromSurface: "1", toSurface: "4" },
    { text: "G2", fromSurface: "5", toSurface: "8" },
    { text: "G3", fromSurface: "9", toSurface: "14" },
  ],
  layout: { yScFill: 0.3 },
  checks: { gapSagFrac: 0.92 },
} satisfies LensDataV2Input;

export default LENS_DATA;
