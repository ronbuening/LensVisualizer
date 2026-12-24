import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Laowa 15mm f/2 Zero-D
 * Data source: US 2018/0149842 A1, Example 1, Anhui Changgeng Optics Technology Co., Ltd. / Xiaohua Zhang.
 *
 * This is the patent prescription at f = 15.5 mm. No production-scale rescaling has been applied.
 * The image-side plane-parallel plate listed at patent surfaces 24-25 (2.0 mm, nd 1.51680, νd 64.20) and the
 * D(25) = 1.0 mm air gap to the image are modeled in `rearPlates` (traced, not drawn). Surface 23A stores the
 * patent's physical D(23) gap to the plate: 15.6837 mm at infinity, 15.9816 mm at the 0.020x state.
 *
 * 2026-10-27 localization audit: all R/d/nd/vd rows and all four asphere blocks match the printed Example 1
 * (PDF pp. 7-8), including the standard (1+K) convention. The verbatim prescription does not reproduce Fig. 2's
 * spherical/field-curvature plots. No source-supported single-slip correction was isolated; source.errata records
 * the unresolved contradiction. Retain the printed coefficients and inferred rims; do not use the failed RI fields
 * as a production illumination prediction.
 *
 * Focus model: the patent publishes only the infinity state and a 0.020x comparison state. The variable gaps below
 * therefore model the published patent focus interval only, not the full production 0.15 m / 0.25x macro travel.
 *
 * Semi-diameters are inferred render apertures, not patent-published clear apertures. They were constrained by
 * paraxial marginal/chief-ray geometry, the 72 mm production filter thread, conic limits, rim slope, edge thickness,
 * and cross-gap sag intrusion. The off-axis ray field fraction is deliberately conservative because this is a
 * 109.4 degree full-field ultra-wide design and the viewer's diagnostic rays are paraxial. Surface 23A was later
 * raised from 9.0 to 10.1 mm to pass the traced chief ray to the full-frame corner (21.65 mm at 53.4°; patent
 * Y = 21.63 mm, ω = 54.7°) in the 2026-09-24 field-coverage audit; surface 22A stays at 9.0 mm, inside its
 * 9.61 mm conic limit.
 */

