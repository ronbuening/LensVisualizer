import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Petri C.C. Auto 300mm f/5 — factory reference            ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto300-f5-factory",
  maker: "Petri",
  name: "Petri C.C. Auto 300mm f/5 — factory reference",
  subtitle: "Original in-house five-element/three-group prescription; distinct from300f5.5",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2666,
    specs: [
      "Actual Petri factory5/3 telephoto, not outsourced300f5.5",
      "Original effective clear diameters retained separately from physical glass phi; faint readings58.7/54.9 audited with lower controls",
      "Iris assumed3mm before rear doublet in the long air gap; not a signed or measured stop",
      "Literal source117.116mm image interval and122.01mm track retained without focus fitting",
      "Nominal Sumita d-line infinity only; no finite schedule, generic stack, historic melt or photopic claim",
      "Aperture ring position is exterior evidence only; no exact physical iris or retail MTF parity assertion",
      "Ideal nominalf5 iris inferred; admitted axial aperture is independently source-cap limited, no signed rim enlarged",
    ],
    elementCount: 5,
    groupCount: 3,
    focalLengthMm: { marketing: 300, design: 300 },
    fNumber: { marketing: 5, design: 5.099066022203192 },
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
      glass: "BK7 — supplied nominal Sumita d-line catalog; no historic melt or broadband identity claim",
      cemented: "C1",
    },
    {
      id: 2,
      name: "L2",
      label: "Factory glass 2",
      type: "Factory named spherical glass",
      nd: 1.62588,
      vd: 35.6,
      indexReference: "d",
      glass: "F1 — supplied nominal Sumita d-line catalog; no historic melt or broadband identity claim",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Factory glass 3",
      type: "Factory named spherical glass",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      glass: "BK7 — supplied nominal Sumita d-line catalog; no historic melt or broadband identity claim",
    },
    {
      id: 4,
      name: "L4",
      label: "Factory glass 4",
      type: "Factory named spherical glass",
      nd: 1.58913,
      vd: 61.2,
      indexReference: "d",
      glass: "SK5 — supplied nominal Sumita d-line catalog; no historic melt or broadband identity claim",
      cemented: "C2",
    },
    {
      id: 5,
      name: "L5",
      label: "Factory glass 5",
      type: "Factory named spherical glass",
      nd: 1.60342,
      vd: 38,
      indexReference: "d",
      glass: "F5 — supplied nominal Sumita d-line catalog; no historic melt or broadband identity claim",
      cemented: "C2",
    },
  ],
  surfaces: [
    { label: "S1", R: 79.14, d: 11, sd: 29.45, medium: 1 },
    { label: "S2", R: -204.16, d: 2, sd: 29.35, medium: 2 },
    { label: "S3", R: 184.71, d: 0.4, sd: 28.3 },
    { label: "S4", R: 83.75, d: 5.5, sd: 28, medium: 3 },
    { label: "S5", R: 153.262, d: 91.11, sd: 27.45 },
    { label: "STO", R: "flat", d: 3 },
    { label: "S6", R: -41, d: 2, sd: 11.65, medium: 4 },
    { label: "S7", R: -234.36, d: 7, sd: 11.65, medium: 5 },
    { label: "S8", R: -69.17, d: 117.116, sd: 11.65 },
  ],

  focus: { closeFocusM: 1000000000, description: "Factory infinity reference only; no signed finite prescription." },
  gaps: {},

  aperture: {
    nominalFNumber: 5.0508065141437,
    fStops: [5.0508065141437, 5.656903295840943, 8.08129042262992, 11.11177433111614, 16.16258084525984, 22.22354866223228],
    maxFNumber: 22.22354866223228,
  },

  projection: { kind: "rectilinear" },

  sensorStack: { source: "unresolved", note: "No signed plate or generic stack added", profile: null },

  layout: { scFill: 0.6, yScFill: 0.45 },
} satisfies LensDataV2Input;

export default LENS_DATA;
