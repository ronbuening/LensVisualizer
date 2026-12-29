import type { LensDataV2Input } from "../../types/lensDataV2.js";

/** Fresh F-mount source/rim/glass review: 2026-10-30. Exact source anchors, qualified spectra and constrained geometry decisions are recorded in the audit sidecar. */

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — SIGMA APO MACRO 150mm F2.8 EX DG OS HSM                       ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║ Data source: JP 2012-63403 A, Numerical Example 2, Sigma Corporation.      ║
 * ║ 19 elements / 13 air-spaced groups; all-spherical prescription.            ║
 * ║ Focus: three exact patent states. L2 moves image-ward; L3 moves object-ward.║
 * ║ Stabilization: L5 decenters laterally; L4 is the fixed negative conditioner ║
 * ║ immediately in front of the OS group.                                      ║
 * ║                                                                              ║
 * ║ Scaling: none. Patent f = 150.00 mm; computed paraxial EFL = 149.992 mm.   ║
 * ║ Back focal distance was recomputed from the infinity-focus paraxial trace:  ║
 * ║ Bf = 54.019889 mm.                                                         ║
 * ║                                                                              ║
 * ║ Semi-diameters: patent does not publish clear apertures. Values below are  ║
 * ║ conservative renderer apertures derived from the design F2.92 marginal ray ║
 * ║ with local reductions where required by edge-thickness and cross-gap sag   ║
 * ║ clearance. They are not manufacturer-published mechanical diameters.        ║
 * ║                                                                              ║
 * ║ Dispersion: source supplies nd/vd only. Runtime uses compatible catalog     ║
 * ║ coefficient curves as spectral proxies; no per-lens catalog C/F/g copies   ║
 * ║ or exact partial ratios are stored. Supplier/melt identity is unresolved.   ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "sigma-apo-macro-150mm-f28-os-hsm",
  maker: "Sigma",
  name: "SIGMA APO MACRO 150mm f/2.8 EX DG OS HSM",
  subtitle: "JP 2012-63403 A — Numerical Example 2",

  catalog: {
    lensMounts: ["sigma-sa", "canon-ef", "nikon-f", "sony-a"],
    imageFormat: "135-full-frame",
    specs: [
      "19 elements / 13 groups",
      "f = 149.99 mm design / 150 mm nominal",
      "F2.92 design / F2.8 nominal",
      "2ω = 16.4°",
      "3 SLD-class FCD1 elements",
      "All spherical",
      "Dual floating internal focus; OS group L5",
    ],
    elementCount: 19,
    groupCount: 13,
    focalLengthMm: { marketing: 150, design: 149.992 },
    fNumber: { marketing: 2.8, design: 2.92 },
  },

  source: {
    patentNumber: "JP 2012-063403 A",
    example: { label: "Numerical Example 2", id: "2" },
    patentYear: 2012,
    authors: ["Yukihiro Yamamoto"],
    assignees: ["Sigma Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.65844,
      vd: 50.85,
      focalLengthMm: 153.29,
      glass: "BACED5 (Hoya; barium dense crown)",
      apd: false,
      role: "Moderate-index front collector; starts convergence without excessive front-surface curvature.",




    },
    {
      id: 2,
      name: "L12",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 119.36,
      glass: "FCD1 (Hoya; qualified low-dispersion spectral proxy; production supplier unspecified)",
      apd: "inferred",
      apdNote: "Compatible FCD1 catalog proxy; source paragraphs0070–0071 recommend anomalous low-dispersion glass by group but identify no individual melt or exact partial ratio.",
      role: "First SLD positive crown in the front achromat; primary secondary-spectrum correction.",
      cemented: "D1",




    },
    {
      id: 3,
      name: "L13",
      label: "Element 3",
      type: "Plano-Concave Negative",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: -145.71,
      glass: "FD60 (Hoya; dense flint)",
      apd: false,
      role: "Dense-flint counter element cemented to L12 for axial-color correction.",
      cemented: "D1",




    },
    {
      id: 4,
      name: "L14",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 73.63,
      glass: "FCD1 (Hoya; qualified low-dispersion spectral proxy; production supplier unspecified)",
      apd: "inferred",
      apdNote: "Compatible FCD1 catalog proxy; source paragraphs0070–0071 recommend anomalous low-dispersion glass by group but identify no individual melt or exact partial ratio.",
      role: "Second front SLD crown; strongest positive element in L1 and main front-group color corrector.",
      cemented: "D2",




    },
    {
      id: 5,
      name: "L15",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.7725,
      vd: 49.62,
      focalLengthMm: -110.35,
      glass: "TAF1 (Hoya; tantalum/lanthanum flint)",
      apd: false,
      role: "High-index negative partner for the second front-group achromat.",
      cemented: "D2",




    },
    {
      id: 6,
      name: "L21",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.72916,
      vd: 54.67,
      focalLengthMm: -97.03,
      glass: "TAC8 (Hoya; tantalum crown)",
      apd: false,
      role: "Leading negative meniscus of the first moving focus group.",




    },
    {
      id: 7,
      name: "L22",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.84666,
      vd: 23.78,
      focalLengthMm: 76.12,
      glass: "FDS90 (Hoya; special dense flint)",
      apd: false,
      role: "Positive dense flint inside the reversed achromat of L2.",
      cemented: "D3",




    },
    {
      id: 8,
      name: "L23",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.48749,
      vd: 70.44,
      focalLengthMm: -103.34,
      glass: "FC5 (Hoya; fluorocrown)",
      apd: false,
      role: "Low-dispersion crown component completing the internally corrected negative focus group.",
      cemented: "D3",




    },
    {
      id: 9,
      name: "L24",
      label: "Element 9",
      type: "Biconcave Negative",
      nd: 1.72916,
      vd: 54.67,
      focalLengthMm: -93.11,
      glass: "TAC8 (Hoya; tantalum crown)",
      apd: false,
      role: "Trailing negative element of L2; maintains negative group power through focus travel.",




    },
    {
      id: 10,
      name: "L31",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.72916,
      vd: 54.67,
      focalLengthMm: 59.84,
      glass: "TAC8 (Hoya; tantalum crown)",
      apd: false,
      role: "First positive lens after the stop; part of the second moving focus group.",




    },
    {
      id: 11,
      name: "L32",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 60.96,
      glass: "FCD1 (Hoya; qualified low-dispersion spectral proxy; production supplier unspecified)",
      apd: "inferred",
      apdNote: "Compatible FCD1 catalog proxy; source paragraphs0070–0071 recommend anomalous low-dispersion glass by group but identify no individual melt or exact partial ratio.",
      role: "Third SLD crown; stabilizes axial and lateral color across the floating-focus stroke.",
      cemented: "D4",




    },
    {
      id: 12,
      name: "L33",
      label: "Element 12",
      type: "Negative Meniscus",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: -82.41,
      glass: "FD60 (Hoya; dense flint)",
      apd: false,
      role: "Dense-flint cemented partner for L32 in the positive rear focus group.",
      cemented: "D4",




    },
    {
      id: 13,
      name: "L41",
      label: "Element 13",
      type: "Biconcave Negative",
      nd: 1.68893,
      vd: 31.16,
      focalLengthMm: -134.51,
      glass: "E-FD8 (Hoya; flint)",
      apd: false,
      role: "Fixed weak negative conditioner immediately before the stabilizer group.",




    },
    {
      id: 14,
      name: "L51",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: 51.85,
      glass: "FD60 (Hoya; dense flint)",
      apd: false,
      role: "Positive dense-flint component of the decentering stabilization group.",
      cemented: "D5",




    },
    {
      id: 15,
      name: "L52",
      label: "Element 15",
      type: "Biconcave Negative",
      nd: 1.72916,
      vd: 54.67,
      focalLengthMm: -30.07,
      glass: "TAC8 (Hoya; tantalum crown)",
      apd: false,
      role: "Strong negative crown in the stabilizer doublet; supplies most of L5 negative power.",
      cemented: "D5",




    },
    {
      id: 16,
      name: "L53",
      label: "Element 16",
      type: "Biconcave Negative",
      nd: 1.713,
      vd: 53.94,
      focalLengthMm: -66.14,
      glass: "LAC8 (Hoya; lanthanum crown)",
      apd: false,
      role: "Negative singlet completing the compact OS group.",




    },
    {
      id: 17,
      name: "L61",
      label: "Element 17",
      type: "Biconvex Positive",
      nd: 1.80611,
      vd: 40.73,
      focalLengthMm: 47.87,
      glass: "M-NBFD130 (Hoya; 806/407 dense niobium flint match)",
      apd: false,
      role: "Front positive element of the fixed rear relay; lowers off-axis ray height behind the OS unit.",




    },
    {
      id: 18,
      name: "L62",
      label: "Element 18",
      type: "Biconcave Negative",
      nd: 1.7552,
      vd: 27.53,
      focalLengthMm: -38.23,
      glass: "E-FD4 (Hoya; dense flint)",
      apd: false,
      role: "Negative flint component in the rear relay doublet.",
      cemented: "D6",




    },
    {
      id: 19,
      name: "L63",
      label: "Element 19",
      type: "Positive Meniscus",
      nd: 1.834,
      vd: 37.35,
      focalLengthMm: 41.92,
      glass: "NBFD10 (Hoya; dense niobium flint)",
      apd: false,
      role: "Final positive meniscus; closes the rear relay and sets the exit geometry.",
      cemented: "D6",




    },
  ],

  surfaces: [
    { label: "1", R: 172.3015, d: 6.25, sd: 28.3, medium: 1 },
    { label: "2", R: -240.1703, d: 0.6, sd: 27.9 },
    { label: "3", R: 117.3228, d: 7.87, sd: 27.8, medium: 2 },
    { label: "4", R: -117.3228, d: 1.8, sd: 26.2, medium: 3 },
    { label: "5", R: "flat", d: 0.2, sd: 25.9 },
    { label: "6", R: 51.3542, d: 10.37, sd: 25.9, medium: 4 },
    { label: "7", R: -118.7741, d: 1.7, sd: 22.6, medium: 5 },
    { label: "8", R: 303.8511, rimExtensionSd: 22.6, sd: 22.2 },
    { label: "9", R: 171.2605, d: 1.3, sd: 21.2, medium: 6 },
    { label: "10", R: 49.907, d: 4.2, rimExtensionSd: 21.2, sd: 18.55 },
    { label: "11", R: -944.6684, d: 4.45, sd: 18.55, medium: 7 },
    { label: "12", R: -60.464, d: 1.2, sd: 19.85, medium: 8 },
    { label: "13", R: 303.9765, d: 2.21, sd: 19.65 },
    { label: "14", R: -315.1893, d: 1.2, sd: 19.15, medium: 9 },
    { label: "15", R: 86.6671, sd: 19.0 },
    { label: "STO", R: "flat" },
    { label: "17", R: 99.405, d: 4.85, sd: 17.85, medium: 10 },
    { label: "18", R: -76.1692, d: 0.15, sd: 17.4 },
    { label: "19", R: 59.6187, d: 5.8, sd: 17.35, medium: 11 },
    { label: "20", R: -59.6187, d: 1.2, sd: 15.55, medium: 12 },
    { label: "21", R: -592.362, sd: 15.3 },
    { label: "22", R: -132.8024, d: 1.2, sd: 14.25, medium: 13 },
    { label: "23", R: 307.751, d: 3.0, sd: 14.0 },
    { label: "24", R: 107.4042, d: 3.5, sd: 13.1, medium: 14 },
    { label: "25", R: -67.3066, d: 0.95, sd: 12.35, medium: 15 },
    { label: "26", R: 32.7082, d: 3.63, sd: 12.1 },
    { label: "27", R: -82.6498, d: 0.95, sd: 11.6, medium: 16 },
    { label: "28", R: 110.3321, d: 2.5, sd: 11.55 },
    { label: "29", R: 67.0168, d: 6.35, sd: 11.65, medium: 17 },
    { label: "30", R: -87.1218, d: 0.72, sd: 11.25 },
    { label: "31", R: -228.2708, d: 1.55, sd: 11.3, medium: 18 },
    { label: "32", R: 33.1513, d: 6.62, sd: 11.3, medium: 19 },
    { label: "33", R: 581.2078, d: 54.019889, sd: 11.3 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 54.020 mm air gap after surface 33 ends within 0.001 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 0.38,
    keyframes: [0, 0.7573770485166879, 1],
    description:
      "Dual floating internal focus: L2 moves toward the image while L3 moves toward the object; L1, the stop, L4, L5, and L6 remain fixed axially.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 309.24,
        distanceReference: "first-surface",
        sourceMagnification: "0.5",
        source: "JP 2012-063403 A, Numerical Example 2 (PDF p. 14): prints “|β|=0.5” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription: it focuses the state on its image plane, where the paraxial magnification is 0.49999.",
      },
      {
        zoomStation: 0,
        keyframe: 2,
        objectDistanceMm: 186.18,
        distanceReference: "first-surface",
        sourceMagnification: "1.0",
        source: "JP 2012-063403 A, Numerical Example 2 (PDF p. 14): prints “|β|=1.0” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription: it focuses the state on its image plane, where the paraxial magnification is 0.99998.",
      },
    ],
    // (moved from publishedStations) Every focus keyframe is a source row.
    published: [1, 2],
  },

  gaps: {
    "8": { label: "D8", values: [[2.42, 10.5359, 20.1009]] },
    "15": { label: "D15", values: [[24.66, 16.5441, 6.9791]] },
    STO: { label: "D16", values: [[22.52, 12.0489, 2.5]] },
    "21": { label: "D21", values: [[2.55, 13.0211, 22.57]] },
  },

  aperture: {
    nominalFNumber: 2.92,
    fStops: [2.92, 4, 5.6, 8, 11, 16, 22],
    maxFNumber: 22,
    blades: 9,
    bladeRoundedness: 1,
  },

  groups: [
    { text: "L1 fixed +", fromSurface: "1", toSurface: "8" },
    { text: "L2 focus −", fromSurface: "9", toSurface: "15" },
    { text: "STO", fromSurface: "STO", toSurface: "STO" },
    { text: "L3 focus +", fromSurface: "17", toSurface: "21" },
    { text: "L4 fixed −", fromSurface: "22", toSurface: "23" },
    { text: "L5 OS −", fromSurface: "24", toSurface: "28" },
    { text: "L6 fixed +", fromSurface: "29", toSurface: "33" },
  ],
  doublets: [
    { text: "D1", fromSurface: "3", toSurface: "5" },
    { text: "D2", fromSurface: "6", toSurface: "8" },
    { text: "D3", fromSurface: "11", toSurface: "13" },
    { text: "D4", fromSurface: "19", toSurface: "21" },
    { text: "D5", fromSurface: "24", toSurface: "26" },
    { text: "D6", fromSurface: "31", toSurface: "33" },
  ],

  layout: { scFill: 0.78, yScFill: 0.62 },
} satisfies LensDataV2Input;

export default LENS_DATA;
