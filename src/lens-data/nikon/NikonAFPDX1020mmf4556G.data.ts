import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔════════════════════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — Nikon AF-P DX NIKKOR 10-20mm f/4.5-5.6G VR                         ║
 * ╠════════════════════════════════════════════════════════════════════════════════════╣
 * ║  Data source: WO2021039813A1 / US20220269056A1, Example 2, Table 2.              ║
 * ║  Four-group negative-positive-negative-positive DX retrofocus zoom.              ║
 * ║  Production lens: 14 elements / 11 groups, with 3 aspherical elements.           ║
 * ║  Hybrid composite resin layers are modeled as separate optical material records, ║
 * ║  so the elements array has 16 records even though the production count is 14.     ║
 * ║                                                                                    ║
 * ║  Zoom variable gaps: D10, D20, D24, and BF.                                      ║
 * ║  Focus: G3 inner-focus pair L31-L32 moves image-side toward close focus.         ║
 * ║  Table 2 publishes only infinity zoom spacing; close-focus gaps below are a      ║
 * ║  first-order paraxial model fitted to Nikon's official 0.22 m MFD and fixed      ║
 * ║  image plane, not a patent-published cam table.                                  ║
 * ║                                                                                    ║
 * ║  No production scaling was applied: Table 2 is already a 10.31–19.39 mm design.  ║
 * ║  Semi-diameters are conservative renderer clear apertures inferred from paraxial ║
 * ║  marginal/chief-ray envelopes and constrained by edge-thickness and cross-gap    ║
 * ║  sag checks. They are not manufacturer-published clear apertures. Surfaces 1-5   ║
 * ║  were raised to pass the traced chief ray to the DX corner at the wide end       ║
 * ║  (55.2°; Table 2 prints Y = 14.25 mm at ω = 55.344°, labelled 2ω) in the         ║
 * ║  2026-09-24 field-coverage audit.                                                ║
 * ║  Figure 3: S6 extends to 12.6 mm; hybrid S3A land is not representable.                     ║
 * ║  All Table 2 theta_gF ratios are retained as converted dPgF values.            ║
 * ╚════════════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-af-p-dx-10-20mm-f45-56g-vr",
  maker: "Nikon",
  name: "NIKON AF-P DX NIKKOR 10-20mm f/4.5-5.6 G VR",
  subtitle: "WO2021039813A1 / US20220269056A1 Example 2",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "aps-c",
    specs: [
      "10-20 mm DX zoom",
      "14 elements / 11 groups; 3 aspherical elements",
      "Patent f = 10.310 / 14.992 / 19.394 mm",
      "Patent FNO = 4.625 / 5.233 / 5.828",
      "G3 internal focus; L23 VR group",
    ],
    elementCount: 14,
    groupCount: 11,
    focalLengthMm: { marketing: [10, 20], design: [10.30993, 19.39397] },
    fNumber: { marketing: 4.5, design: 4.625 },
  },

  source: {
    patentNumber: "WO 2021/039813 A1",
    example: { label: "Example 2", id: "2" },
    patentYear: 2021,
    authors: [
      "Masashi Yamashita",
      "Tomoki Ito",
      "Tomonori Kuribayashi",
      "Keigo Koida",
      "Satoshi Miwa",
      "Yoko Komatsubara",
      "Katsuya Watanabe",
      "Azuna Nonaka",
      "Ayumu Makida",
    ],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11g",
      label: "L11 glass body",
      type: "Negative Meniscus",
      nd: 1.7725,
      vd: 49.62,
      dPgF: -0.00853916, // Table 2 theta_gF=0.5518; engine normal-line conversion
      focalLengthMm: -31.83,
      glass: "J-LASF016 (catalog-compatible spectral proxy; production supplier unspecified)",
      role: "Glass substrate of the first composite negative meniscus in the retrofocus front group.",
      cemented: "H1",
    },
    {
      id: 2,
      name: "L11r",
      label: "L11 resin layer",
      type: "Composite resin asphere",
      nd: 1.56093,
      vd: 36.64,
      dPgF: 0.01092848, // Table 2 theta_gF=0.5931; engine normal-line conversion
      focalLengthMm: -79.44,
      glass: "Resin layer (patent nd/vd; formulation unresolved)",
      role: "Thin molded resin layer carrying the image-side aspherical surface of L11.",
      cemented: "H1",
    },
    {
      id: 3,
      name: "L12r",
      label: "L12 resin layer",
      type: "Composite resin asphere",
      nd: 1.55389,
      vd: 38.09,
      dPgF: 0.01306738, // Table 2 theta_gF=0.5928; engine normal-line conversion
      focalLengthMm: -484.48,
      glass: "Resin layer (patent nd/vd; formulation unresolved)",
      role: "Thin molded resin layer carrying the object-side aspherical surface of L12.",
      cemented: "H2",
    },
    {
      id: 4,
      name: "L12g",
      label: "L12 glass body",
      type: "Negative Meniscus",
      nd: 1.8061,
      vd: 40.97,
      dPgF: -0.00608846, // Table 2 theta_gF=0.5688; engine normal-line conversion
      focalLengthMm: -36.86,
      glass: "S-LAH53 (catalog-compatible spectral proxy; production supplier unspecified)",
      role: "Glass substrate of the second composite negative meniscus in G1.",
      cemented: "H2",
    },
    {
      id: 5,
      name: "L13",
      label: "L13",
      type: "Biconcave Negative",
      nd: 1.68348,
      vd: 54.8,
      dPgF: -0.00152640, // Table 2 theta_gF=0.5501; engine normal-line conversion
      focalLengthMm: -56.71,
      glass: "683548 - patent-specified glass (theta_gF=0.5501; unresolved)",
      apd: false,
      apdNote: "Source θgF=0.5501 is retained via dPgF; the near-normal conditional ratio does not establish anomalous material identity.",
      role: "Conditioned negative element in G1 for lateral-color and field correction.",
    },
    {
      id: 6,
      name: "L14",
      label: "L14",
      type: "Biconvex Positive",
      nd: 1.71736,
      vd: 29.57,
      dPgF: 0.00953674, // Table 2 theta_gF=0.6036; engine normal-line conversion
      focalLengthMm: 32.54,
      glass: "J-SF1 (catalog-compatible spectral proxy; production supplier unspecified)",
      role: "Positive balancing element at the rear of the net-negative first zoom group.",
    },
    {
      id: 7,
      name: "L21",
      label: "L21",
      type: "Biconvex Positive",
      nd: 1.72825,
      vd: 28.38,
      dPgF: 0.01083516, // Table 2 theta_gF=0.6069; engine normal-line conversion
      focalLengthMm: 13.75,
      glass: "J-SF10 (catalog-compatible spectral proxy; production supplier unspecified)",
      role: "Positive member of the pre-stop correcting doublet in G2.",
      cemented: "D1",
    },
    {
      id: 8,
      name: "L22",
      label: "L22",
      type: "Biconcave Negative",
      nd: 1.91082,
      vd: 35.25,
      dPgF: -0.00210950, // Table 2 theta_gF=0.5824; engine normal-line conversion
      focalLengthMm: -11.03,
      glass: "TAFD35 (catalog-compatible spectral proxy; production supplier unspecified)",
      role: "High-index negative member of the pre-stop correcting doublet in G2.",
      cemented: "D1",
    },
    {
      id: 9,
      name: "L23",
      label: "L23",
      type: "Positive Meniscus",
      nd: 1.5168,
      vd: 63.88,
      dPgF: -0.00035384, // Table 2 theta_gF=0.5360; engine normal-line conversion
      focalLengthMm: 54.75,
      glass: "N-BK7 (catalog-compatible spectral proxy; production supplier unspecified)",
      role: "Weak positive meniscus immediately before the stop; patent VR/decentering group.",
    },
    {
      id: 10,
      name: "L24",
      label: "L24",
      type: "Biconvex Positive",
      nd: 1.53172,
      vd: 48.78,
      dPgF: 0.00044796, // Table 2 theta_gF=0.5622; engine normal-line conversion
      focalLengthMm: 17.22,
      glass: "J-LLF6 (catalog-compatible spectral proxy; production supplier unspecified)",
      role: "Positive post-stop member of the principal G2 cemented doublet.",
      cemented: "D2",
    },
    {
      id: 11,
      name: "L25",
      label: "L25",
      type: "Negative Meniscus",
      nd: 1.91082,
      vd: 35.25,
      dPgF: -0.00210950, // Table 2 theta_gF=0.5824; engine normal-line conversion
      focalLengthMm: -49.18,
      glass: "TAFD35 (catalog-compatible spectral proxy; production supplier unspecified)",
      role: "High-index negative member of the post-stop G2 doublet.",
      cemented: "D2",
    },
    {
      id: 12,
      name: "L31",
      label: "L31",
      type: "Biconcave Negative",
      nd: 1.91082,
      vd: 35.25,
      dPgF: -0.00210950, // Table 2 theta_gF=0.5824; engine normal-line conversion
      focalLengthMm: -24.69,
      glass: "TAFD35 (catalog-compatible spectral proxy; production supplier unspecified)",
      role: "Main negative member of the internal focusing group G3.",
    },
    {
      id: 13,
      name: "L32",
      label: "L32",
      type: "Positive Meniscus",
      nd: 1.5168,
      vd: 63.88,
      dPgF: -0.00035384, // Table 2 theta_gF=0.5360; engine normal-line conversion
      focalLengthMm: 46.77,
      glass: "N-BK7 (catalog-compatible spectral proxy; production supplier unspecified)",
      role: "Positive meniscus following L31 in the internal focusing group.",
    },
    {
      id: 14,
      name: "L41",
      label: "L41",
      type: "Positive Meniscus (1× Asph)",
      nd: 1.5311,
      vd: 55.91,
      dPgF: 0.01864062, // Table 2 theta_gF=0.5684; engine normal-line conversion
      focalLengthMm: 148.46,
      glass: "531559 - patent-specified crown-like glass (theta_gF=0.5684; unresolved)",
      role: "Weak positive rear-group meniscus with image-side field-correction asphere.",
    },
    {
      id: 15,
      name: "L42",
      label: "L42",
      type: "Biconcave Negative",
      nd: 1.91082,
      vd: 35.25,
      dPgF: -0.00210950, // Table 2 theta_gF=0.5824; engine normal-line conversion
      focalLengthMm: -19.93,
      glass: "TAFD35 (catalog-compatible spectral proxy; production supplier unspecified)",
      role: "Negative member of the final rear cemented doublet.",
      cemented: "D3",
    },
    {
      id: 16,
      name: "L43",
      label: "L43",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.31,
      dPgF: 0.00356142, // Table 2 theta_gF=0.5291; engine normal-line conversion
      focalLengthMm: 19.12,
      glass: "J-FK5 (catalog-compatible spectral proxy; production supplier unspecified)",
      role: "Low-dispersion positive member of the final rear cemented doublet.",
      cemented: "D3",
    },
  ],

  surfaces: [
    { label: "1", R: 72.2152, d: 2.4, sd: 21.9, medium: 1 },
    { label: "2", R: 18.0784, d: 0.2, sd: 16.0, medium: 2 },
    {
      label: "3A",
      R: 12.8098,
      d: 13.5,
      sd: 15.7,
      asphere: {
        K: -0.961,
        A4: -1.1e-5,
        A6: -2.98e-8,
        A8: 1.59e-10,
        A10: 2.68e-13,
        A12: 0,
      },
    },
    {
      label: "4A",
      R: 38.7253,
      d: 0.2,
      sd: 12.6,
      medium: 3,
      asphere: {
        K: -0.792,
        A4: -3.6e-6,
        A6: 8.87e-8,
        A8: 2.1e-10,
        A10: -2.3e-13,
        A12: 0,
      },
    },
    { label: "5", R: 33.7793, d: 1.5, sd: 12.5, medium: 4 },
    { label: "6", R: 15.4957, d: 6.413, sd: 11.6, rimExtensionSd: 12.6 },
    { label: "7", R: -222.7658, d: 1.3, sd: 12.0, medium: 5 },
    { label: "8", R: 47.0349, d: 0.1, sd: 12.0 },
    { label: "9", R: 25.7276, d: 4.15, sd: 12.0, medium: 6 },
    { label: "10", R: -234.9661, sd: 12.0 },

    { label: "11", R: "flat", d: 1.1, sd: 7.0 },
    { label: "12", R: 24.5947, d: 2.55, sd: 6.7, medium: 7 },
    { label: "13", R: -16.154, d: 0.8, sd: 6.45, medium: 8 },
    { label: "14", R: 27.1775, d: 1.92, sd: 6.3 },
    { label: "15", R: -248.1745, d: 1.58, sd: 6.0, medium: 9 },
    { label: "16", R: -25.4538, d: 1.455, sd: 5.5 },
    { label: "STO", R: "flat", d: 1.802 },
    { label: "18", R: 21.5078, d: 3.28, sd: 5.7, medium: 10 },
    { label: "19", R: -15.0998, d: 0.9, sd: 6.1, medium: 11 },
    { label: "20", R: -23.4243, sd: 6.4 },

    { label: "21", R: -112.1885, d: 0.8, sd: 6.7, medium: 12 },
    { label: "22", R: 28.2245, d: 0.697, sd: 6.8 },
    { label: "23", R: 18.6097, d: 1.83, sd: 7.0, medium: 13 },
    { label: "24", R: 78.161, sd: 7.3 },

    { label: "25", R: -60.8267, d: 1.35, sd: 8.8, medium: 14 },
    {
      label: "26A",
      R: -34.6017,
      d: 0.6,
      sd: 9.0,
      asphere: {
        K: 0,
        A4: 5.66e-5,
        A6: 5.08e-8,
        A8: -2.05e-9,
        A10: 3.5e-11,
        A12: 0,
      },
    },
    { label: "27", R: -134.5982, d: 0.8, sd: 9.1, medium: 15 },
    { label: "28", R: 21.0465, d: 5.6, sd: 9.2, medium: 16 },
    { label: "29", R: -15.2651, sd: 9.5 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 10.30993, nominalFNumber: 4.625, published: true, label: "Wide" },
      { focalLengthMm: 14.99222, nominalFNumber: 5.233, published: true },
      { focalLengthMm: 19.39397, nominalFNumber: 5.828, published: true, label: "Tele" },
    ],
    apertureModel: "fixed-iris",
    step: 0.004,
  },
  sensorStack: {
    source: "airEquivalent",
    note: "The source describes filter FL without a separate layer in the modeled table. The last gap represents the path to the image in air.",
  },

  focus: {
    closeFocusM: 0.22,
    description:
      "Internal focus by G3 (L31-L32) moving image-side. Close-focus gaps are paraxially inferred from the official 0.22 m MFD because Example 2 publishes only infinity zoom spacings.",
  },

  gaps: {
    "10": {
      label: "D10",
      values: [
        [25.062, 25.062],
        [8.757, 8.757],
        [0.77, 0.77],
      ],
    },
    "20": {
      label: "D20",
      values: [
        [1.457, 2.120666],
        [2.644, 3.910275],
        [3.179, 5.243406],
      ],
    },
    "24": {
      label: "D24",
      values: [
        [5.723, 5.059334],
        [4.536, 3.269725],
        [4.001, 1.936594],
      ],
    },
    "29": {
      label: "BF",
      values: [
        [38.107, 38.107],
        [45.676, 45.676],
        [53.47, 53.47],
      ],
    },
  },

  aperture: { fStops: [4.625, 5.6, 8, 11, 16, 22, 29], maxFNumber: 29, blades: 7, bladeRoundedness: 0.7 },

  groups: [
    { text: "G1 (-)", fromSurface: "1", toSurface: "10" },
    { text: "G2 (+)", fromSurface: "11", toSurface: "20" },
    { text: "G3 IF (-)", fromSurface: "21", toSurface: "24" },
    { text: "G4 (+)", fromSurface: "25", toSurface: "29" },
  ],
  doublets: [
    { text: "H1", fromSurface: "1", toSurface: "3A" },
    { text: "H2", fromSurface: "4A", toSurface: "6" },
    { text: "D1", fromSurface: "12", toSurface: "14" },
    { text: "D2", fromSurface: "18", toSurface: "20" },
    { text: "D3", fromSurface: "27", toSurface: "29" },
  ],

  layout: { scFill: 0.55, yScFill: 0.44 },
} satisfies LensDataV2Input;

export default LENS_DATA;
