import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * LENS DATA — NIKON ZOOM-NIKKOR AUTO 80-200mm f/4.5
 *
 * Data source: US 3,615,125, Example 1 (Takashi Higuchi and Soichi Nakamura; Nippon Kogaku K.K.).
 * Production correlation: Nikon identifies the 1970 ZOOM-NIKKOR Auto 80-200mm f/4.5 as a Soichi Nakamura design.
 * Prescription: 15 elements / 10 groups, all spherical, no scaling.
 *
 * SOURCE CORRECTIONS:
 * - r5 is +357.269 mm. The Example 1 table prints +357.629 mm, while claim 1 prints +357.269 mm; the latter
 *   gives the best simultaneous agreement with the published endpoint EFL and BFL.
 * - r15 is -1347.294 mm. Claim 1 prints -1317.294 mm, but the Example 1 value gives materially better
 *   endpoint agreement.
 *
 * ZOOM MODEL:
 * - Published infinity endpoints: 80.0 and 200.3 mm.
 * - The patent plots a 126.4 mm middle state but omits its gap row. D5, D10, and D13 at 126.4 mm are a
 *   CONSTRAINED ZOOM RECONSTRUCTION solved for EFL = 126.4 mm, BFL = 40.0 mm, and D5 + D10 + D13 = 51.61 mm.
 * - D13 is non-monotonic, preserving the compensator reversal. The relay and image plane remain fixed.
 *
 * FOCUS — INFINITY ONLY:
 * - The patent publishes infinity-focus zoom kinematics only. The production 1.8 m minimum focus distance is
 *   product information; every zoom spacing pair is identical at infinity and close focus, so focus travel is
 *   not modeled.
 *
 * STOP MODEL:
 * - The patent gives f/4.5 but no iris station or diameter. Exactly one inferred STO splits D18 at its midpoint,
 *   19.05 mm after r18. The stop radius is derived from the design f-number and held at every zoom station. The
 *   former paraxial calibration of one fixed stop reproduced f/4.5 at all three modeled zoom states.
 *
 * SEMI-DIAMETERS:
 * - The patent does not publish clear apertures. Values were measured from Figure 1 and checked against the f/4.5
 *   marginal bundle, published field angles, the 135-format image field, and the period Nikon cross-section's
 *   52 mm front-element envelope. Surfaces 8 and 9 retain the smaller validator-safe clearance required by their
 *   opposing curvatures. Local edge-thickness, actual-rim-slope, and shared-gap checks pass at all modeled zoom
 *   states. Exact
 *   extreme-field tracing shows substantial clipping, so these values are not a reconstructed production aperture
 *   schedule and must not be used as photometric-vignetting data.
 *
 * SPECTRAL DATA:
 * - The patent supplies d-line nd and Abbe number only. nC, nF, ng, and dPgF are intentionally omitted.
 */
// Fresh Figure 1 (PDF p. 1): restore continuous front/relay caps; S8/S9 full-height trial fails gap clearance.
// No resolved source concave end land is replaced by an invented cut. All 15 d-line pairs/curves are retained.

