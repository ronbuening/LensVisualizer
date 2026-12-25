import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔════════════════════════════════════════════════════════════════════════════╗
 * ║          LENS DATA — Canon RF 24-105mm f/4-7.1 IS STM                  ║
 * ╠════════════════════════════════════════════════════════════════════════════╣
 * ║  Optical source: US 2021/0003831 A1, Example 1 / Numerical Example 1.  ║
 * ║  Production correlation: Canon RF 24-105mm F4-7.1 IS STM.              ║
 * ║  13 elements / 11 groups, 2 aspherical surfaces on one element.        ║
 * ║  Zoom: all six patent lens units move; B3B is the transverse IS unit.   ║
 * ║                                                                            ║
 * ║  FOCUS: INFINITY ONLY.                                                     ║
 * ║    The patent identifies negative Unit B4 as the focus unit but gives only ║
 * ║    infinity-focus zoom states. No close-focus spacing is modeled; all      ║
 * ║    [infinity, close] pairs are therefore identical.                        ║
 * ║                                                                            ║
 * ║  ZOOM MODEL:                                                               ║
 * ║    Variable gaps D2, D8, D19, D21, D23, and D25 are transcribed at         ║
 * ║    the patent wide/middle/tele positions. D19 + D21 is nearly conserved ║
 * ║    because B4 is the translating focus unit, but no close-focus row is   ║
 * ║    reconstructed from that mechanism evidence.                            ║
 * ║                                                                            ║
 * ║  REAR GLASS BLOCK GB:                                                      ║
 * ║    Patent surfaces 26-27 are GB, an optical filter/faceplate block         ║
 * ║    (1.50 mm, nd 1.51633, νd 64.1; S-BSL7 class). GB and d27 = 1.12 mm      ║
 * ║    are modeled in `rearPlates` (traced, not drawn). Surface 25 d stores    ║
 * ║    the patent d25 gap to GB: 11.12 / 34.65 / 35.56 mm; the paraxial        ║
 * ║    equivalent BF is 13.229 / 36.759 / 37.669 mm (patent BF 13.24 /         ║
 * ║    36.77 / 37.68).                                                         ║
 * ║                                                                            ║
 * ║  SCALE: none. Patent radii, thicknesses, and asphere coefficients remain ║
 * ║    at their native Example 1 scale. Patent k is the standard conic K.    ║
 * ║                                                                            ║
 * ║  SEMI-DIAMETERS: inferred, not patent-listed.                              ║
 * ║    SDs were derived from exact meridional on-axis pupil-edge rays and      ║
 * ║    the default 0.60-field off-axis bundle at all three zoom states, then   ║
 * ║    constrained by edge thickness, actual rim slope, shared-gap intrusion,  ║
 * ║    the patent Figure 1 silhouette, and the production 67 mm filter size.   ║
 * ║    Surfaces 1-8 and 22A-25 were raised to pass the traced chief ray to     ║
 * ║    the patent image heights: Y = 19.90 mm at wide (a design circle, 92%    ║
 * ║    of the corner) and 21.64 mm at middle and tele (2026-09-24              ║
 * ║    field-coverage audit).                                                  ║
 * ║                                                                            ║
 * ║  GLASS: d-line nd/νd are patent data. Vendor identity is unresolved.      ║
 * ║    Coordinate-compatible curves are qualified proxies; 1.53110/55.9 aspheric  ║
 * ║    material uses a qualified E48R proxy after the 2026-10-31 follow-up.  ║
 * ║    nC/nF/ng/dPgF are omitted: the patent does not publish them, and       ║
 * ║    catalog curves do not identify a source melt or composition.           ║
 * ║                                                                            ║
 * ║  SOURCE CONFLICT: Table 1 condition (3) prints 0.975073 although the     ║
 * ║    stated f3A/|f2| evaluates to about 2.33746. The prescription is not   ║
 * ║    altered to force that conflicted conditional-expression row.          ║
 * ╚════════════════════════════════════════════════════════════════════════════╝
 */

