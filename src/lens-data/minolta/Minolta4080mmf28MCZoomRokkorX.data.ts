import type { LensDataV2Input } from "../../types/lensDataV2.js";

// Private v2 release candidate pending parent acceptance. Signed neutral optics retained.
// Rear-mounted iris, paired caps and fixed-film datum inferred; no macro/VFC/finite/intermediate zoom claim.
const LENS_DATA = {
  "schema": 2,
  "key": "minolta-mc-zoom-rokkor-x-40-80mm-f28-gearbox",
  "maker": "Minolta",
  "name": "MINOLTA MC ZOOM ROKKOR-X 40-80mm f/2.8",
  "subtitle": "US 4,231,636 Embodiment 1 — scoped neutral infinity endpoints; estimated iris/rims, production-correlated",
  "visible": false,
  "catalog": {
    "lensMounts": [
      "minolta-sr"
    ],
    "imageFormat": "135-full-frame",
    "specs": [
      "12 ELEMENTS / 12 GROUPS",
      "1975 MC PRIMARY; MD FACTORY-CUT CORROBORATION",
      "LITERAL NEUTRAL WIDE/TELE; NO VFC/MACRO",
      "DERIVED INFINITY PLANE; ESTIMATED IRIS/RIMS",
      "ACTUAL EFL 39.995–75.214 mm; 40–80 NOMINAL; OEM DOF CORROBORATED",
      "SOURCE BF RANGE 40–44 mm; NO d24 ROW",
      "DERIVED FIXED FILM z136.509696 mm; BF39.897696/44.661696"
    ],
    "elementCount": 12,
    "groupCount": 12,
    "focalLengthMm": {
      "marketing": [
        40,
        80
      ],
      "design": [
        39.99462688546994,
        75.21356590998154
      ]
    },
    "fNumber": {
      "marketing": 2.8,
      "design": 2.8
    }
  },
  "source": {
    "patentNumber": "US 4,231,636 A",
    "example": {
      "label": "Embodiment 1",
      "id": "1"
    },
    "patentYear": 1980,
    "authors": [
      "Haruo Abe"
    ],
    "assignees": [
      "Minolta Camera Co., Ltd."
    ]
  },
  "elements": [
    {
      "id": 1,
      "name": "L1",
      "label": "Element 1",
      "type": "Negative Meniscus",
      "nd": 1.8052,
      "vd": 25.4,
      "glass": "Unmatched (signed patent nd/Vd; supplier unknown)"
    },
    {
      "id": 2,
      "name": "L2",
      "label": "Element 2",
      "type": "Biconvex Positive",
      "nd": 1.5168,
      "vd": 64,
      "glass": "Unmatched (signed patent nd/Vd; supplier unknown)"
    },
    {
      "id": 3,
      "name": "L3",
      "label": "Element 3",
      "type": "Positive Meniscus",
      "nd": 1.5168,
      "vd": 64,
      "glass": "Unmatched (signed patent nd/Vd; supplier unknown)"
    },
    {
      "id": 4,
      "name": "L4",
      "label": "Element 4",
      "type": "Negative Meniscus",
      "nd": 1.6783,
      "vd": 49.1,
      "glass": "Unmatched (signed patent nd/Vd; supplier unknown)"
    },
    {
      "id": 5,
      "name": "L5",
      "label": "Element 5",
      "type": "Biconcave Negative",
      "nd": 1.5714,
      "vd": 52.9,
      "glass": "Unmatched (signed patent nd/Vd; supplier unknown)"
    },
    {
      "id": 6,
      "name": "L6",
      "label": "Element 6",
      "type": "Biconvex Positive",
      "nd": 1.8052,
      "vd": 25.4,
      "glass": "Unmatched (signed patent nd/Vd; supplier unknown)"
    },
    {
      "id": 7,
      "name": "L7",
      "label": "Element 7",
      "type": "Biconvex Positive",
      "nd": 1.6935,
      "vd": 51.7,
      "glass": "Unmatched (signed patent nd/Vd; supplier unknown)"
    },
    {
      "id": 8,
      "name": "L8",
      "label": "Element 8",
      "type": "Positive Meniscus",
      "nd": 1.6587,
      "vd": 57.1,
      "glass": "Unmatched (signed patent nd/Vd; supplier unknown)"
    },
    {
      "id": 9,
      "name": "L9",
      "label": "Element 9",
      "type": "Biconcave Negative",
      "nd": 1.6889,
      "vd": 31.1,
      "glass": "Unmatched (signed patent nd/Vd; supplier unknown)"
    },
    {
      "id": 10,
      "name": "L10",
      "label": "Element 10",
      "type": "Biconvex Positive",
      "nd": 1.6583,
      "vd": 53.4,
      "glass": "Unmatched (signed patent nd/Vd; supplier unknown)"
    },
    {
      "id": 11,
      "name": "L11",
      "label": "Element 11",
      "type": "Negative Meniscus",
      "nd": 1.7569,
      "vd": 29.7,
      "glass": "Unmatched (signed patent nd/Vd; supplier unknown)"
    },
    {
      "id": 12,
      "name": "L12",
      "label": "Element 12",
      "type": "Biconvex Positive",
      "nd": 1.691,
      "vd": 54.8,
      "glass": "Unmatched (signed patent nd/Vd; supplier unknown)"
    }
  ],
  "surfaces": [
    {
      "label": "1",
      "R": 236.176,
      "sd": 26.3,
      "medium": 1,
      "d": 1.94
    },
    {
      "label": "2",
      "R": 95.724,
      "sd": 26.3,
      "d": 1.888
    },
    {
      "label": "3",
      "R": 174.35199999999998,
      "sd": 26,
      "medium": 2,
      "d": 4.824
    },
    {
      "label": "4",
      "R": -138.764,
      "sd": 26,
      "d": 0.11599999999999999
    },
    {
      "label": "5",
      "R": 49.524,
      "sd": 23,
      "medium": 3,
      "d": 4.756
    },
    {
      "label": "6",
      "R": 206.13600000000002,
      "sd": 23
    },
    {
      "label": "7",
      "R": 90.87199999999999,
      "sd": 17,
      "medium": 4,
      "d": 1.28
    },
    {
      "label": "8",
      "R": 26.436,
      "sd": 17,
      "d": 7.712
    },
    {
      "label": "9",
      "R": -38.264,
      "sd": 14.2,
      "medium": 5,
      "d": 1.208
    },
    {
      "label": "10",
      "R": 43.38,
      "sd": 14.2,
      "d": 0.8999999999999999
    },
    {
      "label": "11",
      "R": 44.64,
      "sd": 15,
      "medium": 6,
      "d": 3.424
    },
    {
      "label": "12",
      "R": -499.576,
      "sd": 15
    },
    {
      "label": "STO",
      "R": "flat",
      "d": 1
    },
    {
      "label": "13",
      "R": 34.528,
      "sd": 13.5,
      "medium": 7,
      "d": 3.148
    },
    {
      "label": "14",
      "R": -1070.172,
      "sd": 13.5,
      "d": 0.12
    },
    {
      "label": "15",
      "R": 28.152,
      "sd": 13.5,
      "medium": 8,
      "d": 3.504
    },
    {
      "label": "16",
      "R": 171.388,
      "sd": 13.5,
      "d": 1.116
    },
    {
      "label": "17",
      "R": -148.208,
      "sd": 12,
      "medium": 9,
      "d": 7.74
    },
    {
      "label": "18",
      "R": 20.072000000000003,
      "sd": 12,
      "d": 10.568
    },
    {
      "label": "19",
      "R": 97.384,
      "sd": 13,
      "medium": 10,
      "d": 3.164
    },
    {
      "label": "20",
      "R": -69.292,
      "sd": 13,
      "d": 0.09599999999999999
    },
    {
      "label": "21",
      "R": 90.62799999999999,
      "sd": 13.6,
      "medium": 11,
      "d": 1.28
    },
    {
      "label": "22",
      "R": 30.979999999999997,
      "sd": 13.6,
      "d": 1.248
    },
    {
      "label": "23",
      "R": 32.456,
      "sd": 15.4,
      "medium": 12,
      "d": 6.787999999999999
    },
    {
      "label": "24",
      "R": -1886.24,
      "sd": 15.4
    }
  ],
  "zoom": {
    "step": 1,
    "stations": [
      {
        "focalLengthMm": 39.99462688546994,
        "label": "Wide",
        "published": true
      },
      {
        "focalLengthMm": 75.21356590998154,
        "label": "Tele",
        "published": true
      }
    ]
  },
  "focus": {
    "closeFocusM": 10000000000,
    "description": "Infinity only. No numerical finite, macro or VFC setting is modeled. Duplicate infinity focus rows are a schema sentinel, not a focus range."
  },
  "gaps": {
    "6": {
      "label": "Signed D6",
      "values": [
        [
          1.228,
          1.228
        ],
        [
          22.18,
          22.18
        ]
      ]
    },
    "12": {
      "label": "Signed D12 minus estimated stop offset",
      "values": [
        [
          27.564,
          27.564
        ],
        [
          1.8479999999999999,
          1.8479999999999999
        ]
      ]
    },
    "24": {
      "label": "Derived fixed-film image space (no source d24)",
      "values": [
        [
          39.89769602311566,
          39.89769602311566
        ],
        [
          44.66169602311565,
          44.66169602311565
        ]
      ]
    }
  },
  "aperture": {
    "nominalFNumber": 2.8,
    "fStops": [
      2.8,
      4,
      5.6,
      8,
      11,
      16,
      22
    ],
    "maxFNumber": 22
  },
  "groups": [
    {
      "text": "I",
      "fromSurface": "1",
      "toSurface": "6"
    },
    {
      "text": "II",
      "fromSurface": "7",
      "toSurface": "12"
    },
    {
      "text": "III",
      "fromSurface": "13",
      "toSurface": "24"
    }
  ],
  "layout": {
    "yScFill": 0.65
  }
} satisfies LensDataV2Input;

export default LENS_DATA;
