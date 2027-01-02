import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — VIVITAR SERIES 1 135mm f/2.3 AUTO TELEPHOTO        ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Patent source: GB 1,408,910, Table II / Figure 3                 ║
 * ║  (Ponder & Best, Inc.; Ellis I. Betensky).                         ║
 * ║  Production cross-checks: Vivitar owner's manual (4/73) and       ║
 * ║  Ponder & Best Series 1 specification sheet (September 1974).      ║
 * ║                                                                    ║
 * ║  Six air-spaced spherical elements in six groups.                  ║
 * ║  Focus: L1-L5 translate objectward; L6 remains fixed to the film. ║
 * ║                                                                    ║
 * ║  UNSCALED PRESCRIPTION: every R and d below retains the Table II  ║
 * ║  value. The patent computes to f = 135.2107 mm, a +0.156%         ║
 * ║  difference from the marketed 135 mm designation.                  ║
 * ║                                                                    ║
 * ║  STOP MODEL: the patent locates the stop in the 19.22 mm R6-R7     ║
 * ║  airspace but does not give its exact station. It is placed at the ║
 * ║  midpoint (9.61 + 9.61 mm), consistent with Figure 3. The stop     ║
 * ║  radius is derived from the design f-number, f/2.3 at infinity.    ║
 * ║                                                                    ║
 * ║  CLOSE-FOCUS MODEL: the patent publishes d10 = 0.87-10.40 mm.    ║
 * ║  Vivitar specifies 3 ft (.9 m) from the film plane. The metric     ║
 * ║  endpoint is modeled by extending the same unscaled prescription   ║
 * ║  to d10 = 21.081081 mm. This is an explicit extrapolation beyond  ║
 * ║  the patent's worked focus range, not a second prescription.       ║
 * ║                                                                    ║
 * Fresh source review, 2026-10-30: Figure 3 (PDF 10), Table II (PDF 3-4),
 * repeated claim 9 (PDF 7). S1/S2 caps grow to 30 mm, S11/S12 to 16.2 mm.
 * S6 has a source-supported 5.1 mm end cut: clear 18.23538 / outer 23.4 mm.
 * Full S5 height 23.4 mm fails the preceding gap; retain its 20.3 mm cap.
 * Six source Nd/Vd pairs unchanged, no additional indices or partial ratios.
 * Six qualified coefficient curves are available, five strict; N-SSK2 remains
 * a loose spectral proxy. L4 now names the actual resolver's legacy SF2 curve.
 * No production identity, R/d, focus, aperture, stop or tolerance change.
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "vivitar-series-1-135mm-f2-3",
  maker: "Vivitar",
  name: "VIVITAR SERIES 1 135mm f/2.3 AUTO TELEPHOTO",
  subtitle: "GB 1,408,910 TABLE II / FIGURE 3 — ELLIS I. BETENSKY",

  catalog: {
    lensMounts: ["canon-fd", "nikon-f", "minolta-sr", "olympus-om"],
    imageFormat: "135-full-frame",
    specs: ["6 ELEMENTS / 6 GROUPS", "f = 135.21 mm", "f/2.3", "2ω = 18.18°", "FIXED REAR COMPENSATOR"],
    elementCount: 6,
    groupCount: 6,
    focalLengthMm: { marketing: 135, design: 135.2107 },
    fNumber: { marketing: 2.3, design: 2.3 },
  },

  source: {
    patentNumber: "GB 1,408,910",
    example: { label: "Table II", id: "2" },
    patentYear: 1975,
    authors: ["Ellis I. Betensky"],
    assignees: ["Ponder & Best, Inc."],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive (near plano-convex)",
      nd: 1.6228,
      vd: 56.9,
      focalLengthMm: 72.4718,
      glass: "S-BSM10 class (OHARA; patent 623/569)",
      role: "Strong front positive collector; R2 is nearly plane.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.5168,
      vd: 64.2,
      focalLengthMm: 189.917,
      glass: "N-BK7 (SCHOTT; BK7-class equivalent)",
      role: "Weak positive crown following L1; the L1-L2 pair has f = 52.1545 mm in air.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.80518,
      vd: 25.5,
      focalLengthMm: -34.8479,
      glass: "SF6 class (SCHOTT legacy; patent 805/255)",
      role: "Strong dense-flint negative member ahead of the aperture stop.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.64769,
      vd: 33.8,
      focalLengthMm: 47.5813,
      glass: "SF2 (SCHOTT legacy catalog-equivalent; production supplier unspecified)",
      role: "Strong post-stop positive member of the movable objective.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Negative Meniscus (concave to object)",
      nd: 1.6223,
      vd: 53.1,
      focalLengthMm: -100.1655,
      glass: "N-SSK2 class (SCHOTT; patent 622/531)",
      role: "Rear negative member of the translating five-element objective.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Negative Meniscus (fixed compensator)",
      nd: 1.54814,
      vd: 45.8,
      focalLengthMm: -296.4362,
      glass: "LLF1 (SCHOTT)",
      role: "Stationary weak negative compensator with its concave side facing the image.",
    },
  ],

  /* ── Surfaces: exact unscaled Table II prescription ── */
  /* (moved from asph) ── All-spherical design ── */
  surfaces: [
    { label: "1", R: 45.6583, d: 12.15, sd: 30, medium: 1 },
    { label: "2", R: -3538.8, d: 0.34, sd: 30 },
    { label: "3", R: 45.5236, d: 11.13, sd: 26.5, medium: 2 },
    { label: "4", R: 77.8311, d: 4.64, sd: 23.5 },
    { label: "5", R: -145.2645, d: 3.51, sd: 20.3, medium: 3 },
    { label: "6", R: 35.1509, d: 9.61, sd: 23.4, rimCutDepthMm: 5.1 },
    { label: "STO", R: "flat", d: 9.61 },
    { label: "7", R: 95.1885, d: 6.93, sd: 18.8, medium: 4 },
    { label: "8", R: -44.2681, d: 4.58, sd: 18.3 },
    { label: "9", R: -37.3576, d: 2.0, sd: 16.5, medium: 5 },
    { label: "10", R: -95.1509, sd: 16.5 },
    { label: "11", R: 62.1185, d: 2.0, sd: 16.2, medium: 6 },
    { label: "12", R: 44.4264, d: 59.67, sd: 16.2 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 59.670 mm air gap after surface 12 ends within 0.042 mm of paraxial focus.",
  },

  /* ── Product / UI data ── */
  focus: {
    closeFocusM: 0.9,
    /* ── Focus ── */
    keyframes: [0, 0.5595405625339631, 1],
    step: 0.002,
    description:
      "Front objective L1-L5 translates objectward while the weak negative L6 compensator remains fixed. The patent close row is exact before the constrained 0.9 m endpoint.",
    // (moved from publishedStations) The intermediate focus row is source-tabulated; the close endpoint is reconstructed.
    published: [1],
  },

  gaps: { "10": { label: "FOCUS", values: [[0.87, 10.4, 21.081081]] } },

  aperture: { blades: 8, nominalFNumber: 2.3, fStops: [2.3, 2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  /* ── Diagram annotations ── */
  groups: [
    { text: "MOVABLE OBJECTIVE", fromSurface: "1", toSurface: "10" },
    { text: "FIXED COMPENSATOR", fromSurface: "11", toSurface: "12" },
  ],
  doublets: [],

  /* ── Layout ── */
  layout: { scFill: 0.58, yScFill: 0.64 },
} satisfies LensDataV2Input;

export default LENS_DATA;
