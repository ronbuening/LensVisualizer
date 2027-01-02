import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Nikon AF-S NIKKOR 300mm f/4E PF ED VR — JP 2015-102852 A, Example 1.
 *
 * Numerical authority: patent Table 1 plus independent paraxial verification.
 * Product identity/marketing metadata: Nikon official specifications and January 2015 release material.
 * Production-to-patent correlation is inferential; no uniform scaling is applied (s = 1).
 *
 * Patent/source corrections and modeling disclosures:
 * - The patent's DOE equation text and Table 1 use conflicting coefficient indices. Independent reproduction of the
 *   published 294 mm focal length requires Table C1 = -4.058e-5 on h^2 and Table C2 = -3.974e-9 on h^4. Raw values are
 *   preserved below as radial powers 2 and 4; they are not geometric-asphere coefficients.
 * - The patent does not state a numeric DOE reference wavelength. 587.6 nm is a disclosed d-line modeling inference;
 *   at lambda = lambda0 the verified paraxial DOE power is independent of the numeric lambda0 value.
 * - The patent's published Ddoe = 87.77 mm matches the G1a rear BFD measured from surface 9, not the literal distance
 *   from that rear focus to the diffractive surface 8 (88.07449 mm). No prescription spacing is altered for this.
 * - The patent publishes 16 physical refractive lens elements in 10 air-separated groups. The `elements` array has 18
 *   entries because the two optically active UV-curing DOE resin media are modeled separately; `elementCount` remains 16.
 * - Focus status is CONSTRAINED_RECONSTRUCTION. The patent publishes only that cemented LF = L21+L22 translates
 *   imageward toward near focus. The close state is code-solved from Nikon's 1.4 m MFD with a fixed image plane and the
 *   single rigid-LF constraint: LF travel = 13.489772001555352 mm, D12 = 20.02977200155535 mm,
 *   D15 = 9.920227998444648 mm. The resulting |m| = 0.243579984 corroborates Nikon's rounded 0.24x value.
 * - The patent publishes no clear apertures. Semi-diameters are derived from the verified d-line marginal bundle,
 *   the F/4.08 stop solution, Fig. 1 proportions, and current edge/slope/cross-gap geometry constraints. They are model
 *   apertures, not patent dimensions. The tight L16 rim and D22/D23 air gap are deliberately geometry-limited.
 * - Table 1 publishes theta_gF for all 16 glass elements. Stored dPgF converts those rounded source ratios with
 *   theta_gF - (0.6438 - 0.001682*vd); conversion digits do not imply more precision than the table. Catalog curves
 *   supply the remaining spectrum, anchored to source nd. No per-lens catalog nC/nF/ng overrides are authored.
 *   The two unspecified DOE resins have dashes for theta_gF and remain unresolved material fallbacks.
 * - Paragraph 0074 proposes L25+L26+L27 as a lateral VR group. No axial VR state is authored because the patent supplies
 *   no corresponding axial prescription change and the ordinary sequential data model does not require one.
 */
