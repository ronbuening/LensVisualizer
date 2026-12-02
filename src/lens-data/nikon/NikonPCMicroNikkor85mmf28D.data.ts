import type { LensDataV2Input } from "../../types/lensDataV2.js";
// Private centered reconstruction; raw source and calculated datums distinguished in analysis.
const LENS_DATA = {
  "schema": 2,
  "key": "nikon-pc-micro-nikkor-85-f28d",
  "maker": "Nikon",
  "name": "Nikon PC Micro-Nikkor 85mm f/2.8D (1999)",
  "subtitle": "Centered production-correlated Table2 reconstruction; source infinity/1:2 anchors; calculated image datums",
  "visible": false,
  "catalog": {
    "lensMounts": [
      "nikon-f"
    ],
    "imageFormat": "135-full-frame",
    "elementCount": 6,
    "groupCount": 5,
    "focalLengthMm": {
      "marketing": 85,
      "design": 85.02
    },
    "fNumber": {
      "marketing": 2.8,
      "design": 2.84
    },
    "closeFocusM": {
      "marketing": 0.39
    },
    "specs": [
      "Original September1999 D, not PC-E",
      "Centered model only; no certified tilt/shift envelope",
      "Table2 literal optics; computed EFL85.304633mm, not rescaled",
      "Iris radius / clear caps estimated; signed stop plane and5mm gap preserved",
      "Source1:2; derived conjugate393.293067mm; no measured focus cam",
      "Factory optical overlay selects Table2; diagram pose differs about1.10mm in group gap"
    ]
  },
  "source": {
    "patentNumber": "JP 4395913 B2",
    "example": {
      "label": "Embodiment 1",
      "id": "1"
    },
    "patentYear": 2010,
    "authors": [
      "Mori"
    ],
    "assignees": [
      "Nikon Corporation"
    ],
    "sdSource": "heuristic"
  },
  "elements": [
    {
      "id": 1,
      "name": "L1",
      "label": "Source glass 1",
      "type": "Spherical source element",
      "nd": 1.713,
      "vd": 53.93,
      "role": "Literal published d-line index/Abbe; trade melt and production glass unverified"
    },
    {
      "id": 2,
      "name": "L2",
      "label": "Source glass 2",
      "type": "Spherical source element",
      "nd": 1.6935,
      "vd": 53.75,
      "role": "Literal published d-line index/Abbe; trade melt and production glass unverified"
    },
    {
      "id": 3,
      "name": "L3",
      "label": "Source glass 3",
      "type": "Spherical source element",
      "nd": 1.61293,
      "vd": 36.98,
      "role": "Literal published d-line index/Abbe; trade melt and production glass unverified"
    },
    {
      "id": 4,
      "name": "L4",
      "label": "Source glass 4",
      "type": "Spherical source element",
      "nd": 1.69895,
      "vd": 30.04,
      "role": "Literal published d-line index/Abbe; trade melt and production glass unverified",
      "cemented": "D1"
    },
    {
      "id": 5,
      "name": "L5",
      "label": "Source glass 5",
      "type": "Spherical source element",
      "nd": 1.74442,
      "vd": 49.52,
      "role": "Literal published d-line index/Abbe; trade melt and production glass unverified",
      "cemented": "D1"
    },
    {
      "id": 6,
      "name": "L6",
      "label": "Source glass 6",
      "type": "Spherical source element",
      "nd": 1.76684,
      "vd": 46.8,
      "role": "Literal published d-line index/Abbe; trade melt and production glass unverified"
    }
  ],
  "surfaces": [
    {
      "label": "1",
      "R": 68.672,
      "sd": 23.5,
      "d": 4.5,
      "medium": 1
    },
    {
      "label": "2",
      "R": -1014.3935,
      "sd": 23.5,
      "d": 0.1
    },
    {
      "label": "3",
      "R": 30.7624,
      "sd": 22,
      "d": 4.6,
      "medium": 2
    },
    {
      "label": "4",
      "R": 50.8567,
      "sd": 22,
      "d": 1.5
    },
    {
      "label": "5",
      "R": 129.6859,
      "sd": 14.7,
      "d": 4,
      "medium": 3
    },
    {
      "label": "6",
      "R": 24.9286,
      "sd": 14.7
    },
    {
      "label": "STO",
      "R": "flat",
      "d": 5
    },
    {
      "label": "7",
      "R": -27.6036,
      "sd": 19,
      "d": 1.5,
      "medium": 4
    },
    {
      "label": "8",
      "R": -177.3434,
      "sd": 24,
      "d": 9.5,
      "medium": 5
    },
    {
      "label": "9",
      "R": -37.8622,
      "sd": 24,
      "d": 0.1
    },
    {
      "label": "10",
      "R": -254.1709,
      "sd": 20.5,
      "d": 3.4,
      "medium": 6
    },
    {
      "label": "11",
      "R": -54.9438,
      "sd": 20.5
    }
  ],
  "focus": {
    "step": 1,
    "closeFocusM": 0.39329306656745333,
    "published": [
      1
    ],
    "description": "Only infinity and signed-1:2 source states are substantiated. Image gaps and total conjugate are calculated from literal optics. Control steps only between substantiated endpoints; native internal interpolation is unmeasured and not factory focus law. Centered only.",
    "conjugates": [
      {
        "zoomStation": 0,
        "keyframe": 1,
        "objectDistanceMm": 232.06687305763785,
        "distanceReference": "first-surface",
        "sourceMagnification": "1/2",
        "source": "JP4395913B2 Table2 literal near D1=15.63mm and printed-1/2 magnification; object-to-film and image gap solved, not source-measured distances."
      }
    ]
  },
  "gaps": {
    "6": {
      "label": "Signed D1: R6 to iris",
      "values": [
        [
          6.07,
          15.63
        ]
      ]
    },
    "11": {
      "label": "Calculated image gap; not printed",
      "values": [
        [
          68.94746827061051,
          111.39619350981548
        ]
      ]
    }
  },
  "aperture": {
    "nominalFNumber": 2.84,
    "fStops": [
      2.84,
      4,
      5.6,
      8,
      11,
      16,
      22,
      32,
      45
    ],
    "maxFNumber": 45
  },
  "groups": [
    {
      "text": "FRONT",
      "fromSurface": "1",
      "toSurface": "6"
    },
    {
      "text": "REAR",
      "fromSurface": "7",
      "toSurface": "11"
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
    "yScFill": 0.55
  }
} satisfies LensDataV2Input;
export default LENS_DATA;
