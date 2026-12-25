import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Carl Zeiss Jena Flektogon 20mm f/2.8 — V461-associated   ║
 * ║ reconstruction                                                       ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-jena-flektogon20-f28-v461-dd129582e2",
  maker: "Carl Zeiss Jena",
  name: "Carl Zeiss Jena Flektogon 20mm f/2.8 — V461-associated reconstruction",
  subtitle: "Provisional DD129582A Table2, scale20.91mm; not an exact production sheet",
  visible: false,

  catalog: {
    lensMounts: ["m42", "praktica-b"],
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2666,
    specs: [
      "Provisional production-associated Table2; original V461 contour and historical glass ordering support association, not exact factory glass geometry",
      "Literal patent radii, spacings and e-line indices at explicit20.91mm inferred scale",
      "Signed patent image interval1.84f retained; factory38.30/38.50mm are diagnostic comparisons only",
      "Iris midpoint after L5 and all clear rims are inferred from original section, not signed values",
      "Intentional asymmetric coma and wave distortion retained without correction",
      "Infinity e-line only; no finite motion, invented dispersion or generic camera stack",
      "Inferred source-f2.8 paraxial iris yields actual real EP7.168mm/f2.917; archival EP7.38 is a comparison, not forced",
    ],
    elementCount: 9,
    groupCount: 8,
    focalLengthMm: { marketing: 20, design: 20.910545498663502 },
    fNumber: { marketing: 2.8, design: 2.9171424766171428 },
  },

  source: {
    patentNumber: "DD 129582 A",
    example: { label: "Table 2", id: "2" },
    patentYear: 1977,
    authors: ["Eberhard Dietzsch", "Gudrun Schneider"],
    assignees: ["VEB Carl Zeiss Jena"],
    sdSource: "heuristic",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Table2 historical glass 1",
      type: "Patent historical e-line glass",
      nd: 1.6229,
      vd: 60,
      indexReference: "e",
      glass: "SK16 — historical family corroboration; literal patent ne/Ve only",
    },
    {
      id: 2,
      name: "L2",
      label: "Table2 historical glass 2",
      type: "Patent historical e-line glass",
      nd: 1.6413,
      vd: 55.3,
      indexReference: "e",
      glass: "SK18 — historical family corroboration; literal patent ne/Ve only",
    },
    {
      id: 3,
      name: "L3",
      label: "Table2 historical glass 3",
      type: "Patent historical e-line glass",
      nd: 1.681,
      vd: 54.7,
      indexReference: "e",
      glass: "SK22 — historical family corroboration; literal patent ne/Ve only",
    },
    {
      id: 4,
      name: "L4",
      label: "Table2 historical glass 4",
      type: "Patent historical e-line glass",
      nd: 1.6965,
      vd: 53.3,
      indexReference: "e",
      glass: "SSK10 — historical family corroboration; literal patent ne/Ve only",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Table2 historical glass 5",
      type: "Patent historical e-line glass",
      nd: 1.6295,
      vd: 35.3,
      indexReference: "e",
      glass: "F7 — historical family corroboration; literal patent ne/Ve only",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Table2 historical glass 6",
      type: "Patent historical e-line glass",
      nd: 1.5186,
      vd: 64.1,
      indexReference: "e",
      glass: "BK7 — historical family corroboration; literal patent ne/Ve only",
    },
    {
      id: 7,
      name: "L7",
      label: "Table2 historical glass 7",
      type: "Patent historical e-line glass",
      nd: 1.7617,
      vd: 27.3,
      indexReference: "e",
      glass: "SF4 — historical family corroboration; literal patent ne/Ve only",
    },
    {
      id: 8,
      name: "L8",
      label: "Table2 historical glass 8",
      type: "Patent historical e-line glass",
      nd: 1.6059,
      vd: 60.7,
      indexReference: "e",
      glass: "SK14 — historical family corroboration; literal patent ne/Ve only",
    },
    {
      id: 9,
      name: "L9",
      label: "Table2 historical glass 9",
      type: "Patent historical e-line glass",
      nd: 1.5544,
      vd: 63.3,
      indexReference: "e",
      glass: "PSK3 — historical family corroboration; literal patent ne/Ve only",
    },
  ],
  surfaces: [
    { label: "S1", R: 60.8481, d: 6.078537000000001, sd: 27.7, medium: 1 },
    { label: "S2", R: 163.16073, d: 0.10036799999999999, sd: 27.7 },
    { label: "S3", R: 23.427564, d: 2.042907, sd: 17, medium: 2 },
    { label: "S4", R: 12.999747000000001, d: 6.028353, sd: 11.69 },
    { label: "S5", R: 29.209179000000002, d: 1.844262, sd: 13, medium: 3 },
    { label: "S6", R: 10.774923, d: 5.6101529999999995, sd: 9.69 },
    { label: "S7", R: 100.74437999999999, d: 3.38742, sd: 7.8, medium: 4 },
    { label: "S8", R: 8.600283, d: 7.801521, sd: 7.7, medium: 5 },
    { label: "S9", R: -61.329029999999996, d: 0.9315405, sd: 7.1 },
    { label: "STO", R: "flat", d: 0.9315405 },
    { label: "S10", R: 23.496567, d: 5.162679, sd: 7.7, medium: 6 },
    { label: "S11", R: -17.432667, d: 1.156323, sd: 7.7 },
    { label: "S12", R: -20.217879, d: 2.601204, sd: 7.8, medium: 7 },
    { label: "S13", R: 31.710015, d: 2.2227330000000003, sd: 7.8 },
    { label: "S14", R: -48.90849, d: 2.839578, sd: 8.5, medium: 8 },
    { label: "S15", R: -15.485946, d: 0.10036799999999999, sd: 8.5 },
    { label: "S16", R: 71.32401, d: 3.588156, sd: 10.1, medium: 9 },
    { label: "S17", R: -32.26413, d: 38.4744, sd: 10.1 },
  ],

  focus: { closeFocusM: 1000000000, description: "Provisional infinity only; no source-supported finite motion." },
  gaps: {},

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  projection: { kind: "rectilinear", fullFieldDeg: 93, maxTraceFieldDeg: 46.5 },

  sensorStack: { source: "unresolved", note: "No signed camera plate; no generic stack added", profile: null },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
