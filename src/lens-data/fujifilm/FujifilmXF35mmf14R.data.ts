import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           LENS DATA — FUJIFILM FUJINON XF35mmF1.4 R               ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 2014/0285903 A1, Example 1 (Suzuki / Fujifilm).  ║
 * ║  Modified double-Gauss: positive front group, aperture stop,      ║
 * ║  positive rear group with biconcave aspheric + cemented triplet.  ║
 * ║  8 elements / 6 groups, 2 aspherical surfaces (both on L21).      ║
 * ║  Focus: unit focus (entire lens moves, only BFD changes).         ║
 * ║                                                                    ║
 * ║  NOTE ON ASPHERICAL COEFFICIENTS:                                  ║
 * ║    Patent uses odd+even powers A3·h³ through A20·h²⁰ and KA = 0. ║
 * ║    The exact Table 2 coefficients are stored below. Its conic    ║
 * ║    convention converts to the standard renderer constant K = −1. ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Patent does not list semi-diameters. Values are estimates from ║
 * ║    the f/1.45 exact marginal ray, Fig. 1 (page 1, 0.0484 mm/px    ║
 * ║    from the S1–S15 vertex span) and edge/gap checks. Fig. 1 draws ║
 * ║    L21 to ≈8.6 mm, the triplet shoulder (S14/S15) to ≈12.4 mm and ║
 * ║    the stop opening to ≈7.6 mm. S10A stays at 8.4 mm: the Table 2 ║
 * ║    polynomial steepens past 60° there and diverges beyond ≈8.6 mm.║
 * ║    S11A at 8.4 mm leaves 0.05 mm to plano S12 (Fig. 1 shows the   ║
 * ║    L21 rim almost touching L22). S3 (L12 front) is 13.0 mm: Fig.  ║
 * ║    1 draws ≈13.2 mm, and no ray that clears S4/S5 (≤11.3 mm,      ║
 * ║    capped by the 0.20 mm L12–L13 gap) and the f/1.45 stop rises   ║
 * ║    above 12.9 mm there. Other rims are within ≈15 % of Fig. 1 and ║
 * ║    were kept.                                                     ║
 * ║                                                                    ║
 * ║  NOTE ON COVER GLASS / BACK FOCUS:                                 ║
 * ║    Table 1 lists D15 = 17.00 mm air, then a 2.80 mm plate PP       ║
 * ║    (nd 1.51680, νd 64.2, surfaces 16–17); S17 prints no gap.       ║
 * ║    S15 stores the physical 17.00 mm; PP is modeled in              ║
 * ║    `rearPlates` (traced, not drawn). Its 3.134 mm gap to the       ║
 * ║    image is derived, not printed: Table 7 air-equivalent BF        ║
 * ║    21.98 − 17.00 − 2.80/1.5168. Physical S15-to-image ≈22.93 mm.   ║
 * ║                                                                    ║
 * ║  NOTE ON FOCUS:                                                    ║
 * ║    Patent publishes the infinity state only. The 0.28 m close      ║
 * ║    gap (23.04 mm to PP, 6.04 mm extension, paraxial m ≈ −0.167)    ║
 * ║    is CALCULATED for unit focus at the production 0.28 m MFD       ║
 * ║    (object to image plane with the plate folded as t/n; the        ║
 * ║    physical object-to-image distance is ≈281.2 mm); production     ║
 * ║    max. magnification 0.17×.                                       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "fujifilm-xf35-f14-r",
  maker: "Fujifilm",
  name: "FUJIFILM FUJINON XF 35mm f/1.4 R",
  subtitle: "US 2014/0285903 A1 EXAMPLE 1 — FUJIFILM / SUZUKI",

  catalog: {
    lensMounts: ["fujifilm-x"],
    imageFormat: "aps-c",
    specs: ["8 ELEMENTS / 6 GROUPS", "f ≈ 36.17 mm", "F/1.45", "2ω ≈ 43°", "2 ASPHERICAL SURFACES"],
    elementCount: 8,
    groupCount: 6,
    /* ── Explicit metadata fields ── */
    focalLengthMm: { marketing: 35, design: 36.17 },
    fNumber: { marketing: 1.4, design: 1.45 },
  },

  source: {
    patentNumber: "US 2014/0285903 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2014,
    authors: ["Takashi Suzuki"],
    assignees: ["Fujifilm Corporation"],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.755,
      vd: 52.3,
      focalLengthMm: 58.1,
      glass: "S-LAH97 (OHARA)",
      apd: false,
      role: "Front positive meniscus — primary power contributor in front group, bends f/1.4 cone gently inward",
    },
    {
      id: 2,
      name: "L12",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.804,
      vd: 46.6,
      focalLengthMm: 47.1,
      glass: "S-LAH65V (OHARA)",
      apd: false,
      role: "Strongest positive element in front group — high-index lanthanum glass reduces curvature needed for power",
    },
    {
      id: 3,
      name: "L13",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.69895,
      vd: 30.1,
      focalLengthMm: -24.7,
      glass: "S-TIM35 (OHARA)",
      apd: false,
      role: "Front group color corrector — flint glass with ν ≈ 30 counteracts chromatic aberration from L11/L12",
    },
    {
      id: 4,
      name: "L14",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.60342,
      vd: 38.0,
      focalLengthMm: -135.9,
      glass: "S-TIM5 (OHARA)",
      apd: false,
      role: "Weak negative meniscus — field flattener / wavefront shaper before aperture stop",
    },
    {
      id: 5,
      name: "L21",
      label: "Element 5",
      type: "Biconcave Negative (2× Asph)",
      nd: 1.5176,
      vd: 63.5,
      focalLengthMm: -59.0,
      glass: "D-K59 (CDGM catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Aspheric aberration corrector — glass-molded biconcave singlet corrects spherical aberration before triplet",
    },
    {
      id: 6,
      name: "L22",
      label: "Element 6",
      type: "Plano-Convex",
      nd: 1.883,
      vd: 40.8,
      focalLengthMm: 12.7,
      glass: "S-LAH58 (OHARA)",
      apd: false,
      role: "Strongest element in system — flat front surface reduces manufacturing cost (patent [0043])",
      cemented: "T1",
    },
    {
      id: 7,
      name: "L23",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.76182,
      vd: 26.5,
      focalLengthMm: -16.2,
      glass: "S-TIH14 (OHARA)",
      apd: false,
      role: "Chromatic corrector core — high-dispersion flint sandwiched between positive elements for achromatic correction",
      cemented: "T1",
    },
    {
      id: 8,
      name: "L24",
      label: "Element 8",
      type: "Positive Meniscus",
      nd: 1.883,
      vd: 40.8,
      focalLengthMm: 27.2,
      glass: "S-LAH58 (OHARA)",
      apd: false,
      role: "Rear positive meniscus — same glass as L22, convex to image for field curvature correction",
      cemented: "T1",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Exact Example 1, Table 2 aspherical coefficients ──
   *  Patent denominator sqrt(1 - KA*C²h²), so renderer K = KA - 1 = -1.
   */
  surfaces: [
    // ── Front Group GF (positive) ──
    { label: "1", R: 31.767, d: 4.7, sd: 16.8, medium: 1 },
    { label: "2", R: 108.05, d: 0.15, sd: 15.5 },
    { label: "3", R: 16.733, d: 5.01, sd: 13.0, medium: 2 },
    { label: "4", R: 25.973, d: 0.2, sd: 11.3 },
    { label: "5", R: 27.72, d: 1.35, sd: 11.3, medium: 3 },
    { label: "6", R: 10.424, d: 6.27, sd: 9.0 },
    { label: "7", R: 37.345, d: 1.1, sd: 9.0, medium: 4 },
    { label: "8", R: 25.375, d: 2.73, sd: 8.8 },

    // ── Aperture Stop ──
    // STO position: patent surface S9, between L14 and L21.
    // Patent lists D9 = 3.20 mm from stop to S10 (L21 front).
    { label: "STO", R: "flat", d: 3.2 },

    // ── Rear Group GR (positive) ──
    {
      label: "10A",
      R: -94.514,
      d: 2.5,
      sd: 8.4,
      medium: 5,
      asphere: {
        K: -1,
        A4: -1.6625706e-3,
        A6: -9.1063817e-5,
        A8: 3.1530346e-5,
        A10: -1.2148981e-6,
        A12: 6.3508375e-9,
        A14: 4.5951622e-10,
        A16: -9.7762088e-12,
        A18: 7.1170331e-14,
        A20: -1.6083703e-16,
        A3: 1.4267934e-3,
        A5: 7.1056683e-4,
        A7: -6.7671475e-5,
        A9: -2.7404199e-6,
        A11: 2.9053673e-7,
        A13: -7.9573382e-9,
        A15: 9.3989975e-11,
        A17: -4.3352953e-13,
        A19: 2.5581917e-16,
      },
    },
    {
      label: "11A",
      R: 45.548,
      d: 0.45,
      sd: 8.4,
      asphere: {
        K: -1,
        A4: -1.5407051e-3,
        A6: -1.3764849e-4,
        A8: 2.1553742e-5,
        A10: -6.0987942e-7,
        A12: -3.5081942e-9,
        A14: 3.806084e-10,
        A16: -5.4237286e-12,
        A18: 2.1078707e-14,
        A20: 3.4763829e-17,
        A3: 1.4075342e-3,
        A5: 7.2833847e-4,
        A7: -3.4723387e-5,
        A9: -2.4723865e-6,
        A11: 1.7824931e-7,
        A13: -3.6689473e-9,
        A15: 2.1235855e-11,
        A17: 1.6515932e-13,
        A19: -1.6918406e-15,
      },
    },

    // ── Cemented triplet T1: L22 + L23 + L24 ──
    { label: "12", R: "flat", d: 6.72, sd: 9.5, medium: 6 },
    { label: "13", R: -11.174, d: 1.2, sd: 9.8, medium: 7 },
    { label: "14", R: -124.5, d: 4.99, sd: 12.4, medium: 8 },
    // d = 17.00 mm: Table 1 D15, physical air gap to the plate PP
    { label: "15", R: -20.516, sd: 12.4 },
  ],

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.28,
    description:
      "Unit focus — all lens groups move together, only BFD changes. Close-focus extension is calculated for the production 0.28 m MFD; the patent tabulates infinity only.",
  },

  /* (moved from var) ── Variable air spacings (unit focus) ──
   *  Unit focus: entire lens moves as a unit, only BFD changes.
   *  S15 stores the physical gap to the plate PP (infinity 17.00 mm).
   *  Close focus 0.28 m (CALCULATED, not a patent state): paraxial
   *  extension 6.04 mm puts the object 280.2 mm from the image plane
   *  with PP folded as t/n (≈281.2 mm physical) at m ≈ −0.167
   *  (production: 0.28 m MFD, 0.17× max. magnification).
   */
  gaps: { "15": { label: "BF", values: [[17.0, 23.04]] } },

  /* ── Aperture configuration ── */
  aperture: {
    nominalFNumber: 1.45,
    fStops: [1.45, 2, 2.8, 4, 5.6, 8, 11, 16],
    maxFNumber: 16,
    blades: 7,
    bladeRoundedness: 0.7,
  },

  /* ── Parallel plate PP (patent Table 1 surfaces 16–17): traced, not drawn ── */
  rearPlates: [
    {
      label: "PP",
      thicknessMm: 2.8,
      nd: 1.5168,
      vd: 64.2,
      glass: "N-BK7",
      gapAfterMm: 3.134,
      source:
        "US 2014/0285903 A1, Example 1 Table 1 surfaces 16–17; gap to image derived, not printed (Table 7 BF 21.98 − 17.00 − 2.80/1.5168)",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent describes PP, a plane-parallel optical member between the lens and the image plane, as standing for camera-side cover glass and filters.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "FRONT (GF)", fromSurface: "1", toSurface: "8" },
    { text: "REAR (GR)", fromSurface: "10A", toSurface: "15" },
  ],
  doublets: [{ text: "T1", fromSurface: "12", toSurface: "15" }],

  /* ── Layout tuning ── */
  layout: { scFill: 0.5, yScFill: 0.35 },
} satisfies LensDataV2Input;

export default LENS_DATA;
