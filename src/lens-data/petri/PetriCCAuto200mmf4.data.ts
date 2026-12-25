import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Petri C.C. Auto 200mm f/4 — factory reference            ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto200-f4-factory",
  maker: "Petri",
  name: "Petri C.C. Auto 200mm f/4 — factory reference",
  subtitle: "Original automatic5/4 factory optics; distinct from Sun preset and unproven later aliases",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2666,
    specs: [
      "Actual signed factory img212left spherical prescription, not a preset-lens reconstruction",
      "Source radii/gaps/effective clear diameters retained separately from physical glass phi",
      "Iris assumed at midpoint of70.4mm long air gap after L3;53.2mm from first vertex. Not a measured or signed stop",
      "Signed50.791mm image interval and139.75mm optical track retained without refocus",
      "Nominal Sumita d-line infinity only; no finite travel, generic stack or photopic identity claim",
      "Computed reference performance only, no measured production MTF or exact spectral parity",
      "Opening inferred from nominalf4, admitted axial cone independently checked against every source cap; no enlargement",
    ],
    elementCount: 5,
    groupCount: 4,
    focalLengthMm: { marketing: 200, design: 195.083 },
    fNumber: { marketing: 4, design: 4.088185965815274 },
  },

  source: { sdSource: "source-table", issuer: "Petri Camera Co." },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Factory glass 1",
      type: "Factory named spherical glass",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      glass: "BK7 — supplied nominal Sumita d-line, no measured historic melt/partial dispersion identity claim",
      cemented: "C1",
    },
    {
      id: 2,
      name: "L2",
      label: "Factory glass 2",
      type: "Factory named spherical glass",
      nd: 1.62606,
      vd: 39.1,
      indexReference: "d",
      glass: "BASF1 — supplied nominal Sumita d-line, no measured historic melt/partial dispersion identity claim",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Factory glass 3",
      type: "Factory named spherical glass",
      nd: 1.51823,
      vd: 59,
      indexReference: "d",
      glass: "K3 — supplied nominal Sumita d-line, no measured historic melt/partial dispersion identity claim",
    },
    {
      id: 4,
      name: "L4",
      label: "Factory glass 4",
      type: "Factory named spherical glass",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      glass: "BK7 — supplied nominal Sumita d-line, no measured historic melt/partial dispersion identity claim",
    },
    {
      id: 5,
      name: "L5",
      label: "Factory glass 5",
      type: "Factory named spherical glass",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      glass: "BK7 — supplied nominal Sumita d-line, no measured historic melt/partial dispersion identity claim",
    },
  ],
  surfaces: [
    { label: "S1", R: 90.23, d: 10, sd: 25, medium: 1 },
    { label: "S2", R: -93.555, d: 2.5, sd: 24.7, medium: 2 },
    { label: "S3", R: 318, d: 0.5, sd: 24.75 },
    { label: "S4", R: 94.45, d: 5, sd: 24, medium: 3 },
    { label: "S5", R: 134.67, d: 35.2, sd: 23.75 },
    { label: "STO", R: "flat", d: 35.2 },
    { label: "S6", R: 126.4, d: 10, sd: 15, medium: 4 },
    { label: "S7", R: -292.35, d: 38.35, sd: 14.5 },
    { label: "S8", R: -47.18, d: 3, sd: 12.25, medium: 5 },
    { label: "S9", R: -833.24, d: 50.791, sd: 12.5 },
  ],

  focus: {
    closeFocusM: 1000000000,
    description: "Factory infinity reference only; no numerical finite focus travel supplied.",
  },
  gaps: {},

  aperture: {
    nominalFNumber: 3.913720736666229,
    fStops: [
      3.913720736666229,
      5.47920903133272,
      7.827441473332458,
      10.762732025832129,
      15.654882946664916,
      21.525464051664258,
    ],
    maxFNumber: 21.525464051664258,
  },

  projection: { kind: "rectilinear" },

  sensorStack: { source: "unresolved", note: "No signed cover or generic camera stack introduced", profile: null },

  layout: { scFill: 0.6, yScFill: 0.45 },
} satisfies LensDataV2Input;

export default LENS_DATA;
