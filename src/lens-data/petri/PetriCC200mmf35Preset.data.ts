import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Petri C.C. 200mm f/3.5 Preset — wide-open factory        ║
 * ║ reference                                                            ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-cc200mm-f35-preset-factory",
  maker: "Petri",
  name: "Petri C.C. 200mm f/3.5 Preset — wide-open factory reference",
  subtitle: "Earlier preset5/4, not200/4Auto; d-line infinity, circular wide-open reference only",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2666,
    specs: [
      "Original factory img213 right, earlier200/3.5preset5/4; independently listed in V6 manual, distinct from200/4Auto",
      "All source radii, spacings, effective clear caps and99.3033mm image interval retained; physical blanks separate",
      "Actual iris shape and coordinate unmeasured; circular/native wide-open mathematical reference only, no stopped-down states",
      "Iris reference is midpoint of45.954mm long air gap after S6; upstream12.188mm-gap and long-gap controls quantify uncertainty, not measured placement",
      "No actual measured pupil, throughput or production MTF parity; nominal3.5 cone is constrained by original caps without enlargement",
      "Nominal Sumita d-line only; no exact historical melt/broadband identity or unsupported plate/sensor stack",
      "Infinity only; no signed finite travel or extrapolated2.5m pose, no presumed equivalence to later OEM200/3.5",
    ],
    elementCount: 5,
    groupCount: 4,
    focalLengthMm: { marketing: 200, design: 200.3443 },
    fNumber: { marketing: 3.5, design: 3.603312170465302 },
  },

  source: { sdSource: "source-table", issuer: "Petri Camera Co." },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Factory glass 1",
      type: "Factory spherical glass",
      nd: 1.58913,
      vd: 61.2,
      indexReference: "d",
      glass: "SK5 — nominal Sumita d-line reference, no exact historical melt or broadband identity",
    },
    {
      id: 2,
      name: "L2",
      label: "Factory glass 2",
      type: "Factory spherical glass",
      nd: 1.58913,
      vd: 61.2,
      indexReference: "d",
      glass: "SK5 — nominal Sumita d-line reference, no exact historical melt or broadband identity",
    },
    {
      id: 3,
      name: "L3",
      label: "Factory glass 3",
      type: "Factory spherical glass",
      nd: 1.71736,
      vd: 29.5,
      indexReference: "d",
      glass: "SF1 — nominal Sumita d-line reference, no exact historical melt or broadband identity",
    },
    {
      id: 4,
      name: "L4",
      label: "Factory glass 4",
      type: "Factory spherical glass",
      nd: 1.70154,
      vd: 41.1,
      indexReference: "d",
      glass: "BaSF7 — nominal Sumita d-line reference, no exact historical melt or broadband identity",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Factory glass 5",
      type: "Factory spherical glass",
      nd: 1.7552,
      vd: 27.5,
      indexReference: "d",
      glass: "SF4 — nominal Sumita d-line reference, no exact historical melt or broadband identity",
      cemented: "C1",
    },
  ],
  surfaces: [
    { label: "S1", R: 72.927, d: 10.75, sd: 27.8, clearSd: 27.8, medium: 1 },
    { label: "S2", R: 409.46, d: 0.4, sd: 27.1, clearSd: 27.1 },
    { label: "S3", R: 52.38, d: 9.59, sd: 26.05, clearSd: 26.05, medium: 2 },
    { label: "S4", R: 107.75, d: 12.188, sd: 25.2, clearSd: 25.2 },
    { label: "S5", R: 212.48, d: 4, sd: 20.5, clearSd: 20.5, medium: 3 },
    { label: "S6", R: 37.908, d: 22.977, sd: 19.5, clearSd: 19.5 },
    { label: "STO", R: "flat", d: 22.977 },
    { label: "S7", R: 117.56, d: 2.5, sd: 15, clearSd: 15, medium: 4 },
    { label: "S8", R: 134.67, d: 4.5, sd: 14.6, clearSd: 14.6, medium: 5 },
    { label: "S9", R: 340.69, d: 99.3033, sd: 14.2, clearSd: 14.2 },
  ],

  focus: { closeFocusM: 1000000000000000, description: "Infinity reference only; no signed finite distance/travel." },

  aperture: { nominalFNumber: 3.4713318433584917, fStops: [3.4713318433584917], maxFNumber: 3.4713318433584917 },

  projection: { kind: "rectilinear" },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
