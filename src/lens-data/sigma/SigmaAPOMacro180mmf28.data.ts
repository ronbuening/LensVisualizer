import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — Sigma APO Macro 180mm f/2.8 EX DG OS HSM              ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: JP 2013-104994 A, Numerical Example 2 (Sigma).       ║
 * ║  Inner-focus, optically stabilized, large-aperture telephoto macro.║
 * ║  19 elements / 14 groups, all spherical surfaces.                 ║
 * ║  Focus: L2 moves imageward; L3 moves objectward; L5 is OS group.  ║
 * ║                                                                    ║
 * ║  NOTE ON SCALING:                                                  ║
 * ║    No scaling applied. Patent infinity EFL is 174.60 mm; the      ║
 * ║    production lens is marketed as 180 mm.                          ║
 * ║                                                                    ║
 * Source review 2026-10-30: Fig11/PDF25 gives drawn outer rims; inferred
 * continuous caps and five independently visible concave lands replace the
 * old ray-only outline. Exact R/d and all focus/stop controls remain literal.
 * Full drawn bodies at S7/8 and S18/19 cross their exact profiles; conservative
 * connected bounds remain. The 86mm product filter is not a patent aperture.
 * All19 nd/vd retained. Only first5 elements have printed C/F/g/theta(PDF16);
 * retain those source anchors, remove the unsupported spectral copies on L33.
 * Source condition8 balances group theta and does not designate each material
 * anomalous: FLD-position tags inferred, ordinary first-group tags false.
 * Catalog curves remain qualified spectral proxies, not supplier/melt proof.
 * ║  IMPORTANT: This file describes ONLY the optical design:           ║
 * ║    ✓ Glass elements and optical surfaces                           ║
 * ║    ✓ Aperture stop and variable focus gaps                         ║
 * ║    ✗ No sensor glass, filters, or mechanical parts                 ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "sigma-apo-macro-180mm-f28-os-hsm",
  maker: "Sigma",
  name: "SIGMA APO MACRO 180mm f/2.8 EX DG OS HSM",
  subtitle: "JP 2013-104994 A — Numerical Example 2",

  catalog: {
    lensMounts: ["sigma-sa", "canon-ef", "nikon-f", "sony-a"],
    imageFormat: "135-full-frame",
    specs: [
      "19 elements / 14 groups",
      "180 mm f/2.8 marketed; 174.60 mm f/2.92 design",
      "0.47 m MFD / 1:1 macro",
      "Optical Stabilizer; floating internal focus",
      "3 FLD-class elements; all-spherical",
    ],
    elementCount: 19,
    groupCount: 14,
    focalLengthMm: { marketing: 180, design: 174.602 },
    fNumber: { marketing: 2.8, design: 2.92 },
  },

  source: {
    patentNumber: "JP 2013-104994 A",
    example: { label: "Numerical Example 2", id: "2" },
    patentYear: 2013,
    authors: ["Kenta Fujita"],
    assignees: ["Sigma Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.5168,
      vd: 64.2,
      focalLengthMm: 487.2,
      glass: "BSC7 (published HOYA catalog curve; qualified full-spectrum proxy; source supplier, melt and chemistry unspecified)",
      apd: false,
      role: "Weak front collector in the positive first group.",
      dPgF: -0.0018,
      nC: 1.51432,
      nF: 1.52237,
      ng: 1.52667,
    },
    {
      id: 2,
      name: "L12",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.437,
      vd: 95.1,
      focalLengthMm: 424.6,
      glass: "FCD100 / S-FPL53 class fluorite-like ED glass (Sigma FLD)",
      apd: "inferred",
      apdNote:
        "Printed C/F/g/theta anchors plus FLD production-position correlation; source does not individually designate an anomalous material or supplier.",
      role: "First FLD-class positive for secondary-spectrum correction.",
      dPgF: 0.0492,
      nC: 1.43559,
      nF: 1.44019,
      ng: 1.44264,
    },
    {
      id: 3,
      name: "L13",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.437,
      vd: 95.1,
      focalLengthMm: 381.5,
      glass: "FCD100 / S-FPL53 class fluorite-like ED glass (Sigma FLD)",
      apd: "inferred",
      apdNote:
        "Printed C/F/g/theta anchors plus FLD production-position correlation; source does not individually designate an anomalous material or supplier.",
      role: "Second FLD-class positive in the front collector group.",
      dPgF: 0.0492,
      nC: 1.43559,
      nF: 1.44019,
      ng: 1.44264,
    },
    {
      id: 4,
      name: "L14",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.59349,
      vd: 67,
      focalLengthMm: 111.2,
      glass: "PCD51 class low-dispersion crown",
      apd: false,
      role: "Strong positive crown half of the first-group cemented doublet.",
      cemented: "D1",
      dPgF: 0.0049,
      nC: 1.59078,
      nF: 1.59964,
      ng: 1.60439,
    },
    {
      id: 5,
      name: "L15",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.8061,
      vd: 40.73,
      focalLengthMm: -136.5,
      glass: "NBFD13 (published HOYA catalog curve; qualified full-spectrum proxy; source supplier, melt and forming process unspecified)",
      apd: false,
      role: "Negative flint half of the first-group achromatizing doublet.",
      cemented: "D1",
      dPgF: -0.0083,
      nC: 1.80022,
      nF: 1.82001,
      ng: 1.83123,
    },
    {
      id: 6,
      name: "L21",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.7725,
      vd: 49.62,
      focalLengthMm: -158.4,
      glass: "N-LAF34 / TAF1 class lanthanum dense flint",
      role: "Leading negative meniscus of the imageward-moving L2 focus group.",
    },
    {
      id: 7,
      name: "L22",
      label: "Element 7",
      type: "Plano-Convex",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: 171.8,
      glass: "SF6 / S-TIH6 class dense flint",
      role: "Positive high-dispersion element in the L2 cemented doublet.",
      cemented: "D2",
    },
    {
      id: 8,
      name: "L23",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.51823,
      vd: 58.96,
      focalLengthMm: -110.4,
      glass: "E-C3 / S-NSL3 class light crown",
      role: "Negative crown element completing the net-negative L2 doublet.",
      cemented: "D2",
    },
    {
      id: 9,
      name: "L31",
      label: "Element 9",
      type: "Positive Meniscus",
      nd: 1.72916,
      vd: 54.67,
      focalLengthMm: 83.5,
      glass: "S-LAL18 / TAC8 class lanthanum crown",
      role: "Leading positive meniscus of the objectward-moving L3 focus group.",
    },
    {
      id: 10,
      name: "L32",
      label: "Element 10",
      type: "Negative Meniscus",
      nd: 1.8061,
      vd: 33.27,
      focalLengthMm: -72.4,
      glass: "NBFD15 / H-ZLaF56B class dense lanthanum flint",
      role: "Dispersive negative half of the L3 cemented doublet.",
      cemented: "D3",
    },
    {
      id: 11,
      name: "L33",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.437,
      vd: 95.1,
      focalLengthMm: 65.9,
      glass: "FCD100 / S-FPL53 class fluorite-like ED glass (Sigma FLD)",
      apd: "inferred",
      apdNote:
        "Same source nd/vd coordinate as L12/L13 and a correlated FLD production position; no individual source line indices or measured anomaly are published for this element.",
      role: "FLD-class positive in the moving L3 group to stabilize color correction during focus.",
      cemented: "D3",
    },
    {
      id: 12,
      name: "L41",
      label: "Element 12",
      type: "Biconcave Negative",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: -43.7,
      glass: "SF6 / S-TIH6 class dense flint",
      role: "Negative L4F component immediately behind the stop.",
    },
    {
      id: 13,
      name: "L42",
      label: "Element 13",
      type: "Biconvex Positive",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: 48.9,
      glass: "SF6 / S-TIH6 class dense flint",
      role: "Positive L4R component, nearly canceling L4F for a weak net L4 power.",
    },
    {
      id: 14,
      name: "L51",
      label: "Element 14",
      type: "Negative Meniscus",
      nd: 1.62041,
      vd: 60.34,
      focalLengthMm: -40.7,
      glass: "N-SK16 / BACD16 class dense barium crown",
      role: "Leading negative component of the OS cemented doublet.",
      cemented: "D4",
    },
    {
      id: 15,
      name: "L52",
      label: "Element 15",
      type: "Positive Meniscus",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: 72.4,
      glass: "SF6 / S-TIH6 class dense flint",
      role: "Positive high-dispersion component in the decentering OS group.",
      cemented: "D4",
    },
    {
      id: 16,
      name: "L53",
      label: "Element 16",
      type: "Biconcave Negative",
      nd: 1.58913,
      vd: 61.25,
      focalLengthMm: -54.4,
      glass: "S-BAL35 / M-BACD5N class barium crown",
      role: "Separated negative singlet completing the strong negative OS group.",
    },
    {
      id: 17,
      name: "L61",
      label: "Element 17",
      type: "Positive Meniscus",
      nd: 1.62041,
      vd: 60.34,
      focalLengthMm: 139.2,
      glass: "N-SK16 / BACD16 class dense barium crown",
      role: "First positive element of the fixed rear relay group.",
    },
    {
      id: 18,
      name: "L62",
      label: "Element 18",
      type: "Negative Meniscus",
      nd: 1.84666,
      vd: 23.78,
      focalLengthMm: -63.4,
      glass: "N-SF57 / S-TIH53 class dense flint",
      role: "High-dispersion negative half of the rear cemented doublet.",
      cemented: "D5",
    },
    {
      id: 19,
      name: "L63",
      label: "Element 19",
      type: "Biconvex Positive",
      nd: 1.8061,
      vd: 40.73,
      focalLengthMm: 33.7,
      glass: "M-NBFD130 class dense lanthanum flint",
      role: "Strong final positive element before the image plane.",
      cemented: "D5",
    },
  ],

  surfaces: [
    { label: "1", R: 502.7544, d: 4.9645, sd: 44.5, medium: 1 },
    { label: "2", R: -502.7544, d: 0.25, sd: 44.5 },
    { label: "3", R: 227.4305, d: 5.9179, sd: 43.2, medium: 2 },
    { label: "4", R: -1000.0, d: 0.25, sd: 43.2 },
    { label: "5", R: 132.3846, d: 5.9221, sd: 40.8, medium: 3 },
    { label: "6", R: 634.3574, d: 0.25, sd: 40.8 },
    { label: "7", R: 100.0713, d: 10.3585, sd: 36.1, medium: 4 },
    { label: "8", R: -186.4796, d: 2.5, sd: 36.1, medium: 5 },
    { label: "9", R: 269.9115, sd: 34, rimExtensionSd: 36.1 },
    { label: "10", R: 789.5498, d: 2.5, sd: 32.5, medium: 6 },
    { label: "11", R: 105.792, d: 3.8, sd: 26.5, rimExtensionSd: 32.5 },
    { label: "12", R: "flat", d: 4.4176, sd: 31, medium: 7 },
    { label: "13", R: -138.2928, d: 2.0, sd: 31, medium: 8 },
    { label: "14", R: 98.1202, sd: 26, rimExtensionSd: 31 },
    { label: "15", R: 57.5218, d: 4.6931, sd: 23, medium: 9 },
    { label: "16", R: 996.1094, d: 0.15, sd: 23 },
    { label: "17", R: 61.0475, d: 1.3, sd: 22, medium: 10 },
    { label: "18", R: 29.5595, d: 8.3023, sd: 20.2, medium: 11 },
    { label: "19", R: -1000.0, sd: 20.2 },
    { label: "STO", R: "flat", d: 2.7464 },
    { label: "21", R: -116.8912, d: 2.1207, sd: 17, medium: 12 },
    { label: "22", R: 50.7383, d: 4.1973, sd: 15.5, rimExtensionSd: 17 },
    { label: "23", R: 65.0249, d: 5.6223, sd: 16.5, medium: 13 },
    { label: "24", R: -95.7593, d: 3.5133, sd: 16.5 },
    { label: "25", R: 93.4176, d: 0.9, sd: 15, medium: 14 },
    { label: "26", R: 19.8131, d: 3.143, sd: 14.5, medium: 15 },
    { label: "27", R: 27.8919, d: 4.3024, sd: 15 },
    { label: "28", R: -73.9049, d: 0.9, sd: 12.2, medium: 16 },
    { label: "29", R: 56.8499, d: 2.9237, sd: 12.2, rimExtensionSd: 14.5 },
    { label: "30", R: 67.7077, d: 2.7826, sd: 17, medium: 17 },
    { label: "31", R: 308.2191, d: 1.2017, sd: 17 },
    { label: "32", R: 62.8338, d: 1.3, sd: 19, medium: 18 },
    { label: "33", R: 28.6712, d: 9.5, sd: 19, medium: 19 },
    { label: "34", R: -434.5575, d: 53.29, sd: 19 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 53.290 mm air gap after surface 34 ends within 0.003 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 0.47,
    keyframes: [0, 0.7710631530319496, 1],
    description:
      "Floating internal focus: L2 moves imageward while L3 moves objectward; L1, L4, L5/OS, and L6 remain fixed relative to the image plane.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 369.52,
        distanceReference: "first-surface",
        sourceMagnification: "1:2",
        source: "JP 2013-104994 A, Numerical Example 2 (PDF p. 16): prints “撮影倍率 1:2” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription at that magnification; focused on its image plane the state gives 0.50133.",
      },
      {
        zoomStation: 0,
        keyframe: 2,
        objectDistanceMm: 227.55,
        distanceReference: "first-surface",
        sourceMagnification: "1:1",
        source: "JP 2013-104994 A, Numerical Example 2 (PDF p. 16): prints “撮影倍率 1:1” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription at that magnification; focused on its image plane the state gives 1.00010.",
      },
    ],
    // (moved from publishedStations) Every focus keyframe is a source row.
    published: [1, 2],
  },

  gaps: {
    "9": { label: "d9: L1–L2", values: [[4.9234, 20.5289, 37.6004]] },
    "14": { label: "d14: L2–L3", values: [[73.9422, 39.9411, 6.3155]] },
    "19": { label: "d19: L3–STO", values: [[5.863, 24.2585, 40.8127]] },
  },

  aperture: { nominalFNumber: 2.92, fStops: [2.92, 3.5, 4, 4.5, 5.6, 6.3, 8, 11, 16, 22], maxFNumber: 22, blades: 9 },

  groups: [
    { text: "L1", fromSurface: "1", toSurface: "9" },
    { text: "L2", fromSurface: "10", toSurface: "14" },
    { text: "L3", fromSurface: "15", toSurface: "19" },
    { text: "L4", fromSurface: "21", toSurface: "24" },
    { text: "L5 / OS", fromSurface: "25", toSurface: "29" },
    { text: "L6", fromSurface: "30", toSurface: "34" },
  ],
  doublets: [
    { text: "D1", fromSurface: "7", toSurface: "9" },
    { text: "D2", fromSurface: "12", toSurface: "14" },
    { text: "D3", fromSurface: "17", toSurface: "19" },
    { text: "D4", fromSurface: "25", toSurface: "27" },
    { text: "D5", fromSurface: "32", toSurface: "34" },
  ],

  layout: { scFill: 0.62, yScFill: 0.43 },
} satisfies LensDataV2Input;

export default LENS_DATA;