const LENS_DATA = {
  schema: 2,
  key: "nikon-af-s-nikkor-300mm-f4e-pf-ed-vr",
  maker: "Nikon",
  name: "NIKON AF-S NIKKOR 300mm f/4 E PF ED VR",
  subtitle: "JP 2015-102852 A — Example 1; strong production match; unscaled patent design",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: ["300 mm f/4 (marketed)", "16 elements / 10 groups", "1 ED + 1 PF", "Nikon FX / F mount"],
    elementCount: 16,
    groupCount: 10,
    acceptsTeleconverters: true, // Nikon lists this lens as compatible with the AF-S TC-20E III
    focalLengthMm: { marketing: 300, design: 293.9146433805661 },
    fNumber: { marketing: 4, design: 4.08 },
  },

  source: {
    patentNumber: "JP 2015-102852 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 2015,
    authors: ["Makoto Fujimoto"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "L11",
      type: "Positive Meniscus",
      nd: 1.4875,
      vd: 70.3,
      focalLengthMm: 254.38962374119492,
      glass: "J-FK5 / 487703 class (HIKARI spectral proxy)",
      role: "Front positive collector in G1a.",
      dPgF: 0.0035446,
    },
    {
      id: 2,
      name: "L12",
      label: "L12 — ED class",
      type: "Biconvex Positive",
      nd: 1.4978,
      vd: 82.6,
      focalLengthMm: 140.50615145665523,
      glass: "J-FKH1 / 498826 class (HIKARI spectral proxy; ED-class)",
      apd: "inferred",
      apdNote:
        "Source Table 1 theta_gF = 0.5386 and vd = 82.6 give converted dPgF = +0.0337332 using 0.6438 - 0.001682*vd. Rounded source values limit precision. J-FKH1 is a compatible spectral proxy, not an identified production melt.",
      role: "High-Abbe positive member of the cemented G1a achromat; production correlation makes this the probable ED element.",
      cemented: "D1",
      dPgF: 0.0337332,
    },
    {
      id: 3,
      name: "L13",
      label: "L13",
      type: "Biconcave Negative",
      nd: 1.575,
      vd: 41.5,
      focalLengthMm: -262.2126481250566,
      glass: "J-LF7 / 575415 class (HIKARI spectral proxy)",
      role: "Negative partner cemented to L12 in G1a.",
      cemented: "D1",
      dPgF: 0.002403,
    },
    {
      id: 4,
      name: "L14",
      label: "L14 substrate",
      type: "Positive Meniscus",
      nd: 1.5168,
      vd: 63.9,
      focalLengthMm: 513.3961963236305,
      glass: "J-BK7A catalog-equivalent spectral proxy (patent 517639; production supplier unspecified)",
      apdNote:
        "J-BK7A is a compatible catalog-curve proxy (catalog vd 64.14 versus source 63.9); source theta_gF = 0.5359 is retained separately through converted dPgF. Supplier and production melt are unspecified.",
      role: "Positive substrate carrying the contact multilayer DOE on its image-side structure.",
      cemented: "PF1",
      dPgF: -0.0004202,
    },
    {
      id: 5,
      name: "DOE-R1",
      label: "DOE resin 1",
      type: "Diffractive Resin Layer",
      nd: 1.5278,
      vd: 33.4,
      glass: "Unmatched (UV-curing DOE resin; patent nd=1.5278, vd=33.4)",
      role: "First active UV-curing resin medium of the contact multilayer DOE.",
      cemented: "PF1",
    },
    {
      id: 6,
      name: "DOE-R2",
      label: "DOE resin 2",
      type: "Diffractive Resin Layer",
      nd: 1.5572,
      vd: 50,
      glass: "Unmatched (UV-curing DOE resin; patent nd=1.5572, vd=50.0)",
      role: "Second active UV-curing resin medium; surface 8 carries the diffractive phase polynomial.",
      cemented: "PF1",
    },
    {
      id: 7,
      name: "L15",
      label: "L15",
      type: "Negative Meniscus",
      nd: 1.9108,
      vd: 35.2,
      focalLengthMm: -85.12829147316805,
      glass: "TAFD35 / 911353 class (HOYA spectral proxy)",
      role: "Dense negative member of the weak-net-power G1b cemented pair.",
      cemented: "D2",
      dPgF: -0.0023936,
    },
    {
      id: 8,
      name: "L16",
      label: "L16",
      type: "Positive Meniscus",
      nd: 1.4875,
      vd: 70.3,
      focalLengthMm: 79.94009137555125,
      glass: "J-FK5 / 487703 class (HIKARI spectral proxy)",
      role: "Positive partner of G1b; its rim aperture is constrained by the strong R11 curvature.",
      cemented: "D2",
      dPgF: 0.0035446,
    },
    {
      id: 9,
      name: "L21",
      label: "L21",
      type: "Biconvex Positive",
      nd: 1.62,
      vd: 36.4,
      focalLengthMm: 145.14854602276594,
      glass: "J-F2 / 620364 class (HIKARI spectral proxy)",
      role: "Positive member of the translating internal-focus doublet LF.",
      cemented: "LF",
      dPgF: 0.0051248,
    },
    {
      id: 10,
      name: "L22",
      label: "L22",
      type: "Biconcave Negative",
      nd: 1.6968,
      vd: 55.5,
      focalLengthMm: -53.73206965321696,
      glass: "J-LAK14 / 697555 class (HIKARI spectral proxy)",
      role: "Negative member of the translating internal-focus doublet LF.",
      cemented: "LF",
      dPgF: -0.007449,
    },
    {
      id: 11,
      name: "L23",
      label: "L23",
      type: "Negative Meniscus",
      nd: 1.9108,
      vd: 35.2,
      focalLengthMm: -47.67732704905765,
      glass: "TAFD35 / 911353 class (HOYA spectral proxy)",
      role: "Negative member of LC1 immediately behind the aperture stop.",
      cemented: "LC1",
      dPgF: -0.0023936,
    },
    {
      id: 12,
      name: "L24",
      label: "L24",
      type: "Positive Meniscus",
      nd: 1.575,
      vd: 41.5,
      focalLengthMm: 45.67050741369347,
      glass: "J-LF7 / 575415 class (HIKARI spectral proxy)",
      role: "Positive partner in LC1.",
      cemented: "LC1",
      dPgF: 0.002403,
    },
    {
      id: 13,
      name: "L25",
      label: "L25",
      type: "Biconvex Positive",
      nd: 1.7283,
      vd: 28.4,
      focalLengthMm: 45.40091346667782,
      glass: "J-SF10 / 728284 class (HIKARI spectral proxy)",
      role: "Positive member of the L25+L26 pair; part of the patent's preferred lateral VR set with L27.",
      cemented: "D3",
      dPgF: 0.0108688,
    },
    {
      id: 14,
      name: "L26",
      label: "L26",
      type: "Biconcave Negative",
      nd: 1.7292,
      vd: 54.6,
      focalLengthMm: -28.246099411184638,
      glass: "729546 class (J-LAK18 spectral proxy)",
      role: "Negative partner cemented to L25; part of the patent's preferred lateral VR set.",
      cemented: "D3",
      dPgF: -0.0077628,
    },
    {
      id: 15,
      name: "L27",
      label: "L27",
      type: "Biconcave Negative",
      nd: 1.7292,
      vd: 54.6,
      focalLengthMm: -55.997535735080106,
      glass: "729546 class (J-LAK18 spectral proxy)",
      role: "Standalone negative element completing the patent's preferred lateral VR set.",
      dPgF: -0.0077628,
    },
    {
      id: 16,
      name: "L28",
      label: "L28",
      type: "Biconvex Positive",
      nd: 1.5481,
      vd: 45.5,
      focalLengthMm: 56.807925456913296,
      glass: "J-LLF1 / 548455 class (HIKARI catalog-equivalent spectral proxy)",
      role: "Positive member of LC2.",
      cemented: "LC2",
      dPgF: 0.001131,
    },
    {
      id: 17,
      name: "L29",
      label: "L29",
      type: "Negative Meniscus",
      nd: 1.788,
      vd: 47.4,
      focalLengthMm: -85.68714151536024,
      glass: "J-LASF014 / 788474 class (HIKARI spectral proxy)",
      role: "Negative partner in LC2.",
      cemented: "LC2",
      dPgF: -0.0081732,
    },
    {
      id: 18,
      name: "L30",
      label: "L30",
      type: "Biconvex Positive",
      nd: 1.4875,
      vd: 70.3,
      focalLengthMm: 71.37093435025955,
      glass: "J-FK5 / 487703 class (HIKARI spectral proxy)",
      role: "Final positive relay element ahead of the 54.00 mm rear air-equivalent spacing.",
      dPgF: 0.0035446,
    },
  ],

  surfaces: [
    { label: "1", R: 112.614, d: 7.31, sd: 39.0, medium: 1 },
    { label: "2", R: 1198.911, d: 0.27, sd: 38.5 },
    { label: "3", R: 80.591, d: 11.45, sd: 38.0, medium: 2 },
    { label: "4", R: -504.43, d: 2.5, sd: 37.5, medium: 3 },
    { label: "5", R: 215.439, d: 2.0, sd: 36.5, rimExtensionSd: 37.5 },
    { label: "6", R: 77.236, d: 5.0, sd: 34.0, medium: 4 },
    { label: "7", R: 106.549, d: 0.2, sd: 33.0, medium: 5 },
    {
      label: "8",
      R: 106.549,
      d: 0.3,
      sd: 33.0,
      medium: 6,
      diffractive: {
        kind: "radial-polynomial",
        referenceWavelengthNm: 587.6,
        diffractionOrder: 1,
        terms: [
          { radialPower: 2, coefficient: -4.058e-5 },
          { radialPower: 4, coefficient: -3.974e-9 },
        ],
      },
    },
    { label: "9", R: 106.549, d: 26.05, sd: 33.0 },
    { label: "10", R: 40.477, d: 1.5, sd: 23.0, medium: 7 },
    { label: "11", R: 26.124, d: 7.51, sd: 22.0, medium: 8 },
    { label: "12", R: 71.781, sd: 19.6, rimExtensionSd: 20.7 },
    { label: "13", R: 124.603, d: 2.59, sd: 17.0, medium: 9 },
    { label: "14", R: -321.404, d: 1.2, sd: 17.0, medium: 10 },
    { label: "15", R: 42.442, sd: 17.0, rimCutDepthMm: 2.66 },
    { label: "STO", R: "flat", d: 2.99 },
    { label: "17", R: 53.509, d: 1.78, sd: 10.5, medium: 11 },
    { label: "18", R: 23.591, d: 2.77, sd: 10.5, medium: 12 },
    { label: "19", R: 222.119, d: 2.69, sd: 10.5 },
    { label: "20", R: 64.088, d: 2.37, sd: 8.8, medium: 13 },
    { label: "21", R: -67.244, d: 0.85, sd: 8.6, medium: 14 },
    { label: "22", R: 29.85, d: 2.27, sd: 8.6, rimCutDepthMm: 1.23 },
    { label: "23", R: -66.093, d: 0.8, sd: 8.6, medium: 15 },
    { label: "24", R: 107.388, d: 2.17, sd: 8.6 },
    { label: "25", R: 69.491, d: 3.09, sd: 10.8, medium: 16 },
    { label: "26", R: -55.525, d: 1.0, sd: 10.8, medium: 17 },
    { label: "27", R: -315.0, d: 10.29, sd: 10.8 },
    { label: "28", R: 68.665, d: 5.55, sd: 13.2, medium: 18 },
    { label: "29", R: -68.665, d: 54.0, sd: 13.2 },
  ],
  sensorStack: {
    source: "airEquivalent",
    note: "The source expresses back focus as an air-equivalent distance. The model has no separate sensor plate.",
  },

  focus: {
    closeFocusM: 1.4,
    description:
      "CONSTRAINED_RECONSTRUCTION: cemented LF (L21+L22) translates 13.489772 mm imageward; close gaps are solved from Nikon's 1.4 m focal-plane MFD under the patent's single-rigid-LF constraint, with 0.24x used only as corroboration.",
  },

  gaps: {
    "12": { label: "D12 (LF front)", values: [[6.54, 20.02977200155535]] },
    "15": { label: "D15 (LF rear)", values: [[23.41, 9.920227998444648]] },
  },

  aperture: { nominalFNumber: 4.08, fStops: [4.08, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32, blades: 9 },

  groups: [
    { text: "G1a", fromSurface: "1", toSurface: "9" },
    { text: "G1b", fromSurface: "10", toSurface: "12" },
    { text: "G2", fromSurface: "13", toSurface: "29" },
  ],
  doublets: [
    { text: "D1", fromSurface: "3", toSurface: "5" },
    { text: "D2", fromSurface: "10", toSurface: "12" },
    { text: "LF", fromSurface: "13", toSurface: "15" },
    { text: "LC1", fromSurface: "17", toSurface: "19" },
    { text: "D3", fromSurface: "20", toSurface: "22" },
    { text: "LC2", fromSurface: "25", toSurface: "27" },
  ],

  layout: { yScFill: 0.52 },
} satisfies LensDataV2Input;

export default LENS_DATA;
