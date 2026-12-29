import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           LENS DATA — FUJINON XF23mmF2 R WR                        ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 2017/0351051 A1, Example 1 (Fujifilm / Kawamura). ║
 * ║  Compact APS-C wide-angle prime: 10 elements / 6 air-spaced groups.║
 * ║  Patent prescription has four aspherical surfaces on two elements. ║
 * ║  Focus: inner focus by imageward movement of single negative G2.    ║
 * ║                                                                    ║
 * ║  NOTE ON PRODUCTION CLOSE FOCUS:                                    ║
 * ║    The patent tabulates infinity and β = -0.041.  The base data    ║
 * ║    keep the patent infinity state, while the close-focus endpoint   ║
 * ║    solves the same prescription to the manufacturer MFD of 0.22 m. ║
 * ║    This gives G2 travel = 2.274087 mm, DD[12] = 4.586087 mm,       ║
 * ║    DD[14] = 3.489913 mm, and paraxial magnification ≈ -0.132.      ║
 * ║                                                                    ║
 * ║  NOTE ON ASPHERES:                                                  ║
 * ║    The exact Example 1 Table 3 odd/even A3...A20 polynomials are   ║
 * ║    stored on all four aspheres. Patent KA = 1 converts to the      ║
 * ║    standard spherical base K = 0.                                  ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    The patent does not publish clear semi-diameters.  Values below ║
 * ║    are ray-trace estimates constrained by f/2.06 marginal rays,    ║
 * ║    APS-C field coverage, element SD ratios ≤ 1.25, sd/|R| < 0.90, ║
 * ║    positive edge thickness, and cross-gap sag intrusion ≤ 90%.     ║
 * ║    Surfaces 15-17 (L31/L32) were raised to pass the traced chief   ║
 * ║    ray to the APS-C corner that the patent's ω = 32.4° reaches     ║
 * ║    (2026-09-24 field-coverage audit).                              ║
 * ║                                                                    ║
 * ║  OPTICAL MEMBER PP: patent surfaces 18–19 (2.850 mm, nd 1.51680,   ║
 * ║    νd 64.20, θgF 0.53430) and the 1.000 mm air gap to the image    ║
 * ║    are modeled in `rearPlates` (traced, not drawn). Surface 17     ║
 * ║    keeps the patent's 10.862 mm gap to PP.                         ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "fujifilm-xf-23mm-f2-r-wr",
  maker: "Fujifilm",
  name: "FUJIFILM FUJINON XF 23mm f/2 R WR",
  subtitle: "US 2017/0351051 A1 Example 1 — Fujifilm / Kawamura",

  catalog: {
    lensMounts: ["fujifilm-x"],
    imageFormat: "aps-c",
    specs: [
      "10 elements / 6 groups",
      "f = 22.377 mm design; 23 mm marketed",
      "F2.06 design; F2 marketed",
      "2ω = 64.8° design",
      "4 aspherical surfaces on 2 elements",
      "Single-element inner focus",
    ],
    elementCount: 10,
    groupCount: 6,
    focalLengthMm: { marketing: 23, design: 22.377 },
    fNumber: { marketing: 2, design: 2.06 },
  },

  source: {
    patentNumber: "US 2017/0351051 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2017,
    authors: ["Daiki Kawamura"],
    assignees: ["Fujifilm Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "L11 — front negative meniscus",
      type: "Negative Meniscus",
      nd: 1.51633,
      vd: 64.14,
      focalLengthMm: -34.0,
      glass: "S-BSL7 (OHARA)",
      role: "Front field-widening negative meniscus in G1Fa.",
      nC: 1.51386,
      nF: 1.52191,
      ng: 1.52621,
    },
    {
      id: 2,
      name: "L12",
      label: "L12 — positive member of G1Fb doublet",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 40.76,
      focalLengthMm: 13.4,
      glass: "S-LAH58 (OHARA)",
      role: "High-index positive power element in the front cemented doublet.",
      cemented: "C1",
      nC: 1.87656,
      nF: 1.89822,
      ng: 1.9105,
    },
    {
      id: 3,
      name: "L13",
      label: "L13 — negative member of G1Fb doublet",
      type: "Plano-Concave Negative",
      nd: 1.68893,
      vd: 31.07,
      focalLengthMm: -25.1,
      glass: "S-TIM28 (OHARA)",
      role: "High-dispersion negative partner for the front achromatic doublet.",
      cemented: "C1",
      nC: 1.6825,
      nF: 1.70467,
      ng: 1.71797,
    },
    {
      id: 4,
      name: "L14",
      label: "L14 — biconcave double-asphere",
      type: "Biconcave Negative (2× Asph)",
      nd: 1.84887,
      vd: 40.12,
      focalLengthMm: -33.2,
      glass: "M-TAFD305 (Hoya catalog equivalent; patent code 849401, supplier unspecified)",
      apdNote: "Patent θgF = 0.57197; ΔPgF ≈ -0.00435; the authored patent value remains authoritative at g.",
      role: "Biconcave aspherical corrector at the front of G1R.",
      dPgF: -0.00435,
    },
    {
      id: 5,
      name: "L15",
      label: "L15 — positive member of G1R triplet",
      type: "Plano-Convex Positive",
      nd: 1.816,
      vd: 46.62,
      focalLengthMm: 13.4,
      glass: "S-LAH59 (OHARA)",
      role: "High-index lanthanum flint positive element in the G1R cemented triplet.",
      cemented: "C2",
      nC: 1.81075,
      nF: 1.82825,
      ng: 1.838,
    },
    {
      id: 6,
      name: "L16",
      label: "L16 — negative member of G1R triplet",
      type: "Biconcave Negative",
      nd: 1.68893,
      vd: 31.07,
      focalLengthMm: -15.5,
      glass: "S-TIM28 (OHARA)",
      role: "High-dispersion central negative member of the G1R triplet.",
      cemented: "C2",
      nC: 1.6825,
      nF: 1.70467,
      ng: 1.71797,
    },
    {
      id: 7,
      name: "L17",
      label: "L17 — rear positive member of G1R triplet",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 40.76,
      focalLengthMm: 17.0,
      glass: "S-LAH58 (OHARA)",
      role: "Rear positive converging element of the G1R triplet.",
      cemented: "C2",
      nC: 1.87656,
      nF: 1.89822,
      ng: 1.9105,
    },
    {
      id: 8,
      name: "L21",
      label: "L21 — moving focus asphere",
      type: "Biconcave Negative (2× Asph)",
      nd: 1.80312,
      vd: 40.54,
      focalLengthMm: -39.8,
      glass: "803405 - high-index lanthanum flint (likely PGM aspheric melt; no exact public catalog match)",
      apdNote: "Patent θgF = 0.56551; ΔPgF ≈ -0.01010; no exact public catalog match found.",
      role: "Single-element negative G2 focus group moving imageward for closer focus.",
      dPgF: -0.0101,
    },
    {
      id: 9,
      name: "L31",
      label: "L31 — negative member of G3 doublet",
      type: "Biconcave Negative",
      nd: 1.7847,
      vd: 26.29,
      focalLengthMm: -36.9,
      glass: "S-TIH23 (OHARA)",
      role: "Very high-dispersion negative element in the weak rear doublet.",
      cemented: "C3",
      nC: 1.77613,
      nF: 1.80597,
      ng: 1.82428,
    },
    {
      id: 10,
      name: "L32",
      label: "L32 — positive member of G3 doublet",
      type: "Biconvex Positive",
      nd: 1.804,
      vd: 46.58,
      focalLengthMm: 31.6,
      glass: "S-LAH65V (OHARA)",
      role: "High-index lanthanum flint positive element giving G3 weak net positive power.",
      cemented: "C3",
      nC: 1.79882,
      nF: 1.81608,
      ng: 1.82569,
    },
  ],

  surfaces: [
    { label: "1", R: 52.50599, d: 1.09, sd: 10.9, medium: 1 },
    { label: "2", R: 13.05602, d: 10.74, sd: 10.4 },
    { label: "3", R: 32.33553, d: 5.21, sd: 9.7, medium: 2 },
    { label: "4", R: -17.32, d: 0.89, sd: 8.8, medium: 3 },
    { label: "5", R: "flat", d: 3.73, sd: 8.6 },
    { label: "STO", R: "flat", d: 3.77 },
    {
      label: "7A",
      R: -36.88742,
      d: 1.3,
      sd: 7.2,
      medium: 4,
      asphere: {
        K: 0,
        A4: -1.1467085e-4,
        A6: 2.7115028e-5,
        A8: -2.7494956e-6,
        A10: 1.1322721e-7,
        A12: -1.0785306e-9,
        A14: -7.5189036e-11,
        A16: 2.9096315e-12,
        A18: -4.1411358e-14,
        A20: 2.1635158e-16,
        A3: 1.5073532e-4,
        A5: -2.5158022e-5,
        A7: -2.6530657e-6,
        A9: 6.4552685e-7,
        A11: -4.7857408e-8,
        A13: 1.8203001e-9,
        A15: -3.8314367e-11,
        A17: 4.2481861e-13,
        A19: -1.9323433e-15,
      },
    },
    {
      label: "8A",
      R: 120.80883,
      d: 0.42,
      sd: 7.13,
      asphere: {
        K: 0,
        A4: -9.1808037e-5,
        A6: 3.4413909e-5,
        A8: -2.5271341e-6,
        A10: 5.2583751e-8,
        A12: 2.89255e-9,
        A14: -2.0845725e-10,
        A16: 5.4161891e-12,
        A18: -6.6500124e-14,
        A20: 3.2167677e-16,
        A3: 2.5439114e-4,
        A5: 7.5153059e-6,
        A7: -9.349384e-6,
        A9: 1.2301067e-6,
        A11: -7.6395204e-8,
        A13: 2.6477596e-9,
        A15: -5.2489457e-11,
        A17: 5.5711588e-13,
        A19: -2.4586981e-15,
      },
    },
    { label: "9", R: "flat", d: 4.56, sd: 7.3, medium: 5 },
    { label: "10", R: -10.975, d: 0.91, sd: 8.1, medium: 6 },
    { label: "11", R: 446.78, d: 3.79, sd: 8.3, medium: 7 },
    { label: "12", R: -15.5086, sd: 8.6 },
    {
      label: "13A",
      R: -32.42595,
      d: 1.75,
      sd: 8.0,
      medium: 8,
      asphere: {
        K: 0,
        A4: 9.4330279e-5,
        A6: -1.6458052e-7,
        A8: -8.0154932e-10,
        A10: 3.6880972e-11,
        A12: 2.2470515e-13,
        A14: -1.766062e-14,
        A16: -1.8639544e-16,
        A18: 4.7797588e-18,
        A20: -9.3666797e-20,
        A3: 1.1475882e-4,
        A5: 4.0970098e-6,
        A7: -1.3961895e-8,
        A9: 1.6071861e-10,
        A11: 4.3306258e-12,
        A13: -3.4824709e-14,
        A15: -1.0771212e-15,
        A17: 2.8875371e-17,
        A19: 5.1689957e-19,
      },
    },
    {
      label: "14A",
      R: 2385.05256,
      sd: 7.9,
      asphere: {
        K: 0,
        A4: 1.4188125e-4,
        A6: -3.3414964e-7,
        A8: 2.9999049e-9,
        A10: 3.7798784e-11,
        A12: -9.2257398e-13,
        A14: 1.1944812e-14,
        A16: -1.4848757e-16,
        A18: 1.1218178e-17,
        A20: -1.2793914e-19,
        A3: 2.2255579e-5,
        A5: -5.2116815e-8,
        A7: -2.903835e-9,
        A9: 4.5010731e-10,
        A11: 5.316373e-12,
        A13: -2.5562964e-13,
        A15: -2.0402486e-15,
        A17: 2.8123105e-17,
        A19: 1.879516e-19,
      },
    },
    { label: "15", R: -205.25324, d: 1.1, sd: 8.8, medium: 9 },
    { label: "16", R: 33.79, d: 3.98, sd: 9.4, medium: 10 },
    { label: "17", R: -96.69231, d: 10.862, sd: 9.9 }, // patent gap to optical member PP
  ],

  focus: {
    closeFocusM: 0.22,
    keyframes: [0, 0.3666506780181183, 1],
    description:
      "Inner focus by G2 only. The patent beta=-0.041 row is stored exactly before the constrained production 0.22 m endpoint; G1 and G3 remain fixed.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 534.97,
        distanceReference: "first-surface",
        sourceMagnification: "0.041",
        source: "US 2017/0351051 A1, Example 1 (PDF p. 22): prints “β = −0.041” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription: it focuses the state on its image plane, where the paraxial magnification is 0.04076.",
      },
    ],
    // (moved from publishedStations) The intermediate focus row is source-tabulated; the close endpoint is reconstructed.
    published: [1],
  },

  gaps: {
    "12": { label: "DD[12]", values: [[2.312, 2.984, 4.586087444736031]] },
    "14A": { label: "DD[14]", values: [[5.764, 5.092, 3.489912555263969]] },
  },

  aperture: { nominalFNumber: 2.06, fStops: [2.06, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16, blades: 9 },

  /* ── Optical member PP (patent Table 1 surfaces 18–19): traced, not drawn ── */
  rearPlates: [
    {
      label: "PP",
      thicknessMm: 2.85,
      nd: 1.5168,
      vd: 64.2,
      glass: "N-BK7",
      dPgF: -0.00152,
      gapAfterMm: 1.0,
      source: "US 2017/0351051 A1, Example 1 Table 1 surfaces 18–19 (patent θgF 0.53430)",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent describes PP, a plane-parallel optical member between the lens and the image plane, as standing for camera-side cover glass and filters.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "G1F", fromSurface: "1", toSurface: "5" },
    { text: "G1R", fromSurface: "7A", toSurface: "12" },
    { text: "G2", fromSurface: "13A", toSurface: "14A" },
    { text: "G3", fromSurface: "15", toSurface: "17" },
  ],
  doublets: [
    { text: "C1", fromSurface: "3", toSurface: "5" },
    { text: "C2", fromSurface: "9", toSurface: "12" },
    { text: "C3", fromSurface: "15", toSurface: "17" },
  ],

  layout: { scFill: 0.55, yScFill: 0.72 },

  rays: { offAxisFieldFrac: 0.45 },
} satisfies LensDataV2Input;

export default LENS_DATA;
