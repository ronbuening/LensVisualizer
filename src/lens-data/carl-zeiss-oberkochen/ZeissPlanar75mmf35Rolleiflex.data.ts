import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Carl Zeiss Planar 75mm f/3.5 — five-element patent       ║
 * ║ reference                                                            ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "zeiss-planar-75f35-five-element-de-e1",
  maker: "Carl Zeiss Oberkochen",
  name: "Carl Zeiss Planar 75mm f/3.5 — five-element patent reference",
  subtitle: "Literal DE1092228B Example I; provisional early Rolleiflex production association",
  visible: false,

  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "6x6",
    imageCircleMm: 79.2,
    specs: [
      "5 elements / 4 groups, all spherical",
      "Provisional production-associated patent reconstruction; no exact factory prescription claim",
      "Native signed d-line infinity only; no invented dispersion or finite law",
      "Uniform nominal75mm scaling, original signed image interval",
      "Iris and clear radii inferred from undimensioned original Zeiss section; not measured production apertures",
      "German ExampleI r4 +.216020; British ExampleI +.211827 retained as discrepant control",
    ],
    elementCount: 5,
    groupCount: 4,
    focalLengthMm: { marketing: 75, design: 74.99491445171458 },
    fNumber: { marketing: 3.5, design: 3.5 },
  },

  source: {
    patentNumber: "DE 1,092,228 B",
    example: { label: "Example I", id: "1" },
    patentYear: 1960,
    authors: ["Johannes Berger", "Günther Lange"],
    assignees: ["Carl-Zeiss-Stiftung"],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Signed nd 1.62041; Vd 60.3",
      type: "Signed historical numerical glass",
      nd: 1.62041,
      indexReference: "d",
      indexReferenceNote: "Only signed nd used. Printed Vd retained as annotation; no invented wavelength coefficients, vendor or melt identity.",
      glass: "Unmatched historical numerical medium",
    },
    {
      id: 2,
      name: "L2",
      label: "Signed nd 1.76182; Vd 26.5",
      type: "Signed historical numerical glass",
      nd: 1.76182,
      indexReference: "d",
      indexReferenceNote: "Only signed nd used. Printed Vd retained as annotation; no invented wavelength coefficients, vendor or melt identity.",
      glass: "Unmatched historical numerical medium",
    },
    {
      id: 3,
      name: "L3",
      label: "Signed nd 1.69895; Vd 30.1",
      type: "Signed historical numerical glass",
      nd: 1.69895,
      indexReference: "d",
      indexReferenceNote: "Only signed nd used. Printed Vd retained as annotation; no invented wavelength coefficients, vendor or melt identity.",
      glass: "Unmatched historical numerical medium",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Signed nd 1.65832; Vd 57.3",
      type: "Signed historical numerical glass",
      nd: 1.65832,
      indexReference: "d",
      indexReferenceNote: "Only signed nd used. Printed Vd retained as annotation; no invented wavelength coefficients, vendor or melt identity.",
      glass: "Unmatched historical numerical medium",
      cemented: "D1",
    },
    {
      id: 5,
      name: "L5",
      label: "Signed nd 1.75520; Vd 27.5",
      type: "Signed historical numerical glass",
      nd: 1.7552,
      indexReference: "d",
      indexReferenceNote: "Only signed nd used. Printed Vd retained as annotation; no invented wavelength coefficients, vendor or melt identity.",
      glass: "Unmatched historical numerical medium",
    },
  ],
  surfaces: [
    { label: "1", R: 25.129050000000003, d: 5.502, sd: 16.5, medium: 1 },
    { label: "2", R: 66.860775, d: 0.09975, sd: 16.5 },
    { label: "3", R: 23.384325, d: 4.632000000000001, sd: 13.5, medium: 2 },
    { label: "4", R: 16.2015, d: 10.166249999999998, sd: 13.5 },
    { label: "STO", R: "flat", d: 7.341000000000001 },
    { label: "5", R: -16.2015, d: 1.0005, sd: 13.5, medium: 3 },
    { label: "6", R: 163.18529999999998, d: 6.5024999999999995, sd: 13.5, medium: 4 },
    { label: "7", R: -22.7211, d: 0.09975, sd: 13.5 },
    { label: "8", R: -167.9472, d: 4.5015, sd: 17, medium: 5 },
    { label: "9", R: -37.599075, d: 54.8775, sd: 17 },
  ],

  focus: {
    closeFocusM: 1000000000,
    keyframes: [0, 1],
    description: "Fixed infinity prescription only. No finite movement or source conjugates assigned.",
  },

  aperture: { nominalFNumber: 3.5, fStops: [3.5, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  sensorStack: { source: "none", note: "Film camera reference; no rear glass in source and no optional stack added." },

  layout: { yScFill: 0.6 },
} satisfies LensDataV2Input;

export default LENS_DATA;
