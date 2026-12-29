import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP2023063766A Example 1, Tables 1–2; Figure 1 supplies estimated optical rims.
 * Table trace: EFL 49.9977 mm, BFL 18.7323 mm, total track 83.76 mm.
 * Production field angle and minimum focus are metadata, not patent measurements.
 * The patent gives infinity only. Close focus uses an inferred whole-unit extension,
 * not the production floating mechanism. Aspheres govern both shape and exact tracing.
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "nokton-50f1",
  maker: "Voigtländer",
  name: "VOIGTLÄNDER NOKTON 50mm f/1 Aspherical",
  subtitle: "JP2023063766A EXAMPLE 1 — COSINA / OGINO",

  catalog: {
    lensMounts: ["nikon-z", "sony-fe", "leica-m", "canon-rf"],
    imageFormat: "135-full-frame",
    specs: ["9 ELEMENTS / 7 GROUPS", "f = 49.998 mm", "F/1.0", "2ω = 47.9°", "3 ASPHERICAL SURFACES"],
    elementCount: 9,
    groupCount: 7,
    focalLengthMm: { marketing: 50, design: 49.9977 },
    fNumber: { marketing: 1.0, design: 1.0 },
  },

  source: {
    patentNumber: "JP 2023-063766 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 2023,
    authors: ["Kazuhiro Ogino"],
    assignees: ["Cosina Co., Ltd."],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Pos. Meniscus (1× Asph)",
      nd: 1.90525,
      vd: 35.04,
      focalLengthMm: 119.3,
      glass: "S-LAH93 (OHARA, catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Front positive meniscus; ASP1 corrects spherical aberration — 739 µm departure at H = 26 mm",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.90043,
      vd: 37.37,
      focalLengthMm: 60.2,
      glass: "TAFD37A (HOYA, catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Second extreme-index power element; shares G1 refractive load with L1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: -37.2,
      glass: "S-TIH6 (OHARA catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "G1 negative element; Petzval corrector and chromatic balancer (νd = 25.46)",
    },
    {
      id: 4,
      name: "L4f",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.76182,
      vd: 26.61,
      focalLengthMm: -21.2,
      glass: "S-TIH14 (OHARA, catalog equivalent; production supplier unspecified) / SF14-family dense flint",
      apd: false,
      role: "Cemented in L4; primary chromatic lever — strongest negative power in system (f = −21.2 mm)",
      cemented: "L4",
    },
    {
      id: 5,
      name: "L4r",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 40.69,
      focalLengthMm: 23.3,
      glass: "S-LAH58 (OHARA catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Cemented in L4; high-index positive partner, same patent nd/vd as L5 and L6f",
      cemented: "L4",
    },
    {
      id: 6,
      name: "L5",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 40.69,
      focalLengthMm: 54.7,
      glass: "S-LAH58 (OHARA catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Standalone positive element; power-sharing with L4r and L6f (same patent nd/vd)",
    },
    {
      id: 7,
      name: "L6f",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 40.69,
      focalLengthMm: 36.1,
      glass: "S-LAH58 (OHARA catalog equivalent; production supplier unspecified)",
      apd: false,
      role: "Cemented in L6; field and chromatic correction, third element with the same patent nd/vd",
      cemented: "L6",
    },
    {
      id: 8,
      name: "L6r",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.55298,
      vd: 55.07,
      focalLengthMm: -52.3,
      glass: "J-KZFH4 (HIKARI catalog-equivalent to patent 553551; production supplier unspecified)",
      apd: false,
      role: "Cemented in L6; low-index negative partner for field curvature correction",
      cemented: "L6",
    },
    {
      id: 9,
      name: "L7",
      label: "Element 9",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.80835,
      vd: 40.55,
      focalLengthMm: -154.6,
      glass: "L-LAH84 (OHARA catalog-equivalent; patent supplier unspecified)",
      apd: false,
      role: "Rear negative meniscus with two patent aspheres; f/f_le = −0.3234",
    },
  ],

  /* Table 1 prescription. Semi-diameters are inferred, not tabulated.
   * Figure 1 optical rims give L5 ~18 mm, L6 cemented interface ~15.5 mm,
   * and L7 ~13 mm. Surface 15 uses 12.2 mm for cross-gap clearance.
   * Front apertures retain the existing ray-envelope allowance above drawn rims.
   * The stop radius is derived from the design f-number by runtime aperture sizing.
   * Surface 8's concave rim reaches 3.69 mm ahead of its vertex at the 17 mm rim, past the printed stop 3.24 mm
   * ahead. A flat rim cut at the stop plane (rimCutDepthMm 3.24) ends the cap at r = 15.97 mm, inside the
   * 16.138 mm f/1 iris; an opaque land runs from there to the rim. A ray past 15.97 mm at the stop plane steps
   * back to the cap and is clipped on the land. The beam admitted by the current inferred SDs reaches 15.35 mm.
   * Passing the nominal F/1 ray instead needs S8 radius 16.1438 mm (sag 3.3125 mm); the inferred-cut guard
   * needs about 3.334 mm depth, beyond the source stop plane at 3.24 mm. The literal geometry remains limited.
   */
  /* (moved from asph) ── Aspherical coefficients — Patent Table 2, Example 1 ──
   *  Keyed by surface label.  Sag equation:
   *    Z = (C·H²)/(1+√(1−(1+K)·C²·H²)) + A4·H⁴ + A6·H⁶ + ... + A14·H¹⁴
   *  Used for element shape and exact surface tracing.
   *  For all-spherical designs, set asph: {}
   */
  // Fig. 1 (PDF p. 10): S4/S6/S15 retain their optical caps with square outer lands.
  // S17A cap-end q≈0.93 at ≈24.3 native px/mm; its inferred cut moves outward
  // to radius 12.810 mm for full-beam clearance. Existing S8 stop-plane cut remains.
  surfaces: [
    {
      label: "1A",
      R: 40.765,
      d: 4.89,
      sd: 27.0,
      medium: 1,
      asphere: {
        K: -0.02238,
        A4: -1.0281e-6,
        A6: 6.04388e-10,
        A8: -4.31143e-12,
        A10: 5.62572e-15,
        A12: -3.29805e-18,
        A14: -5.97602e-23,
      },
    },
    { label: "2", R: 65.488, d: 1.07, sd: 26.0 },
    { label: "3", R: 32.975, d: 8.01, sd: 24.0, medium: 2 },
    { label: "4", R: 84.15, d: 0.87, sd: 20.0, rimExtensionSd: 24 },
    { label: "5", R: 58.596, d: 1.65, sd: 19.0, medium: 3 },
    { label: "6", R: 19.835, d: 12.05, sd: 17.0, rimExtensionSd: 19 },
    { label: "STO", R: "flat", d: 3.24 },
    { label: "8", R: -40.995, d: 1.55, sd: 17.0, rimCutDepthMm: 3.24, medium: 4 },
    { label: "9", R: 26.578, d: 10.8, sd: 17.0, medium: 5 },
    { label: "10", R: -90.702, d: 0.31, sd: 17.0 },
    { label: "11", R: 78.611, d: 5.05, sd: 18, medium: 6 },
    { label: "12", R: -125.199, d: 0.31, sd: 18 },
    { label: "13", R: 53.736, d: 9.47, sd: 16.0, medium: 7 },
    { label: "14", R: -78.407, d: 1.55, sd: 15.5, medium: 8 },
    { label: "15", R: 45.846, d: 1.42, sd: 12.2, rimExtensionSd: 15.5 },
    {
      label: "16A",
      R: 3376.612,
      d: 2.78,
      sd: 13,
      medium: 9,
      asphere: {
        K: -20,
        A4: 2.4371e-5,
        A6: -9.23649e-8,
        A8: 1.14851e-9,
        A10: -1.18851e-11,
        A12: 5.37423e-14,
        A14: -9.17045e-17,
      },
    },
    {
      label: "17A",
      rimCutDepthMm: 1.46,
      R: 120.496,
      sd: 13,
      asphere: {
        K: 20,
        A4: 3.37528e-5,
        A6: -2.40831e-8,
        A8: -1.16539e-10,
        A10: 1.9524e-13,
        A12: -7.7965e-16,
        A14: 2.20734e-18,
      },
    },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 18.740 mm air gap after surface 17A ends within 0.008 mm of paraxial focus.",
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.45,
    description:
      "JP2023063766A discloses infinity only. The 0.45 m endpoint is an inferred paraxial unit-extension model: all optics and the stop move 7.395 mm toward the object. It does not reproduce the mirrorless production floating mechanism.",
  },

  /* (moved from var) ── Variable air spacings ──
   *  Keyed by surface label.  [thickness_infinity, thickness_close_focus]
   *  Inferred unit extension: BFD increases by 7.394899233 mm, solving the
   * paraxial object-to-image conjugate at 450 mm. Cosina
   *  advertises a floating mechanism for the mirrorless variants, but this
   *  patent does not provide close-focus internal-spacing tables.
   */
  gaps: { "17A": { label: "BF (modeled)", values: [[18.74, 26.134899232679075]] } },

  /* ── Aperture configuration ── */
  aperture: {
    nominalFNumber: 1.0,
    fStops: [1, 1.2, 1.4, 1.8, 2, 2.5, 2.8, 3.5, 4, 4.5, 5.6, 6.3, 8, 11, 16],
    blades: 12,
  },

  projection: { kind: "rectilinear", fullFieldDeg: 47.9 },

  /* ── Group and doublet annotations ── */
  groups: [
    { text: "G1 (FRONT)", fromSurface: "1A", toSurface: "6" },
    { text: "G2 (REAR)", fromSurface: "8", toSurface: "17A" },
  ],
  doublets: [
    { text: "L4", fromSurface: "8", toSurface: "10" },
    { text: "L6", fromSurface: "13", toSurface: "15" },
  ],

  /* ── Layout tuning (overrides defaults) ── */
  layout: { scFill: 0.5, yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
