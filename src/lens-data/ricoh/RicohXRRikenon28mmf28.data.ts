import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Ricoh XR Rikenon28mm f/2.8 — seven-element source        ║
 * ║ reference                                                            ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "ricoh-xr-rikenon28-f28-jps5612612-e1",
  maker: "Ricoh",
  name: "Ricoh XR Rikenon28mm f/2.8 — seven-element source reference",
  subtitle: "JPS5612612A E1 provisional association; inferred iris/rims; d-line infinity",
  visible: false,

  catalog: {
    lensMounts: ["pentax-k"],
    imageFormat: "135-full-frame",
    imageCircleMm: 42.837603793729116,
    specs: [
      "Seven-element/seven-group K-mount source association; exact E1 attribution from Photons to Photos, no independent unique factory contour",
      "Period OEM76-degree7/7 specifications support family;1978 reported release predates1979 filing; no first-series or all P-variant claim",
      "Literal signed R/d/Nd/Vd retained at0.28 scale including37.5844mm signed image interval;Gaussian residual minus0.830micron",
      "Unsigned iris inferred within D8 via independent source-curve controls; unsigned clear rims inferred from ray envelope and geometry",
      "Nominal source f2.8 real entrance pupil; paraxial fnumber differs, no forced retail aperture or endpoints",
      "Source38-degree half-field covers only inferred42.84mm imagecircle; no forced full-frame corners",
      "d-line infinity only; no finite movement, vendor glass identification, photopic or production MTF parity",
    ],
    elementCount: 7,
    groupCount: 7,
    focalLengthMm: { marketing: 28, design: 28.000065736656932 },
    fNumber: { marketing: 2.8, design: 2.7220980836583277 },
  },

  source: { sdSource: "heuristic", issuer: "Ricoh JPS5612612A E1" },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Original E1 d-line reference glass 1",
      type: "Spherical d-line reference",
      nd: 1.58913,
      vd: 61.3,
      indexReference: "d",
      glass: "Original signed Nd/Vd; no named vendor, melt or spectral parity",
    },
    {
      id: 2,
      name: "L2",
      label: "Original E1 d-line reference glass 2",
      type: "Spherical d-line reference",
      nd: 1.72,
      vd: 43.9,
      indexReference: "d",
      glass: "Original signed Nd/Vd; no named vendor, melt or spectral parity",
    },
    {
      id: 3,
      name: "L3",
      label: "Original E1 d-line reference glass 3",
      type: "Spherical d-line reference",
      nd: 1.58913,
      vd: 61.3,
      indexReference: "d",
      glass: "Original signed Nd/Vd; no named vendor, melt or spectral parity",
    },
    {
      id: 4,
      name: "L4",
      label: "Original E1 d-line reference glass 4",
      type: "Spherical d-line reference",
      nd: 1.7433,
      vd: 49.2,
      indexReference: "d",
      glass: "Original signed Nd/Vd; no named vendor, melt or spectral parity",
    },
    {
      id: 5,
      name: "L5",
      label: "Original E1 d-line reference glass 5",
      type: "Spherical d-line reference",
      nd: 1.7618,
      vd: 26.9,
      indexReference: "d",
      glass: "Original signed Nd/Vd; no named vendor, melt or spectral parity",
    },
    {
      id: 6,
      name: "L6",
      label: "Original E1 d-line reference glass 6",
      type: "Spherical d-line reference",
      nd: 1.713,
      vd: 53.9,
      indexReference: "d",
      glass: "Original signed Nd/Vd; no named vendor, melt or spectral parity",
    },
    {
      id: 7,
      name: "L7",
      label: "Original E1 d-line reference glass 7",
      type: "Spherical d-line reference",
      nd: 1.64,
      vd: 60.2,
      indexReference: "d",
      glass: "Original signed Nd/Vd; no named vendor, melt or spectral parity",
    },
  ],
  surfaces: [
    { label: "S1", R: 35.638400000000004, d: 1.9796000000000002, sd: 17.4, medium: 1 },
    { label: "S2", R: 16.60708, d: 4.1748, sd: 13.7 },
    { label: "S3", R: 30.349480000000003, d: 3.2648, sd: 13.7, medium: 2 },
    { label: "S4", R: 144.34196, d: 0.23800000000000002, sd: 13.9 },
    { label: "S5", R: 54.201840000000004, d: 1.5932000000000002, sd: 13.1, medium: 3 },
    { label: "S6", R: 12.149760000000002, d: 8.260000000000002, sd: 10.4 },
    { label: "S7", R: 29.7864, d: 12.037200000000002, sd: 10.2, medium: 4 },
    { label: "S8", R: -24.990000000000002, d: 1.0919999999999987, sd: 8.8 },
    { label: "STO", R: "flat", d: 2.1840000000000015 },
    { label: "S9", R: -21.96712, d: 4.905600000000001, sd: 6.9, medium: 5 },
    { label: "S10", R: 48.62004, d: 1.1536000000000002, sd: 7.05 },
    { label: "S11", R: -41.75052000000001, d: 2.5816000000000003, sd: 7.05, medium: 6 },
    { label: "S12", R: -16.8168, d: 0.098, sd: 8 },
    { label: "S13", R: 581.4421200000002, d: 2.1756, sd: 9, medium: 7 },
    { label: "S14", R: -35.11256, d: 37.5844, sd: 9.3 },
  ],

  focus: { closeFocusM: 1000000000, description: "Infinity source reference only; no signed finite schedule." },

  aperture: { nominalFNumber: 2.7220980836583277, fStops: [2.7220980836583277], maxFNumber: 2.7220980836583277 },

  projection: { kind: "rectilinear", fullFieldDeg: 76, maxTraceFieldDeg: 38 },

  layout: { scFill: 0.6, yScFill: 0.5 },
  checks: { gapSagFrac: 0.966 },
} satisfies LensDataV2Input;

export default LENS_DATA;
