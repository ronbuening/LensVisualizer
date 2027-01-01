import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — FUJIFILM FUJINON GF 50mm f/3.5 R LM WR                        ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║ Source: US 2020/0166730 A1, Example 1 (FUJIFILM Corporation).             ║
 * ║ 9 elements / 6 physical air-separated groups; 3 functional groups.        ║
 * ║ One aspherical element (L25), with aspherical surfaces 11A and 12A.        ║
 * ║                                                                            ║
 * ║ Focus status: CONSTRAINED_RECONSTRUCTION.                                  ║
 * ║ Infinity and the 2000 mm object-to-surface-1 state are patent-published.   ║
 * ║ The 0.55 m production endpoint is code-solved with only G2 translating    ║
 * ║ objectward, preserving DD[4] + DD[12] = 12.22 mm.                         ║
 * ║                                                                            ║
 * ║ PP normalization: patent surfaces 17-18 are an optional filter/cover       ║
 * ║ plate and are omitted. Surface 16 therefore carries the patent's 22.01 mm ║
 * ║ air-equivalent Bf directly to the image plane.                             ║
 * ║ The 2000 mm keyframe focusT is referenced to the restored physical focal   ║
 * ║ plane before normalization against the production 0.55 m MFD.              ║
 * ║                                                                            ║
 * ║ Scaling: none. The 48.57 mm patent design is retained rather than scaled   ║
 * ║ to the marketed 50 mm focal length.                                        ║
 * ║                                                                            ║
 * ║ Semi-diameters: Example 1 publishes no clear-aperture table. SDs are       ║
 * ║ figure-guided from rendered Fig. 1, constrained by the FNo-anchored        ║
 * ║ marginal ray, the 30.2° design chief ray, edge thickness, actual rim       ║
 * ║ slope, shared-band cross-gap intrusion, and off-axis containment. The      ║
 * ║ S8 optical rim is 9.8 mm from Fig. 1 at 600 dpi; S7 remains 7.5 mm.       ║
 * ║                                                                            ║
 * ║ Glass: the patent supplies only nd/vd. Vendor provenance is not published, ║
 * ║ so elements retain six-digit coordinate classes. nC/nF/ng/dPgF are        ║
 * ║ intentionally omitted rather than inferred from catalog identities.        ║
 * ║                                                                            ║
 * ║ Production identity/specification sources:                                 ║
 * ║ https://www.fujifilm-x.com/global/products/lenses/gf50mmf35-r-lm-wr/      ║
 * ║ https://dl.fujifilm-x.com/support/manual/lenses/lens_gf50mmf35_r_lm_wr_manual_01.pdf ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "fujifilm-fujinon-gf-50mm-f35-r-lm-wr",
  maker: "Fujifilm",
  name: "FUJIFILM FUJINON GF 50mm f/3.5 R LM WR",
  subtitle: "US 2020/0166730 A1 Example 1 — constrained 0.55 m focus reconstruction",

  catalog: {
    lensMounts: ["fujifilm-g"],
    imageFormat: "44x33",
    specs: [
      "9 ELEMENTS / 6 GROUPS",
      "50 mm MARKETED / 48.57 mm DESIGN",
      "f/3.5 MARKETED / FNo 3.56 DESIGN",
      "57.4° MARKETED / 60.4° DESIGN",
      "1 ASPHERICAL ELEMENT / 2 ASPHERICAL SURFACES",
    ],
    elementCount: 9,
    groupCount: 6,
    focalLengthMm: { marketing: 50, design: 48.5718107949774 },
    fNumber: { marketing: 3.5, design: 3.56 },
  },

  source: {
    patentNumber: "US 2020/0166730 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2020,
    authors: ["Ryosuke Nagami", "Tetsuya Ori"],
    assignees: ["Fujifilm Corporation"],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element L11",
      type: "Negative Meniscus (convex to object)",
      nd: 1.64769,
      vd: 33.84,
      focalLengthMm: -31.1588944784742,
      glass: "648338 class",
      role: "Negative member of the cemented G1 doublet.",
      diagramLabel: "L11",
      cemented: "D1",
    },
    {
      id: 2,
      name: "L12",
      label: "Element L12",
      type: "Positive Meniscus (convex to object)",
      nd: 1.8707,
      vd: 40.73,
      focalLengthMm: 21.9052313631572,
      glass: "871407 class",
      role: "Positive member of the cemented G1 doublet.",
      diagramLabel: "L12",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L21",
      label: "Element L21",
      type: "Biconcave Negative",
      nd: 1.61293,
      vd: 37.01,
      focalLengthMm: -19.8888939219658,
      glass: "613370 class",
      role: "Negative front member of the first cemented pair in moving focus group G2.",
      diagramLabel: "L21",
      cemented: "D2",
    },
    {
      id: 4,
      name: "L22",
      label: "Element L22",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 39.22,
      focalLengthMm: 14.6569594749403,
      glass: "883392 class",
      role: "Positive rear member of the first cemented pair in moving focus group G2.",
      diagramLabel: "L22",
      cemented: "D2",
    },
    {
      id: 5,
      name: "L23",
      label: "Element L23",
      type: "Biconcave Negative",
      nd: 1.54814,
      vd: 45.83,
      focalLengthMm: -21.9676180571308,
      glass: "548458 class",
      role: "Negative front member of the second cemented pair in moving focus group G2.",
      diagramLabel: "L23",
      cemented: "D3",
    },
    {
      id: 6,
      name: "L24",
      label: "Element L24",
      type: "Biconvex Positive",
      nd: 1.6516,
      vd: 58.55,
      focalLengthMm: 21.0071636606222,
      glass: "652585 class",
      role: "Positive rear member of the second cemented pair in moving focus group G2.",
      diagramLabel: "L24",
      cemented: "D3",
    },
    {
      id: 7,
      name: "L25",
      label: "Element L25",
      type: "Negative Meniscus (2× Asph; convex to image)",
      nd: 1.7725,
      vd: 49.5,
      focalLengthMm: -322.248421729342,
      glass: "773495 class",
      role: "Weak aspherical negative meniscus at the rear of moving focus group G2.",
      diagramLabel: "L25",
    },
    {
      id: 8,
      name: "L31",
      label: "Element L31",
      type: "Negative Meniscus (convex to image)",
      nd: 1.84667,
      vd: 23.79,
      focalLengthMm: -36.9196663946305,
      glass: "847238 class",
      role: "Negative front member of fixed rear group G3.",
      diagramLabel: "L31",
    },
    {
      id: 9,
      name: "L32",
      label: "Element L32",
      type: "Plano-Convex Positive",
      nd: 2.001,
      vd: 29.13,
      focalLengthMm: 62.4795204795205,
      glass: "001291 class",
      role: "High-index positive rear element of fixed rear group G3.",
      diagramLabel: "L32",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ── */
  // Fig. 1. S13–14 span about 37 px / 3.63 mm. L31 has a front land from 12.4 to 15.8 mm.
  surfaces: [
    { label: "1", R: 80.042, d: 1.03, sd: 9.8, medium: 1 },
    { label: "2", R: 16.036, d: 3.44, sd: 8.2, medium: 2 },
    { label: "3", R: 90.657, d: 3.21, sd: 8.2 },
    { label: "STO", R: "flat" },
    { label: "5", R: -29.212, d: 1.01, sd: 8.2, medium: 3 },
    { label: "6", R: 21.196, d: 3.89, sd: 8.2, medium: 4 },
    { label: "7", R: -30.375, d: 1.0, sd: 7.5 },
    { label: "8", R: -16.556, d: 1.05, sd: 9.8, medium: 5 },
    { label: "9", R: 45.149, d: 5.26, sd: 9.8, medium: 6 },
    { label: "10", R: -18.741, d: 1.19, sd: 10.0 },
    {
      label: "11A",
      R: -22.131,
      d: 1.5,
      sd: 12.2,
      medium: 7,
      asphere: {
        K: 0,
        A4: 6.9329378e-5,
        A6: 1.0209655e-6,
        A8: -4.7484147e-9,
        A10: -1.6184739e-11,
        A12: 1.9561961e-13,
        A14: -2.0998957e-16,
        A16: -1.6198261e-17,
        A18: 3.6331743e-19,
        A20: 2.3412194e-23,
        A5: -1.1194555e-5,
        A7: 4.710019e-8,
        A9: -3.7046349e-10,
        A11: 2.1199506e-12,
        A13: 5.5631129e-15,
        A15: 1.0517148e-16,
        A17: -3.1633953e-18,
        A19: -8.3331366e-21,
      },
    },
    {
      label: "12A",
      R: -25.008,
      sd: 12.2,
      asphere: {
        K: 0,
        A4: 9.3215004e-5,
        A6: 1.6898484e-6,
        A8: -5.9591306e-9,
        A10: 8.5503067e-12,
        A12: 2.1470193e-13,
        A14: -8.49189e-16,
        A16: -5.2589862e-18,
        A18: -1.6585141e-20,
        A20: -1.4985752e-21,
        A5: -1.5152273e-5,
        A7: 1.1019899e-8,
        A9: -3.712065e-10,
        A11: 2.0154094e-12,
        A13: 5.7714951e-15,
        A15: -1.6311106e-16,
        A17: -2.6370718e-20,
        A19: 2.6087053e-20,
      },
    },
    { label: "13", R: -24.341, d: 3.63, sd: 12.4, rimExtensionSd: 15.8, medium: 8 },
    { label: "14", R: -117.508, d: 4.62, sd: 15.8 },
    { label: "15", R: "flat", d: 4.86, sd: 21.5, medium: 9 },
    { label: "16", R: -62.542, d: 22.01, sd: 22.0 },
  ],
  sensorStack: {
    source: "airEquivalent",
    note: "The last gap includes the air-equivalent thickness of PP at surfaces 17–18. The source view omits its aberrations.",
  },

  focus: {
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 2000,
        distanceReference: "first-surface",
        source:
          "US20200166730A1, Example 1, Table 3, 2000 mm column; DD[4]=6.03, DD[12]=6.19 mm; ¶0086 (PDF p.21 (printed p.8); definition PDF p.20 (printed p.7)): 2000 mm.",
      },
    ],
    closeFocusM: 0.55,
    /* ── Focus mechanism ── */
    keyframes: [0, 0.265586159886505, 1],
    description:
      "Inner focus: G1, the stop, and G3 remain fixed while G2 translates toward the object. Infinity and the 2000 mm object-to-surface-1 row are patent-published; the 0.55 m endpoint is a mechanism-constrained reconstruction after PP-to-air-equivalent rear-plane normalization. The intermediate focus coordinate uses the restored physical focal-plane distance before PP compression.",
    // (moved from publishedStations) The intermediate focus row is source-tabulated; the close endpoint is reconstructed.
    published: [1],
  },

  gaps: {
    STO: { label: "DD[4]", values: [[6.76, 6.03, 3.7816935793664]] },
    "12A": { label: "DD[12]", values: [[5.46, 6.19, 8.4383064206336]] },
  },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 3.56, fStops: [3.56, 4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32, blades: 9 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "3" },
    { text: "G2 (FOCUS)", fromSurface: "5", toSurface: "12A" },
    { text: "G3", fromSurface: "13", toSurface: "16" },
  ],
  doublets: [
    { text: "D1", fromSurface: "1", toSurface: "3" },
    { text: "D2", fromSurface: "5", toSurface: "7" },
    { text: "D3", fromSurface: "8", toSurface: "10" },
  ],

  /* ── Layout ── */
  layout: { yScFill: 0.72 },
} satisfies LensDataV2Input;

export default LENS_DATA;