const LENS_DATA = {
  schema: 2,
  key: "nikon-zoom-nikkor-auto-80-200mm-f4-5",
  maker: "Nikon",
  name: "NIKON ZOOM-NIKKOR AUTO 80-200mm f/4.5",
  subtitle: "US 3,615,125 — Example 1; constrained 126.4 mm zoom state",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "15 elements / 10 groups",
      "computed f = 80.009–200.341 mm",
      "constant f/4.5",
      "all spherical",
      "focus not internally reconstructed",
    ],
    elementCount: 15,
    groupCount: 10,
    focalLengthMm: { marketing: [80, 200], design: [80.009, 200.341] },
    fNumber: { marketing: 4.5, design: 4.5 },
  },

  source: {
    patentNumber: "US 3,615,125",
    example: { label: "Example 1", id: "1" },
    patentYear: 1971,
    authors: ["Takashi Higuchi", "Soichi Nakamura"],
    assignees: ["Nippon Kogaku K.K."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.62041,
      vd: 60.3,
      focalLengthMm: 151.336,
      glass: "N-SK16 spectral proxy (source 620603; supplier unspecified)",
      apd: false,
      role: "Positive entrance singlet of the fixed first zoom group.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.61375,
      vd: 56.3,
      focalLengthMm: 119.347,
      glass: "BACD6 (HOYA catalog-equivalent; patent supplier unspecified)",
      apd: false,
      role: "Positive component of the fixed first-group cemented pair.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.7552,
      vd: 27.5,
      focalLengthMm: -143.544,
      glass: "SF4 spectral proxy (source 755275; supplier unspecified)",
      apd: false,
      role: "Negative component of the fixed first-group cemented pair.",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.68893,
      vd: 31.1,
      focalLengthMm: 64.388,
      glass: "PBM28 spectral proxy (OHARA; supplier unspecified)",
      apd: false,
      role: "Positive component at the front of the negative variator.",
      cemented: "D2",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.51728,
      vd: 69.6,
      focalLengthMm: -45.305,
      glass: "S-APL1 spectral proxy (OHARA; source 517696, supplier unspecified)",
      apd: false,
      role: "Negative component of the variator cemented pair.",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.62041,
      vd: 60.3,
      focalLengthMm: -55.865,
      glass: "N-SK16 spectral proxy (source 620603; supplier unspecified)",
      apd: false,
      role: "Rear negative singlet completing the variator.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.62041,
      vd: 60.3,
      focalLengthMm: 58.671,
      glass: "N-SK16 spectral proxy (source 620603; supplier unspecified)",
      apd: false,
      role: "Positive component of the moving compensator.",
      cemented: "D3",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Negative Meniscus",
      nd: 1.62004,
      vd: 36.3,
      focalLengthMm: -127.185,
      glass: "F2 spectral proxy (source 620363; supplier unspecified)",
      apd: false,
      role: "Negative component of the net-positive compensator.",
      cemented: "D3",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.54814,
      vd: 45.9,
      focalLengthMm: 139.235,
      glass: "LLF1 spectral proxy (source 548459; supplier unspecified)",
      apd: false,
      role: "Front positive singlet of the fixed relay-front group.",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.53172,
      vd: 48.9,
      focalLengthMm: 54.235,
      glass: "LLF6 spectral proxy (source 532489; supplier unspecified)",
      apd: false,
      role: "Positive component of the relay-front cemented pair.",
      cemented: "D4",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconcave Negative",
      nd: 1.7847,
      vd: 26.1,
      focalLengthMm: -47.31,
      glass: "SF56A spectral proxy (source 785261; supplier unspecified)",
      apd: false,
      role: "Negative component of the nearly afocal relay-front cemented pair.",
      cemented: "D4",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Biconvex Positive",
      nd: 1.5168,
      vd: 64.2,
      focalLengthMm: 76.631,
      glass: "N-BK7 spectral proxy (source 517642; supplier unspecified)",
      apd: false,
      role: "Front positive singlet of the fixed relay-rear group.",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Biconcave Negative",
      nd: 1.744,
      vd: 44.9,
      focalLengthMm: -23.358,
      glass: "LAF2 spectral proxy (source 744449; supplier unspecified)",
      apd: false,
      role: "Negative component of the relay-rear cemented pair.",
      cemented: "D5",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Plano-Convex Positive",
      nd: 1.69895,
      vd: 30,
      focalLengthMm: 57.229,
      glass: "SF15 (Sumita coefficient-backed equivalent), 699300",
      apd: false,
      role: "Plano-convex positive component of the net-negative relay-rear cemented pair.",
      cemented: "D5",
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Biconvex Positive",
      nd: 1.70154,
      vd: 41.1,
      focalLengthMm: 86.332,
      glass: "BASF7 (Sumita coefficient-backed equivalent), 702411",
      apd: false,
      role: "Final positive relay singlet before the image space.",
    },
  ],

  surfaces: [
    { label: "1", R: 123.951, d: 5, sd: 26, medium: 1 },
    { label: "2", R: -381.17, d: 0.1, sd: 26 },
    { label: "3", R: 135.63, d: 7.3, sd: 25, medium: 2 },
    { label: "4", R: -156, d: 2, sd: 25, medium: 3 },
    { label: "5", R: 357.269, sd: 25 },
    { label: "6", R: 10000, d: 3.7, sd: 16, medium: 4 },
    { label: "7", R: -44.55, d: 1, sd: 16, medium: 5 },
    { label: "8", R: 49.824, d: 4.4, sd: 13.5 },
    { label: "9", R: -45.25, d: 1.2, sd: 13.5, medium: 6 },
    { label: "10", R: 149.585, sd: 16 },
    { label: "11", R: 121.5, d: 4, sd: 13.5, medium: 7 },
    { label: "12", R: -51.315, d: 1, sd: 13.5, medium: 8 },
    { label: "13", R: -148.009, sd: 13.5 },
    { label: "14", R: 80.803, d: 4.7, sd: 13.5, medium: 9 },
    { label: "15", R: -1347.294, d: 0.7, sd: 13.5 },
    { label: "16", R: 32.6, d: 10.4, sd: 13.5, medium: 10 },
    { label: "17", R: -222.2, d: 2.8, sd: 13.5, medium: 11 },
    { label: "18", R: 44.818, d: 19.05, sd: 13.5 },
    { label: "STO", R: "flat", d: 19.05 },
    { label: "19", R: 103.461, d: 3.8, sd: 16, medium: 12 },
    { label: "20", R: -63.36, d: 3, sd: 16 },
    { label: "21", R: -31.22, d: 1.5, sd: 16, medium: 13 },
    { label: "22", R: 40, d: 4.9, sd: 16, medium: 14 },
    { label: "23", R: "flat", d: 0.1, sd: 16 },
    { label: "24", R: 62.328, d: 4, sd: 16, medium: 15 },
    { label: "25", R: -2085.243, d: 40, sd: 16 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 80, published: true, label: "80 mm" },
      { focalLengthMm: 126.4, published: false },
      { focalLengthMm: 200.3, published: true, label: "200 mm" },
    ],
    apertureModel: "fixed-iris",
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.012 mm of paraxial focus across the modeled zoom stations.",
  },

  focus: {
    closeFocusM: 1.8,
    description:
      "Infinity focus only. The patent publishes infinity-focus zoom movement only, so every spacing stays at its " +
      "infinity value at both ends of the focus control; focus travel is not modeled, zoom movement is. The " +
      "production lens's 1.8 m minimum focus distance is product information.",
  },

  gaps: {
    "5": {
      label: "D5",
      values: [
        [1.33, 1.33],
        [24.70539772659737, 24.70539772659737],
        [39.58, 39.58],
      ],
    },
    "10": {
      label: "D10",
      values: [
        [39.4, 39.4],
        [24.61075663686849, 24.61075663686849],
        [1.04, 1.04],
      ],
    },
    "13": {
      label: "D13",
      values: [
        [10.88, 10.88],
        [2.293845636534147, 2.293845636534147],
        [10.99, 10.99],
      ],
    },
  },

  aperture: { nominalFNumber: 4.5, fStops: [4.5, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32 },

  groups: [
    { text: "G1 FIXED POSITIVE", fromSurface: "1", toSurface: "5" },
    { text: "G2 VARIATOR", fromSurface: "6", toSurface: "10" },
    { text: "G3 COMPENSATOR", fromSurface: "11", toSurface: "13" },
    { text: "RELAY FRONT", fromSurface: "14", toSurface: "18" },
    { text: "RELAY REAR", fromSurface: "19", toSurface: "25" },
  ],
  doublets: [
    { text: "D1", fromSurface: "3", toSurface: "5" },
    { text: "D2", fromSurface: "6", toSurface: "8" },
    { text: "D3", fromSurface: "11", toSurface: "13" },
    { text: "D4", fromSurface: "16", toSurface: "18" },
    { text: "D5", fromSurface: "21", toSurface: "23" },
  ],

  layout: { yScFill: 0.34 },
} satisfies LensDataV2Input;

export default LENS_DATA;
