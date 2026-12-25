import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Carl Zeiss Jena Prakticar 50mm f/1.4 — 1982 Variant 23   ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-jena-prakticar50-f14-1982-var23-factory",
  maker: "Carl Zeiss Jena",
  name: "Carl Zeiss Jena Prakticar 50mm f/1.4 — 1982 Variant 23",
  subtitle: "Second production optical design; original Optik-Daten 55 04 41:007.25, calculated 1 June 1982",
  visible: false,

  catalog: {
    lensMounts: ["praktica-b"],
    imageFormat: "135-full-frame",
    imageCircleMm: 43.3,
    specs: [
      "Actual factory Variant23 prescription, distinct from first-series Prakticar and patent approximation",
      "Literal factory radii, distances, clear diameters and e-line ne/Ve retained",
      "Signed physical iris diameter23.01mm at9.44 + 7.03mm; real geometric f/1.45",
      "Native paraxial aperture parameter reproduces the signed physical iris; not a forced retail f/1.4",
      "Signed mean image distance37.85mm used; other printed37.93mm preserved as diagnostic",
      "Infinity only; no finite focus, inferred motion or generic camera stack",
      "Reference e-line only; no invented historical Sellmeier data, photopic or measured MTF parity",
      "All factory iris presets reproduce the signed physical diameters; native labels are paraxial f-numbers, not retuned retail dial values",
      "First factory ne1.68101 confirmed by both original sheet and original patent; parent1.68107 is a transcription control only",
      "Source f52.00/f52.05 and image distances37.85/37.93 retained separately; no focus fit",
    ],
    elementCount: 7,
    groupCount: 6,
    focalLengthMm: { marketing: 50, design: 52.05 },
    fNumber: { marketing: 1.4, design: 1.45 },
  },

  source: { sdSource: "source-table", issuer: "VEB Carl Zeiss Jena" },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Factory Variant23 glass1",
      type: "Original factory e-line glass",
      nd: 1.68101,
      vd: 54.74,
      indexReference: "e",
      glass: "LaK14 / SK22 — factory ne/Ve, no modern dispersion substitution",
    },
    {
      id: 2,
      name: "L2",
      label: "Factory Variant23 glass2",
      type: "Original factory e-line glass",
      nd: 1.67341,
      vd: 46.89,
      indexReference: "e",
      glass: "BaF10 — factory ne/Ve, no modern dispersion substitution",
    },
    {
      id: 3,
      name: "L3",
      label: "Factory Variant23 glass3",
      type: "Original factory e-line glass",
      nd: 1.7343,
      vd: 28.12,
      indexReference: "e",
      glass: "SF10 — factory ne/Ve, no modern dispersion substitution",
    },
    {
      id: 4,
      name: "L4",
      label: "Factory Variant23 glass4",
      type: "Original factory e-line glass",
      nd: 1.72311,
      vd: 29.29,
      indexReference: "e",
      glass: "SF1 — factory ne/Ve, no modern dispersion substitution",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Factory Variant23 glass5",
      type: "Original factory e-line glass",
      nd: 1.69649,
      vd: 53.29,
      indexReference: "e",
      glass: "LaK75 — factory ne/Ve, no modern dispersion substitution",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Factory Variant23 glass6",
      type: "Original factory e-line glass",
      nd: 1.69649,
      vd: 53.29,
      indexReference: "e",
      glass: "LaK75 — factory ne/Ve, no modern dispersion substitution",
    },
    {
      id: 7,
      name: "L7",
      label: "Factory Variant23 glass7",
      type: "Original factory e-line glass",
      nd: 1.67341,
      vd: 46.89,
      indexReference: "e",
      glass: "BaF10 — factory ne/Ve, no modern dispersion substitution",
    },
  ],
  surfaces: [
    { label: "S1", R: 35.355, d: 6.5, sd: 21.9, medium: 1 },
    { label: "S2", R: 115.795, d: 0.13, sd: 21.4 },
    { label: "S3", R: 24.235, d: 5.16, sd: 16.85, medium: 2 },
    { label: "S4", R: 24.415, d: 0.8, sd: 14.1 },
    { label: "S5", R: 23.42, d: 2.62, sd: 13.8, medium: 3 },
    { label: "S6", R: 14.808, d: 9.44, sd: 11.8 },
    { label: "STO", R: "flat", d: 7.03 },
    { label: "S7", R: -15.398, d: 1.66, sd: 11.4, medium: 4 },
    { label: "S8", R: 3418, d: 7, sd: 13.9, medium: 5 },
    { label: "S9", R: -24.33, d: 0.2, sd: 14.7 },
    { label: "S10", R: -99.582, d: 4.67, sd: 15.3, medium: 6 },
    { label: "S11", R: -28.129, d: 0.14, sd: 15.5 },
    { label: "S12", R: 106.18, d: 3.2, sd: 14.8, medium: 7 },
    { label: "S13", R: -184.12, d: 37.85, sd: 15 },
  ],

  focus: {
    closeFocusM: 1000000000,
    description: "Factory infinity reference only. No source finite stations or inferred focus travel.",
  },
  gaps: {},

  aperture: {
    nominalFNumber: 1.5072935111019468,
    fStops: [
      1.5072935111019468,
      2.0294221000851844,
      2.868719908226286,
      4.056470607070853,
      5.74218935272447,
      8.122441145305809,
      11.48437870544894,
      16.206926958156913,
      22.96875741089788,
    ],
    maxFNumber: 22.96875741089788,
  },

  sensorStack: { source: "unresolved", note: "No camera plate signed; no generic stack added", profile: null },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
