import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — VILTROX AF 35mm f/1.8 FE                                      ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║ Data source: CN 211955963 U, Example 1.                                   ║
 * ║ Production correlation: Viltrox AF 35/1.8 FE (Sony E / full frame).       ║
 * ║ Patent prescription: 10 elements, 8 air-separated groups, 4 aspheres.     ║
 * ║ Focus status: PUBLISHED. L31/G3 moves imageward by 5.591116 mm.           ║
 * ║                                                                            ║
 * ║ SOURCE NORMALIZATIONS:                                                     ║
 * ║   • Raw Table-1 row 8 is the physical aperture stop.                      ║
 * ║   • Raw row "STP" is modeled as physical refracting surface 11.          ║
 * ║   • Table-1 asphere type tags and Table-3 coefficient rows 13–16 are     ║
 * ║     shifted +1; claims/prose assign both faces of L23/L31, so they map    ║
 * ║     to corrected physical surfaces 12A–15A.                              ║
 * ║   • Patent paragraph [0091] says f/1.4, but Figs. 2 and 5 print Fno 1.8;  ║
 * ║     f/1.8 is used here and agrees with the production lens identity.       ║
 * ║                                                                            ║
 * ║ REAR PLATE: GL is traced in rearPlates at its physical source gaps:     ║
 * ║ 22.12 mm before, 2.00 mm / nd 1.52 / vd 64.2, 1.00 mm after.            ║
 * ║ IMAGE-PLANE RE-SOLVE (2026-11-03): the printed rows left infinity focus ║
 * ║ 0.552195 mm in front of the image plane. Back focus cannot absorb it    ║
 * ║ (the 0.3 m row's S15A/S16 rim would close), so L31 is re-solved at both ║
 * ║ rows: D1 1.00/5.92 → 0.242573/5.833689, D2 8.69/3.77 → 9.447427/3.856311║
 * ║ mm (∞ / 0.3 m from the first vertex). S19 22.12 mm is unchanged.        ║
 * ║                                                                            ║
 * ║ SEMI-DIAMETERS:                                                            ║
 * ║   No patent clear apertures are published. G1/G2 SDs follow Figure 1     ║
 * ║   optical rims, excluding mechanical edge extensions. G3/G4 retain their ║
 * ║   geometry-constrained estimates. The 11.25 mm S2/S3 shared band is set  ║
 * ║   by the 7.10 mm opposing convex-surface gap; the close-focus S15/S16    ║
 * ║   band is also geometry-bound.                                          ║
 * ║                                                                            ║
 * ║ FOCUS / MFD NOTE:                                                         ║
 * ║   The modeled endpoint is the patent's published nearest-focus row,       ║
 * ║   labeled 0.3 m and read from the first vertex; re-solved, it focuses at  ║
 * ║   0.3925 m object to image, which closeFocusM records. The production   ║
 * ║   lens is marketed with a 0.4 m minimum focus distance;                   ║
 * ║   catalog.closeFocusM keeps that marketing value,                         ║
 * ║   and it does not alter patent gaps.                                      ║
 * ║                                                                            ║
 * ║ Manufacturer sources:                                                     ║
 * ║   https://viltrox.com/pages/af-35-1-8-fe                                  ║
 * ║   https://www.viltrox.com.tw/product/viltrox-50mm-f1-8-fe-e-mount-lnvt3518fe/ ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

/* SD review: CN211955963U, PDF p. 17, Fig. 1, 600 dpi, 2026-09-10 UTC.
 * G1/G2 optical rims follow Fig. 1; S2/S3 retain the shared-gap cap.
 * Mechanical edge extensions are excluded from the inferred clear apertures.
 * Catalog names denote compatible spectral proxies; patent nd/vd and supplier uncertainty are retained.
 */
const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "viltrox-af-35f18-fe",
  maker: "Viltrox",
  name: "VILTROX AF 35mm f/1.8 FE",
  subtitle: "CN 211955963 U Example 1 — corrected stop/asphere row mapping; production match",

  catalog: {
    lensMounts: ["sony-fe"],
    imageFormat: "135-full-frame",
    specs: [
      "10 ELEMENTS / 8 GROUPS",
      "35 mm MARKETED / 34.801 mm MODELED EFL",
      "f/1.8",
      "63.2° FULL-FRAME VIEW",
      "2 ASPHERICAL ELEMENTS / 4 ASPHERICAL SURFACES",
      "PATENT 0.3 m FOCUS ROW / PRODUCTION MFD 0.4 m",
    ],
    elementCount: 10,
    groupCount: 8,
    focalLengthMm: { marketing: 35, design: 34.801033 }, // 34.545217 before the 2026-11-03 focus re-solve
    fNumber: { marketing: 1.8, design: 1.8 },
    closeFocusM: { marketing: 0.4 },
  },

  source: {
    patentNumber: "CN 211955963 U",
    example: { label: "Example 1", id: "1" },
    patentYear: 2020,
    authors: ["Liu Ruijun", "Chen Baofeng"],
    assignees: ["Shenzhen Leiying Photoelectric Technology Co., Ltd."],
  },

  /* ── Physical glass elements ── */
  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.49,
      vd: 70.42,
      focalLengthMm: -51.569159,
      glass: "N-FK5 (catalog-equivalent spectral proxy; supplier unresolved)",
      role: "Front negative collector in patent group G1.",
      diagramLabel: "L11",
    },
    {
      id: 2,
      name: "L12",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.85,
      vd: 22.73,
      focalLengthMm: -19.218309,
      glass: "Unmatched (nd 1.85, vd 22.73 high-index flint class)",
      role: "Negative member of the L12+L13 cemented pair in G1.",
      diagramLabel: "L12",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L13",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.83,
      vd: 37.22,
      focalLengthMm: 23.061403,
      glass: "Unmatched (nd 1.83, vd 37.22 high-index lanthanum/flint class)",
      role: "Positive member of the L12+L13 cemented pair in G1.",
      diagramLabel: "L13",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L14",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.85,
      vd: 23.78,
      focalLengthMm: 34.271775,
      glass: "Dense-flint class (nd 1.85, vd 23.78; vendor unresolved)",
      role: "Rear positive element of patent group G1, immediately before the stop.",
      diagramLabel: "L14",
    },
    {
      id: 5,
      name: "L21",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.7,
      vd: 30.05,
      focalLengthMm: -15.030855,
      glass: "E-FD15 (catalog-equivalent spectral proxy; supplier unresolved)",
      role: "Negative member of the L21+L22 cemented pair in G2.",
      diagramLabel: "L21",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L22",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.5,
      vd: 81.59,
      focalLengthMm: 37.804715,
      glass: "J-FK01A (catalog-equivalent spectral proxy; supplier unresolved)",
      role: "Positive low-dispersion member of the L21+L22 cemented pair in G2.",
      diagramLabel: "L22",
      cemented: "D2",
    },
    {
      id: 7,
      name: "L23",
      label: "Element 7",
      type: "Biconvex Positive (2× Asph)",
      nd: 1.81,
      vd: 41.01,
      focalLengthMm: 21.366331,
      glass: "K-VC89 (catalog-equivalent spectral proxy; supplier unresolved)",
      role: "Positive two-sided asphere completing G2 ahead of the focus group.",
      diagramLabel: "L23",
    },
    {
      id: 8,
      name: "L31",
      label: "Element 8",
      type: "Negative Meniscus (2× Asph)",
      nd: 1.69,
      vd: 53.15,
      focalLengthMm: -107.488959,
      glass: "K-VC80-M (catalog-equivalent spectral proxy; supplier unresolved)",
      role: "Single-element negative internal-focus group G3; translates imageward by 5.591116 mm (printed 4.92 mm).",
      diagramLabel: "L31",
    },
    {
      id: 9,
      name: "L41",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.49,
      vd: 81.59,
      focalLengthMm: 50.452742,
      glass: "Unmatched (ED-class 1.49/81.59; common 497816 family differs by delta-n about +0.007)",
      role: "Weak positive low-dispersion element in fixed rear group G4.",
      diagramLabel: "L41",
    },
    {
      id: 10,
      name: "L42",
      label: "Element 10",
      type: "Negative Meniscus",
      nd: 1.65,
      vd: 33.65,
      focalLengthMm: -60.447356,
      glass: "H-ZF1 (catalog-equivalent spectral proxy; supplier unresolved)",
      role: "Negative rear element of G4; its rear vertex is the active prescription's final refracting surface.",
      diagramLabel: "L42",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ──
   * Patent equation uses the standard conic constant K: K=0 is a spherical base.
   * Printed coefficient rows 13–16 are mapped to physical 12A–15A as documented above.
   */
  surfaces: [
    { label: "1", R: 133.7, d: 1.0, sd: 13.3, medium: 1 },
    { label: "2", R: 21.2, d: 7.1, sd: 11.25 },
    { label: "3", R: -22.02, d: 1.0, sd: 11.25, medium: 2 },
    { label: "4", R: 64.6, d: 5.71, sd: 12.4, medium: 3 },
    { label: "5", R: -26.11, d: 0.1, sd: 12.4 },
    { label: "6", R: 37.4, d: 4.36, sd: 13.5, medium: 4 },
    { label: "7", R: -124.7, d: 10.59, sd: 13.5 },
    { label: "STO", R: "flat", d: 4.83 },
    { label: "9", R: -22.62, d: 1.0, sd: 10.4, medium: 5 },
    { label: "10", R: 20.03, d: 5.05, sd: 11.6, medium: 6 },
    { label: "11", R: -307.54, d: 0.42, sd: 11.6 },
    {
      label: "12A",
      R: 55.48,
      d: 7.31,
      sd: 12.6,
      medium: 7,
      asphere: { K: 0, A4: -7.55e-6, A6: 3.58e-9, A8: -1.28e-11, A10: 1.11e-13, A12: 0, A14: 0 },
    },
    { label: "13A", R: -23.67, sd: 12.6, asphere: { K: 0, A4: 1.05e-5, A6: -5.18e-9, A8: -2.37e-11, A10: 3.64e-14, A12: 0, A14: 0 } },
    {
      label: "14A",
      R: 200.5,
      d: 1.0,
      sd: 15.5,
      medium: 8,
      asphere: { K: 0, A4: 9.27e-5, A6: -5.08e-7, A8: 1.65e-9, A10: -2.56e-12, A12: 0, A14: 0 },
    },
    { label: "15A", R: 54.03, sd: 15.5, asphere: { K: 0, A4: 1.03e-4, A6: -4.96e-7, A8: 1.57e-9, A10: -2.41e-12, A12: 0, A14: 0 } },
    { label: "16", R: 88.04, d: 7.12, sd: 15.8, medium: 9 },
    { label: "17", R: -33.46, d: 0.1, sd: 15.8 },
    { label: "18", R: 666.0, d: 1.0, sd: 15.8, medium: 10 },
    { label: "19", R: 37.08, d: 22.12, sd: 15.8 },
  ],

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.3925,
    description:
      "PUBLISHED patent focus: L31/G3 alone translates 5.591116 mm imageward (printed 4.92 mm); " +
      "D1 0.242573→5.833689 mm and D2 9.447427→3.856311 mm, with D1+D2=9.69 mm, re-solved for paraxial focus " +
      "(printed D1 1.00→5.92, D2 8.69→3.77 mm). The endpoint is the patent's 0.3 m row, measured from the first " +
      "vertex, which is 0.3925 m object to image; the production Viltrox lens is marketed at 0.4 m MFD.",
    // (moved from publishedStations) The close-focus row is source-tabulated.
    published: [1],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 300,
        distanceReference: "first-surface",
        source:
          "CN 211955963 U, Example 1, Table 2, ¶0078–0079 (PDF pp. 8), object-distance row 物距, 最近(0.3m) column: D1=5.92 mm, D2=3.77 mm. The patent does not define the distance reference; first-surface reference identified by the conjugate audit (audit-resolved), which rejects the other reference.",
      },
    ],
  },

  /* (moved from var) ── Published focus movement ── */
  gaps: {
    "13A": { label: "D1", values: [[0.242573, 5.833689]] }, // printed 1.00 / 5.92; both rows re-solved for paraxial focus
    "15A": { label: "D2", values: [[9.447427, 3.856311]] }, // printed 8.69 / 3.77; both rows re-solved for paraxial focus
  },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 1.8, fStops: [1.8, 2, 2.8, 4, 5.6, 8, 11, 16], blades: 9 },

  rearPlates: [
    {
      label: "GL",
      thicknessMm: 2.0,
      nd: 1.52,
      vd: 64.2,
      gapAfterMm: 1.0,
      source: "CN 211955963 U, Example 1 Table 1, surfaces 20–21",
      identity: {
        role: "opticalFilter",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent places a parallel glass plate acting as a filter between the last lens and the image plane without saying whose it is; it stands within 2 mm of the image, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  /* ── Functional groups and cemented pairs ── */
  groups: [
    { text: "G1 (+)", fromSurface: "1", toSurface: "7" },
    { text: "G2 (+)", fromSurface: "9", toSurface: "13A" },
    { text: "G3 (−)", fromSurface: "14A", toSurface: "15A" },
    { text: "G4 (+)", fromSurface: "16", toSurface: "19" },
  ],
  doublets: [
    { text: "L12+L13", fromSurface: "3", toSurface: "5" },
    { text: "L21+L22", fromSurface: "9", toSurface: "11" },
  ],

  /* ── Layout tuning ── */
  layout: { yScFill: 0.42 },
} satisfies LensDataV2Input;

export default LENS_DATA;
