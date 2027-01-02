import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           LENS DATA — FUJIFILM FUJINON XF 18mm f/2 R               ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 2014/0240851 A1 Example 4 (Kawamura / Fujifilm).  ║
 * ║  Compact retrofocus wide-angle for X-mount APS-C.                  ║
 * ║  8 elements / 7 groups, 4 aspherical surfaces (2 glass-mold).      ║
 * ║  Focus: unit focusing (entire lens translates).                    ║
 * ║                                                                    ║
 * ║  NOTE ON ASPHERICAL COEFFICIENTS:                                  ║
 * ║    The patent uses an extended polynomial including odd/even       ║
 * ║    terms A3–A16. Exact Example 4 Table 8 coefficients are         ║
 * ║    transcribed below, with the renderer conic K = KA − 1.          ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    The patent lists effective radii only for S13 and S14 (Table    ║
 * ║    17: Re1 = 5.800, Re2 = 6.956), which S13A/S14A use. Other SDs   ║
 * ║    are estimated from paraxial marginal + chief ray trace at the   ║
 * ║    APS-C production field (ω ≈ 37°) with 8% mechanical clearance;  ║
 * ║    S12 stays constrained by cross-gap sag intrusion at the         ║
 * ║    2.40 mm air gap. S15/S16 were raised to pass the traced chief   ║
 * ║    ray to the APS-C corner (2026-09-24 field-coverage audit).      ║
 * ║                                                                    ║
 * ║  OPTICAL MEMBER PP:                                                ║
 * ║    Patent Table 7 surfaces 17-18 (2.70 mm, nd 1.51633, νd 64.14)   ║
 * ║    are modeled in `rearPlates` (traced, not drawn). S16 keeps the  ║
 * ║    patent's 7.80 mm gap to PP and its focus variation. No gap      ║
 * ║    after PP is printed; 3.212 mm puts the image plane at the       ║
 * ║    prescription's paraxial focus with the printed d12 = 2.40 mm,   ║
 * ║    which the printed f and FIG. 4 suggest is a misprint for ≈3.2.  ║
 * ║                                                                    ║
 * ║  IMPORTANT: This file describes ONLY the optical design:           ║
 * ║    ✓ Glass elements and surfaces (front element to image plane)   ║
 * ║    ✓ Aperture stop and variable focus gap                         ║
 * ║    ✗ DO NOT include: mechanical parts (cover glass: `rearPlates`)  ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 *
 * Image-plane audit: Table 7 D16 = 7.80 mm ends at PP, not the image.
 * PP is 2.70 mm, nd = 1.516330, vd = 64.14; D18 is blank. Because the
 * source prints no trailing gap at all, `rearPlates` fills it at the
 * prescription's paraxial focus (box above). This fills a blank; it does
 * not override a printed distance. The printed f = 18.844 mm differs from
 * the table's 18.626043 mm paraxial EFL, consistent with the suspected
 * d12 misprint. See the audit sidecar.
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "fujifilm-xf18f2r",
  maker: "Fujifilm",
  name: "FUJIFILM FUJINON XF 18mm f/2 R",
  subtitle: "US 2014/0240851 A1 Example 4 — Kawamura / Fujifilm",

  catalog: {
    lensMounts: ["fujifilm-x"],
    imageFormat: "aps-c",
    specs: [
      "8 ELEMENTS / 7 GROUPS",
      "f ≈ 18.8 mm",
      "F/2.06",
      "2ω ≈ 76.5°",
      "4 ASPHERICAL SURFACES (2 GLASS-MOLD ELEMENTS)",
    ],
    elementCount: 8,
    groupCount: 7,
    /* ── Explicit metadata fields ── */
    focalLengthMm: { marketing: 18, design: 18.844 },
    fNumber: { marketing: 2.0, design: 2.06 },
    closeFocusM: { marketing: 0.18 },
  },

  source: {
    patentNumber: "US 2014/0240851 A1",
    example: { label: "Example 4", id: "4" },
    patentYear: 2014,
    authors: ["Daiki Kawamura"],
    assignees: ["Fujifilm Corporation"],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconcave Negative",
      nd: 1.517417,
      vd: 52.43,
      focalLengthMm: -16.1,
      glass: "S-NSL36 (OHARA)",
      apd: false,
      role: "Front negative — defines retrofocus geometry, diverges field for wide-angle coverage",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.834,
      vd: 37.16,
      focalLengthMm: 25.8,
      glass: "S-LAH60 (OHARA)",
      apd: false,
      role: "Partially compensates L1 divergence, begins converging beam toward stop",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.647689,
      vd: 33.79,
      focalLengthMm: -22.3,
      glass: "E-FD2 (HOYA)",
      apd: false,
      role: "Doublet flint — provides chromatic correction via high dispersion",
      cemented: "Ja",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.804,
      vd: 46.57,
      focalLengthMm: 20.4,
      glass: "S-LAH65V (OHARA)",
      apd: false,
      role: "Doublet crown — primary converging power, corrects longitudinal and lateral chromatic aberration",
      cemented: "Ja",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive (2× Asph)",
      nd: 1.80348,
      vd: 40.45,
      focalLengthMm: 26.5,
      glass: "S-LAH63 (OHARA, glass-mold)",
      apd: false,
      role: "Aspherical corrector — corrects higher-order spherical aberration at f/2 aperture",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.92286,
      vd: 18.9,
      focalLengthMm: -15.5,
      glass: "S-NPH2 (OHARA)",
      apd: false,
      role: "Field flattener — extreme-index dense flint controls Petzval sum and higher-order chromatic",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.80348,
      vd: 40.45,
      focalLengthMm: -26.7,
      glass: "S-LAH63 (OHARA, glass-mold)",
      apd: false,
      role: "Patent 'Lens B' — aspherical meniscus balances spherical aberration, field curvature, and distortion",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.834807,
      vd: 42.71,
      focalLengthMm: 23.5,
      glass: "S-LAH55VS (OHARA)",
      apd: false,
      role: "Patent 'Lens A' — final convergence and exit pupil control for sensor telecentricity",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ──
   *  Exact Example 4 Table 8 odd/even coefficients, with K = KA − 1.
   */
  // US 2014/0240851 A1, PDF p. 3. S2 ends at 6.8 mm. Its flat land reaches the 7.6 mm front rim.
  surfaces: [
    { label: "1", R: -130.0, d: 1.0, sd: 7.6, medium: 1 },
    { label: "2", R: 8.9033, d: 2.2, sd: 6.8, rimExtensionSd: 7.6 },
    { label: "3", R: 20.1515, d: 2.2, sd: 6.8, medium: 2 },
    { label: "4", R: 296.1613, d: 1.5, sd: 6.5 },
    { label: "STO", R: "flat", d: 3.0 },
    { label: "6", R: 24.734, d: 0.86, sd: 6.5, medium: 3 },
    { label: "7", R: 9.0025, d: 5.0, sd: 6.5, medium: 4 },
    { label: "8", R: -24.1575, d: 0.36, sd: 6.5 },
    {
      label: "9A",
      R: 57.6598,
      d: 2.21,
      sd: 6.3,
      medium: 5,
      asphere: {
        K: 3.81697393,
        A4: 1.0571174e-4,
        A6: 6.68165534e-6,
        A8: 2.32786056e-7,
        A10: 5.33961887e-9,
        A12: 1.48424669e-10,
        A14: -7.223172e-12,
        A16: 3.44249052e-14,
        A3: -2.87083732e-4,
        A5: -6.5302773e-5,
        A7: 8.53227276e-7,
        A9: -1.14759171e-7,
        A11: 7.5594102e-10,
        A13: -1.42751835e-12,
        A15: 3.05071684e-13,
      },
    },
    {
      label: "10A",
      R: -33.1452,
      d: 0.43,
      sd: 6.0,
      asphere: {
        K: -26.25812231,
        A4: -1.88109111e-4,
        A6: 1.52087805e-5,
        A8: -4.03960798e-8,
        A10: 7.75211108e-9,
        A12: 6.57664659e-12,
        A14: -4.2151821e-12,
        A16: 5.69869593e-14,
        A3: 1.18906335e-4,
        A5: -2.34215137e-5,
        A7: -1.00378688e-6,
        A9: -3.86232149e-8,
        A11: 3.22968768e-10,
        A13: -5.75922797e-13,
        A15: -5.22006545e-14,
      },
    },
    { label: "11", R: -147.1837, d: 0.8, sd: 5.5, medium: 6 },
    { label: "12", R: 15.9115, d: 2.4, sd: 4.8 },
    {
      label: "13A",
      R: -7.2122,
      d: 1.7,
      sd: 5.8,
      medium: 7,
      asphere: {
        K: -10.89517991,
        A4: -4.8250621e-3,
        A6: -9.11546904e-5,
        A8: -8.50728357e-7,
        A10: -1.41686834e-8,
        A12: -2.40950739e-11,
        A14: 0,
        A3: 1.85057692e-3,
        A5: 1.27004228e-3,
        A7: -3.89232232e-6,
        A9: 3.21279636e-7,
        A11: -9.17275261e-10,
      },
    },
    {
      label: "14A",
      R: -12.0,
      d: 0.86,
      sd: 6.956,
      asphere: {
        K: -10.8579312,
        A4: -6.33880498e-4,
        A6: -5.27618751e-6,
        A8: 1.55286768e-7,
        A10: -1.95650895e-8,
        A12: -1.17572834e-10,
        A14: 0,
        A3: 5.217567e-4,
        A5: 1.8368828e-4,
        A7: -1.61504338e-6,
        A9: 4.00169628e-8,
        A11: 2.6639122e-9,
      },
    },
    { label: "15", R: 52.1174, d: 5.3, sd: 9.1, medium: 8 },
    { label: "16", R: -30.0118, sd: 10.1 }, // physical gap to PP
  ],

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.208,
    description: "Unit focusing — entire optical assembly translates along the optical axis.",
  },

  /* (moved from var) ── Variable air spacings (unit focus) ──
   *  Unit focusing: entire lens translates, only BFD changes.
   *  Close-focus extension ≈ f²/(MFD − f) ≈ 2.2 mm at 0.18 m.
   */
  gaps: { "16": { label: "BF", values: [[7.8, 10.0]] } },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 2.06, fStops: [2.06, 2.8, 4, 5.6, 8, 11, 16] },

  /* ── Optical member PP (patent Table 7 surfaces 17–18): traced, not drawn ──
   *  Table 7 prints no gap after PP; 3.212 mm puts the image plane at the prescription's paraxial
   *  focus (air back focus 12.793 mm from S16 = 7.80 + 2.70/1.51633 + 3.212).
   */
  rearPlates: [
    {
      label: "PP",
      thicknessMm: 2.7,
      nd: 1.51633,
      vd: 64.14,
      glass: "S-BSL7",
      gapAfterMm: 3.212,
      source: "US 2014/0240851 A1, Example 4 Table 7 surfaces 17–18",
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
    { text: "G1", fromSurface: "1", toSurface: "4" },
    { text: "G2", fromSurface: "6", toSurface: "16" },
  ],
  doublets: [{ text: "Ja", fromSurface: "6", toSurface: "8" }],

  /* ── Layout tuning ── */
  layout: { scFill: 0.55, yScFill: 0.32 },
} satisfies LensDataV2Input;

export default LENS_DATA;
