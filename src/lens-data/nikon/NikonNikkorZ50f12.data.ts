import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * WO 2021/241230 A1, Example 1, Table 1 (PDF pp28–31), Fig.1 (p63).
 * Surface labels omit the dummy plane after patent S8. The sensor filter FL
 * (patent S35–S36) is modeled in `rearPlates` (traced, not drawn); the last
 * gap is the physical d34 to the filter. The patent's kappa multiplies
 * y^2/r^2 directly in equation (a), so stored standard K = kappa - 1.
 * Rims are inferred from the exact figure; no production glass vendor or
 * motor mechanism is established by the numerical prescription.
 * Clear radius (2026-12-23): the coma curves in Figs. 2 and 3 end their upper rays on a 24.6 mm circle at face 5, at
 * infinity and at close focus. Its drawn rim and land are unchanged. The same curves suggest a 17.2 mm limit at face 24A,
 * which is left out because photographs of the production lens do not show it (see the audit file).
 * Rim cuts (2026-10-27): Fig. 1 draws flat lands on faces 2 (L11), 5 (L13), 7 (L14),
 * 17 (L19) and 32A (L44). Face 2 takes its partner's sd (31.5) with the cut at the old
 * rim: the clear radius goes from 28.5 mm to the 28.5044 mm cut radius, and the wide-open
 * beams reach 27.3534 mm there. The cuts on 5, 7 and 17 end the caps at 27.54, 29.22 and
 * 21.67 mm, so the L19 rear cap no longer reaches the stop plane. 32A keeps its 18.0 mm
 * rim, the asphere's designed extent, uncut.
 * Rim extension (2026-10-29): Fig. 1, p. 63, 9.241 native px/mm, draws L44's
 * land to its 19.5 mm outer edge. rimExtensionSd adds that land while preserving
 * the 18 mm aspheric cap. Lands on 4 and 31 remain constrained by the gap checks.
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "nikkor-z50f12",
  maker: "Nikon",
  name: "NIKON NIKKOR Z 50mm f/1.2 S",
  subtitle: "WO 2021/241230 A1 EXAMPLE 1 — NIKON / HARADA Hiroki",

  catalog: {
    lensMounts: ["nikon-z"],
    imageFormat: "135-full-frame",
    specs: ["17 ELEMENTS / 15 GROUPS", "f = 51.29 mm", "F/1.23", "2ω ≈ 45.6°", "3 ASPHERICAL SURFACES"],
    elementCount: 17,
    groupCount: 15,
    focalLengthMm: { marketing: 50, design: 51.29 },
    fNumber: { marketing: 1.2, design: 1.23 },
  },

  source: {
    patentNumber: "WO 2021/241230 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2021,
    authors: ["Hiroki Harada"],
    assignees: ["Nikon Corporation"],
  },

  /* ── Elements ──
   *  17 optical elements, front to rear.
   *  Patent element labels: L11–L19 (front group A), L21–L22 (F1),
   *  L31–L32 (F2), L41–L44 (R group).
   *  (Filter plate FL modeled in `rearPlates`, not as an element.)
   */
  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element 1 (L11)",
      type: "Negative Meniscus",
      nd: 1.64,
      vd: 60.1,
      focalLengthMm: -86.0,
      glass: "S-BSM81 (catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Front divergent meniscus — raises marginal ray height for cond. (1)",
    },
    {
      id: 2,
      name: "L12",
      label: "Element 2 (L12)",
      type: "Positive Meniscus",
      nd: 1.94595,
      vd: 18.0,
      focalLengthMm: 294.7,
      glass: "FDS18 (catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Ultra-high-dispersion corrector — chromatic lever in AF subgroup",
    },
    {
      id: 3,
      name: "L13",
      label: "Element 3 (L13)",
      type: "Negative Meniscus",
      nd: 1.55298,
      vd: 55.1,
      focalLengthMm: -110.2,
      glass: "J-KZFH4 (catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Paired with L11 for Petzval sum control (cond. 7: −r1/r2)",
    },
    {
      id: 4,
      name: "L14",
      label: "Element 4 (L14)",
      type: "Positive Meniscus",
      nd: 1.59349,
      vd: 67.0,
      focalLengthMm: 248.7,
      glass: "J-PSKH4 (catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "First of four consecutive lower-dispersion positive elements in AR subgroup",
    },
    {
      id: 5,
      name: "L15",
      label: "Element 5 (L15)",
      type: "Biconvex Positive",
      nd: 1.59349,
      vd: 67.0,
      focalLengthMm: 95.2,
      glass: "J-PSKH4 (catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Symmetric biconvex — primary positive power in front group",
    },
    {
      id: 6,
      name: "L16",
      label: "Element 6 (L16)",
      type: "Positive Meniscus",
      nd: 1.59349,
      vd: 67.0,
      focalLengthMm: 175.2,
      glass: "J-PSKH4 (catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Convex-to-object meniscus, continuing AR convergence",
    },
    {
      id: 7,
      name: "L17",
      label: "Element 7 (L17)",
      type: "Positive Meniscus",
      nd: 1.59349,
      vd: 67.0,
      focalLengthMm: 90.0,
      glass: "J-PSKH4 (catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Strongest positive element in front group (nearly plano-convex)",
    },
    {
      id: 8,
      name: "L18",
      label: "Element 8 (L18)",
      type: "Biconvex Positive",
      nd: 1.59319,
      vd: 67.9,
      focalLengthMm: 133.7,
      glass: "J-PSKH1 (catalog equivalent; production supplier unspecified)",
      apd: "inferred",
      apdNote:
        "APD inferred from the compatible J-PSKH1 catalog curve; patent table does not name the production glass.",
      role: "Positive partner of cemented doublet D1",
      cemented: "D1",
    },
    {
      id: 9,
      name: "L19",
      label: "Element 9 (L19)",
      type: "Biconcave Negative",
      nd: 1.738,
      vd: 32.3,
      focalLengthMm: -39.7,
      glass: "S-NBH53V (catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Strongly negative flint — chromatic corrector in doublet D1",
      cemented: "D1",
    },
    {
      id: 10,
      name: "L21",
      label: "Element 10 (L21)",
      type: "Negative Meniscus",
      nd: 1.72047,
      vd: 34.7,
      focalLengthMm: -84.4,
      glass: "S-NBH8 (catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Focus group F1 — negative meniscus, diverges post-stop cone",
    },
    {
      id: 11,
      name: "L22",
      label: "Element 11 (L22)",
      type: "Plano-Convex Positive",
      nd: 1.59319,
      vd: 67.9,
      focalLengthMm: 99.2,
      glass: "J-PSKH1 (catalog equivalent; production supplier unspecified)",
      apd: "inferred",
      apdNote:
        "APD inferred from the compatible J-PSKH1 catalog curve; patent table does not name the production glass.",
      role: "Focus group F1 — positive power, flat rear for alignment",
    },
    {
      id: 12,
      name: "L31",
      label: "Element 12 (L31)",
      type: "Biconvex Pos. (1× Asph)",
      nd: 1.59306,
      vd: 67.0,
      focalLengthMm: 195.7,
      glass: "J-PSKH4 (approximate catalog equivalent; patent nd=1.59306, vd=67.0; supplier unspecified)",
      apd: false,
      role: "Focus group F2 — aspherical rear surface (S24A)",
    },
    {
      id: 13,
      name: "L32",
      label: "Element 13 (L32)",
      type: "Biconvex Pos. (1× Asph)",
      nd: 1.7645,
      vd: 49.1,
      focalLengthMm: 79.7,
      glass: "S-LAH96 (catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Focus group F2 — aspherical front surface (S25A), strong positive",
    },
    {
      id: 14,
      name: "L41",
      label: "Element 14 (L41)",
      type: "Positive Meniscus",
      nd: 1.618,
      vd: 63.3,
      focalLengthMm: 269.7,
      glass: "S-PHM52 (catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Rear fixed group R — weak positive meniscus",
    },
    {
      id: 15,
      name: "L42",
      label: "Element 15 (L42)",
      type: "Biconvex Positive",
      nd: 1.90265,
      vd: 35.8,
      focalLengthMm: 57.7,
      glass: "J-LASFH9 (catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Ultra-high-index positive — cemented doublet D2 crown",
      cemented: "D2",
    },
    {
      id: 16,
      name: "L43",
      label: "Element 16 (L43)",
      type: "Biconcave Negative",
      nd: 1.61266,
      vd: 44.5,
      focalLengthMm: -50.6,
      glass: "N-KZFS4 (catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Chromatic corrector — cemented doublet D2 flint, cond. (6) satisfied",
      cemented: "D2",
    },
    {
      id: 17,
      name: "L44",
      label: "Element 17 (L44)",
      type: "Biconcave Neg. (1× Asph)",
      nd: 1.5168,
      vd: 64.0,
      focalLengthMm: -108.5,
      glass: "J-BK7 (catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Final optical element — aspherical front (S32A) for field correction",
    },
  ],

  /* ── Surface prescription ──
   *  Dummy plane S9 omitted; filter surfaces S35–S36 are in `rearPlates`. Optical surfaces retain source correspondence.
   *  Patent surface numbering noted in comments for cross-reference.
   *
   *  elemId assignment:
   *    - Front (entry) surface of each element → elemId = element's id
   *    - Rear surface to air → elemId = 0
   *    - Cemented junction → elemId = second element's id
   *    - STO and all air interfaces → elemId = 0
   */
  /* (moved from asph) Patent equation (a), p26: K = kappa - 1; include every published term. */
  surfaces: [
    //                                                                          Patent
    // label    R              d        nd         elemId  sd      // surf   Description
    { label: "1", R: 280.6827, d: 2.65, sd: 31.5, medium: 1 }, // 1   L11 front
    { label: "2", R: 46.02198, d: 3.54, sd: 31.5, rimCutDepthMm: 9.89 }, // 2   L11 rear → air
    { label: "3", R: 50.87481, d: 4.19, sd: 28.5, medium: 2 }, // 3   L12 front
    { label: "4", R: 62.23366, d: 16.51, sd: 26.5 }, // 4   L12 rear → air
    { label: "5", R: -43.98849, d: 3.2, sd: 29, clearSd: 24.6, rimCutDepthMm: 9.69, medium: 3 }, // 5   L13 front
    { label: "6", R: -158.30791, d: 4.05, sd: 29 }, // 6   L13 rear → air
    { label: "7", R: -82.01412, d: 6.7, sd: 30, rimCutDepthMm: 5.38, medium: 4 }, // 7   L14 front
    { label: "8", R: -52.72274, d: 0.1, sd: 30 }, // 8+9 L14 rear → air (collapsed: −3.000 + 3.100)
    { label: "9", R: 113.04472, d: 10.81, sd: 31.5, medium: 5 }, // 10  L15 front
    { label: "10", R: -113.04472, d: 0.2, sd: 31.5 }, // 11  L15 rear → air
    { label: "11", R: 75.49059, d: 6.54, sd: 30.5, medium: 6 }, // 12  L16 front
    { label: "12", R: 275.33026, d: 0.2, sd: 30.5 }, // 13  L16 rear → air
    { label: "13", R: 48.85546, d: 10.35, sd: 28.5, medium: 7 }, // 14  L17 front
    { label: "14", R: 571.46325, d: 0.68, sd: 28.5 }, // 15  L17 rear → air
    { label: "15", R: 290.13527, d: 6.04, sd: 26.5, medium: 8 }, // 16  L18 front
    { label: "16", R: -109.11, d: 2.16, sd: 26.5, medium: 9 }, // 17  L18→L19 cemented junction
    { label: "17", R: 40.04126, d: 7.79, sd: 25.5, rimCutDepthMm: 6.37 }, // 18  L19 rear → air
    { label: "STO", R: "flat" }, // 19  Aperture stop (variable d)
    { label: "19", R: -37.07012, d: 1.7, sd: 19, medium: 10 }, // 20  L21 front
    { label: "20", R: -95.03209, d: 0.2, sd: 19 }, // 21  L21 rear → air
    { label: "21", R: 58.85968, d: 6.2, sd: 19.5, medium: 11 }, // 22  L22 front
    { label: "22", R: "flat", sd: 19.5 }, // 23  L22 rear (flat) → air (variable d)
    { label: "23", R: 391.6081, d: 6.46, sd: 19, medium: 12 }, // 24  L31 front
    {
      label: "24A",
      R: -165.0,
      d: 2.6,
      sd: 19,
      asphere: {
        K: 14.2295,
        A4: -2.31391e-5,
        A6: 7.84797e-8,
        A8: -2.2244e-10,
        A10: 4.8526e-13,
        A12: -7.0843e-16,
        A14: 6.0146e-19,
        A16: -2.2772e-22,
      },
    }, // 25* L31 rear → air (ASPH)
    {
      label: "25A",
      R: 71.0,
      d: 4.0,
      sd: 19.5,
      medium: 13,
      asphere: {
        K: -1.1159,
        A4: -2.104e-5,
        A6: 5.52111e-8,
        A8: -1.4476e-10,
        A10: 2.0461e-13,
        A12: 1.6362e-16,
        A14: -1.0877e-18,
        A16: 1.1704e-21,
      },
    }, // 26* L32 front (ASPH)
    { label: "26", R: -430.72555, sd: 19.5 }, // 27  L32 rear → air (variable d)
    { label: "27", R: 137.78125, d: 3.1, sd: 20, medium: 14 }, // 28  L41 front
    { label: "28", R: 795.36428, d: 0.1, sd: 20 }, // 29  L41 rear → air
    { label: "29", R: 87.92389, d: 5.7, sd: 20, medium: 15 }, // 30  L42 front
    { label: "30", R: -127.68, d: 1.8, sd: 20, medium: 16 }, // 31  L42→L43 cemented junction
    { label: "31", R: 40.89766, d: 7.76, sd: 17.75 }, // 32  L43 rear → air
    {
      label: "32A",
      R: -64.58764,
      d: 1.8,
      sd: 18,
      rimExtensionSd: 19.5,
      medium: 17,
      asphere: {
        K: 8.4794,
        A4: 9.45827e-7,
        A6: 1.06743e-8,
        A8: -3.9491e-11,
        A10: 1.6784e-13,
        A12: -4.439e-16,
        A14: 6.5373e-19,
      },
    }, // 33* L44 front (ASPH)
    { label: "33", R: 423.87378, sd: 19.5 }, // 34 L44 rear → filter FL (d34, variable d)
  ],

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.630805,
    description:
      "Patent Example 1: F1 moves 7.727 mm and F2 6.143 mm objectward relative to the front/rear groups. Source close object distance is 467.50 mm from the first surface, 0.630805 m from the physical image plane. The 0.001 mm d36 change follows rounded source stations and is carried in d34; intermediate motion is interpolated.",
    // (moved from publishedStations) The close-focus row is source-tabulated.
    published: [1],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 467.5,
        distanceReference: "first-surface",
        source:
          "WO 2021/241230 A1, Example 1, Table 1 variable-spacing data, near column, PDF pp. 30–31 (printed pp. 28–29): d0 = 467.50 mm; F1–F2 [22]=3.584, F2–R [26]=8.043, L44–FL [33]=10.809, STO–F1 [STO]=11.437 mm. Paragraph 0112 (PDF pp. 26–27): 「ｄ０は物体から最も物体側のレンズ面の頂点までの光軸上の距離を示す。」",
      },
    ],
  },

  /* (moved from var) ── Variable air spacings (focus mechanism) ──
   *  Floating inner focus: F1 and F2 groups move independently toward
   *  the object during close focusing. Front group A and rear group R
   *  are fixed relative to one another. The rounded BF differs by 0.001 mm.
   *
   *  Patent variable spacing data (Table 1):
   *    d19: 19.164 → 11.437   (stop → F1)
   *    d23:  2.000 →  3.584   (F1 → F2)
   *    d27:  1.900 →  8.043   (F2 → R)
   *    d36:  0.702 →  0.701   (BF, filter → image)
   *
   *  `rearPlates` holds one fixed trailing gap (d36 = 0.702), so the close
   *  station's −0.001 mm d36 change is carried in d34 (10.810 → 10.809);
   *  the printed lens-to-image path is unchanged.
   *
   *  Note: Patent labels refer to patent surface numbers. Data file
   *  labels refer to the collapsed numbering used in the surfaces array.
   */
  gaps: {
    // (moved from varLabels[0]) Stop → F1
    STO: { label: "STO–F1", values: [[19.164, 11.437]] }, // d19: stop → F1 front
    // (moved from varLabels[1]) F1 → F2
    "22": { label: "F1–F2", values: [[2.0, 3.584]] }, // d23: F1 rear → F2 front
    // (moved from varLabels[2]) F2 → R
    "26": { label: "F2–R", values: [[1.9, 8.043]] }, // d27: F2 rear → R front
    "33": { label: "L44–FL", values: [[10.81, 10.809]] }, // d34 to filter FL; close carries source d36 0.702 → 0.701
  },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 1.23, fStops: [1.23, 1.4, 2, 2.8, 4, 5.6, 8, 11, 16] },

  /* ── Filter FL (patent surfaces 35–36): traced, not drawn ── */
  rearPlates: [
    {
      label: "FL",
      thicknessMm: 1.6,
      nd: 1.5168,
      vd: 63.9,
      glass: "J-BK7",
      gapAfterMm: 0.702,
      source: "WO 2021/241230 A1, Example 1 Table 1 surfaces 35–36",
      identity: {
        role: "opticalFilter",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent lists a filter FL between the last lens group and the image plane without saying whose it is. It stands 0.702 mm ahead of the image, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "A (FRONT)", fromSurface: "1", toSurface: "17" },
    { text: "F1", fromSurface: "19", toSurface: "22" },
    { text: "F2", fromSurface: "23", toSurface: "26" },
    { text: "R (REAR)", fromSurface: "27", toSurface: "33" },
  ],
  doublets: [
    { text: "D1", fromSurface: "15", toSurface: "17" }, // L18 + L19
    { text: "D2", fromSurface: "29", toSurface: "31" }, // L42 + L43
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.58, yScFill: 0.52 },
} satisfies LensDataV2Input;

export default LENS_DATA;
