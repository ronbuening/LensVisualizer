import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — CANON EF-S 18-55mm f/3.5-5.6                                ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║  Source: JP2005092056A, Numerical Example 5 (Canon Inc.; Takeshi Nishimura).║
 * ║  Production correlation: Canon EF-S 18-55mm f/3.5-5.6.                    ║
 * ║  11 elements / 9 air-separated groups; 4 zoom groups (− + − +).           ║
 * ║  One aspherical surface: patent R19, stored here as R19A.                  ║
 * ║                                                                            ║
 * ║  SOURCE CORRECTION: The selected A publication prints R10 = Stop and       ║
 * ║  R11 = infinity. The patent architecture requires the finite rear surface  ║
 * ║  of L2a before the stop. R10 is therefore a constrained source correction, ║
 * ║  independently solved against all three printed focal lengths as           ║
 * ║  R10 = -44.181130175128175 mm. The stop is placed at the original R11      ║
 * ║  axial station. This value is a modeling inference, not a verbatim patent  ║
 * ║  radius. Source-summary and original Claim 5 support the missing-curvature ║
 * ║  problem, not the exact fitted digits. source.errata discloses the nonnumeric║
 * ║  printed Stop cell; no numerical printed radius is invented.                ║
 * ║                                                                            ║
 * ║  ZOOM: Patent gaps D8, D14, and D17 are stored on R8, R14, and R17.        ║
 * ║  R21 stores the independently computed paraxial BFD to the fixed image     ║
 * ║  plane at each zoom position. L1 reverses direction across the zoom range; ║
 * ║  L2 and L4 move essentially integrally at source precision.                ║
 * ║                                                                            ║
 * ║  FOCUS STATUS: CONSTRAINED_RECONSTRUCTION. The patent publishes L1         ║
 * ║  objectward focusing but no close-focus spacing rows. Close-focus D8 values║
 * ║  are code-solved at Canon's 0.28 m focal-plane-referenced MFD with the      ║
 * ║  image plane and L2-L4 fixed. R14, R17, and R21 are zoom-only.             ║
 * ║                                                                            ║
 * ║  APERTURE MODEL: Patent endpoint design F-numbers 3.59 and 5.99 are kept   ║
 * ║  separate from the marketed f/3.5-5.6 designation. For the unpublished     ║
 * ║  31.74 mm state, F/4.42103340096855 is a constrained interpolation: the    ║
 * ║  exact pre-stop physical semi-diameter is linearly interpolated between the║
 * ║  two endpoint stop semi-diameters, then inverted through the same exact     ║
 * ║  pre-stop trace. nominalFno therefore carries modeled design values.       ║
 * ║                                                                            ║
 * ║  SEMI-DIAMETERS: The patent publishes none for Example 5. Current caps use  ║
 * ║  native Fig.13 rim evidence (200 ppi, ~5.38 px/mm, practical +/-0.6 mm),    ║
 * ║  preserving gap-limited R4 clear11.8 with resolved outer shoulder17.0.     ║
 * ║  Earlier SDs were derived  ║
 * ║  from exact on-axis and 0.6-design-field marginal/chief-ray envelopes at   ║
 * ║  all three zoom positions and at infinity/0.28 m focus, then refined so    ║
 * ║  surviving full-field rays remain at every defined state. Edge thickness, ║
 * ║  actual rim slope, cross-gap intrusion, asphere height, and ray containment║
 * ║  were independently checked. All caps remain figure-based modeling values,║
 * ║  not published clear apertures. Current all-state qualifications: sidecars.║
 * ║                                                                            ║
 * ║  GLASS: The patent gives d-line nd/vd only. Glass strings therefore use    ║
 * ║  coordinate classes and qualified proxies, never proven vendor melts.    ║
 * ║  nC, nF, ng, and dPgF are intentionally omitted because the source does not║
 * ║  publish them and no historical melt identity is established.              ║
 * ║                                                                            ║
 * ║  No uniform scale is applied (s = 1). No sensor cover, filter, dummy plane, ║
 * ║  or mechanical part is included.                                           ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "canon-ef-s-18-55mm-f3p5-5p6",
  maker: "Canon",
  name: "CANON EF-S 18-55mm f/3.5-5.6",
  subtitle: "JP2005092056A Example 5 — matched to production EF-S 18-55mm f/3.5-5.6",

  catalog: {
    lensMounts: ["canon-ef-s"],
    imageFormat: "aps-c",
    specs: [
      "11 ELEMENTS / 9 GROUPS",
      "18-55mm MARKETED",
      "18.0006-54.9988mm COMPUTED EFL",
      "f/3.5-5.6 MARKETED",
      "F/3.59-5.99 PATENT ENDPOINTS",
      "1 ASPHERICAL SURFACE",
    ],
    elementCount: 11,
    groupCount: 9,
    /* ── Metadata ── */
    focalLengthMm: { marketing: [18, 55], design: [18, 55] },
    fNumber: { marketing: 3.5, design: 3.59 },
  },

  source: {
    patentNumber: "JP 2005-092056 A",
    example: { label: "Numerical Example 5", id: "5" },
    patentYear: 2005,
    authors: ["Takeshi Nishimura"],
    assignees: ["Canon Inc."],
    errata: [
      {
        status: "unresolved",
        note: "Example 5, PDF13, prints R10=Stop and R11=infinity, leaving no numerical rear radius for positive L2a before the stop. Retained R10=-44.181130175128175 mm and STO at the R11 station are a constrained reconstruction, not a verbatim source radius. A flat R10 trial gives EFL26.619393/58.475290/213.654255 versus printed18/31.74/55; retained gives18.000636/31.743253/54.998753. Independently Claim5, PDF2, defines positive L2a-stop-positive L2b and a .2-.6 power ratio: flat gives .133326, retained .398788, consistent with Table1 PDF14 .40. These source-summary/claims checks support a missing-curvature/label problem but do not prove the exact fitted digits. No numeric printed R is fabricated for the nonnumeric cell. Original reconstruction and controls retained; qualification added 2026-10-30.",
      },
      {
        status: "unresolved",
        note: "The original A publication internally varies ft/fw lower bound: paragraph0019 prints2.6 while Claim1 PDF2 and paragraph0025 print2.5. Claim5 PDF2 and Table1 PDF14 print denominator f1a although the surrounding definition names f2a for positive L2a. The contextual analysis evaluates f2/f2a and preserves the literal A-publication history; no family publication is substituted and no numeric prescription/control is changed.",
      },
    ],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "E1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      focalLengthMm: 181.904259,
      glass: "516641 class (vendor unresolved)",
      role: "Weak positive front element in negative zoom group L1.",
      diagramLabel: "E1",
    },
    {
      id: 2,
      name: "E2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.622992,
      vd: 58.2,
      indexReference: "d",
      focalLengthMm: -28.908043,
      glass: "623582 class (vendor unresolved)",
      role: "Strong negative element in L1.",
      diagramLabel: "E2",
    },
    {
      id: 3,
      name: "E3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.622992,
      vd: 58.2,
      indexReference: "d",
      focalLengthMm: -37.89218,
      glass: "623582 class (vendor unresolved)",
      role: "Second negative-power element in L1.",
      diagramLabel: "E3",
    },
    {
      id: 4,
      name: "E4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.84666,
      vd: 23.9,
      indexReference: "d",
      focalLengthMm: 50.253395,
      glass: "847239 class (vendor unresolved)",
      role: "Positive high-index element completing negative zoom group L1.",
      diagramLabel: "E4",
    },
    {
      id: 5,
      name: "E5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.572501,
      vd: 57.8,
      indexReference: "d",
      focalLengthMm: 57.992959,
      glass: "573578 class (vendor unresolved)",
      role: "Positive L2a element immediately before the aperture stop.",
      diagramLabel: "E5",
    },
    {
      id: 6,
      name: "E6",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.84666,
      vd: 23.9,
      indexReference: "d",
      focalLengthMm: -50.344005,
      glass: "847239 class (vendor unresolved)",
      role: "Negative member of the cemented L2b doublet.",
      diagramLabel: "E6",
      cemented: "L2b",
    },
    {
      id: 7,
      name: "E7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.2,
      indexReference: "d",
      focalLengthMm: 20.16452,
      glass: "487702 class (vendor unresolved)",
      role: "Strong positive crown member of the cemented L2b doublet.",
      diagramLabel: "E7",
      cemented: "L2b",
    },
    {
      id: 8,
      name: "E8",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.620041,
      vd: 36.3,
      indexReference: "d",
      focalLengthMm: -13.375923,
      glass: "620363 class (vendor unresolved)",
      role: "Negative member of zoom group L3 cemented doublet.",
      diagramLabel: "E8",
      cemented: "L3",
    },
    {
      id: 9,
      name: "E9",
      label: "Element 9",
      type: "Positive Meniscus",
      nd: 1.755199,
      vd: 27.5,
      indexReference: "d",
      focalLengthMm: 23.149031,
      glass: "755275 class (vendor unresolved)",
      role: "Positive member of zoom group L3 cemented doublet.",
      diagramLabel: "E9",
      cemented: "L3",
    },
    {
      id: 10,
      name: "E10",
      label: "Element 10",
      type: "Weak Negative Meniscus (1x Asph)",
      nd: 1.58306,
      vd: 30.2,
      indexReference: "d",
      focalLengthMm: -9994.646478,
      glass: "POLYCARB (published MISC catalog; qualified numerical polymer proxy; source chemistry and supplier unspecified)",
      role: "Near-zero-power first element of rear positive group L4; rear surface is aspherical.",
      diagramLabel: "E10",
    },
    {
      id: 11,
      name: "E11",
      label: "Element 11",
      type: "Positive Meniscus",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      focalLengthMm: 39.580844,
      glass: "516641 class (vendor unresolved)",
      role: "Final positive relay element in L4.",
      diagramLabel: "E11",
    },
  ],

  // Live Fig. 13 review: align L2b rims; keep R17 below the telephoto cross-gap limit.
  // 2026-10-30 native Fig.13 (PDF18): 200ppi original; 600ppi was 3x upsampling.
  // R4 retains its gap-limited clear11.8; the resolved optical blank shoulder reaches17.
  // E5/L3/rear caps follow native optical ink; leaders, cam arrows and image-plane bar excluded.
  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ── */
  surfaces: [
    { label: "R1", R: 93.97, d: 3.2, sd: 20.5, medium: 1 },
    { label: "R2", R: -184142.483, d: 0.12, sd: 20.5 },
    { label: "R3", R: 66.571, d: 1.6, sd: 17, medium: 2 },
    { label: "R4", R: 14.044, d: 7.82, sd: 11.8, rimExtensionSd: 17 },
    { label: "R5", R: -186.656, d: 1.2, sd: 12.5, medium: 3 },
    { label: "R6", R: 27.091, d: 0.12, sd: 12.5 },
    { label: "R7", R: 20.119, d: 2.9, sd: 12, medium: 4 },
    { label: "R8", R: 35.644, sd: 12 },
    { label: "R9", R: 131.721, d: 1.7, sd: 7, medium: 5 },
    // R10 printed Stop: retained missing-radius reconstruction; see source.errata, not a source numeral.
    { label: "R10", R: -44.181130175128175, d: 2.9, sd: 7 },
    { label: "STO", R: "flat", d: 2.5 },
    { label: "R12", R: 16.312, d: 0.8, sd: 7.8, medium: 6 },
    { label: "R13", R: 11.532, d: 4.75, sd: 7.8, medium: 7 },
    { label: "R14", R: -57.613, sd: 7.8 },
    { label: "R15", R: -33.004, d: 0.8, sd: 6.5, medium: 8 },
    { label: "R16", R: 11.18, d: 3.2, sd: 6.5, medium: 9 },
    { label: "R17", R: 27.194, sd: 6.5 },
    { label: "R18", R: -140.794, d: 1.5, sd: 9.5, medium: 10 },
    {
      label: "R19A",
      R: -144.846,
      d: 0.12,
      sd: 9.5,
      asphere: { K: 0, A4: 2.76705e-5, A6: 1.09618e-7, A8: 2.25895e-11, A10: -1.44537e-11, A12: 1.26393e-13, A14: 0 },
    },
    { label: "R20", R: -664.185, d: 4.16, sd: 9.5, medium: 11 },
    { label: "R21", R: -19.869, sd: 9.5 },
  ],

  zoom: {
    /* (moved from zoomPositions) ── Zoom configuration ── */
    /* (moved from nominalFno) ── Aperture configuration ── */
    stations: [
      { focalLengthMm: 18, nominalFNumber: 3.59, published: true, label: "Wide" },
      { focalLengthMm: 31.74, nominalFNumber: 4.42103340096855, published: true },
      { focalLengthMm: 55, nominalFNumber: 5.99, published: true, label: "Tele" },
    ],
  },
  sensorStack: {
    source: "airEquivalent",
    note: "The source expresses back focus as an air-equivalent distance. The model has no separate sensor plate.",
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.28,
    description:
      "L1 moves toward the object for closer focus; L2–L4 stay fixed. Travel to 0.28 m is reconstructed from the patent’s focusing mechanism and Canon’s minimum focus distance.",
  },

  /* (moved from var) ── Variable air spacings ── */
  gaps: {
    R8: {
      label: "D8 / FOCUS",
      values: [
        [32.31, 35.82417777403997],
        [12.13, 15.493419286570902],
        [2.05, 5.566683310128965],
      ],
    },
    R14: {
      label: "D14",
      values: [
        [1.62, 1.62],
        [4.33, 4.33],
        [7.91, 7.91],
      ],
    },
    R17: {
      label: "D17",
      values: [
        [7.72, 7.72],
        [5.02, 5.02],
        [1.44, 1.44],
      ],
    },
    R21: {
      label: "BF",
      values: [
        [34.21177480802583, 34.21177480802583],
        [45.84144866108657, 45.84144866108657],
        [64.59741600530013, 64.59741600530013],
      ],
    },
  },

  aperture: { fStops: [3.5, 4, 4.5, 5.6, 6.3, 8, 11, 16, 22, 32, 36], maxFNumber: 36, blades: 6 },

  /* ── Group and cemented-pair annotations ── */
  groups: [
    { text: "L1 (-)", fromSurface: "R1", toSurface: "R8" },
    { text: "L2 (+)", fromSurface: "R9", toSurface: "R14" },
    { text: "L3 (-)", fromSurface: "R15", toSurface: "R17" },
    { text: "L4 (+)", fromSurface: "R18", toSurface: "R21" },
  ],
  doublets: [
    { text: "L2b", fromSurface: "R12", toSurface: "R14" },
    { text: "L3", fromSurface: "R15", toSurface: "R17" },
  ],

  /* ── Layout ── */
  layout: { yScFill: 0.34 },
} satisfies LensDataV2Input;

export default LENS_DATA;
