import type { LensDataV2Input } from "../../types/lensDataV2.js";

const LENS_DATA = {
  "schema": 2,
  "key": "nikon-coolpix-4300-tce3ed-modeled-tele-pair",
  "maker": "Nikon",
  "name": "NIKON COOLPIX 4300 + TC-E3ED (modeled tele pairing)",
  "subtitle": "Estimated 5 mm interface / calculated infinity G3 shift; fixed host sensor; mounting geometry unmeasured",
  "visible": false,
  "catalog": {
    "lensMounts": [
      "fixed-lens-camera"
    ],
    "imageFormat": "1-1.8-inch-type",
    "elementCount": 15,
    "groupCount": 11,
    "specs": [
      "SUPPORTED RETAIL PAIR / MODELED OPTICAL INTERFACE",
      "One telephoto infinity state; no zoom/macro/AF model",
      "5 mm estimated interface; G3 -0.621397 mm derived shift",
      "Host iris retained; estimated converter clear radii",
      "Not an exact production mechanical prescription"
    ],
    "focalLengthMm": {
      "design": 66.82593138514646
    },
    "fNumber": {
      "design": 5.095163147168124
    }
  },
  "source": {
    "patentNumber": "US 6,563,644 B2",
    "example": {
      "label": "Embodiment 1",
      "id": "1"
    },
    "patentYear": 2003,
    "authors": [
      "Kenzaburo Suzuki"
    ],
    "assignees": [
      "Nikon Corporation"
    ]
  },
  "elements": [
    {
      "id": 1,
      "name": "TC1",
      "label": "TC element 1",
      "type": "Source spherical element",
      "nd": 1.80518,
      "vd": 25.43,
      "ng": 1.84729,
      "glass": "Source nd/Vd only; production melt unknown",
      "role": "Signed optical medium; no foundry identification"
    },
    {
      "id": 2,
      "name": "TC2",
      "label": "TC element 2",
      "type": "Source spherical element",
      "nd": 1.497,
      "vd": 81.61,
      "ng": 1.50451,
      "glass": "Source nd/Vd only; production melt unknown",
      "role": "ED element, OEM two-ED topology corroboration"
    },
    {
      "id": 3,
      "name": "TC3",
      "label": "TC element 3",
      "type": "Source spherical element",
      "nd": 1.497,
      "vd": 81.61,
      "ng": 1.50451,
      "glass": "Source nd/Vd only; production melt unknown",
      "role": "ED element, OEM two-ED topology corroboration"
    },
    {
      "id": 4,
      "name": "TC4",
      "label": "TC element 4",
      "type": "Source spherical element",
      "nd": 1.68893,
      "vd": 31.07,
      "ng": 1.71797,
      "glass": "Source nd/Vd only; production melt unknown",
      "role": "Signed optical medium; no foundry identification"
    },
    {
      "id": 5,
      "name": "TC5",
      "label": "TC element 5",
      "type": "Source spherical element",
      "nd": 1.83481,
      "vd": 42.72,
      "ng": 1.85953,
      "glass": "Source nd/Vd only; production melt unknown",
      "role": "Signed optical medium; no foundry identification"
    },
    {
      "id": 6,
      "name": "TC6",
      "label": "TC element 6",
      "type": "Source spherical element",
      "nd": 1.72151,
      "vd": 29.23,
      "ng": 1.75399,
      "glass": "Source nd/Vd only; production melt unknown",
      "role": "Signed optical medium; no foundry identification"
    },
    {
      "id": 7,
      "name": "H1",
      "label": "Host Element 1",
      "type": "Biconvex Positive",
      "nd": 1.64,
      "vd": 60.21,
      "indexReference": "d",
      "focalLengthMm": 67.8712,
      "glass": "640602 class",
      "role": "Positive lead component of functional group G1.",
      "diagramLabel": "L1"
    },
    {
      "id": 8,
      "name": "H2",
      "label": "Host Element 2",
      "type": "Negative Meniscus",
      "nd": 1.835,
      "vd": 42.97,
      "indexReference": "d",
      "focalLengthMm": -11.727,
      "glass": "TAFD5 — coordinate-compatible spectral proxy (supplier unresolved)",
      "role": "Strong negative component of functional group G1.",
      "diagramLabel": "L2"
    },
    {
      "id": 9,
      "name": "H3",
      "label": "Host Element 3",
      "type": "Biconcave Negative",
      "nd": 1.5168,
      "vd": 64.2,
      "indexReference": "d",
      "focalLengthMm": -39.999168,
      "glass": "517642 class (BK7 family)",
      "role": "Negative component of functional group G1.",
      "diagramLabel": "L3"
    },
    {
      "id": 10,
      "name": "H4",
      "label": "Host Element 4",
      "type": "Positive Meniscus",
      "nd": 1.84666,
      "vd": 23.78,
      "indexReference": "d",
      "focalLengthMm": 26.881268,
      "glass": "847238 class (SF57 / S-TIH53 / FDS90 / H-ZF52 family)",
      "role": "Positive rear component of functional group G1.",
      "diagramLabel": "L4"
    },
    {
      "id": 11,
      "name": "H5",
      "label": "Host Element 5",
      "type": "Biconvex Positive (1x Asph)",
      "nd": 1.60602,
      "vd": 57.44,
      "indexReference": "d",
      "focalLengthMm": 17.495567,
      "glass": "BACD2 — coordinate-compatible spectral proxy (supplier unresolved)",
      "role": "Aspherical positive lead component of functional group G2.",
      "diagramLabel": "L5"
    },
    {
      "id": 12,
      "name": "H6",
      "label": "Host Element 6",
      "type": "Positive Meniscus",
      "nd": 1.6779,
      "vd": 55.52,
      "indexReference": "d",
      "focalLengthMm": 16.051973,
      "glass": "678555 class",
      "role": "Positive member of the L6/L7 cemented pair in G2.",
      "diagramLabel": "L6",
      "cemented": "D1"
    },
    {
      "id": 13,
      "name": "H7",
      "label": "Host Element 7",
      "type": "Negative Meniscus",
      "nd": 1.84666,
      "vd": 23.78,
      "indexReference": "d",
      "focalLengthMm": -9.138246,
      "glass": "847238 class (SF57 / S-TIH53 / FDS90 / H-ZF52 family)",
      "role": "Negative member of the L6/L7 cemented pair in G2.",
      "diagramLabel": "L7",
      "cemented": "D1"
    },
    {
      "id": 14,
      "name": "H8",
      "label": "Host Element 8",
      "type": "Weak Biconvex Positive",
      "nd": 1.64,
      "vd": 60.21,
      "indexReference": "d",
      "focalLengthMm": 56.527424,
      "glass": "640602 class",
      "role": "Weak positive rear component of functional group G2.",
      "diagramLabel": "L8"
    },
    {
      "id": 15,
      "name": "H9",
      "label": "Host Element 9",
      "type": "Biconvex Positive",
      "nd": 1.48749,
      "vd": 70.45,
      "indexReference": "d",
      "focalLengthMm": 24.493885,
      "glass": "487705 / FC5-class",
      "role": "Single positive element of functional group G3.",
      "diagramLabel": "L9"
    }
  ],
  "surfaces": [
    {
      "label": "A1",
      "R": 108.5252,
      "d": 2.7,
      "medium": 1,
      "sd": 28.42
    },
    {
      "label": "A2",
      "R": 66.741,
      "d": 10.3,
      "medium": 2,
      "sd": 28.42
    },
    {
      "label": "A3",
      "R": -666.9212,
      "d": 0.3,
      "sd": 28.42
    },
    {
      "label": "A4",
      "R": 41.1762,
      "d": 10.3,
      "medium": 3,
      "sd": 28.42
    },
    {
      "label": "A5",
      "R": 113.2884,
      "d": 42.6851,
      "sd": 28.42
    },
    {
      "label": "A6",
      "R": -275.5622,
      "d": 2.7,
      "medium": 4,
      "sd": 7.04
    },
    {
      "label": "A7",
      "R": -27.508,
      "d": 1.5,
      "medium": 5,
      "sd": 7.04
    },
    {
      "label": "A8",
      "R": 12.2878,
      "d": 3.2,
      "medium": 6,
      "sd": 7.04
    },
    {
      "label": "A9",
      "R": 43.636,
      "d": 5,
      "sd": 7.04
    },
    {
      "label": "H1",
      "R": 115.9747,
      "d": 2,
      "sd": 8.25,
      "medium": 7
    },
    {
      "label": "H2",
      "R": -68.982,
      "d": 0.1,
      "sd": 7.7
    },
    {
      "label": "H3",
      "R": 100.0798,
      "d": 1,
      "sd": 7.05,
      "medium": 8
    },
    {
      "label": "H4",
      "R": 8.8788,
      "d": 3.2,
      "sd": 5.8
    },
    {
      "label": "H5",
      "R": -99.6193,
      "d": 1,
      "sd": 5.7,
      "medium": 9
    },
    {
      "label": "H6",
      "R": 26.1734,
      "d": 0.6,
      "sd": 5.6
    },
    {
      "label": "H7",
      "R": 14.2994,
      "d": 2,
      "sd": 5.75,
      "medium": 10
    },
    {
      "label": "H8",
      "R": 36.0022,
      "sd": 5.55,
      "d": 2.42097
    },
    {
      "label": "STO",
      "R": "flat",
      "d": 0.7
    },
    {
      "label": "H10A",
      "R": 15.6122,
      "d": 1.8,
      "sd": 3.5,
      "medium": 11,
      "asphere": {
        "K": 0.6443,
        "A4": -0.0001043,
        "A6": 3.2666e-7,
        "A8": -6.3441e-8,
        "A10": 1.0256e-9,
        "A12": 0,
        "A14": 0
      }
    },
    {
      "label": "H11",
      "R": -31.6056,
      "d": 0.1,
      "sd": 3.45
    },
    {
      "label": "H12",
      "R": 6.5431,
      "d": 3,
      "sd": 3.35,
      "medium": 12
    },
    {
      "label": "H13",
      "R": 13.371,
      "d": 0.9,
      "sd": 2.95,
      "medium": 13
    },
    {
      "label": "H14",
      "R": 4.7498,
      "d": 1.1,
      "sd": 2.75
    },
    {
      "label": "H15",
      "R": 579.5187,
      "d": 1.3,
      "sd": 2.8,
      "medium": 14
    },
    {
      "label": "H16",
      "R": -38.5526,
      "sd": 3,
      "d": 22.33485339071173
    },
    {
      "label": "H17",
      "R": 24.722,
      "d": 2.6,
      "sd": 5.75,
      "medium": 15
    },
    {
      "label": "H18",
      "R": -22.2994,
      "d": 5.948046609288271,
      "sd": 5.75
    }
  ],
  "focus": {
    "closeFocusM": 1000000000000000,
    "description": "Single modeled infinity-input state with G3 refocused at the fixed host sensor. Mount spacing, G3 displacement and converter clear apertures are estimates; no zoom, macro or autofocus travel is modeled."
  },
  "aperture": {
    "nominalFNumber": 5.095163147168124,
    "fStops": [
      5.095163147168124,
      5.6,
      8,
      11
    ],
    "maxFNumber": 11
  },
  "groups": [
    {
      "text": "TC-E3ED",
      "fromSurface": "A1",
      "toSurface": "A9"
    },
    {
      "text": "4300 TELE",
      "fromSurface": "H1",
      "toSurface": "H18"
    }
  ],
  "layout": {
    "yScFill": 0.4
  }
} satisfies LensDataV2Input;

export default LENS_DATA;
