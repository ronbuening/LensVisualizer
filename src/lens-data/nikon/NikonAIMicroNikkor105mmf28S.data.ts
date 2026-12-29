import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — NIKON AI MICRO-NIKKOR 105mm f/2.8 S                    ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 4,392,724, Example 1, Yoshinari Hamanishi /       ║
 * ║  Nippon Kogaku K.K.                                                ║
 * ║                                                                    ║
 * ║  Patent prescription: f = 105 mm, F/2.8, 2ω = 23.25°,              ║
 * ║  β = -0.5 at close focus.                                          ║
 * ║  Production identification: NIKON AI MICRO-NIKKOR 105mm f/2.8 S.    ║
 * ║                                                                    ║
 * ║  10 elements / 9 air-separated groups, all spherical.              ║
 * ║  Focus: CRC-style floating focus; G1 and G2 move objectward        ║
 * ║  relative to the fixed rear divergent group G3 while D6 and D11    ║
 * ║  increase. The diaphragm is carried with G2.                       ║
 * ║                                                                    ║
 * ║  NOTE ON SCALING:                                                   ║
 * ║    None. Patent Example 1 is already given at f = 105 mm.          ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    The patent does not list clear apertures. Semi-diameters here   ║
 * ║    are estimated from the f/2.8 entrance pupil, 135-format field    ║
 * ║    coverage, Fig. 1 relative element sizes, production 52 mm       ║
 * ║    filter constraint, minimum edge thickness, sd/|R|, and signed   ║
 * ║    cross-gap sag clearance.                                        ║
 * ║                                                                    ║
 * Current coefficient curves cover 10/10 physical glasses; L31/L33 use loose FF5 spectral proxies.
 * Source Table 1 supplies only n/ν, with no printed wavelength or spectral anchors.
 * Catalog names are qualified proxies, not production supplier or melt identities.
 * Fig. 1 PDF p.2 at600dpi supports inferred concave lands S6/S7; see audit for q/beam checks.
 *
 * ║  IMPORTANT: This file describes only the optical design. It omits   ║
 * ║  filters, mechanical parts, and sensor cover glass.                 ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-ai-micro-nikkor-105mm-f28s",
  maker: "Nikon",
  name: "NIKON AI MICRO-NIKKOR 105mm f/2.8 S",
  subtitle: "US 4,392,724 Example 1 — Hamanishi / Nippon Kogaku",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "10 elements / 9 groups",
      "f = 105.003 mm",
      "F/2.8",
      "2ω = 23.25°",
      "All-spherical",
      "CRC floating focus to 1:2",
    ],
    elementCount: 10,
    groupCount: 9,
    focalLengthMm: { marketing: 105, design: 105.003 },
    fNumber: { marketing: 2.8, design: 2.8 },
  },

  source: {
    patentNumber: "US 4,392,724",
    example: { label: "Example 1", id: "1" },
    patentYear: 1983,
    authors: ["Yoshinari Hamanishi"],
    assignees: ["Nippon Kogaku K.K."],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "L11 front positive collector",
      type: "Biconvex Positive",
      nd: 1.77279,
      vd: 49.4,
      focalLengthMm: 90.15,
      glass: "TAF1 / TAF105 class (HOYA, 773/496)",
      role: "High-index front positive collector; near plano-convex bend set by patent q1 condition.",
    },
    {
      id: 2,
      name: "L12",
      label: "L12 positive meniscus",
      type: "Positive Meniscus",
      nd: 1.717,
      vd: 48.1,
      focalLengthMm: 76.62,
      glass: "LAF3 class (HOYA, 717/480; S-LAM3 equivalent)",
      role: "Second positive component in G1, convex to the object side.",
    },
    {
      id: 3,
      name: "L13",
      label: "L13 negative meniscus",
      type: "Negative Meniscus",
      nd: 1.7495,
      vd: 35.2,
      focalLengthMm: -44.33,
      glass: "E-LAF7 / S-LAM7 class (750/350-353)",
      role: "Achromatizing negative meniscus in the first group.",
    },
    {
      id: 4,
      name: "L21a",
      label: "L21a cemented flint",
      type: "Biconcave Negative",
      nd: 1.68893,
      vd: 31.1,
      focalLengthMm: -40.91,
      glass: "E-FD8 / S-TIM28 class (689/311-313)",
      role: "Front flint member of the weakly negative G2 cemented meniscus.",
      cemented: "L21",
    },
    {
      id: 5,
      name: "L21b",
      label: "L21b cemented crown",
      type: "Biconvex Positive",
      nd: 1.7335,
      vd: 51.1,
      focalLengthMm: 50.87,
      glass: "TAC4 catalog proxy (HOYA, 734/511; nonidentical source index)",
      role: "Rear lanthanum-crown member of the G2 cemented meniscus.",
      cemented: "L21",
    },
    {
      id: 6,
      name: "L22",
      label: "L22 rear positive singlet",
      type: "Biconvex Positive",
      nd: 1.6935,
      vd: 53.8,
      focalLengthMm: 83.04,
      glass: "LAC13 class (HOYA, 694/533; patent νd = 53.8)",
      role: "Main positive power element of G2, immediately behind the diaphragm.",
    },
    {
      id: 7,
      name: "L31",
      label: "L31 G3 positive meniscus",
      type: "Positive Meniscus",
      nd: 1.59507,
      vd: 35.5,
      focalLengthMm: 130.32,
      glass: "FF5 loose spectral proxy (HOYA; catalog 1.59270/35.45 versus source 1.59507/35.5; supplier unspecified)",
      role: "Positive entry element of the divergent rear group.",
    },
    {
      id: 8,
      name: "L32",
      label: "L32 main rear diverger",
      type: "Biconcave Negative",
      nd: 1.79668,
      vd: 45.5,
      focalLengthMm: -43.97,
      glass: "J-LASF017 catalog proxy (HIKARI, 795/453; source 1.79668/45.5)",
      role: "Strong negative element carrying most of the rear group's divergent power.",
    },
    {
      id: 9,
      name: "L33",
      label: "L33 G3 positive reconverger",
      type: "Biconvex Positive",
      nd: 1.59507,
      vd: 35.5,
      focalLengthMm: 61.57,
      glass: "FF5 loose spectral proxy (HOYA; catalog 1.59270/35.45 versus source 1.59507/35.5; supplier unspecified)",
      role: "Positive element that balances the L32 divergence and assists field correction.",
    },
    {
      id: 10,
      name: "L34",
      label: "L34 final negative meniscus",
      type: "Negative Meniscus",
      nd: 1.80454,
      vd: 39.6,
      focalLengthMm: -97.92,
      glass: "NBFD3 class (HOYA, 805/396)",
      role: "Final high-index negative meniscus in the fixed rear group.",
    },
  ],

  surfaces: [
    { label: "1", R: 74.5, d: 5, sd: 25.2, medium: 1 },
    { label: "2", R: -1042.7, d: 0.15, sd: 24.7 },
    { label: "3", R: 29, d: 5, sd: 20, medium: 2 },
    { label: "4", R: 57, d: 2, sd: 20 },
    { label: "5", R: 91.28, d: 2, sd: 20, medium: 3 },
    { label: "6", R: 24.131, sd: 20, rimCutDepthMm: 7.50 },
    { label: "7", R: -31.19, d: 2, sd: 16, rimCutDepthMm: 3.72, medium: 4 },
    { label: "8", R: 300, d: 10.5, sd: 16, medium: 5 },
    { label: "9", R: -41.983, d: 1.5, sd: 16 },
    { label: "STO", R: "flat", d: 1.5 },
    { label: "10", R: 310.3, d: 5, sd: 15.8, medium: 6 },
    { label: "11", R: -70.248, sd: 15.8 },
    { label: "12", R: -191.637, d: 4, sd: 16, medium: 7 },
    { label: "13", R: -55.637, d: 2, sd: 16 },
    { label: "14", R: -114.216, d: 1.8, sd: 15.5, medium: 8 },
    { label: "15", R: 50.88, d: 1.8, sd: 15.5 },
    { label: "16", R: 45.69, d: 6, sd: 16, medium: 9 },
    { label: "17", R: -175.85, d: 4.6, sd: 16 },
    { label: "18", R: -38.545, d: 2, sd: 16.2, medium: 10 },
    { label: "19", R: -77.213, d: 43.1068, sd: 16.2 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 43.107 mm air gap after surface 19 ends within 0.001 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 0.41,
    description:
      "CRC floating focus: G1 and G2 move objectward relative to the fixed rear divergent group G3 while D6 and D11 increase; the diaphragm moves with G2.",
    // (moved from publishedStations) The close-focus row is source-tabulated.
    published: [1],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 254.9907,
        distanceReference: "first-surface",
        source:
          "US 4,392,724, Example 1, Table 1 (First Embodiment), d0 header and finite d6/d11 endpoints, PDF p.21: d0 = ∞ ~ 254.9907; authored gaps D6 G1–G2=20.68200, D11 G2–G3=34.36660 mm. Distance reference identified by the conjugate audit (referenceBasis: audit-resolved); the patent does not define the datum.",
      },
    ],
  },

  gaps: {
    "6": { label: "D6 G1–G2", values: [[13.9866, 20.682]] },
    "11": { label: "D11 G2–G3", values: [[8.1258, 34.3666]] },
  },

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32, blades: 9 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "6" },
    { text: "G2", fromSurface: "7", toSurface: "11" },
    { text: "G3", fromSurface: "12", toSurface: "19" },
  ],
  doublets: [{ text: "L21", fromSurface: "7", toSurface: "9" }],

  layout: { scFill: 0.58, yScFill: 0.58 },
} satisfies LensDataV2Input;

export default LENS_DATA;
