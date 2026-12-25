import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Petri C.C. Auto 135mm f/3.8 — powered-only factory       ║
 * ║ reference                                                            ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto135-f38-factory",
  maker: "Petri",
  name: "Petri C.C. Auto 135mm f/3.8 — powered-only factory reference",
  subtitle: "Original three-element/three-group triplet; unknown rear protective cover omitted",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2666,
    specs: [
      "Original Petri factory spherical triplet; distinct from135f3.5 and135f2.8 variants",
      "Factory engineer describes behind-element iris; reference assumes1mm behind last vertex, not a measured station",
      "Unquantified mount-side flat protective cover explicitly omitted, no guessed plate/index or focus compensation",
      "Signed source radii/gaps/caps,109.137mm image interval and50.52mm powered track retained",
      "Nominal Sumita d-line infinity only; no finite focus travel or historical melt/photopic parity claim",
      "Reference MTF is computed for powered-only source geometry, not measured retail performance",
      "Ideal nominalf3.8 iris inferred; signed source caps limit real admitted opening, no enlargement",
    ],
    elementCount: 3,
    groupCount: 3,
    focalLengthMm: { marketing: 135, design: 134.687 },
    fNumber: { marketing: 3.8, design: 3.899243898127514 },
  },

  source: { sdSource: "source-table", issuer: "Petri Camera Co." },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Factory glass 1",
      type: "Factory named spherical glass",
      nd: 1.62041,
      vd: 60.3,
      indexReference: "d",
      glass: "SK16 — supplied nominal Sumita d-line catalog; no historical melt or broadband identity claim",
    },
    {
      id: 2,
      name: "L2",
      label: "Factory glass 2",
      type: "Factory named spherical glass",
      nd: 1.62588,
      vd: 35.6,
      indexReference: "d",
      glass: "F1 — supplied nominal Sumita d-line catalog; no historical melt or broadband identity claim",
    },
    {
      id: 3,
      name: "L3",
      label: "Factory glass 3",
      type: "Factory named spherical glass",
      nd: 1.61272,
      vd: 58.6,
      indexReference: "d",
      glass: "SK4 — supplied nominal Sumita d-line catalog; no historical melt or broadband identity claim",
    },
  ],
  surfaces: [
    { label: "S1", R: 53.39, d: 5.77, sd: 17.3, medium: 1 },
    { label: "S2", R: -371.6, d: 16.84, sd: 16.95 },
    { label: "S3", R: -56.31, d: 3.85, sd: 13.15, medium: 2 },
    { label: "S4", R: 47.9, d: 16.36, sd: 12.8 },
    { label: "S5", R: 325, d: 7.7, sd: 14.2, medium: 3 },
    { label: "S6", R: -48, d: 1, sd: 14.4 },
    { label: "STO", R: "flat", d: 108.137 },
  ],

  focus: {
    closeFocusM: 1000000000,
    description: "Infinity only; whole-lens helicoid reported but no numerical finite travel modeled.",
  },
  gaps: {},

  aperture: {
    nominalFNumber: 3.7651949740547406,
    fStops: [
      3.7651949740547406,
      3.9633631305839376,
      5.548708382817513,
      7.926726261167875,
      10.899248609105829,
      15.85345252233575,
    ],
    maxFNumber: 15.85345252233575,
  },

  projection: { kind: "rectilinear" },

  sensorStack: {
    source: "unresolved",
    note: "Unknown lens-owned protective flat cover intentionally omitted; no compensating or generic camera plate added",
    profile: null,
  },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
