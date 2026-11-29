import type { LensDataV2Input } from "../../types/lensDataV2.js";

const LENS_DATA = {
  "schema": 2,
  "key": "canon-new-fd-400mm-f28-l-powered-core",
  "maker": "Canon",
  "name": "CANON NEW FD 400mm f/2.8 L (powered core)",
  "visible": false,
  "subtitle": "US4348084 Example 5 / Claim 9 reconstruction; R5 conflict unresolved",
  "catalog": {
    "imageFormat": "135-full-frame",
    "lensMounts": [
      "canon-fd"
    ],
    "elementCount": 8,
    "groupCount": 6,
    "focalLengthMm": {
      "marketing": 400,
      "design": 400
    },
    "fNumber": {
      "marketing": 2.8,
      "design": 2.8
    },
    "closeFocusM": {
      "marketing": 4
    },
    "specs": [
      "MODELED 8/6 POWERED CORE; MARKETED 10/8",
      "R5 CLAIM 9 -115.08 VS BODY -115.68 NORMALIZED",
      "INFINITY ONLY; ESTIMATED IRIS AND CLEAR APERTURES",
      "TWO FRONT PROTECTIVE GLASSES AND UNSOURCED REAR FILTER OMITTED"
    ]
  },
  "source": {
    "patentNumber": "US 4,348,084 A",
    "patentYear": 1982,
    "example": {
      "label": "Example 5",
      "id": "5"
    },
    "authors": [
      "Nozomu Kitagishi",
      "Kazuo Fujibayashi"
    ],
    "assignees": [
      "Canon Inc."
    ],
    "sdSource": "heuristic"
  },
  "elements": [
    {
      "id": 1,
      "name": "L1",
      "label": "Powered element 1",
      "type": "Positive Meniscus",
      "focalLengthMm": 282.581622704172,
      "nd": 1.497,
      "vd": 81.6,
      "indexReference": "d",
      "glass": "Published d-line optical constants; production melt/supplier unspecified"
    },
    {
      "id": 2,
      "name": "L2",
      "label": "Powered element 2",
      "type": "Positive Meniscus",
      "focalLengthMm": 244.37483455770547,
      "nd": 1.497,
      "vd": 81.6,
      "indexReference": "d",
      "glass": "Published d-line optical constants; production melt/supplier unspecified"
    },
    {
      "id": 3,
      "name": "L3",
      "label": "Powered element 3",
      "type": "Negative Meniscus",
      "focalLengthMm": -250.29106346581867,
      "nd": 1.72047,
      "vd": 34.6,
      "indexReference": "d",
      "glass": "Published d-line optical constants; production melt/supplier unspecified"
    },
    {
      "id": 4,
      "name": "L4",
      "label": "Powered element 4",
      "type": "Negative Meniscus",
      "focalLengthMm": -1313.4062030691396,
      "nd": 1.58913,
      "vd": 61.1,
      "indexReference": "d",
      "glass": "Published d-line optical constants; production melt/supplier unspecified"
    },
    {
      "id": 5,
      "name": "L5",
      "label": "Powered element 5",
      "type": "Positive Meniscus",
      "focalLengthMm": 159.81818540216472,
      "nd": 1.7552,
      "vd": 27.5,
      "indexReference": "d",
      "glass": "Published d-line optical constants; production melt/supplier unspecified"
    },
    {
      "id": 6,
      "name": "L6",
      "label": "Powered element 6",
      "type": "Negative Meniscus",
      "focalLengthMm": -80.85984394961264,
      "nd": 1.6134,
      "vd": 43.8,
      "indexReference": "d",
      "glass": "Published d-line optical constants; production melt/supplier unspecified"
    },
    {
      "id": 7,
      "name": "L7",
      "label": "Powered element 7",
      "type": "Negative Meniscus",
      "focalLengthMm": -161.54701906652733,
      "nd": 1.7725,
      "vd": 49.6,
      "indexReference": "d",
      "glass": "Published d-line optical constants; production melt/supplier unspecified"
    },
    {
      "id": 8,
      "name": "L8",
      "label": "Powered element 8",
      "type": "Positive Meniscus",
      "focalLengthMm": 104.94630544600757,
      "nd": 1.6175,
      "vd": 55,
      "indexReference": "d",
      "glass": "Published d-line optical constants; production melt/supplier unspecified"
    }
  ],
  "surfaces": [
    {
      "label": "1",
      "R": 175.148,
      "sd": 78,
      "medium": 1,
      "d": 23.36
    },
    {
      "label": "2",
      "R": -677.4,
      "sd": 77,
      "d": 0.52
    },
    {
      "label": "3",
      "R": 149.184,
      "sd": 72,
      "medium": 2,
      "d": 22.32
    },
    {
      "label": "4",
      "R": -620.96,
      "sd": 69,
      "d": 3.88
    },
    {
      "label": "5",
      "R": -460.32,
      "sd": 68,
      "medium": 3,
      "d": 6.52
    },
    {
      "label": "6",
      "R": 298.224,
      "sd": 65,
      "d": 43.96
    },
    {
      "label": "7",
      "R": 62.688,
      "sd": 45,
      "medium": 4,
      "d": 8.52
    },
    {
      "label": "8",
      "R": 55.068,
      "sd": 43,
      "d": 18
    },
    {
      "label": "STO",
      "R": "flat",
      "d": 7.079999999999998
    },
    {
      "label": "9",
      "R": -310.768,
      "sd": 35,
      "medium": 5,
      "d": 8.04
    },
    {
      "label": "10",
      "R": -87.9,
      "sd": 34,
      "medium": 6,
      "d": 3.52
    },
    {
      "label": "11",
      "R": 115.564,
      "sd": 34,
      "d": 38.36
    },
    {
      "label": "12",
      "R": 226.484,
      "sd": 34,
      "medium": 7,
      "d": 3
    },
    {
      "label": "13",
      "R": 79.996,
      "sd": 32,
      "medium": 8,
      "d": 9.32
    },
    {
      "label": "14",
      "R": -326.068,
      "sd": 32,
      "d": 154.2
    }
  ],
  "focus": {
    "closeFocusM": 1000000000000000,
    "description": "Infinity only; scalar is an infinity-only placeholder, not a production finite range. The patent describes movement of R9-R11 but no finite numerical pose is modeled. Retail 4 m is metadata only."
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
      22,
      32
    ],
    "maxFNumber": 32
  },
  "projection": {
    "kind": "rectilinear",
    "fullFieldDeg": 6.18,
    "maxTraceFieldDeg": 3.09
  },
  "groups": [
    {
      "text": "G1 fixed",
      "fromSurface": "1",
      "toSurface": "6"
    },
    {
      "text": "G2 fixed",
      "fromSurface": "7",
      "toSurface": "8"
    },
    {
      "text": "G3 focus mover; infinity only here",
      "fromSurface": "9",
      "toSurface": "11"
    },
    {
      "text": "G4 fixed",
      "fromSurface": "12",
      "toSurface": "14"
    }
  ],
  "doublets": [
    {
      "text": "L5/L6",
      "fromSurface": "9",
      "toSurface": "11"
    },
    {
      "text": "L7/L8",
      "fromSurface": "12",
      "toSurface": "14"
    }
  ],
  "layout": {
    "yScFill": 0.68
  }
} satisfies LensDataV2Input;

export default LENS_DATA;
