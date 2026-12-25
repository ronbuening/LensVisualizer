import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Petri ES Auto C.C. 40mm f/1.7 — factory reference        ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-es-auto-40mm-f17-factory",
  maker: "Petri",
  name: "Petri ES Auto C.C. 40mm f/1.7 — factory reference",
  subtitle: "Fixed-lens rangefinder 6/4; nominal d-line infinity, inferred iris",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2666,
    specs: [
      "Actual factory img205 right, six elements/four groups, original ES Auto camera; distinct from Color 35/35E and later38/2.7",
      "Every source radius, spacing, effective clear cap and22.584mm image interval retained; physical blank diameters separate",
      "Iris inferred from low-resolution OEM p13 sketch:5.69/4.86mm in10.55mm gap, not a measured actual stop; sensitivity controls",
      "Historical leading-zero Ohara LaK08 nd1.69350; not ordinary LaK8 or LAKN10; no exact material/melt identity or full dispersion claim",
      "Nominal d-line infinity only; no finite travel extrapolated from0.8m unit-focus mechanism",
      "No source aberration curve or measured production MTF parity claim, no unsigned plate or generic stack",
      "Factory caps govern actual aperture; no enlargement or artificial rim trimming",
    ],
    elementCount: 6,
    groupCount: 4,
    focalLengthMm: { marketing: 40, design: 40.025 },
    fNumber: { marketing: 1.7, design: 1.7398569308639933 },
  },

  source: { sdSource: "source-table", issuer: "Petri Camera Co." },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Factory glass 1",
      type: "Factory spherical glass",
      nd: 1.72342,
      vd: 38,
      indexReference: "d",
      glass: "BaSF8 — historical nominal d-line reference; no exact melt or spectral identity",
    },
    {
      id: 2,
      name: "L2",
      label: "Factory glass 2",
      type: "Factory spherical glass",
      nd: 1.72,
      vd: 50.3,
      indexReference: "d",
      glass: "LaK10 — historical nominal d-line reference; no exact melt or spectral identity",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Factory glass 3",
      type: "Factory spherical glass",
      nd: 1.69895,
      vd: 30,
      indexReference: "d",
      glass: "SF15 — historical nominal d-line reference; no exact melt or spectral identity",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Factory glass 4",
      type: "Factory spherical glass",
      nd: 1.62004,
      vd: 36.3,
      indexReference: "d",
      glass: "F2 — historical nominal d-line reference; no exact melt or spectral identity",
      cemented: "C2",
    },
    {
      id: 5,
      name: "L5",
      label: "Factory glass 5",
      type: "Factory spherical glass",
      nd: 1.6968,
      vd: 55.6,
      indexReference: "d",
      glass: "LaK14 — historical nominal d-line reference; no exact melt or spectral identity",
      cemented: "C2",
    },
    {
      id: 6,
      name: "L6",
      label: "Factory glass 6",
      type: "Factory spherical glass",
      nd: 1.6935,
      vd: 50.8,
      indexReference: "d",
      glass: "Historical Ohara LaK08 (leading zero) — historical nominal d-line reference; no exact melt or spectral identity",
    },
  ],
  surfaces: [
    { label: "S1", R: 22.36, d: 3.94, sd: 13, clearSd: 13, medium: 1 },
    { label: "S2", R: 57.96, d: 0.09, sd: 12.5, clearSd: 12.5 },
    { label: "S3", R: 14.69, d: 4.73, sd: 10.2, clearSd: 10.2, medium: 2 },
    { label: "S4", R: 147.9, d: 0.69, sd: 9.7, clearSd: 9.7, medium: 3 },
    { label: "S5", R: 9.8, d: 5.69, sd: 7.8, clearSd: 7.8 },
    { label: "STO", R: "flat", d: 4.86 },
    { label: "S6", R: -12.24, d: 0.98, sd: 6.7, clearSd: 6.7, medium: 4 },
    { label: "S7", R: -66.02, d: 4.93, sd: 8.4, clearSd: 8.4, medium: 5 },
    { label: "S8", R: -17.24, d: 0.35, sd: 9.7, clearSd: 9.7 },
    { label: "S9", R: 126.83, d: 4.73, sd: 13.35, clearSd: 13.35, medium: 6 },
    { label: "S10", R: -35.11, d: 22.584, sd: 13.4, clearSd: 13.4 },
  ],

  focus: {
    closeFocusM: 1000000000000000,
    description: "Infinity reference only. OEM helical unit-focus mechanism and0.8m limit do not provide signed finite numerical poses.",
  },

  aperture: {
    nominalFNumber: 1.7126564053001943,
    fStops: [
      1.7126564053001943,
      2.014889888588464,
      2.8208458440238493,
      4.029779777176928,
      5.641691688047699,
      8.059559554353855,
      11.08189438723655,
      16.11911910870771,
    ],
    maxFNumber: 16.11911910870771,
  },

  projection: { kind: "rectilinear" },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
