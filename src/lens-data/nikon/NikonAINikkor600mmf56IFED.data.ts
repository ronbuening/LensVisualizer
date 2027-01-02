import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║      LENS DATA — NIKON AI NIKKOR 600mm f/5.6 IF-ED                ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: JP 1981-035116 Example 1, Nippon Kogaku K.K.          ║
 * ║  Production correlation: Nikon AI Nikkor 600mm f/5.6 IF-ED.       ║
 * ║  7 elements / 6 air-separated groups; all spherical.              ║
 * ║                                                                    ║
 * ║  SCALE: the patent is normalized to f=100. All dimensional        ║
 * ║  prescription values are scaled ×6 to the 600 mm production       ║
 * ║  model. There are no aspheric coefficients to transform.          ║
 * ║                                                                    ║
 * ║  SOURCE CORRECTION: Example 1 prints n7=1.57, νd=70.1. Literal    ║
 * ║  tracing gives EFL=91.198 and G3 EFL=36.481 patent units.          ║
 * ║  Independent full-system and isolated-G3 solves both require       ║
 * ║  n7≈1.52; this model therefore uses n7=1.52. The discrepancy       ║
 * ║  remains explicitly documented here rather than silently fixed.    ║
 * ║                                                                    ║
 * ║  FOCUS: CONSTRAINED_RECONSTRUCTION. The patent publishes a        ║
 * ║  1.334-unit imageward G2 movement with equal/opposite d6 and d11    ║
 * ║  changes. At 6× scale that published state is not the production   ║
 * ║  5.5 m endpoint, so 5.5 m is solved with the same one degree of     ║
 * ║  freedom and exact adjacent-gap conservation:                      ║
 * ║  G2 travel = 10.425804222 mm.                                     ║
 * ║                                                                    ║
 * ║  STOP: the patent does not publish an aperture-stop plane. A       ║
 * ║  fixed STO is inferred at the midpoint of the long d6 air space    ║
 * ║  shown in Fig. 1. The original 97.530 mm infinity gap is split     ║
 * ║  48.765 + 48.765 mm. The stop radius is derived from the design    ║
 * ║  f-number, F/5.6. The stop remains fixed; the movable G2 therefore ║
 * ║  changes STO→S7 and S11→S12.                                       ║
 * ║                                                                    ║
 * ║  SEMI-DIAMETERS: the patent does not tabulate clear apertures.     ║
 * ║  SDs are derived from full-field marginal/chief-ray envelopes at  ║
 * ║  infinity and at the reconstructed 5.5 m endpoint, then rounded    ║
 * ║  upward while keeping common physical element faces equal. The     ║
 * ║  116 mm front clear diameter remains below the manufacturer's      ║
 * ║  122 mm front attachment size.                                    ║
 * ║                                                                    ║
 * ║  SPECTRAL DATA: the patent publishes nd/νd only. nC, nF, ng, and  ║
 * ║  dPgF are intentionally omitted rather than synthesized. Qualified ║
 * ║  catalog-equivalent curves are proxies, not production identities. ║
 * ║                                                                    ║
 * ║  Excluded: filters, protective plates, dummy planes, and           ║
 * ║  mechanical parts.                                                 ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 *
 * Manufacturer references used only for product identity/marketing/mechanics:
 * - Nikon, NIKKOR — The Thousand and One Nights No.66:
 *   https://imaging.nikon.com/imaging/information/story/0066/
 * - Nikon Camera Chronicle, AI system / F-mount compatibility:
 *   https://imaging.nikon.com/imaging/information/chronicle/history-f3/index.html
 * - Nikon Nikkor 600mm f/5.6 IF-ED brochure scan (manufacturer-authored):
 *   https://www.pacificrimcamera.com/rl/00594/00594.pdf
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "nikon-ai-nikkor-600mm-f56-if-ed",
  maker: "Nikon",
  name: "NIKON AI NIKKOR 600mm f/5.6 IF-ED",
  subtitle: "JP 1981-035116 Example 1 — Nippon Kogaku K.K. / Nakamura & Arashida",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    acceptsTeleconverters: true,
    specs: ["7 ELEMENTS / 6 GROUPS", "600mm f/5.6", "4°10′", "INTERNAL FOCUS", "5.5 m MFD"],
    elementCount: 7,
    groupCount: 6,
    focalLengthMm: { marketing: 600, design: 599.981160791 },
    fNumber: { marketing: 5.6, design: 5.6 },
  },

  source: {
    patentNumber: "JP 1981-035116 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 1981,
    authors: ["Soichi Nakamura", "Kazuo Arashida"],
    assignees: ["Nippon Kogaku K.K."],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "L1 — ED",
      type: "Biconvex Positive",
      nd: 1.50032,
      vd: 81.9,
      focalLengthMm: 253.734049056,
      glass: "J-FKH1 approximate spectral proxy (patent 500819; catalog Δnd≈−0.0025; production supplier unspecified)",
      apd: "inferred",
      apdNote:
        "ED-position assignment inferred from Nikon's product designation and the two identical 1.50032/81.9 front elements; the patent publishes nd/νd only.",
      role: "Front positive collector; one of the two equal high-Abbe front elements.",
      diagramLabel: "L1",
    },
    {
      id: 2,
      name: "L2",
      label: "L2 — ED",
      type: "Biconvex Positive",
      nd: 1.50032,
      vd: 81.9,
      focalLengthMm: 253.426115406,
      glass: "J-FKH1 approximate spectral proxy (patent 500819; catalog Δnd≈−0.0025; production supplier unspecified)",
      apd: "inferred",
      apdNote:
        "ED-position assignment inferred from Nikon's product designation and the two identical 1.50032/81.9 front elements; the patent publishes nd/νd only.",
      role: "Second front positive collector; paired with L1 in the positive first functional group.",
      diagramLabel: "L2",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.7495,
      vd: 35,
      focalLengthMm: -265.549196172,
      glass: "H-LaF4 catalog equivalent (patent 750350; production supplier unspecified)",
      role: "Negative member completing the positive first functional group.",
      diagramLabel: "L3",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.69895,
      vd: 30,
      focalLengthMm: 168.43272897,
      glass: "SF15 catalog equivalent (patent 699300; production supplier unspecified)",
      role: "Front member of the cemented pair inside the movable negative focusing group.",
      diagramLabel: "L4",
      cemented: "D1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.5168,
      vd: 64.2,
      focalLengthMm: -119.42285007,
      glass: "H-K9L catalog equivalent (patent 517642; production supplier unspecified)",
      role: "Negative rear member of the cemented pair in the movable focusing group.",
      diagramLabel: "L5",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.6968,
      vd: 55.6,
      focalLengthMm: -120.601276704,
      glass: "K-LaK14 catalog equivalent (patent 697556; production supplier unspecified)",
      role: "Rear negative element of the movable second functional group.",
      diagramLabel: "L6",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.52,
      vd: 70.1,
      focalLengthMm: 240.004334622,
      glass: "J-PKH1 catalog equivalent (corrected patent nd≈1.52, vd=70.1; production supplier unspecified)",
      role: "Fixed positive third functional group; model uses corrected nd=1.52 (patent prints 1.57).",
      diagramLabel: "L7",
    },
  ],

  /* ── Surface prescription ── */
  surfaces: [
    { label: "1", R: 179.268, d: 14.502, sd: 58, medium: 1 },
    { label: "2", R: -423.24, d: 0.3, sd: 58 },
    { label: "3", R: 171.252, d: 14.1, sd: 56, medium: 2 },
    { label: "4", R: -475.002, d: 3.102, sd: 56 },
    { label: "5", R: -360, d: 4.998, sd: 50.5, medium: 3 },
    { label: "6", R: 447.762, d: 48.765, sd: 50.5 },
    // STO position is a modeling inference: midpoint of the patent's d6 air gap at infinity.
    { label: "STO", R: "flat" },
    { label: "7", R: -171.468, d: 6.498, sd: 26.5, medium: 4 },
    // Cemented L4→L5 interface: downstream element L5 owns elemId 5 and nd 1.5168.
    { label: "8", R: -70.89, d: 2.298, sd: 26.5, medium: 5 },
    { label: "9", R: 482.268, d: 4.002, sd: 26.5 },
    { label: "10", R: -390, d: 3, sd: 25.5, medium: 6 },
    { label: "11", R: 107.454, sd: 25.5 },
    // L7 source correction: patent prints nd=1.57; verified model uses nd=1.52.
    { label: "12", R: -405, d: 4.5, sd: 27, medium: 7 },
    { label: "13", R: -95.766, d: 240.903360997, sd: 27 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 240.903 mm air gap after surface 13 ends within 0.001 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 5.5,
    /* ── Focus model ── */
    keyframes: [0, 0.7891907622974426, 1],
    description:
      "Functional G2 (L4–L6) translates imageward. The patent finite-focus row and constrained 5.5 m product endpoint are exact keyframes, and the adjacent d6/d11 total is conserved. Because the inferred aperture stop is fixed at the midpoint of d6, focus variation is stored on STO→S7 and S11→S12.",
    // (moved from publishedStations) The intermediate focus row is source-tabulated; the close endpoint is reconstructed.
    published: [1],
  },

  gaps: {
    // Original patent d6 = S6→STO + STO→S7. STO is fixed; G2 moves imageward (rearward).
    STO: { label: "D6 (IF front gap)", values: [[48.765, 56.769, 59.190804222]] },
    "11": { label: "D11 (IF rear gap)", values: [[17.778, 9.774, 7.352195778]] },
  },

  aperture: { nominalFNumber: 5.6, fStops: [5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 9 },

  groups: [
    { text: "G1 (+)", fromSurface: "1", toSurface: "6" },
    { text: "G2 FOCUS (−)", fromSurface: "7", toSurface: "11" },
    { text: "G3 (+)", fromSurface: "12", toSurface: "13" },
  ],
  doublets: [{ text: "L4+L5", fromSurface: "7", toSurface: "9" }],

  layout: { yScFill: 0.35 },
} satisfies LensDataV2Input;

export default LENS_DATA;