// 2026-10-30 native Fig. 1: S1/S2 clear caps 24 mm; resolved outer shoulders
// S4 16.2 over clear 12.6 and S22A 12.8 over clear 11.9. No R/d or control edit.
const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "canon-rf-24-105mm-f4-71-is-stm",
  maker: "Canon",
  name: "CANON RF 24-105mm f/4-7.1 IS STM",
  subtitle: "US 2021/0003831 A1 Example 1 — production match to Canon RF 24-105mm F4-7.1 IS STM",

  catalog: {
    lensMounts: ["canon-rf"],
    imageFormat: "135-full-frame",
    specs: [
      "13 ELEMENTS / 11 GROUPS",
      "24-105mm f/4-7.1 (MARKETED)",
      "PATENT f = 24.72-101.85 mm",
      "PATENT F/4.11-7.31",
      "2 ASPHERICAL SURFACES",
      "B3B OPTICAL IS",
    ],
    elementCount: 13,
    groupCount: 11,
    focalLengthMm: { marketing: [24, 105], design: [24.72, 101.85] },
  },

  source: {
    patentNumber: "US 2021/0003831 A1",
    example: { label: "Numerical Example 1", id: "1" },
    patentYear: 2021,
    authors: ["Yasuaki Hagiwara"],
    assignees: ["Canon Inc."],
    errata: [
      {
        status: "unresolved",
        note: "Table 1, PDF page 23 / printed 7, labels condition (3) f3A/|f2| and prints 0.975073 for Numerical Example 1. The source's unit focal values and retained prescription give about 49.846294/21.324965 = 2.337462; the printed value instead closely follows |f2|/f3 = 0.975069. Claim 3, PDF page 24 / printed 8, repeats the f3A/|f2| definition and 0.50-to-1.30 range, so this is a genuine unresolved source condition/table conflict. No unique equation or prescription correction is established. Preserve all R/d/aspheres, glass, stops and controls. Structured qualification added 2026-10-30.",
      },
    ],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1 / B1",
      type: "Positive Meniscus",
      nd: 1.60311,
      vd: 60.6,
      indexReference: "d",
      focalLengthMm: 108.480453,
      glass: "603606 SK14-class — qualified coordinate-compatible spectral proxy; supplier and composition unresolved",
      apd: false,
      role: "Single positive element forming the first zoom unit B1.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2 / B2",
      type: "Negative Meniscus",
      nd: 1.90366,
      vd: 31.3,
      indexReference: "d",
      focalLengthMm: -20.029324,
      glass: "904313 class — qualified coordinate-compatible spectral proxy; supplier and composition unresolved",
      apd: false,
      role: "Leading negative element of the net-negative second zoom unit B2.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3 / B2",
      type: "Biconcave Negative",
      nd: 1.60311,
      vd: 60.6,
      indexReference: "d",
      focalLengthMm: -37.156145,
      glass: "603606 SK14-class — qualified coordinate-compatible spectral proxy; supplier and composition unresolved",
      apd: false,
      role: "Second negative element of B2.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4 / B2",
      type: "Positive Meniscus",
      nd: 1.84666,
      vd: 23.9,
      indexReference: "d",
      focalLengthMm: 34.151341,
      glass: "847239 class — qualified coordinate-compatible spectral proxy; supplier and composition unresolved",
      apd: false,
      role: "Positive rear element completing the net-negative B2 zoom unit.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5 / B3A",
      type: "Plano-Convex Positive",
      nd: 1.90366,
      vd: 31.3,
      indexReference: "d",
      focalLengthMm: 28.275015,
      glass: "904313 class — qualified coordinate-compatible spectral proxy; supplier and composition unresolved",
      apd: false,
      role: "Front positive element of subunit B3A, immediately ahead of its cemented pair.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6 / B3A",
      type: "Biconvex Positive",
      nd: 1.60311,
      vd: 60.6,
      indexReference: "d",
      focalLengthMm: 20.158387,
      glass: "603606 SK14-class — qualified coordinate-compatible spectral proxy; supplier and composition unresolved",
      apd: false,
      role: "Positive component of the cemented B3A pair.",
      cemented: "B3A-D1",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7 / B3A",
      type: "Biconcave Negative",
      nd: 1.90366,
      vd: 31.3,
      indexReference: "d",
      focalLengthMm: -11.913397,
      glass: "904313 class — qualified coordinate-compatible spectral proxy; supplier and composition unresolved",
      apd: false,
      role: "Negative component of the cemented B3A pair; the cemented pair is net negative.",
      cemented: "B3A-D1",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8 / B3B IS",
      type: "Negative Meniscus",
      nd: 1.91082,
      vd: 35.3,
      indexReference: "d",
      focalLengthMm: -38.055897,
      glass: "911353 class — qualified coordinate-compatible spectral proxy; supplier and composition unresolved",
      apd: false,
      role: "Negative component of the cemented image-stabilizing subunit B3B.",
      cemented: "B3B-IS",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9 / B3B IS",
      type: "Biconvex Positive",
      nd: 1.60311,
      vd: 60.6,
      indexReference: "d",
      focalLengthMm: 18.706681,
      glass: "603606 SK14-class — qualified coordinate-compatible spectral proxy; supplier and composition unresolved",
      apd: false,
      role: "Positive component that makes B3B net positive; B3B shifts transversely for optical IS.",
      cemented: "B3B-IS",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10 / B3C",
      type: "Plano-Convex Positive",
      nd: 1.60311,
      vd: 60.6,
      indexReference: "d",
      focalLengthMm: 51.123344,
      glass: "603606 SK14-class — qualified coordinate-compatible spectral proxy; supplier and composition unresolved",
      apd: false,
      role: "Single positive element forming subunit B3C.",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11 / B4 FOCUS",
      type: "Negative Meniscus",
      nd: 1.91082,
      vd: 35.3,
      indexReference: "d",
      focalLengthMm: -31.637406,
      glass: "911353 class — qualified coordinate-compatible spectral proxy; supplier and composition unresolved",
      apd: false,
      role: "Single negative fourth unit; the patent identifies B4 as the axial focus unit.",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12 / B5",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.5311,
      vd: 55.9,
      indexReference: "d",
      focalLengthMm: -103.73225,
      glass: "E48R (qualified spectral proxy; source composition and supplier unspecified)",
      apd: false,
      role: "Double-sided aspherical negative element forming the fifth zoom unit B5.",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13 / B6",
      type: "Biconvex Positive",
      nd: 1.84666,
      vd: 23.9,
      indexReference: "d",
      focalLengthMm: 76.673936,
      glass: "847239 class — qualified coordinate-compatible spectral proxy; supplier and composition unresolved",
      apd: false,
      role: "Single positive rear unit B6, immediately ahead of the rear GB block and image-space gap.",
    },
  ],

  /* ── Surface prescription ──
   * Flat optical planes use the project infinity-radius convention R = 1e15.
   * Surface 25 d is the patent d25 gap to the GB block, which is modeled in rearPlates.
   */
  /* (moved from asph) ── Aspherical surfaces ──
   * Patent equation uses the standard conic denominator with (1 + K), so K is direct.
   */
  surfaces: [
    { label: "1", R: 56.962, d: 6.4, sd: 24, medium: 1 },
    { label: "2", R: 421.715, sd: 24 },
    { label: "3", R: 142.374, d: 1.2, sd: 16.2, medium: 2 },
    { label: "4", R: 15.994, d: 8.29, sd: 12.6, rimExtensionSd: 16.2 },
    { label: "5", R: -85.062, d: 1, sd: 12.2, medium: 3 },
    { label: "6", R: 30.559, d: 0.17, sd: 12.2 },
    { label: "7", R: 24.88, d: 4.9, sd: 11.9, medium: 4 },
    { label: "8", R: 162.207, sd: 11.7 },
    { label: "9", R: 25.551, d: 2.3, sd: 7.5, medium: 5 },
    { label: "10", R: "flat", d: 0.82, sd: 7.3 },
    { label: "11", R: 16.661, d: 4.5, sd: 6.8, medium: 6 },
    { label: "12", R: -40.41, d: 0.7, sd: 6.6, medium: 7 },
    { label: "13", R: 14.796, d: 3.21, sd: 6.2 },
    { label: "STO", R: "flat", d: 1.82 },
    { label: "15", R: 23.294, d: 0.7, sd: 6.1, medium: 8 },
    { label: "16", R: 13.732, d: 4, sd: 6.1, medium: 9 },
    { label: "17", R: -56.31, d: 0.8, sd: 6 },
    { label: "18", R: 30.833, d: 1.9, sd: 5.8, medium: 10 },
    { label: "19", R: "flat", sd: 5.6 },
    { label: "20", R: 42.206, d: 0.7, sd: 5.5, medium: 11 },
    { label: "21", R: 16.989, sd: 5.4 },
    {
      label: "22A",
      R: -51.498,
      d: 2,
      sd: 11.9,
      rimExtensionSd: 12.8,
      medium: 12,
      asphere: { K: 0, A4: -1.57463e-4, A6: 1.04871e-6, A8: -1.26019e-9, A10: -4.88195e-11, A12: 2.09933e-13, A14: 0 },
    },
    {
      label: "23A",
      R: -800,
      sd: 12.8,
      asphere: { K: 0, A4: -1.4514e-4, A6: 1.09597e-6, A8: -5.39275e-9, A10: 6.43335e-12, A12: 1.24146e-14, A14: 0 },
    },
    { label: "24", R: 144.43, d: 3.6, sd: 16.1, medium: 13 },
    { label: "25", R: -116.569, sd: 16.5 },
  ],

  zoom: {
    /* (moved from nominalFno) ── Aperture configuration ──
     * Exact modeled/patent f-numbers control pupil and stop geometry at each published zoom state.
     */
    stations: [
      { focalLengthMm: 24.72, nominalFNumber: 4.11, published: true, label: "Wide" },
      { focalLengthMm: 66.67, nominalFNumber: 6.18, published: true },
      { focalLengthMm: 101.85, nominalFNumber: 7.31, published: true, label: "Tele" },
    ],
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.13,
    description:
      "Infinity focus only. The patent's Example 1 publishes infinity-focus zoom states only. B4 is the negative focusing unit, but no close-focus spacings are given, so focus travel is not modeled; zoom movement is. Canon's 0.13 m minimum manual-focus distance is product information.",
  },

  /* (moved from var) ── Zoom / focus spacings ──
   * Every pair is [infinity, close]. Focus is intentionally not reconstructed,
   * so each pair contains identical values at a given zoom position.
   */
  gaps: {
    "2": {
      label: "D2 (ZOOM)",
      values: [
        [1.44, 1.44],
        [19.55, 19.55],
        [32.15, 32.15],
      ],
    },
    "8": {
      label: "D8 (ZOOM)",
      values: [
        [24.94, 24.94],
        [4.11, 4.11],
        [0.7, 0.7],
      ],
    },
    "19": {
      label: "D19 / PRE-FOCUS (ZOOM)",
      values: [
        [2.5, 2.5],
        [3.87, 3.87],
        [4.03, 4.03],
      ],
    },
    "21": {
      label: "D21 / POST-FOCUS (ZOOM)",
      values: [
        [15.04, 15.04],
        [13.66, 13.66],
        [13.5, 13.5],
      ],
    },
    "23A": {
      label: "D23 (ZOOM)",
      values: [
        [1.16, 1.16],
        [2.75, 2.75],
        [19.87, 19.87],
      ],
    },
    "25": {
      label: "D25 / TO GB (ZOOM)",
      values: [
        [11.12, 11.12],
        [34.65, 34.65],
        [35.56, 35.56],
      ],
    },
  },

  aperture: { fStops: [4.11, 5.6, 6.18, 7.31, 8, 11, 16, 22, 32, 40], maxFNumber: 40, blades: 7 },

  /* ── Glass block GB (patent surfaces 26–27): traced, not drawn ── */
  rearPlates: [
    {
      label: "GB",
      thicknessMm: 1.5,
      nd: 1.51633,
      vd: 64.1,
      glass: "S-BSL7 — qualified coordinate-compatible spectral proxy; supplier and composition unresolved",
      gapAfterMm: 1.12,
      source: "US 2021/0003831 A1, Numerical Example 1 surfaces 26–27",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent calls the block an optical block corresponding to a filter, a faceplate, a low-pass filter or an infrared-cut filter.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "B1 (+)", fromSurface: "1", toSurface: "2" },
    { text: "B2 (-)", fromSurface: "3", toSurface: "8" },
    { text: "B3A (+)", fromSurface: "9", toSurface: "13" },
    { text: "B3B / IS (+)", fromSurface: "15", toSurface: "17" },
    { text: "B3C (+)", fromSurface: "18", toSurface: "19" },
    { text: "B4 / FOCUS (-)", fromSurface: "20", toSurface: "21" },
    { text: "B5 (-)", fromSurface: "22A", toSurface: "23A" },
    { text: "B6 (+)", fromSurface: "24", toSurface: "25" },
  ],
  doublets: [
    { text: "B3A-D1", fromSurface: "11", toSurface: "13" },
    { text: "B3B-IS", fromSurface: "15", toSurface: "17" },
  ],

  /* ── Layout ── */
  layout: { scFill: 0.7, yScFill: 0.68 },
} satisfies LensDataV2Input;

export default LENS_DATA;
