/**
 * Baker / Polaroid US 3,695,750, sole example / Figure 2, uniformly scaled F=1 to 116 mm.
 * SX-70 taking-lens production-family exemplar; not a measured retail serial prescription.
 * All source R, nd/vd and internal gaps are literal. Helium d only; actual diagnostic scope +/-5deg infinity.
 * Published front gap .0057F = .6612 mm retained. The .0597F near endpoint is provenance only, not implemented.
 * Iris split 2.000/1.132 mm and all clear radii are estimates. Saved f/8 control gives R6.979418458;
 * exact-ray entrance equivalent f/8.102080249 and image-sine f/8.212940979 differ from nominal f/8.
 * BFD .9981F printed vs literal 115.626072437 mm is unresolved (source.errata); no source fitting.
 * No factory format/coverage, finite-focus schedule, broadband calibration, finder or folded-camera path.
 * https://patents.google.com/patent/US3695750A/en
 * https://www.wtpoptics.com/BRdocB.html
 */
import type { LensDataV2Input } from "../../types/lensDataV2.js";
const data = {
  "schema": 2,
  "key": "baker-us3695750-sx70-taking-family-infinity-reference",
  "maker": "Polaroid",
  "name": "POLAROID SX-70 116mm f/8 TAKING-LENS PATENT EXEMPLAR",
  "subtitle": "Baker US3695750 — production-family reference, infinity only",
  "visible": true,
  "source": {
    "patentNumber": "US 3,695,750",
    "patentYear": 1972,
    "example": {
      "label": "Sole example",
      "id": null
    },
    "authors": [
      "James G. Baker"
    ],
    "assignees": [
      "Polaroid Corporation"
    ],
    "sdSource": "heuristic",
    "errata": [
      {
        "status": "unresolved",
        "note": "The source prints BFD .9981F = 115.779600 mm at F = 116 mm; its literal d-line prescription gives 115.626072437 mm. The cause is not isolated. All printed radii, glasses and internal gaps are retained; the image plane uses the literal Gaussian infinity focus without fitting."
      }
    ]
  },
  "catalog": {
    "focalLengthMm": {
      "design": 116,
      "marketing": 116
    },
    "fNumber": {
      "design": 8,
      "marketing": 8
    },
    "elementCount": 4,
    "groupCount": 4,
    "specs": [
      "SX-70 taking-lens production-family patent exemplar, not a measured retail prescription or viewfinder/folded-camera model.",
      "Literal infinity front gap 0.6612 mm retained. Helium d only; diagnostic infinity field limited to ±5°. Near gap endpoint is provenance only, with no native finite-focus or continuous focus claim.",
      "Nominal 116 mm f/8 differs from literal EFL 115.940501 mm. Literal BFD 115.626072 mm is used; printed BFD 115.779600 mm remains a documented discrepancy, without fitting.",
      "Stop split 2.000/1.132 mm and clear rims are estimates. The saved f/8 control gives iris radius 6.979418 mm; its ray-traced entrance-diameter and image-sine equivalents are f/8.10208 and f/8.21294. No measured factory bore, full-format or broadband performance claim."
    ]
  },
  "elements": [
    {
      "id": 1,
      "name": "L1",
      "label": "L1",
      "type": "Source Spherical Element",
      "nd": 1.678,
      "vd": 55.2,
      "indexReference": "d",
      "glass": "Literal helium-d/Abbe pair; no exact catalog glass identity or calibrated spectral curve."
    },
    {
      "id": 2,
      "name": "L2",
      "label": "L2",
      "type": "Source Spherical Element",
      "nd": 1.511,
      "vd": 60.4,
      "indexReference": "d",
      "glass": "Literal helium-d/Abbe pair; no exact catalog glass identity or calibrated spectral curve."
    },
    {
      "id": 3,
      "name": "L3",
      "label": "L3",
      "type": "Source Spherical Element",
      "nd": 1.626,
      "vd": 35.7,
      "indexReference": "d",
      "glass": "Literal helium-d/Abbe pair; no exact catalog glass identity or calibrated spectral curve."
    },
    {
      "id": 4,
      "name": "L4",
      "label": "L4",
      "type": "Source Spherical Element",
      "nd": 1.651,
      "vd": 55.9,
      "indexReference": "d",
      "glass": "Literal helium-d/Abbe pair; no exact catalog glass identity or calibrated spectral curve."
    }
  ],
  "surfaces": [
    {
      "label": "1",
      "R": 25.3112,
      "sd": 9,
      "d": 2.1808,
      "medium": 1
    },
    {
      "label": "2",
      "R": "flat",
      "sd": 8.4,
      "d": 0.6612
    },
    {
      "label": "3",
      "R": -66.9552,
      "sd": 8.4,
      "d": 0.9164,
      "medium": 2
    },
    {
      "label": "4",
      "R": 37.8972,
      "sd": 7,
      "d": 1.218
    },
    {
      "label": "5",
      "R": -61.5032,
      "sd": 7,
      "d": 0.9164,
      "medium": 3
    },
    {
      "label": "6",
      "R": 39.266,
      "sd": 8.4,
      "d": 2
    },
    {
      "label": "STO",
      "R": "flat",
      "d": 1.132
    },
    {
      "label": "7",
      "R": 130.1172,
      "sd": 8.7,
      "d": 1.9372,
      "medium": 4
    },
    {
      "label": "8",
      "R": -30.9024,
      "sd": 8.7,
      "d": 115.62607243740936
    }
  ],
  "aperture": {
    "nominalFNumber": 8,
    "fStops": [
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
    "fullFieldDeg": 10,
    "maxTraceFieldDeg": 5
  },
  "rays": {
    "offAxisFieldFrac": 1
  },
  "focus": {
    "closeFocusM": 1000000000000000,
    "description": "Infinity-only patent reference. Finite focusing is not modeled."
  },
  "groups": [],
  "layout": {
    "yScFill": 0.5
  }
} satisfies LensDataV2Input;
export default data;
