import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Canon PowerShot G1 X Mark II 12.5-62.5mm f/2.0-3.9.
 *
 * Data source: US 2015/0219882 A1, Numerical Example 2 (Canon / Shuichi Mogi).
 * Six zoom-group positive-lead compact zoom, + - + + - +, with a two-element
 * negative inner-focus group B5. Patent table: f = 12.84 / 22.90 / 60.72 mm,
 * Fno = 2.06 / 3.50 / 4.02, image height = 9.17 / 10.46 / 11.25 mm.
 *
 * Production reference: Canon PowerShot G1 X Mark II, marketed focal length
 * 12.5-62.5 mm, f/2.0-3.9, 14 elements / 11 groups, one double-sided UA
 * aspherical element plus two other double-sided aspherical elements.
 *
 * Implementation notes:
 * - Patent surface 10 is an optically inert R = infinity, air-to-air reference
 *   plane with d = -0.10 mm. It is omitted here and folded into the preceding
 *   B2-B3 air spacing so every renderer-facing thickness is non-negative.
 * - Patent surfaces 29-30 are the sensor/filter optical block (1.55 mm,
 *   nd 1.51633, vd 64.1, S-BSL7 class) with d30 = 3.31 mm to the image plane.
 *   It is modeled in `rearPlates` (traced, not drawn); surface 28 stores the
 *   patent d28 gap to the block: 3.41 / 8.24 / 9.52 mm.
 * - Patent surface 20 and surface 21 share R = 42.072 with d20 = 0.00. This is
 *   modeled as a zero-air-gap contact pair, not as a cemented interface.
 * - The patent does not publish close-focus spacings. B5 close-focus travel is
 *   a paraxially fitted visualization against Canon's published 0.05 m wide and
 *   0.40 m tele closest-focus distances, with an interpolated 0.20 m mid state.
 *   The fitted rows focus 50 / 200 / 400 mm from the first surface, i.e. 0.1315 /
 *   0.2833 / 0.5008 m object to image, which the per-station closeFocusM values
 *   record; Canon's front-of-lens figures stay in catalog.closeFocusM. They were
 *   re-solved after the S15 erratum (2026-11-03).
 * - Clear semi-diameters are estimated from multi-state marginal/chief ray
 *   envelopes, then constrained to satisfy sd/|R| < 0.90, element SD ratio <= 1.25,
 *   signed cross-gap sag intrusion <= 90% of the gap, and positive edge thickness.
 *
 * SOURCE ERRATUM (corrected 2026-11-03): S15 d printed 2.30 -> applied 4.50 mm.
 *   The printed table omits about 2.20 mm of air between B3 and the stop. With the
 *   printed 2.30 mm the stored data trace to EFL 12.571 / 22.807 / 62.196 mm (printed
 *   12.84 / 22.90 / 60.72), air BF 7.963 / 12.589 / 14.238 mm (printed 7.75 / 12.57 /
 *   13.86, which ¶0085 defines as paraxial) and track 79.31 / 81.11 / 98.62 mm
 *   (printed total lens length 81.50 / 83.31 / 100.81), although every group focal
 *   length matches the printed group table. With 4.50 mm: EFL 12.841 / 22.905 /
 *   60.724 mm, track 81.51 / 83.31 / 100.82 mm, infinity focus within one depth.
 *   Numerical Example 3 has the same deficit and the same fix; FIG. 3 places the stop
 *   SP about 4.5 mm behind B3, not 2.3 mm. Evidence: source-summary, sibling-example.
 */

