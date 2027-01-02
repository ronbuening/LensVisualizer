import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — Olympus Zuiko Digital ED 12-60mm f/2.8-4.0 SWD         ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 7,583,450 B2, Example 4 (Olympus / Ishii).         ║
 * ║  Four Thirds DSLR standard zoom: positive-negative-positive-positive ║
 * ║  14 marketed elements / 10 groups; five aspherical surfaces.        ║
 * ║  Focus: internal focus by moving G2 while closing the G2 float gap. ║
 * ║                                                                    ║
 * ║  Zoom positions: patent f = 12.33 / 26.62 / 58.81 mm.              ║
 * ║  Zoom + focus variable gaps: D5, D11, D13.                         ║
 * ║  Zoom-only variable gaps: D19, D26 (BF, G4 to cover plate).        ║
 * ║                                                                    ║
 * ║  Independent paraxial trace of the printed prescription reproduces  ║
 * ║  f = 12.33 / 26.62 / 58.81 mm and the Ex. 4 condition table.        ║
 * ║                                                                    ║
 * ║  Cover plate (patent surfaces 27–28: d27 = 4.6000 mm, nd = 1.51633, ║
 * ║  νd = 64.14) is modeled in `rearPlates` (traced, not drawn) with    ║
 * ║  d28 = 1.0586 mm to the image. d26 stores the patent gap to the     ║
 * ║  plate: 29.58052 / 43.73719 / 60.80026 mm.                          ║
 * ║                                                                    ║
 * ║  Semi-diameters are estimated from paraxial marginal/chief-ray      ║
 * ║  heights, front-barrel constraints, and renderer clearance limits.  ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "olympus-zuiko-digital-ed-12-60mm-f28-4-swd",
  maker: "Olympus",
  name: "OLYMPUS ZUIKO DIGITAL ED 12-60mm f/2.8-4.0 SWD",
  subtitle: "US 7,583,450 B2 Example 4 — Olympus / Ishii",

  catalog: {
    lensMounts: ["four-thirds"],
    imageFormat: "four-thirds",
    specs: [
      "12-60mm Four Thirds standard zoom",
      "Patent f = 12.33 / 26.62 / 58.81mm",
      "f/2.8-4.0; 7-blade circular diaphragm",
      "14 elements / 10 groups; 5 aspherical surfaces",
      "1 Super ED + 3 ED + 2 non-ED aspherical elements",
    ],
    elementCount: 14,
    groupCount: 10,
    focalLengthMm: { marketing: [12, 60], design: [12.325535, 58.80729] },
    fNumber: { marketing: 2.8, design: 2.88 },
  },

  source: {
    patentNumber: "US 7,583,450 B2",
    example: { label: "Example 4", id: "4" },
    patentYear: 2009,
    authors: ["Atsujiro Ishii"],
    assignees: ["Olympus Imaging Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.84666,
      vd: 23.78,
      focalLengthMm: -219.94,
      glass: "S-TIH53 (OHARA)",
      apd: false,
      role: "Dense-flint negative component of the front achromat.",
      cemented: "J1",
      dPgF: 0.0165,
      nC: 1.83649,
      nF: 1.8721,
      ng: 1.89419,
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Plano-Convex Positive",
      nd: 1.56384,
      vd: 60.67,
      focalLengthMm: 142.98,
      glass: "S-BAL41 (OHARA, non-recommended)",
      apd: false,
      role: "Crown positive component of the front achromat.",
      cemented: "J1",
      dPgF: -0.0003,
      nC: 1.561,
      nF: 1.57029,
      ng: 1.57532,
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.60311,
      vd: 60.64,
      focalLengthMm: 152.64,
      glass: "S-BSM14 (OHARA)",
      apd: false,
      role: "Front-group positive meniscus; printed r4 is retained after paraxial verification.",
      dPgF: 0.0005,
      nC: 1.60008,
      nF: 1.61002,
      ng: 1.61541,
    },
    {
      id: 4,
      name: "L4r",
      label: "Element 4 resin layer",
      type: "Neg. Meniscus (1× Asph)",
      nd: 1.5194,
      vd: 51.94,
      focalLengthMm: -219.23,
      glass: "Unmatched (UV-cured hybrid asphere resin; patent nd=1.51940)",
      apd: false,
      role: "Thin replicated aspherical resin layer on the front G2 negative meniscus.",
      cemented: "H1",
    },
    {
      id: 5,
      name: "L4g",
      label: "Element 4 glass substrate",
      type: "Negative Meniscus",
      nd: 1.883,
      vd: 40.76,
      focalLengthMm: -17.58,
      glass: "S-LAH58 (OHARA)",
      apd: false,
      role: "High-index substrate under the replicated G2 asphere.",
      cemented: "H1",
      dPgF: -0.0083,
      nC: 1.87656,
      nF: 1.89822,
      ng: 1.9105,
    },
    {
      id: 6,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.497,
      vd: 81.54,
      focalLengthMm: -20.88,
      glass: "S-FPL51 (OHARA)",
      apd: "inferred",
      apdNote: "ED fluorophosphate; dPgF ≈ +0.0319 from catalog line indices.",
      role: "Strong negative ED element in the variator/focus group.",
      cemented: "J2",
      dPgF: 0.0319,
      nC: 1.49514,
      nF: 1.50123,
      ng: 1.50451,
    },
    {
      id: 7,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.64769,
      vd: 33.79,
      focalLengthMm: 18.81,
      glass: "S-TIM22 (OHARA, non-recommended)",
      apd: false,
      role: "Short-flint positive partner cemented to the G2 ED negative.",
      cemented: "J2",
      dPgF: 0.0075,
      nC: 1.6421,
      nF: 1.66126,
      ng: 1.67265,
    },
    {
      id: 8,
      name: "L7",
      label: "Element 7",
      type: "Neg. Meniscus (2× Asph)",
      nd: 1.693,
      vd: 53.14,
      focalLengthMm: -57.17,
      glass: "M-LAC130 / P-LAK35 class (moldable LAK; soft match)",
      apd: false,
      role: "Rear negative meniscus of G2; double-sided asphere for wide-end distortion and astigmatism control.",
    },
    {
      id: 9,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.58913,
      vd: 61.14,
      focalLengthMm: 62.99,
      glass: "S-BAL35 (OHARA)",
      apd: false,
      role: "Leading positive of the stop group.",
      dPgF: 0.0001,
      nC: 1.58619,
      nF: 1.59582,
      ng: 1.60103,
    },
    {
      id: 10,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.54814,
      vd: 45.79,
      focalLengthMm: 28.11,
      glass: "S-TIL1 (OHARA)",
      apd: false,
      role: "Positive element in the G3 chromatic-correction doublet.",
      cemented: "J3",
      dPgF: 0.0021,
      nC: 1.54457,
      nF: 1.55654,
      ng: 1.56335,
    },
    {
      id: 11,
      name: "L10",
      label: "Element 10",
      type: "Biconcave Negative",
      nd: 1.804,
      vd: 46.57,
      focalLengthMm: -20.83,
      glass: "S-LAH65V (OHARA)",
      apd: false,
      role: "Dense lanthanum flint negative partner in G3.",
      cemented: "J3",
      dPgF: -0.0087,
      nC: 1.79882,
      nF: 1.81608,
      ng: 1.82569,
    },
    {
      id: 12,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive (2× Asph, ED)",
      nd: 1.4965,
      vd: 81.53,
      focalLengthMm: 34.57,
      glass: "MP-FCD1-M20 / FCD1 class (HOYA moldable ED; soft match)",
      apd: "inferred",
      apdNote: "Moldable ED-class asphere; catalog match is close but not exact to stored nd.",
      role: "Aspherical ED positive in G4 for chromatic and coma/astigmatism control.",
      dPgF: 0.031,
    },
    {
      id: 13,
      name: "L12",
      label: "Element 12",
      type: "Biconvex Positive",
      nd: 1.43875,
      vd: 94.93,
      focalLengthMm: 77.23,
      glass: "S-FPL53 (OHARA)",
      apd: "inferred",
      apdNote: "Super ED fluorophosphate; dPgF ≈ +0.0505 from catalog line indices.",
      role: "Super ED secondary-spectrum corrector in G4.",
      dPgF: 0.0505,
      nC: 1.43733,
      nF: 1.44195,
      ng: 1.44442,
    },
    {
      id: 14,
      name: "L13",
      label: "Element 13",
      type: "Biconcave Negative",
      nd: 1.883,
      vd: 40.76,
      focalLengthMm: -19.81,
      glass: "S-LAH58 (OHARA)",
      apd: false,
      role: "High-index negative component of the rear G4 cemented corrector.",
      cemented: "J4",
      dPgF: -0.0083,
      nC: 1.87656,
      nF: 1.89822,
      ng: 1.9105,
    },
    {
      id: 15,
      name: "L14",
      label: "Element 14",
      type: "Biconvex Positive (ED)",
      nd: 1.497,
      vd: 81.54,
      focalLengthMm: 24.83,
      glass: "S-FPL51 (OHARA)",
      apd: "inferred",
      apdNote: "ED fluorophosphate; dPgF ≈ +0.0319 from catalog line indices.",
      role: "Rear ED positive component of the G4 cemented corrector.",
      cemented: "J4",
      dPgF: 0.0319,
      nC: 1.49514,
      nF: 1.50123,
      ng: 1.50451,
    },
  ],

  surfaces: [
    { label: "1", R: 144.2266, d: 2.55, sd: 35.0, medium: 1 },
    { label: "2", R: 80.6172, d: 6.2616, sd: 30.0, medium: 2 },
    { label: "3", R: "flat", d: 0.1, sd: 30.0 },
    { label: "4", R: 52.305, d: 5.2077, sd: 26.2, medium: 3 },
    { label: "5", R: 116.6412, sd: 26.2 },
    {
      label: "6A",
      R: 113.5593,
      d: 0.088,
      sd: 15.4,
      medium: 4,
      asphere: { K: 34.8871, A4: 3.0812e-5, A6: -9.6291e-8, A8: 1.8012e-10, A10: -2.2992e-13, A12: -1.4937e-16 },
    },
    { label: "7", R: 56.842, d: 1.5, sd: 15.4, medium: 5 },
    { label: "8", R: 12.042, d: 8.7845, sd: 10.0 },
    { label: "9", R: -23.676, d: 1.2, sd: 10.2, medium: 6 },
    { label: "10", R: 18.7895, d: 6.6093, sd: 11.4, medium: 7 },
    { label: "11", R: -29.8761, sd: 11.4 },
    {
      label: "12A",
      R: -23.7859,
      d: 1.3635,
      sd: 11.4,
      medium: 8,
      asphere: { K: 0.0251, A4: -3.4769e-5, A6: 6.1141e-7, A8: -3.8025e-9, A10: 1.04e-11, A12: 0 },
    },
    {
      label: "13A",
      R: -60.9085,
      sd: 11.4,
      asphere: { K: -18.7766, A4: -4.3652e-5, A6: 5.5882e-7, A8: -3.6933e-9, A10: 9.8343e-12, A12: 0 },
    },
    { label: "STO", R: "flat", d: 1.7 },
    { label: "15", R: 50.0908, d: 2.2951, sd: 9.8, medium: 9 },
    { label: "16", R: -140.7841, d: 0.15, sd: 10.0 },
    { label: "17", R: 22.828, d: 4.6397, sd: 10.0, medium: 10 },
    { label: "18", R: -44.0128, d: 1.0008, sd: 10.2, medium: 11 },
    { label: "19", R: 27.3163, sd: 10.3 },
    {
      label: "20A",
      R: 24.8862,
      d: 6.5073,
      sd: 12.6,
      medium: 12,
      asphere: { K: 0, A4: -1.2143e-5, A6: -7.3098e-9, A8: 2.7747e-10, A10: -3.6706e-12, A12: 0 },
    },
    {
      label: "21A",
      R: -50.5293,
      d: 0.15,
      sd: 13.2,
      asphere: { K: 0, A4: 2.0138e-5, A6: -3.6119e-8, A8: 3.7265e-10, A10: -3.9715e-12, A12: 0 },
    },
    { label: "22", R: 135.3961, d: 3.7881, sd: 13.4, medium: 13 },
    { label: "23", R: -44.8085, d: 0.15, sd: 13.4 },
    { label: "24", R: -180.8473, d: 1.234, sd: 13.6, medium: 14 },
    { label: "25", R: 19.4304, d: 11.2743, sd: 13.6, medium: 15 },
    { label: "26", R: -27.2992, sd: 14.6 }, // d26 var — gap to the cover plate
  ],

  zoom: {
    // (moved from publishedStations) The close-focus row is source-tabulated.
    stations: [
      { focalLengthMm: 12.325535, nominalFNumber: 2.88, label: "12mm", published: true, publishedFocus: [1] },
      { focalLengthMm: 26.620635, nominalFNumber: 3.5, published: true, publishedFocus: [1] },
      { focalLengthMm: 58.80729, nominalFNumber: 4.08, label: "60mm", published: true, publishedFocus: [1] },
    ],
    step: 0.004,
  },

  focus: {
    closeFocusM: 0.25,
    description:
      "Internal focusing by translating the negative second group while reducing the internal G2 front/rear-unit gap.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 250,
        distanceReference: "image-plane",
        source:
          "US 7,583,450 B2, Example 4, variable spacings (PDF p. 22, printed col. 15), OD = 250 mm; PDF p. 19 defines OD as measured from the image plane. wide: D5 G1-G2=0.59917, D11 G2 float=0.77704, D19 G3-G4=8.09555, BF=29.58052, D13 G2-STO=26.7452 mm.",
      },
      {
        zoomStation: 1,
        keyframe: 1,
        objectDistanceMm: 250,
        distanceReference: "image-plane",
        source:
          "US 7,583,450 B2, Example 4, variable spacings (PDF p. 22, printed col. 15), OD = 250 mm; PDF p. 19 defines OD as measured from the image plane. standard: D5 G1-G2=19.79172, D11 G2 float=0.77704, D19 G3-G4=3.06658, BF=43.73719, D13 G2-STO=13.25433 mm.",
      },
      {
        zoomStation: 2,
        keyframe: 1,
        objectDistanceMm: 250,
        distanceReference: "image-plane",
        source:
          "US 7,583,450 B2, Example 4, variable spacings (PDF p. 22, printed col. 15), OD = 250 mm; PDF p. 19 defines OD as measured from the image plane. tele: D5 G1-G2=40.54294, D11 G2 float=0.77704, D19 G3-G4=0.8, BF=60.80026, D13 G2-STO=7.42963 mm.",
      },
    ],
  },

  gaps: {
    "5": {
      label: "D5 G1-G2",
      values: [
        [0.84223, 0.59917],
        [20.86435, 19.79172],
        [43.41045, 40.54294],
      ],
    },
    "11": {
      label: "D11 G2 float",
      values: [
        [3.1884, 0.77704],
        [3.1884, 0.77704],
        [3.1884, 0.77704],
      ],
    },
    "13A": {
      label: "D13 G2-STO",
      values: [
        [24.08524, 26.7452],
        [9.77242, 13.25433],
        [2.15164, 7.42963],
      ],
    },
    "19": {
      label: "D19 G3-G4",
      values: [
        [8.09555, 8.09555],
        [3.06658, 3.06658],
        [0.8, 0.8],
      ],
    },
    "26": {
      label: "BF",
      values: [
        [29.58052, 29.58052],
        [43.73719, 43.73719],
        [60.80026, 60.80026],
      ],
    },
  },

  aperture: { fStops: [2.8, 3.5, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 7, bladeRoundedness: 1 },

  /* ── Cover plate (patent surfaces 27–28): traced, not drawn ── */
  rearPlates: [
    {
      thicknessMm: 4.6,
      nd: 1.51633,
      vd: 64.14,
      glass: "S-BSL7",
      gapAfterMm: 1.0586,
      source: "US 7,583,450 B2, Example 4 surfaces 27–28",
      identity: {
        role: "coverGlass",
        owner: "camera",
        basis: "stated",
        evidence: "The patent identifies C as a plane-parallel plate for the cover glass and the like.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "G1 +", fromSurface: "1", toSurface: "5" },
    { text: "G2 - / IF", fromSurface: "6A", toSurface: "13A" },
    { text: "G3 +", fromSurface: "15", toSurface: "19" },
    { text: "G4 +", fromSurface: "20A", toSurface: "26" },
  ],
  doublets: [
    { text: "J1", fromSurface: "1", toSurface: "3" },
    { text: "H1", fromSurface: "6A", toSurface: "8" },
    { text: "J2", fromSurface: "9", toSurface: "11" },
    { text: "J3", fromSurface: "17", toSurface: "19" },
    { text: "J4", fromSurface: "24", toSurface: "26" },
  ],

  layout: { scFill: 0.72, yScFill: 0.82 },
} satisfies LensDataV2Input;

export default LENS_DATA;
