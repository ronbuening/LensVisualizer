import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔════════════════════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — TAMRON SP 150-600mm f/5-6.3 Di VC USD (A011)                       ║
 * ╠════════════════════════════════════════════════════════════════════════════════════╣
 * ║  Optical source: US 10,545,321 B2, Example 4, Tables 10-12 and Fig. 13.          ║
 * ║  Production correlation: strong convergent inference to Tamron Model A011;       ║
 * ║  the patent does not explicitly identify Example 4 as the production lens.       ║
 * ║  20 elements / 13 physical groups; 5 functional zoom groups; all spherical.          ║
 * ║                                                                                  ║
 * ║  Focus status: PUBLISHED. Table 12 moves G4 objectward at close focus by          ║
 * ║  1.6064 / 3.9322 / 11.1835 mm (wide / intermediate / tele), with D29 + D36      ║
 * ║  conserved at each zoom position. No focus reconstruction is used.               ║
 * ║                                                                                  ║
 * ║  Zoom variable gaps: source D6, D16, D29, D36, D42. D29 reverses with zoom.      ║
 * ║  In this normalized model source D36 is carried by surface 35 after the inactive  ║
 * ║  zero-power surface 36 is removed.                                                ║
 * ║                                                                                  ║
 * ║  NORMALIZATION (modeling, not patent correction):                                ║
 * ║  - Seven published 0.01-0.02 mm same-radius interlayers (nd 1.56732 / vd 42.84) ║
 * ║    are collapsed into direct cemented junctions. Their thickness is added to the ║
 * ║    downstream element span so later axial stations are preserved.                ║
 * ║  - Inactive source surface 36 is removed and its D36 gap is transferred to s35.  ║
 * ║  - The uncounted 2.000 mm rear plate (Table 10 s43-44, nd 1.51680, vd 64.20)    ║
 * ║    and its 1.000 mm air gap to the image are modeled in `rearPlates` (traced,    ║
 * ║    not drawn). s42 stores the patent D42 = 51.0000 / 77.8106 / 97.8880 mm.       ║
 * ║  - No uniform scale factor is applied.                                            ║
 * ║                                                                                  ║
 * ║  MODELED EFL after normalization: 152.226594 / 297.631820 / 582.810656 mm.       ║
 * ║  Patent Table 11 zoom control points remain 152.1633 / 297.4851 / 582.5200 mm.   ║
 * ║  nominalFno uses the normalized fixed-stop modeled values                        ║
 * ║  4.994152 / 5.871856 / 6.540615. Patent Table 11 gives                          ║
 * ║  4.99224 / 5.87742 / 6.53711 for the raw source design.                          ║
 * ║                                                                                  ║
 * ║  SEMI-DIAMETERS: not published. They are model-derived from the fixed paraxial   ║
 * ║  stop, on-axis marginal rays at every zoom state, published near-focus states,   ║
 * ║  0.6-field off-axis bundles, Fig. 13 proportions, and the A011 105.6 mm maximum  ║
 * ║  barrel diameter / 95 mm filter constraint. Geometry is checked with edge         ║
 * ║  thickness, actual spherical rim slope, cross-gap intrusion, and ray containment.║
 * ║  The L18-L20 rear envelopes were enlarged after a direct Fig. 13 audit.           ║
 * ║                                                                                  ║
 * GLASS (fresh2026-10-30): all20physical source nd/vd+rearplate checked on PDF31,
 * d587.6nm definition27. Seven printed interlayers1.56732/42.84 remain collapsed by the
 * preexisting normalization, not claimed absent in the patent.20compatible glass curves+N-BK7
 * plate curve are qualified spectral proxies, no supplier/melt or measured source APD inferred.
 * Source prints no C/F/g or partial ratios; no duplicate spectral fields are authored.
 * SHAPE: original Fig13/PDF15 native300dpi/600dpi supports S38 rear concave end q≈.91;
 * inferred depth3.36 gives clearcap12.747062 on retained outer14. Full collimated and Table12
 * source-finite beam guards pass. Other weak ends/cement interfaces are not speculative cuts.
 * ╚════════════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "tamron-sp-a011-150-600mm-f5-63-vc",
  maker: "Tamron",
  name: "TAMRON SP 150-600mm f/5-6.3 Di VC USD (A011)",
  subtitle:
    "US 10,545,321 B2 Example 4 — strong A011 match; simplified patent prescription",

  catalog: {
    lensMounts: ["canon-ef", "nikon-f", "sony-a"],
    imageFormat: "135-full-frame",
    specs: [
      "20 ELEMENTS / 13 GROUPS",
      "PATENT ZOOM POINTS 152.1633-582.5200 mm",
      "MODELED F/4.99415-6.54062",
      "MARKETED 150-600mm f/5-6.3",
      "5-GROUP ZOOM / PUBLISHED INNER FOCUS",
      "ALL-SPHERICAL",
    ],
    elementCount: 20,
    groupCount: 13,
    focalLengthMm: { marketing: [150, 600], design: [152.226594, 582.810656] },
  },

  source: {
    patentNumber: "US 10,545,321 B2",
    example: { label: "Example 4", id: "4" },
    patentYear: 2020,
    authors: ["Yoshito Iwasawa", "Jun Takahashi"],
    assignees: ["Tamron Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.834,
      vd: 37.34,
      focalLengthMm: -308.380461,
      glass: "834373 class (vendor unresolved)",
      cemented: "D1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 261.850974,
      glass: "497816 class (low-dispersion crown; vendor unresolved)",
      apd: "inferred",
      apdNote:
        "Production construction identifies three LD elements; the three 1.497/81.61 positions in this correlated patent design reproduce that count.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 286.339699,
      glass: "497816 class (low-dispersion crown; vendor unresolved)",
      apd: "inferred",
      apdNote:
        "Production construction identifies three LD elements; the three 1.497/81.61 positions in this correlated patent design reproduce that count.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: 68.656149,
      glass: "805255 class (vendor unresolved)",
      cemented: "D2",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.72916,
      vd: 54.67,
      focalLengthMm: -62.234843,
      glass: "729547 class (vendor unresolved)",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.8045,
      vd: 39.64,
      focalLengthMm: -69.035476,
      glass: "805396 class (vendor unresolved)",
      cemented: "D3",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: 95.864269,
      glass: "805255 class (vendor unresolved)",
      cemented: "D3",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.90366,
      vd: 31.31,
      focalLengthMm: -71.392318,
      glass: "904313 class (vendor unresolved)",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 180.649215,
      glass: "497816 class (low-dispersion crown; vendor unresolved)",
      apd: "inferred",
      apdNote:
        "Production construction identifies three LD elements; the three 1.497/81.61 positions in this correlated patent design reproduce that count.",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.44,
      focalLengthMm: 85.956085,
      glass: "487704 class (vendor unresolved)",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.44,
      focalLengthMm: 77.986297,
      glass: "487704 class (vendor unresolved)",
      cemented: "D4",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Negative Meniscus",
      nd: 1.90366,
      vd: 31.31,
      focalLengthMm: -80.83258,
      glass: "904313 class (vendor unresolved)",
      cemented: "D4",
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13 (VC)",
      type: "Biconcave Negative",
      nd: 1.744,
      vd: 44.79,
      focalLengthMm: -33.122332,
      glass: "744448 class (vendor unresolved)",
      cemented: "D5",
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14 (VC)",
      type: "Positive Meniscus",
      nd: 1.8061,
      vd: 33.27,
      focalLengthMm: 46.125334,
      glass: "806333 class (vendor unresolved)",
      cemented: "D5",
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Biconvex Positive",
      nd: 1.51742,
      vd: 52.15,
      focalLengthMm: 63.613666,
      glass: "517522 class (vendor unresolved)",
    },
    {
      id: 16,
      name: "L16",
      label: "Element 16",
      type: "Biconvex Positive",
      nd: 1.51823,
      vd: 58.96,
      focalLengthMm: 48.509508,
      glass: "518590 class (vendor unresolved)",
      cemented: "D6",
    },
    {
      id: 17,
      name: "L17",
      label: "Element 17",
      type: "Biconcave Negative",
      nd: 1.90366,
      vd: 31.31,
      focalLengthMm: -51.941769,
      glass: "904313 class (vendor unresolved)",
      cemented: "D6",
    },
    {
      id: 18,
      name: "L18",
      label: "Element 18",
      type: "Negative Meniscus",
      nd: 1.83481,
      vd: 42.72,
      focalLengthMm: -40.556861,
      glass: "835427 class (vendor unresolved)",
    },
    {
      id: 19,
      name: "L19",
      label: "Element 19",
      type: "Biconcave Negative",
      nd: 1.48749,
      vd: 70.44,
      focalLengthMm: -39.411651,
      glass: "487704 class (vendor unresolved)",
      cemented: "D7",
    },
    {
      id: 20,
      name: "L20",
      label: "Element 20",
      type: "Biconvex Positive",
      nd: 1.72047,
      vd: 34.71,
      focalLengthMm: 35.612416,
      glass: "720347 class (vendor unresolved)",
      cemented: "D7",
    },
  ],

  surfaces: [
    { label: "1", R: 426.3567, d: 3.0, sd: 47.0, medium: 1 },
    { label: "2", R: 159.9066, d: 10.07, sd: 47.2, medium: 2 },
    { label: "4", R: -684.4955, d: 0.3, sd: 47.0 },
    { label: "5", R: 140.0775, d: 9.1, sd: 47.0, medium: 3 },
    { label: "6", R: 8733.4134, sd: 45.0 },
    { label: "7", R: 558.1944, d: 4.4, sd: 19.0, medium: 4 },
    { label: "8", R: -61.1413, d: 1.61, sd: 19.0, medium: 5 },
    { label: "10", R: 177.9802, d: 2.6, sd: 18.5 },
    { label: "11", R: 583.7869, d: 1.5, sd: 18.2, medium: 6 },
    { label: "12", R: 50.6562, d: 3.41, sd: 18.0, medium: 7 },
    { label: "14", R: 142.9473, d: 3.7, sd: 17.5 },
    { label: "15", R: -73.851, d: 1.5, sd: 17.3, medium: 8 },
    { label: "16", R: 515.2175, sd: 17.3 },
    { label: "17", R: 432.7323, d: 4.1, sd: 17.5, medium: 9 },
    { label: "18", R: -112.931, d: 0.2, sd: 17.5 },
    { label: "19", R: 73.5789, d: 5.2184, sd: 17.5, medium: 10 },
    { label: "20", R: -95.0713, d: 0.2, sd: 17.3 },
    { label: "21", R: 87.0854, d: 5.1506, sd: 17.3, medium: 11 },
    { label: "22", R: -66.1655, d: 1.51, sd: 17.0, medium: 12 },
    { label: "24", R: -710.1255, d: 12.55, sd: 16.5 },
    { label: "25", R: -236.4657, d: 0.9, sd: 14.2, medium: 13 },
    { label: "26", R: 27.5546, d: 4.1689, sd: 14.2, medium: 14 },
    { label: "28", R: 99.2354, d: 4.55, sd: 13.7 },
    { label: "STO", R: "flat" },
    { label: "30", R: 65.1174, d: 4.1342, sd: 13.2, medium: 15 },
    { label: "31", R: -65.1174, d: 0.2, sd: 13.0 },
    { label: "32", R: 50.5972, d: 5.4, sd: 13.0, medium: 16 },
    { label: "33", R: -48.143, d: 1.31, sd: 12.5, medium: 17 },
    { label: "35", R: 1899.0359, sd: 12.3 },
    { label: "37", R: 113.8672, d: 2.28, sd: 14.0, medium: 18 },
    { label: "38", rimCutDepthMm: 3.36, R: 25.8597, d: 6.9561, sd: 14.0 },
    { label: "39", R: -55.4034, d: 1.3, sd: 14.5, medium: 19 },
    { label: "40", R: 29.6386, d: 5.91, sd: 15.0, medium: 20 },
    { label: "42", R: -175.0744, sd: 15.0 },
  ],

  zoom: {
    // (moved from publishedStations) The close-focus row is source-tabulated.
    stations: [
      {
        focalLengthMm: 152.1633,
        nominalFNumber: 4.994152,
        label: "Wide",
        published: true,
        publishedFocus: [1],
      },
      {
        focalLengthMm: 297.4851,
        nominalFNumber: 5.871856,
        published: true,
        publishedFocus: [1],
      },
      {
        focalLengthMm: 582.52,
        nominalFNumber: 6.540615,
        label: "Tele",
        published: true,
        publishedFocus: [1],
      },
    ],
    apertureModel: "fixed-iris",
  },

  focus: {
    closeFocusM: 2.7,
    description:
      "PUBLISHED inner focus: G4 moves objectward at close focus; source D29/D36 pairs conserve their sum at each zoom position.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 2399.28,
        distanceReference: "first-surface",
        source:
          "US 10,545,321 B2, Example 4, Table 12 (PDF p. 31, col. 16), f=152.1633 column: D(0)=2399.28 mm, D(29)=26.1916, D(36)=15.2450 mm. The preceding paragraph defines D(0) from the front surface of the first lens piece to the object; Table 11 retains D(6)=64.0000, D(16)=34.0551, D(42)=51.0000 mm.",
      },
      {
        zoomStation: 1,
        keyframe: 1,
        objectDistanceMm: 2352.02,
        distanceReference: "first-surface",
        source:
          "US 10,545,321 B2, Example 4, Table 12 (PDF p. 31, col. 16), f=297.4851 column: D(0)=2352.02 mm, D(29)=13.2535, D(36)=12.2138 mm. The preceding paragraph defines D(0) from the front surface of the first lens piece to the object; Table 11 retains D(6)=111.2643, D(16)=23.2139, D(42)=77.8106 mm.",
      },
      {
        zoomStation: 2,
        keyframe: 1,
        objectDistanceMm: 2320.84,
        distanceReference: "first-surface",
        source:
          "US 10,545,321 B2, Example 4, Table 12 (PDF p. 31, col. 16), f=582.5200 column: D(0)=2320.84 mm, D(29)=12.8804, D(36)=13.6835 mm. The preceding paragraph defines D(0) from the front surface of the first lens piece to the object; Table 11 retains D(6)=142.4400, D(16)=2.0400, D(42)=97.8880 mm.",
      },
    ],
  },

  gaps: {
    "6": {
      label: "D6",
      values: [
        [64.0, 64.0],
        [111.2643, 111.2643],
        [142.44, 142.44],
      ],
    },
    "16": {
      label: "D16",
      values: [
        [34.0551, 34.0551],
        [23.2139, 23.2139],
        [2.04, 2.04],
      ],
    },
    STO: {
      label: "D29",
      values: [
        [27.798, 26.1916],
        [17.1857, 13.2535],
        [24.0639, 12.8804],
      ],
    },
    "35": {
      label: "D36",
      values: [
        [13.6386, 15.245],
        [8.2816, 12.2138],
        [2.5, 13.6835],
      ],
    },
    "42": {
      label: "D42",
      values: [
        [51.0, 51.0],
        [77.8106, 77.8106],
        [97.888, 97.888],
      ],
    },
  },

  aperture: {
    fStops: [5, 5.6, 6.3, 8, 11, 16, 22, 32, 40],
    maxFNumber: 40,
    blades: 9,
  },

  /* ── Rear plate (patent Table 10 surfaces 43–44): traced, not drawn ── */
  rearPlates: [
    {
      thicknessMm: 2.0,
      nd: 1.5168,
      vd: 64.2,
      glass: "N-BK7",
      gapAfterMm: 1.0,
      source: "US 10,545,321 B2, Example 4 Table 10 surfaces 43–44",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent's table ends with a flat plate ahead of the image plane without saying what it is. It stands 1 mm ahead of the image, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "6" },
    { text: "G2", fromSurface: "7", toSurface: "16" },
    { text: "G3", fromSurface: "17", toSurface: "28" },
    { text: "G4", fromSurface: "30", toSurface: "35" },
    { text: "G5", fromSurface: "37", toSurface: "42" },
  ],
  doublets: [
    { text: "D1", fromSurface: "1", toSurface: "4" },
    { text: "D2", fromSurface: "7", toSurface: "10" },
    { text: "D3", fromSurface: "11", toSurface: "14" },
    { text: "D4", fromSurface: "21", toSurface: "24" },
    { text: "D5 (VC)", fromSurface: "25", toSurface: "28" },
    { text: "D6", fromSurface: "32", toSurface: "35" },
    { text: "D7", fromSurface: "39", toSurface: "42" },
  ],

  layout: { yScFill: 0.55 },
} satisfies LensDataV2Input;

export default LENS_DATA;
