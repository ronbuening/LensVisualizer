import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * LENS DATA — NIKON AF-S DX NIKKOR 16-80mm f/2.8-4 E ED VR
 *
 * Source: US 2018/0252903 A1, Example 1 (ZL1), Satoshi Yamaguchi / Nikon Corporation.
 * Patent prescription retained at scale s = 1; design focal lengths are not forced to the marketed 16–80 mm labels.
 * Physical design: 17 lenses / 13 construction groups; five moving zoom groups with + / − / + / − / + power.
 * Model representation: physical L21 is a bonded resin-on-glass hybrid and therefore uses two material entries
 * (L21r resin + L21 substrate). `elementCount` remains the patent/manufacturer physical count of 17.
 *
 * Focus status: PUBLISHED. D5 and D14 carry the Table 3 infinity/short-distance pairs at W/M/T;
 * D22, D27, and BF are zoom-only. G2 moves objectward for close focus; no internal reconstruction is used.
 *
 * Aspheres: patent surfaces 6, 23, and 32. The patent equation uses sqrt(1 - Kpat*h^2/R^2), so
 * LensVisualizer K = Kpat - 1. All three published Kpat = 1 values therefore map to K = 0.
 * A14 = 0 entries below are schema-required zero padding; the patent publishes coefficients only through A12.
 *
 * Aperture: the source publishes the stop station and FNO but not physical diaphragm diameter. `nominalFNumber`
 * uses the patent design FNO values; the stop radius is derived from the design f-number at each zoom station.
 * Matching those FNO targets is calibration, not independent verification of an unpublished diaphragm diameter.
 *
 * Semi-diameters are inferred, not published. The 2026-09-26 Fig. 1 audit enlarged
 * S1/S2/S3 to 28.0/26.7/26.7 mm and the L21 hybrid S6A/S7/S8 to 14.0/14.0/10.5 mm.
 * The front optical rims remain inside the figure's mechanical outline. Other
 * apertures retain the initial ray-envelope estimates; S25 remains 8.9 mm for
 * shared-gap clearance. Surface, image-circle, field, and render-trim audits pass.
 *
 * Glass annotations name coordinate-compatible supplier-neutral catalog curves;
 * they do not identify production melts. The bonded resin and L41 remain unmatched.
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-af-s-dx-nikkor-16-80mm-f28-4-e-ed-vr",
  maker: "Nikon",
  name: "NIKON AF-S DX NIKKOR 16-80mm f/2.8-4 E ED VR",
  subtitle: "US 2018/0252903 A1 Example 1 — production match, not maker-confirmed",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "aps-c",
    specs: [
      "17 ELEMENTS / 13 GROUPS",
      "16.49–77.79 mm PATENT DESIGN",
      "FNO 2.72–4.16 PATENT DESIGN",
      "3 ASPHERICAL SURFACES",
      "G2 INTERNAL FOCUS / G4A VR",
    ],
    elementCount: 17,
    groupCount: 13,
    focalLengthMm: { marketing: [16, 80], design: [16.491536, 77.792159] },
    // The scalar aperture metadata records the wide-end maximum; zoom endpoints are in nominalFNumber.
    fNumber: { marketing: 2.8, design: 2.72 },
  },

  source: {
    patentNumber: "US 2018/0252903 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2018,
    authors: ["Satoshi Yamaguchi"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "L11",
      type: "Negative Meniscus",
      nd: 1.84666,
      vd: 23.8,
      indexReference: "d",
      focalLengthMm: -131.233036,
      glass: "J-SF03 (supplier-neutral catalog proxy)",
      role: "G1 front negative component of the cemented L11+L12 pair.",
      diagramLabel: "L11",
      cemented: "D1",
    },
    {
      id: 2,
      name: "L12",
      label: "L12",
      type: "Positive Meniscus",
      nd: 1.59319,
      vd: 67.9,
      indexReference: "d",
      focalLengthMm: 107.357663,
      glass: "J-PSKH1 (supplier-neutral catalog proxy)",
      apd: "inferred",
      apdNote:
        "ED-class inference from the coordinate-compatible J-PSKH1 curve (catalog dPgF approximately +0.0144); not patent-measured partial dispersion or proof of production glass identity.",
      role: "G1 positive component of the cemented L11+L12 pair.",
      diagramLabel: "L12",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L13",
      label: "L13",
      type: "Positive Meniscus",
      nd: 1.816,
      vd: 46.6,
      indexReference: "d",
      focalLengthMm: 99.490395,
      glass: "J-LASF09A (supplier-neutral catalog proxy)",
      role: "G1 rear positive meniscus.",
      diagramLabel: "L13",
    },
    {
      id: 4,
      name: "L21r",
      label: "L21 Bonded Resin Layer",
      type: "Bonded Aspherical Resin Layer",
      nd: 1.56093,
      vd: 36.6,
      indexReference: "d",
      focalLengthMm: -404.776956,
      glass: "Unmatched bonded aspherical resin (patent medium; no published dispersion coefficients)",
      role: "Thin object-side aspherical resin layer of physical lens L21.",
      diagramLabel: "L21r",
      cemented: "H1",
    },
    {
      id: 5,
      name: "L21",
      label: "L21 Glass Substrate",
      type: "Negative Meniscus Substrate",
      nd: 1.816,
      vd: 46.6,
      indexReference: "d",
      focalLengthMm: -20.004218,
      glass: "J-LASF09A (supplier-neutral catalog proxy)",
      role: "Glass substrate of physical lens L21; combined resin+glass L21 power is verified separately.",
      diagramLabel: "L21",
      cemented: "H1",
    },
    {
      id: 6,
      name: "L22",
      label: "L22",
      type: "Biconcave Negative",
      nd: 1.816,
      vd: 46.6,
      indexReference: "d",
      focalLengthMm: -19.821077,
      glass: "J-LASF09A (supplier-neutral catalog proxy)",
      role: "G2 negative element.",
      diagramLabel: "L22",
    },
    {
      id: 7,
      name: "L23",
      label: "L23",
      type: "Biconvex Positive",
      nd: 1.84666,
      vd: 23.8,
      indexReference: "d",
      focalLengthMm: 19.883388,
      glass: "J-SF03 (supplier-neutral catalog proxy)",
      role: "G2 positive element.",
      diagramLabel: "L23",
    },
    {
      id: 8,
      name: "L24",
      label: "L24",
      type: "Negative Meniscus",
      nd: 1.883,
      vd: 40.7,
      indexReference: "d",
      focalLengthMm: -42.822362,
      glass: "J-LASF08A (supplier-neutral catalog proxy)",
      role: "G2 rear negative meniscus.",
      diagramLabel: "L24",
    },
    {
      id: 9,
      name: "L31",
      label: "L31",
      type: "Biconvex Positive",
      nd: 1.54814,
      vd: 45.8,
      indexReference: "d",
      focalLengthMm: 48.13013,
      glass: "LLF1 (supplier-neutral catalog proxy)",
      role: "G3 front positive element.",
      diagramLabel: "L31",
    },
    {
      id: 10,
      name: "L32",
      label: "L32",
      type: "Biconvex Positive",
      nd: 1.51742,
      vd: 52.2,
      indexReference: "d",
      focalLengthMm: 32.307433,
      glass: "J-KF6 (supplier-neutral catalog proxy)",
      role: "G3 positive component of the cemented L32+L33 pair.",
      diagramLabel: "L32",
      cemented: "D2",
    },
    {
      id: 11,
      name: "L33",
      label: "L33",
      type: "Negative Meniscus",
      nd: 1.902,
      vd: 25.3,
      indexReference: "d",
      focalLengthMm: -31.94068,
      glass: "J-LASFH24 (supplier-neutral catalog proxy)",
      role: "G3 negative component of the cemented L32+L33 pair.",
      diagramLabel: "L33",
      cemented: "D2",
    },
    {
      id: 12,
      name: "L34",
      label: "L34",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.6,
      indexReference: "d",
      focalLengthMm: 48.057591,
      glass: "J-FKH1 (supplier-neutral catalog proxy)",
      apd: "inferred",
      apdNote:
        "ED-class inference from the coordinate-compatible J-FKH1 curve (catalog dPgF approximately +0.0337); not patent-measured partial dispersion or proof of production glass identity.",
      role: "G3 rear positive element.",
      diagramLabel: "L34",
    },
    {
      id: 13,
      name: "L41",
      label: "L41",
      type: "Biconcave Negative (1× Asph)",
      nd: 1.7905,
      vd: 45.0,
      indexReference: "d",
      focalLengthMm: -23.077592,
      glass: "Unmatched (nd=1.79050, vd=45.0; glass-molded asphere)",
      role: "G4A negative element; G4A is the transverse vibration-isolation unit.",
      diagramLabel: "L41",
      cemented: "D3",
    },
    {
      id: 14,
      name: "L42",
      label: "L42",
      type: "Positive Meniscus",
      nd: 1.902,
      vd: 25.3,
      indexReference: "d",
      focalLengthMm: 36.085407,
      glass: "J-LASFH24 (supplier-neutral catalog proxy)",
      role: "G4A positive component cemented to L41.",
      diagramLabel: "L42",
      cemented: "D3",
    },
    {
      id: 15,
      name: "L43",
      label: "L43",
      type: "Negative Meniscus",
      nd: 1.816,
      vd: 46.6,
      indexReference: "d",
      focalLengthMm: -82.216286,
      glass: "J-LASF09A (supplier-neutral catalog proxy)",
      role: "G4B negative meniscus.",
      diagramLabel: "L43",
    },
    {
      id: 16,
      name: "L51",
      label: "L51",
      type: "Plano-Convex Positive",
      nd: 1.49782,
      vd: 82.6,
      indexReference: "d",
      focalLengthMm: 42.177293,
      glass: "J-FKH1 (supplier-neutral catalog proxy)",
      apd: "inferred",
      apdNote:
        "ED-class inference from the coordinate-compatible J-FKH1 curve (catalog dPgF approximately +0.0337); not patent-measured partial dispersion or proof of production glass identity.",
      role: "G5 front positive element.",
      diagramLabel: "L51",
    },
    {
      id: 17,
      name: "L52",
      label: "L52",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.6,
      indexReference: "d",
      focalLengthMm: 32.160911,
      glass: "J-FKH1 (supplier-neutral catalog proxy)",
      apd: "inferred",
      apdNote:
        "ED-class inference from the coordinate-compatible J-FKH1 curve (catalog dPgF approximately +0.0337); not patent-measured partial dispersion or proof of production glass identity.",
      role: "G5 positive component of the cemented L52+L53 pair.",
      diagramLabel: "L52",
      cemented: "D4",
    },
    {
      id: 18,
      name: "L53",
      label: "L53",
      type: "Negative Meniscus (1× Asph)",
      nd: 1.88202,
      vd: 37.2,
      indexReference: "d",
      focalLengthMm: -36.327672,
      glass: "M-TAFD307 (supplier-neutral catalog proxy)",
      role: "G5 rear negative element with image-side glass-molded asphere.",
      diagramLabel: "L53",
      cemented: "D4",
    },
  ],

  surfaces: [
    { label: "1", R: 142.08408, d: 1.8, sd: 28, medium: 1 },
    { label: "2", R: 61.989, d: 6.8, sd: 26.7, medium: 2 },
    { label: "3", R: 2234.55748, d: 0.1, sd: 26.7 },
    { label: "4", R: 54.61907, d: 4.4, sd: 21.1, medium: 3 },
    { label: "5", R: 160.87634, sd: 20.6 },
    {
      label: "6A",
      R: 111.35036,
      d: 0.2,
      sd: 14,
      medium: 4,
      asphere: {
        K: 0,
        A4: 1.91866e-5,
        A6: -3.07743e-8,
        A8: -1.44905e-10,
        A10: 1.15106e-12,
        A12: -1.9869e-15,
        A14: 0,
      },
    },
    { label: "7", R: 74.66256, d: 1.2, sd: 14, medium: 5 },
    // Fig. 1 substrate rear land; the bonded front and interface retain 14 mm support.
    { label: "8", R: 13.29818, d: 6.45, sd: 10.5, rimExtensionSd: 14 },
    { label: "9", R: -26.94042, d: 1, sd: 8.4, medium: 6 },
    { label: "10", R: 41.14663, d: 0.8, sd: 8.4 },
    { label: "11", R: 38.15106, d: 4.5, sd: 8.6, medium: 7 },
    { label: "12", R: -28.49989, d: 0.5, sd: 8.6 },
    { label: "13", R: -21.99346, d: 1, sd: 8.5, medium: 8 },
    { label: "14", R: -53.69291, sd: 8.6 },
    { label: "STO", R: "flat", d: 1.6 },
    { label: "16", R: 237.4024, d: 3.5, sd: 9.2, medium: 9 },
    { label: "17", R: -29.52544, d: 0.15, sd: 9.6 },
    { label: "18", R: 41.68613, d: 4.2, sd: 9.8, medium: 10 },
    { label: "19", R: -26.949, d: 1.1, sd: 9.7, medium: 11 },
    { label: "20", R: -425.16586, d: 0.1, sd: 9.9 },
    { label: "21", R: 37.61777, d: 2.85, sd: 10, medium: 12 },
    { label: "22", R: -64.06628, sd: 9.9 },
    {
      label: "23A",
      R: -69.82119,
      d: 0.8,
      sd: 9.6,
      medium: 13,
      asphere: {
        K: 0,
        A4: 3.75789e-6,
        A6: -1.80254e-8,
        A8: 0,
        A10: 0,
        A12: 0,
        A14: 0,
      },
    },
    { label: "24", R: 24.8201, d: 2, sd: 9.7, medium: 14 },
    { label: "25", R: 100.53108, d: 2.55, sd: 8.9 },
    { label: "26", R: -22.07831, d: 1, sd: 9.8, medium: 15 },
    { label: "27", R: -33.57787, sd: 10.3 },
    { label: "28", R: "flat", d: 4.6, sd: 12.7, medium: 16 },
    { label: "29", R: -20.9967, d: 0.1, sd: 12.9 },
    { label: "30", R: 71.45078, d: 6.1, sd: 12.4, medium: 17 },
    { label: "31", R: -20.0484, d: 1.2, sd: 12.1, medium: 18 },
    {
      label: "32A",
      R: -55.06437,
      sd: 12.3,
      asphere: {
        K: 0,
        A4: 7.4636e-6,
        A6: 8.05331e-9,
        A8: -4.65179e-11,
        A10: 2.16314e-13,
        A12: 0,
        A14: 0,
      },
    },
  ],

  zoom: {
    // (moved from publishedStations) The close-focus row is source-tabulated.
    stations: [
      { focalLengthMm: 16.49, nominalFNumber: 2.72, label: "Wide", published: true, publishedFocus: [1] },
      { focalLengthMm: 35, nominalFNumber: 3.38, published: true, publishedFocus: [1] },
      { focalLengthMm: 77.79, nominalFNumber: 4.16, label: "Tele", published: true, publishedFocus: [1] },
    ],
  },
  sensorStack: {
    source: "airEquivalent",
    note: "The source expresses back focus as an air-equivalent distance. The model has no separate sensor plate.",
  },

  focus: {
    closeFocusM: 0.350001,
    description:
      "PUBLISHED: G2 translates objectward between the patent Table 3 infinity and short-distance states; W/M/T endpoints preserve source D5/D14 pairs while D22, D27, and BF are zoom-only.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 219.63,
        distanceReference: "first-surface",
        source:
          "US 2018/0252903 A1, Example 1, PDF p. 35, Table 3, Variable distance data, Short distance W / M / T columns, D0 row: D0 = 219.63 mm to the first surface; D5=0.885, D14=20.061, D22=1.434, D27=9.397, BF=37.994 mm.",
      },
      {
        zoomStation: 1,
        keyframe: 1,
        objectDistanceMm: 203.82,
        distanceReference: "first-surface",
        source:
          "US 2018/0252903 A1, Example 1, PDF p. 35, Table 3, Variable distance data, Short distance W / M / T columns, D0 row: D0 = 203.82 mm to the first surface; D5=15.776, D14=9.596, D22=6.306, D27=4.525, BF=49.378 mm.",
      },
      {
        zoomStation: 2,
        keyframe: 1,
        objectDistanceMm: 178.43,
        distanceReference: "first-surface",
        source:
          "US 2018/0252903 A1, Example 1, PDF p. 35, Table 3, Variable distance data, Short distance W / M / T columns, D0 row: D0 = 178.43 mm to the first surface; D5=31.579, D14=5.033, D22=9.411, D27=1.420, BF=63.528 mm.",
      },
    ],
  },

  gaps: {
    "5": {
      label: "D5",
      values: [
        [2.1, 0.885],
        [17.73, 15.776],
        [35.502, 31.579],
      ],
    },
    "14": {
      label: "D14",
      values: [
        [18.846, 20.061],
        [7.642, 9.596],
        [1.11, 5.033],
      ],
    },
    "22": {
      label: "D22",
      values: [
        [1.434, 1.434],
        [6.306, 6.306],
        [9.411, 9.411],
      ],
    },
    "27": {
      label: "D27",
      values: [
        [9.397, 9.397],
        [4.525, 4.525],
        [1.42, 1.42],
      ],
    },
    "32A": {
      label: "BF",
      values: [
        [37.994, 37.994],
        [49.378, 49.378],
        [63.528, 63.528],
      ],
    },
  },

  aperture: { fStops: [2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  groups: [
    { text: "G1 (+)", fromSurface: "1", toSurface: "5" },
    { text: "G2 (−)", fromSurface: "6A", toSurface: "14" },
    { text: "G3 (+)", fromSurface: "STO", toSurface: "22" },
    { text: "G4 (−)", fromSurface: "23A", toSurface: "27" },
    { text: "G5 (+)", fromSurface: "28", toSurface: "32A" },
  ],
  doublets: [
    { text: "D1", fromSurface: "1", toSurface: "3" },
    { text: "H21", fromSurface: "6A", toSurface: "8" },
    { text: "D2", fromSurface: "18", toSurface: "20" },
    { text: "D3", fromSurface: "23A", toSurface: "25" },
    { text: "D4", fromSurface: "30", toSurface: "32A" },
  ],

  layout: { yScFill: 0.38 },
} satisfies LensDataV2Input;

export default LENS_DATA;
