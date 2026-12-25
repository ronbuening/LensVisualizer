import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Petri C.C. 1000mm f/8 — final triplet reference          ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-cc1000-f8-factory",
  maker: "Petri",
  name: "Petri C.C. 1000mm f/8 — final triplet reference",
  subtitle: "Factory3/3 associated with rare made-to-order production; powered-only reference",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2666,
    specs: [
      "Original factory img214 right; D4 reads65.05, not65.95; rare made-to-order reference",
      "OEM records indicate manual aperture; rare made-to-order production, no independently confirmed production count or exact historical melt",
      "Behind-L3 reference iris inferred and tested with broad rear-station controls; no source-signed or measured stop coordinate",
      "Powered-only; no unsigned protective cover or generic sensor stack added; no plane compensation",
      "All source radii/gaps/effective clear diameters and883.751mm image interval retained; physical blank phi separate",
      "Nominal Sumita d-line infinity only; no finite law, spectral identity, photopic or actual measured production MTF claim",
      "Ideal nominalf8.0 iris inferred; original clear caps govern admitted cone, no enlargement",
    ],
    elementCount: 3,
    groupCount: 3,
    focalLengthMm: { marketing: 1000, design: 999.982 },
    fNumber: { marketing: 8, design: 8.00033304976547 },
  },

  source: { sdSource: "source-table", issuer: "Petri Camera Co." },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Factory glass 1",
      type: "Factory spherical glass",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      glass: "BK7 — supplied nominal Sumita d-line, not an exact historical melt or full spectral identification",
    },
    {
      id: 2,
      name: "L2",
      label: "Factory glass 2",
      type: "Factory spherical glass",
      nd: 1.60342,
      vd: 38,
      indexReference: "d",
      glass: "F5 — supplied nominal Sumita d-line, not an exact historical melt or full spectral identification",
    },
    {
      id: 3,
      name: "L3",
      label: "Factory glass 3",
      type: "Factory spherical glass",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      glass: "BK7 — supplied nominal Sumita d-line, not an exact historical melt or full spectral identification",
    },
  ],
  surfaces: [
    { label: "S1", R: 558.06, d: 18.37, sd: 62.5, clearSd: 62.5, medium: 1 },
    { label: "S2", R: -971.11, d: 76.26, sd: 62.005, clearSd: 62.005 },
    { label: "S3", R: -465.87, d: 18.37, sd: 55.13, clearSd: 55.13, medium: 2 },
    { label: "S4", R: 1085.8, d: 65.05, sd: 54.86, clearSd: 54.86 },
    { label: "S5", R: 1354.1, d: 18.37, sd: 55.615, clearSd: 55.615, medium: 3 },
    { label: "S6", R: -546.65, d: 1, sd: 55.525, clearSd: 55.525 },
    { label: "STO", R: "flat", d: 882.751 },
  ],

  focus: {
    closeFocusM: 1000000000000000,
    description: "Infinity reference only; no signed finite travel, no extrapolated advertised near focus.",
  },

  aperture: {
    nominalFNumber: 7.983838076992441,
    fStops: [7.983838076992441, 10.977777355864607, 15.967676153984883, 21.955554711729214, 31.935352307969765],
    maxFNumber: 31.935352307969765,
  },

  projection: { kind: "rectilinear" },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
