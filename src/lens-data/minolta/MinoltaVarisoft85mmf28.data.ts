import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           LENS DATA — MINOLTA VARISOFT ROKKOR 85mm f/2.8           ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 4,124,276 Embodiment 3 (Table 6, FIG. 8).        ║
 * ║  Okano, Nakamura, Ogura — Minolta Camera Kabushiki Kaisha, 1978.  ║
 * ║  Modified Tessar with rear divergent soft-focus control group.     ║
 * ║  6 elements / 5 groups, 0 aspherical surfaces.                    ║
 * ║  Focus: inner focus — front sub-group AI (L1–L4) moves forward;   ║
 * ║         AII (L5) and B (L6) remain stationary.  The focus ring     ║
 * ║         varies d_A7 only; BFD stays fixed. Separate 4-position     ║
 * ║         soft-focus control ring is modeled by aberrationControl:   ║
 * ║         it varies d_B0 and the compensated image-side spacing.     ║
 * ║                                                                    ║
 * ║  NOTE ON SCALING:                                                  ║
 * ║    Patent at f = 100; all R, d, sd values scaled ×0.85 to         ║
 * ║    f ≈ 85 mm production.                                          ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Patent does not list SDs. Values estimated via paraxial         ║
 * ║    marginal ray (f/2.8) + chief ray (60% half-field = 8.4°)       ║
 * ║    with 8% mechanical clearance on marginal heights.               ║
 * ║                                                                    ║
 * ║  NOTE ON STOP POSITION:                                            ║
 * ║    Patent places the diaphragm in the air gap between L2 and the  ║
 * ║    cemented doublet L3+L4 (7.39 mm at patent scale). Exact        ║
 * ║    position inferred at 54% from L2 rear to satisfy the cross-gap ║
 * ║    sag intrusion constraint on the strongly curved L2 rear        ║
 * ║    surface (R = +35.967 patent, +30.572 production).              ║
 * ║                                                                    ║
 * ║  NOTE ON BFD:                                                      ║
 * ║    Patent states BFD = 66.90 (patent scale). Independent ABCD     ║
 * ║    traces of six other embodiments confirm BFD = 75.80 is         ║
 * ║    correct; patent value is a typographical error consistent with  ║
 * ║    eight other errata documented in the Certificate of Correction. ║
 * ║                                                                    ║
 * ║  IMPORTANT: This file describes ONLY the optical design:           ║
 * ║    ✓ Glass elements and surfaces (front element to image plane)   ║
 * ║    ✓ Aperture stop and variable focus gap                         ║
 * ║    ✗ DO NOT include: sensor glass, filters, mechanical parts      ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "varisoft-rokkor-85f28",
  maker: "Minolta",
  name: "MINOLTA VARISOFT ROKKOR 85mm f/2.8",
  subtitle: "US 4,124,276 EMBODIMENT 3 — MINOLTA / OKANO, NAKAMURA, OGURA",

  catalog: {
    lensMounts: ["minolta-sr"],
    imageFormat: "135-full-frame",
    specs: [
      "6 ELEMENTS / 5 GROUPS",
      "f ≈ 85.0 mm (production) · 100.0 mm (patent)",
      "F/2.8",
      "2ω ≈ 28°",
      "ALL SPHERICAL · VARIABLE SOFT FOCUS",
    ],
    elementCount: 6,
    groupCount: 5,
    focalLengthMm: { marketing: 85, design: 85.0 },
    fNumber: { marketing: 2.8, design: 2.8 },
    closeFocusM: { marketing: 0.8 },
  },

  source: {
    patentNumber: "US 4,124,276",
    example: { label: "Embodiment 3", id: "3" },
    patentYear: 1978,
    authors: ["Yukio Okano", "Akiyoshi Nakamura", "Toshinobu Ogura"],
    assignees: ["Minolta Camera Co., Ltd."],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.7495,
      vd: 50.1,
      focalLengthMm: 56.6,
      glass: "749501 - lanthanum crown (catalog unresolved)",
      apd: false,
      role: "Front positive collector — high-index lanthanum crown reduces surface curvatures; nearly plano-convex (R2/R1 ≈ 21), dominant source of under-corrected SA.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.6398,
      vd: 34.7,
      focalLengthMm: -31.4,
      glass: "S-TIM27 (OHARA)",
      apd: false,
      role: "Tessar disperser — biconcave flint immediately before the stop; chromatic correction partner for L1; contributes to Petzval sum correction.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.54072,
      vd: 46.8,
      focalLengthMm: 145.4,
      glass: "S-TIL2 (OHARA catalog equivalent; patent code 541468, supplier unspecified)",
      apd: false,
      role: "Front element of cemented doublet — negative in isolation (f ≈ −60 mm in air), acts as achromatizing partner for L4 via Abbe-number differential at the junction surface.",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.72,
      vd: 52.1,
      focalLengthMm: 47.5,
      glass: "720521 - lanthanum crown (catalog unresolved)",
      apd: false,
      role: "Rear element of cemented doublet — dominant positive power behind the stop; high-index lanthanum crown; thick center section carries substantial power while maintaining chromatic correction.",
      cemented: "D1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.6968,
      vd: 55.5,
      focalLengthMm: 121.7,
      glass: "S-LAL14 (OHARA)",
      apd: false,
      role: "Group AII field relay — weak positive meniscus concave to object; stationary during focus; pivot between focus gap (d_A7) and soft-focus gap (d_B0).",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.57616,
      vd: 41.4,
      focalLengthMm: -141.8,
      glass: "FL57 (HOYA catalog-equivalent; patent supplier unspecified)",
      apd: false,
      role: "Group B soft-focus control element — low-index light flint provides fine SA control; as d_B0 widens, marginal ray height on L6 decreases, shifting the 3rd/5th-order SA balance to produce controlled image softening.",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ── */
  surfaces: [
    // ── Group AI (focus group: L1–L4) ──
    { label: "1", R: 40.559, d: 7.344, sd: 19.9, medium: 1 }, // L1 front
    { label: "2", R: 846.19, d: 7.965, sd: 17.8 }, // L1 rear → air
    { label: "3", R: -60.866, d: 2.737, sd: 13.8, medium: 2 }, // L2 front
    { label: "4", R: 30.572, d: 3.392, sd: 13.2 }, // L2 rear → air (to stop)
    // STO position inferred at 54% of 7.39mm gap from L2 rear (patent scale);
    // driven by cross-gap sag constraint against L2 rear surface (R = +30.572).
    { label: "STO", R: "flat", d: 2.889 }, // aperture stop
    { label: "5", R: 553.109, d: 2.151, sd: 13.8, medium: 3 }, // L3 front (cemented D1)
    { label: "6", R: 30.354, d: 9.087, sd: 14.2, medium: 4 }, // L3→L4 junction
    { label: "7", R: -46.084, sd: 15.2 }, // L4 rear → air (focus gap d_A7)
    // ── Group AII (stationary during focus) ──
    { label: "8", R: -42.2, d: 4.913, sd: 15.1, medium: 5 }, // L5 front
    { label: "9", R: -29.521, d: 2.074, sd: 15.7 }, // L5 rear → air (soft-focus gap d_B0, sharp #0)
    // ── Group B (soft-focus control) ──
    { label: "10", R: -26.825, d: 2.737, sd: 15.4, medium: 6 }, // L6 front
    { label: "11", R: -41.432, d: 64.427, sd: 15.7 }, // L6 rear → image (BFD)
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.971,
    description:
      "Inner focus — Group AI (L1–L4) moves forward; AII (L5) and B (L6) remain stationary. " +
      "Separate 4-position click-stopped ring varies d_B0 for soft-focus control.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 849.3,
        distanceReference: "first-surface",
        sourceMagnification: "0.11",
        source: "US 4,124,276, Embodiment 3 (PDF p. 23): prints “magnification of 0.11” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription: it focuses the state on its image plane, where the paraxial magnification is 0.10829.",
      },
    ],
    // (moved from publishedStations) Patent read 2026-10-06: Close-focus d_A7 = 11.433 is the patent's printed FIGS. 10a/10b value (13.45 at
    // magnification 0.11, f = 100) scaled x0.85; the patent states it in text, not in a table.
    published: [1],
  },

  /* (moved from var) ── Variable air spacings (focus) ──
   *  Inner focus: AI (L1–L4) moves forward on the focus helicoid.
   *  AII (L5), B (L6), and the image-side back focus remain fixed.
   *  Only d_A7 (focus gap between AI and AII) widens for close focus.
   *
   *  The soft-focus control gap d_B0 (surface "9") is orthogonal to focus
   *  and is modeled separately below as an aberration-control variable.
   *  The base surface table represents the "sharp" (#0) setting.
   */
  gaps: { "7": { label: "D(A7)", values: [[2.346, 11.433]] } },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 8 },

  /* ── Aberration control (soft-focus ring) ──
   *  The separate Varisoft ring opens d_B0 from the sharp #0 setting to
   *  the patent's maximum-soft #3 setting. BFD compensation is solved from
   *  the patent's FIG. 11 infinity-focus condition at d_B0 = 8.19.
   */
  aberrationControl: {
    label: "SOFT",
    description: "Aberration control ring — varies the rear meniscus air space d_B0 to introduce spherical aberration.",
    minLabel: "0",
    maxLabel: "3",
    step: 0.001,
    gaps: { "9": { label: "D(B0)", values: [2.074, 6.962] }, "11": { label: "BF", values: [64.427, 53.951] } },
  },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "AI — FOCUS", fromSurface: "1", toSurface: "7" },
    { text: "AII", fromSurface: "8", toSurface: "9" },
    { text: "B — SOFT", fromSurface: "10", toSurface: "11" },
  ],
  doublets: [{ text: "D1", fromSurface: "5", toSurface: "7" }],

  /* ── Layout tuning ── */
  layout: { scFill: 0.45, yScFill: 0.45 },
} satisfies LensDataV2Input;

export default LENS_DATA;
