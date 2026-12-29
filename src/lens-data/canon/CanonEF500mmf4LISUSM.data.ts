import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Source: US 6,115,188 A, Numerical Example 24, PDF p. 79 cols. 33–34; Fig. 87, PDF p. 58.
 * Original source shape/glass review: 2026-10-30. Native raster 2320×3408 at 300 ppi; section scale
 * about 5.89 px/mm, practical ±0.8 mm rim uncertainty. Enlargements do not add native resolution.
 * Source HG (R1/R2, 5.00 mm, N1=1.516330/nu1=64.1, D2=1.50 mm) is restored as the integral member
 * included in the selected numerical configuration and figure. The general c-7 alternative-member clause
 * does not describe an optional/removable accessory. All 17 media / 13 groups now include HG and required FL.
 * The HG restoration left powered R/d, L2 focus keyframes, stop/aperture rule and gapSagFrac 0.96 unchanged.
 * Source plates are physical: FL t=2.20 mm, D29=30.00 mm, and printed D31+D32=70.28 mm split by fixed stop FC (R32);
 * the FC-to-image leg is re-solved below.
 *
 * The patent names no spectral line (PDF p. 78 col. 32). 17 of 17 printed pairs, including HG and FL, match catalog
 * d-line coordinates and none match the e-line, so the table is read as d-line. 17 media use catalog curves as
 * spectral proxies; supplier, melt and chemistry stay unspecified. No APD claim or per-lens spectral override is
 * authored. Product UD/fluorite associations remain correlations and do not identify historical chemistry,
 * supplier or melt. The original N/nu values are never replaced by catalog data.
 *
 * Source f=490.56 mm differs from literal EFL=491.356789 mm, and Table 3 condition (21) also differs slightly.
 * These contradictions remain source.errata unresolved; no radius is fitted to hide them.
 * Image-plane re-solve (2026-11-03): the printed 102.48 mm physical R29-to-image path was 0.670443 mm short of
 * paraxial infinity focus, so the final gap (FC to image, S32) is 38.94 -> 39.610443 mm and the reconstructed close row's
 * L2 gaps are re-solved for 4.5 m (D12 37.353982 -> 37.160657, D15 76.716018 -> 76.909343 mm).
 *
 * Figure-based caps and five outer shoulders preserve clear apertures and connected bonded geometry.
 * No inferred cut, interface land, resin wing or unsupported compound block is introduced. Source infinity
 * aperture/field checks pass; 201 focus states render finite connected contours with zero hidden trimming.
 * A separate 101-control positive-object clearance probe is not a focus-certification claim.
 * With HG/FL physical, the re-solved close row's conjugate is 4.5 m object to image, Canon's closest focusing
 * distance. No source finite-distance table is invented.
 * Only centered IS is represented; moved-state and attached-converter clearance remain unverified.
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "canon-ef-500mm-f4l-is-usm",
  maker: "Canon",
  name: "CANON EF 500mm f/4 L IS USM",
  subtitle: "US 6,115,188 A — Numerical Example 24; matched to the Canon EF 500mm f/4L IS USM",

  catalog: {
    lensMounts: ["canon-ef"],
    imageFormat: "135-full-frame",
    specs: [
      "17 elements / 13 groups including source HG and required FL",
      "Source f = 490.56 mm; model EFL ≈ 491.36 mm (unresolved)",
      "f/4.1 source design; f/4 marketed",
      "2ω = 5.0°",
      "Inner focus; centered state of transverse IS group",
    ],
    elementCount: 17,
    groupCount: 13,
    acceptsTeleconverters: true, // Canon lists this host with Extender EF2x I/II/III.
    focalLengthMm: { marketing: 500, design: 490.56 },
    fNumber: { marketing: 4, design: 4.1 },
  },

  source: {
    patentNumber: "US 6,115,188 A",
    example: { label: "Numerical Example 24", id: "24" },
    patentYear: 2000,
    authors: ["Akihiro Nishio", "Hideki Ogawa", "Makoto Misaka"],
    assignees: ["Canon Inc."],
    errata: [
      {
        status: "unresolved",
        note: "Numerical Example 24 (PDF p. 79, cols. 33–34) states f=490.56 mm, while its literal prescription gives EFL=491.356789 mm. Table 3 condition (21), PDF p. 79 col. 34, prints f1c/f=0.7065, versus 0.706739 from the literal group and stated f. The certificate (PDF pp. 82–83) does not amend Example 24. No single supported cause is isolated; source R/d are retained, without fitting a radius to the summary. (The separate 0.670443 mm image-plane residual is re-solved in the final gap; see header.)",
      },
    ],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "HG",
      label: "Protection glass HG",
      type: "Plane-Parallel Plate",
      nd: 1.51633,
      vd: 64.1,
      glass:
        "S-BSL7 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)",
      role: "Integral front member explicitly tabulated as R1-R2 in Numerical Example 24 and drawn as HG in Fig. 87. The general c-7 alternative-member clause does not call this selected numerical plate a removable or optional accessory.",
    },
    {
      id: 2,
      name: "L1a",
      label: "L1a front positive",
      type: "Biconvex Positive",
      nd: 1.496999,
      vd: 81.5,
      focalLengthMm: 344.3304,
      glass:
        "S-FPL51 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)",
      role: "Front positive collector; production correlation assigns one of Canon's two UD elements to this coordinate.",
    },
    {
      id: 3,
      name: "L1b-1",
      label: "L1b positive",
      type: "Biconvex Positive",
      nd: 1.496999,
      vd: 81.5,
      focalLengthMm: 230.7498,
      glass:
        "S-FPL51 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)",
      role: "Positive member of the negative-power L1b middle subunit.",
    },
    {
      id: 4,
      name: "L1b-2",
      label: "L1b negative",
      type: "Biconcave Negative",
      nd: 1.834807,
      vd: 42.7,
      focalLengthMm: -174.666,
      glass:
        "TAFD5G (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)",
      role: "Negative member that makes L1b net negative and reduces front-unit aberration burden.",
    },
    {
      id: 5,
      name: "L1c-1",
      label: "L1c high-Abbe positive",
      type: "Biconvex Positive",
      nd: 1.43387,
      vd: 95.1,
      focalLengthMm: 217.8146,
      glass:
        "CaF2 (fluorite spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)",
      role: "Strong low-dispersion positive member; with a qualified association to the production fluorite count; supplier, melt and chemistry remain unspecified.",
    },
    {
      id: 6,
      name: "L1c-2",
      label: "L1c negative meniscus",
      type: "Negative Meniscus",
      nd: 1.51633,
      vd: 64.1,
      focalLengthMm: -488.4803,
      glass:
        "S-BSL7 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)",
      role: "Weak negative partner completing the net-positive L1c rear subunit.",
    },
    {
      id: 7,
      name: "L2-1",
      label: "L2 positive",
      type: "Biconvex Positive",
      nd: 1.805181,
      vd: 25.4,
      focalLengthMm: 209.1537,
      glass:
        "S-TIH6 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)",
      role: "Positive front member of the cemented internal-focus doublet.",
      cemented: "L2",
    },
    {
      id: 8,
      name: "L2-2",
      label: "L2 negative",
      type: "Biconcave Negative",
      nd: 1.834807,
      vd: 42.7,
      focalLengthMm: -100.9907,
      glass:
        "TAFD5G (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)",
      role: "Negative rear member; the cemented L2 unit has net negative power and moves axially for focus.",
      cemented: "L2",
    },
    {
      id: 9,
      name: "L3a-1",
      label: "L3a negative meniscus",
      type: "Negative Meniscus",
      nd: 1.846658,
      vd: 23.9,
      focalLengthMm: -72.461,
      glass:
        "PBH53 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)",
      role: "Negative front member of the net-positive L3a cemented doublet.",
      cemented: "L3a",
    },
    {
      id: 10,
      name: "L3a-2",
      label: "L3a positive",
      type: "Biconvex Positive",
      nd: 1.834807,
      vd: 42.7,
      focalLengthMm: 49.0812,
      glass:
        "TAFD5G (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)",
      role: "Positive rear member of L3a, converging the beam ahead of the stabilization subunit.",
      cemented: "L3a",
    },
    {
      id: 11,
      name: "L3b-1",
      label: "L3b positive",
      type: "Biconvex Positive",
      nd: 1.846658,
      vd: 23.9,
      focalLengthMm: 77.3004,
      glass:
        "PBH53 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)",
      role: "Positive member of the transverse image-stabilization subunit.",
      cemented: "L3b",
    },
    {
      id: 12,
      name: "L3b-2",
      label: "L3b negative doublet member",
      type: "Biconcave Negative",
      nd: 1.6779,
      vd: 55.3,
      focalLengthMm: -48.073,
      glass:
        "S-LAL12 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)",
      role: "Negative cemented partner; together with L3b-3 it makes the stabilization subunit net negative.",
      cemented: "L3b",
    },
    {
      id: 13,
      name: "L3b-3",
      label: "L3b negative singlet",
      type: "Biconcave Negative",
      nd: 1.733997,
      vd: 51.5,
      focalLengthMm: -65.4005,
      glass:
        "S-LAL59 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)",
      role: "Negative singlet completing the transversely movable L3b stabilization subunit.",
    },
    {
      id: 14,
      name: "L3c-1",
      label: "L3c positive singlet",
      type: "Biconvex Positive",
      nd: 1.696797,
      vd: 55.5,
      focalLengthMm: 151.3467,
      glass:
        "S-LAL14 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)",
      role: "Positive singlet beginning the rear L3c subunit.",
    },
    {
      id: 15,
      name: "L3c-2",
      label: "L3c positive doublet member",
      type: "Biconvex Positive",
      nd: 1.517417,
      vd: 52.4,
      focalLengthMm: 61.7463,
      glass:
        "S-NSL36 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)",
      role: "Strong positive member of the rear cemented doublet.",
      cemented: "L3c",
    },
    {
      id: 16,
      name: "L3c-3",
      label: "L3c negative meniscus",
      type: "Negative Meniscus",
      nd: 1.72,
      vd: 43.7,
      focalLengthMm: -118.8387,
      glass:
        "S-LAM52 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)",
      role: "Negative cemented partner that tempers the strong positive power of L3c.",
      cemented: "L3c",
    },
    {
      id: 17,
      name: "FL",
      label: "Drop-in filter FL",
      type: "Plane-Parallel Plate",
      nd: 1.51633,
      vd: 64.1,
      glass:
        "S-BSL7 (spectral proxy; d-line inferred from printed coordinates; supplier, melt and chemistry unspecified)",
      role: "Plane-parallel filter plate of the patent prescription (US 6,115,188 A, Numerical Example 24, R30–R31), in the rear filter holder. The design is computed with it in place, so it is drawn and traced as part of the working system. Semi-diameter follows original Fig. 87; the numerical table lists none. Included in elementCount, which follows the maker's published count.",
    },
  ],

  /* ── Surface prescription ── */
  surfaces: [
    { label: "1", R: "flat", d: 5, sd: 60, medium: 1 },
    { label: "2", R: "flat", d: 1.5, sd: 60 },
    { label: "3", R: 239.798, d: 14.3, sd: 61, medium: 2 },
    { label: "4", R: -585.8, d: 48.85, sd: 61 },
    { label: "5", R: 117.916, d: 14.4, sd: 49.8, medium: 3 },
    { label: "6", R: -4012.478, d: 1.78, sd: 49.8 },
    { label: "7", R: -597.656, d: 5.0, sd: 48.8, medium: 4 },
    { label: "8", R: 193.601, d: 19.16, sd: 46.2, rimExtensionSd: 48.8 },
    { label: "9", R: 98.885, d: 13.8, sd: 43.6, medium: 5 },
    { label: "10", R: -2042.619, d: 1.5, sd: 43.6 },
    { label: "11", R: 69.144, d: 8.0, sd: 38.5, medium: 6 },
    { label: "12", R: 52.129, sd: 34.9, rimExtensionSd: 38.5 },
    { label: "13", R: 734.785, d: 4.0, sd: 30.3, medium: 7 },
    { label: "14", R: -217.95, d: 3.0, sd: 30.3, medium: 8 },
    { label: "15", R: 138.354, sd: 28.9, rimExtensionSd: 30.3 },
    { label: "STO", R: "flat", d: 17.65 },
    { label: "17", R: 164.033, d: 1.7, sd: 15.8, medium: 9 },
    { label: "18", R: 44.438, d: 5.4, sd: 15.8, medium: 10 },
    { label: "19", R: -496.476, d: 1.5, sd: 15.8 },
    { label: "20", R: 95.332, d: 3.3, sd: 15.2, medium: 11 },
    { label: "21", R: -205.46, d: 1.6, sd: 15.2, medium: 12 },
    { label: "22", R: 38.854, d: 4.45, sd: 14, rimExtensionSd: 15.2 },
    { label: "23", R: -96.365, d: 1.7, sd: 14, rimExtensionSd: 15, medium: 13 },
    { label: "24", R: 96.367, d: 3.23, sd: 15 },
    { label: "25", R: 143.981, d: 4.0, sd: 16.5, medium: 14 },
    { label: "26", R: -389.655, d: 0.3, sd: 16.5 },
    { label: "27", R: 62.574, d: 7.6, sd: 17.5, medium: 15 },
    { label: "28", R: -62.574, d: 1.8, sd: 17.5, medium: 16 },
    { label: "29", R: -235.693, d: 30.0, sd: 17.5 },
    // Drop-in filter FL (US 6,115,188 A, Numerical Example 24, R30–R31), drawn as a plane-parallel plate.
    // Its sd follows original Fig. 87; the numerical table lists none.
    // R32 is the fixed stop FC in Fig. 87, printed 38.94 mm before the image. The radius follows its drawn opening, scaled
    // by the iris strokes; Figs. 85 and 88 draw the same stop on the 600 and 400 mm.
    { label: "30", R: "flat", d: 2.2, sd: 25, medium: 17 },
    { label: "31", R: "flat", d: 31.34, sd: 25 }, // drop-in filter → FC
    { label: "32", R: "flat", d: 39.610443, sd: 19 }, // FC → image plane; printed 38.94; re-solved for paraxial focus
  ],
  sensorStack: {
    source: "air",
    note: "The lens filter stays in the optical path. The table lists no separate sensor glass. The 39.610 mm air gap after surface 32 ends within 0.001 mm of paraxial focus.",
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 4.5,
    description:
      "CONSTRAINED_RECONSTRUCTION: the source-defined cemented L2 moves imageward 16.640657 mm with a constant 114.07 mm D12+D15 sum; the close row is solved so the lens focuses at 4.5 m object to image, Canon's closest focusing distance, with HG and FL traced physically. The patent publishes no finite-object spacing table. The final gap is re-solved for paraxial infinity focus; the source focal-length inconsistency remains unresolved; centered IS only.",
  },

  /* (moved from var) ── Focus variables ── */
  gaps: {
    "12": { label: "L2 FRONT GAP", values: [[20.52, 37.160657]] }, // close row was 37.353982 (reconstructed); re-solved for 4.5 m after the final-gap re-solve
    "15": { label: "L2 REAR GAP", values: [[93.55, 76.909343]] }, // close row was 76.716018 (reconstructed); re-solved for 4.5 m after the final-gap re-solve
  },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 4.1, fStops: [4.1, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32, blades: 8 },

  /* ── Diagram annotations ── */
  groups: [
    { text: "L1", fromSurface: "3", toSurface: "12" },
    { text: "L2 FOCUS", fromSurface: "13", toSurface: "15" },
    { text: "L3", fromSurface: "17", toSurface: "29" },
  ],
  doublets: [
    { text: "L1a", fromSurface: "3", toSurface: "4" },
    { text: "L1b", fromSurface: "5", toSurface: "8" },
    { text: "L1c", fromSurface: "9", toSurface: "12" },
    { text: "L2", fromSurface: "13", toSurface: "15" },
    { text: "L3a", fromSurface: "17", toSurface: "19" },
    { text: "L3b IS", fromSurface: "20", toSurface: "24" },
    { text: "L3c", fromSurface: "25", toSurface: "29" },
  ],

  /* ── Layout tuning ── */
  layout: { scFill: 0.68, yScFill: 0.46 },

  /* ── Ray / geometry authoring overrides ── */
  rays: { offAxisFractions: [-0.6, -0.3, 0, 0.3, 0.6] },

  checks: { gapSagFrac: 0.96 },
} satisfies LensDataV2Input;

export default LENS_DATA;