const LENS_DATA = {
  schema: 2,
  key: "laowa-15mm-f2-zero-d",
  maker: "Laowa",
  name: "LAOWA 15mm f/2 Zero-D",
  subtitle: "US 2018/0149842 A1 Example 1 - Anhui Changgeng Optics / Xiaohua Zhang",

  catalog: {
    lensMounts: ["sony-fe", "canon-rf", "nikon-z", "l-mount"],
    imageFormat: "135-full-frame",
    specs: [
      "Patent Example 1",
      "12 elements / 9 groups",
      "f = 15.505 mm design",
      "F/2.06 design; f/2 marketed",
      "2ω = 109.4° patent field",
      "4 aspherical surfaces on 2 elements",
    ],
    elementCount: 12,
    groupCount: 9,
    focalLengthMm: { marketing: 15, design: 15.5052 },
    fNumber: { marketing: 2, design: 2.06 },
  },

  source: {
    patentNumber: "US 2018/0149842 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2018,
    authors: ["Xiaohua Zhang"],
    assignees: ["Anhui Changgeng Optics Technology Co., Ltd."],
    errata: [
      {
        status: "unresolved",
        note:
          "Example 1 R/d/nd/vd and asphere coefficients match US 2018/0149842 A1 PDF pp. 7-8, but the printed prescription gives d-line LSA +5.089/+2.280/+1.105/+0.423 mm at pupil 1/0.85/0.7/0.5, outside Fig. 2's +/-0.3 mm spherical-aberration axis (PDF p. 3), and large field-curvature errors outside its +/-0.5 mm axis. Changing only surface 22 K from +1.1397 to -1.1397 reduces LSA but gives -25.5% distortion and only 16.51 mm image height near 55 degrees, contradicting Fig. 2's 21.63 mm field and +/-5% distortion axis. No replacement meets the two-kind source-evidence standard; printed values are retained.",
      },
    ],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.72916,
      vd: 54.67,
      focalLengthMm: -46.41,
      glass: "TAC8 / S-LAL18 / H-LaK52 class (729-547)",
      apd: false,
      role: "Large front meniscus for wide-angle field acceptance and front-group angular compression.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Neg. Meniscus (2x Asph)",
      nd: 1.8061,
      vd: 40.73,
      focalLengthMm: -35.11,
      glass: "M-NBFD130 / NBFD13 class (806-407)",
      apd: false,
      role: "Double-sided aspherical negative element for distortion, coma, and astigmatism control in the high-field front section.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: -50.34,
      glass: "FD60 / N-SF6 class (805-255)",
      apd: false,
      role: "Dense-flint member completing the strongly negative G1F front sub-group and contributing lateral-color balance.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.91082,
      vd: 35.25,
      focalLengthMm: 28.54,
      glass: "TAFD35L / TAFD35 class (911-353)",
      apd: false,
      role: "Strong positive recovery element at the front of G1B, restoring convergence after G1F.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: -22.4,
      glass: "FCD1 / N-PK52A / S-FPL51 class (497-816)",
      apd: "inferred",
      apdNote:
        "ED fluorophosphate class inferred from nd=1.49700 and νd=81.61; patent publishes no partial-dispersion data.",
      role: "Negative ED member of the fixed-front achromatizing doublet.",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.62004,
      vd: 36.3,
      focalLengthMm: 19.64,
      glass: "E-F2 / N-F2 class (620-363)",
      apd: false,
      role: "Positive flint partner in the G1B cemented/contact doublet.",
      cemented: "D1",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.8061,
      vd: 33.27,
      focalLengthMm: -39.62,
      glass: "NBFD15 / NBFD15-W class (806-333)",
      apd: false,
      role: "Post-stop negative cone shaper and field-control element at the front of the moving rear group.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Negative Meniscus",
      nd: 1.90366,
      vd: 31.31,
      focalLengthMm: -49.98,
      glass: "TAFD25 / N-LASF46B class (904-313)",
      apd: false,
      role: "High-index negative member of the rear correction triplet.",
      cemented: "T1",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 14.41,
      glass: "FCD1 / N-PK52A / S-FPL51 class (497-816)",
      apd: "inferred",
      apdNote:
        "ED fluorophosphate class inferred from nd=1.49700 and νd=81.61; patent publishes no partial-dispersion data.",
      role: "Strong positive ED core of the moving rear triplet.",
      cemented: "T1",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Negative Meniscus",
      nd: 1.83481,
      vd: 42.72,
      focalLengthMm: -29.67,
      glass: "TAFD5G class (835-427)",
      apd: false,
      role: "High-index negative rear member of the triplet, balancing the strong positive ED core.",
      cemented: "T1",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 28.38,
      glass: "FCD1 / N-PK52A / S-FPL51 class (497-816)",
      apd: "inferred",
      apdNote:
        "ED fluorophosphate class inferred from nd=1.49700 and νd=81.61; patent publishes no partial-dispersion data.",
      role: "Rear positive ED singlet for axial-color, rear-convergence, and field correction.",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Neg. Meniscus (2x Asph)",
      nd: 1.58313,
      vd: 59.46,
      focalLengthMm: -91.42,
      glass: "M-BACD12 / L-BAL42 / D-ZK2 class (583-595)",
      apd: false,
      role: "Weak rear double-sided aspherical meniscus for final distortion, astigmatism, and field-curvature trimming.",
    },
  ],

  // Cap-end lands: original patent figure rechecked 2026-10-29; see audit for scale and beam-safe cuts.
  surfaces: [
    { label: "1", R: 43.7777, d: 1.8, sd: 20.6, medium: 1 },
    { label: "2", R: 18.7557, d: 5.6312, sd: 16.6, rimExtensionSd: 20.6 },
    {
      label: "3A",
      R: 25.0,
      d: 2.0,
      sd: 10.0,
      medium: 2,
      asphere: { K: -1.3707, A4: -1.17922e-5, A6: -2.42926e-8, A8: 1.19122e-10, A10: -4.63418e-13, A12: 4.68088e-16 },
    },
    {
      label: "4A",
      rimExtensionSd: 10,
      R: 12.8006,
      d: 3.4629,
      sd: 8.3,
      asphere: { K: 0.2535, A4: -2.62577e-5, A6: -1.64819e-7, A8: 4.27783e-10, A10: -2.38377e-12, A12: 4.58404e-15 },
    },
    { label: "5", R: 35.2429, d: 1.5, sd: 8.4, medium: 3 },
    { label: "6", R: 18.4938, d: 3.6876, sd: 8.4, rimCutDepthMm: 1.9 },
    { label: "7", R: 49.4811, d: 10.0, sd: 10.8, medium: 4 },
    { label: "8", R: -49.4811, d: 1.5, sd: 10.8 },
    { label: "9", R: -34.1159, d: 2.0, sd: 9.2, rimCutDepthMm: 1.19, medium: 5 },
    { label: "10", R: 16.8442, d: 7.5, sd: 9.2, medium: 6 },
    { label: "12", R: -36.4636, sd: 9.2 },
    { label: "STO", R: "flat", d: 2.4344 },
    { label: "14", R: -64.3212, d: 2.0, sd: 9.0, medium: 7 },
    { label: "15", R: 64.3212, d: 1.0, sd: 9.0 },
    { label: "16", R: 18.1302, d: 1.5, sd: 9.7, medium: 8 },
    { label: "17", R: 12.4289, d: 9.9, sd: 9.7, medium: 9 },
    { label: "18", R: -12.4289, d: 1.5, sd: 9.7, medium: 10 },
    { label: "19", R: -26.3138, d: 0.15, sd: 9.7 },
    { label: "20", R: 30.3336, d: 7.0, sd: 10.0, medium: 11 },
    { label: "21", R: -24.3462, d: 10.5287, sd: 10.0 },
    {
      label: "22A",
      rimExtensionSd: 10.1,
      R: -14.0614,
      d: 1.8,
      sd: 9.0,
      medium: 12,
      asphere: { K: 1.1397, A4: 2.80111e-5, A6: 1.12817e-7, A8: -9.53129e-9, A10: 2.83332e-11, A12: 0 },
    },
    {
      label: "23A",
      R: -20.0,
      sd: 10.1,
      asphere: { K: -6.2261, A4: -3.98955e-5, A6: 1.56517e-6, A8: -1.18499e-8, A10: 4.20888e-11, A12: -6.3552e-14 },
    },
  ],

  focus: {
    closeFocusM: 0.97,
    description:
      "Patent rear/inner focus: Gr1 fixed; the stop plus Gr2 translate objectward by 0.298 mm at the patent 0.020x state. The production 0.15 m / 0.25x close-focus spacing is not published in the patent and is not extrapolated here.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 782.66,
        distanceReference: "first-surface",
        sourceMagnification: "0.020",
        source: "US 2018/0149842 A1, Example 1 (PDF p. 8): prints “0.020 times” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription at magnification 0.0195, the nearest value that rounds to the print; focused on its image plane the state gives 0.01750.",
      },
    ],
    // (moved from publishedStations) The close-focus row is source-tabulated.
    published: [1],
  },

  gaps: { "12": { label: "D12", values: [[3.448, 3.15]] }, "23A": { label: "BF", values: [[15.6837, 15.9816]] } },

  aperture: { nominalFNumber: 2.06, fStops: [2.06, 2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  /* ── Image-side plane-parallel plate (patent surfaces 24–25): traced, not drawn ── */
  rearPlates: [
    {
      thicknessMm: 2.0,
      nd: 1.5168,
      vd: 64.2,
      glass: "N-BK7",
      gapAfterMm: 1.0,
      source: "US 2018/0149842 A1, Example 1 surfaces 24–25; D(25) = 1.0000",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent's table ends with a flat 2 mm plate that its text does not name. It stands 1 mm ahead of the image, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "G1F", fromSurface: "1", toSurface: "6" },
    { text: "G1B", fromSurface: "7", toSurface: "12" },
    { text: "Gr2 focus", fromSurface: "STO", toSurface: "23A" },
  ],
  doublets: [
    { text: "D1", fromSurface: "9", toSurface: "12" },
    { text: "T1", fromSurface: "16", toSurface: "19" },
  ],

  layout: { scFill: 0.62, yScFill: 0.58 },

  rays: { offAxisFieldFrac: 0.2 },
} satisfies LensDataV2Input;

export default LENS_DATA;
