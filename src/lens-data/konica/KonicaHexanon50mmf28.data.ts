import type { LensDataV2Input } from "../../types/lensDataV2.js";

const LENS_DATA = {
  "schema": 2,
  "key": "konica-ii-hexanon-50mm-f28-v2",
  "maker": "Konica",
  "name": "Konica II Hexanon 50mm f/2.8",
  "subtitle": "V2: derived f/2.8 axial-RMS infinity plane; factory f/2.8\u201322,24\u00d736",
  "visible": false,
  "catalog": {
    "lensMounts": [
      "fixed-lens-camera"
    ],
    "imageFormat": "135-full-frame",
    "elementCount": 5,
    "groupCount": 3,
    "focalLengthMm": {
      "marketing": 50,
      "design": 49.98925640313658
    },
    "fNumber": {
      "marketing": 2.8,
      "design": 2.8
    },
    "specs": [
      "Exact1951-era KonicaII f/2.8; not f/2.4 orIIA",
      "Five elements/three groups; signed lengths uniformly\u00d70.5",
      "Factory24\u00d736mm; aperture f/2.8\u201322",
      "Factory scale3.3ft\u2013\u221e; full mount moves; distance origin unspecified",
      "Native\u221eonly; inferred rigid-focus witness separately documented",
      "IrisR5+2.76mm from OEM marks; clear rims geometry-only estimates",
      "Derived f/2.8 RMS imagegap39.810981mm; Gaussian reference separate",
      "Individual applicant Tomokazu Kazamaki; no corporate assignment claim"
    ],
    "closeFocusM": {
      "marketing": 1.00584
    }
  },
  "source": {
    "patentNumber": "JP S27-003023 B",
    "example": {
      "label": "Sole example",
      "id": null
    },
    "patentYear": 1952,
    "authors": [
      "Tomokazu Kazamaki"
    ],
    "assignees": [],
    "sdSource": "heuristic"
  },
  "elements": [
    {
      "id": 1,
      "name": "L1",
      "label": "L1",
      "type": "Spherical",
      "nd": 1.67042,
      "vd": 47.1
    },
    {
      "id": 2,
      "name": "L2",
      "label": "L2",
      "type": "Spherical",
      "nd": 1.60342,
      "vd": 38
    },
    {
      "id": 3,
      "name": "L3",
      "label": "L3",
      "type": "Spherical",
      "nd": 1.64769,
      "vd": 33.9
    },
    {
      "id": 4,
      "name": "L4",
      "label": "L4",
      "type": "Spherical",
      "nd": 1.58144,
      "vd": 40.8
    },
    {
      "id": 5,
      "name": "L5",
      "label": "L5",
      "type": "Spherical",
      "nd": 1.67042,
      "vd": 47.1
    }
  ],
  "surfaces": [
    {
      "label": "1",
      "R": 19.96,
      "sd": 10.5,
      "medium": 1,
      "d": 5.05
    },
    {
      "label": "2",
      "R": -35.375,
      "sd": 10.5,
      "medium": 2,
      "d": 0.755
    },
    {
      "label": "3",
      "R": "flat",
      "sd": 10.5,
      "d": 2.88
    },
    {
      "label": "4",
      "R": -32.165,
      "sd": 8.5,
      "medium": 3,
      "d": 1.655
    },
    {
      "label": "5",
      "R": 17.84,
      "sd": 8.5,
      "d": 2.76
    },
    {
      "label": "STO",
      "R": "flat",
      "d": 1.2800000000000002
    },
    {
      "label": "6",
      "R": 313.335,
      "sd": 9,
      "medium": 4,
      "d": 0.755
    },
    {
      "label": "7",
      "R": 17.08,
      "sd": 9,
      "medium": 5,
      "d": 4.545
    },
    {
      "label": "8",
      "R": -24.005,
      "sd": 9
    }
  ],
  "focus": {
    "closeFocusM": 1000000000000000.0,
    "description": "Infinity-only native coordinates. Factory focus scale3.3ft\u2013\u221e with full-mount motion is documented; actual cam and distance datum are not measured. Inferred rigid-block witness is separate."
  },
  "gaps": {
    "8": {
      "values": [
        [
          39.81098139764205,
          39.81098139764205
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
  "layout": {
    "yScFill": 0.6
  }
} satisfies LensDataV2Input;

export default LENS_DATA;
