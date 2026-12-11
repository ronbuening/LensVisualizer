import type { LensDataV2Input } from "../../types/lensDataV2.js";
// Source geometry and clear diameters retained; pupil convention diagnosed separately.
const D = {
  "schema": 2,
  "key": "carl-zeiss-jena-cardinar-85mm-f28-pentina-private",
  "maker": "Carl Zeiss Jena",
  "name": "CARL ZEISS JENA CARDINAR 85mm f/2.8 (Pentina)",
  "subtitle": "Factory550515 A Opt.20Aug1959,BY371; original SK21 production-design calculation, infinity only",
  "visible": false,
  "catalog": {
    "imageFormat": "135-full-frame",
    "elementCount": 6,
    "groupCount": 3,
    "focalLengthMm": {
      "marketing": 85,
      "design": 81.92
    },
    "fNumber": {
      "marketing": 2.8,
      "design": 2.8
    },
    "specs": [
      "Exact Pentina85mm f2.8; not Werra100mm or V24680mm prototype",
      "Factory design calculation with original SK21; not a verified production melt/serial sample",
      "All9source clear diameters retained, distinct from mechanical rims",
      "Factory calculated EFL/BFD81.92/38.42mm; measured header81.82/38.32mm retained separately",
      "Stop11.08mm afterR6; alternative read11.07mm documented; no baffles or shutter geometry",
      "Nominalf2.8 pupil derived; likely printed iris15.73mm and printedEP29.22mm diagnosed separately",
      "24x36 format,30deg full field; no finite-focus cam sourced",
      "Stopped-down controls are analysis settings, not documented retail aperture endpoints",
      "1960 unveiling, retail circa1961; engineering sheet dated1959"
    ]
  },
  "source": {
    "issuer": "VEB Carl Zeiss Jena"
  },
  "elements": [
    {
      "id": 1,
      "name": "E1",
      "label": "Element 1",
      "type": "Factory spherical optical calculation",
      "nd": 1.6209,
      "vd": 60.2,
      "glass": "Unmatched (source original SK21 combination; literalnd/Vd)",
      "role": "Original documented SK21 calculation; SK24 not substituted"
    },
    {
      "id": 2,
      "name": "E2",
      "label": "Element 2",
      "type": "Factory spherical optical calculation",
      "nd": 1.6584,
      "vd": 57.1,
      "glass": "Unmatched (factory literalnd/Vd; no verified supplier or melt)",
      "role": "Factory calculation, not a measured retail melt"
    },
    {
      "id": 3,
      "name": "E3",
      "label": "Element 3",
      "type": "Factory spherical optical calculation",
      "nd": 1.4648,
      "vd": 65.1,
      "glass": "Unmatched (factory literalnd/Vd; no verified supplier or melt)",
      "role": "Factory calculation, not a measured retail melt"
    },
    {
      "id": 4,
      "name": "E4",
      "label": "Element 4",
      "type": "Factory spherical optical calculation",
      "nd": 1.6919,
      "vd": 30.9,
      "glass": "Unmatched (factory literalnd/Vd; no verified supplier or melt)",
      "role": "Factory calculation, not a measured retail melt"
    },
    {
      "id": 5,
      "name": "E5",
      "label": "Element 5",
      "type": "Factory spherical optical calculation",
      "nd": 1.6223,
      "vd": 47,
      "glass": "Unmatched (factory literalnd/Vd; no verified supplier or melt)",
      "role": "Factory calculation, not a measured retail melt"
    },
    {
      "id": 6,
      "name": "E6",
      "label": "Element 6",
      "type": "Factory spherical optical calculation",
      "nd": 1.7015,
      "vd": 41.1,
      "glass": "Unmatched (factory literalnd/Vd; no verified supplier or melt)",
      "role": "Factory calculation, not a measured retail melt"
    }
  ],
  "surfaces": [
    {
      "label": "1",
      "R": 47.205,
      "sd": 20.25,
      "medium": 1,
      "d": 5.9
    },
    {
      "label": "2",
      "R": 247.6,
      "sd": 19.45,
      "d": 0.7
    },
    {
      "label": "3",
      "R": 26.82,
      "sd": 16.6,
      "medium": 2,
      "d": 6.65
    },
    {
      "label": "4",
      "R": 58.11,
      "sd": 14.8,
      "medium": 3,
      "d": 7.4
    },
    {
      "label": "5",
      "R": -452.8,
      "sd": 11.15,
      "medium": 4,
      "d": 2.36
    },
    {
      "label": "6",
      "R": 17.495,
      "sd": 8.75,
      "d": 11.08
    },
    {
      "label": "STO",
      "R": "flat",
      "d": 2.5199999999999996
    },
    {
      "label": "7",
      "R": -452.8,
      "sd": 7.65,
      "medium": 5,
      "d": 1.9
    },
    {
      "label": "8",
      "R": 22.785,
      "sd": 7.45,
      "medium": 6,
      "d": 7.9
    },
    {
      "label": "9",
      "R": -77.61,
      "sd": 8.25
    }
  ],
  "focus": {
    "keyframes": [
      0,
      1
    ],
    "closeFocusM": 1000000000000000,
    "description": "Infinity-only signed factory calculation. No finite geometry or retail focusing travel modeled."
  },
  "gaps": {
    "9": {
      "label": "Factory calculated image datum38.42mm",
      "values": [
        [
          38.42,
          38.42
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
      8
    ],
    "maxFNumber": 8
  },
  "projection": {
    "kind": "rectilinear",
    "fullFieldDeg": 30,
    "maxTraceFieldDeg": 15
  },
  "layout": {
    "yScFill": 0.5
  }
} satisfies LensDataV2Input;
export default D;
