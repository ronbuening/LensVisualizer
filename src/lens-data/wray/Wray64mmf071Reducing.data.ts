import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Wray reducing 64mm f/0.74 — printed 15.8:1               ║
 * ║ representative                                                       ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "wray-reducing-64mm-gb696902-e1-printed-15-8-finite",
  maker: "Wray",
  name: "Wray reducing 64mm f/0.74 — printed 15.8:1 representative",
  subtitle: "Provisional fixed finite-only source-ratio scope; signed plane retained with26.31µm defocus, not perfect true focus",

  catalog: {
    imageCircleMm: 16.9,
    specs: [
      "Finite-only patent representative; no infinity use",
      "Signed zero air contacts D2/D5 preserved; not cemented",
      "Actual signed-plane paraxial reduction15.903:1 vs printed15.8:1",
      "Scale64mm and iris/rims inferred; no exact retail manufacturing identity",
      "Printed15.8:1 finite-only scope expressly selected; not the different true-conjugate15.903:1 HOLD",
      "Object distance1070.95mm solved from source magnification5:79; image plane unchanged,26.31µm retained defocus",
      "No retailf0.71 aperture stretch, infinity state, exact factory prescription or measured NA claim",
    ],
    elementCount: 7,
    groupCount: 4,
    focalLengthMm: { marketing: 64, design: 64.09615242269138 },
    fNumber: { marketing: 0.71, design: 0.74 },
  },

  source: {
    patentNumber: "GB 696902 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 1953,
    authors: ["Charles Gorrie Wynne"],
    assignees: ["Wray Optical Works Limited"],
    sdSource: "heuristic",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Original normalized glass 1",
      type: "Spherical",
      nd: 1.717,
      vd: 47.9,
      indexReference: "D",
    },
    {
      id: 2,
      name: "L2",
      label: "Original normalized glass 2",
      type: "Spherical",
      nd: 1.691,
      vd: 54.8,
      indexReference: "D",
    },
    {
      id: 3,
      name: "L3",
      label: "Original normalized glass 3",
      type: "Spherical",
      nd: 1.748,
      vd: 27.8,
      indexReference: "D",
    },
    {
      id: 4,
      name: "L4",
      label: "Original normalized glass 4",
      type: "Spherical",
      nd: 1.651,
      vd: 58.6,
      indexReference: "D",
    },
    {
      id: 5,
      name: "L5",
      label: "Original normalized glass 5",
      type: "Spherical",
      nd: 1.748,
      vd: 27.8,
      indexReference: "D",
    },
    {
      id: 6,
      name: "L6",
      label: "Original normalized glass 6",
      type: "Spherical",
      nd: 1.572,
      vd: 57.7,
      indexReference: "D",
    },
    {
      id: 7,
      name: "L7",
      label: "Original normalized glass 7",
      type: "Spherical",
      nd: 1.744,
      vd: 44.7,
      indexReference: "D",
    },
  ],
  surfaces: [
    { label: "1", R: 151.68, d: 14.5472, sd: 45, medium: 1 },
    { label: "2", R: -1547.52, d: 0, sd: 45 },
    { label: "3", R: 69.8048, d: 18.1632, sd: 42, medium: 2 },
    { label: "4", R: -227.136, d: 1.888, sd: 42, medium: 3 },
    { label: "5", R: 137.92, d: 0, sd: 42 },
    { label: "6", R: 35.4624, d: 25.2736, sd: 31.2, medium: 4 },
    { label: "7", R: 169.984, d: 9.088, sd: 31.2, medium: 5 },
    { label: "8", R: 14.8352, d: 7.6352, sd: 13.3 },
    { label: "STO", R: "flat", d: 0 },
    { label: "9", R: 38.4128, d: 4.3328, sd: 13.5, medium: 6 },
    { label: "10", R: 14.5472, d: 20.9024, sd: 13, medium: 7 },
    { label: "11", R: "flat", d: 2.304, sd: 13 },
  ],

  focus: {
    closeFocusM: 1.1750846820467211,
    range: { kind: "fixed" },
    description: "Fixed finite source ratio15.8:1; declared distance solved per normal conjugate audit, source plane untouched. Residual26.3micrometres versus true signed-plane conjugate15.903:1 explicitly retained.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 0,
        objectDistanceMm: 1070.95,
        distanceReference: "first-surface",
        sourceMagnification: "5:79",
        source: "GB696902A sole example p2: subject/image ratio15.8, normalized source plane0.036 scaled64; object distance solved from printed ratio. Literal source rows and plane unchanged; in-focus ratio15.903 differs, no silent refocus.",
      },
    ],
  },

  aperture: { nominalFNumber: 0.74, fStops: [0.74, 1, 1.4, 2], maxFNumber: 2, blades: 12 },

  layout: { yScFill: 0.43 },
} satisfies LensDataV2Input;

export default LENS_DATA;
