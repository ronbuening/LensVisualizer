import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔════════════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — Nikon AF-P DX NIKKOR 70-300mm f/4.5-6.3G ED VR             ║
 * ╠════════════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 2021/0026133 A1, Example 4, Table 4 (Nikon).           ║
 * ║  Patent prescription is entered at its native scale: f = 72.1, 135.0,   ║
 * ║  and 292.1 mm. No scaling has been applied.                             ║
 * ║                                                                            ║
 * ║  14 glass elements in 10 construction groups. Four zoom groups are       ║
 * ║  annotated as G1(+), G2(-), G3(+), and G4(+). Example 4 contains no      ║
 * ║  aspherical surfaces.                                                     ║
 * ║                                                                            ║
 * ║  Zoom variable gaps: D5, D10, D12, and BF.                               ║
 * ║  Focus: patent prose identifies G3/L31 as the objectward-moving focus    ║
 * ║  group, but Example 4 publishes only infinity-focus zoom spacing data.   ║
 * ║  Close-focus travel is therefore not modeled; zoom-only gaps use         ║
 * ║  identical [infinity, close] values at each zoom point.                  ║
 * ║                                                                            ║
 * ║  Semi-diameters are inferred. They were constrained by paraxial marginal ║
 * ║  and chief-ray envelopes, element edge thickness, front/rear SD ratio,   ║
 * ║  sd/|R| < 0.90, and signed cross-gap sag intrusion. The tightest         ║
 * ║  clearance is the L22 rear to L23 front air gap.                         ║
 * ║                                                                            ║
 * ║  Only the optical prescription is included: no sensor cover glass,       ║
 * ║  external filters, barrel mechanics, or VR actuator mechanics.           ║
 * ╚════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-afp-dx-70-300-f4563g",
  maker: "Nikon",
  name: "NIKON AF-P DX NIKKOR 70-300mm f/4.5-6.3 G ED VR",
  subtitle: "US 2021/0026133 A1 Example 4 — Nikon",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "aps-c",
    specs: [
      "70-300 mm marketed; 72.1-292.1 mm patent",
      "f/4.5-6.3 marketed; f/4.707-6.494 patent",
      "14 elements / 10 construction groups",
      "One ED-class element; no aspherical surfaces",
      "DX / APS-C image height 14.75 mm",
    ],
    elementCount: 14,
    groupCount: 10,
    focalLengthMm: { marketing: [70, 300], design: [72.0979, 292.1056] },
  },

  source: {
    patentNumber: "US 2021/0026133 A1",
    example: { label: "Example 4", id: "4" },
    patentYear: 2021,
    authors: [
      "Masashi Yamashita",
      "Tomoki Ito",
      "Hiroshi Yabumoto",
      "Hiroshi Yamamoto",
      "Satoshi Miwa",
      "Keisuke Tsubonoya",
      "Ayumu Makida",
      "Takeru Uehara",
    ],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "L11",
      type: "Biconvex Positive",
      nd: 1.5168,
      vd: 63.88,
      // Table 4 θgF = 0.536; ΔPgF uses 0.6438 - 0.001682νd.
      dPgF: -0.00035384,
      focalLengthMm: 150.7,
      glass:
        "517639 - crown glass (J-BK7 code match; patent nd=1.51680, vd=63.88); compatible spectral counterpart, production supplier unspecified",
      apd: false,
      role: "Front positive collector in G1.",
    },
    {
      id: 2,
      name: "L12",
      label: "L12",
      type: "Negative Meniscus",
      nd: 1.61155,
      vd: 31.26,
      // Table 4 θgF = 0.618; ΔPgF uses 0.6438 - 0.001682νd.
      dPgF: 0.02677932,
      focalLengthMm: -98.7,
      glass:
        "612313 — anomalous-dispersion flint class (patent nd=1.61155, νd=31.26, θgF=0.618; no exact public catalog match)",
      apd: "patent",
      apdNote:
        "Patent Table 4 θgF = 0.618, rounded to three decimals; ΔPgF = +0.02677932 against the engine normal line. Paragraphs 33–37 identify the specified lens anomaly, and paragraph 119 maps it to L12; no compatible catalog curve is assigned.",
      role: "Specified LZ glass in the front cemented achromat.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L13",
      label: "L13",
      type: "Positive Meniscus",
      nd: 1.51742,
      vd: 52.2,
      // Table 4 θgF = 0.558; ΔPgF uses 0.6438 - 0.001682νd.
      dPgF: 0.0020004,
      focalLengthMm: 87.5,
      glass:
        "E-CF6 (Hoya) — medium-dispersion crown (517522); compatible spectral counterpart, production supplier unspecified",
      apd: false,
      role: "Positive partner for L12 in the G1 cemented pair.",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L21",
      label: "L21",
      type: "Biconcave Negative",
      nd: 1.6968,
      vd: 55.52,
      // Table 4 θgF = 0.543; ΔPgF uses 0.6438 - 0.001682νd.
      dPgF: -0.00741536,
      focalLengthMm: -26.6,
      glass:
        "S-LAL14 (OHARA) — lanthanum crown (697555); compatible spectral counterpart, production supplier unspecified",
      apd: false,
      role: "Negative component of the G2 variator doublet.",
      cemented: "D2",
    },
    {
      id: 5,
      name: "L22",
      label: "L22",
      type: "Positive Meniscus",
      nd: 1.80809,
      vd: 22.74,
      // Table 4 θgF = 0.629; ΔPgF uses 0.6438 - 0.001682νd.
      dPgF: 0.02344868,
      focalLengthMm: 35.7,
      glass:
        "J-SFH1 (Hikari) — anomalous-dispersion dense flint (808227); compatible spectral counterpart, production supplier unspecified",
      apd: false,
      role: "High-index dense-flint partner in the G2 variator doublet.",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L23",
      label: "L23",
      type: "Biconcave Negative",
      nd: 1.85026,
      vd: 32.35,
      // Table 4 θgF = 0.595; ΔPgF uses 0.6438 - 0.001682νd.
      dPgF: 0.0056127,
      focalLengthMm: -48.2,
      glass:
        "J-LASF021 (Hikari) — dense lanthanum flint (850324); compatible spectral counterpart, production supplier unspecified",
      apd: false,
      role: "Rear negative element of the G2 variator group.",
    },
    {
      id: 7,
      name: "L31",
      label: "L31",
      type: "Biconvex Positive",
      nd: 1.58913,
      vd: 61.22,
      // Table 4 θgF = 0.540; ΔPgF uses 0.6438 - 0.001682νd.
      dPgF: -0.00082796,
      focalLengthMm: 70.5,
      glass:
        "S-BAL35 (OHARA) — barium crown (589612); compatible spectral counterpart, production supplier unspecified",
      apd: false,
      role: "Single-element internal focusing group G3.",
    },
    {
      id: 8,
      name: "L41",
      label: "L41",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.73,
      // Table 4 θgF = 0.537; ΔPgF uses 0.6438 - 0.001682νd.
      dPgF: 0.03066986,
      focalLengthMm: 40.4,
      glass:
        "J-FK01A (Hikari) — ED fluorophosphate crown (497817); compatible spectral counterpart, production supplier unspecified",
      apd: false,
      role: "ED-class positive element in the front doublet of G4.",
      cemented: "D3",
    },
    {
      id: 9,
      name: "L42",
      label: "L42",
      type: "Biconcave Negative",
      nd: 1.85026,
      vd: 32.35,
      // Table 4 θgF = 0.595; ΔPgF uses 0.6438 - 0.001682νd.
      dPgF: 0.0056127,
      focalLengthMm: -38.7,
      glass:
        "J-LASF021 (Hikari) — dense lanthanum flint (850324); compatible spectral counterpart, production supplier unspecified",
      apd: false,
      role: "Dense-flint partner for L41 in the ED rear corrector.",
      cemented: "D3",
    },
    {
      id: 10,
      name: "L43",
      label: "L43",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.31,
      // Table 4 θgF = 0.529; ΔPgF uses 0.6438 - 0.001682νd.
      dPgF: 0.00346142,
      focalLengthMm: 70.0,
      glass:
        "J-FK5 (Hikari) — low-dispersion crown (487703); compatible spectral counterpart, production supplier unspecified",
      apd: false,
      role: "Positive relay element ahead of the stop.",
    },
    {
      id: 11,
      name: "L44",
      label: "L44",
      type: "Positive Meniscus",
      nd: 1.801,
      vd: 34.92,
      // Table 4 θgF = 0.585; ΔPgF uses 0.6438 - 0.001682νd.
      dPgF: -0.00006456,
      focalLengthMm: 28.3,
      glass:
        "J-LAF016 (Hikari) — dense flint / lanthanum-flint (801349); compatible spectral counterpart, production supplier unspecified",
      apd: false,
      role: "Positive post-stop correction element.",
      cemented: "D4",
    },
    {
      id: 12,
      name: "L45",
      label: "L45",
      type: "Biconcave Negative",
      nd: 1.7,
      vd: 48.11,
      // Table 4 θgF = 0.560; ΔPgF uses 0.6438 - 0.001682νd.
      dPgF: -0.00287898,
      focalLengthMm: -15.9,
      glass:
        "J-LAF01 (Hikari) — high-index flint (700481); compatible spectral counterpart, production supplier unspecified",
      apd: false,
      role: "Negative partner in the post-stop cemented pair.",
      cemented: "D4",
    },
    {
      id: 13,
      name: "L46",
      label: "L46",
      type: "Biconvex Positive",
      nd: 1.60342,
      vd: 38.03,
      // Table 4 θgF = 0.583; ΔPgF uses 0.6438 - 0.001682νd.
      dPgF: 0.00316646,
      focalLengthMm: 35.8,
      glass:
        "F5 (Schott) — medium-index flint (603380); compatible spectral counterpart, production supplier unspecified",
      apd: false,
      role: "Rear positive relay and field-shape correction element.",
    },
    {
      id: 14,
      name: "L47",
      label: "L47",
      type: "Negative Meniscus",
      nd: 1.7725,
      vd: 49.62,
      // Table 4 θgF = 0.552; ΔPgF uses 0.6438 - 0.001682νd.
      dPgF: -0.00833916,
      focalLengthMm: -67.8,
      glass:
        "S-LAH66 (OHARA) — high-index lanthanum (773496); compatible spectral counterpart, production supplier unspecified",
      apd: false,
      role: "Final negative meniscus for field and ray-angle control.",
    },
  ],

  surfaces: [
    { label: "1", R: 93.841, d: 5.6, sd: 27.6, medium: 1 },
    { label: "2", R: -447.915, d: 0.2, sd: 27.0 },
    { label: "3", R: 112.303, d: 1.7, sd: 24.8, medium: 2 },
    { label: "4", R: 39.024, d: 8.0, sd: 24.2, medium: 3 },
    { label: "5", R: 262.5, sd: 23.8 },
    { label: "6", R: -239.035, d: 1.3, sd: 12.6, medium: 4 },
    { label: "7", R: 20.159, d: 4.0, sd: 12.0, medium: 5 },
    { label: "8", R: 61.046, d: 2.038, sd: 10.2 },
    { label: "9", R: -54.537, d: 1.4, sd: 10.2, medium: 6 },
    { label: "10", R: 167.455, sd: 11.1 },
    { label: "11", R: 102.636, d: 3.4, sd: 13.8, medium: 7 },
    { label: "12", R: -68.899, sd: 13.3 },
    { label: "13", R: 39.218, d: 5.5, sd: 12.0, medium: 8 },
    { label: "14", R: -39.212, d: 1.3, sd: 11.6, medium: 9 },
    { label: "15", R: 207.543, d: 0.2, sd: 11.5 },
    { label: "16", R: 51.63, d: 3.7, sd: 11.5, medium: 10 },
    { label: "17", R: -98.216, d: 0.9, sd: 11.3 },
    { label: "STO", R: "flat", d: 23.297 },
    { label: "19", R: -79.941, d: 3.3, sd: 10.4, medium: 11 },
    { label: "20", R: -17.991, d: 1.0, sd: 10.4, medium: 12 },
    { label: "21", R: 29.977, d: 2.0, sd: 10.3 },
    { label: "22", R: 35.573, d: 3.5, sd: 10.4, medium: 13 },
    { label: "23", R: -52.781, d: 6.6996, sd: 10.2 },
    { label: "24", R: -20.538, d: 1.2, sd: 10.3, medium: 14 },
    { label: "25", R: -34.657, sd: 10.1 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 72.1, nominalFNumber: 4.707, published: true, label: "Wide" },
      { focalLengthMm: 135.0, nominalFNumber: 4.863, published: true },
      { focalLengthMm: 292.1, nominalFNumber: 6.494, published: true, label: "Tele" },
    ],
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.006 mm of paraxial focus across the modeled zoom stations.",
  },

  focus: {
    closeFocusM: 1.1,
    description:
      "Internal focus by G3/L31 per patent prose; Example 4 publishes infinity zoom spacings only, so close-focus travel is not modeled in this transcription.",
  },

  gaps: {
    "5": {
      label: "D5",
      values: [
        [2.306, 2.306],
        [36.768, 36.768],
        [51.599, 51.599],
      ],
    },
    "10": {
      label: "D10",
      values: [
        [32.727, 32.727],
        [21.603, 21.603],
        [2.157, 2.157],
      ],
    },
    "12": {
      label: "D12",
      values: [
        [10.112, 10.112],
        [13.56, 13.56],
        [16.367, 16.367],
      ],
    },
    "25": {
      label: "BF",
      values: [
        [43.294, 43.294],
        [45.652, 45.652],
        [70.374, 70.374],
      ],
    },
  },

  aperture: { fStops: [4.5, 5.6, 6.3, 8, 11, 16, 22, 32], maxFNumber: 32, blades: 7 },

  groups: [
    { text: "G1 (+)", fromSurface: "1", toSurface: "5" },
    { text: "G2 (-)", fromSurface: "6", toSurface: "10" },
    { text: "G3 (+ focus)", fromSurface: "11", toSurface: "12" },
    { text: "G4 (+)", fromSurface: "13", toSurface: "25" },
  ],
  doublets: [
    { text: "D1", fromSurface: "3", toSurface: "5" },
    { text: "D2", fromSurface: "6", toSurface: "8" },
    { text: "D3", fromSurface: "13", toSurface: "15" },
    { text: "D4", fromSurface: "19", toSurface: "21" },
  ],

  layout: { scFill: 0.58, yScFill: 0.46 },
} satisfies LensDataV2Input;

export default LENS_DATA;
