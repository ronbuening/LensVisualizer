import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           LENS DATA — LEICA APO-SUMMICRON-M 35 f/2 ASPH.          ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 2022/0066176 A1, sole example (Roth & Keller,    ║
 * ║    Leica Camera AG). Priority: DE 10 2018 132 472.3 (2018-12-17). ║
 * ║  Quasi-symmetrical wide-angle prime for Leica M mount.            ║
 * ║  10 elements / 5 groups, 4 aspherical surfaces (on 3 elements).   ║
 * ║  Focus: floating rear group (HG) — VG+BL+MG move together,       ║
 * ║    HG moves in the same direction but with shorter travel.        ║
 * ║                                                                    ║
 * ║  NOTE ON SCALING:                                                  ║
 * ║    Patent normalized to f = 1 mm. All R, d, sd values scaled      ║
 * ║    ×35 to production focal length f = 35 mm.                      ║
 * ║    Aspherical coefficients scaled accordingly:                     ║
 * ║      A_{2n,prod} = A_{2n,norm} / 35^(2n−1).                      ║
 * ║                                                                    ║
 * ║  NOTE ON REFRACTIVE INDICES:                                       ║
 * ║    The patent table gives n_e (546.07 nm) and ν_e (integer         ║
 * ║    Abbe numbers). The element rows keep those native values with   ║
 * ║    indexReference "e"; the glass labels are catalog equivalents    ║
 * ║    that round-trip at C′/e/F′. Paraxial EFL 34.99 mm at e-line    ║
 * ║    (patent f = 1.00 × 35).                                         ║
 * ║                                                                    ║
 * ║  NOTE ON ASPHERES (unresolved source erratum):                     ║
 * ║    Coefficients are the literal patent table (k = 0, a2·h⁴ …      ║
 * ║    a6·h¹² at f′ = 1, as p. 9 prints them) scaled by the rule      ║
 * ║    above. Read literally they leave −5.1 mm of undercorrected      ║
 * ║    spherical aberration at f/2 and turn 15A/16A over at 8.33/5.66  ║
 * ║    mm, inside the 10.5 mm L10 rim, so the drawn f/2 marginal rays  ║
 * ║    and the outer-field rays are not representative of the         ║
 * ║    production lens, and the vignetting tab refuses RI off the     ║
 * ║    axis. A 102-variant slip search found no repair; the DE and    ║
 * ║    US12181644B2 family texts repeat the table. Kept as printed;   ║
 * ║    source.errata records it. The rim stays at 10.5 mm: a cap      ║
 * ║    below 5.66 mm would fall under the image-circle floor.         ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    No clear-aperture table, but the patent's D/d_M and d_M/d_r     ║
 * ║    ratios fix several diameters: L2 D = 23.9 × 1.05 = 25.1 mm,    ║
 * ║    L1 edge thickness 5.95/9.1 = 0.65 mm → h ≈ 12.5 mm (G1 sd      ║
 * ║    12.5); L8 edge 7.7/6.2 = 1.24 mm → h ≈ 12.1 and L9 D = 25.1    ║
 * ║    (G4 sd 12.2); L10 D = 20.0 × 1.05 = 21.0 (sd 10.5); L6 D =     ║
 * ║    18.0 × 1.05 = 18.9 (sd 9.45, stored 10.5 keeps the f/2 bundle). ║
 * ║    Remaining surfaces (3, 4–6, 8–11) follow the FIG. 1 rim         ║
 * ║    proportions and the f/2 ray envelope; FIG. 1 is schematic       ║
 * ║    (its axial scale varies ±40 %), so it was used only for ratios. ║
 * ║                                                                    ║
 * ║  NOTE ON VARIABLE GAPS:                                            ║
 * ║    Patent does not publish close-focus spacings (FIG. 2 only).     ║
 * ║    Close-focus gaps are calculated from paraxial conjugates with   ║
 * ║    an assumed floating ratio (δ_HG/δ_front = 0.70) so that the     ║
 * ║    object-to-image distance is 300 mm; inferred, not patent data.  ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "leica-apo-summicron-m-35f2",
  maker: "Leica",
  name: "LEICA APO-SUMMICRON-M 35mm f/2 ASPH.",
  subtitle: "US 2022/0066176 A1 sole example — Leica Camera AG / Roth & Keller",

  catalog: {
    lensMounts: ["leica-m"],
    imageFormat: "135-full-frame",
    specs: [
      "10 ELEMENTS / 5 GROUPS",
      "f = 35.0 mm (e-line, patent f = 1 × 35)",
      "F/2.0",
      "2ω = 62.2°",
      "4 ASPHERICAL SURFACES (3 ELEMENTS)",
    ],
    elementCount: 10,
    groupCount: 5,
    /* ── Explicit metadata fields ── */
    focalLengthMm: { marketing: 35, design: 35.0 },
    fNumber: { marketing: 2.0, design: 2.0 },
  },

  source: {
    patentNumber: "US 2022/0066176 A1",
    example: { label: "Sole example", id: null },
    patentYear: 2022,
    authors: ["Stefan Roth", "Kathrin Keller"],
    assignees: ["Leica Camera AG"],
    errata: [
      {
        status: "unresolved",
        note: "The sole example prints k = 0 and a2·h⁴ … a6·h¹² at f′ = 1 mm (PDF pp. 8-9). Scaled ×35, the table leaves LSA −5.12 / −3.85 / −2.71 / −1.45 mm at pupil 1 / 0.85 / 0.7 / 0.5 and lands the 31.1° chief ray at 28.5 mm where the summary implies 21.0 mm. The patent has no aberration plots (FIG. 3 is MTF), no single slip among 102 tried repairs it, and DE 10 2018 132 472 A1 and US 12,181,644 B2 repeat the table. Printed values retained.",
      },
    ],
  },

  /* ── Elements ──
   *  nd / vd hold the patent's native n_e / ν_e (indexReference "e").
   *  ΔPgF values are the patent table's own column.
   */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive (1× Asph)",
      nd: 1.855,
      vd: 40,
      indexReference: "e",
      focalLengthMm: 19.0,
      glass: "S-LAH89 (OHARA) — patent-named example; catalog ne 1.8565 / νe 40.5",
      apd: false,
      role: "Front positive; aspherical object surface controls distortion. Patent-specified for Knoop hardness ≥ 600 and acid resistance.",
      cemented: "G1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.658,
      vd: 39,
      indexReference: "e",
      focalLengthMm: -17.9,
      glass: "N-KZFS5 (Schott) / S-NBH5 (OHARA) — catalog equivalents (ne 1.65803 / νe 39.5)",
      apd: "patent",
      apdNote: "ΔPgF = −0.004 (patent table); short-flint negative element",
      role: "Nearly afocal doublet with L1 (G1, f'/f ≈ 48). Begins lateral color and secondary spectrum correction.",
      cemented: "G1",
      dPgF: -0.004,
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.658,
      vd: 39,
      indexReference: "e",
      focalLengthMm: -18.6,
      glass: "N-KZFS5 (Schott) / S-NBH5 (OHARA) — catalog equivalents (ne 1.65803 / νe 39.5)",
      apd: "patent",
      apdNote: "ΔPgF = −0.004 (patent table)",
      role: "Negative element in G2 doublet; Petzval sum reduction. Exempted from D/d_M ≥ 18 thinness constraint per patent.",
      cemented: "G2",
      dPgF: -0.004,
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.888,
      vd: 41,
      indexReference: "e",
      focalLengthMm: 16.6,
      glass: "S-LAH58 (OHARA) — catalog equivalent (ne 1.88815 / νe 40.5)",
      apd: false,
      role: "Highest-index element (ne 1.888). Primary power element of VG (G2, f'/f = 2.47). High n minimizes Petzval contribution.",
      cemented: "G2",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.498,
      vd: 81,
      indexReference: "e",
      focalLengthMm: 53.3,
      glass: "S-FPL51 (OHARA) — catalog equivalent (ne 1.49845 / νe 81.2)",
      apd: "patent",
      apdNote: "ΔPgF = +0.031 (patent table)",
      role: "Front crown of apochromatic triplet (G3). Nearly plano-convex; power concentrated at cemented rear surface.",
      cemented: "G3",
      dPgF: 0.031,
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.658,
      vd: 39,
      indexReference: "e",
      focalLengthMm: -19.5,
      glass: "N-KZFS5 (Schott) / S-NBH5 (OHARA) — catalog equivalents (ne 1.65803 / νe 39.5)",
      apd: "patent",
      apdNote: "ΔPgF = −0.004 (patent table)",
      role: "Central flint of apochromatic triplet (G3). Short flint sandwiched between fluorophosphate crowns for three-wavelength correction.",
      cemented: "G3",
      dPgF: -0.004,
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.498,
      vd: 81,
      indexReference: "e",
      focalLengthMm: 26.0,
      glass: "S-FPL51 (OHARA) — catalog equivalent (ne 1.49845 / νe 81.2)",
      apd: "patent",
      apdNote: "ΔPgF = +0.031 (patent table)",
      role: "Rear crown of apochromatic triplet (G3). Stronger curvature than L5; carries more refractive power.",
      cemented: "G3",
      dPgF: 0.031,
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive (1× Asph)",
      nd: 1.855,
      vd: 40,
      indexReference: "e",
      focalLengthMm: 15.4,
      glass: "S-LAH89 (OHARA) — same row as L1; catalog ne 1.8565 / νe 40.5",
      apd: false,
      role: "Strongest positive element (f' = 15.4 mm). Aspherical front surface minimizes spherical aberration. Mirrors L1 across stop (quasi-symmetry).",
      cemented: "G4",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconcave Negative",
      nd: 1.658,
      vd: 39,
      indexReference: "e",
      focalLengthMm: -16.7,
      glass: "N-KZFS5 (Schott) / S-NBH5 (OHARA) — catalog equivalents (ne 1.65803 / νe 39.5)",
      apd: "patent",
      apdNote: "ΔPgF = −0.004 (patent table)",
      role: "Fourth short-flint element; completes G4 doublet. Insensitive to decentration in combined assembly.",
      cemented: "G4",
      dPgF: -0.004,
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.583,
      vd: 59,
      indexReference: "e",
      focalLengthMm: -115.1,
      glass: "L-BAL42 (OHARA PGM) class — nearest catalog at e (ne 1.5855 / νe 59.1 vs patent 1.583 / 59)",
      apd: false,
      role: "Field corrector; both surfaces aspherical (precision glass molded). Weak net power but critical for astigmatism/coma/field curvature over full 62° field.",
    },
  ],

  /* ── Surface prescription ──
   *  Patent normalized to f = 1 mm; all R, d values here ×35.
   *  nd values are the patent n_e (546.07 nm).
   *  Patent aspherical surfaces: 1, 12, 15, 16 → labels 1A, 12A, 15A, 16A.
   *  d16 is the paraxial e-line back focal distance (patent d16 = 0.36 × 35 = 12.6;
   *  patent S'O'/f = 0.43 → 15.05; computed 14.62).
   */
  /* (moved from asph) ── Aspherical coefficients ──
   *  Patent convention: z(h) = h²/r₀ / [1+√(1−(1+k)(h/r₀)²)] + a2·h⁴ + a3·h⁶ + ... + a6·h¹²
   *  Patent coefficients are at f = 1 normalization ("D±n" = ×10^±n):
   *    S1:  k 0, a2 0.1569D−4, a3 −0.182035D+1, a4 0.2404D−10
   *    S12: k 0, a2 0.1111D−5, a3 −0.524051D+0, a4 0.4762D−10
   *    S15: k 0, a2 0.9390D−4, a3 0.357335D+2, a4 0.9081D−09, a5 0.169936D+2, a6 0.7799D−15
   *    S16: k 0, a2 0.6674D−4, a3 0.366574D+2, a4 0.1080D−08
   *  Below: scaled to production (f = 35 mm) via A_{2n,prod} = a_n / 35^(2n−1).
   *  All K = 0 (spherical base conic, polynomial-only departure).
   *
   *  Caveat: at this scaling the a2/a4/a6 terms vanish (A4 ~1e-10, A8 ~1e-22) and the
   *  a3 terms dominate; the literal set does not correct the base prescription's
   *  spherical aberration (LA' ≈ −5 mm at f/2) and turns surfaces 15/16 over at
   *  h ≈ 8.4 mm. Kept as printed — see the header note and audit log.
   */
  surfaces: [
    // ── Front Group (VG) ──
    // G1: L1 + L2 cemented doublet
    {
      label: "1A",
      R: 54.11,
      d: 5.95,
      sd: 12.5,
      medium: 1,
      asphere: { K: 0, A4: 3.6595e-10, A6: -3.4659e-8, A8: 3.7364e-22 },
    }, // L1 front (asph)
    { label: "2", R: -21.98, d: 1.05, sd: 12.5, medium: 2 }, // L1→L2 junction
    { label: "3", R: 25.97, d: 3.5, sd: 10.0 }, // L2 rear → air
    // G2: L3 + L4 cemented doublet
    { label: "4", R: -27.65, d: 2.1, sd: 9.0, medium: 3 }, // L3 front
    { label: "5", R: 22.68, d: 4.55, sd: 9.0, medium: 4 }, // L3→L4 junction
    { label: "6", R: -37.835, d: 1.4, sd: 9.0 }, // L4 rear → air

    // ── Aperture Stop ──
    { label: "STO", R: "flat", d: 1.4 },

    // ── Middle Group (MG) ──
    // G3: L5 + L6 + L7 cemented triplet
    { label: "8", R: 182.315, d: 6.65, sd: 9.5, medium: 5 }, // L5 front
    { label: "9", R: -30.66, d: 1.05, sd: 10.5, medium: 6 }, // L5→L6 junction
    { label: "10", R: 22.435, d: 5.25, sd: 10.5, medium: 7 }, // L6→L7 junction
    { label: "11", R: -28.315, sd: 10.8 }, // L7 rear → air

    // ── Rear Group (HG) ──
    // G4: L8 + L9 cemented doublet
    {
      label: "12A",
      R: 28.07,
      d: 7.7,
      sd: 12.2,
      medium: 8,
      asphere: { K: 0, A4: 2.5913e-11, A6: -9.9778e-9, A8: 7.4014e-22 },
    }, // L8 front (asph)
    { label: "13", R: -21.56, d: 1.05, sd: 12.2, medium: 9 }, // L8→L9 junction
    { label: "14", R: 22.855, d: 6.65, sd: 12.2 }, // L9 rear → air
    // G5: L10 single lens
    {
      label: "15A",
      R: -52.15,
      d: 1.05,
      sd: 10.5,
      medium: 10,
      asphere: { K: 0, A4: 2.1901e-9, A6: 6.8035e-7, A8: 1.4114e-20, A10: 2.1561e-13, A12: 8.0778e-33 },
    }, // L10 front (asph)
    { label: "16A", R: -235.97, sd: 10.5, asphere: { K: 0, A4: 1.5566e-9, A6: 6.9795e-7, A8: 1.6786e-20 } }, // L10 rear (asph) → image; d = BFD
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 14.620 mm air gap after surface 16A ends within 0.004 mm of paraxial focus.",
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.3,
    description:
      "Floating rear group: VG+BL+MG translate forward together; HG translates forward with shorter travel (assumed 70% of the front assembly — the patent gives the direction but no travel). Differential motion compensates coma and astigmatic difference at close range.",
  },

  /* (moved from var) ── Variable air spacings (floating-element focus) ──
   *  VG + BL + MG (surfaces 1–11) translate forward as a unit.
   *  HG (surfaces 12–16) translates forward with shorter travel.
   *  Two gaps change: surface 11 (MG→HG) and surface 16 (BFD).
   *
   *  Close-focus values are INFERRED (patent publishes no close-focus
   *  spacings). Calculated with δ_HG = 0.70 × δ_front (δ_front = 7.34 mm)
   *  so that the paraxial object-to-image distance is 300 mm.
   *  FIG. 2 (close setting) shows the MG→HG gap opening by roughly
   *  2–4 mm at the figure's uneven scale, consistent in magnitude.
   */
  gaps: { "11": { label: "D11", values: [[0.35, 2.55]] }, "16A": { label: "BF", values: [[14.62, 19.76]] } },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 2.0, fStops: [2, 2.8, 4, 5.6, 8, 11, 16], blades: 11 },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "VG (FRONT)", fromSurface: "1A", toSurface: "6" },
    { text: "MG (MIDDLE)", fromSurface: "8", toSurface: "11" },
    { text: "HG (REAR)", fromSurface: "12A", toSurface: "16A" },
  ],
  doublets: [
    { text: "G1", fromSurface: "1A", toSurface: "3" },
    { text: "G2", fromSurface: "4", toSurface: "6" },
    { text: "G3", fromSurface: "8", toSurface: "11" },
    { text: "G4", fromSurface: "12A", toSurface: "14" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.5, yScFill: 0.35 },
} satisfies LensDataV2Input;

export default LENS_DATA;
