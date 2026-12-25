import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Petri EE Auto 35mm f/2.8 — compact factory reference     ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-ee-auto35-f28-compact-factory",
  maker: "Petri",
  name: "Petri EE Auto 35mm f/2.8 — compact factory reference",
  subtitle: "Original internal sheet img215 middle; distinct from long C.C.Auto35mm",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2666,
    specs: [
      "Original compact6element/5group EE prescription; not the earlier long C.C.Auto design",
      "Eleven actual powered surfaces; no phantom R116.74/4.16 row; original18.66mm first air gap retained",
      "All signed effective clear diameters preserved; physical glass diameters recorded separately",
      "Iris split3.09381+2.04619mm in original5.14mm gap afterL2 is inferred from archive diagram, not a signed iris row",
      "Literal factory37.375mm image interval and43.267mm track retained without refocus or power fitting",
      "Nominal supplied Sumita d-line only; no finite law, generic plate, historical melt or broadband parity claim",
      "Inferred ideal iris targets source nominal f2.8; signed clear apertures limit admitted axial opening to f2.8986; no factory cap enlarged",
    ],
    elementCount: 6,
    groupCount: 5,
    focalLengthMm: { marketing: 35, design: 36.018 },
    fNumber: { marketing: 2.8, design: 2.8985518912750177 },
  },

  source: { sdSource: "source-table", issuer: "Petri Camera Co." },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Factory compact EE glass 1",
      type: "Factory named spherical glass",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      glass: "BK7 — supplied Sumita nominal d-line; no historic melt claim",
    },
    {
      id: 2,
      name: "L2",
      label: "Factory compact EE glass 2",
      type: "Factory named spherical glass",
      nd: 1.717,
      vd: 47.9,
      indexReference: "d",
      glass: "LAF3 — supplied Sumita nominal d-line; no historic melt claim",
    },
    {
      id: 3,
      name: "L3",
      label: "Factory compact EE glass 3",
      type: "Factory named spherical glass",
      nd: 1.6727,
      vd: 32.2,
      indexReference: "d",
      glass: "SF5 — supplied Sumita nominal d-line; no historic melt claim",
    },
    {
      id: 4,
      name: "L4",
      label: "Factory compact EE glass 4",
      type: "Factory named spherical glass",
      nd: 1.56732,
      vd: 42.8,
      indexReference: "d",
      glass: "LF6 — supplied Sumita nominal d-line; no historic melt claim",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Factory compact EE glass 5",
      type: "Factory named spherical glass",
      nd: 1.713,
      vd: 53.9,
      indexReference: "d",
      glass: "LAK8 — supplied Sumita nominal d-line; no historic melt claim",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Factory compact EE glass 6",
      type: "Factory named spherical glass",
      nd: 1.63854,
      vd: 55.5,
      indexReference: "d",
      glass: "SK18 — supplied Sumita nominal d-line; no historic melt claim",
    },
  ],
  surfaces: [
    { label: "S1", R: 39.79, d: 2.06, sd: 15, medium: 1 },
    { label: "S2", R: 18.31, d: 18.66, sd: 13 },
    { label: "S3", R: 21.73, d: 5.79, sd: 8.05, medium: 2 },
    { label: "S4", R: -105.9, d: 3.09381, sd: 7.6 },
    { label: "STO", R: "flat", d: 2.0461899999999997 },
    { label: "S5", R: -24.11, d: 2.86, sd: 6.55, medium: 3 },
    { label: "S6", R: 20.79, d: 1.247, sd: 6.4 },
    { label: "S7", R: 116.2, d: 0.93, sd: 6.5, medium: 4 },
    { label: "S8", R: 19.75, d: 4.11, sd: 6.7, medium: 5 },
    { label: "S9", R: -26.67, d: 0.1, sd: 6.8 },
    { label: "S10", R: -67.66, d: 2.37, sd: 7.05, medium: 6 },
    { label: "S11", R: -30.5, d: 37.375, sd: 7.25 },
  ],

  focus: { closeFocusM: 1000000000, description: "Factory infinity reference only; no signed finite prescription." },
  gaps: {},

  aperture: {
    nominalFNumber: 2.7095089136791106,
    fStops: [
      2.7095089136791106,
      3.870727019541587,
      5.419017827358221,
      7.741454039083174,
      10.644499303739364,
      15.482908078166348,
    ],
    maxFNumber: 15.482908078166348,
  },

  projection: { kind: "rectilinear" },

  sensorStack: { source: "unresolved", note: "No signed camera plate or generic stack added", profile: null },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
