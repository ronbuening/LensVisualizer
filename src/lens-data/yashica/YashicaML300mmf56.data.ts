import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║              LENS DATA — YASHICA ML 300mm f/5.6                           ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║  Data source: JP 1978-129629, Example 2 (Tokina Optical).                  ║
 * ║  Strong inferred production correlation to the Yashica ML 300mm f/5.6     ║
 * ║  compact: 6 elements / 3 groups, f/5.6, and 8.5° full field all agree.     ║
 * ║                                                                            ║
 * ║  SCALING: The patent prescription is normalized to f=1.0. All radii,       ║
 * ║  thicknesses, air spaces, semi-diameters, and rear image distance are      ║
 * ║  modeled at s=300. The rounded patent prescription then computes to        ║
 * ║  EFL=299.975734 mm; it is not rescaled again to force 300.000 mm.          ║
 * ║                                                                            ║
 * ║  STOP: The patent's Seidel calculation places the stop in the tangent      ║
 * ║  plane of S1. The modeled flat STO is therefore coincident with S1. The    ║
 * ║  source does not publish a mechanical iris diameter; the stop radius is    ║
 * ║  derived from the design f-number, F/5.6, and the computed EFL, giving     ║
 * ║  26.783548 mm.                                                             ║
 * ║                                                                            ║
 * ║  FOCUS: infinity only. The patent publishes no close-focus spacing         ║
 * ║  states. The 4.5 m close-focus value is product information only; no       ║
 * ║  spacing changes with focus.                                               ║
 * ║                                                                            ║
 * ║  SEMI-DIAMETERS: No clear apertures are published. SDs are inferred from   ║
 * ║  the F/5.6 entrance pupil, the patent optical section, the production      ║
 * ║  58 mm filter envelope, and traced default ray bundles. The rear cemented  ║
 * ║  triplet is constrained by positive L5 edge thickness; all authored SDs    ║
 * ║  pass current rim-slope, edge-thickness, cross-gap, and configured         ║
 * ║  off-axis containment checks.                                              ║
 * ║                                                                            ║
 * ║  GLASS: The patent publishes d-line nd/vd coordinates but no vendor names. ║
 * ║  Generic coordinate classes are used where defensible. L5 uses an FF5-    ║
 * ║  class runtime proxy that matches nd/νd and closely reproduces the patent ║
 * ║  theta5=0.589 ratio without claiming the historical production supplier.  ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "yashica-ml-300mm-f56",
  maker: "Yashica",
  name: "YASHICA ML 300mm f/5.6 C",
  subtitle: "JP 1978-129629 Example 2 - strong inferred production match",

  catalog: {
    lensMounts: ["contax-yashica"],
    imageFormat: "135-full-frame",
    specs: ["6 ELEMENTS / 3 GROUPS", "300mm f/5.6", "2ω = 8.5°", "ALL SPHERICAL"],
    elementCount: 6,
    groupCount: 3,
    focalLengthMm: { marketing: 300, design: 299.975734305 },
    fNumber: { marketing: 5.6, design: 5.6 },
  },

  source: {
    patentNumber: "JP 1978-129629 A",
    example: { label: "Example 2", id: "2" },
    patentYear: 1978,
    authors: ["Toshio Funejima", "Hamao Inagaki"],
    assignees: ["Tomioka Optical Co., Ltd.", "Tokina Optical Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.4,
      indexReference: "d",
      focalLengthMm: 133.963891,
      glass: "487704 - FK5 class (vendor unresolved)",
      role: "Front positive crown of the cemented first group.",
      cemented: "D1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.7569,
      vd: 31.8,
      indexReference: "d",
      focalLengthMm: -180.725674,
      glass: "NBFD9 catalog equivalent (HOYA; production supplier unspecified)",
      role: "Negative partner in the front cemented doublet.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.48749,
      vd: 70.4,
      indexReference: "d",
      focalLengthMm: 185.74455,
      glass: "487704 - FK5 class (vendor unresolved)",
      role: "Positive meniscus completing the strong positive front subsystem.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.816,
      vd: 46.8,
      indexReference: "d",
      focalLengthMm: -30.410016,
      glass: "816468 - S-LAH59 catalog equivalent (production supplier unspecified)",
      role: "Negative front member of the cemented rear triplet.",
      cemented: "T1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.5934,
      vd: 34.8,
      indexReference: "d",
      focalLengthMm: 28.92901,
      glass: "593348 - FF5-class catalog proxy (production supplier unspecified; patent theta_gF=0.589)",
      role: "Positive central member of the rear triplet; the qualified FF5-class proxy closely reproduces the patent's relative partial-dispersion ratio without identifying the production glass.",
      cemented: "T1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.788,
      vd: 47.5,
      indexReference: "d",
      focalLengthMm: -56.866289,
      glass: "788475 - lanthanum glass class (vendor unresolved)",
      role: "Negative rear member completing the strong negative telephoto triplet.",
      cemented: "T1",
    },
  ],

  surfaces: [
    // Stop position is a modeling inference from the patent's Seidel-calculation convention.
    { label: "STO", R: "flat", d: 0 },
    { label: "1", R: 110.412, d: 7.74, sd: 27.5, medium: 1 },
    { label: "2", R: -156.186, d: 2.82, sd: 27.3, medium: 2 },
    { label: "3", R: 1110.15, d: 0.3, sd: 27.1 },
    { label: "4", R: 69.741, d: 7.35, sd: 26.8, medium: 3 },
    { label: "5", R: 293.01, d: 91.74, sd: 26.0 },
    { label: "6", R: -48.453, d: 1.23, sd: 10.2, medium: 4 },
    { label: "7", R: 51.444, d: 3.81, sd: 10.6, medium: 5 },
    { label: "8", R: -25.053, d: 1.35, sd: 10.6, medium: 6 },
    { label: "9", R: -58.17, d: 75.144864256, sd: 10.9 },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 4.5,
    description:
      "Infinity focus only. The production lens is documented to focus to 4.5 m, but JP 1978-129629 Example 2 publishes no close-focus spacings, so focus travel is not modeled.",
  },

  aperture: { nominalFNumber: 5.6, fStops: [5.6, 8, 11, 16, 22], maxFNumber: 22 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "3" },
    { text: "G2", fromSurface: "4", toSurface: "5" },
    { text: "G3", fromSurface: "6", toSurface: "9" },
  ],
  doublets: [
    { text: "D1", fromSurface: "1", toSurface: "3" },
    { text: "T1", fromSurface: "6", toSurface: "9" },
  ],

  layout: { yScFill: 0.32 },
} satisfies LensDataV2Input;

export default LENS_DATA;
