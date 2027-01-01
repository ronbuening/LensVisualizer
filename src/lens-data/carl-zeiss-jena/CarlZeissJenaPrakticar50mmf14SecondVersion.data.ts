import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Carl Zeiss Jena Prakticar 50mm f/1.4, second production version, for the Praktica B bayonet.
 * VEB Carl Zeiss Jena factory optical data sheet, Sach-Nr. 55 04 41:007.25, Variante 23, calculated 1 June 1982.
 * Dimensions are in millimeters at the sheet's original scale. Radius signs follow its curvature symbols.
 * Indices and Abbe numbers are the sheet's catalog values at the e line (ne / νe).
 * BaF10, SF10 and SF1 use catalog curves that match the sheet; SF10 and SF1 are lead glasses, as Jena's were.
 * LaK74 (SK22) and LaK75 keep the sheet's ne and borrow the wavelength dependence of LAKL12 and LAC13.
 * The iris is at the printed 9.44 + 7.03 mm. Its radius is derived from the design f-number, 1.45.
 * Clear semi-diameters at the air-facing surfaces are half the printed free diameters. The cemented interface opens to
 * the Ø30.3 edge of element 5, because a glass-to-glass face cannot stop light.
 * The outer lands follow the printed lens diameters. At S6 and S7 they end on the printed facets, Ø24.5 at 60° and
 * Ø23.5 at 45°.
 * The image gap at infinity is the printed paraxial back focus of 37.93 mm. The image circle is the printed Ø43.30 mm.
 * The sheet gives the infinity setting only. The focus rows move the whole lens to 0.4 m and are calculated.
 */
const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-jena-prakticar-50mm-f14-second-version",
  maker: "Carl Zeiss Jena",
  name: "CARL ZEISS JENA PRAKTICAR 50mm f/1.4 (second version)",
  subtitle: "Factory optical data sheet Sach-Nr. 55 04 41:007.25, calculation of 1 June 1982; f' 52.05 mm, 1:1.45.",
  visible: true,

  catalog: {
    lensMounts: ["praktica-b"],
    imageFormat: "135-full-frame",
    imageCircleMm: 43.3,
    specs: ["7 ELEMENTS / 6 GROUPS", "DESIGN f = 52.05 mm", "DESIGN F/1.45", "ALL SPHERICAL"],
    elementCount: 7,
    groupCount: 6,
    focalLengthMm: { marketing: 50, design: 52.05 },
    fNumber: { marketing: 1.4, design: 1.45 },
    closeFocusM: { marketing: 0.4 },
  },

  source: {
    issuer: "VEB Carl Zeiss Jena",
    sdSource: "source-table",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.68101,
      vd: 54.74,
      indexReference: "e",
      focalLengthMm: 72.51,
      glass: "LaK74 (SK22, Jena; spectral proxy LAKL12, Schott; sheet ne 1.68101 / νe 54.74)",
      role: "Strong front collector; supplies most of the positive power ahead of the iris.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.67341,
      vd: 46.89,
      indexReference: "e",
      focalLengthMm: 389.39,
      glass: "BaF10 (Jena; catalog row BAF10, Hoya)",
      role: "Nearly powerless meniscus with almost equal radii; bends the converging beam gradually.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.7343,
      vd: 28.12,
      indexReference: "e",
      focalLengthMm: -62.95,
      glass: "SF10 (Jena; catalog row SF10, Schott)",
      role: "Dense flint ahead of the iris; its deep rear face diverges the beam into the central space.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.72311,
      vd: 29.29,
      indexReference: "e",
      focalLengthMm: -21.19,
      glass: "SF1 (Jena; catalog row SF1, Schott)",
      role: "Strongest negative element; its deep front face faces the iris.",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.69649,
      vd: 53.29,
      indexReference: "e",
      focalLengthMm: 34.71,
      glass: "LaK75 (Jena; spectral proxy LAC13, Hoya; sheet ne 1.69649 / νe 53.29)",
      role: "Thick crown partner of element 4; nearly all its power is in the rear face.",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.69649,
      vd: 53.29,
      indexReference: "e",
      focalLengthMm: 54.82,
      glass: "LaK75 (Jena; spectral proxy LAC13, Hoya; sheet ne 1.69649 / νe 53.29)",
      role: "Strongest separate positive element behind the iris, shaped concave to it.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.67341,
      vd: 46.89,
      indexReference: "e",
      focalLengthMm: 100.45,
      glass: "BaF10 (Jena; catalog row BAF10, Hoya)",
      role: "Weak rear collector that shares the last convergence with element 6.",
    },
  ],

  surfaces: [
    { label: "1", R: 35.355, d: 6.5, sd: 21.9, rimExtensionSd: 22.25, medium: 1 },
    { label: "2", R: 115.195, d: 0.13, sd: 21.4, rimExtensionSd: 22.25 },
    { label: "3", R: 24.235, d: 5.16, sd: 16.85, rimExtensionSd: 17.5, medium: 2 },
    { label: "4", R: 24.415, d: 0.8, sd: 14.1, rimExtensionSd: 17.5 },
    { label: "5", R: 23.42, d: 2.62, sd: 13.8, rimExtensionSd: 14.5, medium: 3 },
    { label: "6", R: 14.808, d: 9.44, sd: 11.8, rimExtensionSd: 13.34 },
    { label: "STO", R: "flat", d: 7.03 },
    { label: "7", R: -15.398, d: 1.66, sd: 11.4, rimExtensionSd: 12.15, medium: 4 },
    { label: "8", R: 3418, d: 7, sd: 15.15, medium: 5 },
    { label: "9", R: -24.33, d: 0.2, sd: 14.7, rimExtensionSd: 15.15 },
    { label: "10", R: -99.582, d: 4.67, sd: 15.3, rimExtensionSd: 15.9, medium: 6 },
    { label: "11", R: -28.129, d: 0.14, sd: 15.5, rimExtensionSd: 15.9 },
    { label: "12", R: 106.18, d: 3.2, sd: 14.8, rimExtensionSd: 15.6, medium: 7 },
    { label: "13", R: -184.12, sd: 15, rimExtensionSd: 15.6 },
  ],

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 0.4,
    keyframes: [0, 0.21, 0.4, 0.572, 0.729, 0.871, 1],
    description:
      "Unit focus: the whole lens moves 8.97 mm toward the object. The factory sheet gives infinity only; the movement to the lens's 0.4 m close distance is calculated.",
  },
  gaps: { "13": { label: "BF", values: [[37.93, 39.4233, 40.914, 42.4029, 43.9029, 45.401, 46.9044]] } },

  aperture: { nominalFNumber: 1.45, fStops: [1.45, 2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16, blades: 6 },

  doublets: [{ text: "C1", fromSurface: "7", toSurface: "9" }],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
