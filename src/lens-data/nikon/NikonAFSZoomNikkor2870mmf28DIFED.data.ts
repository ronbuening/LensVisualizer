import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP 2000-221399 A, Example 1, Table 1. Dimensions are in millimetres.
 * The table gives the radii, d-line glass data, front asphere and infinity spacings
 * at 28.90, 50.00 and 68.00 mm. In the conic convention used here, K = κ − 1.
 * At 20 intermediate positions d6, d13 and d19 follow straight lines between
 * the printed spacings. The back focus is calculated for a fixed film plane.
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
        focalLengthMm: 30.3854,
        published: false
      },
      {
        focalLengthMm: 31.8807,
        published: false
      },
      {
        focalLengthMm: 33.3952,
        published: false
      },
      {
        focalLengthMm: 34.9318,
        published: false
      },
      {
        focalLengthMm: 36.4927,
        published: false
      },
      {
        focalLengthMm: 38.0797,
        published: false
      },
      {
        focalLengthMm: 39.6941,
        published: false
      },
      {
        focalLengthMm: 41.3372,
        published: false
      },
      {
        focalLengthMm: 43.01,
        published: false
      },
      {
        focalLengthMm: 44.7132,
        published: false
      },
      {
        focalLengthMm: 46.4474,
        published: false
      },
      {
        focalLengthMm: 48.2132,
        published: false
      },
      {
        focalLengthMm: 50,
        published: true
      },
      {
        focalLengthMm: 51.8712,
        published: false
      },
      {
        focalLengthMm: 53.7815,
        published: false
      },
      {
        focalLengthMm: 55.7178,
        published: false
      },
      {
        focalLengthMm: 57.6822,
        published: false
      },
      {
        focalLengthMm: 59.6757,
        published: false
      },
      {
        focalLengthMm: 61.6997,
        published: false
      },
      {
        focalLengthMm: 63.755,
        published: false
      },
      {
        focalLengthMm: 65.8428,
        published: false
      },
      {
        focalLengthMm: 68,
        label: "Tele",
        published: true
      }
    ]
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
          38.5822,
          38.5822
        ],
        [
          35.514,
          35.514
        ],
        [
          32.6459,
          32.6459
        ],
        [
          29.9584,
          29.9584
        ],
        [
          27.4353,
          27.4353
        ],
        [
          25.0627,
          25.0627
        ],
        [
          22.8289,
          22.8289
        ],
        [
          20.7233,
          20.7233
        ],
        [
          18.7367,
          18.7367
        ],
        [
          16.8606,
          16.8606
        ],
        [
          15.0876,
          15.0876
        ],
        [
          13.4106,
          13.4106
        ],
        [
          11.834,
          11.834
        ],
        [
          10.441,
          10.441
        ],
        [
          9.1105,
          9.1105
        ],
        [
          7.8479,
          7.8479
        ],
        [
          6.6487,
          6.6487
        ],
        [
          5.5091,
          5.5091
        ],
        [
          4.4255,
          4.4255
        ],
        [
          3.3946,
          3.3946
        ],
        [
          2.4133,
          2.4133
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
          3.5754,
          3.5754
        ],
        [
          4.849,
          4.849
        ],
        [
          6.0394,
          6.0394
        ],
        [
          7.155,
          7.155
        ],
        [
          8.2023,
          8.2023
        ],
        [
          9.1871,
          9.1871
        ],
        [
          10.1143,
          10.1143
        ],
        [
          10.9883,
          10.9883
        ],
        [
          11.8129,
          11.8129
        ],
        [
          12.5916,
          12.5916
        ],
        [
          13.3275,
          13.3275
        ],
        [
          14.0236,
          14.0236
        ],
        [
          14.678,
          14.678
        ],
        [
          15.909,
          15.909
        ],
        [
          17.0848,
          17.0848
        ],
        [
          18.2006,
          18.2006
        ],
        [
          19.2603,
          19.2603
        ],
        [
          20.2674,
          20.2674
        ],
        [
          21.225,
          21.225
        ],
        [
          22.136,
          22.136
        ],
        [
          23.0032,
          23.0032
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
          13.4819,
          13.4819
        ],
        [
          12.7252,
          12.7252
        ],
        [
          12.0178,
          12.0178
        ],
        [
          11.355,
          11.355
        ],
        [
          10.7327,
          10.7327
        ],
        [
          10.1476,
          10.1476
        ],
        [
          9.5967,
          9.5967
        ],
        [
          9.0774,
          9.0774
        ],
        [
          8.5874,
          8.5874
        ],
        [
          8.1247,
          8.1247
        ],
        [
          7.6874,
          7.6874
        ],
        [
          7.2738,
          7.2738
        ],
        [
          6.885,
          6.885
        ],
        [
          6.2371,
          6.2371
        ],
        [
          5.6182,
          5.6182
        ],
        [
          5.0308,
          5.0308
        ],
        [
          4.473,
          4.473
        ],
        [
          3.9429,
          3.9429
        ],
        [
          3.4388,
          3.4388
        ],
        [
          2.9593,
          2.9593
        ],
        [
          2.5029,
          2.5029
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
          39.9787,
          39.9787
        ],
        [
          40.0994,
          40.0994
        ],
        [
          40.354,
          40.354
        ],
        [
          40.7344,
          40.7344
        ],
        [
          41.2335,
          41.2335
        ],
        [
          41.845,
          41.845
        ],
        [
          42.5629,
          42.5629
        ],
        [
          43.3818,
          43.3818
        ],
        [
          44.2968,
          44.2968
        ],
        [
          45.3033,
          45.3033
        ],
        [
          46.397,
          46.397
        ],
        [
          47.5739,
          47.5739
        ],
        [
          48.822,
          48.822
        ],
        [
          49.4447,
          49.4447
        ],
        [
          50.176,
          50.176
        ],
        [
          51.0064,
          51.0064
        ],
        [
          51.9319,
          51.9319
        ],
        [
          52.9479,
          52.9479
        ],
        [
          54.0507,
          54.0507
        ],
        [
          55.2366,
          55.2366
        ],
        [
          56.5022,
          56.5022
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
