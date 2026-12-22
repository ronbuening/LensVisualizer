import type { LensDataV2Input } from "../../types/lensDataV2.js";
const DATA = {
  "schema": 2,
  "key": "pentax-smc-67-shift-75mm-f45-1979",
  "maker": "Pentax",
  "name": "SMC PENTAX 6x7 SHIFT 75mm f/4.5 (1979)",
  "visible": false,
  "subtitle": "Production-correlated Example 1; estimated iris and rims; centered infinity only",
  "catalog": {
    "lensMounts": [
      "pentax-67"
    ],
    "imageFormat": "6x7",
    "elementCount": 9,
    "groupCount": 8,
    "focalLengthMm": {
      "marketing": 75,
      "design": 75.012093
    },
    "fNumber": {
      "marketing": 4.5,
      "design": 4.5
    },
    "specs": [
      "Product #29225; 1979; 20 mm mechanical shift documented, not exposed by this centered file",
      "Factory centered 61 degrees; signed design half-field 42 degrees tested separately",
      "0.7 m retail minimum focus not modeled; no signed finite prescription",
      "Estimated physical iris halfway through native d8; no sourced aperture diameters",
      "Centered stock file: shift capability is metadata; off-axis shift-envelope diagnostics are not a native shift certification",
      "Qualified centered d-line infinity scope f/8 and f/16; f/4.5 and full shift/design-edge results retain measured computational clipping and blur"
    ]
  },
  "source": {
    "patentNumber": "JP S54-99427 A",
    "example": {
      "label": "Example 1",
      "id": "1"
    },
    "patentYear": 1979,
    "authors": [
      "Kouichi Kobayashi"
    ],
    "assignees": [
      "Asahi Optical Co., Ltd."
    ],
    "sdSource": "heuristic"
  },
  "elements": [
    {
      "id": 1,
      "name": "L1",
      "label": "Element 1",
      "type": "Negative Meniscus",
      "nd": 1.60311,
      "vd": 60.7,
      "indexReference": "d"
    },
    {
      "id": 2,
      "name": "L2",
      "label": "Element 2",
      "type": "Positive Meniscus",
      "nd": 1.6393,
      "vd": 44.9,
      "indexReference": "d"
    },
    {
      "id": 3,
      "name": "L3",
      "label": "Element 3",
      "type": "Negative Meniscus",
      "nd": 1.618,
      "vd": 63.4,
      "indexReference": "d"
    },
    {
      "id": 4,
      "name": "L4",
      "label": "Element 4",
      "type": "Biconvex Positive",
      "nd": 1.744,
      "vd": 44.7,
      "indexReference": "d"
    },
    {
      "id": 5,
      "name": "L5",
      "label": "Element 5",
      "type": "Negative Meniscus",
      "nd": 1.80518,
      "vd": 25.4,
      "indexReference": "d"
    },
    {
      "id": 6,
      "name": "L6",
      "label": "Element 6",
      "type": "Positive Meniscus",
      "nd": 1.717,
      "vd": 47.9,
      "indexReference": "d"
    },
    {
      "id": 7,
      "name": "L7",
      "label": "Element 7",
      "type": "Biconvex Positive",
      "nd": 1.7569,
      "vd": 31.8,
      "indexReference": "d"
    },
    {
      "id": 8,
      "name": "L8",
      "label": "Element 8",
      "type": "Positive Meniscus",
      "nd": 1.804,
      "vd": 46.6,
      "indexReference": "d"
    },
    {
      "id": 9,
      "name": "L9",
      "label": "Element 9",
      "type": "Positive Meniscus",
      "nd": 1.734,
      "vd": 51.5,
      "indexReference": "d"
    }
  ],
  "surfaces": [
    {
      "label": "1",
      "R": 49.476749999999996,
      "sd": 27,
      "d": 2.3475,
      "medium": 1
    },
    {
      "label": "2",
      "R": 30.03,
      "sd": 24,
      "d": 9.3
    },
    {
      "label": "3",
      "R": 72.88875,
      "sd": 25,
      "d": 3.9975,
      "medium": 2
    },
    {
      "label": "4",
      "R": 132.321,
      "sd": 25,
      "d": 3.3000000000000003
    },
    {
      "label": "5",
      "R": 103.9995,
      "sd": 25,
      "d": 2.7975,
      "medium": 3
    },
    {
      "label": "6",
      "R": 29.74575,
      "sd": 25,
      "d": 14.0475
    },
    {
      "label": "7",
      "R": 65.976,
      "sd": 25,
      "d": 22.447499999999998,
      "medium": 4
    },
    {
      "label": "8",
      "R": -66.99975,
      "sd": 25,
      "d": 0.9
    },
    {
      "label": "STO",
      "R": "flat",
      "d": 0.9
    },
    {
      "label": "9",
      "R": 43.2,
      "sd": 13,
      "d": 2.5275,
      "medium": 5
    },
    {
      "label": "10",
      "R": 39.999,
      "sd": 13,
      "d": 2.82
    },
    {
      "label": "11",
      "R": -246.50025,
      "sd": 13,
      "d": 9.1725,
      "medium": 6
    },
    {
      "label": "12",
      "R": -25.200000000000003,
      "sd": 18,
      "d": 7.6875,
      "medium": 7
    },
    {
      "label": "13",
      "R": 89.976,
      "sd": 15.5,
      "d": 3.84
    },
    {
      "label": "14",
      "R": -58.79025,
      "sd": 17,
      "d": 3.3000000000000003,
      "medium": 8
    },
    {
      "label": "15",
      "R": -37.62975,
      "sd": 22,
      "d": 0.2025
    },
    {
      "label": "16",
      "R": -157.605,
      "sd": 22,
      "d": 3.6975,
      "medium": 9
    },
    {
      "label": "17",
      "R": -64.51575,
      "sd": 22,
      "d": 96.375
    }
  ],
  "focus": {
    "closeFocusM": 0.7,
    "description": "Infinity only; retail 0.7 m is metadata, not an authored optical state."
  },
  "aperture": {
    "nominalFNumber": 4.5,
    "fStops": [
      4.5,
      5.6,
      8,
      11,
      16,
      22
    ],
    "maxFNumber": 22
  },
  "projection": {
    "kind": "rectilinear",
    "fullFieldDeg": 84,
    "maxTraceFieldDeg": 42
  },
  "doublets": [
    {
      "text": "C1",
      "fromSurface": "11",
      "toSurface": "13"
    }
  ],
  "layout": {
    "yScFill": 0.4
  }
} satisfies LensDataV2Input;
export default DATA;
