import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — VOIGTLÄNDER APO-LANTHAR 28mm f/2 Aspherical VM        ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Data source: JP 2026-98935 A, Example 2 (Cosina Co., Ltd.).        ║
 * ║ 12 elements / 8 groups; four aspherical surfaces.                  ║
 * ║ Focus status: PUBLISHED. G1 and G2 move independently toward the   ║
 * ║ object; printed D11 (STO→S12) is 3.83→3.36 mm and D21 (S21→IMG)    ║
 * ║ is 18.21→20.28 mm. No close-focus reconstruction is introduced.    ║
 * ║                                                                    ║
 * ║ SOURCE MISPRINT: Table 6 prints d10 = 3.84; corrected to 3.48      ║
 * ║ (source.errata). The rows then sum to the stated TL 71.19 mm (71.55║
 * ║ as printed) and give f = 28.846 against 28.84 mm. The printed D11  ║
 * ║ and D21 rows are kept: infinity focus is 0.023 mm behind the plane.║
 * ║                                                                    ║
 * ║ SCALING: none. Radii, spacings, and asphere coefficients remain    ║
 * ║ at patent scale. The patent uses standard conic K.                 ║
 * ║                                                                    ║
 * ║ SEMI-DIAMETERS: inferred from the modeled F/2.06 stop, exact        ║
 * ║ meridional marginal/chief-ray envelopes through 37.02° half field, ║
 * ║ hand measurements of patent Fig. 3, and current geometry rules.     ║
 * ║ Relative element heights follow Fig. 3: L11/L12 are smaller than    ║
 * ║ L10, while L14/L15 step up behind L13 and L16 is only slightly      ║
 * ║ taller than the front L9 element.                                   ║
 * ║                                                                    ║
 * ║ STOP: the patent omits its diameter. The stop radius is derived    ║
 * ║ from the design f-number, F/2.06, using the                        ║
 * ║ 28.8463423 mm paraxial EFL computed from this prescription.        ║
 * ║                                                                    ║
 * ║ GLASS: names are catalog-equivalent matches or explicitly          ║
 * ║ disclosed proxies, not patent-stated vendors. L9 and L13r use      ║
 * ║ exact catalog curves; L16 uses a disclosed line-index proxy. APD   ║
 * ║ flags follow the six positions marked in Cosina's production       ║
 * ║ section, mapped by topology.                                       ║
 * ║                                                                    ║
 * ║ NOTE ON PARTIAL DISPERSION: Table 6 prints only the patent's       ║
 * ║ deviation ΔPgF = PgF − 0.64833 + 0.00180·νd (¶0061), which the     ║
 * ║ analysis quotes. `dPgF` is PgF minus the engine's normal line      ║
 * ║ (0.6438 − 0.001682·νd), with PgF recovered from the printed        ║
 * ║ ΔPgF. L10f, L12f and L16 keep the printed figure: it is within     ║
 * ║ 0.0003 of the engine-line value. Every element authors nC/nF/ng,   ║
 * ║ so the trace uses those indices and `dPgF` is an annotation.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 *
 * 2026-09-25 source recheck: Table 6 S17 is R=580.403, d=5.45 mm,
 * correcting 580.103/5.15. The earlier audit's S17 transcription and
 * calculations are superseded. No inferred plate is introduced.
 */

