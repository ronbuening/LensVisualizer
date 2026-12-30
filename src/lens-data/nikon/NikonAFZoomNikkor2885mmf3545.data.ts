import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔════════════════════════════════════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — NIKON AF ZOOM-NIKKOR 28-85mm f/3.5-4.5                                           ║
 * ╠════════════════════════════════════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 4,806,000, Tables 1 and 2, Nikon Corporation.                                  ║
 * ║  Embodiment: the single numerical prescription corresponding to Fig. 15.                         ║
 * ║  15 elements / 11 groups; all spherical.                                                        ║
 * ║  Architecture: four-group negative-positive-negative-positive wide-angle zoom.                   ║
 * ║  Zoom: G2 and G4 translate together; G3 is fixed; G1 follows its own cam path.                  ║
 * ║  Focus: patent normal focus moves G1 alone; the tabulated close state is the wide-end            ║
 * ║  macro state, beta = -0.25, in which G1, G2, and G4 translate together toward the object.        ║
 * ║                                                                                                  ║
 * ║  NOTE ON STOP PLACEMENT:                                                                         ║
 * ║    Table 1 lists d15 as the full G2-G3 air space. Fig. 15 places the diaphragm in this gap       ║
 * ║    on the fixed G3 barrel. The file splits d15 into a variable G2-to-stop distance and a         ║
 * ║    fixed 0.600 mm stop-to-G3 distance.                                                           ║
 * ║                                                                                                  ║
 * ║  NOTE ON ZOOM/CLOSE DATA:                                                                         ║
 * ║    Table 2 gives two infinity zoom positions (28.8 and 83.3 mm) and one macro state              ║
 * ║    at beta = -0.25 from the wide end. Because no tele-end macro prescription is published,        ║
 * ║    the second zoom close-focus pairs are held equal to infinity.                                 ║
 * ║                                                                                                  ║
 * Current glass names identify compatible catalog curves, not source-named suppliers.
 * The source table labels n/ν without an explicit reference wavelength; the stored
 * d-line interpretation is supported by the coordinate families, not a printed wavelength.
 * Table 1 supplies the traced design f/3.5–4.0 stations; marketed f/3.5–4.5 remains catalog metadata.
 *
 * ║  NOTE ON SEMI-DIAMETERS:                                                                         ║
 * ║    The patent does not publish clear apertures. Semi-diameters were estimated from paraxial       ║
 * ║    marginal/chief-ray envelopes, the 62 mm filter-thread constraint, rim-slope limits,            ║
 * ║    element front/rear SD ratio limits, minimum edge thickness, and cross-gap sag clearance.       ║
 * ╚════════════════════════════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-af-zoom-nikkor-28-85mm-f3-5-4-5",
  maker: "Nikon",
  name: "NIKON AF ZOOM-NIKKOR 28-85mm f/3.5-4.5",
  subtitle: "US 4,806,000 — Tables 1-2",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "15 elements / 11 groups",
      "computed f = 28.833-83.289 mm",
      "production f/3.5-4.5; patent f/3.5-4.0",
      "all spherical",
      "patent macro state beta = -0.25 at wide end",
    ],
    elementCount: 15,
    groupCount: 11,
    focalLengthMm: { marketing: [28, 85], design: [28.833, 83.289] },
    fNumber: { marketing: 3.5, design: 3.5 },
  },

  source: {
    patentNumber: "US 4,806,000",
    example: { label: "Sole example", id: null },
    patentYear: 1989,
    authors: ["Yoshiharu Shiokama", "Naoto Ohta", "Hiroshi Okano", "Kiyotaka Inadome"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.48749,
      vd: 70.2,
      focalLengthMm: 470.2,
      glass: "S-FSL5 (OHARA)",
      role: "Weak positive entrance meniscus in G1.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.717,
      vd: 48.1,
      focalLengthMm: -55.3,
      glass: "S-LAM3 (OHARA)",
      role: "Primary negative meniscus power in the first group.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.79668,
      vd: 45.5,
      focalLengthMm: -35.9,
      glass: "TAF2 catalog-coordinate proxy (patent 797455; production supplier unspecified)",
      role: "Negative component of the G1 cemented chromatic-correction doublet.",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.80458,
      vd: 25.5,
      focalLengthMm: 71,
      glass: "S-TIH6 class (OHARA)",
      role: "High-dispersion positive component of the G1 cemented doublet.",
      cemented: "D1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.86074,
      vd: 23,
      focalLengthMm: 130,
      glass: "J-SFH2 (Hikari; 861231)",
      role: "High-index dense flint positive meniscus at the rear of G1.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.86074,
      vd: 23,
      focalLengthMm: -72.5,
      glass: "J-SFH2 (Hikari; 861231)",
      role: "Front dense-flint component of the G2 cemented triplet.",
      cemented: "T1",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.2,
      focalLengthMm: 27.7,
      glass: "S-FSL5 (OHARA)",
      role: "Strong positive crown core of the G2 cemented triplet.",
      cemented: "T1",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Negative Meniscus",
      nd: 1.58144,
      vd: 40.8,
      focalLengthMm: -121.8,
      glass: "E-FL5 equivalent (legacy LF5 class)",
      role: "Rear flint component of the G2 cemented triplet.",
      cemented: "T1",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Plano-Convex Positive",
      nd: 1.60311,
      vd: 60.7,
      focalLengthMm: 53.1,
      glass: "S-BSM14 (OHARA)",
      role: "Rear positive singlet of G2.",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Positive Meniscus",
      nd: 1.7847,
      vd: 26.1,
      focalLengthMm: 60.9,
      glass: "SF56A catalog-coordinate proxy (SCHOTT; production supplier unspecified)",
      role: "Dense-flint positive component of the near-afocal G3 doublet.",
      cemented: "D2",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconcave Negative",
      nd: 1.5168,
      vd: 64.1,
      focalLengthMm: -58.4,
      glass: "S-BSL7 / N-BK7 class",
      role: "Crown negative component of the near-afocal G3 doublet.",
      cemented: "D2",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Biconcave Negative",
      nd: 1.51835,
      vd: 60.3,
      focalLengthMm: -40.8,
      glass: "BALK3 (SUMITA catalog equivalent for patent coordinate; production supplier unspecified)",
      role: "Strong negative singlet providing most of G3's negative power.",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Plano-Convex Positive",
      nd: 1.58913,
      vd: 61.2,
      focalLengthMm: 48.1,
      glass: "SK5 type (589/612)",
      role: "Front positive singlet of G4.",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.6228,
      vd: 57,
      focalLengthMm: 65.4,
      glass: "S-BSM10 (OHARA)",
      role: "Middle positive singlet of G4.",
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Negative Meniscus",
      nd: 1.79504,
      vd: 28.6,
      focalLengthMm: -46.6,
      glass: "J-LAFH3 catalog-coordinate proxy (source 1.79504/28.6; production supplier unspecified)",
      role: "Rear negative meniscus and field-flattening/chromatic-balancing element.",
    },
  ],

  surfaces: [
    { label: "1", R: 149.991, d: 3, sd: 30.8, medium: 1 },
    { label: "2", R: 431.194, d: 0.1, sd: 29 },
    { label: "3", R: 75.043, d: 1.7, sd: 22.7, medium: 2 },
    { label: "4", R: 25.703, d: 7.9, sd: 17.5, rimExtensionSd: 22.7 },
    { label: "5", R: -1130.61, d: 1.2, sd: 23, medium: 3 },
    { label: "6", R: 29.317, d: 3.9, sd: 18.6, medium: 4 },
    { label: "7", R: 56.658, d: 0.25, sd: 18.6 },
    { label: "8", R: 34.009, d: 2.4, sd: 19.5, medium: 5 },
    { label: "9", R: 47.268, sd: 19.5 },
    { label: "10", R: 36.551, d: 1.2, sd: 15.0, medium: 6 },
    { label: "11", R: 22.699, d: 7.4, sd: 12.4, medium: 7 },
    { label: "12", R: -29.749, d: 1.2, sd: 12.5, medium: 8 },
    { label: "13", R: -52.051, d: 0.1, sd: 15.0 },
    { label: "14", R: 32.773, d: 3.6, sd: 13.2, medium: 9 },
    { label: "15", R: -1305.526, sd: 13.1 },
    { label: "STO", R: "flat", d: 0.6 },
    { label: "16", R: -100.418, d: 1.9, sd: 9.3, medium: 10 },
    { label: "17", R: -32.631, d: 1, sd: 9.3, medium: 11 },
    { label: "18", R: 410.041, d: 1.3, sd: 9.3 },
    { label: "19", R: -51.601, d: 1.2, sd: 9.3, medium: 12 },
    { label: "20", R: 36.052, sd: 9.8 },
    { label: "21", R: 849.83, d: 5.4, sd: 14.9, medium: 13 },
    { label: "22", R: -29.228, d: 0.1, sd: 14.9 },
    { label: "23", R: 94.23, d: 3.7, sd: 14.9, medium: 14 },
    { label: "24", R: -70.653, d: 2.7, sd: 14.1 },
    { label: "25", R: -29.86, d: 1.2, sd: 14.1, medium: 15 },
    { label: "26", R: -156.189, sd: 14.4 },
  ],

  zoom: {
    // (moved from publishedStations) Source-tabulated focus rows differ by zoom station.
    stations: [
      { focalLengthMm: 28.8, nominalFNumber: 3.5, label: "28.8 mm", published: true, publishedFocus: [1] },
      { focalLengthMm: 83.3, nominalFNumber: 4.0, label: "83.3 mm", published: true },
    ],
    step: 0.004,
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.002 mm of paraxial focus across the modeled zoom stations.",
  },

  focus: {
    closeFocusM: 0.25,
    description:
      "Normal focusing is by front-group G1 translation. The tabulated close-focus state models the patent macro setting at the wide end: G1, G2, and G4 move together toward the object while G3 and the stop remain fixed.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 92.24,
        distanceReference: "first-surface",
        sourceMagnification: "0.25",
        source: "US 4,806,000, Sole example (PDF p. 13): prints “β = −0.25” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription: it focuses the state on its image plane, where the paraxial magnification is 0.24997.",
      },
    ],
  },

  gaps: {
    "9": {
      label: "D9 G1-G2",
      values: [
        [41.311, 41.311],
        [0.835, 0.835],
      ],
    },
    "15": {
      label: "D15 G2-STO",
      values: [
        [2.345, 4.658],
        [20.144, 20.144],
      ],
    },
    "20": {
      label: "D20 G3-G4",
      values: [
        [19.92, 17.606],
        [2.12, 2.12],
      ],
    },
    "26": {
      label: "BF",
      values: [
        [39.287, 41.601],
        [57.087, 57.087],
      ],
    },
  },

  aperture: { fStops: [3.5, 4, 4.5, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 7 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "9" },
    { text: "G2", fromSurface: "10", toSurface: "15" },
    { text: "G3", fromSurface: "16", toSurface: "20" },
    { text: "G4", fromSurface: "21", toSurface: "26" },
  ],
  doublets: [
    { text: "D1", fromSurface: "5", toSurface: "7" },
    { text: "T1", fromSurface: "10", toSurface: "13" },
    { text: "D2", fromSurface: "16", toSurface: "18" },
  ],

  layout: { scFill: 0.84, yScFill: 0.7 },
} satisfies LensDataV2Input;

export default LENS_DATA;
