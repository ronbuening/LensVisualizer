import type { LensDataV2Input } from "../../types/lensDataV2.js";

// R9 alone corrected -128 to -1280 before uniform x0.25. Iris/rims inferred.
const LENS_DATA = {
  "schema": 2,
  "key": "olympus-pen-f-e-zuiko-auto-w-25mm-f4",
  "maker": "Olympus",
  "name": "OLYMPUS E.ZUIKO AUTO-W 25mm f/4 (Pen F)",
  "subtitle": "JP S42-000987 B, sole example; supported R9 correction -128 to -1280 before x0.25. Iris/rims estimated; infinity only.",
  "visible": false,
  "source": {
    "patentNumber": "JP S42-000987 B",
    "patentYear": 1967,
    "authors": [
      "Koichi Yuda"
    ],
    "assignees": [
      "Olympus Optical Co."
    ],
    "example": {
      "label": "Sole example",
      "id": null
    },
    "errata": [
      {
        "status": "corrected",
        "surface": "9",
        "field": "R",
        "printed": -32.0,
        "applied": -320.0,
        "evidence": [
          "source-summary",
          "claims"
        ],
        "note": "Values here are in scaled model mm: raw normalized R9=-128.0 gives -32.0 at x0.25; the supported correction -1280.0 gives -320.0. Source f100/BFL1.08f reject the literal control. The p3 stated Petzval constraints P9=-.0296 and total .179 reject literal P9=-.29681 and accept corrected -.02968/total .17940. Claims denotes these stated source-internal numerical constraints, not an asserted numbered legal claim. No other signed value changes; OEM overlay is corroboration, not correction evidence."
      }
    ]
  },
  "catalog": {
    "lensMounts": [
      "olympus-pen-f"
    ],
    "imageFormat": "half-frame-135",
    "elementCount": 5,
    "groupCount": 5,
    "focalLengthMm": {
      "marketing": 25,
      "design": 25
    },
    "fNumber": {
      "marketing": 4,
      "design": 4
    },
    "closeFocusM": {
      "marketing": 0.254
    },
    "specs": [
      "PEN F/FT; 24 x 18 mm HALF FRAME",
      "5 SEPARATE ELEMENTS; 62 DEG NOMINAL DIAGONAL",
      "R9 SOURCE TYPO CORRECTED; NO OTHER SIGNED CHANGE"
    ]
  },
  "elements": [
    {
      "id": 1,
      "name": "L1",
      "label": "Element 1",
      "type": "Negative Meniscus",
      "nd": 1.4875,
      "vd": 70.0,
      "indexReference": "d"
    },
    {
      "id": 2,
      "name": "L2",
      "label": "Element 2",
      "type": "Biconvex Positive",
      "nd": 1.8061,
      "vd": 40.7,
      "indexReference": "d"
    },
    {
      "id": 3,
      "name": "L3",
      "label": "Element 3",
      "type": "Positive Meniscus",
      "nd": 1.6516,
      "vd": 58.5,
      "indexReference": "d"
    },
    {
      "id": 4,
      "name": "L4",
      "label": "Element 4",
      "type": "Biconcave Negative",
      "nd": 1.699,
      "vd": 30.1,
      "indexReference": "d"
    },
    {
      "id": 5,
      "name": "L5",
      "label": "Element 5",
      "type": "Positive Meniscus",
      "nd": 1.6127,
      "vd": 58.6,
      "indexReference": "d"
    }
  ],
  "surfaces": [
    {
      "label": "1",
      "R": 80.0,
      "d": 1.325,
      "sd": 12.0,
      "medium": 1
    },
    {
      "label": "2",
      "R": 15.725,
      "d": 10.625,
      "sd": 10.5
    },
    {
      "label": "3",
      "R": 28.05,
      "d": 2.325,
      "sd": 8.5,
      "medium": 2
    },
    {
      "label": "4",
      "R": -60.725,
      "d": 0.675,
      "sd": 8.5
    },
    {
      "label": "5",
      "R": 12.8,
      "d": 1.975,
      "sd": 6.0,
      "medium": 3
    },
    {
      "label": "6",
      "R": 36.325,
      "d": 0.825,
      "sd": 6.0
    },
    {
      "label": "STO",
      "R": "flat",
      "d": 0.825
    },
    {
      "label": "7",
      "R": -21.2,
      "d": 0.85,
      "sd": 6.0,
      "medium": 4
    },
    {
      "label": "8",
      "R": 11.675,
      "d": 2.65,
      "sd": 6.0
    },
    {
      "label": "9",
      "R": -320.0, // R9: raw -128 x0.25=-32; corrected -1280 x0.25=-320 mm.
      "d": 2.675,
      "sd": 6.8,
      "medium": 5
    },
    {
      "label": "10",
      "R": -10.4,
      "d": 26.988647703068303,
      "sd": 6.8
    }
  ],
  "focus": {
    "closeFocusM": 0.254,
    "description": "Infinity prescription only. Dealer 10-inch close focus is product metadata, not a signed finite station, autofocus model or factory cam. R9 alone is corrected from normalized -128.0 to -1280.0; raw prescription remains a replay control. Stop is estimated at midpoint of source d6; clear diameters are inferred. Infinity BFL is derived from corrected source indices."
  },
  "aperture": {
    "nominalFNumber": 4,
    "maxFNumber": 16,
    "fStops": [
      4,
      5.6,
      8,
      11,
      16
    ]
  },
  "projection": {
    "kind": "rectilinear",
    "fullFieldDeg": 62,
    "maxTraceFieldDeg": 31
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
      "toSurface": "10"
    }
  ],
  "layout": {
    "scFill": 0.6,
    "yScFill": 0.5
  }
} satisfies LensDataV2Input;
export default LENS_DATA;
