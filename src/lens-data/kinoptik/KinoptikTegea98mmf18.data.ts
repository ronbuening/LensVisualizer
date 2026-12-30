import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║        LENS DATA — KINOPTIK TEGEA 9.8mm f/1.8                     ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 3,037,426, Example 2 / Table 2 (Edgard Hugues).  ║
 * ║  Production correlation: strong circumstantial, not manufacturer- ║
 * ║  confirmed as the exact TEGEA production prescription.            ║
 * ║  9 elements / 6 air-separated groups, 1 aspherical surface.      ║
 * ║  Focus: NO_INTERNAL_RECONSTRUCTION. Production literature gives  ║
 * ║  infinity to 9 in; no finite-focus patent spacing state exists.  ║
 * ║                                                                    ║
 * ║  NO SCALING: Table 2 dimensions are retained at s = 1.           ║
 * ║                                                                    ║
 * ║  STOP: axial position is published (3.00 mm behind L12 rear).     ║
 * ║  Physical stop diameter is not published. The stop radius is      ║
 * ║  derived from the design f-number, so the entrance pupil          ║
 * ║  gives the patent's f/2 model. That f/2 agreement is therefore    ║
 * ║  calibration, not independent evidence for a physical diaphragm.  ║
 * ║                                                                    ║
 * ║  SEMI-DIAMETERS: not published. Modeled from exact meridional ray ║
 * ║  geometry using the parsed prescription: on-axis full aperture,   ║
 * ║  ±33° default off-axis fan, and ±55° published-field chief rays,  ║
 * ║  then approximately 8% clearance and conservative shared cemented ║
 * ║  apertures. Figure 2 review enlarged surfaces 3–5 and 10–15,     ║
 * ║  capped where literal drawing rims would cross optical surfaces.║
 * ║                                                                    ║
 * ║  IMAGE PLANE: source rear spacing 21.841 mm re-solved to the      ║
 * ║  computed Gaussian BFD, 22.377889 mm (see note below).            ║
 * ║                                                                    ║
 * ║  GLASS: patent nd/νd values are retained at the d line. Generic   ║
 * ║  class/Unmatched labels avoid asserting historical supplier melts ║
 * ║  or importing unsupported line-index/partial-dispersion data.     ║
 * ║                                                                    ║
 * ║  FORMAT: manufacturer 22×16 mm cine coverage; full-frame use has ║
 * ║  slight vignetting. Historical mounts remain uncatalogued.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 *
 * MTF source audit: Table 2 matches all prescription entries, including
 * the R=15, K=-1 paraboloid and the split 5.97 mm stop gap. The source
 * prints EFL 9.759 and image distance 21.841 mm; independent values are
 * 9.784067 and 22.377889 mm. No supported single misprint resolves this.
 * Image-plane re-solve (LENS_DATA_SPEC Image-Plane Consistency, 2026-11-03):
 * S15 d 21.841 → 22.377889 mm puts the infinity row in paraxial focus
 * (was +0.536889 mm, 114 depths at f/2). See audit.
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "kinoptik-tegea-98mm-f18",
  maker: "Kinoptik",
  name: "KINOPTIK TEGEA 9.8mm f/1.8",
  subtitle: "US 3,037,426 Example 2 — 9.759 mm f/2 patent design; strong TEGEA match, not maker-confirmed",

  catalog: {
    lensMounts: ["arri-standard", "alpa"],
    imageFormat: "35mm-cinema",
    specs: [
      "27.20 mm FORMAT DIAGONAL",
      "9 ELEMENTS / 6 GROUPS",
      "MODEL EFL ≈ 9.784 mm; PATENT f = 9.759 mm",
      "MODEL f/2; MARKETED f/1.8",
      "2ω = 110° (PATENT)",
      "1 ASPHERICAL SURFACE",
    ],
    elementCount: 9,
    groupCount: 6,
    focalLengthMm: { marketing: 9.8, design: 9.784066724 },
    fNumber: { marketing: 1.8, design: 2 },
  },

  source: {
    patentNumber: "US 3,037,426",
    example: { label: "Example 2", id: "2" },
    patentYear: 1962,
    authors: ["Edgard Hugues"],
    assignees: ["Les Appareils de Precision Kinoptik"],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L7",
      label: "Element L7",
      type: "Plano-Parabolic Negative (1× Asph)",
      nd: 1.69153,
      vd: 54,
      indexReference: "d",
      focalLengthMm: -21.691032927,
      glass: "N-LAK9-class (coordinate-compatible spectral proxy; supplier unproven)",
      apd: false,
      role: "Negative front system; the patent assigns the first system the principal wide-field distortion-correction role.",
      diagramLabel: "L7",
    },
    {
      id: 2,
      name: "L8",
      label: "Element L8",
      type: "Biconvex Positive",
      nd: 1.68129,
      vd: 32,
      indexReference: "d",
      focalLengthMm: 51.768215339,
      glass: "Unmatched (nd=1.68129, vd=32.0; dense-flint region)",
      apd: false,
      role: "Front component of the cemented positive second system.",
      diagramLabel: "L8",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L9",
      label: "Element L9",
      type: "Negative Meniscus",
      nd: 1.674,
      vd: 56,
      indexReference: "d",
      focalLengthMm: -128.325269515,
      glass: "Unmatched (nd=1.67400, vd=56.0)",
      apd: false,
      role: "Rear component of the cemented positive second system.",
      diagramLabel: "L9",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L10",
      label: "Element L10",
      type: "Biconvex Positive",
      nd: 1.4635,
      vd: 65.4,
      indexReference: "d",
      focalLengthMm: 25.976676053,
      glass: "FK3-class (coordinate-compatible spectral proxy; supplier unproven)",
      apd: false,
      role: "Front positive component of the cemented triplet within system III.",
      diagramLabel: "L10",
      cemented: "C2",
    },
    {
      id: 5,
      name: "L11",
      label: "Element L11",
      type: "Biconcave Negative",
      nd: 1.7235,
      vd: 37.9,
      indexReference: "d",
      focalLengthMm: -14.809175827,
      glass: "S-BAH28-class (coordinate-compatible spectral proxy; supplier unproven)",
      apd: false,
      role: "Negative middle component of the cemented triplet within system III.",
      diagramLabel: "L11",
      cemented: "C2",
    },
    {
      id: 6,
      name: "L12",
      label: "Element L12",
      type: "Plano-Convex Positive",
      nd: 1.4635,
      vd: 65.4,
      indexReference: "d",
      focalLengthMm: 34.778856526,
      glass: "FK3-class (coordinate-compatible spectral proxy; supplier unproven)",
      apd: false,
      role: "Rear positive component of the cemented triplet; the published diaphragm follows this element by 3.00 mm.",
      diagramLabel: "L12",
      cemented: "C2",
    },
    {
      id: 7,
      name: "L13",
      label: "Element L13",
      type: "Biconvex Positive",
      nd: 1.5135,
      vd: 59,
      indexReference: "d",
      focalLengthMm: 61.136565271,
      glass: "NSL7-class (coordinate-compatible spectral proxy; supplier unproven)",
      apd: false,
      role: "Air-separated positive component of system III behind the stop.",
      diagramLabel: "L13",
    },
    {
      id: 8,
      name: "L14",
      label: "Element L14",
      type: "Negative Meniscus",
      nd: 1.762,
      vd: 27,
      indexReference: "d",
      focalLengthMm: -88.80066493,
      glass: "PBH25-class (coordinate-compatible spectral proxy; supplier unproven)",
      apd: false,
      role: "Air-separated negative meniscus in the rear part of system III.",
      diagramLabel: "L14",
    },
    {
      id: 9,
      name: "L15",
      label: "Element L15",
      type: "Biconvex Positive",
      nd: 1.5135,
      vd: 59,
      indexReference: "d",
      focalLengthMm: 41.282170468,
      glass: "NSL7-class (coordinate-compatible spectral proxy; supplier unproven)",
      apd: false,
      role: "Final positive element of system III ahead of the published image plane.",
      diagramLabel: "L15",
    },
  ],

  /* ── Surface prescription ── */
  surfaces: [
    { label: "1", R: "flat", d: 5.09, sd: 39.1, medium: 1 },
    { label: "2A", R: 15, d: 59.09, sd: 25.2, asphere: { K: -1, A4: 0, A6: 0, A8: 0, A10: 0, A12: 0, A14: 0 } },
    { label: "3", R: 190, d: 12, sd: 26, medium: 2 },
    { label: "4", R: -42.2, d: 2, sd: 26, medium: 3 },
    { label: "5", R: -83.98, d: 43.46, sd: 26 },
    { label: "6", R: 17.98, d: 5.29, sd: 10.2, medium: 4 },
    { label: "7", R: -33.05, d: 1.32, sd: 10.2, medium: 5 },
    { label: "8", R: 16.12, d: 3.97, sd: 10.2, medium: 6 },
    { label: "9", R: "flat", d: 3, sd: 10.2 },
    { label: "STO", R: "flat", d: 2.97 },
    { label: "10", R: 60.02, d: 5.3, sd: 12, medium: 7 },
    { label: "11", R: -63.85, d: 6.62, sd: 12 },
    { label: "12", R: 20.1, d: 0.86, sd: 12, medium: 8 },
    { label: "13", R: 15.21, d: 5.46, sd: 12 },
    { label: "14", R: 23.96, d: 2.68, sd: 10.3, medium: 9 },
    { label: "15", R: -176.94, d: 22.377889, sd: 10.3 }, // printed 21.841; re-solved for paraxial focus
  ],
  sensorStack: {
    source: "none",
    note: "This early motion-picture prescription specifies no digital sensor or filter stack.",
    comparisonAir: true,
  },

  /* Production close-focus value is metadata only; no finite-focus optical movement is reconstructed. */
  focus: { closeFocusM: 0.2286, description: "Not modeled; the patent supplies only the infinity prescription." },

  aperture: { nominalFNumber: 2, fStops: [2, 2.8, 4, 5.6, 8, 11, 16] },

  projection: { kind: "rectilinear", fullFieldDeg: 110, maxTraceFieldDeg: 55 },

  groups: [
    { text: "I", fromSurface: "1", toSurface: "2A" },
    { text: "II", fromSurface: "3", toSurface: "5" },
    { text: "III", fromSurface: "6", toSurface: "15" },
  ],
  doublets: [
    { text: "L8+L9", fromSurface: "3", toSurface: "5" },
    { text: "L10+L11+L12", fromSurface: "6", toSurface: "9" },
  ],

  layout: { yScFill: 0.55 },
} satisfies LensDataV2Input;

export default LENS_DATA;
