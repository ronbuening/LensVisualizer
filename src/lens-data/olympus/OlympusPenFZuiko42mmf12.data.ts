import type { LensDataV2Input } from "../../types/lensDataV2.js";

// S42-5581 B: source geometry uniformly scaled by 42 / 99.92704135721502.
// Iris at mid-d5 and clear caps are estimates; infinity only. See companion analysis.
export default {
  "schema": 2,
  "key": "olympus-pen-f-h-zuiko-auto-s-42mm-f12",
  "maker": "Olympus",
  "name": "OLYMPUS H.ZUIKO AUTO-S 42mm f/1.2",
  "subtitle": "Pen F / FT production-family source — S42-05581 B, uniform 42/EFL scale",
  "catalog": {
    "lensMounts": [
      "olympus-pen-f"
    ],
    "imageFormat": "half-frame-135",
    "elementCount": 8,
    "groupCount": 6,
    "focalLengthMm": {
      "marketing": 42,
      "design": 42
    },
    "fNumber": {
      "marketing": 1.2,
      "design": 1.2
    },
    "specs": [
      "8 ELEMENTS / 6 GROUPS",
      "42 mm scaled EFL",
      "F/1.2",
      "39° retail / 40° patent full field",
      "ALL SPHERICAL"
    ]
  },
  "source": {
    "patentNumber": "JP S42-5581 B",
    "patentYear": 1967,
    "example": {
      "label": "Sole example",
      "id": null
    },
    "authors": [
      "Satoru Sakamoto"
    ],
    "assignees": [
      "Olympus Optical Co., Ltd."
    ],
    "sdSource": "heuristic"
  },
  "elements": [
    {
      "id": 1,
      "name": "L1",
      "label": "Element 1",
      "type": "Positive Meniscus",
      "nd": 1.786,
      "vd": 44.3,
      "indexReference": "d",
      "glass": "Published 1.786/44.3; supplier and actual spectral melt unverified"
    },
    {
      "id": 2,
      "name": "L2",
      "label": "Element 2",
      "type": "Positive Meniscus",
      "nd": 1.834,
      "vd": 27.2,
      "indexReference": "d",
      "glass": "Published 1.834/27.2; supplier and actual spectral melt unverified",
      "cemented": "D1"
    },
    {
      "id": 3,
      "name": "L3",
      "label": "Element 3",
      "type": "Negative Meniscus",
      "nd": 1.7847,
      "vd": 26.1,
      "indexReference": "d",
      "glass": "Published 1.7847/26.1; supplier and actual spectral melt unverified",
      "cemented": "D1"
    },
    {
      "id": 4,
      "name": "L4",
      "label": "Element 4",
      "type": "Biconcave Negative",
      "nd": 1.6989,
      "vd": 30.1,
      "indexReference": "d",
      "glass": "Published 1.6989/30.1; supplier and actual spectral melt unverified",
      "cemented": "D2"
    },
    {
      "id": 5,
      "name": "L5",
      "label": "Element 5",
      "type": "Biconvex Positive",
      "nd": 1.757,
      "vd": 47.7,
      "indexReference": "d",
      "glass": "Published 1.757/47.7; supplier and actual spectral melt unverified",
      "cemented": "D2"
    },
    {
      "id": 6,
      "name": "L6",
      "label": "Element 6",
      "type": "Positive Meniscus",
      "nd": 1.713,
      "vd": 54.0,
      "indexReference": "d",
      "glass": "Published 1.713/54.0; supplier and actual spectral melt unverified"
    },
    {
      "id": 7,
      "name": "L7",
      "label": "Element 7",
      "type": "Positive Meniscus",
      "nd": 1.717,
      "vd": 48.0,
      "indexReference": "d",
      "glass": "Published 1.717/48.0; supplier and actual spectral melt unverified"
    },
    {
      "id": 8,
      "name": "L8",
      "label": "Element 8",
      "type": "Biconvex Positive",
      "nd": 1.72,
      "vd": 54.0,
      "indexReference": "d",
      "glass": "Published 1.72/54.0; supplier and actual spectral melt unverified"
    }
  ],
  "surfaces": [
    {
      "label": "1",
      "R": 52.53833125342438,
      "d": 3.7827598502465554,
      "sd": 21.35,
      "medium": 1
    },
    {
      "label": "2",
      "R": 283.70698876849167,
      "d": 0.16812266001095802,
      "sd": 21.35
    },
    {
      "label": "3",
      "R": 20.931271171364273,
      "d": 7.733642360504068,
      "sd": 17.1,
      "medium": 2
    },
    {
      "label": "4",
      "R": 41.19005170268471,
      "d": 1.260919950082185,
      "sd": 15.45,
      "medium": 3
    },
    {
      "label": "5",
      "R": 13.954180780909516,
      "d": 6.304599750410926,
      "sd": 11.65
    },
    {
      "label": "STO",
      "R": "flat",
      "d": 6.304599750410926
    },
    {
      "label": "6",
      "R": -15.761499376027313,
      "d": 1.3449812800876642,
      "sd": 11.6,
      "medium": 4
    },
    {
      "label": "7",
      "R": 50.43679800328741,
      "d": 8.742378320569816,
      "sd": 15.15,
      "medium": 5
    },
    {
      "label": "8",
      "R": -23.453111071528642,
      "d": 0.16812266001095802,
      "sd": 15.45
    },
    {
      "label": "9",
      "R": -41.19005170268471,
      "d": 1.6812266001095801,
      "sd": 15.65,
      "medium": 6
    },
    {
      "label": "10",
      "R": -33.6245320021916,
      "d": 0.16812266001095802,
      "sd": 15.85
    },
    {
      "label": "11",
      "R": -97.72129613136934,
      "d": 1.6812266001095801,
      "sd": 15.85,
      "medium": 7
    },
    {
      "label": "12",
      "R": -60.77634159396132,
      "d": 0.16812266001095802,
      "sd": 15.9
    },
    {
      "label": "13",
      "R": 50.43679800328741,
      "d": 2.942146550191765,
      "sd": 15.3,
      "medium": 8
    },
    {
      "label": "14",
      "R": -229.5714922449632,
      "d": 27.314654377906628,
      "sd": 15.3
    }
  ],
  "focus": {
    "closeFocusM": 0.3556,
    "description": "Infinity only. Dealer-sheet minimum focus 14 in (0.3556 m) is retail context, not a finite optical state; no finite spacing, motion or conjugate is authored."
  },
  "aperture": {
    "nominalFNumber": 1.2,
    "fStops": [
      1.2,
      2,
      2.8,
      4,
      5.6,
      8,
      11,
      16
    ],
    "maxFNumber": 16
  },
  "projection": {
    "kind": "rectilinear",
    "fullFieldDeg": 40,
    "maxTraceFieldDeg": 20
  },
  "groups": [
    {
      "text": "G1",
      "fromSurface": "1",
      "toSurface": "2"
    },
    {
      "text": "G2",
      "fromSurface": "3",
      "toSurface": "5"
    },
    {
      "text": "G3",
      "fromSurface": "6",
      "toSurface": "8"
    },
    {
      "text": "G4",
      "fromSurface": "9",
      "toSurface": "10"
    },
    {
      "text": "G5",
      "fromSurface": "11",
      "toSurface": "12"
    },
    {
      "text": "G6",
      "fromSurface": "13",
      "toSurface": "14"
    }
  ],
  "doublets": [
    {
      "text": "D1",
      "fromSurface": "3",
      "toSurface": "5"
    },
    {
      "text": "D2",
      "fromSurface": "6",
      "toSurface": "8"
    }
  ],
  "layout": {
    "yScFill": 0.6
  }
} satisfies LensDataV2Input;
