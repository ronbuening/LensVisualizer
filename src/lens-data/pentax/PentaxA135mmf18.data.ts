import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           LENS DATA — smc PENTAX-A★ 135mm F1.8                    ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 4,447,137, Example 2 (Asahi / Yasunori Arai).    ║
 * ║  Large-aperture Ernostar-lineage long-focus lens for 135 format.  ║
 * ║  7 elements / 6 groups, all spherical.                            ║
 * ║  Focus: fixed rear element extension; L1-L6 move, L7 remains fixed.║
 * ║                                                                    ║
 * ║  NOTE ON TRANSCRIPTION:                                            ║
 * ║    Example 2 surface r4 uses d4 = 15.0 mm. The patent OCR can read ║
 * ║    this as 5.0 mm, but the patent image, the stated EFL, and       ║
 * ║    f1,2,3 = 0.476 f require 15.0 mm.                              ║
 * ║                                                                    ║
 * ║  NOTE ON FOCUS:                                                    ║
 * ║    The patent lists d11 = 20.42 mm at beta = -1/10. The production ║
 * ║    lens is specified at 1.2 m minimum focus, so the close-focus    ║
 * ║    slider extends d11 paraxially to 29.40349 mm to represent that  ║
 * ║    manufacturer close-focus distance while preserving fixed L7.    ║
 * ║                                                                    ║
 * ║  NOTE ON STOP AND SEMI-DIAMETERS:                                  ║
 * ║    The patent does not tabulate the aperture stop as a numbered      ║
 * ║    surface. Its r8/aperture concentricity condition points inside    ║
 * ║    L4, so it is not used as a literal iris plane. STO is placed in   ║
 * ║    the d7 air interval, 8.50 mm behind r7, clearing the rear-surface ║
 * ║    sag at the f/1.8 stop radius. Other semi-diameters are            ║
 * ║    conservative visualization estimates, not patent values.         ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "pentax-a-star-135mm-f18",
  maker: "Pentax",
  name: "PENTAX SMC A* 135mm f/1.8",
  subtitle: "US4447137 Example 2 — Asahi / Yasunori Arai",

  catalog: {
    lensMounts: ["pentax-k"],
    imageFormat: "135-full-frame",
    specs: ["7 elements / 6 groups", "f = 134.99 mm", "F/1.8", "2ω = 18°", "all-spherical", "fixed rear element focus"],
    elementCount: 7,
    groupCount: 6,
    focalLengthMm: { marketing: 135, design: 134.9875 },
    fNumber: { marketing: 1.8, design: 1.8 },
  },

  source: {
    patentNumber: "US 4,447,137",
    example: { label: "Example 2", id: "2" },
    patentYear: 1984,
    authors: ["Yasunori Arai"],
    assignees: ["Asahi Kogaku Kogyo Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.62041,
      vd: 60.3,
      focalLengthMm: 117.016,
      glass: "S-BSM16 (OHARA) / N-SK16 / BACD16 class",
      role: "Front positive collector; high-Abbe crown member of the front achromatic/Petzval pair.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.72342,
      vd: 37.9,
      focalLengthMm: -119.214,
      glass: "S-BAH28 (OHARA) / BAFD8 class",
      role: "Negative flint member of the cemented second component; paired with L3 across the hyperchromatic r4 interface.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.6968,
      vd: 55.5,
      focalLengthMm: 61.307,
      glass: "S-LAL14 (OHARA) / LAC14 class",
      role: "Positive lanthanum-crown member of the cemented second component; forms the patent's front positive material pair with L1.",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.6727,
      vd: 32.1,
      focalLengthMm: -48.525,
      glass: "S-TIM25 (OHARA) / N-SF5 / E-FD5 class",
      role: "Strong negative third component; balances the front positive components and controls higher-order aberrations with the following corrector.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Weak Positive Meniscus",
      nd: 1.70154,
      vd: 41.2,
      focalLengthMm: 752.357,
      glass: "S-BAH27 (OHARA) / BAFD7 class",
      role: "Very weak near-concentric fourth component; patent-defined higher-order spherical aberration and coma corrector.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.72,
      vd: 46.0,
      focalLengthMm: 195.68,
      glass: "K-LaFn11 (Sumita) / H-LaF72 class",
      role: "Positive fifth component with the larger curvature toward the object; patent-defined distortion-control element.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.7,
      vd: 48.1,
      focalLengthMm: 424.86,
      glass: "J-LAF01 (Hikari) / H-LaF51 class",
      role: "Fixed weak positive rear element; governs aberration stability during front-group extension focusing.",
    },
  ],

  // Inferred rims from US 4,447,137, PDF p. 4, Fig. 5 (2.354 px/mm at 870 px long side).
  surfaces: [
    { label: "1", R: 71.398, d: 12.9, sd: 39.5, medium: 1 },
    { label: "2", R: 4020.868, d: 0.1, sd: 39.5 },
    { label: "3", R: 52.33, d: 4.82, sd: 32.65, medium: 2 },
    { label: "4", R: 31.309, d: 15.0, sd: 28, medium: 3 },
    { label: "5", R: 94.161, d: 4.05, sd: 28 },
    { label: "6", R: 461.054, d: 8.17, sd: 28, medium: 4 },
    { label: "7", R: 30.267, d: 8.5, sd: 21.5 },
    { label: "STO", R: "flat", d: 25.88 },
    { label: "8", R: -41.362, d: 4.37, sd: 17.8, medium: 5 },
    { label: "9", R: -40.027, d: 6.87, sd: 17.8 },
    { label: "10", R: 71.985, d: 4.05, sd: 20, medium: 6 },
    { label: "11", R: 143.722, sd: 20 },
    { label: "12", R: 248.646, d: 4.0, sd: 20, medium: 7 },
    { label: "13", R: 1506.638, d: 40.754258341, sd: 20 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 40.754 mm air gap after surface 13 ends within 0.001 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 1.2,
    keyframes: [0, 0.7150276511555425, 1],
    description:
      "Fixed rear-element focus: the patent beta=-0.1 state is exact before the constrained 1.2 m endpoint; L1-L6 move together while L7 remains fixed.",
    // (moved from publishedStations) The intermediate focus row is source-tabulated; the close endpoint is reconstructed.
    published: [1],
  },

  gaps: { "11": { label: "D11", values: [[4.0, 20.42, 29.4034898751]] } },

  aperture: { nominalFNumber: 1.8, fStops: [1.8, 2, 2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 9 },

  groups: [
    { text: "Moving group (L1-L6)", fromSurface: "1", toSurface: "11" },
    { text: "Fixed rear (L7)", fromSurface: "12", toSurface: "13" },
  ],
  doublets: [{ text: "D1", fromSurface: "3", toSurface: "5" }],

  layout: { scFill: 0.74, yScFill: 0.72 },

  rays: { offAxisFieldFrac: 0.35 },
} satisfies LensDataV2Input;

export default LENS_DATA;
