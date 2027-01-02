import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — LAOWA 65mm f/2.8 2× ULTRA MACRO APO     ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: CN 110161666A Example 2 (安徽长庚光学科技有限公司 /   ║
 * ║    Laowa, inventor 李大勇). Filed 2019-05-20.               ║
 * ║  All-spherical inner-focus macro prime for APS-C mirrorless.       ║
 * ║  14 elements / 10 groups, 0 aspherical surfaces.                  ║
 * ║  3 ED elements (H-FK61 class).                                    ║
 * ║  Focus: inner focus — G2 (L3–L9) moves forward, G1 & G3 fixed.   ║
 * ║  Travel: 35.0 mm from infinity to 1.95× magnification.            ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Patent does not list SDs. Estimated via combined marginal +     ║
 * ║    chief ray trace at 60% field (ω = 7.3°) with 8% mechanical     ║
 * ║    clearance, then constrained by edge-thickness ≥ 0.3 mm,        ║
 * ║    sd/|R| < 0.90, and cross-gap sag intrusion ≤ 90% of gap.      ║
 * ║    Front element constrained by 52 mm filter thread.              ║
 * ║                                                                    ║
 * ║  NOTE ON COVER GLASS:                                              ║
 * ║    Patent surfaces 27–28 (cover glass, 2.0 mm, nd 1.51680,       ║
 * ║    νd 64.20) and the 1.0 mm D(28) air gap to the image are        ║
 * ║    modeled in `rearPlates` (traced, not drawn). Surface 24 keeps  ║
 * ║    the patent's 12.3 mm gap (patent S26) to the cover glass.      ║
 * ║                                                                    ║
 * ║  NOTE ON SURFACE 16 FOLD:                                          ║
 * ║    Patent lists a flat spacer surface (S16, R = 0, d = 0.2 mm)    ║
 * ║    between L9 rear and the stop. This is folded into the L9 rear  ║
 * ║    air gap: surface "15" carries d = 1.0 + 0.2 = 1.2 mm.         ║
 * ║    Post-stop surfaces renumbered 16–24 (patent 18–26).            ║
 * ║                                                                    ║
 * ║  IMPORTANT: This file describes ONLY the optical design:           ║
 * ║    ✓ Glass elements and surfaces (front element to image plane)   ║
 * ║    ✓ Aperture stop and variable focus gaps                        ║
 * ║    ✗ DO NOT include: mechanical parts (cover glass: `rearPlates`)  ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "laowa-65mm-f28-macro-apo",
  maker: "Laowa",
  name: "LAOWA 65mm f/2.8 2× Ultra Macro APO",
  subtitle: "CN 110161666A EXAMPLE 2 — 安徽长庚光学科技 / LI DAYONG",

  catalog: {
    lensMounts: ["fujifilm-x", "sony-fe", "canon-ef-m", "nikon-z", "canon-rf", "l-mount"],
    imageFormat: "aps-c",
    specs: [
      "14 ELEMENTS / 10 GROUPS",
      "f ≈ 66.0 mm (design) / 65 mm (marketed)",
      "F/2.9 (design) / F/2.8 (marketed)",
      "2ω ≈ 24.3°",
      "ALL SPHERICAL",
      "3 ED ELEMENTS (H-FK61)",
      "2:1 MACRO (1.95× patent)",
    ],
    elementCount: 14,
    groupCount: 10,
    /* ── Explicit metadata ── */
    focalLengthMm: { marketing: 65, design: 66.02 },
    fNumber: { marketing: 2.8, design: 2.9 },
  },

  source: {
    patentNumber: "CN 110161666 A",
    example: { label: "Example 2", id: "2" },
    patentYear: 2019,
    authors: ["Dayong Li"],
    assignees: ["Anhui Changgeng Optics Technology Co., Ltd."],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.618,
      vd: 63.39,
      focalLengthMm: -156.9,
      glass: "S-PHM52 (OHARA compatible spectral proxy; source supplier, melt and chemistry unspecified)",
      apd: false,
      role: "Front element of G1 cemented doublet; weak negative crown for chromatic pre-correction.",
      cemented: "D1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.60342,
      vd: 38.01,
      focalLengthMm: 142.0,
      glass: "E-F5 (HOYA catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Rear element of G1 doublet; weak positive light flint completing the nearly afocal achromatic pair.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.7725,
      vd: 53.0,
      focalLengthMm: 52.3,
      glass: "Unmatched (source nd=1.77250, vd=53.00; supplier, melt and chemistry unspecified)",
      apd: false,
      role: "Leading positive element of G2 focusing group; high-index quasi-plano-convex providing the first substantial converging power.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 66.7,
      glass: "H-FK61 (CDGM compatible spectral proxy; source supplier, melt and chemistry unspecified)",
      apd: "inferred",
      apdNote:
        "H-FK61 is a compatible fluorophosphate-class spectral proxy for source nd=1.49700 and νd=81.61; its ED/APD classification remains inferred. The source supplies d-line nd/vd only, without a measured partial-dispersion value or production supplier.",
      role: "First ED element; positive meniscus contributing power with minimal chromatic aberration.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: -11.4,
      glass: "H-ZF7LA (CDGM compatible spectral proxy; source supplier, melt and chemistry unspecified)",
      apd: false,
      role: "Front half of split-flint doublet D2; strongly negative with high dispersion for chromatic and Petzval correction.",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.92286,
      vd: 20.88,
      focalLengthMm: 25.6,
      glass: "N-SF66 (SCHOTT compatible spectral proxy; source supplier, melt and chemistry unspecified)",
      apd: false,
      role: "Rear half of split-flint doublet D2; positive high-index flint with proxy-based dispersion, without a source-measured secondary-spectrum allocation.",
      cemented: "D2",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.8042,
      vd: 46.5,
      focalLengthMm: -61.8,
      glass: "N-LASF44 (SCHOTT compatible spectral proxy; source supplier, melt and chemistry unspecified)",
      apd: false,
      role: "Negative member of D3, paired with the high-Abbe L8; the catalog family does not identify source chemistry.",
      cemented: "D3",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 19.3,
      glass: "H-FK61 (CDGM compatible spectral proxy; source supplier, melt and chemistry unspecified)",
      apd: "inferred",
      apdNote:
        "H-FK61 is a compatible fluorophosphate-class spectral proxy for source nd=1.49700 and νd=81.61; its ED/APD classification remains inferred. The source supplies d-line nd/vd only, without a measured partial-dispersion value or production supplier.",
      role: "Second inferred ED-class element; strongly positive biconvex completing D3 for primary-color balancing; three-wavelength coincidence is unverified.",
      cemented: "D3",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.92286,
      vd: 20.88,
      focalLengthMm: 57.5,
      glass: "N-SF66 (SCHOTT compatible spectral proxy; source supplier, melt and chemistry unspecified)",
      apd: false,
      role: "Petzval corrector at G2 rear; super-dense flint used as a weak positive to flatten the field via its extreme index.",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Negative Meniscus",
      nd: 1.72916,
      vd: 57.67,
      focalLengthMm: -27.6,
      glass: "Unmatched (patent nd=1.72916, νd=57.67; prior H-LAK52 candidate rejected on dispersion)",
      apd: false,
      role: "First element of G3; strong negative meniscus diverging the beam for BFD extension and Petzval correction.",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconcave Negative",
      nd: 1.76182,
      vd: 26.61,
      focalLengthMm: -14.8,
      glass: "S-TIH14 (OHARA compatible spectral proxy; source supplier, melt and chemistry unspecified)",
      apd: false,
      role: "Front half of split-flint doublet D4; dense flint for overcorrecting chromatic aberration in G3.",
      cemented: "D4",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Biconvex Positive",
      nd: 1.90366,
      vd: 31.31,
      focalLengthMm: 10.9,
      glass:
        "S-LAH95 / TAFD25 class (904313; qualified spectral proxy; source supplier, melt and chemistry unspecified)",
      apd: false,
      role: "Rear half of split-flint doublet D4; high-index flint for field correction, with source chemistry unspecified.",
      cemented: "D4",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Biconcave Negative",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: -25.1,
      glass: "H-FK61 (CDGM compatible spectral proxy; source supplier, melt and chemistry unspecified)",
      apd: "inferred",
      apdNote:
        "H-FK61 is a compatible fluorophosphate-class spectral proxy for source nd=1.49700 and νd=81.61; its ED/APD classification remains inferred. The source supplies d-line nd/vd only, without a measured partial-dispersion value or production supplier.",
      role: "Third inferred ED-class element; negative high-Abbe member can balance L4/L8 primary-color contributions; production APO performance is unverified.",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Plano-Convex Positive",
      nd: 1.51823,
      vd: 58.96,
      focalLengthMm: 51.8,
      glass: "E-C3 (HOYA catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Rear field flattener; low-index crown bending marginal and chief rays to flatten the image surface near the sensor.",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ── */
  // Original patent figure rechecked 2026-10-29; opaque cap-end lands and beam-safe cuts documented in audit.
  surfaces: [
    // ── G1: Fixed front cemented doublet (L1 + L2) ──
    { label: "1", R: 131.0392, d: 1.0, sd: 20.5, medium: 1 },
    { label: "2", R: 55.5671, d: 3.5853, sd: 20.0, medium: 2 },
    { label: "3", R: 154.2525, sd: 19.5 }, // D(3) — variable

    // ── G2: Moving focus group (L3 – L9) ──
    { label: "4", R: 45.5262, d: 3.1741, sd: 14.0, medium: 3 },
    { label: "5", R: -348.9313, d: 1.26, sd: 13.5 },
    { label: "6", R: 25.1847, d: 3.2661, sd: 12.5, medium: 4 },
    { label: "7", R: 100.2668, d: 3.5733, sd: 12.0 },
    { label: "8", R: -65.8922, d: 1.2, sd: 9.5, medium: 5 },
    { label: "9", R: 10.7033, d: 3.2025, sd: 9.0, medium: 6 },
    { label: "10", R: 16.7653, d: 0.15, sd: 8.8 },
    { label: "11", R: 15.2, d: 1.0, sd: 8.8, medium: 7 },
    { label: "12", R: 11.3, d: 4.5886, sd: 8.0, medium: 8 },
    { label: "13", R: -54.04, d: 0.15, sd: 8.0 },
    { label: "14", R: 249.3084, d: 2.0293, sd: 8.5, medium: 9 },
    { label: "15", R: -67.1764, d: 1.2, sd: 8.0 }, // 1.0 + 0.2 (folded spacer S16)

    // ── Aperture stop (moves with G2) ──
    { label: "STO", R: "flat" }, // D(17) — variable

    // ── G3: Fixed rear relay group (L10 – L14) ──
    { label: "16", R: 70.696, d: 0.8, sd: 7.5, medium: 10 },
    { label: "17", R: 15.5978, d: 5.6256, sd: 7.5, rimCutDepthMm: 1.57 },
    { label: "18", R: -40.2688, d: 1.0, sd: 8.5, rimCutDepthMm: 0.57, medium: 11 },
    { label: "19", R: 15.897, d: 6.7521, sd: 8.5, medium: 12 },
    { label: "20", R: -20.9235, d: 0.6129, sd: 8.8 },
    { label: "21", R: -17.1788, d: 0.8, sd: 8.5, rimExtensionSd: 9, medium: 13 },
    { label: "22", R: 46.3288, d: 6.9569, sd: 9.0 },
    { label: "23", R: 26.8458, d: 7.0, sd: 10.0, medium: 14 },
    { label: "24", R: "flat", d: 12.3, sd: 10.0 }, // patent S26: gap to cover glass
  ],

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.17,
    description:
      "Inner focus — G2 (L3–L9, 7 elements) translates 35 mm forward as a rigid unit. " +
      "G1 (L1–L2) and G3 (L10–L14) are fixed. Manual focus only, ~270° helicoid rotation. " +
      "Patent max magnification 1.95×; production rated 2:1.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 58.88,
        distanceReference: "first-surface",
        sourceMagnification: "1.95",
        source: "CN 110161666 A, Example 2 (PDF p. 9): prints “1.95倍” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription: it focuses the state on its image plane, where the paraxial magnification is 1.94575.",
      },
    ],
    // (moved from publishedStations) The close-focus row is source-tabulated.
    published: [1],
  },

  /* (moved from var) ── Variable air spacings (inner focus) ──
   *  G2 moves as a rigid unit; G1 and G3 fixed.
   *  D(3):  gap between G1 rear (L2) and G2 front (L3) — collapses as G2 advances.
   *  D(17): gap between stop and G3 front (L10) — opens as G2 advances.
   *  Conservation: D(3) + D(17) = 37.3482 mm at all focus positions.
   */
  gaps: {
    "3": { label: "D3 (G1–G2)", values: [[36.0482, 1.0481]] },
    STO: { label: "D17 (STO–G3)", values: [[1.3, 36.3001]] },
  },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 2.9, fStops: [2.9, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 9 },

  /* ── Cover glass (patent surfaces 27–28): traced, not drawn ── */
  rearPlates: [
    {
      thicknessMm: 2.0,
      nd: 1.5168,
      vd: 64.2,
      glass: "H-K9L (CDGM compatible plate proxy; source supplier, melt and chemistry unspecified)",
      gapAfterMm: 1.0,
      source: "CN 110161666 A, Example 2 [0060]–[0061] surfaces 27–28; D(28) [0070]",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent's table ends with a flat 2 mm plate that its text does not name. It stands 1 mm ahead of the image, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "G1 (fixed)", fromSurface: "1", toSurface: "3" },
    { text: "G2 (focus)", fromSurface: "4", toSurface: "15" },
    { text: "G3 (fixed)", fromSurface: "16", toSurface: "24" },
  ],
  doublets: [
    { text: "D1", fromSurface: "1", toSurface: "3" },
    { text: "D2", fromSurface: "8", toSurface: "10" },
    { text: "D3", fromSurface: "11", toSurface: "13" },
    { text: "D4", fromSurface: "18", toSurface: "20" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.52, yScFill: 0.28 },
} satisfies LensDataV2Input;

export default LENS_DATA;
