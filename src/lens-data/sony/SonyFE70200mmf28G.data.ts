import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║        LENS DATA — Sony FE 70-200mm F2.8 GM OSS                     ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 2019/0018229 A1, Numerical Example 1 (Sony).       ║
 * ║  Patent design: six functional zoom groups, P-N-P-P-N-P.            ║
 * ║  Production match: SEL70200GM, 23 elements / 18 air groups.         ║
 * ║  Aspheres: four aspherical surfaces on three elements.              ║
 * ║  Focus: patent-disclosed dual floating focus, G1R + G5.             ║
 * ║                                                                    ║
 * ║  Internal zoom at constant patent total track length 215.1482 mm.   ║
 * ║  Zoom variable gaps: d10, d17, d22, d30, d32.                       ║
 * ║  Reversing gap: d22 closes from wide to mid and reopens at tele.    ║
 * ║                                                                    ║
 * ║  Close-focus spacing tables are not published in the patent.        ║
 * ║  The var entries therefore model infinity-focus zoom positions only ║
 * ║  by repeating [infinity, close] pairs at each zoom point.            ║
 * ║                                                                    ║
 * ║  Table 2, surface 31, A8: the US publication prints                  ║
 * ║  +2.76793E-11. The same application's PCT publication,               ║
 * ║  WO 2017/134929 A1, prints -2.76793E-11, which this file uses.       ║
 * ║  The US value gives -6.7 mm of spherical aberration at f/2.88        ║
 * ║  at every zoom position; FIG. 4 plots it within about 0.1 mm,        ║
 * ║  and the PCT value traces to -0.09 mm or less.                       ║
 * ║                                                                      ║
 * ║  Semi-diameters are inferred for LensVisualizer rendering from       ║
 * ║  paraxial stop geometry, the 77 mm filter constraint, element-rim    ║
 * ║  thickness checks, and cross-gap sag clearance checks. Surfaces      ║
 * ║  2-5, 7-10, 14-17 and 20-22 are set to the height of the f/2.88      ║
 * ║  axial marginal ray at its worst zoom position, rounded up to        ║
 * ║  0.1 mm; FIG. 1 draws each of those elements taller. L23 and L24     ║
 * ║  are drawn square-cut, so both faces carry the higher of their two   ║
 * ║  heights. L1R1 and L1R2 meet at the rim in FIG. 1: at 28.3 mm,       ║
 * ║  0.03 mm is left of the 0.75 mm air gap between surfaces 8 and 9,    ║
 * ║  so gapSagFrac is 0.97.                                              ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "sony-fe-70-200-f28-gm-oss",
  maker: "Sony",
  name: "SONY FE 70-200mm f/2.8 GM OSS",
  subtitle: "US 2019/0018229 A1 — Numerical Example 1",

  catalog: {
    lensMounts: ["sony-fe"],
    imageFormat: "135-full-frame",
    specs: [
      "23 ELEMENTS / 18 GROUPS",
      "f = 72.1–194.0 mm",
      "F/2.88",
      "2ω = 34.3°–12.3°",
      "4 ASPHERICAL SURFACES (3 ELEMENTS)",
    ],
    elementCount: 23,
    groupCount: 18,
    acceptsTeleconverters: true, // Sony lists SEL14TC / SEL20TC teleconverter compatibility
    focalLengthMm: { marketing: [70, 200], design: [72.1013, 193.9863] },
    fNumber: { marketing: 2.8, design: 2.8823 },
  },

  source: {
    patentNumber: "US 2019/0018229 A1",
    example: { label: "Numerical Example 1", id: "1" },
    patentYear: 2019,
    authors: ["Naoki Miyagawa", "Yonghua Chen"],
    assignees: ["Sony Corporation"],
    errata: [
      {
        status: "corrected",
        surface: "31A",
        field: "A8",
        printed: 2.76793e-11,
        applied: -2.76793e-11,
        evidence: ["aberration-figure", "family-publication"],
        note: "The US print gives -6.7 mm of spherical aberration at f/2.88 where FIG. 4 plots about 0.1 mm; WO 2017/134929 A1, the same application's PCT publication, prints the negative sign in Table 2.",
      },
    ],
  },

  elements: [
    {
      id: 1,
      name: "L1F1",
      label: "G1F negative meniscus",
      type: "Negative Meniscus",
      nd: 1.8042,
      vd: 46.5025,
      focalLengthMm: -295.2,
      glass: "TAF3D / S-LAH65VS class (HOYA/OHARA, 804/465)",
      role: "Front negative corrector in the fixed G1F collector group.",
      diagramLabel: "L1F1",
    },
    {
      id: 2,
      name: "L1F2",
      label: "G1F Super ED positive",
      type: "Biconvex Positive",
      nd: 1.437,
      vd: 95.1004,
      focalLengthMm: 254.1,
      glass: "FCD100 (HOYA, 437/951 Super ED)",
      apd: "inferred",
      apdNote: "FCD100-class fluorocrown; patent publishes nd/vd but no PgF value.",
      role: "First fixed Super ED positive element for telephoto-end secondary-spectrum suppression.",
      diagramLabel: "L1F2",
    },
    {
      id: 3,
      name: "L1F3",
      label: "G1F Super ED meniscus",
      type: "Positive Meniscus",
      nd: 1.437,
      vd: 95.1004,
      focalLengthMm: 214.9,
      glass: "FCD100 (HOYA, 437/951 Super ED)",
      apd: "inferred",
      apdNote: "FCD100-class fluorocrown; patent publishes nd/vd but no PgF value.",
      role: "Second fixed Super ED positive element in G1F; maintains low axial color at long focal lengths.",
      diagramLabel: "L1F3",
    },
    {
      id: 4,
      name: "L1R1",
      label: "G1R negative focus element",
      type: "Negative Meniscus",
      nd: 1.7174,
      vd: 29.5005,
      focalLengthMm: -240.1,
      glass: "E-FD1L (HOYA, 717/295)",
      role: "Negative flint component of the front focusing subgroup G1R.",
      diagramLabel: "L1R1",
    },
    {
      id: 5,
      name: "L1R2",
      label: "G1R ED positive focus element",
      type: "Positive Meniscus",
      nd: 1.5928,
      vd: 68.6244,
      focalLengthMm: 105.6,
      glass: "FCD515 (HOYA, 593/686 ED)",
      apd: "inferred",
      apdNote: "FCD515 ED-class fluorocrown; patent publishes nd/vd but no PgF value.",
      role: "Positive power element of the front focusing subgroup G1R.",
      diagramLabel: "L1R2",
    },
    {
      id: 6,
      name: "L21",
      label: "G2 leading negative",
      type: "Biconcave Negative",
      nd: 1.8042,
      vd: 46.5025,
      focalLengthMm: -40.1,
      glass: "TAF3D / S-LAH65VS class (HOYA/OHARA, 804/465)",
      role: "Leading negative variator element in G2.",
      diagramLabel: "L21",
    },
    {
      id: 7,
      name: "L22",
      label: "G2 ED negative doublet element",
      type: "Biconcave Negative",
      nd: 1.5928,
      vd: 68.6244,
      focalLengthMm: -48.0,
      glass: "FCD515 (HOYA, 593/686 ED)",
      apd: "inferred",
      apdNote: "FCD515 ED-class fluorocrown; patent publishes nd/vd but no PgF value.",
      role: "Negative ED-side component of the G2 cemented variator corrector.",
      diagramLabel: "L22",
      cemented: "D1",
    },
    {
      id: 8,
      name: "L23",
      label: "G2 dense-flint doublet element",
      type: "Biconvex Positive",
      nd: 1.8081,
      vd: 22.7643,
      focalLengthMm: 48.3,
      glass: "FD225 (HOYA, 808/228)",
      role: "High-dispersion positive partner in the G2 cemented variator corrector.",
      diagramLabel: "L23",
      cemented: "D1",
    },
    {
      id: 9,
      name: "L24",
      label: "G2 trailing negative",
      type: "Negative Meniscus",
      nd: 1.8042,
      vd: 46.5025,
      focalLengthMm: -103.2,
      glass: "TAF3D / S-LAH65VS class (HOYA/OHARA, 804/465)",
      role: "Trailing negative variator element in G2.",
      diagramLabel: "L24",
    },
    {
      id: 10,
      name: "L31",
      label: "G3 positive compensator",
      type: "Biconvex Positive",
      nd: 1.7433,
      vd: 49.2216,
      focalLengthMm: 130.5,
      glass: "NBF1 / S-LAM60 class (HOYA/OHARA, 743/492)",
      role: "Positive lead element of the moving G3 compensator group.",
      diagramLabel: "L31",
    },
    {
      id: 11,
      name: "L32",
      label: "G3 ED positive doublet element",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.6084,
      focalLengthMm: 63.3,
      glass: "FCD1 / S-FPL51 class (HOYA/OHARA, 497/816 ED)",
      apd: "inferred",
      apdNote: "FCD1/S-FPL51 ED class; patent publishes nd/vd but no PgF value.",
      role: "Positive ED element in the moving G3 achromat.",
      diagramLabel: "L32",
      cemented: "D2",
    },
    {
      id: 12,
      name: "L33",
      label: "G3 negative doublet element",
      type: "Negative Meniscus",
      nd: 1.8061,
      vd: 33.2694,
      focalLengthMm: -102.2,
      glass: "NBFD15 (HOYA, 806/333)",
      role: "High-index negative partner of the G3 ED cemented doublet.",
      diagramLabel: "L33",
      cemented: "D2",
    },
    {
      id: 13,
      name: "L41",
      label: "G4 aspherical positive",
      type: "Pos. Meniscus (1× Asph)",
      nd: 1.5831,
      vd: 59.4609,
      focalLengthMm: 216.8,
      glass: "M-BACD12 (HOYA, 583/595; glass for molding)",
      role: "First post-stop aspherical positive element in the fixed G4 relay.",
      diagramLabel: "L41",
    },
    {
      id: 14,
      name: "L42",
      label: "G4 ED positive",
      type: "Positive Meniscus",
      nd: 1.497,
      vd: 81.6084,
      focalLengthMm: 100.1,
      glass: "FCD1 / S-FPL51 class (HOYA/OHARA, 497/816 ED)",
      apd: "inferred",
      apdNote: "FCD1/S-FPL51 ED class; patent publishes nd/vd but no PgF value.",
      role: "ED positive power element in the fixed G4 image-forming relay.",
      diagramLabel: "L42",
    },
    {
      id: 15,
      name: "L43",
      label: "G4 dense-flint negative doublet element",
      type: "Negative Meniscus",
      nd: 2.001,
      vd: 29.1,
      focalLengthMm: -47.5,
      glass: "TAFD55 / TAFD55-W (HOYA, 001/291)",
      role: "Very high-index negative element of the G4 cemented field-correction doublet.",
      diagramLabel: "L43",
      cemented: "D3",
    },
    {
      id: 16,
      name: "L44",
      label: "G4 positive doublet element",
      type: "Biconvex Positive",
      nd: 1.5673,
      vd: 42.8418,
      focalLengthMm: 35.9,
      glass: "E-FL6 (HOYA, 567/428)",
      role: "Positive partner in the G4 cemented field-correction doublet.",
      diagramLabel: "L44",
      cemented: "D3",
    },
    {
      id: 17,
      name: "L51",
      label: "G5 double-aspherical focus element",
      type: "Biconcave Negative (2× Asph)",
      nd: 1.5831,
      vd: 59.4609,
      focalLengthMm: -41.9,
      glass: "M-BACD12 (HOYA, 583/595; glass for molding)",
      role: "Single-element rear focusing group G5; both surfaces are aspherical.",
      diagramLabel: "L51",
    },
    {
      id: 18,
      name: "L61",
      label: "G6 aspherical OSS positive",
      type: "Biconvex Positive (1× Asph)",
      nd: 1.5163,
      vd: 64.0651,
      focalLengthMm: 48.1,
      glass: "L-BSL7 (OHARA, 516/641; low-softening glass for molding)",
      role: "Positive aspherical front element of the G6 vibration-proof cemented group.",
      diagramLabel: "L61",
      cemented: "D4",
    },
    {
      id: 19,
      name: "L62",
      label: "G6 negative OSS doublet element",
      type: "Negative Meniscus",
      nd: 1.8061,
      vd: 33.345,
      focalLengthMm: -108.3,
      glass: "J-LASFH6 (HIKARI, 806/333)",
      role: "Negative partner of the G6 vibration-proof cemented group.",
      diagramLabel: "L62",
      cemented: "D4",
    },
    {
      id: 20,
      name: "L63",
      label: "G6 positive doublet element",
      type: "Biconvex Positive",
      nd: 1.6727,
      vd: 32.1705,
      focalLengthMm: 35.2,
      glass: "E-FD5 (HOYA, 673/322)",
      role: "Strong positive element in the rear relay cemented doublet.",
      diagramLabel: "L63",
      cemented: "D5",
    },
    {
      id: 21,
      name: "L64",
      label: "G6 negative doublet element",
      type: "Negative Meniscus",
      nd: 1.8348,
      vd: 42.7218,
      focalLengthMm: -100.8,
      glass: "TAFD5G / S-LAH55VS class (HOYA/OHARA, 835/427)",
      role: "High-index negative partner in the rear relay cemented doublet.",
      diagramLabel: "L64",
      cemented: "D5",
    },
    {
      id: 22,
      name: "L65",
      label: "G6 rear negative",
      type: "Biconcave Negative",
      nd: 1.7292,
      vd: 54.6735,
      focalLengthMm: -74.4,
      glass: "TAC8 / S-LAL18 class (HOYA/OHARA, 729/547)",
      role: "Rear negative field and pupil-control element.",
      diagramLabel: "L65",
    },
    {
      id: 23,
      name: "L66",
      label: "G6 final negative meniscus",
      type: "Negative Meniscus",
      nd: 1.883,
      vd: 40.8054,
      focalLengthMm: -54.8,
      glass: "TAFD30 (HOYA, 883/408)",
      role: "Final negative element controlling exit-pupil position and rear-field behavior.",
      diagramLabel: "L66",
    },
  ],

  surfaces: [
    { label: "1", R: 580.0, d: 2.8, sd: 38.0, medium: 1 },
    { label: "2", R: 168.1056, d: 1.2356, sd: 33.6 },
    { label: "3", R: 247.2306, d: 7.0, sd: 33.6, medium: 2 },
    { label: "4", R: -199.8985, d: 0.4, sd: 33.7 },
    { label: "5", R: 63.2082, d: 8.3, sd: 33.5, medium: 3 },
    { label: "6", R: 185.5895, d: 11.6178, sd: 33.5 },
    { label: "7", R: 63.8991, d: 2.5, sd: 29.9, medium: 4 },
    { label: "8", R: 45.8463, d: 0.75, sd: 28.3 },
    { label: "9", R: 48.7435, d: 9.0, sd: 28.3, medium: 5 },
    { label: "10", R: 205.2494, sd: 27.8 },
    { label: "11", R: -216.2455, d: 1.5, sd: 18.5, medium: 6 },
    { label: "12", R: 38.0084, d: 5.7979, sd: 16.2 },
    { label: "13", R: -101.2705, d: 1.5, sd: 16.2, medium: 7 },
    { label: "14", R: 39.7503, d: 5.35, sd: 16.4, medium: 8 },
    { label: "15", R: -2054.9944, d: 2.7303, sd: 16.4 },
    { label: "16", R: -56.913, d: 1.5, sd: 16.9, medium: 9 },
    { label: "17", R: -183.2298, sd: 16.9 },
    { label: "18", R: 848.5024, d: 2.8, sd: 18.5, medium: 10 },
    { label: "19", R: -109.3368, d: 0.2, sd: 18.0 },
    { label: "20", R: 89.2729, d: 7.1912, sd: 18.2, medium: 11 },
    { label: "21", R: -47.2999, d: 1.8, sd: 18.2, medium: 12 },
    { label: "22", R: -113.0282, sd: 18.5 },
    { label: "STO", R: "flat", d: 2.0 },
    {
      label: "24A",
      R: 72.5977,
      d: 4.7,
      sd: 18.0,
      medium: 13,
      asphere: { K: 0, A4: -2.1175e-6, A6: -2.28633e-10, A8: 1.66377e-12, A10: -1.62257e-15 },
    },
    { label: "25", R: 166.4337, d: 0.4, sd: 18.0 },
    { label: "26", R: 39.135, d: 5.0, sd: 17.8, medium: 14 },
    { label: "27", R: 175.4979, d: 0.3, sd: 17.6 },
    { label: "28", R: 50.7172, d: 1.5, sd: 17.3, medium: 15 },
    { label: "29", R: 24.1826, d: 8.5, sd: 17.0, medium: 16 },
    { label: "30", R: -112.0366, sd: 16.6 },
    {
      label: "31A",
      R: -450.0,
      d: 1.3,
      sd: 14.2,
      medium: 17,
      // A8 is negative in the application's PCT publication (WO 2017/134929 A1, Table 2); the US print drops the sign (see sourceErrata).
      asphere: { K: 0, A4: 1.06533e-6, A6: -4.12307e-9, A8: -2.76793e-11, A10: 7.79734e-14 },
    },
    {
      label: "32A",
      R: 25.8438,
      sd: 14.0,
      asphere: { K: 0, A4: -6.11153e-6, A6: -7.64389e-9, A8: -6.19757e-11, A10: 9.35929e-14 },
    },
    {
      label: "33A",
      R: 38.0555,
      d: 6.3,
      sd: 16.0,
      medium: 18,
      asphere: { K: 0, A4: -6.31905e-7, A6: 2.79472e-9, A8: -6.29142e-12, A10: 0 },
    },
    { label: "34", R: -67.323, d: 1.4, sd: 15.8, medium: 19 },
    { label: "35", R: -296.9887, d: 5.1373, sd: 15.5 },
    { label: "36", R: 157.7712, d: 7.1138, sd: 15.3, medium: 20 },
    { label: "37", R: -27.3324, d: 1.3, sd: 15.0, medium: 21 },
    { label: "38", R: -41.3523, d: 0.4, sd: 14.7 },
    { label: "39", R: -73.0, d: 1.4, sd: 14.4, medium: 22 },
    { label: "40", R: 213.516, d: 6.5499, sd: 14.1 },
    { label: "41", R: -27.3634, d: 1.3, sd: 13.8, medium: 23 },
    { label: "42", R: -64.4511, d: 30.6083, sd: 13.5 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 72.1013, published: true, label: "Wide" },
      { focalLengthMm: 117.9861, published: true, label: "Intermediate" },
      { focalLengthMm: 193.9863, published: true, label: "Tele" },
    ],
    step: 0.002,
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.041 mm of paraxial focus across the modeled zoom stations.",
  },

  focus: {
    closeFocusM: 0.96,
    description:
      "Dual floating internal focus in the patent: G1R moves toward the object and G5 moves toward the image plane from infinity to close focus. Close-focus spacings are not tabulated in the patent, so this data file models the published infinity-focus zoom positions only.",
  },

  gaps: {
    "10": {
      label: "d10: G1R-G2",
      values: [
        [2.6917, 2.6917],
        [23.0471, 23.0471],
        [33.5863, 33.5863],
      ],
    },
    "17": {
      label: "d17: G2-G3",
      values: [
        [26.367, 26.367],
        [18.3886, 18.3886],
        [2.0, 2.0],
      ],
    },
    "22": {
      label: "d22: G3-STO",
      values: [
        [15.2719, 15.2719],
        [2.895, 2.895],
        [8.7441, 8.7441],
      ],
    },
    "30": {
      label: "d30: G4-G5",
      values: [
        [3.8848, 3.8848],
        [2.8892, 2.8892],
        [2.9631, 2.9631],
      ],
    },
    "32A": {
      label: "d32: G5-G6",
      values: [
        [7.7507, 7.7507],
        [8.7463, 8.7463],
        [8.6725, 8.6725],
      ],
    },
  },

  aperture: { nominalFNumber: 2.8823, fStops: [2.8823, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 11 },

  groups: [
    { text: "G1F", fromSurface: "1", toSurface: "6" },
    { text: "G1R / Focus 1", fromSurface: "7", toSurface: "10" },
    { text: "G2 / Variator", fromSurface: "11", toSurface: "17" },
    { text: "G3 / Compensator", fromSurface: "18", toSurface: "22" },
    { text: "G4", fromSurface: "24A", toSurface: "30" },
    { text: "G5 / Focus 2", fromSurface: "31A", toSurface: "32A" },
    { text: "G6 / OSS + Relay", fromSurface: "33A", toSurface: "42" },
  ],
  doublets: [
    { text: "D1", fromSurface: "13", toSurface: "15" },
    { text: "D2", fromSurface: "20", toSurface: "22" },
    { text: "D3", fromSurface: "28", toSurface: "30" },
    { text: "D4 / OSS", fromSurface: "33A", toSurface: "35" },
    { text: "D5", fromSurface: "36", toSurface: "38" },
  ],

  layout: { scFill: 0.55, yScFill: 0.82 },

  // L1R1 and L1R2 meet at the rim in FIG. 1: 0.03 mm of the 0.75 mm gap between surfaces 8 and 9 is left at 28.3 mm.
  checks: { gapSagFrac: 0.97 },
} satisfies LensDataV2Input;

export default LENS_DATA;
