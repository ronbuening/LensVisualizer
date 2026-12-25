import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Petri C.C. Auto 135mm f/2.8 Type I — factory reference   ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto135-f28-type1-factory",
  maker: "Petri",
  name: "Petri C.C. Auto 135mm f/2.8 Type I — factory reference",
  subtitle: "Actual internal sheet img210 right and earlier Type I production; distinct from later Type II and preset versions",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2666,
    specs: [
      "Actual earlier Type I five-element/five-group modified Ernostar factory prescription",
      "All signed effective caps retained; physical glass diameters recorded separately",
      "Iris after L4 uses the corresponding100mm gap fraction as a family starting assumption only; no direct135mm curve or physical iris measurement",
      "Literal source70.083mm image interval and57.09mm track retained without refocus",
      "Native d-line infinity only; no finite schedule, generic plate or historical melt/broadband parity claim",
      "Full original photographed specimen/advertisement evidence remains private; no source illustrations for republication",
      "Ideal inferred iris targets nominal f2.8; signed caps limit admitted axial opening to approximately f2.90, no enlargement",
    ],
    elementCount: 5,
    groupCount: 5,
    focalLengthMm: { marketing: 135, design: 134.103 },
    fNumber: { marketing: 2.8, design: 2.9009653314057275 },
  },

  source: { sdSource: "source-table", issuer: "Petri Camera Co." },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Factory glass 1",
      type: "Factory named spherical glass",
      nd: 1.58913,
      vd: 61.2,
      indexReference: "d",
      glass: "SK5 — original patentE2 d-line Nd/V, no historic melt/partial dispersion claim",
    },
    {
      id: 2,
      name: "L2",
      label: "Factory glass 2",
      type: "Factory named spherical glass",
      nd: 1.58913,
      vd: 61.2,
      indexReference: "d",
      glass: "SK5 — original patentE2 d-line Nd/V, no historic melt/partial dispersion claim",
    },
    {
      id: 3,
      name: "L3",
      label: "Factory glass 3",
      type: "Factory named spherical glass",
      nd: 1.58913,
      vd: 61.2,
      indexReference: "d",
      glass: "SK5 — original patentE2 d-line Nd/V, no historic melt/partial dispersion claim",
    },
    {
      id: 4,
      name: "L4",
      label: "Factory glass 4",
      type: "Factory named spherical glass",
      nd: 1.72151,
      vd: 29.3,
      indexReference: "d",
      glass: "SF18 — original patentE2 d-line Nd/V, no historic melt/partial dispersion claim",
    },
    {
      id: 5,
      name: "L5",
      label: "Factory glass 5",
      type: "Factory named spherical glass",
      nd: 1.74,
      vd: 28.2,
      indexReference: "d",
      glass: "SF3 — original patentE2 d-line Nd/V, no historic melt/partial dispersion claim",
    },
  ],
  surfaces: [
    { label: "S1", R: 43.51, d: 7.49, sd: 23.15, medium: 1 },
    { label: "S2", R: 148.5, d: 0.09, sd: 22.6 },
    { label: "S3", R: 49.21, d: 4.82, sd: 21.65, medium: 2 },
    { label: "S4", R: 80.3, d: 0.09, sd: 20.8 },
    { label: "S5", R: 49.21, d: 4.82, sd: 20.15, medium: 3 },
    { label: "S6", R: 80.3, d: 7.31, sd: 19 },
    { label: "S7", R: 453.1, d: 2.41, sd: 16.2, medium: 4 },
    { label: "S8", R: 26.57, d: 3.16750875782881, sd: 14.3 },
    { label: "STO", R: "flat", d: 22.70249124217119 },
    { label: "S9", R: 95.74, d: 4.19, sd: 12.65, medium: 5 },
    { label: "S10", R: "flat", d: 70.083, sd: 12.5 },
  ],

  focus: { closeFocusM: 1000000000, description: "Factory infinity reference only; no signed finite pose." },
  gaps: {},

  aperture: {
    nominalFNumber: 2.7661074405281942,
    fStops: [
      2.7661074405281942,
      3.951582057897421,
      5.5322148810563885,
      7.903164115794842,
      10.866850659217906,
      15.806328231589683,
      21.733701318435813,
    ],
    maxFNumber: 21.733701318435813,
  },

  projection: { kind: "rectilinear" },

  sensorStack: { source: "unresolved", note: "No signed plate or generic stack added", profile: null },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
