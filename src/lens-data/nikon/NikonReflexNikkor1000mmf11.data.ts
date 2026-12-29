import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Fresh 2026-10-30 original figure/table review; qualified glass curves do not identify suppliers.
 * Nikon Reflex-Nikkor 1000mm f/11
 *
 * Data source: US 3,507,556, Embodiment 1 / Claim 1 (Yoshiyuki Shimizu, Nippon Kogaku K.K.).
 * The prescription is an all-spherical folded Mangin catadioptric: a weak front corrector, two
 * second-surface mirrors, and a rear two-element negative correcting group.
 *
 * Verification, using an independent meridional ray trace of the folded path:
 *   EFL = 1001.40 mm; BFD from r10 = 89.62 mm; image plane z = 263.82 mm.
 *   Standalone refractive focal lengths: L1 1316.0 mm, M1 substrate -1759.6 mm,
 *   M2 substrate -909.5 mm, L2 -99.3 mm, L3 283.1 mm.
 *
 * NOTE ON SEMI-DIAMETERS:
 *   The patent does not publish semi-diameters. Values here are estimated from the f/11 entrance
 *   pupil, the patent's 1.23° plotted half-field, and a marginal/chief-ray envelope traced through
 *   the folded path. They are deliberately conservative and include mechanical clearance.
 *
 * NOTE ON MIRROR/FOLDED PATHS:
 *   M1 and M2 are second-surface Mangin mirrors. The primary mirror is annular, with a central
 *   perforation for the final beam and rear correcting group. The synthetic OBS surface represents
 *   the central obstruction from the secondary assembly; it is not a separate glass element.
 *   opticalPath.surfaceOrder gives the actual optical hit sequence. The patent's folded intervals run
 *   from the surface light leaves: after the double pass through M1 (R3→R4→R3), 147.0 is measured from
 *   R3 to R5 and, after the double pass through M2, 150.0 from R5 to r7. The rear correcting group
 *   therefore lies inside the primary perforation, 3.0 mm behind R3, so the M1R→L2F gap is negative.
 *
 * NOTE ON FOCUS:
 *   The patent gives only the infinity prescription and no variable spacing table. The production
 *   lens has an 8 m minimum-focus specification, but the internal close-focus kinematics are not
 *   modeled here.
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-reflex-nikkor-1000mm-f11",
  maker: "Nikon",
  name: "NIKON REFLEX-NIKKOR 1000mm f/11",
  subtitle: "US 3,507,556 Embodiment 1 — Nippon Kogaku / Shimizu",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: ["5 elements / 5 groups", "f ≈ 1001.4 mm", "Fixed f/11", "2ω = 2°30′", "All-spherical Mangin catadioptric"],
    elementCount: 5,
    groupCount: 5,
    focalLengthMm: { marketing: 1000, design: 1001.4 },
    fNumber: { marketing: 11, design: 11 },
  },

  source: {
    patentNumber: "US 3,507,556",
    example: { label: "Embodiment 1", id: "1" },
    patentYear: 1970,
    authors: ["Yoshiyuki Shimizu"],
    assignees: ["Nippon Kogaku K.K."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Front corrector",
      type: "Plano-Convex Positive",
      nd: 1.51823,
      vd: 59.0,
      focalLengthMm: 1316.0,
      glass:
        "E-C3 (catalog-compatible spectral proxy; patent 1.51823/59, catalog 1.51823/58.96; production supplier unspecified)",
      apd: false,
      role: "Weak positive front corrector; contributes spherical-aberration and sine-condition balancing before the folded mirror train.",
    },
    {
      id: 2,
      name: "M1",
      label: "Primary Mangin mirror",
      type: "Negative Meniscus, second-surface concave mirror",
      nd: 1.54072,
      vd: 47.2,
      focalLengthMm: -1759.6,
      glass:
        "E-FEL2 (catalog-compatible spectral proxy; patent 1.54072/47.2, catalog 1.54072/47.2; production supplier unspecified)",
      apd: false,
      role: "Annular primary Mangin. The glass substrate is weakly negative as a refractor, while the rear reflecting surface supplies the main convergence.",
    },
    {
      id: 3,
      name: "M2",
      label: "Secondary Mangin mirror",
      type: "Meniscus, second-surface convex mirror",
      nd: 1.54814,
      vd: 45.9,
      focalLengthMm: -909.5,
      glass:
        "E-FEL1 (catalog-compatible spectral proxy; patent 1.54814/45.9, catalog 1.54814/45.82; production supplier unspecified)",
      apd: false,
      role: "Small convex Mangin secondary that enlarges and relays the primary image back through the primary perforation.",
    },
    {
      id: 4,
      name: "L2",
      label: "Rear negative corrector",
      type: "Biconcave Negative",
      nd: 1.5168,
      vd: 64.2,
      focalLengthMm: -99.3,
      glass:
        "H-K9L (catalog-compatible spectral proxy; patent 1.5168/64.2, catalog 1.5168/64.2; production supplier unspecified)",
      apd: false,
      role: "Strong negative element in the rear diverging group; primary contributor to field-flattening power.",
    },
    {
      id: 5,
      name: "L3",
      label: "Rear positive flint",
      type: "Biconvex Positive",
      nd: 1.74077,
      vd: 27.7,
      focalLengthMm: 283.1,
      glass:
        "E-FD13 (catalog-compatible spectral proxy; patent 1.74077/27.7, catalog 1.74077/27.76; production supplier unspecified)",
      apd: false,
      role: "Positive dense-flint partner for L2; moderates colour and spherical residuals while keeping the rear group net negative.",
    },
  ],

  surfaces: [
    // Synthetic fixed entrance aperture and central obstruction. Not a mechanical diaphragm.
    { label: "STO", R: "flat", d: 0.05, sd: 45.52 },
    { label: "OBS", R: "flat", d: 0.05, sd: 18.2, interaction: { type: "block" } },

    // L1 front corrector.
    { label: "1", R: 682.0, d: 10.0, sd: 52.0, medium: 1 },
    { label: "2", R: "flat", d: 4.7, sd: 52.0 },

    // M2 is physically near L1. Light later reaches M2F first, reflects from M2R, and exits M2F.
    {
      label: "M2R",
      R: -258.42,
      d: 3.3,
      sd: 22.0,
      medium: 3,
      interaction: { type: "reflect", mirrorKind: "second-surface" },
    },
    { label: "M2F", R: -169.43, d: 147.0, sd: 22.0 },

    // Primary Mangin. The 10 mm patent thickness is R3→R4; the rear correctors sit inside the central opening.
    { label: "M1F", R: -319.0, d: 10.0, sd: 48.0, innerSd: 16.5, medium: 2 },
    {
      label: "M1R",
      R: -485.185,
      d: -7.0,
      sd: 48.0,
      innerSd: 16.5,
      interaction: { type: "reflect", mirrorKind: "second-surface" },
    },

    // Rear diverging/correcting pair, mounted through the primary opening.
    { label: "L2F", R: -200.0, d: 1.7, sd: 16.5, medium: 4 },
    { label: "L2R", R: 69.2, d: 2.0, sd: 16.5 },
    { label: "L3F", R: 600.0, d: 2.4, sd: 16.5, medium: 5 },
    { label: "L3R", R: -321.86, d: 89.6236, sd: 16.5 },
  ],
  sensorStack: { source: "none", note: "The folded prescription specifies no camera-side filter stack." },

  focus: {
    closeFocusM: 8,
    description:
      "Manual focusing ring; the patent supplies only the infinity prescription, so close-focus variable spacing is not modeled.",
  },

  aperture: { nominalFNumber: 11, fStops: [11], maxFNumber: 11 },

  // US 3,507,556 Fig. 3 plots astigmatism and distortion to a 1.23° half-field.
  projection: { kind: "rectilinear", fullFieldDeg: 2.46, maxTraceFieldDeg: 1.23 },

  opticalPath: {
    surfaceOrder: ["STO", "OBS", "1", "2", "M1F", "M1R", "M1F", "M2F", "M2R", "M2F", "L2F", "L2R", "L3F", "L3R"],
    imagePlane: { z: 263.8236, label: "IMG" },
    maxInteractions: 16,
  },

  groups: [
    { text: "L1", fromSurface: "1", toSurface: "2" },
    { text: "M2", fromSurface: "M2R", toSurface: "M2F" },
    { text: "M1", fromSurface: "M1F", toSurface: "M1R" },
    { text: "L2-L3", fromSurface: "L2F", toSurface: "L3R" },
  ],
  doublets: [],

  layout: { svgW: 1180, svgH: 520, scFill: 0.82, yScFill: 0.62, maxAspectRatio: 2.4, lensShiftFrac: 0.08 },

  rays: { rayLeadFrac: 0.18, offAxisFieldFrac: 0.8 },
} satisfies LensDataV2Input;

export default LENS_DATA;