const LENS_DATA = {
  schema: 2,
  key: "voigtlander-apo-lanthar-28mm-f2-aspherical-vm",
  maker: "Voigtländer",
  name: "VOIGTLÄNDER APO-LANTHAR 28mm f/2 Aspherical VM",
  subtitle: "JP 2026-98935 A Example 2 — closest production match: VM 0.5 m focus state",

  catalog: {
    lensMounts: ["leica-m"],
    imageFormat: "135-full-frame",
    specs: [
      "12 ELEMENTS / 8 GROUPS",
      "28mm f/2 (PRODUCTION)",
      "f = 28.84mm / F2.06 (PATENT)",
      "2ω = 74.04°",
      "4 ASPHERICAL SURFACES",
      "6 / 12 APD GLASS ELEMENTS",
      "DOUBLE-FLOATING FOCUS",
    ],
    elementCount: 12,
    groupCount: 8,
    focalLengthMm: { marketing: 28, design: 28.846342 },
    fNumber: { marketing: 2, design: 2.06 },
    closeFocusM: { marketing: 0.5 },
  },

  source: {
    patentNumber: "JP 2026-98935 A",
    example: { label: "Example 2", id: "2" },
    patentYear: 2026,
    authors: ["Nozomu Mishima"],
    assignees: ["Cosina Co., Ltd."],
    errata: [
      {
        status: "corrected",
        surface: "10",
        field: "d",
        printed: 3.84,
        applied: 3.48,
        evidence: ["source-summary", "aberration-figure"],
        note: "Transposed digits. As printed the rows sum to 71.55 mm against the stated TL 71.19 mm and give f = 28.942 mm against 28.84 mm. With 3.48 they give 71.19 and 28.846 mm, and no spacing outside this air gap shortened by the same 0.36 mm restores f (D11, the other half of the gap, is printed for both focus states and its change matches the stated travel). Fig. 4 plots the 587.56 nm axial focus within 0.02 mm of the image plane over the whole aperture, where the printed value puts it 0.06–0.13 mm in front.",
      },
    ],
  },

  elements: [
    {
      id: 1,
      name: "L9",
      label: "Element 1",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.5168,
      vd: 64.2,
      focalLengthMm: -42.90144,
      glass: "H-K9LGT (CDGM) equivalent — 517642",
      apd: false,
      apdNote:
        "Patent ΔPgF = +0.0031 by the patent's line (PgF − 0.64833 + 0.00180·νd), implying PgF 0.535870; runtime dPgF +0.000054. This position is not one of the six APD elements marked in Cosina's production section.",
      role: "Front negative meniscus; both surfaces are aspherical and establish the wide-angle entrance geometry.",
      dPgF: 0.000054,
      nC: 1.5143265355014959,
      nF: 1.522376656476826,
      ng: 1.5266903171582615,
    },
    {
      id: 2,
      name: "L10f",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.8515,
      vd: 40.78,
      focalLengthMm: 52.423822,
      glass: "S-LAH89 (OHARA) equivalent — 852408",
      apd: false,
      apdNote:
        "Patent ΔPgF = -0.0054; this position is not one of the six APD elements marked in Cosina's production section.",
      role: "Positive half of the negative L10 cemented pair; high index bends the front bundle compactly.",
      cemented: "L10",
      dPgF: -0.0054,
      nC: 1.8453,
      nF: 1.86618,
      ng: 1.87807,
    },
    {
      id: 3,
      name: "L10r",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.7888,
      vd: 28.43,
      focalLengthMm: -36.365402,
      glass: "S-NBH58 (OHARA) equivalent — 789284",
      apd: "inferred",
      apdNote:
        "Cosina's production section marks this position as APD; the mapping is inferred from the matching Example 2 topology. Patent ΔPgF = +0.0037 by the patent's line (PgF − 0.64833 + 0.00180·νd), implying PgF 0.600856; runtime dPgF +0.004875.",
      role: "Negative half of L10; forms the net-negative G1b front corrector with L10f.",
      cemented: "L10",
      dPgF: 0.004875,
      nC: 1.78076,
      nF: 1.8085,
      ng: 1.82518,
    },
    {
      id: 4,
      name: "L11",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 2.001,
      vd: 29.13,
      focalLengthMm: 33.291042,
      glass: "TAFD55 (HOYA) equivalent — 001291",
      apd: false,
      apdNote:
        "Patent ΔPgF = +0.0036 by the patent's line (PgF − 0.64833 + 0.00180·νd), implying PgF 0.599496; runtime dPgF +0.004693. This position is not one of the six APD elements marked in Cosina's production section.",
      role: "Strong positive G1c singlet that recovers power after the negative front subsections.",
      dPgF: 0.004693,
      nC: 1.9910461402030342,
      nF: 2.025403881691904,
      ng: 2.0460011117376657,
    },
    {
      id: 5,
      name: "L12f",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.90043,
      vd: 37.37,
      focalLengthMm: 28.982846,
      glass: "TAFD37A (HOYA) equivalent — 900374",
      apd: false,
      apdNote:
        "Patent ΔPgF = -0.0044; this position is not one of the six APD elements marked in Cosina's production section.",
      role: "Positive half of the net-positive L12 cemented doublet immediately before the stop.",
      cemented: "L12",
      dPgF: -0.0044,
      nC: 1.8933260531486942,
      nF: 1.9174194697943583,
      ng: 1.9313130902894817,
    },
    {
      id: 6,
      name: "L12r",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.85451,
      vd: 25.15,
      focalLengthMm: -39.294469,
      glass: "NBFD25 (HOYA) equivalent — 855252",
      apd: "inferred",
      apdNote:
        "Cosina's production section marks this position as APD; the mapping is inferred from the matching Example 2 topology. Patent ΔPgF = +0.0072 by the patent's line (PgF − 0.64833 + 0.00180·νd), implying PgF 0.610260; runtime dPgF +0.008762.",
      role: "Negative partner in L12; balances the strong positive front component and secondary spectrum.",
      cemented: "L12",
      dPgF: 0.008762,
      nC: 1.8447296685445198,
      nF: 1.878699672495783,
      ng: 1.8994309735035382,
    },
    {
      id: 7,
      name: "L13f",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.72047,
      vd: 34.71,
      focalLengthMm: -12.673277,
      glass: "S-NBH8 (OHARA) equivalent — 720347",
      apd: "inferred",
      apdNote:
        "Cosina's production section marks this position as APD; the mapping is inferred from the matching Example 2 topology. Patent ΔPgF = -0.0025 by the patent's line (PgF − 0.64833 + 0.00180·νd), implying PgF 0.583352; runtime dPgF -0.002066.",
      role: "Strong negative front half of the net-negative L13 doublet behind the stop.",
      cemented: "L13",
      dPgF: -0.002066,
      nC: 1.71437,
      nF: 1.73512,
      ng: 1.74723,
    },
    {
      id: 8,
      name: "L13r",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.62846,
      vd: 59.17,
      focalLengthMm: 19.31697,
      glass: "J-PSKH8 (HIKARI) equivalent — 628592",
      apd: "inferred",
      apdNote:
        "Cosina's production section marks this position as APD; the mapping is inferred from the matching Example 2 topology. Patent ΔPgF = +0.0139 by the patent's line (PgF − 0.64833 + 0.00180·νd), implying PgF 0.555724; runtime dPgF +0.011448.",
      role: "Anomalous-dispersion positive partner in L13; combines with L13f into a weak net-negative unit.",
      cemented: "L13",
      dPgF: 0.011448,
      nC: 1.625268,
      nF: 1.635889,
      ng: 1.641791,
    },
    {
      id: 9,
      name: "L14",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.90525,
      vd: 35.04,
      focalLengthMm: 20.62574,
      glass: "S-LAH93 (OHARA) equivalent — 905350",
      apd: false,
      apdNote:
        "Patent ΔPgF = -0.0005 by the patent's line (PgF − 0.64833 + 0.00180·νd), implying PgF 0.584758; runtime dPgF -0.000105. This position is not one of the six APD elements marked in Cosina's production section.",
      role: "Strong positive G2b singlet and the principal positive-power component of the rear group.",
      dPgF: -0.000105,
      nC: 1.89768,
      nF: 1.92351,
      ng: 1.93862,
    },
    {
      id: 10,
      name: "L15f",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.55032,
      vd: 75.5,
      focalLengthMm: 33.539224,
      glass: "FCD705 (HOYA) equivalent — 550755",
      apd: "inferred",
      apdNote:
        "Cosina's production section marks this position as APD; the mapping is inferred from the matching Example 2 topology. Patent ΔPgF = +0.0277 by the patent's line (PgF − 0.64833 + 0.00180·νd), implying PgF 0.540130; runtime dPgF +0.023321.",
      role: "Low-dispersion positive half of L15; supplies the rear unit's strongest positive anomalous dispersion.",
      cemented: "L15",
      dPgF: 0.023321,
      nC: 1.5481010815705685,
      nF: 1.5553904824529587,
      ng: 1.559326656732765,
    },
    {
      id: 11,
      name: "L15r",
      label: "Element 11",
      type: "Biconcave Negative",
      nd: 1.72047,
      vd: 34.71,
      focalLengthMm: -23.541155,
      glass: "S-NBH8 (OHARA) equivalent — 720347",
      apd: "inferred",
      apdNote:
        "Cosina's production section marks this position as APD; the mapping is inferred from the matching Example 2 topology. Patent ΔPgF = -0.0025 by the patent's line (PgF − 0.64833 + 0.00180·νd), implying PgF 0.583352; runtime dPgF -0.002066.",
      role: "Negative partner in L15; makes the cemented pair net negative and controls rear-group color power.",
      cemented: "L15",
      dPgF: -0.002066,
      nC: 1.71437,
      nF: 1.73512,
      ng: 1.74723,
    },
    {
      id: 12,
      name: "L16",
      label: "Element 12",
      type: "Biconcave Negative (2× Asph)",
      nd: 1.8061,
      vd: 40.73,
      focalLengthMm: -129.492431,
      glass: "Unmatched (806407 class; HIKARI Q-LASF03S line-index proxy; no joint nd/νd/ΔPgF match)",
      apd: false,
      apdNote:
        "Patent ΔPgF = -0.0056; this position is not one of Cosina's six marked APD elements. nC/nF/ng use the disclosed Q-LASF03S proxy; no public candidate matches nd, νd, and ΔPgF jointly.",
      role: "Weak negative double-sided asphere near the image plane; final field and higher-order correction element.",
      dPgF: -0.0056,
      nC: 1.800166,
      nF: 1.819952,
      ng: 1.83121,
    },
  ],

  // Example 2, Fig. 3, PDF p. 24. Estimated rims clear the design beam. See the aperture audit.
  surfaces: [
    {
      label: "1A",
      R: 120.686,
      d: 1.2,
      sd: 11.5,
      medium: 1,
      asphere: { K: 0, A4: 1.563e-5, A6: -2.0081e-7, A8: 1.7924e-9, A10: -8.9064e-12, A12: 1.845e-14, A14: 0 },
    },
    {
      label: "2A",
      R: 18.667,
      d: 5.17,
      sd: 9.66,
      asphere: { K: 1.111, A4: -2.4287e-6, A6: -3.687e-7, A8: 2.3518e-9, A10: -1.5366e-11, A12: 0, A14: 0 },
    },
    { label: "3", R: -26.163, d: 3.1, sd: 9.5, medium: 2 },
    { label: "4", R: -17.394, d: 1.0, sd: 9.5, medium: 3 },
    { label: "5", R: -45.31, d: 0.3, sd: 9.5 },
    { label: "6", R: 35.585, d: 3.33, sd: 8.9, medium: 4 },
    { label: "7", R: -500.0, d: 0.31, sd: 8.9 },
    { label: "8", R: 51.264, d: 3.86, sd: 8.8, medium: 5 },
    { label: "9", R: -51.262, d: 1.0, sd: 8.8, medium: 6 },
    { label: "10", R: 98.206, d: 3.48, sd: 8.6 }, // printed 3.84; see source.errata
    { label: "STO", R: "flat" },
    { label: "12", R: -19.549, d: 1.0, sd: 9.0, medium: 7 },
    { label: "13", R: 17.5, d: 5.84, sd: 9.0, medium: 8 },
    { label: "14", R: -34.531, d: 0.3, sd: 9.0 },
    { label: "15", R: 36.135, d: 4.92, sd: 10.4, medium: 9 },
    { label: "16", R: -36.135, d: 0.15, sd: 10.4 },
    { label: "17", R: 580.403, d: 5.45, sd: 10.6, medium: 10 },
    { label: "18", R: -19.0, d: 1.0, sd: 10.6, medium: 11 },
    { label: "19", R: 161.504, d: 5.64, sd: 10.6 },
    { label: "20A", R: -116.659, d: 2.1, sd: 12, medium: 12, asphere: { K: 52.843, A4: -3.286e-5, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0 } },
    {
      label: "21A",
      R: 1000.0,
      sd: 12,
      asphere: { K: 0, A4: 4.4019e-6, A6: 4.5548e-8, A8: -6.0419e-11, A10: 1.081e-12, A12: -4.5187e-15, A14: 0 },
    },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 18.210 mm air gap after surface 21A ends within 0.023 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 0.5074,
    description:
      "PUBLISHED double-floating endpoints: G1 and G2 move independently toward the object; " +
      "D11 3.83→3.36 mm and BF 18.21→20.28 mm at the printed D0 = 428.00 mm, 0.5008 m from object to image.",
    // (moved from publishedStations) The close-focus row is source-tabulated.
    published: [1],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 428,
        distanceReference: "first-surface",
        source:
          "JP 2026-98935 A, Example 2, Table 7, 最短撮影距離 column (PDF p. 17): D0=428.00 mm is the object-to-first-surface gap (Table 6, OBJ row, PDF p. 15); D11=3.36 mm, D21=20.28 mm.",
      },
    ],
  },

  gaps: {
    STO: { label: "D11", values: [[3.83, 3.36]] },
    "21A": { label: "BF", values: [[18.21, 20.28]] },
  },

  aperture: { nominalFNumber: 2.06, fStops: [2.06, 2.8, 4, 5.6, 8, 11, 16], blades: 12 },

  groups: [
    { text: "G1a", fromSurface: "1A", toSurface: "2A" },
    { text: "G1b", fromSurface: "3", toSurface: "5" },
    { text: "G1c", fromSurface: "6", toSurface: "10" },
    { text: "G2a", fromSurface: "12", toSurface: "14" },
    { text: "G2b", fromSurface: "15", toSurface: "16" },
    { text: "G2c", fromSurface: "17", toSurface: "21A" },
  ],
  doublets: [
    { text: "L10", fromSurface: "3", toSurface: "5" },
    { text: "L12", fromSurface: "8", toSurface: "10" },
    { text: "L13", fromSurface: "12", toSurface: "14" },
    { text: "L15", fromSurface: "17", toSurface: "19" },
  ],

  layout: { yScFill: 0.42 },
} satisfies LensDataV2Input;

export default LENS_DATA;
