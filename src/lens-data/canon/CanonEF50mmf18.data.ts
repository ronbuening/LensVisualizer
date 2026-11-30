import type { LensDataV2Input } from "../../types/lensDataV2.js";

const LENS_DATA = {
  "schema": 2,
  "key": "canon-ef-50mm-f18-afd-1987",
  "maker": "Canon",
  "name": "Canon EF 50mm f/1.8 AFD (1987)",
  "subtitle": "Original AFD; derived Gaussian infinity reference, documented 7.62 mm unit extension",
  "visible": false,
  "catalog": {
    "lensMounts": [
      "canon-ef"
    ],
    "imageFormat": "135-full-frame",
    "elementCount": 6,
    "groupCount": 5,
    "focalLengthMm": {
      "marketing": 50,
      "design": 51.56834951500643
    },
    "fNumber": {
      "marketing": 1.8,
      "design": 1.85
    },
    "closeFocusM": {
      "marketing": 0.45
    },
    "specs": [
      "Original March 1987 AFD only; not II, STM, FD or RF",
      "Examined JP H05-039284 B2 Example 1; literal signed optics in mm",
      "Derived infinity BFL 37.929529615 mm; OEM 37.8 and printed 38.81 retained separately",
      "Factory 7.62 mm unit extension; computed endpoint 0.452608 m, -0.147765x",
      "Iris at 54% of D6 estimated from service art; radii/caps inferred",
      "Native opening f/1.85 per patent; retail f/1.8; wider-opening diagnostic separate",
      "No factory illumination/MTF or mechanically measured intermediate cam claim"
    ]
  },
  "source": {
    "patentNumber": "JP H05-039284 B2",
    "example": {
      "label": "Example 1",
      "id": "1"
    },
    "patentYear": 1993,
    "authors": [],
    "assignees": [
      "Canon"
    ],
    "sdSource": "heuristic"
  },
  "elements": [
    {
      "id": 1,
      "name": "L1",
      "label": "L1",
      "type": "Spherical",
      "nd": 1.6228,
      "vd": 57.0
    },
    {
      "id": 2,
      "name": "L2",
      "label": "L2",
      "type": "Spherical",
      "nd": 1.70154,
      "vd": 41.2
    },
    {
      "id": 3,
      "name": "L3",
      "label": "L3",
      "type": "Spherical",
      "nd": 1.6727,
      "vd": 32.1
    },
    {
      "id": 4,
      "name": "L4",
      "label": "L4",
      "type": "Spherical",
      "nd": 1.69895,
      "vd": 30.1
    },
    {
      "id": 5,
      "name": "L5",
      "label": "L5",
      "type": "Spherical",
      "nd": 1.79952,
      "vd": 42.2
    },
    {
      "id": 6,
      "name": "L6",
      "label": "L6",
      "type": "Spherical",
      "nd": 1.72,
      "vd": 50.2
    }
  ],
  "surfaces": [
    {
      "label": "1",
      "R": 34.3,
      "sd": 16,
      "medium": 1,
      "d": 4.5
    },
    {
      "label": "2",
      "R": 247.65,
      "sd": 16,
      "d": 2.4
    },
    {
      "label": "3",
      "R": 21.51,
      "sd": 14,
      "medium": 2,
      "d": 4.35
    },
    {
      "label": "4",
      "R": 40.31,
      "sd": 11.5,
      "d": 0.92
    },
    {
      "label": "5",
      "R": 78.44,
      "sd": 11.5,
      "medium": 3,
      "d": 1.4
    },
    {
      "label": "6",
      "R": 15.32,
      "sd": 11.5,
      "d": 6.318
    },
    {
      "label": "STO",
      "R": "flat",
      "d": 5.382
    },
    {
      "label": "7",
      "R": -15.83,
      "sd": 11.5,
      "medium": 4,
      "d": 1.1
    },
    {
      "label": "8",
      "R": 135.97,
      "sd": 13,
      "medium": 5,
      "d": 5.7
    },
    {
      "label": "9",
      "R": -21.24,
      "sd": 13,
      "d": 0.15
    },
    {
      "label": "10",
      "R": 162.15,
      "sd": 14,
      "medium": 6,
      "d": 3.0
    },
    {
      "label": "11",
      "R": -49.97,
      "sd": 14
    }
  ],
  "focus": {
    "closeFocusM": 0.45260842170864213,
    "keyframes": [
      0.0,
      0.03125,
      0.0625,
      0.09375,
      0.125,
      0.15625,
      0.1875,
      0.21875,
      0.25,
      0.28125,
      0.3125,
      0.34375,
      0.375,
      0.40625,
      0.4375,
      0.46875,
      0.5,
      0.53125,
      0.5625,
      0.59375,
      0.625,
      0.65625,
      0.6875,
      0.71875,
      0.75,
      0.78125,
      0.8125,
      0.84375,
      0.875,
      0.90625,
      0.9375,
      0.96875,
      1.0
    ],
    "description": "Whole-unit extension from calculated infinity plane. Factory service V-2 gives 7.62 mm travel; endpoint distance is calculated, not silently replaced by marketed 0.45 m. Intermediate keyframes are calculated rigid-unit conjugates; app interpolates those, not a measured helicoid law."
  },
  "gaps": {
    "11": {
      "label": "BF",
      "values": [
        [
          37.92952961539722,
          38.114366064009374,
          38.30170030675406,
          38.491598460031355,
          38.684129299130106,
          38.87936440368546,
          39.07737831329314,
          39.278248694149184,
          39.482056517672405,
          39.688886252165474,
          39.8988260686819,
          40.111968062389806,
          40.32840849086425,
          40.54824803089653,
          40.77159205558738,
          40.99855093369166,
          41.22924035341015,
          41.46378167308245,
          41.702302301529414,
          41.94493611112888,
          42.191823887091616,
          42.443113816843876,
          42.698962023926725,
          42.95953315140298,
          43.22500100043226,
          43.49554923045005,
          43.7713721282865,
          44.05267545460771,
          44.339677377285796,
          44.63260950273599,
          44.93171801794263,
          45.237264957881706,
          45.54952961539722
        ]
      ]
    }
  },
  "aperture": {
    "nominalFNumber": 1.85,
    "fStops": [
      1.85,
      2,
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
