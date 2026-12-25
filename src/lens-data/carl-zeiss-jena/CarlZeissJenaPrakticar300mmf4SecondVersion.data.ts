import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Carl Zeiss Jena Prakticar 300mm f/4 — second production  ║
 * ║ version                                                              ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-jena-prakticar300-f4-1981-factory-v2",
  maker: "Carl Zeiss Jena",
  name: "Carl Zeiss Jena Prakticar 300mm f/4 — second production version",
  subtitle: "Actual factory 55 05 31:003.25, calculated 13 August 1981; production 1985–1990",
  visible: false,

  catalog: {
    lensMounts: ["praktica-b"],
    imageFormat: "135-full-frame",
    imageCircleMm: 40.2147394,
    specs: [
      "Actual second production factory prescription, distinct from earlier seven-element Prakticar and medium-format Sonnar",
      "Literal radii, glass ne/Ve, clear diameters and physical iris retained; no enlargement of rounded marginal apertures",
      "Signed physical iris 27.42mm at 59.98 + 8.23mm; actual entrance pupil 69.60mm and geometric f/4.138",
      "Source mean image station 97.09mm; separate Gaussian 97.19mm is not silently substituted",
      "Source 7.9-degree full field is the qualification limit; no asserted larger full-frame corner coverage",
      "Marked f/4 through f/32 physical iris presets retained; native paraxial labels reproduce those diameters",
      "Infinity e-line reference only; no finite motion, invented dispersion, generic camera stack or measured broadband MTF claim",
    ],
    elementCount: 6,
    groupCount: 5,
    focalLengthMm: { marketing: 300, design: 288.03 },
    fNumber: { marketing: 4, design: 4.1381 },
  },

  source: { sdSource: "source-table", issuer: "VEB Carl Zeiss Jena" },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Factory 003.25 glass 1",
      type: "Original factory e-line glass",
      nd: 1.60588,
      vd: 60.71,
      indexReference: "e",
      glass: "SK14 — original ne/Ve; no invented dispersion",
    },
    {
      id: 2,
      name: "L2",
      label: "Factory 003.25 glass 2",
      type: "Original factory e-line glass",
      nd: 1.48915,
      vd: 69.78,
      indexReference: "e",
      glass: "FK5 — original ne/Ve; no invented dispersion",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Factory 003.25 glass 3",
      type: "Original factory e-line glass",
      nd: 1.6241,
      vd: 36.1,
      indexReference: "e",
      glass: "F2 — original ne/Ve; no invented dispersion",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Factory 003.25 glass 4",
      type: "Original factory e-line glass",
      nd: 1.51859,
      vd: 63.87,
      indexReference: "e",
      glass: "BK7 — original ne/Ve; no invented dispersion",
    },
    {
      id: 5,
      name: "L5",
      label: "Factory 003.25 glass 5",
      type: "Original factory e-line glass",
      nd: 1.73444,
      vd: 52,
      indexReference: "e",
      glass: "LaSK3 — original ne/Ve; no invented dispersion",
    },
    {
      id: 6,
      name: "L6",
      label: "Factory 003.25 glass 6",
      type: "Original factory e-line glass",
      nd: 1.66885,
      vd: 35.62,
      indexReference: "e",
      glass: "BaSF2 — original ne/Ve; no invented dispersion",
    },
  ],
  surfaces: [
    { label: "S1", R: 131.54, d: 10, sd: 34.8, medium: 1 },
    { label: "S2", R: 776.6, d: 5.82, sd: 34.18 },
    { label: "S3", R: 99.1, d: 12, sd: 32.705, medium: 2 },
    { label: "S4", R: -969.1, d: 7, sd: 31.485, medium: 3 },
    { label: "S5", R: 77.055, d: 1, sd: 29.035 },
    { label: "S6", R: 66.085, d: 19.32, sd: 28.93, medium: 4 },
    { label: "S7", R: 160.93, d: 59.98, sd: 26.035 },
    { label: "STO", R: "flat", d: 8.23 },
    { label: "S8", R: -78.533, d: 2.5, sd: 12.295, medium: 5 },
    { label: "S9", R: 64.18, d: 2, sd: 12.58 },
    { label: "S10", R: 92.611, d: 5, sd: 13.025, medium: 6 },
    { label: "S11", R: -99.1, d: 97.09, sd: 13.325 },
  ],

  focus: {
    closeFocusM: 1000000000,
    description: "Factory infinity reference only. No finite stations or inferred focus law.",
  },
  gaps: {},

  aperture: {
    nominalFNumber: 4.096737541353151,
    fStops: [
      4.096737541353151,
      5.633527752452527,
      7.966847048503787,
      11.267055504905054,
      15.933694097007574,
      22.5115317402612,
      31.822250250397566,
    ],
    maxFNumber: 31.822250250397566,
  },

  projection: { kind: "rectilinear", fullFieldDeg: 7.9, maxTraceFieldDeg: 3.95 },

  sensorStack: { source: "unresolved", note: "No signed camera plate and no generic stack added", profile: null },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
