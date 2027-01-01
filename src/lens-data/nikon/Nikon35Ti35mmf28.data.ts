import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           LENS DATA — NIKON NIKKOR 35mm f/2.8 (Nikon 35Ti)        ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US Patent 5,243,468, Fifth Embodiment / Claim 9      ║
 * ║  (Motoyuki Ohtake, Nikon Corporation, granted 7 September 1993).   ║
 * ║  6 elements / 4 groups, all-spherical (telephoto-type power        ║
 * ║  arrangement: positive L1+L2+L3, negative L4; stop between L2/L3).║
 * ║  Focus: Unit focus (entire lens moves); only BFD changes.          ║
 * ║                                                                    ║
 * ║  OCR CORRECTIONS (Table 5 body vs. Claim 9):                       ║
 * ║    S3: patent body −51.349 → correct −151.349 (leading "1" lost)  ║
 * ║    S5: patent body −72.004 → correct −172.004 (leading "1" lost)  ║
 * ║    Claim 9 gives the correct values for both; independently        ║
 * ║    verified against all seven patent conditional expressions.       ║
 * ║                                                                    ║
 * ║  NOTE ON d₁₀ (BFD):                                               ║
 * ║    Patent states d₁₀ = 69.40 mm (normalized). Paraxial ray trace  ║
 * ║    yields infinity-focus BFD = 60.00 mm; with 69.40 the marginal  ║
 * ║    ray residual is −0.094 mm vs ~0.000 mm in all other embodi-    ║
 * ║    ments. The computed close-focus BFD at 0.40 m is 69.51 mm      ║
 * ║    (normalized), matching the patent's stated 69.40 to within      ║
 * ║    0.11 mm — the most likely cause is that the close-focus BFD    ║
 * ║    was accidentally entered in the infinity-focus column. d₁₀ is   ║
 * ║    corrected to 60.00 (normalized) / 20.99 mm (production) here.  ║
 * ║                                                                    ║
 * ║  NOTE ON SCALING:                                                  ║
 * ║    Patent prescription at f = 100.0404 mm (normalized).           ║
 * ║    Scale factor: 35.0 / 100.0404 = 0.349859.                      ║
 * ║    All R, d, and sd values below are at production scale (f≈35).  ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Patent does not list SDs. All SDs estimated from combined       ║
 * ║    marginal + chief ray traces with mechanical clearance.          ║
 * ║    Validated against: edge thickness, rim slope < 64.2°,          ║
 * ║    cross-gap sag intrusion < 0.90 × gap, and SD ratio ≤ 1.25.    ║
 * ║    S1 (7.7 mm) follows Fig. 2 and the lower front rim of L1.     ║
 * ║    S2 (5.8 mm) and S9 (6.5 mm): limited by cross-gap intrusion.  ║
 * ║                                                                    ║
 * ║  NOTE ON APERTURE STOP:                                            ║
 * ║    Stop position not tabulated; inferred from FIG. 2 iris drawing. ║
 * ║    Placed ≈ 40% through the 11.44 mm (normalized) inter-group gap ║
 * ║    (4.576 mm before STO + 6.864 mm after = 11.440 mm total).     ║
 * ║                                                                    ║
 * ║  IMPORTANT: This file describes ONLY the optical design:           ║
 * ║    ✓ Glass elements and surfaces (front element to image plane)   ║
 * ║    ✓ Aperture stop and variable focus gap                         ║
 * ║    ✗ DO NOT include: sensor glass, filters, mechanical parts      ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "nikon-35ti-35f28",
  maker: "Nikon",
  name: "NIKON NIKKOR 35mm f/2.8 (Nikon 35Ti)",
  subtitle: "US 5,243,468 · Fifth Embodiment (Claim 9) — Nikon / Ohtake 1993",

  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "135-full-frame",
    specs: ["6 ELEMENTS / 4 GROUPS", "f ≈ 35.0 mm", "F/2.8 (design F/2.88)", "2ω ≈ 62.9°", "ALL SPHERICAL"],
    elementCount: 6,
    groupCount: 4,
    /* ── Explicit metadata ── */
    focalLengthMm: { marketing: 35, design: 35.0 },
    fNumber: { marketing: 2.8, design: 2.88 },
    closeFocusM: { marketing: 0.4 },
  },

  source: {
    patentNumber: "US 5,243,468",
    example: { label: "Embodiment 5", id: "5" },
    patentYear: 1993,
    authors: ["Motoyuki Ohtake"],
    assignees: ["Nikon Corporation"],
  },

  /* ── Elements ──
   *  L21 (id 2) and L22 (id 3) form the L2 cemented doublet (D1).
   *  L31 (id 4) and L32 (id 5) form the L3 cemented doublet (D2).
   *  Focal lengths computed by subsystem paraxial ray trace (ABCD method),
   *  production scale. Glass identifications by nd/νd catalog search;
   *  L22 and L32 are unidentified (likely proprietary 1990s Nikon/Hoya glass).
   */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.6968,
      vd: 55.6,
      focalLengthMm: 45.04,
      glass: "S-LAL14 (OHARA)",
      apd: false,
      role: "Primary convergence; positive meniscus facing the object to gather the wide-angle bundle",
    },
    {
      id: 2,
      name: "L21",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.59507,
      vd: 35.5,
      focalLengthMm: -18.31,
      glass: "Unidentified light flint (no standard catalog match within Δnd=0.01, Δνd=1.0)",
      apd: false,
      role: "Negative sub-element of L2 doublet; enables positive-power cement surface at S4 for spherical aberration correction",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L22",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.74443,
      vd: 49.5,
      focalLengthMm: 15.4,
      glass: "Unidentified proprietary glass (possibly Nikon/Hoya c.1990; above-normal Abbe for nd class)",
      apd: false,
      role: "Positive sub-element of L2; high index vs L21 gives positive cement-surface power correcting spherical aberration",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L31",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.64831,
      vd: 33.8,
      focalLengthMm: -15.82,
      glass: "SF12 (SUMITA catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Negative sub-element of L3; concave front surface faces the stop for spherical aberration correction with minimal off-axis aberration generation",
      cemented: "D2",
    },
    {
      id: 5,
      name: "L32",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.84042,
      vd: 43.3,
      focalLengthMm: 11.59,
      glass: "Unidentified proprietary glass (possibly Nikon/Hoya c.1990; very high nd with above-average νd)",
      apd: false,
      role: "Positive sub-element of L3; exceptionally thick in the Fifth Embodiment, compressing the L3–L4 gap to enable compact body geometry",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L4",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.56883,
      vd: 56.0,
      focalLengthMm: -30.7,
      glass: "Schott N-BAK4 (nd=1.56883 / νd=56.04; Δnd≈0, Δνd=−0.04)",
      apd: false,
      role: "Negative telephoto rear element; corrects field curvature and astigmatism while extending EFL from ~20 mm (anterior group alone) to 35 mm",
    },
  ],

  /* ── Surface prescription (production scale, f ≈ 35 mm) ──
   *  Surfaces 1–10 follow the normalized patent table scaled by 0.349859.
   *  Stop position inferred from FIG. 2 at ≈ 40 % through the inter-group gap.
   *  Surface 5 carries the rear air gap before the stop (1.6010 mm);
   *  the STO surface carries the remaining gap to S6 (2.4014 mm).
   */
  /* (moved from asph) ── Aspherical coefficients ── */
  surfaces: [
    { label: "1", R: 13.014, d: 3.0018, sd: 7.7, medium: 1 }, // L1 front — convex
    { label: "2", R: 20.1284, d: 1.4029, sd: 5.8 }, // L1 rear → air; limited by cross-gap
    { label: "3", R: -52.9508, d: 1.0006, sd: 6.5, medium: 2 }, // L21 front — concave
    { label: "4", R: 13.8128, d: 3.4531, sd: 6.3, medium: 3 }, // L21→L22 cement (S4)
    { label: "5", R: -60.1771, d: 1.601, sd: 5.5 }, // L22 rear → air (pre-stop gap)
    { label: "STO", R: "flat", d: 2.4014 }, // Aperture stop; position inferred from Fig. 2
    { label: "6", R: -15.406, d: 1.0006, sd: 5.5, medium: 4 }, // L31 front — concave, faces stop
    { label: "7", R: 31.4432, d: 4.4047, sd: 6.3, medium: 5 }, // L31→L32 cement (S7)
    { label: "8", R: -13.2156, d: 1.3015, sd: 8.0 }, // L32 rear → air
    { label: "9", R: -9.1485, d: 1.6513, sd: 6.5, medium: 6 }, // L4 front — concave; limited by cross-gap
    { label: "10", R: -20.4741, sd: 8.5 }, // L4 rear → image (BFD, variable)
  ],
  sensorStack: {
    source: "none",
    note: "This fixed lens forms its image on film. The prescription has no sensor stack.",
    comparisonAir: true,
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.446,
    description:
      "Unit focus — entire lens assembly moves axially; all inter-element spacings remain fixed during focusing.",
  },

  /* (moved from var) ── Variable air spacings ──
   *  Unit focus: entire lens translates forward; only the BFD (d₁₀) changes.
   *  d_inf  = 20.992 mm (infinity focus, corrected from patent's close-focus value)
   *  d_close= 24.318 mm (at 0.40 m close-focus; thick-lens paraxial: extension = 3.326 mm)
   *  Note: the patent's stated d₁₀ = 69.40 (normalized) ≈ 69.51 mm (computed close-focus
   *  BFD at 0.40 m), matching to within 0.11 mm — see file header note above.
   */
  gaps: { "10": { label: "BF", values: [[20.992, 24.318]] } },

  /* ── Aperture configuration ── */
  aperture: { blades: 7, nominalFNumber: 2.88, fStops: [2.88, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "L2", fromSurface: "3", toSurface: "5" },
    { text: "L3", fromSurface: "6", toSurface: "8" },
  ],
  doublets: [
    { text: "D1", fromSurface: "3", toSurface: "5" },
    { text: "D2", fromSurface: "6", toSurface: "8" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.58, yScFill: 0.38 },
} satisfies LensDataV2Input;

export default LENS_DATA;
