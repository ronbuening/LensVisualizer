import type { LensDataV2Input } from "../../types/lensDataV2.js";

// Table I scaled x0.2 literally. Iris, clear diameters and Gaussian BFL derived.
const LENS_DATA = {
  "schema": 2,
  "key": "olympus-pen-f-g-zuiko-auto-w-20mm-f35",
  "maker": "Olympus",
  "name": "OLYMPUS G.ZUIKO AUTO-W 20mm f/3.5 (Pen F)",
  "subtitle": "JP S43-21770 B1, Table I x0.2; literal optics, estimated iris/rims, infinity only. Signed 74 deg; OEM 73 deg.",
  "visible": false,
  "source": {
    "patentNumber": "JP S43-21770 B1",
    "patentYear": 1968,
    "authors": [
      "Akio Taira"
    ],
    "assignees": [
      "Olympus Optical Co."
    ],
    "example": {
      "label": "Table I",
      "id": "1"
    }
  },
  "catalog": {
    "lensMounts": [
      "olympus-pen-f"
    ],
    "imageFormat": "half-frame-135",
    "elementCount": 7,
    "groupCount": 6,
    "focalLengthMm": {
      "marketing": 20,
      "design": 20
    },
    "fNumber": {
      "marketing": 3.5,
      "design": 3.5
    },
    "closeFocusM": {
      "marketing": 0.2032
    },
    "specs": [
      "PEN F BAYONET; 24 x 18 mm HALF FRAME",
      "7 ELEMENTS / 6 GROUPS; ONE CEMENTED INTERFACE",
      "OEM 73 DEG; SIGNED DESIGN 74 DEG FULL DIAGONAL"
    ]
  },
  "elements": [
    {
      "id": 1,
      "name": "L1",
      "label": "Element 1",
      "type": "Negative Meniscus",
      "nd": 1.51633,
      "vd": 64.1,
      "indexReference": "d"
    },
    {
      "id": 2,
      "name": "L2",
      "label": "Element 2",
      "type": "Biconvex Positive",
      "nd": 1.62606,
      "vd": 39.1,
      "indexReference": "d"
    },
    {
      "id": 3,
      "name": "L3",
      "label": "Element 3",
      "type": "Biconcave Negative",
      "nd": 1.51742,
      "vd": 52.2,
      "indexReference": "d"
    },
    {
      "id": 4,
      "name": "L4",
      "label": "Element 4",
      "type": "Biconvex Positive",
      "nd": 1.58313,
      "vd": 59.3,
      "indexReference": "d"
    },
    {
      "id": 5,
      "name": "L5",
      "label": "Element 5",
      "type": "Positive Meniscus",
      "nd": 1.51633,
      "vd": 64.1,
      "indexReference": "d"
    },
    {
      "id": 6,
      "name": "L6",
      "label": "Element 6",
      "type": "Negative Meniscus",
      "nd": 1.72825,
      "vd": 28.3,
      "indexReference": "d"
    },
    {
      "id": 7,
      "name": "L7",
      "label": "Element 7",
      "type": "Biconvex Positive",
      "nd": 1.61729,
      "vd": 62.7,
      "indexReference": "d"
    }
  ],
  "surfaces": [
    {
      "label": "1",
      "R": 27.296,
      "d": 1.4180000000000001,
      "sd": 12,
      "medium": 1
    },
    {
      "label": "2",
      "R": 11.1148,
      "d": 4.6000000000000005,
      "sd": 10
    },
    {
      "label": "3",
      "R": 33.094,
      "d": 4.6000000000000005,
      "sd": 9,
      "medium": 2
    },
    {
      "label": "4",
      "R": -17.8454,
      "d": 1.4180000000000001,
      "sd": 9,
      "medium": 3
    },
    {
      "label": "5",
      "R": 10.4892,
      "d": 5.66,
      "sd": 9
    },
    {
      "label": "6",
      "R": 22.874000000000002,
      "d": 3.1820000000000004,
      "sd": 7,
      "medium": 4
    },
    {
      "label": "7",
      "R": -35.839999999999996,
      "d": 0.516,
      "sd": 7
    },
    {
      "label": "STO",
      "R": "flat",
      "d": 0.516
    },
    {
      "label": "8",
      "R": 13.081600000000002,
      "d": 1.9140000000000001,
      "sd": 7,
      "medium": 5
    },
    {
      "label": "9",
      "R": 80.552,
      "d": 2.2800000000000002,
      "sd": 7
    },
    {
      "label": "10",
      "R": 126.008,
      "d": 0.7040000000000001,
      "sd": 7,
      "medium": 6
    },
    {
      "label": "11",
      "R": 10.7072,
      "d": 3.5780000000000003,
      "sd": 7
    },
    {
      "label": "12",
      "R": 104.732,
      "d": 2.0820000000000003,
      "sd": 6.4,
      "medium": 7
    },
    {
      "label": "13",
      "R": -12.7774,
      "d": 26.458880709766266,
      "sd": 6.4
    }
  ],
  "focus": {
    "closeFocusM": 0.2032,
    "description": "Infinity prescription only; OEM 8-inch close focus is metadata, not a signed finite station or cam. Iris location and clear diameters are inferred, not factory measurements. Derived Gaussian BFL retained separately from rounded signed BFD."
  },
  "aperture": {
    "nominalFNumber": 3.5,
    "maxFNumber": 16,
    "fStops": [
      3.5,
      4,
      5.6,
      8,
      11,
      16
    ]
  },
  "projection": {
    "kind": "rectilinear",
    "fullFieldDeg": 74,
    "maxTraceFieldDeg": 37
  },
  "groups": [
    {
      "text": "FRONT",
      "fromSurface": "1",
      "toSurface": "7"
    },
    {
      "text": "REAR",
      "fromSurface": "8",
      "toSurface": "13"
    }
  ],
  "layout": {
    "scFill": 0.6,
    "yScFill": 0.5
  }
} satisfies LensDataV2Input;
export default LENS_DATA;
