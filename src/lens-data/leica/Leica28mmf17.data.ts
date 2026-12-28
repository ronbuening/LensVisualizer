import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║       LENS DATA — LEICA SUMMILUX 28 mm f/1.7 ASPH.                ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 2016/0266350 A1, Example 1 (Panasonic IPM /      ║
 * ║  Iiyama & Sueyoshi). Production lens of Leica Q (Typ 116),       ║
 * ║  Q2, and Q3 cameras. Designed by Peter Karbe (Leica).            ║
 * ║  11 elements / 9 groups (5 focusing-architecture groups),         ║
 * ║  3 aspherical elements (5 aspherical surfaces).                   ║
 * ║  Focus: floating inner focus — G2 (cemented doublet) and G4      ║
 * ║  (singlet) move toward object; G1, G3, G5 fixed.                 ║
 * ║  G3 (L8–L9 doublet) shifts laterally for OIS.                    ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    No clear-aperture table is published. L1–L9 rims are the       ║
 * ║    original estimates (paraxial marginal + chief ray at f/1.76,   ║
 * ║    ω = 39.9°, ~8% clearance); FIG. 1 reads them 12–15% smaller,   ║
 * ║    inside the audit's leave-it band. L10 (18A/19A) and L11 rear   ║
 * ║    (21A) are set from FIG. 1 (2026-09-21 audit): the exact chief  ║
 * ║    ray for the patent image height 19.875 mm needs 13.2 / 14.0 /  ║
 * ║    15.0 / 17.6 mm at 18A/19A/20A/21A and the old 18A and 21A rims ║
 * ║    blocked it. 18A stops short of its aspheric turnover (14.8 mm).║
 * ║    20A is the drawn curve end and clears the image-circle floor.  ║
 * ║    The 135 sensor corner (21.6 mm, ω ≈ 42°) lies outside the       ║
 * ║    patent image height and the drawn rims; see the analysis.      ║
 * ║                                                                    ║
 * ║  NOTE ON COVER GLASS:                                              ║
 * ║    Patent surfaces 22–23 (plane plate, nd = 1.5168, νd = 64.2,    ║
 * ║    1.4 mm) are modeled in `rearPlates` (traced, not drawn) with   ║
 * ║    BF = 1.00114 mm after it. d21 = 2.3 at infinity; FIG. 16       ║
 * ║    prints BF 1.0763 at 0.3 m; the extra 0.0752 mm is carried in   ║
 * ║    d21 (2.3752). Air-equivalent BF 4.2241 / 4.2993 mm unchanged.  ║
 * ║                                                                    ║
 * ║  Aperture: nominalFno is the patent F-number 1.75737 (f/1.76);    ║
 * ║  the engine derives the iris from it. Production is marketed f/1.7║
 * ║  and stops down to f/16.                                           ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "leica-summilux-28f17",
  maker: "Leica",
  name: "LEICA SUMMILUX 28mm f/1.7 ASPH. (Leica Q, Q2, Q3)",
  subtitle: "US 2016/0266350 A1 Example 1 — PANASONIC IPM / IIYAMA & SUEYOSHI",

  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "135-full-frame",
    specs: ["11 ELEMENTS / 9 GROUPS", "f ≈ 27.08 mm", "F/1.76", "2ω ≈ 79.9°", "3 ASPHERICAL ELEMENTS (5 SURFACES)"],
    elementCount: 11,
    groupCount: 9,
    focalLengthMm: { marketing: 28, design: 27.08 },
    fNumber: { marketing: 1.7, design: 1.76 },
  },

  source: {
    patentNumber: "US 2016/0266350 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2016,
    authors: ["Tomoko Iiyama", "Masafumi Sueyoshi"],
    assignees: ["Panasonic Intellectual Property Management Co., Ltd."],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconcave Negative",
      nd: 1.56732,
      vd: 42.8,
      focalLengthMm: -31.0,
      glass: "S-TIL26 (OHARA catalog equivalent; patent nd=1.56732, νd=42.8, vendor unspecified)",
      apd: false,
      role: "Negative front element — diverges field bundle for angular coverage",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.881,
      vd: 40.1,
      focalLengthMm: 30.7,
      glass: "TAFD33 (HOYA catalog equivalent; patent nd=1.881, νd=40.1, vendor unspecified)",
      apd: false,
      role: "Primary positive power carrier in G1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.60342,
      vd: 38.0,
      focalLengthMm: -39.5,
      glass: "S-TIM5 (OHARA catalog equivalent; patent nd=1.60342, νd=38.0, vendor unspecified)",
      apd: false,
      role: "Symmetric aberration corrector; chromatic compensation",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.59282,
      vd: 68.6,
      focalLengthMm: 31.2,
      glass: "FCD515 (HOYA catalog equivalent; patent nd=1.59282, νd=68.6, vendor unspecified)",
      apd: false,
      role: "Low-dispersion positive power; PGM glass for high-volume production",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.91082,
      vd: 35.2,
      focalLengthMm: 80.2,
      glass: "TAFD35 (HOYA catalog equivalent; patent nd=1.91082, νd=35.2, vendor unspecified)",
      apd: false,
      role: "Ultra-high-index field lens guiding chief ray into stop",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Pos. Meniscus (1× Asph)",
      nd: 1.87722,
      vd: 37.0,
      focalLengthMm: 24.8,
      glass: "877370 — high-index lanthanum glass (catalog unresolved; patent nd=1.87722, νd=37.0)",
      apd: false,
      role: "Aspherical focusing doublet — spherical aberration control near stop",
      cemented: "D1",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.76182,
      vd: 26.6,
      focalLengthMm: -28.9,
      glass: "S-TIH14 (OHARA catalog equivalent; patent nd=1.76182, νd=26.6, vendor unspecified)",
      apd: false,
      role: "High-dispersion corrector in G2 focusing doublet",
      cemented: "D1",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.74077,
      vd: 27.8,
      focalLengthMm: -21.7,
      glass: "S-TIH13 (OHARA catalog equivalent; patent nd=1.74077, νd=27.8, vendor unspecified)",
      apd: false,
      role: "Chromatic corrector in OIS doublet",
      cemented: "D2",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.881,
      vd: 40.1,
      focalLengthMm: 22.5,
      glass: "TAFD33 (HOYA catalog equivalent; patent nd=1.881, νd=40.1, vendor unspecified)",
      apd: false,
      role: "OIS doublet positive — same glass as L2",
      cemented: "D2",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Pos. Meniscus (2× Asph)",
      nd: 1.77271,
      vd: 49.7,
      focalLengthMm: 34.0,
      glass: "S-LAH66 (OHARA catalog equivalent; patent nd=1.77271, νd=49.7, Δnd 2e-4, vendor unspecified)",
      apd: false,
      role: "Double-asphere 2nd focusing singlet — primary focus corrector",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.6825,
      vd: 33.0,
      focalLengthMm: -27.8,
      glass: "683330 — dense flint (catalog unresolved; patent nd=1.68250, νd=33.0; prior H-ZF52A label rejected)",
      apd: false,
      role: "Aspherical field-flattener; shortens BFD for compact body",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ── */
  surfaces: [
    // ── G1: Front positive group (L1–L5), fixed ──
    { label: "1", R: -111.983, d: 1.4, sd: 19.0, medium: 1 }, // L1 front
    { label: "2", R: 20.9441, d: 3.1601, sd: 15.1 }, // L1 rear → air
    { label: "3", R: 33.3039, d: 6.1681, sd: 15.5, medium: 2 }, // L2 front
    { label: "4", R: -131.595, d: 1.6754, sd: 14.5 }, // L2 rear → air
    { label: "5", R: -47.8716, d: 1.0, sd: 14.5, medium: 3 }, // L3 front
    { label: "6", R: 47.8716, d: 1.3489, sd: 14.0 }, // L3 rear → air
    { label: "7", R: 23.7727, d: 4.6431, sd: 12.0, medium: 4 }, // L4 front
    { label: "8", R: -76.9617, d: 1.0, sd: 11.5 }, // L4 rear → air
    { label: "9", R: 62.5536, d: 1.8121, sd: 10.5, medium: 5 }, // L5 front
    { label: "10", R: 428.7396, d: 2.0, sd: 10.0 }, // L5 rear → air

    // ── Aperture stop (between G1 and G2) ──
    { label: "STO", R: "flat" }, // radius derived from the design f-number

    // ── G2: 1st focusing doublet (L6–L7), moves toward object ──
    {
      label: "12A",
      R: -305.338,
      d: 2.3735,
      sd: 8.5,
      medium: 6,
      asphere: {
        K: 0,
        A4: -2.2402e-5,
        A6: -1.9303e-7,
        A8: 1.9069e-9,
        A10: 3.45582e-11,
        A12: -1.62696e-12,
        A14: 1.42308e-14,
      },
    }, // L6 front (asph)
    { label: "13", R: -20.3412, d: 0.7, sd: 9.0, medium: 7 }, // L6→L7 junction
    { label: "14", R: -274.05, sd: 9.2 }, // L7 rear → air

    // ── G3: Stationary OIS doublet (L8–L9), shifts laterally for stabilisation ──
    { label: "15", R: -22.7936, d: 0.9, sd: 10.0, medium: 8 }, // L8 front
    { label: "16", R: 55.5503, d: 5.0027, sd: 10.5, medium: 9 }, // L8→L9 junction
    { label: "17", R: -29.5541, sd: 12.0 }, // L9 rear → air

    // ── G4: 2nd focusing singlet (L10), moves toward object ──
    {
      label: "18A",
      R: -1000,
      d: 5.69,
      sd: 14.7,
      medium: 10,
      asphere: { K: 0, A4: -2.9558e-5, A6: 1.54985e-7, A8: -1.28788e-9, A10: 5.79353e-12, A12: -7.18388e-15, A14: 0 },
    }, // L10 front (asph; FIG. 1 rim 14.9, turnover 14.8)
    {
      label: "19A",
      R: -25.6511,
      sd: 14.9,
      asphere: { K: 0, A4: -7.63516e-6, A6: 1.21226e-7, A8: -8.41754e-10, A10: 3.04999e-12, A12: -1.88131e-15, A14: 0 },
    }, // L10 rear (asph, FIG. 1 rim) → air

    // ── G5: Field-flattener (L11), fixed ──
    {
      label: "20A",
      R: -17.7688,
      d: 2.0,
      sd: 15.5,
      medium: 11,
      asphere: {
        K: -1.07027,
        A4: 6.72124e-5,
        A6: -7.99132e-7,
        A8: 4.89936e-9,
        A10: -1.35501e-11,
        A12: 1.21204e-14,
        A14: 0,
      },
    }, // L11 front (asph; FIG. 1 curve ends ≈15.2–15.5)
    {
      label: "21A",
      R: -286.769,
      sd: 18.4,
      asphere: { K: 0, A4: 5.71492e-5, A6: -7.71272e-7, A8: 3.68213e-9, A10: -8.24551e-12, A12: 6.72998e-15, A14: 0 },
    }, // L11 rear (asph; FIG. 1 blank) → cover glass
  ],

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.3,
    description:
      "Floating inner focus: G2 (doublet) and G4 (singlet) move toward object. Macro mode (M2) extends G1–G4 as a unit to 0.17 m.",
    // (moved from publishedStations) The close-focus row is source-tabulated.
    published: [1],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 235,
        distanceReference: "first-surface",
        source:
          "US 2016/0266350 A1, Example 1, FIG. 16, SHORT DISTANCE 1 column (PDF p. 17): object-side gap d0=235 mm; d11=4.4288, d14=4.9755, d17=1.3888, d19=8.6128 mm. The first-surface reference is audit-resolved: 0.066 depths versus 283.897 for the image-plane reference; the table does not expressly define the d0 datum. FIG. 16 BF=1.0763 mm is represented by the existing rear-plate mapping: 21A=2.3752 mm, plate 1.4 mm, gapAfter=1.00114 mm; the 0.07516 mm trailing-gap change is carried before the plate to source precision.",
      },
    ],
  },

  /* (moved from var) ── Variable air spacings (State M1: infinity to 0.3 m) ──
   *  Floating inner focus: G2 and G4 move toward object (FIG. 16:
   *  d11 6.3788→4.4288, d14 3.0255→4.9755, d17 4.3357→1.3888,
   *  d19 5.6658→8.6128, BF 1.00114→1.0763; object distance d0 = 235 mm,
   *  i.e. 0.300 m object-to-image). The last entry is the gap to the cover
   *  glass: patent d21 = 2.3, plus the 0.0752 mm BF growth at 0.3 m
   *  (rearPlates holds the infinity BF 1.00114 as its fixed trailing gap).
   *  Patent also defines State M2 (macro, 0.3–0.164 m) where G1–G4
   *  extend 2.3457 mm as a unit and the iris closes to F/2.9; that is a
   *  separate mechanical mode with no infinity conjugate and is not
   *  modelled on the focus axis.
   */
  gaps: {
    STO: { label: "D11", values: [[6.3788, 4.4288]] },
    "14": { label: "D14", values: [[3.0255, 4.9755]] },
    "17": { label: "D17", values: [[4.3357, 1.3888]] },
    "19A": { label: "D19", values: [[5.6658, 8.6128]] },
    "21A": { label: "BF", values: [[2.3, 2.3752]] },
  },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 1.76, fStops: [1.76, 2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16 },

  /* ── Cover glass (patent surfaces 22–23): traced, not drawn ── */
  rearPlates: [
    {
      thicknessMm: 1.4,
      nd: 1.5168,
      vd: 64.2,
      glass: "N-BK7",
      gapAfterMm: 1.00114,
      source: "US 2016/0266350 A1, Example 1 FIG. 14 surfaces 22–23 (BF from FIG. 16)",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent's table ends with a flat plate ahead of the image plane without saying what it is. It stands 1.001 mm ahead of the image, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "G1 (+)", fromSurface: "1", toSurface: "10" },
    { text: "G2 (+)", fromSurface: "12A", toSurface: "14" },
    { text: "G3 (+)", fromSurface: "15", toSurface: "17" },
    { text: "G4 (+)", fromSurface: "18A", toSurface: "19A" },
    { text: "G5 (−)", fromSurface: "20A", toSurface: "21A" },
  ],
  doublets: [
    { text: "D1", fromSurface: "12A", toSurface: "14" },
    { text: "D2", fromSurface: "15", toSurface: "17" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.5, yScFill: 0.35 },
} satisfies LensDataV2Input;

export default LENS_DATA;
