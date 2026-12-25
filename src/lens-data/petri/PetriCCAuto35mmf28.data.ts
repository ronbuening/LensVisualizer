import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Petri C.C. Auto 35mm f/2.8 — long factory reference      ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto35-f28-long-factory",
  maker: "Petri",
  name: "Petri C.C. Auto 35mm f/2.8 — long factory reference",
  subtitle: "Original internal sheet img215 left; distinct from compact EE Auto35mm",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2666,
    specs: [
      "Original long C.C.6element/5group factory prescription; distinct from compact EE35",
      "Eleven actual powered surfaces; factory D7 2.647mm retained instead of secondary2.55mm",
      "All signed effective clear diameters preserved; physical glass diameters recorded separately",
      "Iris split2.12734+2.03266mm in original4.16mm gap afterL3 before F5 is inferred from archive diagram, not a signed iris row",
      "Literal factory38.1484mm image interval and60.6985mm track retained without refocus or power fitting",
      "Nominal supplied Sumita d-line only; no finite law, generic plate, historical melt or broadband parity claim",
      "Inferred ideal iris targets source nominal f2.8; signed S4 clear aperture limits admitted axial opening to f2.8282; no factory cap enlarged",
      "Factory supplied clear apertures define optical caps; unsigned outer glass edge/bevel construction is outside this reference model",
    ],
    elementCount: 6,
    groupCount: 5,
    focalLengthMm: { marketing: 35, design: 35.8632 },
    fNumber: { marketing: 2.8, design: 2.8281651564727293 },
  },

  source: { sdSource: "source-table", issuer: "Petri Camera Co." },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Factory long C.C. glass 1",
      type: "Factory named spherical glass",
      nd: 1.62041,
      vd: 60.3,
      indexReference: "d",
      glass: "SK16 — supplied Sumita nominal d-line; no historic melt claim",
    },
    {
      id: 2,
      name: "L2",
      label: "Factory long C.C. glass 2",
      type: "Factory named spherical glass",
      nd: 1.67003,
      vd: 47.2,
      indexReference: "d",
      glass: "BAF10 — supplied Sumita nominal d-line; no historic melt claim",
    },
    {
      id: 3,
      name: "L3",
      label: "Factory long C.C. glass 3",
      type: "Factory named spherical glass",
      nd: 1.65844,
      vd: 50.8,
      indexReference: "d",
      glass: "SSK5 — supplied Sumita nominal d-line; no historic melt claim",
    },
    {
      id: 4,
      name: "L4",
      label: "Factory long C.C. glass 4",
      type: "Factory named spherical glass",
      nd: 1.60342,
      vd: 38,
      indexReference: "d",
      glass: "F5 — supplied Sumita nominal d-line; no historic melt claim",
    },
    {
      id: 5,
      name: "L5",
      label: "Factory long C.C. glass 5",
      type: "Factory named spherical glass",
      nd: 1.64769,
      vd: 33.9,
      indexReference: "d",
      glass: "SF2 — supplied Sumita nominal d-line; no historic melt claim",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Factory long C.C. glass 6",
      type: "Factory named spherical glass",
      nd: 1.6935,
      vd: 53.4,
      indexReference: "d",
      glass: "LAK13 — supplied Sumita nominal d-line; no historic melt claim",
      cemented: "C1",
    },
  ],
  surfaces: [
    { label: "S1", R: 73.746, d: 2.269, sd: 19, medium: 1 },
    { label: "S2", R: 32.146, d: 34.037, sd: 16.2 },
    { label: "S3", R: 40.617, d: 3.404, sd: 8.75, medium: 2 },
    { label: "S4", R: -742.642, d: 0.113, sd: 8.55 },
    { label: "S5", R: 27.642, d: 4.916, sd: 8.5, medium: 3 },
    { label: "S6", R: 116.745, d: 2.12734, sd: 7.85 },
    { label: "STO", R: "flat", d: 2.0326600000000004 },
    { label: "S7", R: -35.058, d: 2.647, sd: 7.3, medium: 4 },
    { label: "S8", R: 18.813, d: 2.912, sd: 6.8 },
    { label: "S9", R: 173.965, d: 0.9455, sd: 6.9, medium: 5 },
    { label: "S10", R: 16.791, d: 5.295, sd: 7.2, medium: 6 },
    { label: "S11", R: -21.972, d: 38.1484, sd: 7.5 },
  ],

  focus: { closeFocusM: 1000000000, description: "Factory infinity reference only; no signed finite prescription." },
  gaps: {},

  aperture: {
    nominalFNumber: 2.7169994777881032,
    fStops: [
      2.7169994777881032,
      3.8814278254115764,
      5.4339989555762065,
      7.762855650823153,
      10.673926519881835,
      15.525711301646306,
      21.34785303976367,
    ],
    maxFNumber: 21.34785303976367,
  },

  projection: { kind: "rectilinear" },

  sensorStack: { source: "unresolved", note: "No signed camera plate or generic stack added", profile: null },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
