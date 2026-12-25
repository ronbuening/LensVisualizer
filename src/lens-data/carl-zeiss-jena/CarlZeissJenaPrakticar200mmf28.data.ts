import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Carl Zeiss Jena Prakticar 200mm f/2.8 — early 002.25     ║
 * ║ source reference                                                     ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-jena-prakticar200-f28-early-00225",
  maker: "Carl Zeiss Jena",
  name: "Carl Zeiss Jena Prakticar 200mm f/2.8 — early 002.25 source reference",
  subtitle: "DD149427 Table 1; production-associated 550530:002.25, inferred rims/iris and infinity registration",
  visible: false,

  catalog: {
    lensMounts: ["praktica-b"],
    imageFormat: "135-full-frame",
    imageCircleMm: 40.353428284969056,
    specs: [
      "Original DD149427 Table 1, six elements/five groups, production-associated 550530:002.25; not Sonnar or 001.25/003.25",
      "All signed radii, spacings and ne/Ve retained; 131.21mm production track sets approximate scale",
      "Signed normalized spacing sum .6714 differs from printed .6715; no gap altered to force summary",
      "Final image interval is independently derived Gaussian infinity registration, not signed factory back focus",
      "Iris .6mm ahead of S7 and clear caps inferred from source figures and rough production contours; controls required",
      "Source paraxial f/2.8 reference pupil; exact axial entrance pupil predicts geometric f/2.8756, not forced to retail f/2.8",
      "Signed 11.6-degree full field limit, no asserted full-frame corner coverage beyond source",
      "E-line infinity only, no actual production melt/dispersion, sensor stack, finite motion or measured MTF claim",
    ],
    elementCount: 6,
    groupCount: 5,
    focalLengthMm: { marketing: 200, design: 195.48039322502663 },
    fNumber: { marketing: 2.8, design: 2.875591349896157 },
  },

  source: { sdSource: "heuristic", issuer: "VEB Carl Zeiss Jena" },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Table 1 glass 1",
      type: "Spherical e-line patent reference",
      nd: 1.62287,
      vd: 60.01,
      indexReference: "e",
      glass: "SK16 — signed ne/Ve, no reconstructed dispersion or exact production melt",
    },
    {
      id: 2,
      name: "L2",
      label: "Table 1 glass 2",
      type: "Spherical e-line patent reference",
      nd: 1.65968,
      vd: 33.15,
      indexReference: "e",
      glass: "SF9 — signed ne/Ve, no reconstructed dispersion or exact production melt",
    },
    {
      id: 3,
      name: "L3",
      label: "Table 1 glass 3",
      type: "Spherical e-line patent reference",
      nd: 1.46619,
      vd: 65.48,
      indexReference: "e",
      glass: "FK3 — signed ne/Ve, no reconstructed dispersion or exact production melt",
    },
    {
      id: 4,
      name: "L4",
      label: "Table 1 glass 4",
      type: "Spherical e-line patent reference",
      nd: 1.5991,
      vd: 38.95,
      indexReference: "e",
      glass: "F8 — signed ne/Ve, no reconstructed dispersion or exact production melt",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Table 1 glass 5",
      type: "Spherical e-line patent reference",
      nd: 1.55156,
      vd: 45.14,
      indexReference: "e",
      glass: "LLF7 — signed ne/Ve, no reconstructed dispersion or exact production melt",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Table 1 glass 6",
      type: "Spherical e-line patent reference",
      nd: 1.48915,
      vd: 69.78,
      indexReference: "e",
      glass: "FK5 — signed ne/Ve, no reconstructed dispersion or exact production melt",
    },
  ],
  surfaces: [
    { label: "S1", R: 109.7716070896634, d: 16.494078045874296, sd: 35.6, medium: 1 },
    { label: "S2", R: -166.81688412272865, d: 8.579265713434616, sd: 35.6 },
    { label: "S3", R: -118.40950104259757, d: 3.8890065534703613, sd: 32, medium: 2 },
    { label: "S4", R: 174.02815758117367, d: 0.9966800714924041, sd: 32 },
    { label: "S5", R: 62.47816056002384, d: 14.715688114387849, sd: 30.3, medium: 3 },
    { label: "S6", R: 289.8971015787906, d: 62.698955913017585, sd: 30.3 },
    { label: "STO", R: "flat", d: 0.6 },
    { label: "S7", R: -273.3834807864165, d: 4.592545427464999, sd: 14.1, medium: 4 },
    { label: "S8", R: -33.808951444742334, d: 2.4037578194816804, sd: 14.1, medium: 5 },
    { label: "S9", R: -157.7685924932976, d: 12.038331843908253, sd: 14.1 },
    { label: "S10", R: -32.909985105749186, d: 4.201690497467977, sd: 12.3, medium: 6 },
    { label: "S11", R: -65.66362823949956, d: 50.92399600253926, sd: 12.3 },
  ],

  focus: { closeFocusM: 1000000000, description: "Infinity reference only; no finite source stations." },

  aperture: { nominalFNumber: 2.8, fStops: [2.8], maxFNumber: 2.8 },

  projection: { kind: "rectilinear", fullFieldDeg: 11.6, maxTraceFieldDeg: 5.8 },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
