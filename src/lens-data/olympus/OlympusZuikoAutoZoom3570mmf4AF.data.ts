import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Olympus Zuiko Auto-Zoom35–70mm f/4 AF — axial source     ║
 * ║ reference                                                            ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "olympus-zuiko35-70-f4-af-jps57197509-e1",
  maker: "Olympus",
  name: "Olympus Zuiko Auto-Zoom35–70mm f/4 AF — axial source reference",
  subtitle: "Provisional AF association; seven powered lenses plus integral equivalent beamsplitter; signed zoom anchors",
  visible: false,

  catalog: {
    lensMounts: ["olympus-om"],
    imageFormat: "135-full-frame",
    imageCircleMm: 41.486053501003425,
    specs: [
      "Distinct autofocus production family; not manual7/7f4 or10/8f3.6",
      "Retail9/8 includes two joined prism pieces; signed axial bench contains seven powered singlets and one11.5mm equivalent slab(8reference media)",
      "Signed rear slabNd1.51633/V64.2 is integral beam splitter, not sensorstack/filter; no lateralAFbranch or exact prismmetrology claim",
      "Literal sourceR/d/Nd/Vd and3zoom anchors retained; postslab39.0mm plane inferred from near-identical literal Gaussianbackfocus",
      "Irisplane inferred midpointD10 from productiondrawing; physical iris radii inferred from sourcef4 at each anchor; clearcaps inferred",
      "Only printed36/52.001/67.902stations, infinity and source-limited imagecircle enabled; no continuous cam, finite law, marketing endpoint or forced fullframe corner",
      "d-line reference only; no vendor glass, full dispersion, photopic, measuredproduction MTF or exact factoryidentity claim",
    ],
    elementCount: 9,
    groupCount: 8,
    focalLengthMm: { marketing: [35, 70], design: [36.00035408327201, 67.90305294892543] },
    fNumber: { marketing: 4, design: 4 },
    closeFocusM: { marketing: 0.75 },
  },

  source: {
    patentNumber: "JP S57-197509 A",
    example: { label: "Sole example", id: null },
    patentYear: 1982,
    authors: [],
    assignees: ["Olympus Optical Co., Ltd."],
    sdSource: "heuristic",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Original powered lens 1",
      type: "Signed spherical source lens",
      nd: 1.6935,
      vd: 53.2,
      indexReference: "d",
      glass: "Original sourceNd/Vd; no manufactured prism geometry, catalog glass or melt claimed",
    },
    {
      id: 2,
      name: "L2",
      label: "Original powered lens 2",
      type: "Signed spherical source lens",
      nd: 1.691,
      vd: 54.8,
      indexReference: "d",
      glass: "Original sourceNd/Vd; no manufactured prism geometry, catalog glass or melt claimed",
    },
    {
      id: 3,
      name: "L3",
      label: "Original powered lens 3",
      type: "Signed spherical source lens",
      nd: 1.7495,
      vd: 35.3,
      indexReference: "d",
      glass: "Original sourceNd/Vd; no manufactured prism geometry, catalog glass or melt claimed",
    },
    {
      id: 4,
      name: "L4",
      label: "Original powered lens 4",
      type: "Signed spherical source lens",
      nd: 1.691,
      vd: 54.8,
      indexReference: "d",
      glass: "Original sourceNd/Vd; no manufactured prism geometry, catalog glass or melt claimed",
    },
    {
      id: 5,
      name: "L5",
      label: "Original powered lens 5",
      type: "Signed spherical source lens",
      nd: 1.6516,
      vd: 58.7,
      indexReference: "d",
      glass: "Original sourceNd/Vd; no manufactured prism geometry, catalog glass or melt claimed",
    },
    {
      id: 6,
      name: "L6",
      label: "Original powered lens 6",
      type: "Signed spherical source lens",
      nd: 1.80518,
      vd: 25.4,
      indexReference: "d",
      glass: "Original sourceNd/Vd; no manufactured prism geometry, catalog glass or melt claimed",
    },
    {
      id: 7,
      name: "L7",
      label: "Original powered lens 7",
      type: "Signed spherical source lens",
      nd: 1.61293,
      vd: 37,
      indexReference: "d",
      glass: "Original sourceNd/Vd; no manufactured prism geometry, catalog glass or melt claimed",
    },
    {
      id: 8,
      name: "Beam splitter equivalent",
      label: "Signed11.5mm equivalent axial AF beamsplitter",
      type: "Integral equivalent axial beam-splitter slab",
      nd: 1.51633,
      vd: 64.2,
      indexReference: "d",
      glass: "Original sourceNd/Vd; no manufactured prism geometry, catalog glass or melt claimed",
    },
  ],
  surfaces: [
    { label: "S1", R: 50.1111, d: 2.2, sd: 22, medium: 1 },
    { label: "S2", R: 25.4129, d: 10.7647, sd: 20 },
    { label: "S3", R: 1593.433, d: 2.21, sd: 19, medium: 2 },
    { label: "S4", R: 36.6635, d: 3.2536, sd: 19 },
    { label: "S5", R: 35.0653, d: 4.2319, sd: 15, medium: 3 },
    { label: "S6", R: 113.1003, sd: 15 },
    { label: "S7", R: 63.1339, d: 4.3721, sd: 12, medium: 4 },
    { label: "S8", R: -114.6689, d: 0.2, sd: 12 },
    { label: "S9", R: 23.331, d: 3.52, sd: 11, medium: 5 },
    { label: "S10", R: 110.208, d: 2.7403, sd: 11 },
    { label: "STO", R: "flat", d: 2.7403 },
    { label: "S11", R: -82.9186, d: 3.2739, sd: 11, medium: 6 },
    { label: "S12", R: 22.2117, d: 4.1413, sd: 11 },
    { label: "S13", R: 231.3348, d: 4.3828, sd: 11, medium: 7 },
    { label: "S14", R: -28.5894, sd: 11 },
    { label: "S15", R: "flat", d: 11.5, sd: 17.5, medium: 8 },
    { label: "S16", R: "flat", d: 39, sd: 17.5 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 36, stopSemiDiameter: 6.867354646318508, label: "Wide", published: true },
      { focalLengthMm: 52.001, stopSemiDiameter: 8.075507912903126, label: "Middle", published: true },
      { focalLengthMm: 67.902, stopSemiDiameter: 9.276187359741717, label: "Tele", published: true },
    ],
    step: 0.5,
  },

  focus: {
    closeFocusM: 1000000000,
    description: "Infinity only at three printed zoom anchors; no finite travel or continuous cam is qualified.",
  },
  gaps: {
    S6: { label: "Signed D1 zoom spacing", values: [[36.549, 36.549], [12.937, 12.937], [0.496, 0.496]] },
    S14: { label: "Signed D2 before integral splitter", values: [[0.56, 0.56], [11.355, 11.355], [22.083, 22.083]] },
  },

  aperture: { nominalFNumber: 4, fStops: [4], maxFNumber: 4 },

  projection: { kind: "rectilinear", maxTraceFieldDeg: 31 },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
