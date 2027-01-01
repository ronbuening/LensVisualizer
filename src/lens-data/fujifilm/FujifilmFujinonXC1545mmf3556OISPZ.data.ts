import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * FUJIFILM FUJINON XC 15-45mm f/3.5-5.6 OIS PZ — JP 2021-15312 A, Example 3.
 *
 * Source model: 10 powered elements in four functional zoom groups (G1− / G2+ / G3− / G4+).
 * Physical construction: 10 elements in 9 air-separated groups; L2b+L2c is cemented.
 * Zoom: G1, G2, and G3 move; G4 is fixed. G1 reverses direction between MID and TELE.
 * Focus status: PUBLISHED. Only G3 moves for focus. The modeled close endpoint is the patent's
 * 1 m object-from-image-plane state, not the production minimum-focus distance; no MFD extrapolation is used.
 *
 * Source PP plate (surfaces 21–22) is traced through rearPlates and hidden from the diagram.
 * Its physical path is 7.33 mm air + 2.85 mm glass + 2.41 mm air (Tables 9 and 11).
 * No uniform scale is applied. Fujifilm KA=1 maps to LensVisualizer K=0 on all six aspheres.
 *
 * Semi-diameters are estimated from the exact patent section at 600 dpi, excluding
 * mechanical shoulders, leaders, rays, and motion arrows. Geometry limits cap the
 * steep rear front-group surface and focusing asphere where a literal figure fit fails.
 * Surface 8 is raised from 4.8 to 5.6 mm to pass the stated on-axis W/M/T beams;
 * Figure 3 draws L2a stepped, so surface 7 retains its 7.2 mm rim. All six aspheres
 * retain the printed Table 12 coefficients and rims below their first turnovers.
 * Outer-field Rimmer localization remains unresolved; see the sibling audit log.
 *
 * The patent does not publish a physical diaphragm diameter. The stop radius is derived from the
 * design f-number at each zoom station. The station nominalFNumber values carry the modeled W/M/T
 * targets; agreement with those targets is calibration, not independent diaphragm metrology.
 */

