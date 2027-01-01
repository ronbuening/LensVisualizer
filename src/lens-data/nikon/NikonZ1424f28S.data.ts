/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║       LENS DATA — NIKON NIKKOR Z 14-24mm f/2.8 S                  ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: WO 2021/117563 A1, Example 4 (Table 4).            ║
 * ║  Inventors: Ohtake, Nonaka, Yuasa, Umeda (Nikon Corporation).     ║
 * ║  Priority: JP 2019-223165/223166, filed 10 December 2019.         ║
 * ║                                                                    ║
 * ║  Negative-lead retrofocus zoom, 16 elements / 11 groups.          ║
 * ║  G1(−) GA, G2(+) GF (focusing), G3(+) GC (image-side).          ║
 * ║  Zoom: all three groups move; 3 variable gaps (D8, D11, Bf).      ║
 * ║  Focus: G2 alone (cemented doublet L21+L22) moves rearward.       ║
 * ║  Constant aperture f/2.91 at all zoom positions.                  ║
 * ║                                                                    ║
 * ║  4 aspherical surfaces on 3 elements (1A, 2A, 4A, 27A).          ║
 * ║  4 ED elements: L13, L35, L37, L38 (J-FKH1 equivalent, νd 82.6). ║
 * ║                                                                    ║
 * ║  NOTE ON SCALING:                                                  ║
 * ║    Patent prescription at f_w = 14.42 mm, f_t = 23.29 mm.        ║
 * ║    Production marketed as 14-24 mm. No scaling applied.            ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Patent does not list SDs. G1 and G2 rims are measured from      ║
 * ║    Fig. 10 (wide state, 0.0784 mm/px from the 115.72 mm glass     ║
 * ║    span): L11 front 32.8 / rear curve end 21.4, L12 20.6 / 15.6,  ║
 * ║    L13–L14 16.9, G2 11.9–11.3 mm. Surface 4A's curve end stays at  ║
 * ║    15.6 mm (Fig. 10 draws it near 16.8 mm), above the Y = 21.6 mm  ║
 * ║    wide-end chief ray (15.23 mm, exact trace). G3 rims are         ║
 * ║    estimates that agree with Fig. 10 within about 15 % and are     ║
 * ║    retained.                                                       ║
 * ║                                                                    ║
 * ║  NOTE ON RIM CUTS (2026-10-27):                                    ║
 * ║    Fig. 10 ends the concave rear caps of L11 (2A) and L12 (4A) on  ║
 * ║    flat lands square to the axis. Both keep their rims uncut: 2A's ║
 * ║    21.4 mm and 15.6 mm optical caps remain unchanged. The new     ║
 * ║    rim extensions draw opaque lands to 32.8 / 20.6 mm; 27A also   ║
 * ║    extends its 12.0 mm cap to L40's 12.5 mm edge. Fig. 10 scale  ║
 * ║    is 12.76 native px/mm from its 115.72 mm vertex span.          ║
 * ║                                                                    ║
 * ║  NOTE ON APERTURE:                                                 ║
 * ║    Source FNO is 2.91 at both zoom ends while the stop rides in    ║
 * ║    G3, so the physical iris must open toward tele. The patent      ║
 * ║    lists no iris diameters; the builder infers the station         ║
 * ║    radii (about 7.97 / 9.00 / 9.58 / 10.58 mm) from f/2.91.        ║
 * ║                                                                    ║
 * ║  NOTE ON FOCUS KEYFRAMES:                                          ║
 * ║    Table 4 publishes infinity, β = 0.025 and closest rows at all  ║
 * ║    four stations. The β = 0.025 conjugates differ by station, so  ║
 * ║    focusPositions carries one keyframe per station conjugate;     ║
 * ║    each station's own published row is exact and its other three  ║
 * ║    intermediate values are interpolated on x = a·u / (1 − b·u)    ║
 * ║    through that station's two published finite states.            ║
 * ║    Source TL(T) = 132.362 conflicts with the tabulated gap sum    ║
 * ║    129.65 mm; the tabulated gaps are followed.                    ║
 * ║                                                                    ║
 * ║  NOTE ON CONIC CONSTANTS:                                          ║
 * ║    Patent uses κ convention (κ = 1 + K). Converted to standard    ║
 * ║    K: κ = 1.0 → K = 0 (sphere), κ = 0.0 → K = −1 (paraboloid).  ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

