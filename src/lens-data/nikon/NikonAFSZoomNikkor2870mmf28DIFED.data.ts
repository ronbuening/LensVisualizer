import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP 2000-221399 A, Example 1, Table 1. Dimensions are in millimetres.
 * The table gives the radii, d-line glass data, front asphere and infinity spacings
 * at 28.90, 50.00 and 68.00 mm. In the conic convention used here, K = κ − 1.
 * At 23 intermediate positions d13, d19 and the back focus follow straight lines
 * between the printed spacings, and d6 is calculated for a fixed film plane.
 * The stop travels with G3, 2 mm ahead of surface 14 as estimated from Figure 1.
 * Its opening follows f/2.9. Most clear radii come from Figure 1. The rear face
 * of L1 follows the printed edge thickness, and the two facing rims inside G3
 * clear the axial marginal ray while leaving air between the surfaces. Flat lands
 * carry the rear faces of L1 and L2 and the two facing G3 faces out to the element
 * edges drawn in Figure 1.
 */
const LENS_DATA = {
  schema: 2,
  key: "nikon-af-s-zoom-nikkor-28-70mm-f28d-if-ed",
  maker: "Nikon",
  name: "NIKON AF-S ZOOM-NIKKOR 28-70mm f/2.8 D IF-ED",
  visible: true,
  subtitle: "JP 2000-221399 A, Example 1 — Nikon / Fukuda",
  catalog: {
    lensMounts: [
      "nikon-f"
    ],
    imageFormat: "135-full-frame",
    elementCount: 15,
    groupCount: 11,
    focalLengthMm: {
      marketing: [
        28,
        70
      ],
      design: [
        28.9,
        67.98
      ]
    },
    fNumber: {
      marketing: 2.8,
      design: 2.9
    },
    specs: [
      "15 ELEMENTS / 11 GROUPS",
      "1 ASPHERICAL ELEMENT",
      "2 ED ELEMENTS",
      "DESIGN f = 28.90–67.98 mm",
      "DESIGN F/2.9"
    ],
    closeFocusM: {
      marketing: 0.7
    },
    imageCircleMm: 43.2
  },
  source: {
    patentNumber: "JP 2000-221399 A",
    patentYear: 2000,
    example: {
      label: "Example 1",
      id: "1"
    },
    authors: [
      "Naoko Fukuda"
    ],
    assignees: [
      "Nikon Corporation"
    ]
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus (1× Asph)",
      nd: 1.58913,
      vd: 61.09,
      indexReference: "d",
      glass: "S-BAL35",
      role: "The molded asphere on this negative meniscus shapes the wide-angle beam.",
      focalLengthMm: -97.59
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.603001,
      vd: 65.42,
      indexReference: "d",
      glass: "S-PHM53",
      role: "Adds negative power behind the front meniscus.",
      focalLengthMm: -55.6
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.860741,
      vd: 23.01,
      indexReference: "d",
      glass: "J-SFH2",
      role: "Offsets part of the first group’s negative power.",
      focalLengthMm: 125.58
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.713,
      vd: 53.93,
      indexReference: "d",
      glass: "LAC8",
      role: "Positive front singlet of the focusing group G2A.",
      focalLengthMm: 132.55
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 1.805182,
      vd: 25.35,
      indexReference: "d",
      glass: "J-SF6",
      role: "Dispersive negative member of the focusing doublet.",
      focalLengthMm: -48.98,
      cemented: "C1"
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.6172,
      vd: 54.01,
      indexReference: "d",
      glass: "BACED1",
      role: "Positive member of the focusing doublet.",
      focalLengthMm: 39.73,
      cemented: "C1"
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.748099,
      vd: 52.3,
      indexReference: "d",
      glass: "E-LAKH1",
      role: "Forms the rear subgroup G2B behind the focusing doublet.",
      focalLengthMm: 68.95
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Positive Meniscus",
      nd: 1.79631,
      vd: 40.9,
      indexReference: "d",
      glass: "Unmatched (nd 1.796310 / νd 40.90)",
      role: "Positive front member of the first doublet behind the stop.",
      focalLengthMm: 125.47,
      cemented: "C2"
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconcave Negative",
      nd: 1.58267,
      vd: 46.42,
      indexReference: "d",
      glass: "S-BAM3",
      role: "Gives the first doublet in G3 its net negative power.",
      focalLengthMm: -39.53,
      cemented: "C2"
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconcave Negative",
      nd: 1.5168,
      vd: 64.1,
      indexReference: "d",
      glass: "J-BK7A",
      role: "Negative front member of the second doublet in G3.",
      focalLengthMm: -44.22,
      cemented: "C3"
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Positive Meniscus",
      nd: 1.79504,
      vd: 28.56,
      indexReference: "d",
      glass: "J-LAFH3",
      role: "Balances L10 to give the second G3 doublet weak positive power.",
      focalLengthMm: 42.31,
      cemented: "C3"
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Negative Meniscus",
      nd: 1.716999,
      vd: 48.04,
      indexReference: "d",
      glass: "J-LAF3",
      role: "Negative member of the front doublet in the rear group.",
      focalLengthMm: -60.19,
      cemented: "C4"
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.52,
      indexReference: "d",
      glass: "J-FKH1",
      role: "Positive low-dispersion member of the rear group’s cemented doublet.",
      focalLengthMm: 38.98,
      apd: "inferred",
      apdNote: "Nikon identifies production element 13 as ED glass. Its position and Abbe number agree with Example 1.",
      cemented: "C4"
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.52,
      indexReference: "d",
      glass: "J-FKH1",
      role: "Adds positive power in the rear group with low dispersion.",
      focalLengthMm: 57.65,
      apd: "inferred",
      apdNote: "Nikon identifies production element 14 as ED glass. Its position and Abbe number agree with Example 1."
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Negative Meniscus",
      nd: 1.860741,
      vd: 23.01,
      indexReference: "d",
      glass: "J-SFH2",
      role: "Negative rear meniscus following the two positive ED elements.",
      focalLengthMm: -84.94
    }
  ],
  surfaces: [
    {
      label: "1A",
      R: 67.3458,
      sd: 29.5,
      medium: 1,
      d: 3,
      asphere: {
        K: 0.3833,
        A3: -2.0769e-06,
        A4: 1.2131e-06,
        A5: 5.9076e-09,
        A6: -1.1362e-10,
        A7: 1.3887e-11,
        A8: 3.7596e-13,
        A9: -4.8676e-14,
        A10: 1.1163e-15
      }
    },
    {
      label: "2",
      R: 30.5027,
      sd: 23.55,
      rimExtensionSd: 29.5,
      d: 15.2
    },
    {
      label: "3",
      R: -99.7243,
      sd: 23.8,
      medium: 2,
      d: 2.5
    },
    {
      label: "4",
      R: 50.9837,
      sd: 20.4,
      rimExtensionSd: 23.8,
      d: 1
    },
    {
      label: "5",
      R: 46.7997,
      sd: 22,
      medium: 3,
      d: 4.2
    },
    {
      label: "6",
      R: 79.1068,
      sd: 22
    },
    {
      label: "7",
      R: 80.1248,
      sd: 16.5,
      medium: 4,
      d: 3.5
    },
    {
      label: "8",
      R: 516.8586,
      sd: 16.5,
      d: 0.1
    },
    {
      label: "9",
      R: 115.5762,
      sd: 17,
      medium: 5,
      d: 1.5
    },
    {
      label: "10",
      R: 29.2322,
      sd: 17,
      medium: 6,
      d: 7
    },
    {
      label: "11",
      R: -138.1626,
      sd: 17,
      d: 7.198
    },
    {
      label: "12",
      R: 47.7723,
      sd: 17.55,
      medium: 7,
      d: 4.2
    },
    {
      label: "13",
      R: 622.346,
      sd: 17.55
    },
    {
      label: "STO",
      R: "flat",
      d: 2
    },
    {
      label: "14",
      R: -59.4951,
      sd: 13,
      medium: 8,
      d: 2.5
    },
    {
      label: "15",
      R: -37.9847,
      sd: 13,
      medium: 9,
      d: 1.5
    },
    {
      label: "16",
      R: 59.3537,
      sd: 11.93,
      rimExtensionSd: 13,
      d: 2.15
    },
    {
      label: "17",
      R: -94.7292,
      sd: 11.94,
      rimExtensionSd: 13.25,
      medium: 10,
      d: 1.5
    },
    {
      label: "18",
      R: 30.2776,
      sd: 13.25,
      medium: 11,
      d: 3.7
    },
    {
      label: "19",
      R: 286.5111,
      sd: 13.25
    },
    {
      label: "20",
      R: 297.322,
      sd: 14.75,
      medium: 12,
      d: 1.5
    },
    {
      label: "21",
      R: 37.6085,
      sd: 14.75,
      medium: 13,
      d: 7
    },
    {
      label: "22",
      R: -37.6085,
      sd: 14.75,
      d: 0.1
    },
    {
      label: "23",
      R: 56.3467,
      sd: 17.05,
      medium: 14,
      d: 6.2
    },
    {
      label: "24",
      R: -56.3467,
      sd: 17.05,
      d: 4
    },
    {
      label: "25",
      R: -33.0085,
      sd: 17.05,
      medium: 15,
      d: 2
    },
    {
      label: "26",
      R: -61.8625,
      sd: 17.05
    }
  ],
  zoom: {
    stations: [
      {
        focalLengthMm: 28.9,
        label: "Wide",
        published: true
      },
      {
        focalLengthMm: 30.3229,
        published: false
      },
      {
        focalLengthMm: 31.738,
        published: false
      },
      {
        focalLengthMm: 33.1497,
        published: false
      },
      {
        focalLengthMm: 34.5586,
        published: false
      },
      {
        focalLengthMm: 35.9651,
        published: false
      },
      {
        focalLengthMm: 37.3697,
        published: false
      },
      {
        focalLengthMm: 38.7728,
        published: false
      },
      {
        focalLengthMm: 40.1748,
        published: false
      },
      {
        focalLengthMm: 41.5763,
        published: false
      },
      {
        focalLengthMm: 42.9777,
        published: false
      },
      {
        focalLengthMm: 44.3794,
        published: false
      },
      {
        focalLengthMm: 45.782,
        published: false
      },
      {
        focalLengthMm: 47.1858,
        published: false
      },
      {
        focalLengthMm: 48.5914,
        published: false
      },
      {
        focalLengthMm: 50,
        published: true
      },
      {
        focalLengthMm: 51.7724,
        published: false
      },
      {
        focalLengthMm: 53.5492,
        published: false
      },
      {
        focalLengthMm: 55.3303,
        published: false
      },
      {
        focalLengthMm: 57.1163,
        published: false
      },
      {
        focalLengthMm: 58.908,
        published: false
      },
      {
        focalLengthMm: 60.7063,
        published: false
      },
      {
        focalLengthMm: 62.5117,
        published: false
      },
      {
        focalLengthMm: 64.3251,
        published: false
      },
      {
        focalLengthMm: 66.1473,
        published: false
      },
      {
        focalLengthMm: 68,
        label: "Tele",
        published: true
      }
    ]
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.001 mm of paraxial focus across the modeled zoom stations.",
  },
  focus: {
    closeFocusM: 1e15,
    description: "The model is focused at infinity. For closer subjects, G2A moves toward the film and narrows the 7.198 mm gap to G2B. The patent gives no near-focus spacings. The production lens focuses to 0.7 m in its normal range and to 0.5 m in its macro range, measured from the film plane."
  },
  gaps: {
    "6": {
      label: "d6",
      values: [
        [
          41.879,
          41.879
        ],
        [
          38.4795,
          38.4795
        ],
        [
          35.4002,
          35.4002
        ],
        [
          32.5985,
          32.5985
        ],
        [
          30.039,
          30.039
        ],
        [
          27.6918,
          27.6918
        ],
        [
          25.5319,
          25.5319
        ],
        [
          23.5382,
          23.5382
        ],
        [
          21.6924,
          21.6924
        ],
        [
          19.9789,
          19.9789
        ],
        [
          18.3844,
          18.3844
        ],
        [
          16.8971,
          16.8971
        ],
        [
          15.5068,
          15.5068
        ],
        [
          14.2045,
          14.2045
        ],
        [
          12.9824,
          12.9824
        ],
        [
          11.834,
          11.834
        ],
        [
          10.4505,
          10.4505
        ],
        [
          9.1655,
          9.1655
        ],
        [
          7.9687,
          7.9687
        ],
        [
          6.8519,
          6.8519
        ],
        [
          5.8077,
          5.8077
        ],
        [
          4.8295,
          4.8295
        ],
        [
          3.9117,
          3.9117
        ],
        [
          3.0492,
          3.0492
        ],
        [
          2.2374,
          2.2374
        ],
        [
          1.472,
          1.472
        ]
      ]
    },
    "13": {
      label: "d13 to stop",
      values: [
        [
          2.207,
          2.207
        ],
        [
          3.0384,
          3.0384
        ],
        [
          3.8698,
          3.8698
        ],
        [
          4.7012,
          4.7012
        ],
        [
          5.5326,
          5.5326
        ],
        [
          6.364,
          6.364
        ],
        [
          7.1954,
          7.1954
        ],
        [
          8.0268,
          8.0268
        ],
        [
          8.8582,
          8.8582
        ],
        [
          9.6896,
          9.6896
        ],
        [
          10.521,
          10.521
        ],
        [
          11.3524,
          11.3524
        ],
        [
          12.1838,
          12.1838
        ],
        [
          13.0152,
          13.0152
        ],
        [
          13.8466,
          13.8466
        ],
        [
          14.678,
          14.678
        ],
        [
          15.5937,
          15.5937
        ],
        [
          16.5094,
          16.5094
        ],
        [
          17.4251,
          17.4251
        ],
        [
          18.3408,
          18.3408
        ],
        [
          19.2565,
          19.2565
        ],
        [
          20.1722,
          20.1722
        ],
        [
          21.0879,
          21.0879
        ],
        [
          22.0036,
          22.0036
        ],
        [
          22.9193,
          22.9193
        ],
        [
          23.835,
          23.835
        ]
      ]
    },
    "19": {
      label: "d19",
      values: [
        [
          14.295,
          14.295
        ],
        [
          13.801,
          13.801
        ],
        [
          13.307,
          13.307
        ],
        [
          12.813,
          12.813
        ],
        [
          12.319,
          12.319
        ],
        [
          11.825,
          11.825
        ],
        [
          11.331,
          11.331
        ],
        [
          10.837,
          10.837
        ],
        [
          10.343,
          10.343
        ],
        [
          9.849,
          9.849
        ],
        [
          9.355,
          9.355
        ],
        [
          8.861,
          8.861
        ],
        [
          8.367,
          8.367
        ],
        [
          7.873,
          7.873
        ],
        [
          7.379,
          7.379
        ],
        [
          6.885,
          6.885
        ],
        [
          6.403,
          6.403
        ],
        [
          5.921,
          5.921
        ],
        [
          5.439,
          5.439
        ],
        [
          4.957,
          4.957
        ],
        [
          4.475,
          4.475
        ],
        [
          3.993,
          3.993
        ],
        [
          3.511,
          3.511
        ],
        [
          3.029,
          3.029
        ],
        [
          2.547,
          2.547
        ],
        [
          2.065,
          2.065
        ]
      ]
    },
    "26": {
      label: "Bf",
      values: [
        [
          40.001,
          40.001
        ],
        [
          40.5891,
          40.5891
        ],
        [
          41.1771,
          41.1771
        ],
        [
          41.7652,
          41.7652
        ],
        [
          42.3533,
          42.3533
        ],
        [
          42.9413,
          42.9413
        ],
        [
          43.5294,
          43.5294
        ],
        [
          44.1175,
          44.1175
        ],
        [
          44.7055,
          44.7055
        ],
        [
          45.2936,
          45.2936
        ],
        [
          45.8817,
          45.8817
        ],
        [
          46.4697,
          46.4697
        ],
        [
          47.0578,
          47.0578
        ],
        [
          47.6459,
          47.6459
        ],
        [
          48.2339,
          48.2339
        ],
        [
          48.822,
          48.822
        ],
        [
          49.7252,
          49.7252
        ],
        [
          50.6284,
          50.6284
        ],
        [
          51.5316,
          51.5316
        ],
        [
          52.4348,
          52.4348
        ],
        [
          53.338,
          53.338
        ],
        [
          54.2412,
          54.2412
        ],
        [
          55.1444,
          55.1444
        ],
        [
          56.0476,
          56.0476
        ],
        [
          56.9508,
          56.9508
        ],
        [
          57.854,
          57.854
        ]
      ]
    }
  },
  aperture: {
    nominalFNumber: 2.9,
    fStops: [
      2.8,
      4,
      5.6,
      8,
      11,
      16,
      22
    ],
    maxFNumber: 22,
    blades: 9,
    bladeRoundedness: 1
  },
  groups: [
    {
      text: "G1",
      fromSurface: "1A",
      toSurface: "6"
    },
    {
      text: "G2A (focus)",
      fromSurface: "7",
      toSurface: "11"
    },
    {
      text: "G2B",
      fromSurface: "12",
      toSurface: "13"
    },
    {
      text: "G3",
      fromSurface: "14",
      toSurface: "19"
    },
    {
      text: "G4",
      fromSurface: "20",
      toSurface: "26"
    }
  ],
  doublets: [
    {
      text: "C1",
      fromSurface: "9",
      toSurface: "11"
    },
    {
      text: "C2",
      fromSurface: "14",
      toSurface: "16"
    },
    {
      text: "C3",
      fromSurface: "17",
      toSurface: "19"
    },
    {
      text: "C4",
      fromSurface: "20",
      toSurface: "22"
    }
  ],
  layout: {
    yScFill: 0.65
  },
  checks: {
    gapSagFrac: 0.95
  }
} satisfies LensDataV2Input;

export default LENS_DATA;