const LENS_DATA = {
  schema: 2,
  key: "fujifilm-fujinon-xc-15-45mm-f35-56-ois-pz",
  maker: "Fujifilm",
  name: "FUJIFILM FUJINON XC 15-45mm f/3.5-5.6 OIS PZ",
  subtitle: "JP 2021-15312 A Example 3 — strong production match; not maker-confirmed",

  catalog: {
    lensMounts: ["fujifilm-x"],
    imageFormat: "aps-c",
    specs: [
      "MARKETED 15-45mm f/3.5-5.6",
      "DESIGN 15.33-43.72mm f/3.58-5.76",
      "10 ELEMENTS / 9 PHYSICAL GROUPS",
      "4 FUNCTIONAL ZOOM GROUPS",
      "3 ASPHERICAL ELEMENTS / 6 ASPHERICAL SURFACES",
      "OIS + INNER FOCUS",
    ],
    elementCount: 10,
    groupCount: 9, // physical air-separated groups; patent functional zoom groups are G1-G4
    focalLengthMm: { marketing: [15, 45], design: [15.325952558795281, 43.73379857553243] },
    fNumber: {
      marketing: 3.5, // wide-end marketed maximum; the full range is in specs
      design: 3.58, // wide-end modeled value; nominalFno carries all three states
    },
  },

  source: {
    patentNumber: "JP 2021-15312 A",
    example: { label: "Example 3", id: "3" },
    patentYear: 2021,
    authors: ["Ryosuke Nagami"],
    assignees: ["Fujifilm Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L1a",
      label: "Element L1a",
      type: "Negative Meniscus",
      nd: 1.95375,
      vd: 32.32,
      indexReference: "d",
      focalLengthMm: -21.8776051137,
      glass: "TAFD45-equivalent coordinate class (HOYA; supplier unconfirmed)",
      apd: false,
      role: "Front negative element of functional group G1.",
      diagramLabel: "L1a",
    },
    {
      id: 2,
      name: "L1b",
      label: "Element L1b",
      type: "Biconcave Negative (2× Asph)",
      nd: 1.53409,
      vd: 55.89,
      indexReference: "d",
      focalLengthMm: -57.6525864064,
      glass: "Unmatched (nd=1.53409, vd=55.89; 534559 coordinate class)",
      apd: false,
      role: "Second negative element of G1; both surfaces are aspherical.",
      diagramLabel: "L1b",
    },
    {
      id: 3,
      name: "L1c",
      label: "Element L1c",
      type: "Positive Meniscus",
      nd: 1.94595,
      vd: 17.98,
      indexReference: "d",
      focalLengthMm: 46.1507971439,
      glass: "FDS18-equivalent coordinate class (HOYA; supplier unconfirmed)",
      apd: false,
      role: "Positive rear element of G1.",
      diagramLabel: "L1c",
    },
    {
      id: 4,
      name: "L2a",
      label: "Element L2a",
      type: "Positive Meniscus",
      nd: 1.62041,
      vd: 60.29,
      indexReference: "d",
      focalLengthMm: 24.0448044311,
      glass: "S-BSM16-equivalent coordinate (OHARA; supplier unconfirmed)",
      apd: false,
      role: "Front positive element of functional group G2, immediately object-side of the stop.",
      diagramLabel: "L2a",
    },
    {
      id: 5,
      name: "L2b",
      label: "Element L2b",
      type: "Biconvex Positive",
      nd: 1.53775,
      vd: 74.70,
      indexReference: "d",
      focalLengthMm: 15.8916787165,
      glass: "S-FPM3-equivalent coordinate (OHARA; supplier unconfirmed)",
      apd: "inferred",
      apdNote:
        "S-FPM3 catalog curve gives delta PgF about +0.0212 against the project normal line; inferred material class, not patent-listed APD or supplier identity.",
      role: "Positive member of the cemented L2b+L2c pair in G2.",
      diagramLabel: "L2b",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L2c",
      label: "Element L2c",
      type: "Biconcave Negative",
      nd: 1.62588,
      vd: 35.70,
      indexReference: "d",
      focalLengthMm: -10.6741109285,
      glass: "F13 (CDGM) — coordinate-compatible spectral proxy; supplier unspecified",
      apd: false,
      role: "Negative member of the cemented L2b+L2c pair in G2.",
      diagramLabel: "L2c",
      cemented: "C1",
    },
    {
      id: 7,
      name: "L2d",
      label: "Element L2d",
      type: "Positive Meniscus (2× Asph)",
      nd: 1.58313,
      vd: 59.38,
      indexReference: "d",
      focalLengthMm: 107.626122634,
      glass: "S-BAL42-equivalent coordinate (OHARA; supplier unconfirmed)",
      apd: false,
      role: "Aspherical positive element in G2.",
      diagramLabel: "L2d",
    },
    {
      id: 8,
      name: "L2e",
      label: "Element L2e",
      type: "Biconvex Positive",
      nd: 1.49700,
      vd: 81.61,
      indexReference: "d",
      focalLengthMm: 35.5054288237,
      glass: "H-FK61 (CDGM) — coordinate-compatible spectral proxy; supplier unspecified",
      apd: "inferred",
      apdNote:
        "H-FK61 catalog curve gives delta PgF about +0.0315 against the project normal line; inferred material class, not patent-listed APD or supplier identity.",
      role: "Single positive OIS element in G2; translated laterally for stabilization.",
      diagramLabel: "L2e",
    },
    {
      id: 9,
      name: "L3a",
      label: "Element L3a",
      type: "Biconcave Negative (2× Asph)",
      nd: 1.58313,
      vd: 59.38,
      indexReference: "d",
      focalLengthMm: -38.4334277248,
      glass: "S-BAL42-equivalent coordinate (OHARA; supplier unconfirmed)",
      apd: false,
      role: "Single negative inner-focus element; only G3 moves during focusing.",
      diagramLabel: "L3a",
    },
    {
      id: 10,
      name: "L4a",
      label: "Element L4a",
      type: "Biconvex Positive",
      nd: 1.80400,
      vd: 46.53,
      indexReference: "d",
      focalLengthMm: 54.3694713726,
      glass: "S-LAH65VS-equivalent coordinate (OHARA; supplier unconfirmed)",
      apd: false,
      role: "Single positive element of fixed functional group G4.",
      diagramLabel: "L4a",
    },
  ],

  surfaces: [
    { label: "1", R: 33.295, d: 1.5, sd: 15, medium: 1 },
    { label: "2", R: 12.545, d: 6.8, sd: 10 },
    {
      label: "3A",
      R: -166.671,
      d: 1.25,
      sd: 10,
      medium: 2,
      asphere: {
        K: 0,
        A4: -1.9140163e-5,
        A6: 8.7532733e-6,
        A8: 4.0773420e-8,
        A10: -9.4877383e-13,
        A12: -2.3438579e-12,
        A14: 4.7956714e-15,
        A16: -6.1312681e-17,
        A18: 4.4360739e-19,
        A20: -2.7150711e-21,
        A5: -2.0582766e-5,
        A7: -1.2534038e-6,
        A9: 4.0704728e-9,
        A11: -1.3786661e-11,
        A13: 7.0378998e-14,
        A15: 6.5570093e-16,
        A17: -3.1119018e-19,
        A19: 8.8956009e-21,
      },
    },
    {
      label: "4A",
      R: 37.868,
      d: 0.62,
      sd: 10,
      asphere: {
        K: 0,
        A4: -8.9669372e-5,
        A6: -1.2563822e-7,
        A8: -2.5960056e-8,
        A10: 3.0865462e-10,
        A12: -2.7120098e-12,
        A14: 5.5221688e-16,
        A16: 1.3658555e-16,
        A18: -7.0655118e-19,
        A20: 8.6449700e-21,
        A5: 1.2120440e-5,
        A7: -6.0303929e-8,
        A9: 2.0308435e-9,
        A11: 2.5785525e-12,
        A13: -2.3213883e-13,
        A15: 1.5262265e-15,
        A17: 6.8029137e-18,
        A19: -1.5783086e-19,
      },
    },
    { label: "5", R: 28.348, d: 2.42, sd: 11.5, medium: 3 },
    { label: "6", R: 77.488, sd: 11.5 },
    { label: "7", R: 14.05, d: 3.25, sd: 7.2, medium: 4 },
    { label: "8", R: 220.173, d: 2.0, sd: 5.6 },
    // radius derived from the design f-number at each zoom station.
    { label: "STO", R: "flat", d: 1.41 },
    { label: "10", R: 16.454, d: 3.51, sd: 6, medium: 5 },
    { label: "11", R: -16.454, d: 0.88, sd: 6, medium: 6 },
    { label: "12", R: 11.479, d: 0.29, sd: 6 },
    {
      label: "13A",
      R: 8.654,
      d: 0.85,
      sd: 4.7,
      medium: 7,
      asphere: {
        K: 0,
        A4: -5.7885505e-5,
        A6: 3.0080467e-5,
        A8: -3.4363745e-6,
        A10: 1.2992400e-7,
        A12: -8.1095113e-9,
        A14: -1.5186113e-10,
        A16: 1.8124262e-11,
        A18: -1.1634526e-12,
        A20: 5.1481080e-14,
        A5: -4.5028218e-5,
        A7: -5.6206804e-6,
        A9: 6.7064995e-7,
        A11: 5.4385873e-9,
        A13: -1.0069337e-9,
        A15: 2.7601121e-11,
        A17: 6.8738032e-12,
        A19: -3.5841100e-13,
      },
    },
    {
      label: "14A",
      R: 9.675,
      d: 2.0,
      sd: 4.7,
      asphere: {
        K: 0,
        A4: 2.4485462e-4,
        A6: 5.6570853e-5,
        A8: 3.1442298e-7,
        A10: -2.6354143e-8,
        A12: 4.7006529e-9,
        A14: 2.4725126e-10,
        A16: -3.3900876e-11,
        A18: 2.0945668e-12,
        A20: -1.4616295e-13,
        A5: -1.4110635e-4,
        A7: -1.2286182e-5,
        A9: 4.9931822e-8,
        A11: -4.8123943e-9,
        A13: 7.8000672e-10,
        A15: -1.1394066e-10,
        A17: -3.6498853e-12,
        A19: 7.3243178e-13,
      },
    },
    { label: "15", R: 25.665, d: 2.14, sd: 6, medium: 8 },
    { label: "16", R: -54.915, sd: 6 },
    {
      label: "17A",
      R: -23.396,
      d: 0.75,
      sd: 6.5,
      medium: 9,
      asphere: {
        K: 0,
        A4: 8.7676592e-4,
        A6: -1.1057738e-5,
        A8: 3.9148966e-7,
        A10: -2.3030362e-8,
        A12: 4.6251920e-10,
        A14: 4.2888450e-12,
        A16: 3.0620564e-13,
        A18: 3.2062861e-15,
        A20: 8.6893598e-17,
        A5: -1.2912489e-4,
        A7: 3.5517914e-6,
        A9: -5.1672445e-8,
        A11: 8.0622832e-10,
        A13: -1.0569499e-11,
        A15: -1.9088366e-12,
        A17: -3.4565295e-14,
        A19: -8.4800996e-16,
      },
    },
    {
      label: "18A",
      R: 538.989,
      sd: 6.5,
      asphere: {
        K: 0,
        A4: 8.4593296e-4,
        A6: -1.0893908e-5,
        A8: 3.6642342e-7,
        A10: 1.3845027e-9,
        A12: -2.5830497e-10,
        A14: 1.4336896e-11,
        A16: -3.4550528e-13,
        A18: -2.8207885e-15,
        A20: -1.1386512e-16,
        A5: -1.0174404e-4,
        A7: 1.6115318e-6,
        A9: -6.6077822e-9,
        A11: -2.6787740e-9,
        A13: 2.4784233e-11,
        A15: 2.0857507e-12,
        A17: -5.5890953e-14,
        A19: 2.0201792e-15,
      },
    },
    { label: "19", R: 199.78, d: 3.13, sd: 14.2, medium: 10 },
    // Physical gap to the source PP plate, traced via rearPlates.
    { label: "20", R: -55.566, d: 7.33, sd: 14.2 },
  ],

  zoom: {
    // (moved from publishedStations) The close-focus row is source-tabulated.
    stations: [
      { focalLengthMm: 15.33, nominalFNumber: 3.58, label: "Wide", published: true, publishedFocus: [1] },
      { focalLengthMm: 25.78, nominalFNumber: 4.22, published: true, publishedFocus: [1] },
      { focalLengthMm: 43.72, nominalFNumber: 5.76, label: "Tele", published: true, publishedFocus: [1] },
    ],
  },

  focus: {
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 1000,
        distanceReference: "image-plane",
        source:
          "JP2021015312A, Example 3, Table 11, 有限距離物体合焦時; ¶0059 defines finite state; WIDE: DD[6]=24.57, DD[16]=2.63, DD[18]=6.88 mm (PDF p.11 (printed p.11), ¶0059; gaps PDF p.19 (printed p.19)): 像面から１ｍの距離の物体に合焦時.",
      },
      {
        zoomStation: 1,
        keyframe: 1,
        objectDistanceMm: 1000,
        distanceReference: "image-plane",
        source:
          "JP2021015312A, Example 3, Table 11, 有限距離物体合焦時; ¶0059 defines finite state; MID: DD[6]=10.26, DD[16]=5.87, DD[18]=12.76 mm (PDF p.11 (printed p.11), ¶0059; gaps PDF p.19 (printed p.19)): 像面から１ｍの距離の物体に合焦時.",
      },
      {
        zoomStation: 2,
        keyframe: 1,
        objectDistanceMm: 1000,
        distanceReference: "image-plane",
        source:
          "JP2021015312A, Example 3, Table 11, 有限距離物体合焦時; ¶0059 defines finite state; TELE: DD[6]=0.34, DD[16]=13.68, DD[18]=16.96 mm (PDF p.11 (printed p.11), ¶0059; gaps PDF p.19 (printed p.19)): 像面から１ｍの距離の物体に合焦時.",
      },
    ],
    closeFocusM: 1.0,
    description: "PUBLISHED: G3 focuses from infinity to the patent 1 m state only; this is not the production MFD.",
  },

  gaps: {
    "6": {
      label: "DD6 (zoom)",
      values: [
        [24.57, 24.57],
        [10.26, 10.26],
        [0.34, 0.34],
      ],
    },
    "16": {
      label: "DD16 (zoom + focus)",
      values: [
        [2.38, 2.63],
        [5.33, 5.87],
        [12.39, 13.68],
      ],
    },
    "18A": {
      label: "DD18 (zoom + focus)",
      values: [
        [7.13, 6.88],
        [13.3, 12.76],
        [18.25, 16.96],
      ],
    },
  },

  aperture: { fStops: [4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 7 },

  rearPlates: [
    {
      label: "PP",
      thicknessMm: 2.85,
      nd: 1.51633,
      vd: 64.14,
      glass: "S-BSL7 — coordinate-compatible spectral proxy; supplier unspecified",
      gapAfterMm: 2.41,
      source: "JP 2021-15312 A, Example 3 Tables 9 and 11, surfaces 21-22",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent describes PP, a plane-parallel optical member between the lens and the image plane, as standing for camera-side cover glass and filters.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "G1 (-)", fromSurface: "1", toSurface: "6" },
    { text: "G2 (+ / OIS)", fromSurface: "7", toSurface: "16" },
    { text: "G3 (- / FOCUS)", fromSurface: "17A", toSurface: "18A" },
    { text: "G4 (+ / FIXED)", fromSurface: "19", toSurface: "20" },
  ],
  doublets: [{ text: "L2b+L2c", fromSurface: "10", toSurface: "12" }],

  layout: { yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
