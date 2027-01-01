import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * CARL ZEISS DISTAGON 35mm T1.4 (ARRIFLEX)
 *
 * Source: US 4,089,591 A, Example 5 (Fig. 5), Erhard Glatzel and Heinz Zajadatz, Carl-Zeiss-Stiftung, 1978.
 * Eight elements in six groups with one aspherical surface, the front of L4 (the patent's R4).
 *
 * Scale: the patent states every length as a fraction of the focal length (F = 1). All radii, thicknesses, spacings
 * and the back focus are multiplied by 35, and the H⁴ coefficient is divided by 35³. The printed back focus of
 * 0.71784 F gives 25.1244 mm and sets the image plane; the calculated paraxial focus is 25.1243 mm.
 *
 * Asphere: the patent prints the complete sag P = c1·H² + c2·H⁴ with c1 = 1/(2·R4) and c2 = −1.1482254. That is a
 * parabola plus one H⁴ term, so K = −1 and A4 = c2/35³ reproduce it exactly.
 *
 * Production lens: the layout link is strong. Example 5 is the closest of the patent's eight examples to the lens
 * section in ARRI's data sheet 637AF375 (0.16 mm RMS over the surface vertices). The drawing differs in the cemented
 * surface, the front radius and the fourth element, so the two are not claimed to be identical.
 *
 * Not printed in the patent:
 * - Clear semi-diameters. The patent gives no diameters and says its figures are not necessarily to scale. All rims
 *   are measured on ARRI's section. The curves of surfaces 2, 7 and 9 end in flat lands there: `sd` is the end of
 *   the curve and `rimExtensionSd` the outer edge of the land.
 * - The iris position. The patent gives only the 7.168 mm central space between L3b and L4. ARRI's section draws the
 *   iris 4.68 mm behind surface 7, with an opening of 11.7 mm in semi-diameter. f/1.24 needs 11.5 mm by the paraxial
 *   rule the model uses; the traced edge ray crosses at 12.1 mm.
 * - Focus. The patent prints infinity only and names no focusing group. The focus rows are calculated for a movement
 *   of the whole lens, 4.20 mm to ARRI's 15-inch (0.381 m) minimum distance, at a magnification of −0.120.
 */

const LENS_DATA = {
  schema: 2,
  key: "zeiss-distagon-35mm-t14-arriflex",
  maker: "Carl Zeiss Oberkochen",
  name: "CARL ZEISS DISTAGON 35mm T1.4 (ARRIFLEX)",
  subtitle: "US 4,089,591 A, Example 5 — Zeiss / Glatzel & Zajadatz",
  visible: true,

  catalog: {
    lensMounts: ["arri-bayonet"],
    imageFormat: "35mm-cinema",
    specs: ["8 ELEMENTS / 6 GROUPS", "1 ASPHERICAL ELEMENT", "DESIGN F/1.24", "45.5° FIELD"],
    elementCount: 8,
    groupCount: 6,
    focalLengthMm: { marketing: 35, design: 35 },
    fNumber: { marketing: 1.2, design: 1.24 },
    closeFocusM: { marketing: 0.381 },
  },

  source: {
    patentNumber: "US 4,089,591 A",
    example: { label: "Example 5", id: "5" },
    patentYear: 1978,
    authors: ["Erhard Glatzel", "Heinz Zajadatz"],
    assignees: ["Carl-Zeiss-Stiftung"],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      diagramLabel: "L1",
      type: "Negative Meniscus",
      nd: 1.61772,
      vd: 49.78,
      focalLengthMm: -69.73,
      glass: "N-SSK8 (SCHOTT catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Front negative component A: spreads the beam to give the long back focus of a retrofocus lens",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      diagramLabel: "L2",
      type: "Biconvex Positive",
      nd: 1.78831,
      vd: 47.37,
      focalLengthMm: 50.73,
      glass: "LAFN21 (SCHOTT catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Positive component B: gathers the spread beam behind the long front air space",
    },
    {
      id: 3,
      name: "L3a",
      label: "Element 3",
      diagramLabel: "L3a",
      type: "Biconvex Positive",
      nd: 1.78831,
      vd: 47.37,
      focalLengthMm: 41.19,
      glass: "LAFN21 (SCHOTT catalog equivalent; production supplier unspecified)",
      apd: false,
      cemented: "C1",
      role: "Positive front half of the thick cemented meniscus M",
    },
    {
      id: 4,
      name: "L3b",
      label: "Element 4",
      diagramLabel: "L3b",
      type: "Biconcave Negative",
      nd: 1.71736,
      vd: 29.52,
      focalLengthMm: -39.3,
      glass: "SF1 (SCHOTT catalog equivalent; production supplier unspecified)",
      apd: false,
      cemented: "C1",
      role: "Flint rear half of the meniscus M: offsets most of L3a's power and corrects color ahead of the iris",
    },
    {
      id: 5,
      name: "L4",
      label: "Element 5",
      diagramLabel: "L4",
      type: "Biconcave Negative (1× Asph)",
      nd: 1.54814,
      vd: 45.75,
      focalLengthMm: -56.7,
      glass: "LLF1 (SCHOTT catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "First negative element of the rear group: its aspherical front, just behind the iris, corrects spherical aberration",
    },
    {
      id: 6,
      name: "L5",
      label: "Element 6",
      diagramLabel: "L5",
      type: "Biconcave Negative",
      nd: 1.7618,
      vd: 26.95,
      focalLengthMm: -20.13,
      glass: "SF55 (SCHOTT catalog equivalent; production supplier unspecified)",
      apd: false,
      cemented: "C2",
      role: "Dense flint of the rear doublet: the strongest negative element and the main color corrector",
    },
    {
      id: 7,
      name: "L6",
      label: "Element 7",
      diagramLabel: "L6",
      type: "Biconvex Positive",
      nd: 1.78831,
      vd: 47.37,
      focalLengthMm: 20.63,
      glass: "LAFN21 (SCHOTT catalog equivalent; production supplier unspecified)",
      apd: false,
      cemented: "C2",
      role: "High-index positive half of the rear doublet",
    },
    {
      id: 8,
      name: "L7",
      label: "Element 8",
      diagramLabel: "L7",
      type: "Biconvex Positive",
      nd: 1.78831,
      vd: 47.37,
      focalLengthMm: 39.19,
      glass: "LAFN21 (SCHOTT catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Last positive element (the patent's LP): shares the final convergence with L6",
    },
  ],

  surfaces: [
    { label: "1", R: 271.88875, d: 2.46015, sd: 23.7, medium: 1 },
    { label: "2", R: 37.0545, d: 21.224735, sd: 22.2, rimExtensionSd: 23.7 },
    { label: "3", R: 53.47965, d: 9.2617, sd: 20.35, medium: 2 },
    { label: "4", R: -146.45085, d: 0.09646, sd: 20.35 },
    { label: "5", R: 34.4778, d: 8.39342, sd: 18.7, medium: 3 },
    { label: "6", R: -497.63315, d: 7.380415, sd: 18.7, medium: 4 },
    { label: "7", R: 30.0727, d: 4.68, sd: 13.0, rimExtensionSd: 14.8 },
    { label: "STO", R: "flat", d: 2.488175 },
    { label: "8A", R: -1818.5741, d: 1.833055, sd: 12.35, medium: 5, asphere: { K: -1, A4: -2.6780767e-5 } },
    { label: "9", R: 31.6288, d: 5.692085, sd: 11.7, rimExtensionSd: 13.2 },
    { label: "10", R: -28.80115, d: 1.447145, sd: 11.05, medium: 6 },
    { label: "11", R: 33.50025, d: 7.23569, sd: 12.6, medium: 7 },
    { label: "12", R: -28.59535, d: 0.09646, sd: 12.6 },
    { label: "13", R: 51.2113, d: 4.24494, sd: 13.4, medium: 8 },
    { label: "14", R: -75.00255, sd: 12.7 },
  ],

  sensorStack: {
    source: "none",
    note: "This motion-picture prescription for 35 mm film specifies no digital sensor or filter stack.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 0.381,
    keyframes: [0, 0.297, 0.56, 0.793, 1],
    description:
      "Calculated unit focus: the whole lens moves 4.20 mm toward the subject from infinity to ARRI's 15-inch (0.381 m) minimum distance. The patent prints infinity only.",
  },
  gaps: { "14": { label: "BF", values: [[25.1244, 26.148, 27.1893, 28.2471, 29.3232]] } },

  aperture: { nominalFNumber: 1.24, fStops: [1.24, 1.4, 2, 2.8, 4, 5.6, 8, 11], maxFNumber: 11, blades: 9 },
  projection: { kind: "rectilinear", fullFieldDeg: 45.5 },

  groups: [
    { text: "A", fromSurface: "1", toSurface: "2" },
    { text: "B", fromSurface: "3", toSurface: "4" },
    { text: "M", fromSurface: "5", toSurface: "7" },
    { text: "RG", fromSurface: "8A", toSurface: "14" },
  ],
  doublets: [
    { text: "C1", fromSurface: "5", toSurface: "7" },
    { text: "C2", fromSurface: "10", toSurface: "12" },
  ],

  layout: { scFill: 0.55, yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
