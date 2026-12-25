import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Petri C.C. Auto 100mm f/2.8 — rare factory reference     ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto100-f28-factory",
  maker: "Petri",
  name: "Petri C.C. Auto 100mm f/2.8 — rare factory reference",
  subtitle: "Actual internal sheet img210 middle and photographed specimen; limited-production scope",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2666,
    specs: [
      "Actual factory five-element/five-group modified Ernostar; mass retail launch not established",
      "All signed effective caps retained; physical glass diameters recorded separately",
      "Iris z22.37594 after L4 inferred from original patent curves; not a measured or signed iris",
      "Literal source52.176mm image interval and42.3mm track retained without refocus",
      "Native d-line infinity only; no finite schedule, generic plate or historical melt/broadband parity claim",
      "Full original photographed specimen/advertisement evidence remains private; no source illustrations for republication",
      "Ideal inferred iris targets nominal f2.8; signed caps limit admitted axial opening to approximately f2.901, no enlargement",
    ],
    elementCount: 5,
    groupCount: 5,
    focalLengthMm: { marketing: 100, design: 99.953 },
    fNumber: { marketing: 2.8, design: 2.901058540301396 },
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
    { label: "S1", R: 32.23, d: 5.55, sd: 17.25, medium: 1 },
    { label: "S2", R: 110, d: 0.07, sd: 16.85 },
    { label: "S3", R: 36.65, d: 3.57, sd: 16.2, medium: 2 },
    { label: "S4", R: 60.02, d: 0.07, sd: 15.5 },
    { label: "S5", R: 36.65, d: 3.57, sd: 15.05, medium: 3 },
    { label: "S6", R: 60.02, d: 5.42, sd: 14.15 },
    { label: "S7", R: 369.45, d: 1.78, sd: 12.1, medium: 4 },
    { label: "S8", R: 19.86, d: 2.34594, sd: 10.7 },
    { label: "STO", R: "flat", d: 16.81406 },
    { label: "S9", R: 71.02, d: 3.11, sd: 11, medium: 5 },
    { label: "S10", R: 3953.5, d: 52.176, sd: 11 },
  ],

  focus: { closeFocusM: 1000000000, description: "Factory infinity reference only; no signed finite pose." },
  gaps: {},

  aperture: {
    nominalFNumber: 2.762510085874154,
    fStops: [
      2.762510085874154,
      3.94644297982022,
      5.525020171748308,
      7.89288595964044,
      10.852718194505604,
      15.78577191928088,
    ],
    maxFNumber: 15.78577191928088,
  },

  projection: { kind: "rectilinear" },

  sensorStack: { source: "unresolved", note: "No signed plate or generic stack added", profile: null },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
