import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Petri C.C. 500mm f/5.6 — final triplet reference         ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-cc500-f56-final-factory",
  maker: "Petri",
  name: "Petri C.C. 500mm f/5.6 — final triplet reference",
  subtitle: "Final factory3/3 associated with production preset lens, not the earlier prototype; unknown rear cover omitted",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2666,
    specs: [
      "Original factory img214 left, final three-glass triplet reference; no prototype or1000mm model built",
      "OEM records say preset diaphragm, despite request alias Auto; exact original material/melt and production ray parity unproven",
      "Behind-lens iris region reported; reference assumes1mm behind L3 with wide rear-station controls, not a measured stop",
      "Unquantified mount-side protective flat cover explicitly omitted, no guessed index/thickness or plane compensation",
      "All source radii/gaps/effective clear diameters and440.78mm image interval retained; physical blank phi separate",
      "Nominal Sumita d-line infinity only; no finite law, spectral identity, photopic or actual measured production MTF claim",
      "Ideal nominalf5.6 iris inferred; original clear caps govern admitted cone, no enlargement",
    ],
    elementCount: 3,
    groupCount: 3,
    focalLengthMm: { marketing: 500, design: 500 },
    fNumber: { marketing: 5.6, design: 5.656363841689078 },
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
    { label: "S1", R: 274.54, d: 11.13, sd: 44.2, clearSd: 44.2, medium: 1 },
    { label: "S2", R: -515.6, d: 38.44, sd: 43.9, clearSd: 43.9 },
    { label: "S3", R: -235.7, d: 7.08, sd: 39.1, clearSd: 39.1, medium: 2 },
    { label: "S4", R: 549.28, d: 32.37, sd: 38.9, clearSd: 38.9 },
    { label: "S5", R: 689.49, d: 11.13, sd: 39.45, clearSd: 39.45, medium: 3 },
    { label: "S6", R: -272.32, d: 1, sd: 39.4, clearSd: 39.4 },
    { label: "STO", R: "flat", d: 439.78 },
  ],

  focus: {
    closeFocusM: 1000000000000000,
    description: "Infinity reference only; no signed finite travel, no extrapolated advertised near focus.",
  },

  aperture: {
    nominalFNumber: 5.574548520799971,
    fStops: [
      5.574548520799971,
      7.963640743999959,
      10.950006022999945,
      15.927281487999918,
      21.90001204599989,
      31.854562975999837,
    ],
    maxFNumber: 31.854562975999837,
  },

  projection: { kind: "rectilinear" },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
