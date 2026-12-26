import type { LensDataV2Input } from "../../types/lensDataV2.js";
/**
 * RECOVERY of prior US2910914A native100 conditional research, not a second optical design.
 * Sole example: source optical lengths x1.8 for the Tele-Iscaron180/2.8 family.
 * All signed radii, glass indices/Abbe and internal distances are unchanged apart from uniform scaling.
 * Image airgap: printed74.07mm; re-solved to73.91150722968219mm for paraxial infinity focus.
 * The Gaussian registration is derived, not source-tabulated, a claimed misprint or an MTF fit.
 * Literal source BF41.15 and both original tables remain preserved in source/analysis/audit.
 * Patent-figure caps native19/18/13, R6 active11 with opaque body18; inferred stop13+11.6.
 * Infinity-only, default0.90 gap-sag; no geometry override, finite-focus or factory-melt claim.
 * Original ISCO catalog plus historical correlation supports retail-family association.
 * Leitz Visoflex11910 alias counts once. No exact manufactured aperture identity is asserted.
 */
const LENS_DATA = {
  "schema": 2,
  "key": "isco-tele-iscaron-180mm-f28",
  "maker": "ISCO",
  "name": "ISCO TELE-ISCARON 180mm f/2.8",
  "subtitle": "US 2,910,914 A — sole example, uniformly scaled ×1.8; Leitz Visoflex11910 optical-family alias",
  "visible": false,
  "source": {
    "patentNumber": "US 2,910,914 A",
    "example": {
      "label": "Sole example",
      "id": null
    },
    "patentYear": 1959,
    "authors": [
      "Rudolf Solisch"
    ],
    "assignees": [
      "Isco Optische Werke GmbH"
    ],
    "sdSource": "figure-measured",
    "errata": [
      {
        "status": "unresolved",
        "note": "The source summarizes the L2-L3 index difference as0.07-1.0 after giving0.07-0.1. Literal1.59181-1.51454=0.07727 agrees with the narrower range. This prose discrepancy changes no stored optical value."
      }
    ]
  },
  "elements": [
    {
      "id": 1,
      "name": "L1",
      "label": "Element 1",
      "diagramLabel": "L1",
      "type": "Positive Meniscus",
      "nd": 1.58913,
      "vd": 61.2,
      "indexReference": "d",
      "glass": "Unmatched (source nd/Vd only; factory supplier unknown)",
      "role": "Front positive collector"
    },
    {
      "id": 2,
      "name": "L2",
      "label": "Element 2",
      "diagramLabel": "L2",
      "type": "Positive Meniscus",
      "nd": 1.59181,
      "vd": 58.3,
      "indexReference": "d",
      "glass": "Unmatched (source nd/Vd only; factory supplier unknown)",
      "role": "Front member of the cemented negative triplet",
      "cemented": "C1"
    },
    {
      "id": 3,
      "name": "L3",
      "label": "Element 3",
      "diagramLabel": "L3",
      "type": "Biconvex Positive",
      "nd": 1.51454,
      "vd": 54.6,
      "indexReference": "d",
      "glass": "Unmatched (source nd/Vd only; factory supplier unknown)",
      "role": "Low-index positive member inside the cemented triplet",
      "cemented": "C1"
    },
    {
      "id": 4,
      "name": "L4",
      "label": "Element 4",
      "diagramLabel": "L4",
      "type": "Biconcave Negative",
      "nd": 1.71736,
      "vd": 29.5,
      "indexReference": "d",
      "glass": "Unmatched (source nd/Vd only; factory supplier unknown)",
      "role": "High-index negative rear triplet member",
      "cemented": "C1"
    },
    {
      "id": 5,
      "name": "L5",
      "label": "Element 5",
      "diagramLabel": "L5",
      "type": "Plano-Convex Positive",
      "nd": 1.69895,
      "vd": 30.1,
      "indexReference": "d",
      "glass": "Unmatched (source nd/Vd only; factory supplier unknown)",
      "role": "Positive rear singlet after the iris"
    }
  ],
  "surfaces": [
    {
      "label": "1",
      "R": 118.908,
      "sd": 34.2,
      "medium": 1,
      "d": 6.48
    },
    {
      "label": "2",
      "R": 1230.552,
      "sd": 34.2,
      "d": 0.18
    },
    {
      "label": "3",
      "R": 63.0,
      "sd": 32.4,
      "medium": 2,
      "d": 16.38
    },
    {
      "label": "4",
      "R": 137.556,
      "sd": 32.4,
      "medium": 3,
      "d": 26.64
    },
    {
      "label": "5",
      "R": -371.952,
      "sd": 32.4,
      "medium": 4,
      "d": 4.14
    },
    {
      "label": "6",
      "R": 42.588,
      "sd": 19.8,
      "d": 23.4,
      "rimExtensionSd": 32.4
    },
    {
      "label": "STO",
      "R": "flat",
      "d": 20.88
    },
    {
      "label": "7",
      "R": 127.962,
      "sd": 23.4,
      "medium": 5,
      "d": 6.66
    },
    {
      "label": "8",
      "R": "flat",
      "sd": 23.4,
      // printed74.07; re-solved for paraxial infinity focus
      "d": 73.91150722968219
    }
  ],
  "focus": {
    "closeFocusM": 1000000000000000.0,
    "description": "Infinity-only recovery. Printed scaled image-airgap74.07mm is re-solved once to73.91150722968219mm for paraxial infinity focus under the repository image-plane convention; no source radius, glass or internal distance changes. Source BF41.15 remains in the analysis/audit. Catalog5.9ft close focus is metadata; no finite focusing cam is modeled."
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
  "projection": {
    "kind": "rectilinear",
    "fullFieldDeg": 13.6
  },
  "catalog": {
    "imageFormat": "135-full-frame",
    "lensMounts": [
      "exakta"
    ],
    "elementCount": 5,
    "groupCount": 3,
    "focalLengthMm": {
      "design": 180,
      "marketing": 180
    },
    "fNumber": {
      "design": 2.8,
      "marketing": 2.8
    },
    "closeFocusM": {
      "marketing": 1.79832
    },
    "specs": [
      "5 ELEMENTS / 3 GROUPS",
      "ALL SPHERICAL",
      "SOURCE ×1.8",
      "INFINITY ONLY",
      "ISCO / LEITZ11910 SHARED FAMILY"
    ]
  },
  "groups": [
    {
      "text": "I",
      "fromSurface": "1",
      "toSurface": "2"
    },
    {
      "text": "II",
      "fromSurface": "3",
      "toSurface": "6"
    },
    {
      "text": "III",
      "fromSurface": "7",
      "toSurface": "8"
    }
  ],
  "doublets": [
    {
      "text": "C1",
      "fromSurface": "3",
      "toSurface": "6"
    }
  ],
  "layout": {
    "yScFill": 0.7
  }
} satisfies LensDataV2Input;
export default LENS_DATA;
