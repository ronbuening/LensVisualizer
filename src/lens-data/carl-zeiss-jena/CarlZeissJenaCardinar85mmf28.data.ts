import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Carl Zeiss Jena Cardinar 85mm f/2.8, interchangeable telephoto for the Pentina.
 * VEB Carl Zeiss Jena factory optical data sheet, Sach-Nr. 550515 A (Opt.), calculated 20 August 1959.
 * Dimensions are in millimetres at the sheet's original scale. Radius signs follow its curvature symbols.
 * Element 2 uses SK21 from the original calculation. The sheet specifies SK24 from the second glass combination onward.
 * SK16, SK21 and BaF8 keep the sheet's nd and borrow the wavelength dependence of N-SK16, K-LaK11 and E-BAF8 (catalog
 * νd within 0.2 of the sheet). For FK3 and SF8 no catalog curve is close enough in both nd and νd.
 * Their dispersion is estimated from the sheet's two values.
 * The iris position follows the handwritten correction, 11.07 + 2.53 mm.
 * Clear semi-diameters at the air-facing surfaces are half the printed free diameters. The three cemented interfaces
 * open to the glass edge (Ø35, the Ø23 facet and the Ø17.5 rear member), because a glass-to-glass face cannot stop light.
 * The outer lands follow the printed blank and facet diameters.
 * The image gap is the printed s'0 of 38.42 mm. The iris radius is derived from the design f-number.
 */
const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-jena-cardinar-85mm-f28",
  maker: "Carl Zeiss Jena",
  name: "CARL ZEISS JENA CARDINAR 85mm f/2.8",
  subtitle: "Factory optical data sheet Sach-Nr. 550515 A (Opt.), calculation of 20 August 1959; f' 81.92 mm, 1:2.8.",
  visible: true,

  catalog: {
    lensMounts: ["pentina"],
    imageFormat: "135-full-frame",
    specs: ["6 ELEMENTS / 3 GROUPS", "DESIGN f = 81.92 mm", "ALL SPHERICAL"],
    elementCount: 6,
    groupCount: 3,
    focalLengthMm: { marketing: 85, design: 81.92 },
    fNumber: { marketing: 2.8, design: 2.8 },
    closeFocusM: { marketing: 1 },
  },

  source: {
    issuer: "VEB Carl Zeiss Jena",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.6209,
      vd: 60.2,
      focalLengthMm: 92.89,
      glass: "SK16 (Jena; spectral proxy N-SK16, Schott; sheet nd 1.6209 / νd 60.2)",
      role: "Collects and converges the beam before the cemented triplet.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.6584,
      vd: 57.1,
      focalLengthMm: 69.76,
      glass: "SK21 (Jena; spectral proxy K-LaK11, Sumita; sheet nd 1.6584 / νd 57.1)",
      role: "Dense-crown positive meniscus at the front of the triplet.",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.4648,
      vd: 65.1,
      focalLengthMm: 111.31,
      glass: "Unmatched (FK3, Jena, nd 1.4648 / νd 65.1)",
      role: "Low-index crown that gives both cemented faces of the triplet negative surface power.",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.6919,
      vd: 30.9,
      focalLengthMm: -24.29,
      glass: "Unmatched (SF8, Jena, nd 1.6919 / νd 30.9)",
      role: "The strong negative flint gives the middle triplet its net negative power.",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.6223,
      vd: 47.0,
      focalLengthMm: -34.81,
      glass: "BaF8 (Jena; spectral proxy E-BAF8, Hikari; sheet nd 1.6223 / νd 47.0)",
      role: "Thin negative element at the front of the rear doublet, just behind the iris.",
      cemented: "C2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.7015,
      vd: 41.1,
      focalLengthMm: 25.95,
      glass: "BaSF7 (Jena; catalog row BASF7, Sumita)",
      role: "Strong positive element that makes the rear doublet converging.",
      cemented: "C2",
    },
  ],

  surfaces: [
    { label: "1", R: 47.205, d: 5.9, sd: 20.25, rimExtensionSd: 21, medium: 1 },
    { label: "2", R: 247.6, d: 0.7, sd: 19.45, rimExtensionSd: 21 },
    { label: "3", R: 26.82, d: 6.65, sd: 16.6, rimExtensionSd: 17.5, medium: 2 },
    { label: "4", R: 58.11, d: 7.4, sd: 17.5, medium: 3 },
    { label: "5", R: -452.8, d: 2.36, sd: 11.5, medium: 4 },
    { label: "6", R: 17.495, d: 11.07, sd: 8.75, rimExtensionSd: 9.5 },
    { label: "STO", R: "flat", d: 2.53 },
    { label: "7", R: -452.8, d: 1.9, sd: 7.65, rimExtensionSd: 8.75, medium: 5 },
    { label: "8", R: 22.785, d: 7.9, sd: 8.75, medium: 6 },
    { label: "9", R: -77.61, d: 38.42, sd: 8.25, rimExtensionSd: 8.75 },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1e15,
    description:
      "The factory sheet gives only the infinity prescription and no focusing travel, so the model holds all three groups at infinity. The production lens focuses to 1 m.",
  },

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32 },

  doublets: [
    { text: "C1", fromSurface: "3", toSurface: "6" },
    { text: "C2", fromSurface: "7", toSurface: "9" },
  ],

  projection: { kind: "rectilinear", fullFieldDeg: 30 },
  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
