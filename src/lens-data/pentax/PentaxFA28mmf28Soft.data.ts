import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           LENS DATA — PENTAX SMC FA 28mm f/2.8 Soft          ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 5,822,132 Example 1 (Asahi Optical / Hirakawa).    ║
 * ║  Retrofocus wide-angle soft-focus prime: negative front group,      ║
 * ║  positive rear group, and an aperture stop inside the rear group.   ║
 * ║  5 elements / 5 groups, all spherical.                              ║
 * ║                                                                    ║
 * ║  Scaling: patent normalized at f = 100.00; all radii and axial      ║
 * ║  spacings scaled ×0.28 for the 28 mm production lens.               ║
 * ║                                                                    ║
 * ║  Stop: patent drawing places S in the air gap between r6 and r7     ║
 * ║  but Table 1 does not split d6. The data file splits d6 = 18.08     ║
 * ║  normalized as 14.00 + 4.08 before scaling. This preserves the      ║
 * ║  published optical prescription; only pupil placement/rendering is  ║
 * ║  affected.                                                          ║
 * ║                                                                    ║
 * ║  Semi-diameters: not published in the patent. Values were estimated ║
 * ║  from paraxial marginal/chief-ray clearance, the patent figures,    ║
 * ║  49 mm filter envelope, and renderer constraints: sd/|R| < 0.90,    ║
 * ║  element front/rear SD ratio ≤ 1.25, positive edge thickness, and   ║
 * ║  cross-gap sag intrusion ≤ 90% of the air gap.                      ║
 * ║  Surfaces 1-3 were raised to pass the traced chief ray to the       ║
 * ║  21.65 mm full-frame corner, just past the patent's Y = 21.21 mm    ║
 * ║  (2026-09-24 field-coverage audit).                                 ║
 * ║                                                                    ║
 * ║  Focus: the patent publishes only infinity focus. The production    ║
 * ║  0.25 m / 0.18× close-focus specification is modeled as unit focus  ║
 * ║  by increasing the final back-focus gap by m × f ≈ 5.04 mm.         ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "pentax-fa-28mm-f28-soft",
  maker: "Pentax",
  name: "PENTAX SMC FA 28mm f/2.8 Soft",
  subtitle: "US 5,822,132 Example 1 — Asahi Optical / Hirakawa",

  catalog: {
    lensMounts: ["pentax-k"],
    imageFormat: "135-full-frame",
    specs: [
      "5 elements / 5 groups",
      "f = 28 mm",
      "F/2.8 nominal; patent F.No. 1:2.9",
      "2ω = 75° production; 75.8° patent",
      "All-spherical soft-focus retrofocus",
    ],
    elementCount: 5,
    groupCount: 5,
    focalLengthMm: { marketing: 28, design: 28.0006 },
    fNumber: { marketing: 2.8, design: 2.9 },
  },

  source: {
    patentNumber: "US 5,822,132",
    example: { label: "Embodiment 1", id: "1" },
    patentYear: 1998,
    authors: ["Jun Hirakawa"],
    assignees: ["Asahi Kogaku Kogyo Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "E1",
      label: "Element 1",
      type: "Weak Biconvex Positive",
      nd: 1.58913,
      vd: 61.2,
      focalLengthMm: 339.34,
      glass: "N-SK5 / BACD5 class",
      role: "Very weak positive entrance element ahead of the front negative meniscus.",
    },
    {
      id: 2,
      name: "E2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.62041,
      vd: 60.3,
      focalLengthMm: -29.34,
      glass: "N-SK16 / S-BSM16 class",
      role: "Front-group negative meniscus, convex to object; primary retrofocus negative power.",
    },
    {
      id: 3,
      name: "E3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.7725,
      vd: 49.6,
      focalLengthMm: 21.85,
      glass: "S-LAH66 / N-LAF34 / TAF1 class",
      role: "Strong rear-group collector and main spherical-aberration generating positive element.",
    },
    {
      id: 4,
      name: "E4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.7847,
      vd: 26.2,
      focalLengthMm: -17.74,
      glass: "J-SFS3 / SF56A class dense flint",
      role: "High-dispersion negative element behind the stop; chromatic balancing partner for the rear positives.",
    },
    {
      id: 5,
      name: "E5",
      label: "Element 5",
      type: "Near-Plano-Convex Positive",
      nd: 1.7725,
      vd: 49.6,
      focalLengthMm: 21.5,
      glass: "S-LAH66 / N-LAF34 / TAF1 class",
      role: "Rear positive lens completing the positive rear group.",
    },
  ],

  // Fig. 1 (480 px page), L2 rear cap/blank about 61/80 px. Limit the land to the existing S3 rim.
  surfaces: [
    { label: "1", R: 378.28, d: 2.9204, sd: 17.1, medium: 1 },
    { label: "2", R: -422.7832, d: 0.098, sd: 16.1 },
    { label: "3", R: 63.112, d: 2.3352, sd: 14.3, medium: 2 },
    { label: "4", R: 13.9272, d: 19.474, sd: 12.4, rimExtensionSd: 14.3 },
    { label: "5", R: 23.5956, d: 10.7044, sd: 12.0, medium: 3 },
    { label: "6", R: -47.5944, d: 3.92, sd: 10.0 },
    { label: "STO", R: "flat", d: 1.1424 },
    { label: "7", R: -23.688, d: 1.946, sd: 7.2, medium: 4 },
    { label: "8", R: 34.9692, d: 0.6412, sd: 6.9 },
    { label: "9", R: 192.234, d: 3.1192, sd: 7.3, medium: 5 },
    { label: "10", R: -18.0516, sd: 9.1 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 35.630 mm air gap after surface 10 ends within 0.008 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 0.25,
    description:
      "Patent publishes infinity only. Close focus is modeled as inferred unit focus: final back-focus gap increases by about 5.04 mm from the Ricoh 0.18× maximum-magnification specification.",
  },

  gaps: { "10": { label: "BF", values: [[35.63, 40.67]] } },

  aperture: { nominalFNumber: 2.9, fStops: [2.9, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 8 },

  groups: [
    { text: "GF", fromSurface: "1", toSurface: "4" },
    { text: "GR", fromSurface: "5", toSurface: "10" },
  ],
  doublets: [],

  layout: { scFill: 0.54, yScFill: 0.44 },
} satisfies LensDataV2Input;

export default LENS_DATA;
