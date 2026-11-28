import type { LensDataV2Input } from "../../types/lensDataV2.js";

// Private replacement for the same product key; signed JP infinity geometry.
const LENS_DATA = {
  "schema": 2,
  "key": "nikon-nikkor-800mm-f8-ed",
  "maker": "Nikon",
  "name": "NIKON NIKKOR 800mm f/8 ED (1975 interchangeable head)",
  "subtitle": "JP S54-16855 B2; replacement of US3774991 precursor recipe. Infinity only; manual head iris/rims estimated.",
  "visible": false,
  "source": {
    "patentNumber": "JP S54-16855 B2",
    "patentYear": 1979,
    "authors": [
      "Yoshiyuki Shimizu"
    ],
    "assignees": [
      "Nippon Kogaku Kogyo K.K."
    ],
    "example": {
      "label": "Claim 1",
      "id": "1"
    }
  },
  "catalog": {
    "lensMounts": [
      "nikon-f"
    ],
    "imageFormat": "135-full-frame",
    "elementCount": 5,
    "groupCount": 4,
    "focalLengthMm": {
      "marketing": 800,
      "design": 800
    },
    "fNumber": {
      "marketing": 8,
      "design": 8
    },
    "specs": [
      "1975 ED HEAD / NIKON DEALER SKU 1294",
      "5 ELEMENTS / 4 GROUPS; NO IF",
      "3 DEG RETAIL FULL FIELD / 6 DEG PATENT DESIGN FIELD",
      "STANDARD NO-GLASS TUBE; NO FILTER",
      "MANUAL HEAD IRIS f/8-64; AU-1 NOT SIMULATED"
    ]
  },
  "elements": [
    {
      "id": 1,
      "name": "L1",
      "label": "Element 1",
      "type": "Biconvex Positive ED",
      "nd": 1.50032,
      "vd": 81.9,
      "indexReference": "d"
    },
    {
      "id": 2,
      "name": "L2",
      "label": "Element 2",
      "type": "Biconcave Negative",
      "nd": 1.61266,
      "vd": 44.3,
      "indexReference": "d"
    },
    {
      "id": 3,
      "name": "L3",
      "label": "Element 3",
      "type": "Biconvex Positive",
      "nd": 1.56965,
      "vd": 49.5,
      "indexReference": "d"
    },
    {
      "id": 4,
      "name": "L4",
      "label": "Element 4",
      "type": "Plano-Concave Negative",
      "nd": 1.51885,
      "vd": 59.0,
      "indexReference": "d",
      "cemented": "D1"
    },
    {
      "id": 5,
      "name": "L5",
      "label": "Element 5",
      "type": "Plano-Convex Positive",
      "nd": 1.62399,
      "vd": 47.0,
      "indexReference": "d",
      "cemented": "D1"
    }
  ],
  "surfaces": [
    {
      "label": "1",
      "R": 305.0,
      "d": 13.0,
      "sd": 56,
      "medium": 1
    },
    {
      "label": "2",
      "R": -445.2,
      "d": 7.3,
      "sd": 56
    },
    {
      "label": "3",
      "R": -391.7,
      "d": 7.5,
      "sd": 52.7,
      "medium": 2
    },
    {
      "label": "4",
      "R": 310.3,
      "d": 1.5,
      "sd": 52.7
    },
    {
      "label": "5",
      "R": 290.0,
      "d": 10.0,
      "sd": 52.2,
      "medium": 3
    },
    {
      "label": "6",
      "R": -2056.2,
      "d": 435.0,
      "sd": 52.2
    },
    {
      "label": "7",
      "R": -150.0,
      "d": 2.0,
      "sd": 20,
      "medium": 4
    },
    {
      "label": "8",
      "R": "flat",
      "d": 5.0,
      "sd": 20,
      "medium": 5
    },
    {
      "label": "9",
      "R": -233.7,
      "d": 16.7,
      "sd": 20
    },
    {
      "label": "STO",
      "R": "flat",
      "d": 224.3
    }
  ],
  "focus": {
    "closeFocusM": 20,
    "description": "Signed infinity prescription only; no modeled focus travel or near state. Required closeFocusM=20 is unused schema metadata inherited from Nikon AU-1 product information, not a signed optical station or a standard-tube focus claim. Manual head iris modeled; AU-1 f/8-22 alternate path and its second iris are not simulated."
  },
  "aperture": {
    "nominalFNumber": 8,
    "maxFNumber": 64,
    "fStops": [
      8,
      11,
      16,
      22,
      32,
      45,
      64
    ]
  },
  "projection": {
    "kind": "rectilinear",
    "fullFieldDeg": 3,
    "maxTraceFieldDeg": 1.5
  },
  "groups": [
    {
      "text": "FRONT TRIPLET",
      "fromSurface": "1",
      "toSurface": "6"
    },
    {
      "text": "REAR CEMENTED PAIR",
      "fromSurface": "7",
      "toSurface": "9"
    }
  ],
  "doublets": [
    {
      "text": "D1",
      "fromSurface": "7",
      "toSurface": "9"
    }
  ],
  "layout": {
    "yScFill": 0.42
  }
} satisfies LensDataV2Input;
export default LENS_DATA;