import type { LensDataV2Input } from "../../types/lensDataV2.js";

// Glass names are coordinate-compatible spectral proxies; the patent does not name production suppliers.
const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "nikon-z-14-24f28-s",
  maker: "Nikon",
  name: "NIKON NIKKOR Z 14-24mm f/2.8 S",
  subtitle: "WO 2021/117563 A1 Example 4 — Ohtake et al. / Nikon",

  catalog: {
    lensMounts: ["nikon-z"],
    imageFormat: "135-full-frame",
    specs: [
      "16 ELEMENTS / 11 GROUPS",
      "f = 14.4–23.3 mm (patent) / 14–24 mm (production)",
      "F/2.91 (constant)",
      "2ω = 115.2°–84.8°",
      "4 ASPHERICAL SURFACES (3 elements)",
      "4 ED ELEMENTS (νd = 82.6)",
    ],
    elementCount: 16,
    groupCount: 11,
    focalLengthMm: { marketing: [14, 24], design: [14.42, 23.29] },
    fNumber: { marketing: 2.8, design: 2.91 },
  },

  source: {
    patentNumber: "WO 2021/117563 A1",
    example: { label: "Example 4", id: "4" },
    patentYear: 2021,
    authors: ["Fumiaki Ohtake", "Azuna Nonaka", "Yoshiharu Yuasa", "Takeshi Umeda"],
    assignees: ["Nikon Corporation"],
  },

  /* ── Elements ── */
  elements: [
    // ── G1 (GA): Front negative group (f = −21.4 mm) ──
    {
      id: 1,
      name: "L11",
      label: "Element 1",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.58887,
      vd: 61.1,
      focalLengthMm: -30.7,
      glass: "S-BAL35 / L-BAL35 (OHARA)",
      apd: false,
      role: "Front dome — both surfaces aspherical with mm-scale departures. Controls distortion and oblique SA across 115° FOV.",
    },
    {
      id: 2,
      name: "L12",
      label: "Element 2",
      type: "Neg. Meniscus (1× Asph)",
      nd: 1.743104,
      vd: 49.4,
      focalLengthMm: -54.2,
      glass: "S-LAM60 (OHARA)",
      apd: false,
      role: "Secondary field corrector — rear surface aspherical (paraboloidal base) for coma and astigmatism control at extreme off-axis.",
    },
    {
      id: 3,
      name: "L13",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.49782,
      vd: 82.6,
      focalLengthMm: -65.3,
      glass: "J-FKH1 (HIKARI catalog equivalent; S-FPL51-class ED fluorophosphate, vendor unspecified)",
      apd: "patent",
      apdNote:
        "Patent ¶[0108] states L13 is made of anomalous-dispersion glass. Negative ED in front group — unusual placement for secondary lateral color correction.",
      role: "ED negative in front group — corrects secondary lateral chromatic aberration that cannot be addressed from rear group alone. Patent-identified anomalous dispersion element.",
    },
    {
      id: 4,
      name: "L14",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.737999,
      vd: 32.3,
      focalLengthMm: 47.7,
      glass: "J-KZFH9 (HIKARI catalog equivalent; patent code 738323, vendor unspecified)",
      apd: false,
      role: "Achromatization partner for L13 — dense flint compensates G1 divergence and provides primary chromatic correction.",
    },
    // ── G2 (GF): Focusing group (f = +105.3 mm) ──
    {
      id: 5,
      name: "L21",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 2.0006,
      vd: 25.4,
      focalLengthMm: -47.4,
      glass: "TAFD40 (HOYA) — ultra-high-index dense flint",
      apd: false,
      role: "Ultra-high-index negative in compact focusing doublet. nd = 2.0006 enables strong curvatures in minimal volume.",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L22",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.64769,
      vd: 33.7,
      focalLengthMm: 31.9,
      glass: "S-TIM22 (OHARA)",
      apd: false,
      role: "Positive partner in focusing doublet. G2 net power +105 mm — acts primarily as field lens with smooth pupil shift during focus.",
      cemented: "D1",
    },
    // ── G3 (GC): Image-side group (f = +39.3 mm) ──
    {
      id: 7,
      name: "L31",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.85,
      vd: 27.0,
      focalLengthMm: -61.8,
      glass: "J-LASFH23 (Hikari) — dense flint (850270)",
      apd: false,
      role: "Dense flint negative in pre-stop achromatic doublet D2.",
      cemented: "D2",
    },
    {
      id: 8,
      name: "L32",
      label: "Element 8",
      type: "Positive Meniscus",
      nd: 1.59349,
      vd: 67.0,
      focalLengthMm: 31.6,
      glass: "J-PSKH4 (HIKARI catalog equivalent; phosphate crown, vendor unspecified)",
      apd: false,
      role: "Crown positive in D2 — pre-corrects SA and coma before the stop. High-νd glass provides achromatic balance.",
      cemented: "D2",
    },
    {
      id: 9,
      name: "L33",
      label: "Element 9",
      type: "Biconcave Negative",
      nd: 1.95375,
      vd: 32.3,
      focalLengthMm: -19.4,
      glass: "S-LAH98 (OHARA)",
      apd: false,
      role: "Strongly negative lanthanum dense flint immediately behind stop — controls zonal SA and spherochromatism.",
      cemented: "D3",
    },
    {
      id: 10,
      name: "L34",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.84666,
      vd: 23.7,
      focalLengthMm: 23.4,
      glass: "S-TIH53 (OHARA)",
      apd: false,
      role: "Strongly positive titanium flint in D3 — thick-meniscus effect controls Petzval sum contribution.",
      cemented: "D3",
    },
    {
      id: 11,
      name: "L35",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.6,
      focalLengthMm: 34.8,
      glass: "J-FKH1 (HIKARI catalog equivalent; S-FPL51-class ED fluorophosphate, vendor unspecified)",
      apd: "patent",
      apdNote: "Patent-identified 'specific lens' — anomalous partial dispersion for primary LoCA correction.",
      role: "First ED positive behind stop — corrects primary and secondary longitudinal chromatic aberration at maximum marginal ray height.",
    },
    {
      id: 12,
      name: "L36",
      label: "Element 12",
      type: "Negative Meniscus",
      nd: 1.83481,
      vd: 42.7,
      focalLengthMm: -34.0,
      glass: "S-LAH55 (OHARA)",
      apd: false,
      role: "Lanthanum crown negative in ED achromatic doublet D4.",
      cemented: "D4",
    },
    {
      id: 13,
      name: "L37",
      label: "Element 13",
      type: "Positive Meniscus",
      nd: 1.49782,
      vd: 82.6,
      focalLengthMm: 42.9,
      glass: "J-FKH1 (HIKARI catalog equivalent; S-FPL51-class ED fluorophosphate, vendor unspecified)",
      apd: "patent",
      apdNote: "Patent-identified 'specific lens' — anomalous partial dispersion for lateral color correction.",
      role: "ED positive in D4 — corrects lateral chromatic aberration (lateral color), the dominant chromatic defect in ultra-wide retrofocus designs.",
      cemented: "D4",
    },
    {
      id: 14,
      name: "L38",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.6,
      focalLengthMm: 27.7,
      glass: "J-FKH1 (HIKARI catalog equivalent; S-FPL51-class ED fluorophosphate, vendor unspecified)",
      apd: "patent",
      apdNote: "Patent-identified 'specific lens' — anomalous partial dispersion.",
      role: "Fourth ED element — symmetric pairing with D4 (same glasses, reversed roles) distributes secondary spectrum correction.",
      cemented: "D5",
    },
    {
      id: 15,
      name: "L39",
      label: "Element 15",
      type: "Biconcave Negative",
      nd: 1.83481,
      vd: 42.7,
      focalLengthMm: -19.5,
      glass: "S-LAH55 (OHARA)",
      apd: false,
      role: "Lanthanum crown negative in D5 — provides negative Petzval curvature for field flattening.",
      cemented: "D5",
    },
    {
      id: 16,
      name: "L40",
      label: "Element 16",
      type: "Pos. Meniscus (1× Asph)",
      nd: 1.85108,
      vd: 40.1,
      focalLengthMm: 286.4,
      glass: "Q-LASFH58S (HIKARI catalog equivalent; mouldable lanthanum glass, vendor unspecified)",
      apd: false,
      role: "Rear field-correcting asphere — weak positive power with modest aspherical departure fine-tunes residual astigmatism, field curvature, and distortion.",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ── */
  // Patent uses κ convention: K = κ − 1
  // Surface 1: κ = 1.000 → K = 0 (sphere base)
  // Surface 2: κ = 0.000 → K = −1 (paraboloid base)
  // Surface 4: κ = 0.000 → K = −1 (paraboloid base)
  // Surface 27: κ = 1.000 → K = 0 (sphere base)
  surfaces: [
    // ── G1 (GA): Front negative group ──
    {
      label: "1A",
      R: 151.5,
      d: 3.0,
      sd: 32.8,
      medium: 1,
      asphere: {
        K: 0,
        A4: 4.5e-6,
        A6: -3.56e-9,
        A8: 2.17e-12,
        A10: -5.59e-16,
      },
    }, // L11 front (asph)
    {
      label: "2A",
      R: 16.04,
      d: 13.37,
      sd: 21.4,
      rimExtensionSd: 32.8,
      asphere: { K: -1, A4: 3.63e-6, A6: 7.91e-9, A8: 2.28e-11, A10: -1.36e-13, A12: 1.21e-16 },
    }, // L11 rear (asph) → air
    { label: "3", R: 88.74, d: 2.0, sd: 20.6, medium: 2 }, // L12 front
    {
      label: "4A",
      R: 27.44,
      d: 10.0,
      sd: 15.6,
      rimExtensionSd: 20.6,
      asphere: { K: -1, A4: 2.15e-5, A6: 2.23e-8, A8: 2.16e-11, A10: 1.77e-13, A12: -1.0e-16 },
    }, // L12 rear (asph) → air
    { label: "5", R: -74.77, d: 1.5, sd: 16.9, medium: 3 }, // L13 front (ED)
    { label: "6", R: 57.87, d: 0.15, sd: 16.9 }, // L13 rear → air
    { label: "7", R: 37.08, d: 5.77, sd: 16.9, medium: 4 }, // L14 front
    { label: "8", R: -644.56, sd: 16.9 }, // L14 rear → air [D8]

    // ── G2 (GF): Focusing group ──
    { label: "9", R: 32.64, d: 1.1, sd: 11.9, medium: 5 }, // L21 front
    { label: "10", R: 19.01, d: 5.3, sd: 11.6, medium: 6 }, // L21→L22 junction
    { label: "11", R: 210.3, sd: 11.3 }, // L22 rear → air [D11]

    // ── G3 (GC): Image-side group ──
    { label: "12", R: 28.61, d: 1.1, sd: 12.5, medium: 7 }, // L31 front
    { label: "13", R: 18.19, d: 6.08, sd: 12.0, medium: 8 }, // L31→L32 junction
    { label: "14", R: 522.9, d: 1.95, sd: 12.0 }, // L32 rear → air
    { label: "STO", R: "flat", d: 2.88 }, // Aperture stop; radius derived from the design f-number at each zoom station.
    { label: "16", R: -66.86, d: 1.1, sd: 11.5, medium: 9 }, // L33 front
    { label: "17", R: 25.72, d: 5.35, sd: 11.0, medium: 10 }, // L33→L34 junction
    { label: "18", R: -78.7, d: 0.4, sd: 11.5 }, // L34 rear → air
    { label: "19", R: 24.36, d: 6.27, sd: 12.0, medium: 11 }, // L35 front (ED)
    { label: "20", R: -54.74, d: 0.15, sd: 12.0 }, // L35 rear → air
    { label: "21", R: 43.1, d: 1.1, sd: 12.0, medium: 12 }, // L36 front
    { label: "22", R: 16.9, d: 4.4, sd: 11.5, medium: 13 }, // L36→L37 junction (ED)
    { label: "23", R: 73.95, d: 0.2, sd: 11.5 }, // L37 rear → air
    { label: "24", R: 31.23, d: 5.73, sd: 11.5, medium: 14 }, // L38 front (ED)
    { label: "25", R: -23.2, d: 1.1, sd: 11.5, medium: 15 }, // L38→L39 junction
    { label: "26", R: 55.41, d: 3.93, sd: 11.5 }, // L39 rear → air
    {
      label: "27A",
      R: -68.43,
      d: 2.0,
      sd: 12.0,
      rimExtensionSd: 12.5,
      medium: 16,
      asphere: {
        K: 0,
        A4: -2.41e-5,
        A6: -4.89e-8,
        A8: -1.02e-10,
        A10: -7.59e-13,
        A12: -3.14e-15,
      },
    }, // L40 front (asph)
    { label: "28", R: -54.15, sd: 12.5 }, // L40 rear → air [Bf]
  ],

  zoom: {
    /* (moved from zoomPositions) ── Zoom configuration ── */
    // (moved from publishedStations) Source-tabulated focus rows differ by zoom station.
    stations: [
      { focalLengthMm: 14.42, label: "Wide", published: true, publishedFocus: [4, 5] },
      { focalLengthMm: 18.0, published: true, publishedFocus: [3, 5] },
      { focalLengthMm: 20.0, published: true, publishedFocus: [2, 5] },
      { focalLengthMm: 23.29, label: "Tele", published: true, publishedFocus: [1, 5] },
    ],
    // Physical iris schedule inferred by tracing the source f/2.91 entrance pupil at each zoom station.
    step: 0.004,
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.083 mm of paraxial focus across the modeled zoom stations.",
  },

  /* ── Aperture configuration ── */
  focus: {
    closeFocusM: 0.28,
    /* ── Variable air spacings (zoom format) ── */
    // focusPositions = closest object-to-image distance ÷ each station's β = 0.025 object-to-image distance
    // (T, M2, M1, W in increasing order). Per station: [∞, u_T, u_M2, u_M1, u_W, closest]; the entry at the
    // station's own coordinate is the published β = 0.025 row, the other three intermediates are interpolated.
    // Bf is constant during focus (only changes with zoom).
    keyframes: [0, 0.2692, 0.3082, 0.3368, 0.404, 1],
    description:
      "Inner focus — G2 cemented doublet (L21+L22) moves toward image. D8 increases, D11 decreases; Bf unchanged during focus. Minimal focusing mass for fast, silent STM AF.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 4,
        objectDistanceMm: 553,
        distanceReference: "first-surface",
        source: "WO 2021/117563 A1, Example 4, Table 4, 可変間隔データ, 中間距離合焦状態 β = 0.025, W column; mm per ¶0077 (PDF p21), PDF p43: 物体距離 553; gaps (mm): 8=20.03, 11=9.77, 28=22.54. The first-surface reference is the one the conjugate audit identifies for the closest-focus states of the same table.",
      },
      {
        zoomStation: 0,
        keyframe: 5,
        objectDistanceMm: 141,
        distanceReference: "first-surface",
        source:
          "WO 2021/117563 A1, Example 4, Table 4, 可変間隔データ, 至近距離合焦状態, W column; mm per ¶0077 (PDF p21), PDF p43: 物体距離 141; gaps (mm): 8=22.29, 11=7.5, 28=22.54. Reference identified by the conjugate audit (audit-resolved).",
      },
      {
        zoomStation: 1,
        keyframe: 3,
        objectDistanceMm: 697,
        distanceReference: "first-surface",
        source: "WO 2021/117563 A1, Example 4, Table 4, 可変間隔データ, 中間距離合焦状態 β = 0.025, M1 column; mm per ¶0077 (PDF p21), PDF p43: 物体距離 697; gaps (mm): 8=11.12, 11=7.55, 28=27.74. The first-surface reference is the one the conjugate audit identifies for the closest-focus states of the same table.",
      },
      {
        zoomStation: 1,
        keyframe: 5,
        objectDistanceMm: 147,
        distanceReference: "first-surface",
        source:
          "WO 2021/117563 A1, Example 4, Table 4, 可変間隔データ, 至近距離合焦状態, M1 column; mm per ¶0077 (PDF p21), PDF p43: 物体距離 147; gaps (mm): 8=13.66, 11=5.02, 28=27.74. Reference identified by the conjugate audit (audit-resolved).",
      },
      {
        zoomStation: 2,
        keyframe: 2,
        objectDistanceMm: 777,
        distanceReference: "first-surface",
        source: "WO 2021/117563 A1, Example 4, Table 4, 可変間隔データ, 中間距離合焦状態 β = 0.025, M2 column; mm per ¶0077 (PDF p21), PDF p43: 物体距離 777; gaps (mm): 8=7.69, 11=6.52, 28=30.59. The first-surface reference is the one the conjugate audit identifies for the closest-focus states of the same table.",
      },
      {
        zoomStation: 2,
        keyframe: 5,
        objectDistanceMm: 149,
        distanceReference: "first-surface",
        source:
          "WO 2021/117563 A1, Example 4, Table 4, 可変間隔データ, 至近距離合焦状態, M2 column; mm per ¶0077 (PDF p21), PDF p43: 物体距離 149; gaps (mm): 8=10.37, 11=3.83, 28=30.59. Reference identified by the conjugate audit (audit-resolved).",
      },
      {
        zoomStation: 3,
        keyframe: 1,
        objectDistanceMm: 909,
        distanceReference: "first-surface",
        source: "WO 2021/117563 A1, Example 4, Table 4, 可変間隔データ, 中間距離合焦状態 β = 0.025, T column; mm per ¶0077 (PDF p21), PDF p43: 物体距離 909; gaps (mm): 8=3.46, 11=5.04, 28=35.22. The first-surface reference is the one the conjugate audit identifies for the closest-focus states of the same table.",
      },
      {
        zoomStation: 3,
        keyframe: 5,
        objectDistanceMm: 150,
        distanceReference: "first-surface",
        source:
          "WO 2021/117563 A1, Example 4, Table 4, 可変間隔データ, 至近距離合焦状態, T column; mm per ¶0077 (PDF p21), PDF p43: 物体距離 150; gaps (mm): 8=6.38, 11=2.13, 28=35.22. Reference identified by the conjugate audit (audit-resolved).",
      },
    ],
  },

  gaps: {
    "8": {
      label: "D8",
      values: [
        [19.11, 19.686, 19.781, 19.853, 20.03, 22.29],
        [10.32, 10.941, 11.043, 11.12, 11.308, 13.66],
        [6.94, 7.585, 7.69, 7.77, 7.964, 10.37],
        [2.78, 3.46, 3.571, 3.655, 3.86, 6.38],
      ],
    },
    "11": {
      label: "D11",
      values: [
        [10.68, 10.104, 10.009, 9.937, 9.77, 7.5],
        [8.35, 7.729, 7.627, 7.55, 7.362, 5.02],
        [7.26, 6.615, 6.52, 6.43, 6.236, 3.83],
        [5.72, 5.04, 4.929, 4.845, 4.64, 2.13],
      ],
    },
    "28": {
      label: "BF",
      values: [
        [22.54, 22.54, 22.54, 22.54, 22.54, 22.54],
        [27.74, 27.74, 27.74, 27.74, 27.74, 27.74],
        [30.59, 30.59, 30.59, 30.59, 30.59, 30.59],
        [35.22, 35.22, 35.22, 35.22, 35.22, 35.22],
      ],
    },
  },

  aperture: { nominalFNumber: 2.91, fStops: [2.91, 3.2, 3.5, 4, 4.5, 5, 5.6, 6.3, 8, 11, 16, 22], maxFNumber: 22 },

  /* ── Group & doublet annotations ── */
  groups: [
    { text: "G1 (GA) −21.4mm", fromSurface: "1A", toSurface: "8" },
    { text: "G2 (GF) +105.3mm", fromSurface: "9", toSurface: "11" },
    { text: "G3 (GC) +39.3mm", fromSurface: "12", toSurface: "28" },
  ],
  doublets: [
    { text: "D1", fromSurface: "9", toSurface: "11" },
    { text: "D2", fromSurface: "12", toSurface: "14" },
    { text: "D3", fromSurface: "16", toSurface: "18" },
    { text: "D4", fromSurface: "21", toSurface: "23" },
    { text: "D5", fromSurface: "24", toSurface: "26" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.55, yScFill: 0.5, maxAspectRatio: 1.2 },
} satisfies LensDataV2Input;

export default LENS_DATA;
