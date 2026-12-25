import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Petri C.C. Auto 28mm f/3.5 — factory reference           ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto28-f35-factory",
  maker: "Petri",
  name: "Petri C.C. Auto 28mm f/3.5 — factory reference",
  subtitle: "Original internal production sheet img215 right; seven separate glass elements",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2666,
    specs: [
      "Original Petri factory seven-element/seven-group spherical prescription",
      "All signed effective clear diameters preserved; physical glass diameters recorded separately",
      "Iris split27.44962+1.29038mm in signed28.74mm gap after L2 before L3 inferred from archive diagram; not a signed iris row",
      "Literal factory38.3396mm image interval and53.38mm track retained without refocus or power fitting",
      "Nominal supplied Sumita d-line only; no finite law, generic plate, historical melt or broadband parity claim",
      "Factory effective caps are optical boundaries; unspecified outer blank/bevel geometry is outside scope",
      "Inferred circular iris targets source real nominal f3.5; admitted axial aperture independently audited against every signed cap, no enlargement",
    ],
    elementCount: 7,
    groupCount: 7,
    focalLengthMm: { marketing: 28, design: 28.8 },
    fNumber: { marketing: 3.5, design: 3.5 },
  },

  source: { sdSource: "source-table", issuer: "Petri Camera Co." },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Factory glass 1",
      type: "Factory named spherical glass",
      nd: 1.6727,
      vd: 32.2,
      indexReference: "d",
      glass: "SF5 — supplied Sumita nominal d-line; no historic melt claim",
    },
    {
      id: 2,
      name: "L2",
      label: "Factory glass 2",
      type: "Factory named spherical glass",
      nd: 1.62041,
      vd: 60.3,
      indexReference: "d",
      glass: "SK16 — supplied Sumita nominal d-line; no historic melt claim",
    },
    {
      id: 3,
      name: "L3",
      label: "Factory glass 3",
      type: "Factory named spherical glass",
      nd: 1.65844,
      vd: 50.8,
      indexReference: "d",
      glass: "SSK5 — supplied Sumita nominal d-line; no historic melt claim",
    },
    {
      id: 4,
      name: "L4",
      label: "Factory glass 4",
      type: "Factory named spherical glass",
      nd: 1.60311,
      vd: 60.7,
      indexReference: "d",
      glass: "SK14 — supplied Sumita nominal d-line; no historic melt claim",
    },
    {
      id: 5,
      name: "L5",
      label: "Factory glass 5",
      type: "Factory named spherical glass",
      nd: 1.6727,
      vd: 32.2,
      indexReference: "d",
      glass: "SF5 — supplied Sumita nominal d-line; no historic melt claim",
    },
    {
      id: 6,
      name: "L6",
      label: "Factory glass 6",
      type: "Factory named spherical glass",
      nd: 1.6583,
      vd: 57.3,
      indexReference: "d",
      glass: "LAK11 — supplied Sumita nominal d-line; no historic melt claim",
    },
    {
      id: 7,
      name: "L7",
      label: "Factory glass 7",
      type: "Factory named spherical glass",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      glass: "BK7 — supplied Sumita nominal d-line; no historic melt claim",
    },
  ],
  surfaces: [
    { label: "S1", R: 89.24, d: 5, sd: 20, medium: 1 },
    { label: "S2", R: "flat", d: 0.2, sd: 18.75 },
    { label: "S3", R: 77.41, d: 1.6, sd: 16.65, medium: 2 },
    { label: "S4", R: 18.17, d: 27.44962, sd: 13.2 },
    { label: "STO", R: "flat", d: 1.290379999999999 },
    { label: "S5", R: 20.07, d: 2.57, sd: 6.15, medium: 3 },
    { label: "S6", R: 663.1, d: 0.8, sd: 6.05 },
    { label: "S7", R: 28.75, d: 2.06, sd: 5.85, medium: 4 },
    { label: "S8", R: 31.23, d: 2.67, sd: 5.6 },
    { label: "S9", R: -19.48, d: 1, sd: 5.4, medium: 5 },
    { label: "S10", R: 27.87, d: 1.54, sd: 5.4 },
    { label: "S11", R: -154.2, d: 3.6, sd: 6.3, medium: 6 },
    { label: "S12", R: -15.62, d: 0.1, sd: 7.3 },
    { label: "S13", R: 59, d: 3.5, sd: 8.6, medium: 7 },
    { label: "S14", R: -78.58, d: 38.3396, sd: 9.25 },
  ],

  focus: { closeFocusM: 1000000000, description: "Factory infinity reference only; no signed finite prescription." },
  gaps: {},

  aperture: {
    nominalFNumber: 3.4738532018729815,
    fStops: [
      3.4738532018729815,
      3.970117944997693,
      5.55816512299677,
      7.940235889995386,
      10.917824348743656,
      15.880471779990772,
    ],
    maxFNumber: 15.880471779990772,
  },

  projection: { kind: "rectilinear" },

  sensorStack: { source: "unresolved", note: "No signed camera plate or generic stack added", profile: null },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
