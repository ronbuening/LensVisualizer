import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — FUJINON GF80mmF1.7 R WR                              ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 2021/0294073 A1, Example 1 (Tables 1–4).         ║
 * ║  Inventor: Masato Kondo (Fujifilm Corporation).                    ║
 * ║  Three-group inner-focus design for medium format (GFX).           ║
 * ║  12 elements / 9 groups, 2 aspherical surfaces (on L26).          ║
 * ║  Focus: inner focus, G2 (6 elements + stop) moves toward object.  ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Estimated from marginal + chief ray (60% field) with 8%         ║
 * ║    clearance. Front elements constrained by 77 mm filter thread    ║
 * ║    and cross-gap sag intrusion (S2→S3 gap = 2.75 mm is binding).  ║
 * ║    S8 raised 16.0→17.4 mm for the stated f/1.75 axial beam;      ║
 * ║    under the paraxial stop rule (stop 12.966 mm) the marginal    ║
 * ║    ray crosses S8 at 17.367 mm.                                   ║
 * ║    S9 stays 16.0 mm (FIG. 2 shows a stepped L23 rim).            ║
 * ║    L34 S21/S22 raised 18.0→19.2 mm, square: the printed 19° /     ║
 * ║    Y = 27.35 mm chief ray crosses S22 at 18.29 mm, and FIG. 2     ║
 * ║    draws L34 level with L31–L33, 19.2 mm on the lens's own scale. ║
 * ║                                                                    ║
 * ║  NOTE ON SOURCE ERRATA:                                            ║
 * ║    Table 2 prints TL = 103.58 mm; Tables 1/3 give 122.24 mm (air- ║
 * ║    equivalent). The 18.66 mm difference is DD4 + DD15, and Table  ║
 * ║    17's condition (1) follows the short value. Unresolved; the    ║
 * ║    printed prescription is kept (see source.errata).              ║
 * ║                                                                    ║
 * ║  NOTE ON ASPHERICAL COEFFICIENTS:                                  ║
 * ║    Full Example 1 Table 4 terms A3–A20 are transcribed, including  ║
 * ║    every non-zero odd term (A3 = 0 on both surfaces). The former ║
 * ║    even-only transcription omitted A5–A19 odd; no refit is used. ║
 * ║    Source lengths are mm (scale s = 1); KA = 1 gives K = 0.     ║
 * ║                                                                    ║
 * ║  NOTE ON CONIC CONVENTION:                                         ║
 * ║    The patent uses KA where KA = 1 + K (standard). Both aspheric  ║
 * ║    surfaces have KA = 1.0, giving K = 0.                          ║
 * ║                                                                    ║
 * ║  COVER GLASS:                                                      ║
 * ║    Patent Table 1 surfaces 23–24 (optical member PP, 3.20 mm,    ║
 * ║    nd 1.51680, νd 64.20) and the 1.05 mm air gap to Sim are       ║
 * ║    modeled in `rearPlates` (traced, not drawn). Surface 22 keeps   ║
 * ║    the patent's 20.1247 mm gap to PP.                              ║
 * ║                                                                    ║
 * ║  IMPORTANT: This file describes ONLY the optical design:           ║
 * ║    ✓ Glass elements and surfaces (front element to image plane)   ║
 * ║    ✓ Aperture stop and variable focus gaps                        ║
 * ║    ✗ DO NOT include: mechanical parts (cover glass: `rearPlates`) ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "fujifilm-gf80-f17",
  maker: "Fujifilm",
  name: "FUJIFILM FUJINON GF 80mm f/1.7 R WR",
  subtitle: "US 2021/0294073 A1 Example 1 — Fujifilm / Kondo",

  catalog: {
    lensMounts: ["fujifilm-g"],
    imageFormat: "44x33",
    specs: [
      "12 ELEMENTS / 9 GROUPS",
      "f ≈ 78.7 mm",
      "F/1.75",
      "2ω ≈ 38.0°",
      "2 ASPHERICAL SURFACES (1 element)",
      "Medium format (GFX, 43.8 × 32.9 mm)",
    ],
    elementCount: 12,
    groupCount: 9,
    focalLengthMm: { marketing: 80, design: 78.68 },
    fNumber: { marketing: 1.7, design: 1.75 },
  },

  source: {
    patentNumber: "US 2021/0294073 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2021,
    authors: ["Masato Kondo"],
    assignees: ["Fujifilm Corporation"],
    errata: [
      {
        status: "unresolved",
        note: "Table 2 (PDF p. 18) prints TL = 103.58 mm, but Tables 1 and 3 give an air-equivalent TL of 122.24 mm under paragraph 0083 (physical track 123.33 mm). The 18.66 mm difference is exactly DD4 + DD15, the two variable gaps, and Table 17's condition (1) value 4.985 (PDF p. 21) follows the short TL; the full sum gives 6.943. The printed prescription reproduces EFL, Bf, the 19-degree image height and FIG. 3, so no printed value is changed.",
      },
    ],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.79952,
      vd: 42.25,
      focalLengthMm: 168.2,
      glass: "S-LAH52Q (OHARA)",
      apd: false,
      role: "Front collector; high-index meniscus pre-converges beam into G1–G2 gap.",
    },
    {
      id: 2,
      name: "L12",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.72825,
      vd: 28.31,
      focalLengthMm: -202.5,
      glass: "S-TIH10 (OHARA)",
      apd: false,
      role: "Chromatic corrector for G1; titanium flint counteracts L11 LoCA.",
    },
    {
      id: 3,
      name: "L21",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.755,
      vd: 52.34,
      focalLengthMm: 63.2,
      glass: "J-LASKH2 (Hikari)",
      apd: false,
      role: "Leading positive of focus group G2; high-index (Cond. 3: N2 = 1.755) reduces downstream ray diameter.",
    },
    {
      id: 4,
      name: "L22",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.43875,
      vd: 94.66,
      focalLengthMm: 70.5,
      glass: "S-FPL55 (OHARA)",
      apd: "inferred",
      apdNote: "Super-ED fluorophosphate; ΔPgF ≈ +0.046 per OHARA catalog.",
      role: "Positive crown of pre-stop achromatic doublet D1; extremely low dispersion (νd = 94.66).",
      cemented: "D1",
      dPgF: 0.046,
    },
    {
      id: 5,
      name: "L23",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 1.57099,
      vd: 50.8,
      focalLengthMm: -33.4,
      glass: "S-BAL2 (OHARA)",
      apd: false,
      role: "Negative partner of D1; Δν = 43.9 drives pre-stop achromatic correction. Concave image-side satisfies ¶0051.",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L24",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.43875,
      vd: 94.66,
      focalLengthMm: 63.9,
      glass: "S-FPL55 (OHARA)",
      apd: "inferred",
      apdNote: "Super-ED fluorophosphate; ΔPgF ≈ +0.046 per OHARA catalog.",
      role: "Positive crown of post-stop achromatic doublet D2; symmetric partner to L22 about stop.",
      cemented: "D2",
      dPgF: 0.046,
    },
    {
      id: 7,
      name: "L25",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.6727,
      vd: 32.18,
      focalLengthMm: -36.0,
      glass: "E-FD5 (HOYA)",
      apd: false,
      role: "Negative flint of D2; Δν = 62.48 — max in system (Cond. 10). Most aggressive achromatic correction.",
      cemented: "D2",
    },
    {
      id: 8,
      name: "L26",
      label: "Element 8",
      type: "Pos. Meniscus (2× Asph)",
      nd: 1.81,
      vd: 41.0,
      focalLengthMm: 51.3,
      glass: "K-VC89 (Sumita)",
      apd: false,
      role: "Sole aspherical element; both surfaces aspheric. Corrects residual SA and higher-order coma at f/1.7.",
    },
    {
      id: 9,
      name: "L31",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 39.22,
      focalLengthMm: 42.0,
      glass: "H-ZLaF68L (NHG)",
      apd: false,
      role: "Strongest positive in system (f ≈ 42 mm). Petzval corrector; high-index (highest nd in design).",
      cemented: "D3",
    },
    {
      id: 10,
      name: "L32",
      label: "Element 10",
      type: "Plano-Concave Negative",
      nd: 1.5927,
      vd: 35.31,
      focalLengthMm: -81.5,
      glass: "S-FTM16 (OHARA)",
      apd: false,
      role: "Negative partner of D3; flat rear surface. Near-zero net power but controlled Petzval shift.",
      cemented: "D3",
    },
    {
      id: 11,
      name: "L33",
      label: "Element 11",
      type: "Plano-Concave Negative",
      nd: 1.5168,
      vd: 64.21,
      focalLengthMm: -204.1,
      glass: "N-BK7 (Schott)",
      apd: false,
      role: "Weak negative field flattener; low-index crown minimizes chromatic disturbance.",
    },
    {
      id: 12,
      name: "L34",
      label: "Element 12",
      type: "Plano-Concave Negative",
      nd: 1.64769,
      vd: 33.84,
      focalLengthMm: -133.6,
      glass: "E-FD2 (HOYA)",
      apd: false,
      role: "Rearmost element; concave object-side corrects astigmatism and improves Petzval sum (¶0055–0056).",
    },
  ],

  /* ── Surface prescription ── */
  /* ── Aspherical coefficients: Example 1 Table 4, PDF page 19 ──
   *  Full odd/even polynomial in radial height h (mm), A3–A20.
   *  Patent conic convention: KA = 1 + K.  KA = 1.0 → K = 0.
   */
  surfaces: [
    // ── G1: L11 + L12 (2 elements, positive group, fixed) ──
    { label: "1", R: 82.3255, d: 4.66, sd: 26.0, medium: 1 },
    { label: "2", R: 206.9226, d: 2.75, sd: 26.0 },
    { label: "3", R: -420.0742, d: 1.68, sd: 28.0, medium: 2 },
    { label: "4", R: 227.5627, sd: 28.0 }, // DD[4] inf

    // ── G2: L21–L26 + STO (6 elements, positive group, focus group) ──
    { label: "5", R: 41.3284, d: 7.02, sd: 23.5, medium: 3 },
    { label: "6", R: 285.6388, d: 0.2, sd: 23.5 },
    { label: "7", R: 28.5038, d: 8.21, sd: 20.0, medium: 4 }, // L22 front
    { label: "8", R: 329.044, d: 1.63, sd: 17.4, medium: 5 }, // L22→L23 junction
    { label: "9", R: 17.9857, d: 9.8099, sd: 16.0 }, // L23 rear → air
    { label: "STO", R: "flat", d: 6.0118 }, // aperture stop
    { label: "11", R: -40.9786, d: 5.42, sd: 14.0, medium: 6 }, // L24 front
    { label: "12", R: -17.3114, d: 1.2, sd: 14.0, medium: 7 }, // L24→L25 junction
    { label: "13", R: -62.541, d: 6.01, sd: 14.0 }, // L25 rear → air
    {
      label: "14A",
      R: -146.6394,
      d: 7.26,
      sd: 18.4,
      medium: 8,
      asphere: {
        K: 0,
        A3: 0,
        A4: -1.0088242e-6,
        A5: -2.6513493e-7,
        A6: 1.7071672e-8,
        A7: 8.2564362e-10,
        A8: -1.0054449e-12,
        A9: -1.7643417e-11,
        A10: 6.0868319e-13,
        A11: 4.7629976e-14,
        A12: 1.3561314e-17,
        A13: -1.9007385e-16,
        A14: 5.4134773e-18,
        A15: -6.3292092e-19,
        A16: 6.8084206e-21,
        A17: 4.8308631e-21,
        A18: -1.8685654e-22,
        A19: -3.6580337e-24,
        A20: 1.880646e-25,
      },
    }, // L26 front (asph)
    {
      label: "15A",
      R: -33.0799,
      sd: 19.2,
      asphere: {
        K: 0,
        A3: 0,
        A4: 1.3965451e-7,
        A5: -2.3150181e-7,
        A6: 1.5432308e-8,
        A7: 4.7477332e-10,
        A8: -8.1934546e-11,
        A9: -8.2435003e-13,
        A10: 1.574072e-13,
        A11: 1.2547704e-14,
        A12: -9.8161787e-16,
        A13: -1.6440179e-17,
        A14: 3.9921882e-18,
        A15: -7.9972791e-20,
        A16: -7.0611745e-21,
        A17: 1.5944044e-22,
        A18: 3.8876927e-24,
        A19: 5.0171611e-25,
        A20: -2.1180317e-26,
      },
    }, // L26 rear (asph), DD[15] inf

    // ── G3: L31–L34 (4 elements, weakly positive group, fixed) ──
    { label: "16", R: 145.617, d: 8.67, sd: 19.5, medium: 9 }, // L31 front
    { label: "17", R: -48.319, d: 1.94, sd: 19.5, medium: 10 }, // L31→L32 junction
    { label: "18", R: "flat", d: 2.33, sd: 19.5 }, // L32 rear → air
    { label: "19", R: -105.4941, d: 1.3, sd: 18.5, medium: 11 }, // L33 front
    { label: "20", R: "flat", d: 2.89, sd: 18.5 }, // L33 rear → air
    { label: "21", R: -86.5553, d: 1.3, sd: 19.2, medium: 12 }, // L34 front
    { label: "22", R: "flat", d: 20.1247, sd: 19.2 }, // L34 rear → PP (patent gap)
  ],

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.7,
    description: "Inner focus: G2 (L21–L26 + stop) moves toward object. G1 and G3 fixed. DC motor with GMR sensor.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 576.6736,
        distanceReference: "first-surface",
        source:
          "US20210294073A1, Example 1, ¶0084 and Tables 1/3: 700 mm to the physical image plane minus 123.3264 mm summed physical track = 576.6736 mm to the first vertex; DD4=1.932 mm, DD15=16.728 mm. PP is traced in rearPlates at its physical thickness and gaps.",
      },
    ],
  },

  /* (moved from var) ── Variable air spacings (inner focus) ──
   *  G2 moves toward object during close focusing.
   *  Two variable gaps: DD[4] (G1–G2) and DD[15] (G2–G3).
   *  Sum conserved at 18.660 mm.
   */
  gaps: { "4": { label: "DD4", values: [[16.34, 1.932]] }, "15A": { label: "BF", values: [[2.32, 16.728]] } },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 1.75, fStops: [1.7, 2, 2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 9 },

  /* ── Optical member PP (patent Table 1 surfaces 23–24): traced, not drawn ── */
  rearPlates: [
    {
      label: "PP",
      thicknessMm: 3.2,
      nd: 1.5168,
      vd: 64.2,
      glass: "N-BK7",
      gapAfterMm: 1.05,
      source: "US 2021/0294073 A1, Example 1 Table 1 surfaces 23–24",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent describes PP, a plane-parallel optical member between the lens and the image plane, as standing for camera-side cover glass and filters.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "G1 (+)", fromSurface: "1", toSurface: "4" },
    { text: "G2 (+) FOCUS", fromSurface: "5", toSurface: "15A" },
    { text: "G3 (+weak)", fromSurface: "16", toSurface: "22" },
  ],
  doublets: [
    { text: "D1", fromSurface: "7", toSurface: "9" },
    { text: "D2", fromSurface: "11", toSurface: "13" },
    { text: "D3", fromSurface: "16", toSurface: "18" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.5, yScFill: 0.38 },
} satisfies LensDataV2Input;

export default LENS_DATA;
