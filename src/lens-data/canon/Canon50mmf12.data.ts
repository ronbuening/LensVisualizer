import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║                 LENS DATA — CANON 50mm f/1.2                              ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 2,836,102, Example 2 (Hiroshi Ito / Canon Camera         ║
 * ║  Company, Inc.). Modified high-aperture double-Gauss.                     ║
 * ║  7 elements / 5 groups, all spherical.                                    ║
 * ║  Focus: unit focus; the complete objective translates.                    ║
 * ║                                                                            ║
 * ║  SCALING:                                                                  ║
 * ║    The patent prescription is normalized to f = 100. All radii, axial     ║
 * ║    distances, BFDs, focal lengths, and inferred semi-diameters are scaled ║
 * ║    ×0.5 for the marketed 50 mm lens. The rounded patent table computes    ║
 * ║    EFL = 50.512979 mm after this nominal scaling.                          ║
 * ║                                                                            ║
 * ║  PATENT TYPOGRAPHY:                                                        ║
 * ║    The principal Example 2 table gives n7 = 1.6935. Claim 4 prints        ║
 * ║    n7 = 1.6435, which violates Claim 2 and shifts the computed EFL to      ║
 * ║    52.344779 mm after scaling. The principal-table value is used.         ║
 * ║                                                                            ║
 * ║  SPECTRAL REFERENCE AND GLASS LABELS:                                      ║
 * ║    The patent calls the reference the D-line and tabulates only rounded   ║
 * ║    index/Abbe pairs. Exact or near-exact catalog coordinate equivalents   ║
 * ║    provide dispersion for L2-L5; the non-unique 694535 glass in L1/L6/L7  ║
 * ║    remains unmatched. No original 1955 melt or vendor is asserted.        ║
 * ║                                                                            ║
 * ║  APERTURE STOP:                                                            ║
 * ║    The patent locates D within the r7-r8 air gap but does not publish its ║
 * ║    exact station or diameter. At the required f/1.2 rim, the stop plane   ║
 * ║    is centered between the opposing spherical profiles: 6.455948 mm      ║
 * ║    after r7 and 4.199052 mm before r8. The stop radius is derived from    ║
 * ║    the design f-number, giving an entrance-pupil diameter of 42.094150 mm ║
 * ║    at EFL = 50.512979 mm.                                                 ║
 * ║                                                                            ║
 * ║  SEMI-DIAMETERS:                                                           ║
 * ║    The patent supplies none. Values are inferred from the f/1.2 marginal  ║
 * ║    ray, the patent cross-section, and the production lens's 55 mm filter  ║
 * ║    thread. They retain at least 0.50 mm axial thickness over each shared  ║
 * ║    clear band, keep element SD ratios ≤ 1.25 and sd/|R| < 0.90, and       ║
 * ║    satisfy the signed 90% cross-gap sag-intrusion limit.                   ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "canon-50f12-1956",
  maker: "Canon",
  name: "CANON 50mm f/1.2",
  subtitle: "US 2,836,102 Example 2 — Hiroshi Ito / Canon Camera Co., Inc.",

  catalog: {
    lensMounts: ["leica-ltm"],
    imageFormat: "135-full-frame",
    specs: ["7 ELEMENTS / 5 GROUPS", "50 mm (DESIGN 50.513 mm)", "F/1.2", "2ω = 40°", "ALL-SPHERICAL"],
    elementCount: 7,
    groupCount: 5,
    focalLengthMm: { marketing: 50, design: 50.512979 },
    fNumber: { marketing: 1.2, design: 1.2 },
  },

  source: {
    patentNumber: "US 2,836,102",
    example: { label: "Example 2", id: "2" },
    patentYear: 1958,
    authors: ["Hiroshi Ito"],
    assignees: ["Canon Camera Co., Inc."],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.6935,
      vd: 53.5,
      focalLengthMm: 105.644794,
      glass: "LAC13 (HOYA) class (694535 lanthanum crown; nd-exact, Δνd −0.16; H-LaK6A / S-LAL13 share the coordinate)",
      apd: false,
      role: "First half of the split positive front collector; convex toward the object.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.7173,
      vd: 47.9,
      focalLengthMm: 105.814527,
      glass: "S-LAM3 (OHARA; 717479 coordinate equivalent, original Canon melt not identified)",
      apd: false,
      role: "Second half of the split front collector; nearly equal standalone power to L1.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.6385,
      vd: 55.5,
      focalLengthMm: 35.202908,
      glass: "K-SK18 (Sumita; 639555 exact coordinate equivalent, original Canon melt not identified)",
      apd: false,
      role: "Positive crown component of the front cemented negative meniscus.",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.7174,
      vd: 29.5,
      focalLengthMm: -17.529482,
      glass: "S-TIH1 (OHARA; 717295 coordinate equivalent, original Canon melt not identified)",
      apd: false,
      role: "High-dispersion negative partner; the L3-L4 cemented net is negative.",
      cemented: "D1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.5174,
      vd: 52.5,
      focalLengthMm: -26.478792,
      glass: "S-NSL36 (OHARA; 517524 close coordinate equivalent to patent 517525, original Canon melt not identified)",
      apd: false,
      role: "Negative front element of the rear cemented meniscus.",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.6935,
      vd: 53.5,
      focalLengthMm: 27.893319,
      glass: "LAC13 (HOYA) class (694535 lanthanum crown; nd-exact, Δνd −0.16; H-LaK6A / S-LAL13 share the coordinate)",
      apd: false,
      role: "Positive partner of L5; the cemented L5-L6 net is only weakly positive.",
      cemented: "D2",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.6935,
      vd: 53.5,
      focalLengthMm: 45.227211,
      glass: "LAC13 (HOYA) class (694535 lanthanum crown; nd-exact, Δνd −0.16; H-LaK6A / S-LAL13 share the coordinate)",
      apd: false,
      role: "Rear positive singlet and final converging component.",
    },
  ],

  /* ── Surface prescription, object to image ── */
  surfaces: [
    { label: "1", R: 47.0, d: 4.5, sd: 23.2, medium: 1 },
    { label: "2", R: 125.965, d: 0.105, sd: 23.0 },
    { label: "3", R: 34.495, d: 4.0, sd: 21.3, medium: 2 },
    { label: "4", R: 60.17, d: 0.48, sd: 21.0 },
    { label: "5", R: 25.48, d: 10.24, sd: 19.0, medium: 3 },
    { label: "6", R: -160.85, d: 2.195, sd: 15.25, medium: 4 },
    { label: "7", R: 13.72, d: 6.455948, sd: 11.5 },
    { label: "STO", R: "flat", d: 4.199052 },
    { label: "8", R: -21.51, d: 1.065, sd: 11.5, medium: 5 },
    { label: "9", R: 38.37, d: 6.2, sd: 13.0, medium: 6 },
    { label: "10", R: -36.43, d: 1.065, sd: 13.7 },
    { label: "11", R: 90.79, d: 3.585, sd: 13.7, medium: 7 },
    { label: "12", R: -47.145, sd: 13.7 },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1.0,
    description: "Unit focusing: the complete objective translates; the model varies only the rear BFD.",
  },

  /* (moved from var) Unit focus is represented optically by increasing the rear BFD. */
  gaps: { "12": { label: "BF", values: [[21.072291, 23.878321]] } },

  aperture: { nominalFNumber: 1.2, fStops: [1.2, 1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 11 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "2" },
    { text: "G2", fromSurface: "3", toSurface: "4" },
    { text: "G3", fromSurface: "5", toSurface: "7" },
    { text: "G4", fromSurface: "8", toSurface: "10" },
    { text: "G5", fromSurface: "11", toSurface: "12" },
  ],
  doublets: [
    { text: "D1", fromSurface: "5", toSurface: "7" },
    { text: "D2", fromSurface: "8", toSurface: "10" },
  ],

  layout: { yScFill: 0.72 },
} satisfies LensDataV2Input;

export default LENS_DATA;
