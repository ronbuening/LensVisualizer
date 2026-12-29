import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — Olympus OM Zuiko Auto-W 21mm f/2                     ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Source: US 4,210,388 sole example (Olympus / Yoshitsugi Ikeda)   ║
 * ║  Retrofocus wide-angle with patented flare stop.                   ║
 * ║  11 elements / 9 groups (L4 split into L4a + L4b),               ║
 * ║  0 aspherical surfaces.                                           ║
 * ║  Focus: unit focus (BFD changes).  Patent provides infinity only;  ║
 * ║         production lens uses floating elements for close focus.    ║
 * ║                                                                    ║
 * ║  NOTE ON SCALING:                                                  ║
 * ║    Patent normalizes to f = 100.  All R, d and sd values are       ║
 * ║    scaled ×0.21.  Computed EFL 20.997 mm, back focus 37.243 mm.    ║
 * ║                                                                    ║
 * ║  NOTE ON SOURCE ERRATA (r17 and r20):                              ║
 * ║    The US table prints r17 = 232.47 and r20 = 199.86 without       ║
 * ║    their minus signs, in the description and again in claim 7.     ║
 * ║    This file carries −232.47 and −199.86.  The German grant of     ║
 * ║    the same application (DE 28 11 023 C2) prints both signs.       ║
 * ║    With them the table gives f = 99.99 (135.67 as printed), L9     ║
 * ║    is the positive meniscus and L10 the positive lens that         ║
 * ║    claim 7 names, and Fig. 11 is reproduced.                       ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Patent lists none.  Read from Fig. 7 at 19.38 px/mm, a scale    ║
 * ║    taken from the r1–r20 track.  Where the figure draws two        ║
 * ║    elements touching at the rim (r4/r5, r6/r7, r16/r17) the        ║
 * ║    faces end just inside contact, which needs gapSagFrac 0.995.    ║
 * ║    Fig. 8 confirms r6: its ray ends cross that face at contact.    ║
 * ║    r4 and r6 continue as flat lands to the drawn rim.              ║
 * ║                                                                    ║
 * ║  NOTE ON THE APERTURE STOP:                                        ║
 * ║    S stands 18% into d13 behind r13, measured on Fig. 7.           ║
 * ║                                                                    ║
 * ║  NOTE ON FLARE STOPS E AND E′:                                     ║
 * ║    Two fixed rings (claims 1 and 6), drawn in Fig. 7.  Each has    ║
 * ║    the radius at which the on-axis f/2 ray passes it: 6.86 mm at   ║
 * ║    E, inside d8, and 10.0 mm at E′, inside d18.  The ray ends      ║
 * ║    in Fig. 8 cross the two planes at the same heights.             ║
 * ║                                                                    ║
 * ║  IMPORTANT: This file describes ONLY the optical design:           ║
 * ║    ✓ Glass elements and surfaces (front element to image plane)   ║
 * ║    ✓ Aperture stop and variable focus gaps                        ║
 * ║    ✗ DO NOT include: sensor glass, filters, mechanical parts      ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "olympus-zuiko-auto-w-21mm-f2",
  maker: "Olympus",
  name: "OLYMPUS ZUIKO AUTO-W 21mm f/2",
  subtitle: "US 4,210,388 SOLE EXAMPLE — OLYMPUS / Y. IKEDA",

  catalog: {
    lensMounts: ["olympus-om"],
    imageFormat: "135-full-frame",
    specs: [
      "11 ELEMENTS / 9 GROUPS",
      "f ≈ 21 mm",
      "F/2.0",
      "2ω = 92°",
      "ALL SPHERICAL",
    ],
    elementCount: 11,
    groupCount: 9,
    /* ── Explicit metadata fields ── */
    focalLengthMm: { marketing: 21, design: 21.0 },
    fNumber: { marketing: 2.0, design: 2 },
    closeFocusM: { marketing: 0.2 },
  },

  source: {
    patentNumber: "US 4,210,388",
    example: { label: "Sole example", id: null },
    patentYear: 1980,
    authors: ["Yoshitsugi Ikeda"],
    assignees: ["Olympus Optical Co., Ltd."],
    errata: [
      {
        status: "corrected",
        surface: "17",
        field: "R",
        printed: 48.8187,
        applied: -48.8187,
        evidence: ["source-summary", "claims", "aberration-figure", "family-publication"],
        note: "The US print gives r17 = 232.47 at f = 100; the German grant DE 28 11 023 C2 gives -232.47. With r17 and r20 negative the table reaches f = 99.99 against the stated 100 (135.67 as printed), and L9 becomes the positive meniscus of claim 7.",
      },
      {
        status: "corrected",
        surface: "20",
        field: "R",
        printed: 41.9706,
        applied: -41.9706,
        evidence: ["source-summary", "claims", "aberration-figure", "family-publication"],
        note: "The US print gives r20 = 199.86 at f = 100; the German grant DE 28 11 023 C2 gives -199.86. L10 is negative as printed, but claim 7 names it a positive lens. The corrected table reproduces the spherical aberration, field curves and distortion of Fig. 11.",
      },
    ],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.639,
      vd: 44.9,
      focalLengthMm: 108.1,
      glass: "639449 — LAC14 / BaLF5-class barium lanthanum flint (no exact public catalog match)",
      apd: false,
      role: "Weak positive collector in front diverging group; moderates total group divergence",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.734,
      vd: 51.5,
      focalLengthMm: -33.5,
      glass: "S-LAL59 (OHARA, 734515) / LaK9 class",
      apd: false,
      role: "Strong negative meniscus; primary diverging element for retrofocus BFD extension",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.7725,
      vd: 49.6,
      focalLengthMm: -23.6,
      glass: "S-LAH66 (OHARA)",
      apd: false,
      role: "Strongest negative element; with L2 provides dominant retrofocus divergence",
    },
    {
      id: 4,
      name: "L4a",
      label: "Element 4a",
      type: "Plano-Convex",
      nd: 1.61659,
      vd: 36.6,
      focalLengthMm: 218.1,
      glass: "F4 (SUMITA catalog equivalent for patent coordinate; production supplier unspecified)",
      apd: false,
      role: "Front half of split component 4; flare stop E sits in the gap after this element",
    },
    {
      id: 5,
      name: "L4b",
      label: "Element 4b",
      type: "Plano-Convex",
      nd: 1.61659,
      vd: 36.6,
      focalLengthMm: 686.4,
      glass: "F4 (SUMITA catalog equivalent for patent coordinate; production supplier unspecified)",
      apd: false,
      role: "Rear half of split component 4; weak positive, begins reconvergence after front group",
    },
    {
      id: 6,
      name: "L5",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 1.6968,
      vd: 55.5,
      focalLengthMm: -57.96,
      glass: "S-LAL14 (OHARA, 697555) / LaK8 class",
      apd: false,
      role: "Crown negative in reversed achromat doublet (L5+L6); corrects retrofocus lateral color",
      cemented: "D1",
    },
    {
      id: 7,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.5934,
      vd: 34.8,
      focalLengthMm: 18.31,
      glass: "593348 — LF7-class light flint (no exact public catalog match)",
      apd: false,
      role: "Flint positive in reversed achromat; provides convergence and chromatic balancing",
      cemented: "D1",
    },
    {
      id: 8,
      name: "L7",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.72,
      vd: 43.7,
      focalLengthMm: 27.94,
      glass: "S-LAM52 (OHARA, 720437) / LaF3 class",
      apd: false,
      role: "Lanthanum-flint positive in rear achromatic doublet (L7+L8)",
      cemented: "D2",
    },
    {
      id: 9,
      name: "L8",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.84666,
      vd: 23.9,
      focalLengthMm: -15.32,
      glass: "S-NPH53 (OHARA, 847239) / SF57 class",
      apd: false,
      role: "Dense flint; strongest chromatic corrector in the system (highest nd, lowest vd)",
      cemented: "D2",
    },
    {
      id: 10,
      name: "L9",
      label: "Element 9",
      type: "Positive Meniscus",
      nd: 1.713,
      vd: 53.9,
      focalLengthMm: 40.16,
      glass: "713539 — LaK21 / LAC11-class lanthanum crown (no exact public catalog match)",
      apd: false,
      role: "First of two similar rear positives; bends the beam toward the image with its steep rear face",
    },
    {
      id: 11,
      name: "L10",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.72,
      vd: 50.2,
      focalLengthMm: 41.0,
      glass: "S-LAL10 (OHARA, 720502) / LaK14 class",
      apd: false,
      role: "Second rear positive; shares the final convergence almost equally with L9",
    },
  ],

  /* ── Surface prescription ──
   *  Patent scale f = 100, all values scaled ×0.21.
   *  r17 and r20 carry the minus signs that the US table lacks (see source.errata).
   *  Aperture stop S: 18% into d₁₃, measured on Fig. 7.
   *  Flare stops E (d₈) and E′ (d₁₈) are the airAperture entries on surfaces 8 and 18.
   */
  surfaces: [
    { label: "1", R: 43.1907, d: 3.906, sd: 18.7, medium: 1 }, // L1 front
    { label: "2", R: 111.153, d: 0.126, sd: 18.7 }, // L1 rear → air
    { label: "3", R: 21.3213, d: 1.3188, sd: 13.4, medium: 2 }, // L2 front
    { label: "4", R: 11.1252, d: 4.8846, sd: 9.8, rimExtensionSd: 13.4 }, // L2 rear → air
    { label: "5", R: 47.8695, d: 1.1823, sd: 11.4, medium: 3 }, // L3 front
    { label: "6", R: 13.0689, d: 2.247, sd: 7.6, rimExtensionSd: 11.4 }, // L3 rear → air
    { label: "7", R: 134.4987, d: 3.3306, sd: 10.5, medium: 4 }, // L4a front
    {
      label: "8",
      R: "flat",
      d: 0.6846,
      sd: 10.5,
      airAperture: { label: "E", from: "current", offsetMm: 0.226, sd: 6.86 }, // flare stop E
    }, // L4a rear (flat) → air
    { label: "9", R: "flat", d: 4.8846, sd: 10.5, medium: 5 }, // L4b front (flat)
    { label: "10", R: -423.213, d: 0.0987, sd: 10.5 }, // L4b rear → air
    { label: "11", R: 23.2365, d: 1.4658, sd: 10.5, medium: 6 }, // L5 front
    { label: "12", R: 14.368, d: 7.6188, sd: 10.5, medium: 7 }, // L5/L6 junction
    { label: "13", R: -35.7399, d: 0.668, sd: 10.5 }, // L6 rear → air (before STO)
    { label: "STO", R: "flat", d: 3.0427 }, // Aperture stop S (position measured on Fig. 7)
    { label: "14", R: -219.765, d: 3.6918, sd: 10.5, medium: 8 }, // L7 front
    { label: "15", R: -18.5581, d: 1.4658, sd: 10.5, medium: 9 }, // L7/L8 junction
    { label: "16", R: 44.6187, d: 2.1, sd: 9.8 }, // L8 rear → air
    { label: "17", R: -48.8187, d: 2.9295, sd: 9.8, medium: 10 }, // L9 front (US print lacks the minus sign)
    {
      label: "18",
      R: -18.4995,
      d: 0.0987,
      sd: 10.0,
      airAperture: { label: "E′", from: "current", offsetMm: 0.05, sd: 10.0 }, // flare stop E′
    }, // L9 rear → air
    { label: "19", R: 96.5895, d: 2.9295, sd: 11.0, medium: 11 }, // L10 front
    { label: "20", R: -41.9706, sd: 11.0 }, // L10 rear → image (BFD; US print lacks the minus sign)
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  /* L2/L3, L3/L4a and L8/L9 meet at the rim in Fig. 7. */
  checks: { gapSagFrac: 0.995 },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.2,
    description: "Unit focus (BFD only). Production lens uses floating elements — not modeled here.",
  },

  /* (moved from var) ── Variable air spacings (focus) ──
   *  Unit-focus approximation: only BFD changes, by 3.680 mm to focus at 0.2 m from the image plane.
   *  Production lens uses floating elements for close focus; the patent gives no data for them.
   */
  gaps: { "20": { label: "BF", values: [[37.2425, 40.9225]] } },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 2.0, fStops: [2, 2.8, 4, 5.6, 8, 11, 16] },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "L₁ FRONT DIVERGING", fromSurface: "1", toSurface: "6" },
    { text: "L₂ FRONT CONVERGING", fromSurface: "7", toSurface: "13" },
    { text: "L₃ REAR CONVERGING", fromSurface: "14", toSurface: "20" },
  ],
  doublets: [
    { text: "D1", fromSurface: "11", toSurface: "13" },
    { text: "D2", fromSurface: "14", toSurface: "16" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.45, yScFill: 0.35 },
} satisfies LensDataV2Input;

export default LENS_DATA;
