import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Nikon AF-S NIKKOR 24mm f/1.4G ED
 *
 * Data source: US 8,416,512 B2, Example 3 (Nikon / Harada and Yamamoto).
 * Prescription: 12 production glass elements in 10 air-spaced groups, plus two
 * explicit 0.010 mm patent cement media retained for exact paraxial agreement.
 * Optical type: large-aperture SLR wide-angle lens; positive Gr1 + positive Gr2.
 * Focus: rear focusing by translating Gr2 toward the object side.
 *
 * NOTE ON SEMI-DIAMETERS:
 * The patent does not publish clear-aperture semi-diameters. The SDs below are
 * conservative renderer semi-diameters checked against spherical/aspherical sag,
 * edge thickness, conic limit, and signed cross-gap intrusion. They are not
 * asserted as Nikon mechanical clear apertures.
 *
 * NOTE ON CEMENT:
 * Surfaces 14/15 and 19/20 are modeled with the patent's explicit nd=1.51400,
 * vd=42.83, d=0.010 mm cement media. This preserves the published EFL/BFD and
 * cemented-group focal lengths more closely than folding the cement into glass.
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-nikkor-afs-24mm-f14g",
  maker: "Nikon",
  name: "NIKON AF-S NIKKOR 24mm f/1.4 G ED",
  subtitle: "US 8,416,512 B2 — Example 3",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "12 glass elements / 10 groups",
      "Patent f = 24.68 mm",
      "Patent FNO = 1.43",
      "2ω = 83.64°",
      "2 aspherical surfaces",
      "2 ED / anomalous-dispersion elements",
      "Rear focusing",
    ],
    elementCount: 12,
    groupCount: 10,
    focalLengthMm: { marketing: 24, design: 24.6765 },
    fNumber: { marketing: 1.4, design: 1.43 },
  },

  source: {
    patentNumber: "US 8,416,512 B2",
    example: { label: "Example 3", id: "3" },
    patentYear: 2013,
    authors: ["Hiroki Harada", "Yasushi Yamamoto"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "L11",
      type: "Negative Meniscus",
      nd: 1.8061,
      vd: 33.27,
      focalLengthMm: -64.825,
      glass: "J-LASFH6 (Hikari catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Front negative meniscus; begins wide-angle ray compression while keeping the first surface convex to the object.",
    },
    {
      id: 2,
      name: "L12",
      label: "L12",
      type: "Neg. Meniscus (1× Asph)",
      nd: 1.7725,
      vd: 49.36,
      focalLengthMm: -91.611,
      glass: "J-LASF016 (Hikari catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Second front negative meniscus; rear asphere weakens peripheral negative power for distortion and off-axis correction.",
    },
    {
      id: 3,
      name: "L13",
      label: "L13",
      type: "Weak Negative Meniscus",
      nd: 1.60311,
      vd: 60.69,
      focalLengthMm: -1222.425,
      glass: "S-BSM14 (Ohara catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Thick, nearly afocal meniscus used primarily for ray-height adjustment before the strong positive L14.",
    },
    {
      id: 4,
      name: "L14",
      label: "L14",
      type: "Biconvex Positive",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: 58.003,
      glass: "J-SF6 (Hikari catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Strong positive rear component of Gr1B; reconverges the front converter beam and helps chromatic balancing.",
    },
    {
      id: 5,
      name: "L21",
      label: "L21",
      type: "Biconcave Negative ED",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: -88.012,
      glass: "S-FPL51 (Ohara catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      apd: "inferred",
      apdNote: "Inferred ED position from production correlation and source 1.49700/81.61 coordinate; S-FPL51 is only a catalog curve, with no published source partial dispersion or line indices.",
      role: "Object-side negative element of Gr2A; provides negative power for long SLR back focus with low chromatic penalty.",
    },
    {
      id: 6,
      name: "L22",
      label: "L22",
      type: "Biconvex Positive",
      nd: 1.72916,
      vd: 54.67,
      focalLengthMm: 34.051,
      glass: "J-LAK18 (Hikari catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Principal positive power element in Gr2A.",
    },
    {
      id: 7,
      name: "L23a",
      label: "L23a",
      type: "Positive Meniscus",
      nd: 1.60625,
      vd: 63.71,
      focalLengthMm: 59.579,
      glass: "LBC3N (Hoya catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Low-dispersion positive component of the pre-stop achromatizing doublet.",
      cemented: "L23",
    },
    {
      id: 8,
      name: "C1",
      label: "Cement layer 1",
      type: "Optical Cement Layer",
      nd: 1.514,
      vd: 42.83,
      glass: "Patent cement medium (nd=1.51400, νd=42.83)",
      role: "Explicit 0.010 mm cement medium from the patent prescription.",
      cemented: "L23",
    },
    {
      id: 9,
      name: "L23b",
      label: "L23b",
      type: "Biconcave Negative",
      nd: 1.6727,
      vd: 32.17,
      focalLengthMm: -33.174,
      glass: "S-TIM25 (Ohara catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "High-dispersion negative component of the L23 cemented doublet; the L23 group is net negative.",
      cemented: "L23",
    },
    {
      id: 10,
      name: "L24a",
      label: "L24a",
      type: "Biconcave Negative",
      nd: 1.71736,
      vd: 29.5,
      focalLengthMm: -20.979,
      glass: "J-SF1 (Hikari catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Strong negative first component of Gr2B's first block; major sagittal-coma generating/correcting surface pair.",
      cemented: "L24",
    },
    {
      id: 11,
      name: "C2",
      label: "Cement layer 2",
      type: "Optical Cement Layer",
      nd: 1.514,
      vd: 42.83,
      glass: "Patent cement medium (nd=1.51400, νd=42.83)",
      role: "Explicit 0.010 mm cement medium from the patent prescription.",
      cemented: "L24",
    },
    {
      id: 12,
      name: "L24b",
      label: "L24b",
      type: "Biconvex Positive (1× Asph)",
      nd: 1.7725,
      vd: 49.36,
      focalLengthMm: 33.198,
      glass: "J-LASF016 (Hikari catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Positive rear component of the L24 net-negative block; rear asphere is the main sagittal-coma correction surface.",
      cemented: "L24",
    },
    {
      id: 13,
      name: "L25",
      label: "L25",
      type: "Biconvex Positive ED",
      nd: 1.59319,
      vd: 67.9,
      focalLengthMm: 45.971,
      glass: "J-PSKH1 (Hikari catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      apd: "inferred",
      apdNote: "Inferred ED position from production correlation and source 1.59319/67.90 coordinate; J-PSKH1 is only a catalog curve, with no published source partial dispersion or line indices.",
      role: "Low-dispersion positive second block of Gr2B; satisfies the patent νd2 > 65 chromatic condition.",
    },
    {
      id: 14,
      name: "L26",
      label: "L26",
      type: "Positive Meniscus",
      nd: 1.6968,
      vd: 55.46,
      focalLengthMm: 106.657,
      glass: "J-LAK14 (Hikari catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Final positive meniscus; trims field curvature, astigmatism, and exit-side vergence.",
    },
  ],

  surfaces: [
    { label: "1", R: 45.969, d: 2.07, sd: 25.5, medium: 1 },
    { label: "2", R: 23.964, d: 5.22, sd: 21.5 },
    { label: "3", R: 31.781, d: 2.5, sd: 21.0, medium: 2 },
    {
      label: "4A",
      R: 21.18,
      d: 17.448,
      sd: 19.0,
      asphere: {
        K: -0.5899,
        A4: 2.49784e-6,
        A6: -2.9453434e-8,
        A8: 2.5768918e-10,
        A10: -1.4009078e-12,
        A12: 4.3225532e-15,
        A14: -7.2151872e-18,
        A16: 4.9023334e-21,
      },
    },
    { label: "5", R: -37.75, d: 4.66, sd: 18.5, medium: 3 },
    { label: "6", R: -41.635, d: 3.0, sd: 18.5 },
    { label: "7", R: 50.868, d: 7.1, sd: 18.5, medium: 4 },
    { label: "8", R: -534.811, sd: 18.5 },
    { label: "9", R: -1096.936, d: 1.6, sd: 17.0, medium: 5 },
    { label: "10", R: 45.581, d: 3.985, sd: 17.0 },
    { label: "11", R: 35.542, d: 7.985, sd: 17.5, medium: 6 },
    { label: "12", R: -74.565, d: 0.15, sd: 17.5 },
    { label: "13", R: -358.953, d: 5.0, sd: 16.8, medium: 7 },
    { label: "14", R: -32.99, d: 0.01, sd: 16.8, medium: 8 },
    { label: "15", R: -32.99, d: 1.1, sd: 16.8, medium: 9 },
    { label: "16", R: 69.897, d: 4.126, sd: 16.8 },
    { label: "STO", R: "flat", d: 6.229 },
    { label: "18", R: -22.523, d: 1.2, sd: 16.5, medium: 10 },
    { label: "19", R: 46.362, d: 0.01, sd: 16.5, medium: 11 },
    { label: "20", R: 46.362, d: 5.093, sd: 16.5, medium: 12 },
    {
      label: "21A",
      R: -54.645,
      d: 1.088,
      sd: 16.5,
      asphere: {
        K: 1.4546,
        A4: 1.8775703e-5,
        A6: 8.1063935e-9,
        A8: 5.2993933e-11,
        A10: -2.7772358e-13,
        A12: -1.7561293e-16,
        A14: 2.955239e-18,
        A16: -4.8207586e-21,
      },
    },
    { label: "22", R: 214.22, d: 6.496, sd: 17.5, medium: 13 },
    { label: "23", R: -30.894, d: 0.15, sd: 17.5 },
    { label: "24", R: -49.484, d: 3.845, sd: 16.8, medium: 14 },
    { label: "25", R: -30.653, sd: 16.8 },
  ],
  sensorStack: {
    source: "airEquivalent",
    note: "The source describes plate PT without a separate layer in the modeled table. The last gap represents the path to the image in air.",
  },

  focus: {
    closeFocusM: 0.25,
    keyframes: [0, 0.2935270851067281, 1],
    description:
      "Rear focusing: the complete second lens group Gr2 translates 4.410 mm toward the object side from infinity to close focus while Gr1 remains fixed.",
    // (moved from publishedStations) Every focus keyframe is a source row.
    published: [1, 2],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 717.21,
        distanceReference: "first-surface",
        source:
          "US 8,416,512 B2, Example 3, Variable Distances, POS2 column, PDF p. 35: d0 = 717.21; d8=4.145 mm; BF=38.690 mm. The first-surface reference is identified by the conjugate audit.",
      },
    ],
  },

  gaps: {
    "8": { label: "D8 / Gr1–Gr2", values: [[4.971, 4.145, 0.561]] },
    "25": { label: "BF", values: [[37.865, 38.69, 42.274]] },
  },

  aperture: { nominalFNumber: 1.43, fStops: [1.43, 2, 2.8, 4, 5.6, 8, 11, 16], blades: 9, bladeRoundedness: 0.85 },

  groups: [
    { text: "Gr1A", fromSurface: "1", toSurface: "4A" },
    { text: "Gr1B", fromSurface: "5", toSurface: "8" },
    { text: "Gr2A", fromSurface: "9", toSurface: "16" },
    { text: "Gr2B", fromSurface: "18", toSurface: "25" },
  ],
  doublets: [
    { text: "L23", fromSurface: "13", toSurface: "16" },
    { text: "L24", fromSurface: "18", toSurface: "21A" },
  ],

  layout: { yScFill: 0.72 },
} satisfies LensDataV2Input;

export default LENS_DATA;