const LENS_DATA = {
  schema: 2,
  key: "canon-powershot-g1-x-mark-ii-125-625-f20-39",
  maker: "Canon",
  name: "CANON 12.5-62.5mm f/2-3.9 (Canon PowerShot G1 X Mark II)",
  subtitle: "US 2015/0219882 A1 Numerical Example 2 — Canon / Shuichi Mogi",

  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "1.5-inch-type",
    specs: [
      "14 elements / 11 groups",
      "Patent table f = 12.84-60.72 mm",
      "Gaussian paraxial EFL = 12.84-60.72 mm (S15 erratum applied)",
      "f/2.0-3.9 marketed; patent Fno = 2.06-4.02",
      "6 aspherical surfaces on 3 double-sided aspherical elements",
      "1.5-inch-type fixed-lens camera format",
    ],
    elementCount: 14,
    groupCount: 11,
    focalLengthMm: { marketing: [12.5, 62.5], design: [12.84, 60.72] },
    fNumber: { marketing: 2.0, design: 2.06 },
    closeFocusM: { marketing: [0.05, 0.4] },
  },

  source: {
    patentNumber: "US 2015/0219882 A1",
    example: { label: "Numerical Example 2", id: "2" },
    patentYear: 2015,
    authors: ["Shuichi Mogi"],
    assignees: ["Canon Inc."],
    errata: [
      {
        status: "corrected",
        surface: "15",
        field: "d",
        printed: 2.3,
        applied: 4.5,
        evidence: ["source-summary", "sibling-example"],
        note: "Numerical Example 2 (PDF pp. 30–31): with d15 = 2.30 the table traces to f 12.571/22.807/62.196 mm, air BF 7.963/12.589/14.238 mm and track 79.31/81.11/98.62 mm against the printed f 12.84/22.90/60.72, paraxial BF 7.75/12.57/13.86 and total length 81.50/83.31/100.81, while every group focal length matches the printed group table; 4.50 mm gives f 12.841/22.905/60.724, track 81.51/83.31/100.82 and focus within one depth. Example 3 (p. 31) shows the same deficit and the same +2.20 mm fix. FIG. 3 (p. 4) draws SP about 4.5 mm behind B3.",
      },
    ],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.92286,
      vd: 18.9,
      focalLengthMm: -155.41,
      glass: "S-NPH2 (OHARA)",
      role: "Front negative element of the B1 cemented doublet; high-index, high-dispersion achromatizing partner.",
      cemented: "D1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.7725,
      vd: 49.6,
      focalLengthMm: 42.38,
      glass: "S-LAH66 (OHARA)",
      role: "Positive collector element of B1; forms the front positive zoom group with L1.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.91082,
      vd: 35.3,
      focalLengthMm: -13.86,
      glass: "TAFD35 / TAFD35L class (HOYA)",
      role: "Strongest negative element in variator group B2.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.713,
      vd: 53.9,
      focalLengthMm: -26.69,
      glass: "S-LAL8 (OHARA)",
      role: "Secondary negative element in B2; balances the strong diverging power of L3.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.95906,
      vd: 17.5,
      focalLengthMm: 31.26,
      glass: "S-NPH3 (OHARA)",
      role: "Positive high-dispersion element completing the negative-negative-positive B2 variator triplet.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive (2× Asph)",
      nd: 1.76802,
      vd: 49.2,
      focalLengthMm: 21.26,
      glass: "M-TAF101 (HOYA)",
      role: "Lead positive aspherical element of B3; primary spherical-aberration and coma correction near the stop.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.48749,
      vd: 70.2,
      focalLengthMm: 50.25,
      glass: "S-FSL5 (OHARA)",
      role: "Low-dispersion positive element in the B3 cemented doublet.",
      cemented: "D2",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Negative Meniscus",
      nd: 2.00069,
      vd: 25.5,
      focalLengthMm: -22.43,
      glass: "TAFD40 (HOYA)",
      role: "Ultra-high-index negative chromatic partner to L7 in B3.",
      cemented: "D2",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Positive Meniscus (2× Asph)",
      nd: 1.6935,
      vd: 53.2,
      focalLengthMm: 29.75,
      glass: "M-LAC130 / MP-LAC130 (HOYA)",
      role: "Lead positive aspherical relay element of B4.",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconcave Negative",
      nd: 1.80518,
      vd: 25.4,
      focalLengthMm: -36.27,
      glass: "S-TIH6 (OHARA)",
      role: "Negative high-dispersion element in the zero-air-gap B4 contact pair.",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.2,
      focalLengthMm: 29.51,
      glass: "S-FSL5 (OHARA)",
      role: "Low-dispersion positive element in the zero-air-gap B4 contact pair.",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Positive Meniscus",
      nd: 1.834,
      vd: 37.2,
      focalLengthMm: 147.8,
      glass: "S-LAH60V (OHARA)",
      role: "Weak positive front element of the negative B5 focus group.",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Biconcave Negative (2× Asph)",
      nd: 1.85135,
      vd: 40.1,
      focalLengthMm: -20.77,
      glass: "M-TAFD305 (HOYA)",
      role: "Dominant negative aspherical element of B5; main moving focus element.",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Positive Meniscus",
      nd: 1.91082,
      vd: 35.3,
      focalLengthMm: 33.8,
      glass: "TAFD35 / TAFD35L class (HOYA)",
      role: "Single positive rear relay and field-flattener element of B6.",
    },
  ],

  surfaces: [
    { label: "1", R: 40.487, d: 1.1, sd: 20, medium: 1 },
    { label: "2", R: 31.162, d: 4.75, sd: 16.1, medium: 2 },
    { label: "3", R: 605.034, sd: 16.1 },
    { label: "4", R: -471.95, d: 0.75, sd: 9, medium: 3 },
    { label: "5", R: 12.977, d: 5.65, sd: 9 },
    { label: "6", R: -29.035, d: 0.62, sd: 9, medium: 4 },
    { label: "7", R: 55.687, d: 0.06, sd: 10 },
    { label: "8", R: 32.928, d: 2.2, sd: 9.8, medium: 5 },
    { label: "9", R: -323.996, sd: 9.8 },
    {
      label: "11A",
      R: 17.819,
      d: 3.4,
      sd: 9.6,
      medium: 6,
      asphere: { K: -1.39476e-3, A4: -1.91529e-5, A6: 3.48565e-9, A8: 0 },
    },
    { label: "12A", R: -179.132, d: 0.1, sd: 9.6, asphere: { K: 0, A4: 1.47762e-6, A6: 4.3006e-8, A8: 0 } },
    { label: "13", R: 12.449, d: 3.15, sd: 9.6, medium: 7 },
    { label: "14", R: 23.216, d: 0.55, sd: 9.6, medium: 8 },
    { label: "15", R: 11.276, d: 4.5, sd: 8.2 }, // printed 2.30; corrected to 4.50 (source erratum: summary f/BF/length, Example 3)
    { label: "STO", R: "flat" },
    {
      label: "17A",
      R: 16.452,
      d: 2.1,
      sd: 7.3,
      medium: 9,
      asphere: { K: 0, A4: 1.01044e-5, A6: 5.60591e-7, A8: 8.60394e-9 },
    },
    { label: "18A", R: 76.944, d: 1.15, sd: 7.3, asphere: { K: 0, A4: 5.86535e-5, A6: 7.68295e-7, A8: 1.04881e-8 } },
    { label: "19", R: -96.18, d: 0.65, sd: 7.3, medium: 10 },
    { label: "20", R: 42.072, d: 0, sd: 7.3 },
    { label: "21", R: 42.072, d: 3.05, sd: 8.2, medium: 11 },
    { label: "22", R: -21.34, sd: 8.2 },
    { label: "23", R: 29.406, d: 1.41, sd: 7.8, medium: 12 },
    { label: "24", R: 37.777, d: 1.51, sd: 7 },
    {
      label: "25A",
      R: -36.295,
      d: 0.7,
      sd: 7,
      medium: 13,
      asphere: { K: 0, A4: -1.08123e-4, A6: 3.83708e-6, A8: -3.59207e-8 },
    },
    { label: "26A", R: 34.775, sd: 7.8, asphere: { K: 0, A4: -7.39157e-5, A6: 3.22046e-6, A8: -2.90647e-8 } },
    { label: "27", R: 26.904, d: 3.5, sd: 13.2, medium: 14 },
    { label: "28", R: 200, sd: 13.2 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 12.84, nominalFNumber: 2.06, closeFocusM: 0.1315, published: true, label: "Wide" },
      { focalLengthMm: 22.9, nominalFNumber: 3.5, closeFocusM: 0.2833, published: true, label: "Middle" },
      { focalLengthMm: 60.72, nominalFNumber: 4.02, closeFocusM: 0.5008, published: true, label: "Tele" },
    ],
    step: 0.004,
  },

  focus: {
    closeFocusM: 0.1315,
    description:
      "Inner focus by negative fifth zoom group B5. Patent supplies infinity zoom spacings only; close-focus spacings are paraxially fitted for visualization.",
  },

  gaps: {
    "3": {
      label: "B1-B2",
      values: [
        [0.97, 0.97],
        [7.14, 7.14],
        [19.32, 19.32],
      ],
    },
    "9": {
      label: "B2-B3",
      values: [
        [22.01, 22.01],
        [10.44, 10.44],
        [0.25, 0.25],
      ],
    },
    STO: {
      label: "STO-B4",
      values: [
        [3.27, 3.27],
        [3.19, 3.19],
        [2.76, 2.76],
      ],
    },
    // Close rows (reconstructed) were 4.531551 / 5.738717 / 16.1186; re-solved after the S15 erratum for 50 / 200 / 400 mm.
    "22": {
      label: "B4-B5",
      values: [
        [1.6, 4.392898],
        [3.74, 5.738455],
        [10.36, 15.540648],
      ],
    },
    // Close rows (reconstructed) were 1.558449 / 2.801283 / 7.0914; re-solved after the S15 erratum for 50 / 200 / 400 mm.
    "26A": {
      label: "B5-B6",
      values: [
        [4.49, 1.697102],
        [4.8, 2.801545],
        [12.85, 7.669352],
      ],
    },
    "28": {
      label: "BF",
      values: [
        [3.41, 3.41],
        [8.24, 8.24],
        [9.52, 9.52],
      ],
    },
  },

  aperture: {
    fStops: [2, 2.2, 2.5, 2.8, 3.2, 3.5, 3.9, 4, 4.5, 5, 5.6, 6.3, 7.1, 8, 9, 10, 11, 13, 14, 16],
    maxFNumber: 16,
    blades: 9,
  },

  /* ── Sensor/filter optical block (patent surfaces 29–30): traced, not drawn ── */
  rearPlates: [
    {
      thicknessMm: 1.55,
      nd: 1.51633,
      vd: 64.1,
      glass: "S-BSL7",
      gapAfterMm: 3.31,
      source: "US 2015/0219882 A1, Numerical Example 2 surfaces 29–30",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent's table ends with a flat plate ahead of the image plane, and its text speaks of sensor cover glass and filters there without naming the plate. It stands 3.31 mm ahead of the image, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "B1 +", fromSurface: "1", toSurface: "3" },
    { text: "B2 -", fromSurface: "4", toSurface: "9" },
    { text: "B3 +", fromSurface: "11A", toSurface: "15" },
    { text: "B4 +", fromSurface: "17A", toSurface: "22" },
    { text: "B5 - focus", fromSurface: "23", toSurface: "26A" },
    { text: "B6 +", fromSurface: "27", toSurface: "28" },
  ],
  doublets: [
    { text: "D1", fromSurface: "1", toSurface: "3" },
    { text: "D2", fromSurface: "13", toSurface: "15" },
    { text: "CP", fromSurface: "19", toSurface: "22" },
  ],

  layout: { scFill: 0.62, yScFill: 0.72 },
} satisfies LensDataV2Input;

export default LENS_DATA;
