import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Petri Color 35E 40mm f/2.8 — provisional factory         ║
 * ║ reference                                                            ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-color35e-40mm-f28-factory",
  maker: "Petri",
  name: "Petri Color 35E 40mm f/2.8 — provisional factory reference",
  subtitle: "Front-cell-focused fixed-camera4/3; explicit R4 source-typo hypothesis, d-line infinity only",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2666,
    specs: [
      "Original factory img208 middle, D2=2.34 front-cell Color35E; distinct from unit-focus Color35",
      "Source literally prints R4+13.46; modeled+13.49 is an explicit probable numerical-typo hypothesis, not a misreading or verified manufactured radius",
      "All other original radii/gaps/clear apertures and signed31.754mm image interval unchanged",
      "Physical blank diameters retained separately from optical clear caps; no invented bevel or land",
      "Iris midpoint inferred in3.21mm gap; position and aperture conventions evaluated by controls",
      "Source headerf2.8 and footerf2.9 ambiguity retained; original Color35 test is not a35E benchmark",
      "Nominal d-line infinity only, no signed finite travel, historical spectrum or measured MTF parity",
    ],
    elementCount: 4,
    groupCount: 3,
    focalLengthMm: { marketing: 40, design: 40.119 },
    fNumber: { marketing: 2.8, design: 2.895245992827396 },
  },

  source: { sdSource: "source-table", issuer: "Petri Camera Co." },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Factory glass 1",
      type: "Factory spherical glass",
      nd: 1.6968,
      vd: 55.6,
      indexReference: "d",
      glass: "LaK14 — nominal source d index, no exact historical melt or broadband identity claim",
    },
    {
      id: 2,
      name: "L2",
      label: "Factory glass 2",
      type: "Factory spherical glass",
      nd: 1.6398,
      vd: 34.6,
      indexReference: "d",
      glass: "SF7 — nominal source d index, no exact historical melt or broadband identity claim",
    },
    {
      id: 3,
      name: "L3",
      label: "Factory glass 3",
      type: "Factory spherical glass",
      nd: 1.54072,
      vd: 47.2,
      indexReference: "d",
      glass: "LLF2 — nominal source d index, no exact historical melt or broadband identity claim",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Factory glass 4",
      type: "Factory spherical glass",
      nd: 1.734,
      vd: 51.5,
      indexReference: "d",
      glass: "Historical Ohara LaK09 (leading zero) — nominal source d index, no exact historical melt or broadband identity claim",
      cemented: "C1",
    },
  ],
  surfaces: [
    { label: "S1", R: 14.8, d: 3.94, sd: 7.15, clearSd: 7.15, medium: 1 },
    { label: "S2", R: 154, d: 2.34, sd: 6.5, clearSd: 6.5 },
    { label: "S3", R: -36.96, d: 1.07, sd: 5.85, clearSd: 5.85, medium: 2 },
    { label: "S4", R: 13.49, d: 1.605, sd: 5.5, clearSd: 5.5 },
    { label: "STO", R: "flat", d: 1.605 },
    { label: "S5", R: 198.76, d: 1, sd: 5.65, clearSd: 5.65, medium: 3 },
    { label: "S6", R: 20.43, d: 3.84, sd: 5.7, clearSd: 5.7, medium: 4 },
    { label: "S7", R: -25.93, d: 31.754, sd: 6, clearSd: 6 },
  ],

  focus: {
    closeFocusM: 1000000000000000,
    description: "Infinity reference only; no signed finite focus travel; front-cell mechanism not extrapolated.",
  },

  aperture: {
    nominalFNumber: 2.7433622767403056,
    fStops: [
      2.7433622767403056,
      3.9190889667718656,
      5.486724553480611,
      7.838177933543731,
      10.77749465862263,
      15.676355867087462,
      21.55498931724526,
    ],
    maxFNumber: 21.55498931724526,
  },

  projection: { kind: "rectilinear" },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
