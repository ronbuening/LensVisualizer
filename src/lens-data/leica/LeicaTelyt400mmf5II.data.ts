import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Leitz Telyt400mm F5 Type II — provisional infinity       ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "leitz-telyt400f5-ii-de1018236-table1-inferred-infinity-private",
  maker: "Leica",
  name: "Leitz Telyt400mm F5 Type II — provisional infinity",
  subtitle: "Patent Table1; inferred stop/rims and +0.2745mm d-line best-focus plane; exact retail prescription unproven",
  visible: false,

  catalog: {
    lensMounts: ["leica-visoflex"],
    imageFormat: "135-full-frame",
    imageCircleMm: 43.26,
    specs: [
      "Type II four-element rear cemented corrector association, not independently exact production prescription",
      "Source400mm f/5; signed BF175.3 and derived BF175.681361 preserved separately",
      "Infinity only; source glass/radii/thickness untouched",
      "Iris position/diameter and clear rims are estimates; not measured illumination",
      "Modeled image gap175.5745mm: signed175.3 + explicitly inferred0.2745mm axial f/5 D80 best focus; source plane preserved separately",
    ],
    elementCount: 4,
    groupCount: 3,
  },

  source: {
    patentNumber: "DE 1018236 B",
    example: { label: "Table 1", id: "1" },
    patentYear: 1957,
    authors: ["Walter Mandler"],
    assignees: ["Ernst Leitz Wetzlar GmbH"],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "L1",
      type: "Lens element",
      nd: 1.5687,
      vd: 63.1,
      indexReference: "d",
      glass: "Signed n/V, reference line not explicitly specified; d-line modeling convention",
      diagramLabel: "L1",
    },
    {
      id: 2,
      name: "L2",
      label: "L2",
      type: "Lens element",
      nd: 1.7283,
      vd: 28.3,
      indexReference: "d",
      glass: "Signed n/V, reference line not explicitly specified; d-line modeling convention",
      diagramLabel: "L2",
    },
    {
      id: 3,
      name: "L3",
      label: "L3",
      type: "Lens element",
      nd: 1.5827,
      vd: 46.5,
      indexReference: "d",
      glass: "Signed n/V, reference line not explicitly specified; d-line modeling convention",
      diagramLabel: "L3",
    },
    {
      id: 4,
      name: "L4",
      label: "L4",
      type: "Lens element",
      nd: 1.5148,
      vd: 60.6,
      indexReference: "d",
      glass: "Signed n/V, reference line not explicitly specified; d-line modeling convention",
      diagramLabel: "L4",
    },
  ],
  surfaces: [
    { label: "1", R: 119, d: 11.7, sd: 43, medium: 1 },
    { label: "2", R: -309.8, d: 29.3, sd: 43 },
    { label: "3", R: -160.9, d: 5.9, sd: 35, medium: 2 },
    { label: "4", R: 1148.7, d: 25, sd: 35 },
    { label: "STO", R: "flat", d: 77.4 },
    { label: "5", R: 57.65, d: 8.3, sd: 24, medium: 3 },
    { label: "6", R: -1443, d: 3.9, sd: 24, medium: 4 },
    { label: "7", R: 44.06, d: 175.5745, sd: 24 },
  ],

  focus: { closeFocusM: 1000000000000000, description: "Infinity only. No retail close-focus cam inferred." },

  aperture: { nominalFNumber: 5, fStops: [5, 8, 11, 16, 22], maxFNumber: 22 },

  projection: { kind: "rectilinear", fullFieldDeg: 6.2, maxTraceFieldDeg: 3.1 },

  layout: { scFill: 0.55, yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
