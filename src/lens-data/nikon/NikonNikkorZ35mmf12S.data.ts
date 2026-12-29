import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * LENS DATA — NIKON NIKKOR Z 35mm f/1.2 S
 *
 * Data source: JP 2025-052870 A, Example 1 / Table 1 (Nikon; inventors Masaki Harada, Toshiyuki Shimada).
 * Native scale (patent f = 34.4 mm, FNo 1.23, ω = 32.7°, Y = 21.7 mm); no rescaling.
 * 17 elements / 15 groups, 5 aspherical surfaces on 4 elements (L12 both sides, L31 rear, L32 front, L44 front).
 * Example 1 is the patent's representative example (abstract figure). Example 2 has the same 17/15 layout with
 * f = 35.00 mm, so the production match is a structural inference, not a published identification.
 *
 * FOCUS: patent ¶[0120] — F1 (L21–L22, weak negative) and F2 (L31–L32, positive) both move toward the object
 * by different amounts; front group A and final group R are fixed. Table 1 publishes two states: infinity and
 * β = −0.1000 at d0 = 308.07 mm (object-to-image 472.1 mm, calculated from d0 + TL 163.987). The stored close
 * gaps are those patent values; F1 travels 5.351 mm and F2 3.677 mm. Production MFD (0.3 m) is not tabulated,
 * so `closeFocusM` records the patent state rather than the production minimum.
 *
 * BACK FOCUS: Table 1 lists d33 = 10.38 to a 1.6 mm filter FL (nd 1.51680, νd 64.1) and d35 = 1.00 to the
 * image. The last gap stores the physical d33 = 10.38 mm and FL is modeled in `rearPlates` (traced, not drawn);
 * its air-equivalent path 10.38 + 1.6/1.5168 + 1.00 = 12.434 mm equals the patent BFa (physical BF 12.98 mm).
 *
 * APERTURE: the stop radius is derived from the design f-number, `nominalFNumber` 1.23; the calculated
 * radius is 19.86 mm, matching the Fig. 1 stop tick marks (19.5–20.1 mm).
 *
 * NOTE ON SEMI-DIAMETERS: the patent lists no effective diameters. S1, L15–L17 and every rear-group rim
 * (19–33) are measured from Fig. 1 (infinity half, lower clean side; 0.1429 mm/px at 400 dpi from the
 * 151.008 mm S1–S33 vertex span), minus flat mounting annuli. Exceptions: 25A is held at 17.2 mm, just inside
 * the asphere's slope turnover (≈17.25 mm; the figure draws L32 to ≈19.3 mm), and S31's cap ends at 18.0 mm
 * (rim cut below), since the full cap would cross the L43/L44 air gap. S2–S8, S15–S16 and S17's cap end retain
 * the earlier estimates, which lie within ≈15 % of the figure. All rims pass the f/1.23 axial beam and the full-
 * field chief ray at both focus states.
 *
 * RIM CUTS (2026-10-27): Fig. 1 draws flat lands at the rims of the concave faces 7 (L14 front), 17 (L19 rear),
 * 31 (L43 rear) and 32A (L44 front); rimCutDepthMm puts their cut radii at 24.05, 22.01, 18.00 and 17.73 mm.
 * 17 and 31 take their partner face's rim (23.0 and 19.3 mm) with the cut at their old sd: the clear radius goes
 * from 22.0 to 22.0073 mm on 17 and from 18.0 to 17.9988 mm on 31, where the beams reach 19.4168 and 16.8163 mm.
 * Rim extension (2026-10-29): Fig. 1, p. 41, 14.198 native px/mm, shows L11's
 * rear cap ending short of its 31.2 mm rim (q about 0.826). S2 keeps its 26.3 mm
 * clear radius and adds rimExtensionSd 31.2, so its sphere never runs beyond R2.
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "nikon-nikkor-z-35f12s",
  maker: "Nikon",
  name: "NIKON NIKKOR Z 35mm f/1.2 S",
  subtitle: "JP 2025-052870 A EXAMPLE 1 — NIKON / HARADA, SHIMADA",

  catalog: {
    lensMounts: ["nikon-z"],
    imageFormat: "135-full-frame",
    specs: [
      "17 ELEMENTS / 15 GROUPS",
      "f = 34.4 mm (patent) · 35 mm (marketed)",
      "F/1.23 (patent) · F/1.2 (marketed)",
      "2ω ≈ 65.4° (patent) · 63° (marketed)",
      "3 ED + 1 ASPHERICAL ED + 3 ASPHERICAL ELEMENTS",
    ],
    elementCount: 17,
    groupCount: 15,
    focalLengthMm: { marketing: 35, design: 34.4 },
    fNumber: { marketing: 1.2, design: 1.23 },
  },

  source: {
    patentNumber: "JP 2025-052870 A",
    example: { label: "Numerical Example 1", id: "1" },
    patentYear: 2025,
    authors: ["Masaki Harada", "Toshiyuki Shimada"],
    assignees: ["Nikon Corporation"],
  },

  /* ── Elements ── */
  elements: [
    // ── Front Group A — Object-Side Subgroup AF (Negative) ──
    {
      id: 1,
      name: "L11",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.64,
      vd: 60.1,
      focalLengthMm: -60.5,
      glass: "S-BSM81 (OHARA catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Front diverging meniscus; begins negative AF subgroup. Image-side surface R1 = 31.1 mm is the steepest convex surface in the front section.",
    },
    {
      id: 2,
      name: "L12",
      label: "Element 2",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.5168,
      vd: 64.1,
      focalLengthMm: -137.7,
      glass: "J-BK7A (HIKARI catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Weak negative aspherical corrector; both surfaces carry polynomial profiles to manage higher-order spherical aberration and coma at f/1.23.",
    },
    {
      id: 3,
      name: "L13",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.92119,
      vd: 24.0,
      focalLengthMm: +99.5,
      glass: "FDS24 (HOYA catalog equivalent)",
      apd: false,
      role: "Ultra-high-index positive meniscus. Provides positive power with low Petzval contribution thanks to nd = 1.921. High dispersion balanced by downstream low-dispersion elements.",
    },
    {
      id: 4,
      name: "L14",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.738,
      vd: 32.3,
      focalLengthMm: -54.1,
      glass: "J-KZFH9 (HIKARI catalog equivalent)",
      apd: false,
      role: "Patent Ln1: negative lens adjacent to the four positive lenses. Object-side surface R2 = −38.6 mm is the steepest concave-toward-object surface in the front section. R1/R2 pair (with L11) controls Petzval sum.",
    },
    // ── Front Group A — Image-Side Subgroup AR (Positive) ──
    {
      id: 5,
      name: "L15",
      label: "Element 5",
      type: "Plano-Convex Positive",
      nd: 1.95375,
      vd: 32.3,
      focalLengthMm: +65.5,
      glass: "J-LASFH21 (HIKARI catalog equivalent; OHARA S-LAH98 / HOYA TAFD45 share the coordinate)",
      apd: false,
      role: "Patent Lens H (condition 1–2): ultra-high-index plano-convex. First of the four consecutive positive lenses (L1). Flat front surface; all refracting power from rear surface R = −62.5 mm.",
    },
    {
      id: 6,
      name: "L16",
      label: "Element 6",
      type: "Biconvex Positive (Symmetric)",
      nd: 1.59349,
      vd: 67.0,
      focalLengthMm: +78.4,
      glass: "J-PSKH4 (HIKARI catalog equivalent)",
      apd: false,
      role: "Low-dispersion phosphate crown (ED role inferred); second of four positive lenses (L2). Symmetric biconvex (R1 = +91.1, R2 = −91.1) minimizes coma. Shape factor (R22+R21)/(R22−R21) = 0.000.",
    },
    {
      id: 7,
      name: "L17",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.59349,
      vd: 67.0,
      focalLengthMm: +118.0,
      glass: "J-PSKH4 (HIKARI catalog equivalent)",
      apd: false,
      role: "Low-dispersion phosphate crown (ED role inferred); third of four positive lenses. Weaker positive power; meniscus form manages ray bundle convergence.",
    },
    {
      id: 8,
      name: "L18",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.59319,
      vd: 67.9,
      focalLengthMm: +64.5,
      glass: "J-PSKH1 (HIKARI catalog equivalent)",
      apd: false,
      role: "Low-dispersion phosphate crown (ED role inferred); fourth (last) of four positive lenses. Cemented to L19 to form achromatic doublet. Strong positive power (f = +64.5) before the negative corrector L19.",
      cemented: "D1",
    },
    {
      id: 9,
      name: "L19",
      label: "Element 9",
      type: "Biconcave Negative",
      nd: 1.738,
      vd: 32.3,
      focalLengthMm: -37.4,
      glass: "J-KZFH9 (HIKARI catalog equivalent)",
      apd: "patent",
      apdNote: "θgF = 0.5896 (patent-listed); condition (11) value = 0.657",
      role: "Patent Ln2: negative element at image side of front group. Cemented to L18 forming achromatic doublet (combined f = −98.6 mm). Patent condition (11) bounds its partial dispersion (θgF + 0.0021νd = 0.657) for axial-colour correction.",
      cemented: "D1",
      dPgF: 0.0001,
    },
    // ── Rear Group B — Focus Group F1 (Negative) ──
    {
      id: 10,
      name: "L21",
      label: "Element 10",
      type: "Plano-Concave Negative",
      nd: 1.72047,
      vd: 34.7,
      focalLengthMm: -53.1,
      glass: "N-KZFS8 (SCHOTT catalog equivalent; OHARA S-NBH8 shares the coordinate)",
      apd: false,
      role: "Strong negative; begins rear group by diverging beam. Concave toward object, flat on image side. Part of F1 focus group.",
    },
    {
      id: 11,
      name: "L22",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.59319,
      vd: 67.9,
      focalLengthMm: +73.0,
      glass: "J-PSKH1 (HIKARI catalog equivalent)",
      apd: false,
      role: "Positive element in F1 focus group. F1 combined focal length = −219.4 mm (very weak negative) — acts as aberration variator during focusing.",
    },
    // ── Rear Group B — Focus Group F2 (Positive) ──
    {
      id: 12,
      name: "L31",
      label: "Element 12",
      type: "Biconvex Positive (1× Asph)",
      nd: 1.59294,
      vd: 67.9,
      focalLengthMm: +78.9,
      glass: "J-PSKH1 family (HIKARI nearest; patent nd 1.59294 is 0.00025 below the catalog 1.59319)",
      apd: false,
      role: "Inferred aspherical ED element of the production spec (the only low-dispersion aspheric element). Rear surface (s24) aspherical. Focus group F2 — aspherical correction tracks with focus position.",
    },
    {
      id: 13,
      name: "L32",
      label: "Element 13",
      type: "Positive Meniscus (1× Asph)",
      nd: 1.77503,
      vd: 47.3,
      focalLengthMm: +93.4,
      glass: "M-TAF401 (HOYA spectral proxy; patent 1.77503 / 47.3, catalog 1.77377 / 47.17; supplier unspecified)",
      apd: false,
      role: "Second aspherical element in F2. Front surface (s25) aspherical with coefficients up to A16; its slope turns over near 17.25 mm, which caps the stored clear aperture.",
    },
    // ── Rear Group B — Final Group R (Negative) ──
    {
      id: 14,
      name: "L41",
      label: "Element 14",
      type: "Positive Meniscus",
      nd: 1.59319,
      vd: 67.9,
      focalLengthMm: +135.6,
      glass: "J-PSKH1 (HIKARI catalog equivalent)",
      apd: false,
      role: "Weak positive meniscus beginning the final group R.",
    },
    {
      id: 15,
      name: "L42",
      label: "Element 15",
      type: "Plano-Convex Positive",
      nd: 1.94594,
      vd: 17.98,
      focalLengthMm: +95.2,
      glass: "FDS18 / H-ZF75A family (946180)",
      apd: "patent",
      apdNote:
        "θgF = 0.6546 (patent-listed); condition (14) value = 0.692; strong anomalous partial dispersion for secondary spectrum correction",
      role: "Patent Lens Lp: ultra-high-index, ultra-high-dispersion glass with strong anomalous partial dispersion. Cemented to L43. Corrects secondary chromatic aberration near image plane.",
      cemented: "D2",
      dPgF: 0.041,
    },
    {
      id: 16,
      name: "L43",
      label: "Element 16",
      type: "Plano-Concave Negative",
      nd: 1.7888,
      vd: 28.4,
      focalLengthMm: -47.9,
      glass: "S-NBH58 (OHARA catalog equivalent)",
      apd: false,
      role: "Cemented to L42 forming negative achromat with anomalous dispersion correction (combined f = −102.7 mm). Flat junction; all negative power from rear surface R = +37.8.",
      cemented: "D2",
    },
    {
      id: 17,
      name: "L44",
      label: "Element 17",
      type: "Biconcave Negative (1× Asph)",
      nd: 1.62372,
      vd: 58.4,
      focalLengthMm: -156.1,
      glass: "624584 crown-class glass (no unique catalog match; patent 1.62372 / 58.4)",
      apd: false,
      role: "Final glass element. Front surface (s32) aspherical. Performs telecentricity correction and residual field aberration management.",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ── */
  surfaces: [
    // ── L11 (Negative meniscus) ──
    { label: "1", R: 163.28336, d: 2.5, sd: 31.2, medium: 1 },
    { label: "2", R: 31.10505, d: 13.39, sd: 26.3, rimExtensionSd: 31.2 },
    // ── L12 (Aspherical negative meniscus) ──
    {
      label: "3A",
      R: 149.89871,
      d: 3.0,
      sd: 27.0,
      medium: 2,
      asphere: {
        K: 0,
        A4: -1.9013e-6,
        A6: 5.9447e-9,
        A8: -7.3738e-12,
        A10: 6.8217e-15,
        A12: -2.333e-18,
      },
    },
    {
      label: "4A",
      R: 47.93253,
      d: 3.06,
      sd: 26.0,
      asphere: {
        K: 0,
        A4: -4.72665e-6,
        A6: 6.15115e-9,
        A8: -1.3635e-11,
        A10: 1.8812e-14,
        A12: -1.5668e-17,
        A14: 4.21e-21,
      },
    },
    // ── L13 (Ultra-high-index positive meniscus) ──
    { label: "5", R: 73.4831, d: 5.4, sd: 27.0, medium: 3 },
    { label: "6", R: 357.5441, d: 12.73, sd: 27.0 },
    // ── L14 (Negative meniscus, Ln1) ──
    { label: "7", R: -38.63142, d: 2.1, sd: 26.4, medium: 4, rimCutDepthMm: 8.4 },
    { label: "8", R: -1220.6706, d: 0.82, sd: 26.0 },
    // ── L15 (Plano-convex, Lens H) ──
    { label: "9", R: "flat", d: 7.85, sd: 27.5, medium: 5 },
    { label: "10", R: -62.49727, d: 0.3, sd: 27.5 },
    // ── L16 (Symmetric biconvex, ED) ──
    { label: "11", R: 91.13243, d: 10.25, sd: 27.9, medium: 6 },
    { label: "12", R: -91.13243, d: 0.2, sd: 27.9 },
    // ── L17 (Positive meniscus, ED) ──
    { label: "13", R: 54.79591, d: 6.75, sd: 26.0, medium: 7 },
    { label: "14", R: 240.05962, d: 0.2, sd: 26.0 },
    // ── L18 + L19 cemented doublet (D1) ──
    { label: "15", R: 116.72066, d: 10.25, sd: 24.0, medium: 8 },
    { label: "16", R: -55.03, d: 1.6, sd: 23.0, medium: 9 },
    { label: "17", R: 56.1782, d: 5.63, sd: 23.0, rimCutDepthMm: 4.49 },
    // ── Aperture Stop ──
    { label: "STO", R: "flat" },
    // ── L21 (Plano-concave negative, F1) ──
    { label: "19", R: -38.22319, d: 1.5, sd: 19.0, medium: 10 },
    { label: "20", R: "flat", d: 0.2, sd: 19.0 },
    // ── L22 (Biconvex positive, F1) ──
    { label: "21", R: 63.64177, d: 6.0, sd: 19.6, medium: 11 },
    { label: "22", R: -130.91271, sd: 19.6 },
    // ── L31 (Biconvex positive, aspherical ED, F2) ──
    { label: "23", R: 49.41555, d: 8.0, sd: 19.3, medium: 12 },
    {
      label: "24A",
      R: -821.27474,
      d: 3.13,
      sd: 19.3,
      asphere: {
        K: 0,
        A4: -1.45539e-5,
        A6: 3.33136e-8,
        A8: -7.3805e-11,
        A10: 1.2786e-13,
        A12: -1.3624e-16,
        A14: 8.2e-20,
        A16: -3.0514e-23,
      },
    },
    // ── L32 (Positive meniscus, aspherical, F2) ──
    {
      label: "25A",
      R: 65.70231,
      d: 3.75,
      sd: 17.2,
      medium: 13,
      asphere: {
        K: 0,
        A4: -1.73911e-5,
        A6: 2.29349e-8,
        A8: -7.947e-11,
        A10: 2.3428e-13,
        A12: -5.4062e-16,
        A14: 8.6287e-19,
        A16: -6.3291e-22,
      },
    },
    { label: "26", R: 690.07952, sd: 19.4 },
    // ── L41 (Positive meniscus, R group) ──
    { label: "27", R: 60.10155, d: 4.0, sd: 19.6, medium: 14 },
    { label: "28", R: 231.68418, d: 0.31, sd: 19.6 },
    // ── L42 + L43 cemented doublet (D2) ──
    { label: "29", R: 90.05931, d: 4.05, sd: 19.6, medium: 15 },
    { label: "30", R: "flat", d: 1.4, sd: 19.3, medium: 16 },
    { label: "31", R: 37.80163, d: 7.53, sd: 19.3, rimCutDepthMm: 4.56 },
    // ── L44 (Biconcave negative, aspherical, R group) ──
    {
      label: "32A",
      R: -124.60117,
      d: 2.0,
      sd: 19.0,
      medium: 17,
      rimCutDepthMm: 1.96,
      asphere: {
        K: 0,
        A4: -6.15151e-6,
        A6: -3.25835e-10,
        A8: 1.0856e-11,
        A10: -5.9078e-14,
      },
    },
    // Last gap: patent d33 = 10.38 mm to the filter group FL (modeled in `rearPlates` below).
    { label: "33", R: 448.63838, d: 10.38, sd: 19.0 },
  ],

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.472,
    description:
      "Floating internal focus: F1 (L21–L22, weak negative) and F2 (L31–L32, positive) both move toward the object by different amounts (patent: 5.351 mm and 3.677 mm to β = −0.10). Front group A and final group R are fixed. Close state is the patent's β = −0.10 conjugate (0.472 m object-to-image, calculated); production MFD is 0.3 m.",
    // (moved from publishedStations) The close-focus row is source-tabulated.
    published: [1],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 308.07,
        distanceReference: "first-surface",
        source:
          "JP 2025-052870 A, Numerical Example 1, Table 1 variable-spacing data, 至近距離 column, PDF p. 21: d0 = 308.07 mm; D22 [22]=3.693, D26 [26]=5.676, D18 [STO]=13.738 mm. Paragraph 0114 (PDF p. 18): 「ｄ０は物体から最も物体側のレンズ面の頂点までの光軸上の距離を示す。」",
      },
    ],
  },

  /* (moved from var) ── Variable air spacings (floating focus) ── */
  gaps: {
    STO: { label: "D18", values: [[19.089, 13.738]] }, // Table 1 d18 (infinity, β = −0.1000)
    "22": { label: "D22", values: [[2.019, 3.693]] },
    "26": { label: "D26", values: [[2.0, 5.676]] },
  },

  /* ── Aperture configuration ── */
  aperture: {
    nominalFNumber: 1.23,
    fStops: [1.23, 1.4, 1.8, 2, 2.5, 2.8, 3.5, 4, 5.6, 8, 11, 16],
    blades: 11,
    bladeRoundedness: 0.85,
  },

  /* ── Filter group FL (patent surfaces 34–35): traced, not drawn ── */
  rearPlates: [
    {
      label: "FL",
      thicknessMm: 1.6,
      nd: 1.5168,
      vd: 64.1,
      glass: "J-BK7A",
      gapAfterMm: 1.0,
      source: "JP 2025-052870 A, Example 1 / Table 1 surfaces 34–35",
      identity: {
        role: "opticalFilter",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent lists a filter FL between the last lens group and the image plane without saying whose it is. It stands 1 mm ahead of the image, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "FRONT A (+)", fromSurface: "1", toSurface: "17" },
    { text: "AF (−)", fromSurface: "1", toSurface: "8" },
    { text: "AR (+)", fromSurface: "9", toSurface: "17" },
    { text: "REAR B (+)", fromSurface: "19", toSurface: "33" },
    { text: "F1 (−)", fromSurface: "19", toSurface: "22" },
    { text: "F2 (+)", fromSurface: "23", toSurface: "26" },
    { text: "R (−)", fromSurface: "27", toSurface: "33" },
  ],
  doublets: [
    { text: "D1", fromSurface: "15", toSurface: "17" },
    { text: "D2", fromSurface: "29", toSurface: "31" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.5, yScFill: 0.38 },
} satisfies LensDataV2Input;

export default LENS_DATA;
