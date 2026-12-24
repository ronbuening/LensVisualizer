import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Steinheil Cassar Series 0 50mm f/3.5 — E1 representative ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "steinheil-cassar-series-0-50mm-de434759-e1",
  maker: "Steinheil",
  name: "Steinheil Cassar Series 0 50mm f/3.5 — E1 representative",
  subtitle: "Provisional half-scale patent infinity model; exact nD, independent signed Gprime replay, estimated iris/rims",

  catalog: {
    imageCircleMm: 45.79050119839266,
    specs: [
      "3 uncemented source elements; DE434759C Example1 half-scale inferred",
      "Historical1933 5cmf3.5 Series0 plate1x1.5inch; exact factory scale and powered section unproven",
      "No signed Abbe, stop, rims or BF; nativeD only, Gprime exact values retained in audit",
      "Iris fraction0.5 of rear air gap inferred, not factory stop",
      "Infinity only; no signed finite focus",
      "Iris at rear-gap midpoint is a neutral inference;20/80percent sensitivities preserved, not factory geometry",
      "Historical full plate circle tested with strong edge vignetting and weak tangential contrast retained",
      "Native model is D-reference only; exact signed Gprime replay separate, Cauchy V estimates not source-Abbe",
    ],
    elementCount: 3,
    groupCount: 3,
    focalLengthMm: { marketing: 50, design: 50 },
    fNumber: { marketing: 3.5, design: 3.5 },
  },

  source: {
    patentNumber: "DE 434759 C",
    example: { label: "Example 1", id: "1" },
    patentYear: 1926,
    authors: [],
    assignees: ["Optische Werke C. A. Steinheil Söhne GmbH"],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Native D index; signed Gprime retained in evidence",
      type: "Spherical",
      nd: 1.6094,
      indexReference: "D",
      indexReferenceNote: "Source signs nD and nGprime (434.05nm), no Abbe. No named glass or interpolated dispersion asserted.",
      glass: "Unmatched (historical nD/nGprime only; no Abbe published)",
    },
    {
      id: 2,
      name: "L2",
      label: "Native D index; signed Gprime retained in evidence",
      type: "Spherical",
      nd: 1.6138,
      indexReference: "D",
      indexReferenceNote: "Source signs nD and nGprime (434.05nm), no Abbe. No named glass or interpolated dispersion asserted.",
      glass: "Unmatched (historical nD/nGprime only; no Abbe published)",
    },
    {
      id: 3,
      name: "L3",
      label: "Native D index; signed Gprime retained in evidence",
      type: "Spherical",
      nd: 1.6094,
      indexReference: "D",
      indexReferenceNote: "Source signs nD and nGprime (434.05nm), no Abbe. No named glass or interpolated dispersion asserted.",
      glass: "Unmatched (historical nD/nGprime only; no Abbe published)",
    },
  ],
  surfaces: [
    { label: "1", R: 20.34, d: 3, sd: 7.4, medium: 1 },
    { label: "2", R: -126.45, d: 4.77, sd: 7.4 },
    { label: "3", R: -21.77, d: 1, sd: 6.1, medium: 2 },
    { label: "4", R: 20.835, d: 2.5875, sd: 6.1 },
    { label: "STO", R: "flat", d: 2.5875 },
    { label: "5", R: 206.6, d: 3, sd: 6.6, medium: 3 },
    { label: "6", R: -18.42, d: 41.98021726801367, sd: 6.6 },
  ],

  focus: { closeFocusM: 1000000000000000, description: "Infinity only. Source has no signed finite schedule." },

  aperture: { nominalFNumber: 3.5, fStops: [3.5, 4, 5.6, 8, 11, 16], maxFNumber: 16 },

  layout: { yScFill: 0.43 },
} satisfies LensDataV2Input;

export default LENS_DATA;
