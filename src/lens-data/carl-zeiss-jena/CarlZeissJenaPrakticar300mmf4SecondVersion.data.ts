import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Carl Zeiss Jena Prakticar 300mm f/4, second production version, for the Praktica B bayonet.
 * VEB Carl Zeiss Jena factory optical data sheet, Sach-Nr. 55 05 31:003.25, calculated 13 August 1981.
 * Dimensions are in millimeters at the sheet's original scale. Radius signs follow its curvature symbols.
 * Indices and Abbe numbers are the sheet's catalog values at the e line (ne / νe).
 * F2 and BaSF2 use catalog curves that match the sheet; F2 is a lead glass, as Jena's was.
 * SK14, FK5 and BK7 borrow the curves of N-SK14, Sumita FK5 and N-BK7.
 * No catalog glass is close enough to LaSK3, so its dispersion is estimated from the sheet's two values.
 * The iris is at the printed 59.98 + 8.23 mm. Its radius is derived from the design f-number, f/4.14: the printed focal
 * length of 288.03 mm divided by the printed entrance pupil of 69.60 mm.
 * Clear semi-diameters at the air-facing surfaces are half the printed free diameters. The cemented interface opens to
 * the Ø65 edge of element 3, because a glass-to-glass face cannot stop light.
 * The outer lands follow the printed lens diameters. At S7 the land ends on the printed facet, Ø54 at 45°.
 * The image gap at infinity is the printed paraxial back focus of 97.19 mm.
 * The sheet gives the infinity setting only. The focus rows move the whole lens to 4 m and are calculated.
 */
const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-jena-prakticar-300mm-f4-second-version",
  maker: "Carl Zeiss Jena",
  name: "CARL ZEISS JENA PRAKTICAR 300mm f/4 (second version)",
  subtitle: "Factory optical data sheet Sach-Nr. 55 05 31:003.25, calculation of 13 August 1981; f' 288.03 mm, 1:4.",
  visible: true,

  catalog: {
    lensMounts: ["praktica-b"],
    imageFormat: "135-full-frame",
    specs: ["6 ELEMENTS / 5 GROUPS", "DESIGN f = 288.03 mm", "DESIGN F/4.14", "ALL SPHERICAL"],
    elementCount: 6,
    groupCount: 5,
    focalLengthMm: { marketing: 300, design: 288.03 },
    fNumber: { marketing: 4, design: 4.14 },
    closeFocusM: { marketing: 4 },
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
      nd: 1.60588,
      vd: 60.71,
      indexReference: "e",
      focalLengthMm: 259.86,
      glass: "SK14 (Jena; spectral proxy N-SK14, Schott; sheet ne 1.60588 / νe 60.71)",
      role: "Front collector; starts converging the beam with a nearly flat rear face.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.48915,
      vd: 69.78,
      indexReference: "e",
      focalLengthMm: 184.48,
      glass: "FK5 (Jena; spectral proxy FK5, Sumita; sheet ne 1.48915 / νe 69.78)",
      role: "Low-dispersion crown of the front doublet; the strongest positive element ahead of the iris.",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.6241,
      vd: 36.1,
      indexReference: "e",
      focalLengthMm: -114.08,
      glass: "F2 (Jena; catalog row F2, Schott)",
      role: "Flint that corrects the color of the front positives and makes the doublet weakly negative.",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.51859,
      vd: 63.87,
      indexReference: "e",
      focalLengthMm: 202.16,
      glass: "BK7 (Jena; spectral proxy N-BK7, Schott; sheet ne 1.51859 / νe 63.87)",
      role: "Thick meniscus that closes the converging front part and narrows the beam toward the iris.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.73444,
      vd: 52.0,
      indexReference: "e",
      focalLengthMm: -47.73,
      glass: "Unmatched (LaSK3, Jena, ne 1.73444 / νe 52.00)",
      role: "Strongest element of the lens; gives the rear pair the negative power of a telephoto lens.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.66885,
      vd: 35.62,
      indexReference: "e",
      focalLengthMm: 72.33,
      glass: "BaSF2 (Jena; catalog row J-BASF2, Hikari)",
      role: "High-dispersion positive that balances the color of element 5.",
    },
  ],

  surfaces: [
    { label: "1", R: 131.54, d: 10, sd: 34.8, rimExtensionSd: 35.5, medium: 1 },
    { label: "2", R: 776.6, d: 5.82, sd: 34.18, rimExtensionSd: 35.5 },
    { label: "3", R: 99.1, d: 12, sd: 32.705, rimExtensionSd: 34, medium: 2 },
    { label: "4", R: -969.1, d: 7, sd: 32.5, medium: 3 },
    { label: "5", R: 77.055, d: 1, sd: 29.035, rimExtensionSd: 32.5 },
    { label: "6", R: 66.085, d: 19.32, sd: 28.93, rimExtensionSd: 30, medium: 4 },
    { label: "7", R: 160.93, d: 59.98, sd: 26.035, rimExtensionSd: 27 },
    { label: "STO", R: "flat", d: 8.23 },
    { label: "8", R: -78.533, d: 2.5, sd: 12.295, rimExtensionSd: 13.25, medium: 5 },
    { label: "9", R: 64.18, d: 2, sd: 12.58, rimExtensionSd: 13.25 },
    { label: "10", R: 92.611, d: 5, sd: 13.025, rimExtensionSd: 15.4, medium: 6 },
    { label: "11", R: -99.1, sd: 13.325, rimExtensionSd: 15.4 },
  ],

  gaps: {
    "11": {
      label: "BF",
      values: [[97.19, 99.9499, 102.7306, 105.5033, 108.3089, 111.1446, 113.9794, 116.8342, 119.7043, 122.5844]],
    },
  },

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 4,
    keyframes: [0, 0.13, 0.255, 0.374, 0.489, 0.6, 0.706, 0.808, 0.906, 1],
    description:
      "The whole lens moves forward as one unit, 25.4 mm from infinity to 4 m. The factory sheet gives only the infinity setting, so this travel is calculated.",
  },

  aperture: { nominalFNumber: 4.14, fStops: [4.14, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32, blades: 6 },

  doublets: [{ text: "C1", fromSurface: "3", toSurface: "5" }],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
