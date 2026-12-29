import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * CANON EF 200-400mm f/4 L IS USM EXTENDER 1.4× — US 2013/0308041 A1, Numerical Example 1.
 * Complete optical configuration: built-in extender REMOVED.
 * Selected numerical prescription: 24 elements / 19 air-separated groups. Canon's production rear filter
 * is not present or dimensioned in this source table; no published source plate is removed. Zoom positions
 * are the patent design focal lengths; marketed focal lengths and apertures are kept in separate metadata fields.
 *
 * Focus: infinity only, the one focus state the patent publishes. L1 is identified as the focusing unit, but
 * no close-focus spacing table is published. Canon's 2.0 m MFD is recorded as product information only; focus
 * travel is not modeled.
 * Zoom-only variable gaps: d8, d18, d25. Each var pair keeps infinity/close values identical at a given zoom
 * position.
 *
 * Stop: source surface 30 (SP/STO), in the fixed fourth unit. The generic effective-diameter column
 * prints 39.75 mm at this row; it does not supply a station-by-station physical iris schedule.
 * The existing derived/fixed-iris model is preserved: its runtime radius is 19.365397 mm, giving the
 * current paraxial f/4.12005 / f/4.11995 convention. The 19.87226 / 19.87491 mm stop heights reached
 * by nominal f/4.12 collimated input rays are source-envelope diagnostics, not the current runtime iris.
 * Semi-diameters remain one-half the source effective diameters on every refracting surface. Native
 * Fig. 1 resolves outer shoulders at S4/S11/S14; rimExtensionSd=48.875/23.675/20.32 preserves their caps.
 * No R/d, clear cap, stop authority or focus/zoom control is changed by this review. The two source zoom
 * endpoints pass the aperture check; 49/65 interpolated zoom positions are iris-limited by more than 3%
 * (worst about f/4.434 versus nominal f/4.120). No intermediate source cam is supplied.
 *
 * No scaling is applied. All surfaces are spherical; no asphere or conic conversion is applicable.
 * Glass source: the patent publishes nd/νd only and is vendor-silent. Glass strings therefore use coordinate
 * classes as qualified spectral proxies rather than claimed melts. CaF2 is also a spectral proxy; Canon's one-fluorite
 * production specification and the matching coordinate support correlation, not proof of historical chemistry.
 * nC/nF/ng/dPgF are not authored because the selected patent does not publish them and vendor identity is
 * generally not unique.
 *
 * Source corrections preserved: surface 38 is R=+174.462 after rendered-page inspection. For comparison with the
 * patent's EXT IN state, raw d56=68.46 mm conflicts with the patent-defined BF summary 68.49 mm; both values remain
 * documented in the companion analysis.
 * Manufacturer identity/spec sources: Canon Camera Museum and Canon U.S.A. support pages.
 */

