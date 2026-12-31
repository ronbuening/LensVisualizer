import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — NIKON AF ZOOM-NIKKOR 28-80mm f/3.3-5.6G              ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 5,485,314, Fourth Embodiment / Table 4.           ║
 * ║  Nikon/Sato negative-positive two-group standard zoom.              ║
 * ║  Production count: 6 elements / 6 air-separated groups.            ║
 * ║  Data model count: 7 element entries because the hybrid L1 resin    ║
 * ║  layer is modeled explicitly as a thin cemented optical element.    ║
 * ║  Aspherical surfaces: 1, on the air-contact rear face of L1.        ║
 * ║                                                                    ║
 * ║  Zoom variable gaps: D5 (G1-G2), D13 (L6-flare stopper), D14       ║
 * ║  (flare stopper-image). The patent publishes infinity-focus zoom   ║
 * ║  positions only, so the close-focus entries are intentionally equal ║
 * ║  to the infinity entries rather than inventing an undocumented      ║
 * ║  focus cam.                                                        ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║  The patent does not list clear apertures. Semi-diameters are       ║
 * ║  renderer-safe estimates constrained by paraxial ray envelopes,     ║
 * ║  minimum edge thickness, element SD ratio ≤ 1.25, cross-gap sag     ║
 * ║  intrusion ≤ 90% of the air gap, and sd/|R| < 0.90. They should     ║
 * ║  not be read as Nikon production clear-aperture values.             ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-af-zoom-nikkor-28-80mm-f33-56g",
  maker: "Nikon",
  name: "NIKON AF ZOOM-NIKKOR 28-80mm f/3.3-5.6 G",
  subtitle: "US 5,485,314 Example 4 — Nikon / Haruo Sato",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "6 production elements / 6 air-spaced groups",
      "Negative-positive two-group zoom",
      "Patent EFL 28.8-77.6 mm",
      "Marketed f/3.3-5.6",
      "1 hybrid aspherical element",
      "Nikon F / 135 full-frame",
    ],
    elementCount: 6,
    groupCount: 6,
    focalLengthMm: { marketing: [28, 80], design: [28.8, 77.6] },
    fNumber: { marketing: 3.3, design: 3.4 },
  },

  source: {
    patentNumber: "US 5,485,314",
    example: { label: "Embodiment 4", id: "4" },
    patentYear: 1996,
    authors: ["Haruo Sato"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L1g",
      label: "L1 glass substrate",
      type: "Negative Meniscus",
      nd: 1.77279,
      vd: 49.5,
      focalLengthMm: -31.97,
      glass: "S-LAH66 spectral proxy (OHARA catalog; production supplier unconfirmed)",
      role: "High-index glass body of the compound negative meniscus in the first zoom group.",
      cemented: "H1",
    },
    {
      id: 2,
      name: "L1r",
      label: "L1 resin aspherical layer",
      type: "Thin Resin Aspherical Layer",
      nd: 1.49712,
      vd: 55.9,
      focalLengthMm: -254.93,
      glass: "Optical resin (source compound layer; formulation and cure chemistry unspecified)",
      role: "Thin compound aspherical correction layer bonded to the rear of L1.",
      cemented: "H1",
    },
    {
      id: 3,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.80458,
      vd: 25.5,
      focalLengthMm: 80.34,
      glass: "S-TIH6 spectral proxy (OHARA catalog; production supplier unconfirmed)",
      role: "Positive high-dispersion meniscus completing the negative first zoom group.",
    },
    {
      id: 4,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.64,
      vd: 60.0,
      focalLengthMm: 35.38,
      glass: "S-BSM81 spectral proxy (OHARA catalog; production supplier unconfirmed)",
      role: "Leading positive element of the rear converging zoom group.",
    },
    {
      id: 5,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.5168,
      vd: 64.1,
      focalLengthMm: 47.18,
      glass: "J-BK7A spectral proxy (Hikari catalog; production supplier unconfirmed)",
      role: "Low-dispersion crown element immediately behind the aperture stop.",
    },
    {
      id: 6,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.79504,
      vd: 28.6,
      focalLengthMm: -17.52,
      glass: "J-LAFH3 spectral proxy (Hikari catalog; patent 795286; production supplier unconfirmed)",
      role: "Strong negative field-flattening and achromatizing element within G2.",
    },
    {
      id: 7,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.64831,
      vd: 33.7,
      focalLengthMm: 37.73,
      glass: "SF12 spectral proxy (SUMITA catalog; production supplier unconfirmed)",
      role: "Rear positive dense-flint element providing the final convergence before the image plane.",
    },
  ],

  surfaces: [
    { label: "1", R: 97.086, d: 2.2, sd: 18.0, medium: 1 },
    { label: "2", R: 19.5, d: 0.03, sd: 16.0, medium: 2 },
    {
      label: "3A",
      R: 16.891,
      d: 7.81,
      sd: 14.6,
      asphere: { K: -0.3431, A4: -4.309e-6, A6: -1.4986e-8, A8: 2.6086e-11, A10: -2.6365e-13 },
    },
    { label: "4", R: 26.633, d: 3.8, sd: 16.2, medium: 3 },
    { label: "5", R: 42.414, sd: 16.2 },
    { label: "6", R: 25.554, d: 4.1, sd: 11.0, medium: 4 },
    { label: "7", R: -186.207, d: 0.7, sd: 9.8 },
    { label: "STO", R: "flat", d: 0.7 },
    // Minimal nominal-beam raises; L4 stays square. Full square L5 fails the source 1.35 mm rear gap.
    { label: "8", R: 22.446, d: 3.45, sd: 8.3, medium: 5 },
    { label: "9", R: 267.68, d: 0.7, sd: 8.3 },
    { label: "10", R: -61.313, d: 6.85, sd: 7.9, medium: 6 },
    { label: "11", R: 18.917, d: 1.35, sd: 6.9 },
    { label: "12", R: 141.576, d: 2.45, sd: 7.6, medium: 7 },
    { label: "13", R: -29.366, sd: 7.6 },
    { label: "14", R: "flat", sd: 8.4 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 28.8, nominalFNumber: 3.4, published: true, label: "28.8 mm" },
      // Table 4 specifies only the endpoints. Retain the estimated intermediate aperture.
      { focalLengthMm: 50.0, nominalFNumber: 4.5, published: true, label: "50.0 mm" },
      { focalLengthMm: 77.6, nominalFNumber: 5.8, published: true, label: "77.6 mm" },
    ],
    step: 0.004,
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.008 mm of paraxial focus across the modeled zoom stations.",
  },

  focus: {
    closeFocusM: 0.35,
    description:
      "Production close focus is 0.35 m, but US 5,485,314 publishes only infinity-focus zoom spacings; close focus is therefore not optically modeled.",
  },

  gaps: {
    "5": {
      label: "D5 / G1-G2",
      values: [
        [39.2856, 39.2856],
        [13.4711, 13.4711],
        [0.9985, 0.9985],
      ],
    },
    "13": {
      label: "D13 / L6-S",
      values: [
        [0.0, 0.0],
        [8.0, 8.0],
        [16.0, 16.0],
      ],
    },
    "14": {
      label: "D14 / S-IMG",
      values: [
        [42.8194, 42.8194],
        [50.9667, 50.9667],
        [63.9884, 63.9884],
      ],
    },
  },

  aperture: { fStops: [3.3, 4, 4.5, 5.6, 8, 11, 16, 22, 32, 38], maxFNumber: 38, blades: 7 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "5" },
    { text: "G2", fromSurface: "6", toSurface: "13" },
  ],
  doublets: [{ text: "Hybrid L1", fromSurface: "1", toSurface: "3A" }],

  layout: { scFill: 0.63, yScFill: 0.47 },

  rays: { offAxisFieldFrac: 0.35 },
} satisfies LensDataV2Input;

export default LENS_DATA;
