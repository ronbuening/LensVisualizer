import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           LENS DATA — Sony FE 16-35mm f/2.8 GM II                 ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: WO 2024/135126 A1, Example 1, Tables 1-5.           ║
 * ║  Negative-lead full-frame wide-angle zoom.                         ║
 * ║  15 elements / 12 air-separated groups / 6 zoom groups.            ║
 * ║  9 aspherical surfaces on 5 elements.                              ║
 * ║  Focus: G4 focus group + G5 floating group, independent travel.    ║
 * ║                                                                    ║
 * ║  Zoom variable gaps: d8, d11, d28.                                 ║
 * ║  Zoom + focus variable gaps: d14, d19, d22.                        ║
 * ║  Reversing focus behavior: d14 decreases at wide but increases at  ║
 * ║  telephoto when focusing from infinity to the patent close state.  ║
 * ║                                                                    ║
 * ║  NOTE ON SCALING:                                                  ║
 * ║    None. The patent prescription is already at f = 16.49-33.95 mm.║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    Refracting-surface semi-diameters are patent-listed effective   ║
 * ║    diameters φi/2. The stop radius is derived from the design      ║
 * ║    f-number at each zoom station; nominalFno and apertureDesign    ║
 * ║    record the design aperture.                                     ║
 * ║                                                                    ║
 * ║  NOTE ON FOCUS DISTANCE:                                           ║
 * ║    Variable close-focus spacings are the patent close state at      ║
 * ║    shooting distance 247 mm, which the model focuses at 0.25 m      ║
 * ║    object to image; closeFocusM records that, and                   ║
 * ║    catalog.closeFocusM keeps Sony's 0.22 m production               ║
 * ║    specification.                                                   ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "sony-fe-16-35mm-f28-gm-ii",
  maker: "Sony",
  name: "SONY FE 16-35mm f/2.8 GM II",
  subtitle: "WO 2024/135126 A1 Example 1 — Sony Group Corporation",

  catalog: {
    lensMounts: ["sony-fe"],
    imageFormat: "135-full-frame",
    specs: [
      "15 elements / 12 groups",
      "6 zoom groups: - + + + - +",
      "f = 16.49-33.95 mm design",
      "F2.8 nominal / F2.91 design",
      "9 aspherical surfaces / 5 aspherical elements",
      "Dual floating focus: G4 + G5",
    ],
    elementCount: 15,
    groupCount: 12,
    focalLengthMm: { marketing: [16, 35], design: [16.49, 33.95] },
    fNumber: { marketing: 2.8, design: 2.91 },
    closeFocusM: { marketing: 0.22 },
  },

  source: {
    patentNumber: "WO 2024/135126 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2024,
    authors: ["Shohei Kikuchi", "Kohei Uemura", "Yurina Nishi"],
    assignees: ["Sony Group Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "L11",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.58313,
      vd: 59.5,
      focalLengthMm: -37.8,
      glass: "M-BACD12 (HOYA) / S-BAL42 (OHARA)",
      role: "Front negative XA-class meniscus; primary wide-end distortion and field-angle correction.",
      nC: 1.58014,
      nF: 1.58995,
      ng: 1.59525,
    },
    {
      id: 2,
      name: "L12",
      label: "L12",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.76802,
      vd: 49.2,
      focalLengthMm: -69.5,
      glass: "M-TAF101 (HOYA)",
      role: "High-index negative front-group asphere; secondary distortion, astigmatism, and field-curvature correction.",
      nC: 1.76331,
      nF: 1.77891,
      ng: 1.78751,
    },
    {
      id: 3,
      name: "L13",
      label: "L13",
      type: "Biconcave Negative",
      nd: 1.437,
      vd: 95.1,
      focalLengthMm: -65.2,
      glass: "FCD100 (HOYA), Super-ED fluorophosphate",
      apd: "inferred",
      apdNote: "Catalog fluorophosphate Super-ED class; patent gives nd/vd only.",
      role: "Super-ED negative element in G1; front-group lateral-color and secondary-spectrum correction.",
      nC: 1.43559,
      nF: 1.44019,
      ng: 1.44264,
    },
    {
      id: 4,
      name: "L14",
      label: "L14",
      type: "Positive Meniscus",
      nd: 1.90366,
      vd: 31.3,
      focalLengthMm: 60.3,
      glass: "S-LAH95 (OHARA) / TAFD25 (HOYA)",
      role: "Dense positive meniscus closing G1; partial recollimator and chromatic partner to L13.",
      nC: 1.89528,
      nF: 1.92411,
      ng: 1.9413,
    },
    {
      id: 5,
      name: "L21",
      label: "L21",
      type: "Negative Meniscus",
      nd: 1.91082,
      vd: 35.2,
      focalLengthMm: -52.6,
      glass: "TAFD35 (HOYA)",
      role: "Negative front component of the G2 cemented doublet; monochromatic aberration and Petzval balancing.",
      cemented: "D21",
      nC: 1.90323,
      nF: 1.92907,
      ng: 1.94412,
    },
    {
      id: 6,
      name: "L22",
      label: "L22",
      type: "Positive Meniscus",
      nd: 1.65412,
      vd: 39.7,
      focalLengthMm: 34,
      glass: "S-NBH5 (OHARA) / E-ADF50 (HOYA)",
      role: "Positive rear component of the G2 cemented doublet; brings the negative G1 bundle toward the stop.",
      cemented: "D21",
      nC: 1.64923,
      nF: 1.66571,
      ng: 1.67517,
    },
    {
      id: 7,
      name: "L31",
      label: "L31",
      type: "Pos. Meniscus (2× Asph)",
      nd: 1.58313,
      vd: 59.5,
      focalLengthMm: 123.8,
      glass: "M-BACD12 (HOYA) / S-BAL42 (OHARA)",
      role: "Weak post-stop positive aspheric corrector; moves with G6 during zooming.",
      nC: 1.58014,
      nF: 1.58995,
      ng: 1.59525,
    },
    {
      id: 8,
      name: "L41",
      label: "L41",
      type: "Negative Meniscus",
      nd: 2.00069,
      vd: 25.5,
      focalLengthMm: -50.9,
      glass: "TAFD40 (HOYA)",
      role: "Ultra-high-index negative front component of the G4 focus doublet.",
      cemented: "D41",
      nC: 1.98941,
      nF: 2.02872,
      ng: 2.05283,
    },
    {
      id: 9,
      name: "L42",
      label: "L42",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.6,
      focalLengthMm: 33.4,
      glass: "S-FPL51 (OHARA) / FCD1 (HOYA), ED fluorophosphate",
      apd: "inferred",
      apdNote: "Catalog ED fluorophosphate class; patent gives nd/vd only.",
      role: "ED positive rear component of the G4 focus doublet.",
      cemented: "D41",
      nC: 1.49514,
      nF: 1.50123,
      ng: 1.50451,
    },
    {
      id: 10,
      name: "L43",
      label: "L43",
      type: "Biconvex Positive (1× Asph)",
      nd: 1.497,
      vd: 81.5,
      focalLengthMm: 41.4,
      glass: "S-FPL51 (OHARA) / FCD1 (HOYA), ED fluorophosphate",
      apd: "inferred",
      apdNote: "Catalog ED fluorophosphate class; patent gives nd/vd only.",
      role: "ED aspherical positive element in the G4 focus group; controls zonal spherical aberration over focus travel.",
      nC: 1.49514,
      nF: 1.50123,
      ng: 1.50451,
    },
    {
      id: 11,
      name: "L51",
      label: "L51",
      type: "Biconvex Positive",
      nd: 1.92286,
      vd: 20.9,
      focalLengthMm: 28.6,
      glass: "E-FDS1 / M-FDS1 (HOYA)",
      role: "High-dispersion positive front component of the G5 floating doublet.",
      cemented: "D51",
      nC: 1.91038,
      nF: 1.95457,
      ng: 1.98281,
    },
    {
      id: 12,
      name: "L52",
      label: "L52",
      type: "Biconcave Negative",
      nd: 1.91082,
      vd: 35.2,
      focalLengthMm: -15.4,
      glass: "TAFD35 (HOYA)",
      role: "Dominant negative element of the G5 floating group; field-angle and close-focus aberration control.",
      cemented: "D51",
      nC: 1.90323,
      nF: 1.92907,
      ng: 1.94412,
    },
    {
      id: 13,
      name: "L61",
      label: "L61",
      type: "Biconvex Positive",
      nd: 1.59282,
      vd: 68.6,
      focalLengthMm: 32.2,
      glass: "FCD505 / FCD515 (HOYA)",
      apd: "inferred",
      apdNote: "Low-dispersion FCD glass; patent gives nd/vd only.",
      role: "Low-dispersion rear relay positive element; helps establish back focus and rear-group chromatic balance.",
      nC: 1.59021,
      nF: 1.59884,
      ng: 1.60354,
    },
    {
      id: 14,
      name: "L62",
      label: "L62",
      type: "Negative Meniscus",
      nd: 2.001,
      vd: 29.1,
      focalLengthMm: -58.6,
      glass: "S-LAH99 / S-LAH99W (OHARA) / TAFD55 (HOYA)",
      role: "Ultra-high-index negative field-correcting meniscus near the image side.",
      nC: 1.99105,
      nF: 2.0254,
      ng: 2.046,
    },
    {
      id: 15,
      name: "L63",
      label: "L63",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.85135,
      vd: 40.1,
      focalLengthMm: -164.9,
      glass: "M-TAFD305 (HOYA)",
      role: "Aspherical lens GA immediately ahead of the image plane; field-curvature, coma, and astigmatism correction.",
      nC: 1.84505,
      nF: 1.86628,
      ng: 1.87837,
    },
  ],

  // WO 2024/135126 A1, wide end, PDF p. 1. The flat behind the front element
  // continues from S2A’s 18.95 mm optical radius to the 26.87 mm rim.
  surfaces: [
    {
      label: "1A",
      R: 83.221,
      d: 2.24,
      sd: 26.87,
      medium: 1,
      asphere: {
        K: 0,
        A4: 2.33013e-7,
        A6: 1.40372e-8,
        A8: -4.4329e-11,
        A10: 7.33044e-14,
        A12: -5.77263e-17,
        A14: -8.46584e-22,
        A16: 3.27485e-23,
        A18: -1.48548e-26,
      },
    },
    {
      label: "2A",
      R: 17.255,
      d: 11.4,
      sd: 18.95,
      rimExtensionSd: 26.87,
      asphere: {
        K: -1.01161,
        A4: 8.56396e-6,
        A6: 3.28418e-9,
        A8: 1.84397e-10,
        A10: -1.27978e-12,
        A12: 4.72033e-15,
        A14: -1.11673e-17,
        A16: 1.08925e-20,
      },
    },
    {
      label: "3A",
      R: 82.625,
      d: 1.6,
      sd: 18.275,
      medium: 2,
      asphere: {
        K: 0,
        A4: -4.65995e-5,
        A6: 2.53689e-7,
        A8: -6.83848e-10,
        A10: 6.72016e-13,
        A12: 9.6399e-16,
        A14: -3.67232e-19,
        A16: -8.68104e-21,
        A18: 1.1516e-23,
      },
    },
    {
      label: "4A",
      R: 32.163,
      d: 7.35,
      sd: 15.995,
      asphere: {
        K: 0,
        A4: -4.36585e-5,
        A6: 2.88432e-7,
        A8: -8.48284e-10,
        A10: 2.15356e-12,
        A12: -5.25144e-15,
        A14: 8.71817e-18,
        A16: 2.67262e-20,
        A18: -9.08534e-23,
      },
    },
    { label: "5", R: -56.697, d: 1.4, sd: 15.735, medium: 3 },
    { label: "6", R: 57.64, d: 0.3, sd: 15.215 },
    { label: "7", R: 43.178, d: 3.43, sd: 15.2, medium: 4 },
    { label: "8", R: 200.114, sd: 14.975 },
    { label: "9", R: 23.534, d: 1.1, sd: 11.93, medium: 5 },
    { label: "10", R: 15.427, d: 5.68, sd: 11.47, medium: 6 },
    { label: "11", R: 43.079, sd: 11.43 },
    // Patent Table 1 prints a 23.52 mm effective diameter at the stop.
    { label: "STO", R: "flat", d: 1.6 },
    {
      label: "13A",
      R: 34.806,
      d: 4.43,
      sd: 12.24,
      medium: 7,
      asphere: {
        K: 0,
        A4: -3.10839e-5,
        A6: -2.79104e-8,
        A8: 9.00233e-11,
        A10: -5.9896e-13,
        A12: -5.2719e-15,
        A14: 8.83897e-17,
        A16: -2.03846e-19,
      },
    },
    {
      label: "14A",
      R: 64.052,
      sd: 12.4,
      asphere: {
        K: 0,
        A4: -2.77954e-5,
        A6: 1.68026e-8,
        A8: -6.62573e-10,
        A10: 1.00526e-11,
        A12: -8.53007e-14,
        A14: 3.88689e-16,
        A16: -6.65688e-19,
      },
    },
    { label: "15", R: 32.093, d: 1.05, sd: 12.75, medium: 8 },
    { label: "16", R: 19.365, d: 7.87, sd: 12.26, medium: 9 },
    { label: "17", R: -101.105, d: 0.2, sd: 12.335 },
    {
      label: "18A",
      R: 39.468,
      d: 6.78,
      sd: 12.29,
      medium: 10,
      asphere: { K: 0, A4: -1.35447e-5, A6: 1.01706e-8, A8: 4.83919e-11, A10: -1.73776e-13, A12: 1.10203e-15, A14: 0 },
    },
    { label: "19", R: -40.527, sd: 11.97 },
    { label: "20", R: 351.059, d: 3.64, sd: 10.625, medium: 11 },
    { label: "21", R: -28.418, d: 0.95, sd: 10.65, medium: 12 },
    { label: "22", R: 28.215, sd: 10.735 },
    { label: "23", R: 37.934, d: 6.88, sd: 12.585, medium: 13 },
    { label: "24", R: -35.927, d: 0.4, sd: 12.895 },
    { label: "25", R: 132.126, d: 1.68, sd: 12.85, medium: 14 },
    { label: "26", R: 40.345, d: 2.56, sd: 12.675 },
    {
      label: "27A",
      R: 24.394,
      d: 2.2,
      sd: 12.905,
      medium: 15,
      asphere: {
        K: 1.24589,
        A4: -1.32789e-4,
        A6: -1.16229e-7,
        A8: 5.04351e-10,
        A10: 4.99739e-12,
        A12: -3.11658e-14,
        A14: -1.03034e-16,
        A16: 1.153e-18,
        A18: -2.49431e-21,
      },
    },
    {
      label: "28A",
      R: 19.92,
      sd: 13.79,
      asphere: {
        K: 0,
        A4: -1.30899e-4,
        A6: -6.60052e-8,
        A8: 2.13339e-9,
        A10: -9.88058e-12,
        A12: 3.11737e-14,
        A14: -1.24587e-16,
        A16: 4.4467e-19,
        A18: -6.73134e-22,
      },
    },
  ],

  zoom: {
    // (moved from publishedStations) The close-focus row is source-tabulated.
    stations: [
      { focalLengthMm: 16.49, label: "16 mm", published: true, publishedFocus: [1] },
      { focalLengthMm: 24.02, published: true, publishedFocus: [1] },
      { focalLengthMm: 33.95, label: "35 mm", published: true, publishedFocus: [1] },
    ],
    step: 0.004,
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.031 mm of paraxial focus across the modeled zoom stations.",
  },

  focus: {
    closeFocusM: 0.25,
    description:
      "Patent Example 1 uses dual floating focus: G4 is the focus lens group and G5 is the floating lens group. The data file's close-focus spacings correspond to the patent close state at 247 mm; catalog.closeFocusM keeps Sony's production specification of 0.22 m as marketed metadata.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 111.71,
        distanceReference: "first-surface",
        source:
          "WO 2024/135126 A1, Example 1, Table 3, Wide finite column, d0 row (PDF p. 24): d0 = 111.71; D8 G1-G2=21.92 mm; D11 G2-STO=6.47 mm; D19 G4-G5=3.81 mm; D22 G5-G6=3.27 mm; D14 G3-G4=7.76 mm; BF=17.31 mm. d0 is the object-to-first-surface gap in the surface table.",
      },
      {
        zoomStation: 1,
        keyframe: 1,
        objectDistanceMm: 117.88,
        distanceReference: "first-surface",
        source:
          "WO 2024/135126 A1, Example 1, Table 3, Mid finite column, d0 row (PDF p. 24): d0 = 117.88; D8 G1-G2=10.42 mm; D11 G2-STO=4.1 mm; D19 G4-G5=4.59 mm; D22 G5-G6=5.37 mm; D14 G3-G4=4.88 mm; BF=25.01 mm. d0 is the object-to-first-surface gap in the surface table.",
      },
      {
        zoomStation: 2,
        keyframe: 1,
        objectDistanceMm: 119.57,
        distanceReference: "first-surface",
        source:
          "WO 2024/135126 A1, Example 1, Table 3, Tele finite column, d0 row (PDF p. 24): d0 = 119.57; D8 G1-G2=1.13 mm; D11 G2-STO=3.64 mm; D19 G4-G5=7.69 mm; D22 G5-G6=3.92 mm; D14 G3-G4=3.23 mm; BF=33.08 mm. d0 is the object-to-first-surface gap in the surface table.",
      },
    ],
  },

  gaps: {
    "8": {
      label: "D8 G1-G2",
      values: [
        [21.92, 21.92],
        [10.42, 10.42],
        [1.13, 1.13],
      ],
    },
    "11": {
      label: "D11 G2-STO",
      values: [
        [6.47, 6.47],
        [4.1, 4.1],
        [3.64, 3.64],
      ],
    },
    "14A": {
      label: "D14 G3-G4",
      values: [
        [8.4, 7.76],
        [4.89, 4.88],
        [2.55, 3.23],
      ],
    },
    "19": {
      label: "D19 G4-G5",
      values: [
        [2.81, 3.81],
        [2.95, 4.59],
        [5.1, 7.69],
      ],
    },
    "22": {
      label: "D22 G5-G6",
      values: [
        [3.63, 3.27],
        [6.99, 5.37],
        [7.19, 3.92],
      ],
    },
    "28A": {
      label: "BF",
      values: [
        [17.31, 17.31],
        [25.01, 25.01],
        [33.08, 33.08],
      ],
    },
  },

  aperture: { nominalFNumber: 2.91, fStops: [2.91, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 11 },

  groups: [
    { text: "G1", fromSurface: "1A", toSurface: "8" },
    { text: "G2", fromSurface: "9", toSurface: "11" },
    { text: "G3", fromSurface: "13A", toSurface: "14A" },
    { text: "G4 focus", fromSurface: "15", toSurface: "19" },
    { text: "G5 floating", fromSurface: "20", toSurface: "22" },
    { text: "G6", fromSurface: "23", toSurface: "28A" },
  ],
  doublets: [
    { text: "D21", fromSurface: "9", toSurface: "11" },
    { text: "D41", fromSurface: "15", toSurface: "17" },
    { text: "D51", fromSurface: "20", toSurface: "22" },
  ],

  layout: { scFill: 0.64, yScFill: 0.68 },
} satisfies LensDataV2Input;

export default LENS_DATA;