const LENS_DATA = {
  schema: 2,
  key: "canon-ef-200400-f4l-is-usm-extender-14x",
  maker: "Canon",
  name: "CANON EF 200-400mm f/4 L IS USM EXTENDER 1.4×",
  subtitle: "US 2013/0308041 A1 — Numerical Example 1 — EXT OUT",
  visible: true,

  catalog: {
    lensMounts: ["canon-ef"],
    imageFormat: "135-full-frame",
    specs: [
      "24 ELEMENTS / 19 GROUPS (PATENT; FILTER NOT TABULATED)",
      "200–400mm f/4 MARKETED",
      "205.00–389.99 mm / f/4.12 PATENT DESIGN",
      "BUILT-IN 1.4× EXTENDER OUT",
    ],
    elementCount: 24,
    groupCount: 19,
    opticalConfiguration: { groupKey: "canon-ef-200400-f4l-is-usm-extender-14x", label: "EXT OUT", order: 0 },
    focalLengthMm: { marketing: [200, 400], design: [205.0, 389.99] },
    fNumber: { marketing: 4.0, design: 4.12 },
  },

  source: {
    patentNumber: "US 2013/0308041 A1",
    example: { label: "Numerical Example 1", id: "1" },
    patentYear: 2013,
    authors: ["Takahiro Hatada"],
    assignees: ["Canon Inc."],
  },

  elements: [
    {
      id: 1,
      name: "E1",
      label: "L1 — E1",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.2,
      focalLengthMm: 480.294753,
      glass: "487702 crown class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Positive front/focus unit; fixed during zoom. Finite-focus motion is not reconstructed.",
    },
    {
      id: 2,
      name: "E2",
      label: "L1 — E2",
      type: "Negative Meniscus",
      nd: 1.80610,
      vd: 33.3,
      focalLengthMm: -276.190735,
      glass: "806333 dense-flint/lanthanum class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Positive front/focus unit; fixed during zoom. Finite-focus motion is not reconstructed.",
    },
    {
      id: 3,
      name: "E3",
      label: "L1 — E3",
      type: "Positive Meniscus",
      nd: 1.43387,
      vd: 95.1,
      focalLengthMm: 304.651025,
      glass: "Fluorite (CaF2 spectral proxy; historical material and supplier unspecified)",
      apd: false,
      role: "Positive front/focus unit; fixed during zoom. Finite-focus motion is not reconstructed.",
    },
    {
      id: 4,
      name: "E4",
      label: "L1 — E4",
      type: "Positive Meniscus",
      nd: 1.49700,
      vd: 81.5,
      focalLengthMm: 278.180469,
      glass: "497816 ED/UD crown class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Positive front/focus unit; fixed during zoom. Finite-focus motion is not reconstructed.",
    },
    {
      id: 5,
      name: "E5",
      label: "L2 — E5",
      type: "Biconvex Positive",
      nd: 1.90366,
      vd: 31.3,
      focalLengthMm: 67.890238,
      glass: "904313 high-index lanthanum-flint class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Negative zooming unit.",
      cemented: "C1",
    },
    {
      id: 6,
      name: "E6",
      label: "L2 — E6",
      type: "Biconcave Negative",
      nd: 1.69680,
      vd: 55.5,
      focalLengthMm: -63.317718,
      glass: "697555 lanthanum-crown class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Negative zooming unit.",
      cemented: "C1",
    },
    {
      id: 7,
      name: "E7",
      label: "L2 — E7",
      type: "Negative Meniscus",
      nd: 1.69680,
      vd: 55.5,
      focalLengthMm: -81.217332,
      glass: "697555 lanthanum-crown class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Negative zooming unit.",
      cemented: "C2",
    },
    {
      id: 8,
      name: "E8",
      label: "L2 — E8",
      type: "Positive Meniscus",
      nd: 1.90366,
      vd: 31.3,
      focalLengthMm: 66.734326,
      glass: "904313 high-index lanthanum-flint class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Negative zooming unit.",
      cemented: "C2",
    },
    {
      id: 9,
      name: "E9",
      label: "L2 — E9",
      type: "Biconcave Negative",
      nd: 1.83481,
      vd: 42.7,
      focalLengthMm: -69.141599,
      glass: "835427 high-index lanthanum class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Negative zooming unit.",
    },
    {
      id: 10,
      name: "E10",
      label: "L2 — E10",
      type: "Biconcave Negative",
      nd: 1.83481,
      vd: 42.7,
      focalLengthMm: -82.897225,
      glass: "835427 high-index lanthanum class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Negative zooming unit.",
    },
    {
      id: 11,
      name: "E11",
      label: "L3 — E11",
      type: "Positive Meniscus",
      nd: 1.49700,
      vd: 81.5,
      focalLengthMm: 223.377845,
      glass: "497816 ED/UD crown class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Positive compensating zoom unit.",
    },
    {
      id: 12,
      name: "E12",
      label: "L3 — E12",
      type: "Biconvex Positive",
      nd: 1.49700,
      vd: 81.5,
      focalLengthMm: 205.975853,
      glass: "497816 ED/UD crown class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Positive compensating zoom unit.",
    },
    {
      id: 13,
      name: "E13",
      label: "L3 — E13",
      type: "Negative Meniscus",
      nd: 1.90366,
      vd: 31.3,
      focalLengthMm: -172.567935,
      glass: "904313 high-index lanthanum-flint class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Positive compensating zoom unit.",
      cemented: "C3",
    },
    {
      id: 14,
      name: "E14",
      label: "L3 — E14",
      type: "Positive Meniscus",
      nd: 1.49700,
      vd: 81.5,
      focalLengthMm: 113.014134,
      glass: "497816 ED/UD crown class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Positive compensating zoom unit.",
      cemented: "C3",
    },
    {
      id: 15,
      name: "E15",
      label: "L41 — E15",
      type: "Negative Meniscus",
      nd: 1.76182,
      vd: 26.5,
      focalLengthMm: -273.676928,
      glass: "762265 dense-flint class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Positive fixed fourth-unit front subunit ahead of the aperture stop.",
    },
    {
      id: 16,
      name: "E16",
      label: "L41 — E16",
      type: "Biconvex Positive",
      nd: 1.59282,
      vd: 68.6,
      focalLengthMm: 96.666550,
      glass: "593686 low-dispersion class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Positive fixed fourth-unit front subunit ahead of the aperture stop.",
    },
    {
      id: 17,
      name: "E17",
      label: "L42 / IS — E17",
      type: "Biconvex Positive",
      nd: 1.80610,
      vd: 33.3,
      focalLengthMm: 86.919133,
      glass: "806333 dense-flint/lanthanum class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Negative image-stabilizing subunit; transverse IS motion is not represented in the axial prescription.",
      cemented: "C4",
    },
    {
      id: 18,
      name: "E18",
      label: "L42 / IS — E18",
      type: "Biconcave Negative",
      nd: 1.51633,
      vd: 64.1,
      focalLengthMm: -79.062966,
      glass: "S-BSL7 (Ohara compatible spectral proxy; historical material, supplier and melt unspecified)",
      apd: false,
      role: "Negative image-stabilizing subunit; transverse IS motion is not represented in the axial prescription.",
      cemented: "C4",
    },
    {
      id: 19,
      name: "E19",
      label: "L42 / IS — E19",
      type: "Biconcave Negative",
      nd: 1.65160,
      vd: 58.5,
      focalLengthMm: -71.226716,
      glass: "652585 lanthanum-crown class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Negative image-stabilizing subunit; transverse IS motion is not represented in the axial prescription.",
    },
    {
      id: 20,
      name: "E20",
      label: "L43 — E20",
      type: "Biconvex Positive",
      nd: 1.62299,
      vd: 58.2,
      focalLengthMm: 78.499634,
      glass: "623582 crown class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Positive fixed subunit ahead of the extender insertion position.",
    },
    {
      id: 21,
      name: "E21",
      label: "L43 — E21",
      type: "Biconvex Positive",
      nd: 1.62299,
      vd: 58.2,
      focalLengthMm: 116.241497,
      glass: "623582 crown class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Positive fixed subunit ahead of the extender insertion position.",
    },
    {
      id: 22,
      name: "E22",
      label: "L43 — E22",
      type: "Biconcave Negative",
      nd: 1.80610,
      vd: 33.3,
      focalLengthMm: -70.483132,
      glass: "806333 dense-flint/lanthanum class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Positive fixed subunit ahead of the extender insertion position.",
    },
    {
      id: 23,
      name: "E23",
      label: "L44 — E23",
      type: "Biconvex Positive",
      nd: 1.57501,
      vd: 41.5,
      focalLengthMm: 72.811051,
      glass: "575415 light-flint class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Positive fixed rear subunit behind the extender insertion position.",
      cemented: "C5",
    },
    {
      id: 24,
      name: "E24",
      label: "L44 — E24",
      type: "Biconcave Negative",
      nd: 1.88300,
      vd: 40.8,
      focalLengthMm: -96.007473,
      glass: "883408 high-index lanthanum class (qualified spectral proxy; source supplier and melt unspecified)",
      apd: false,
      role: "Positive fixed rear subunit behind the extender insertion position.",
      cemented: "C5",
    },
  ],

  surfaces: [
    { label: "1", R: 304.970, d: 8.16, sd: 50.030000, medium: 1 },
    { label: "2", R: -999.267, d: 0.30, sd: 49.775000 },
    { label: "3", R: 299.609, d: 3.55, sd: 48.875000, medium: 2 },
    { label: "4", R: 127.050, d: 0.11, sd: 47.445000, rimExtensionSd: 48.875 },
    { label: "5", R: 127.907, d: 12.03, sd: 47.450000, medium: 3 },
    { label: "6", R: 3844.966, d: 0.60, sd: 47.120000 },
    { label: "7", R: 121.044, d: 11.08, sd: 45.790000, medium: 4 },
    { label: "8", R: 942.757, sd: 45.065000 },
    { label: "9", R: 156.356, d: 6.56, sd: 24.050000, medium: 5 },
    { label: "10", R: -98.955, d: 2.30, sd: 23.675000, medium: 6 },
    { label: "11", R: 80.378, d: 3.14, sd: 21.500000, rimExtensionSd: 23.675 },
    { label: "12", R: 488.480, d: 2.10, sd: 21.320000, medium: 7 },
    { label: "13", R: 50.627, d: 5.43, sd: 20.320000, medium: 8 },
    { label: "14", R: 299.399, d: 2.12, sd: 19.955000, rimExtensionSd: 20.32 },
    { label: "15", R: -162.580, d: 2.00, sd: 19.875000, medium: 9 },
    { label: "16", R: 89.993, d: 5.17, sd: 19.290000 },
    { label: "17", R: -74.380, d: 1.95, sd: 19.280000, medium: 10 },
    { label: "18", R: 1006.217, sd: 19.795000 },
    { label: "19", R: -1013.600, d: 4.23, sd: 20.870000, medium: 11 },
    { label: "20", R: -100.198, d: 0.15, sd: 21.210000 },
    { label: "21", R: 162.423, d: 4.43, sd: 21.715000, medium: 12 },
    { label: "22", R: -274.369, d: 0.15, sd: 21.795000 },
    { label: "23", R: 82.585, d: 2.20, sd: 21.880000, medium: 13 },
    { label: "24", R: 53.309, d: 6.69, sd: 21.435000, medium: 14 },
    { label: "25", R: 1003.667, sd: 21.355000 },
    { label: "26", R: -65.984, d: 2.00, sd: 19.945000, medium: 15 },
    { label: "27", R: -97.801, d: 17.75, sd: 20.280000 },
    { label: "28", R: 102.573, d: 5.96, sd: 21.135000, medium: 16 },
    { label: "29", R: -127.044, d: 4.25, sd: 21.025000 },
    // Source row 30 prints a 39.75 mm effective beam diameter, not a physical iris schedule; the existing derived stop is retained.
    { label: "STO", R: "flat", d: 22.15 },
    { label: "31", R: 139.420, d: 3.17, sd: 15.505000, medium: 17 },
    { label: "32", R: -139.420, d: 1.55, sd: 15.420000, medium: 18 },
    { label: "33", R: 57.943, d: 3.27, sd: 15.005000 },
    { label: "34", R: -131.673, d: 1.50, sd: 15.005000, medium: 19 },
    { label: "35", R: 71.997, d: 3.68, sd: 15.175000 },
    { label: "36", R: 81.168, d: 4.07, sd: 15.975000, medium: 20 },
    { label: "37", R: -120.665, d: 0.15, sd: 16.050000 },
    // Rendered-page source check: R = +174.462; OCR can drop the leading 1.
    { label: "38", R: 174.462, d: 3.04, sd: 16.055000, medium: 21 },
    { label: "39", R: -122.981, d: 1.10, sd: 16.015000 },
    { label: "40", R: -65.541, d: 1.60, sd: 15.990000, medium: 22 },
    { label: "41", R: 431.470, d: 45.38, sd: 16.135000 },
    { label: "42", R: 67.652, d: 7.37, sd: 20.855000, medium: 23 },
    { label: "43", R: -105.478, d: 2.00, sd: 20.740000, medium: 24 },
    { label: "44", R: 435.743, d: 68.49, sd: 20.670000 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 205.0, nominalFNumber: 4.120049565275637, published: true, label: "Wide" },
      { focalLengthMm: 389.99, nominalFNumber: 4.119950434724363, published: true, label: "Tele" },
    ],
    apertureModel: "fixed-iris",
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.038 mm of paraxial focus across the modeled zoom stations.",
  },

  focus: {
    closeFocusM: 2.0,
    description:
      "Infinity focus only. The patent names L1 as the focusing unit but publishes no close-focus spacings, so " +
      "focus travel is not modeled and the focus control does not change this prescription; zoom movement is " +
      "modeled. Canon's 2.0 m minimum focus distance is product information.",
  },

  gaps: {
    "8": {
      label: "D8",
      values: [
        [43.02, 43.02],
        [78.02, 78.02],
      ],
    },
    "18": {
      label: "D18",
      values: [
        [25.57, 25.57],
        [3.10, 3.10],
      ],
    },
    "25": {
      label: "D25",
      values: [
        [38.33, 38.33],
        [25.80, 25.80],
      ],
    },
  },

  aperture: { fStops: [4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32, blades: 9 },

  groups: [
    { text: "L1 (+ / FOCUS)", fromSurface: "1", toSurface: "8" },
    { text: "L2 (-)", fromSurface: "9", toSurface: "18" },
    { text: "L3 (+)", fromSurface: "19", toSurface: "25" },
    { text: "L41 (+)", fromSurface: "26", toSurface: "STO" },
    { text: "L42 (- / IS)", fromSurface: "31", toSurface: "35" },
    { text: "L43 (+)", fromSurface: "36", toSurface: "41" },
    { text: "L44 (+)", fromSurface: "42", toSurface: "44" },
  ],
  doublets: [
    { text: "C1", fromSurface: "9", toSurface: "11" },
    { text: "C2", fromSurface: "12", toSurface: "14" },
    { text: "C3", fromSurface: "23", toSurface: "25" },
    { text: "C4", fromSurface: "31", toSurface: "33" },
    { text: "C5", fromSurface: "42", toSurface: "44" },
  ],

  layout: { yScFill: 0.48 },
} satisfies LensDataV2Input;

export default LENS_DATA;
