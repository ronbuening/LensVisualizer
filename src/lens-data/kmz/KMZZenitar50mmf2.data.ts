import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — KMZ MC Zenitar 50mm f/2 — patent reference               ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "kmz-zenitar-50f2-ru2290675-e1",
  maker: "KMZ",
  name: "KMZ MC Zenitar 50mm f/2 — patent reference",
  subtitle: "RU2290675C1 Example1, provisional production-associated D-line infinity reference",
  visible: false,

  catalog: {
    lensMounts: ["m42", "pentax-k"],
    imageFormat: "135-full-frame",
    imageCircleMm: 43.266615305567875,
    specs: [
      "6 elements / 4 groups, all spherical",
      "Literal source radii/spacings/clear diameters, signed iris and image plane",
      "Native D589.3nm infinity reference only; no finite law or broadband claims",
      "Example1 track36.30mm matches archived retail track36.3mm; Example2 track37.72mm control",
      "Nominal50mm retail, source52.2mm, literal computed52.26427mm; no rescaling",
      "Source clear caps may vignette; no rim enlargement",
      "Printed glass names retained; no modern material or melt identity claim",
      "Circular-iris optical reference; six-blade stopped-down diffraction shape not reconstructed",
      "Source Table3 comparison close but non-identical: axial +1.22um, meridional focus -14.3um, sagittal focus +9.88um; no fitted values",
    ],
    elementCount: 6,
    groupCount: 4,
    focalLengthMm: { marketing: 50, design: 52.26427010754363 },
    fNumber: { marketing: 2, design: 2 },
  },

  source: {
    patentNumber: "RU 2,290,675 C1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2006,
    authors: ["Sergey B.Byshkin", "Konstantin G.Kushnarev", "Vyacheslav V.Strakhov", "Sergey I.Shcheglov", "Petr T.Levitsky"],
    assignees: ["Krasnogorsk Plant named S.A.Zverev"],
    sdSource: "source-table",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Source TK21 nD1.6568 VD51.11",
      type: "Signed Russian optical glass",
      nd: 1.6568,
      indexReference: "D",
      indexReferenceNote: "Literal patent nD; D589.3nm reference only. Printed VD retained in label, no invented dispersion coefficients or historical melt equivalence.",
      glass: "TK21",
    },
    {
      id: 2,
      name: "L2",
      label: "Source TK21 nD1.6568 VD51.11",
      type: "Signed Russian optical glass",
      nd: 1.6568,
      indexReference: "D",
      indexReferenceNote: "Literal patent nD; D589.3nm reference only. Printed VD retained in label, no invented dispersion coefficients or historical melt equivalence.",
      glass: "TK21",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Source BF24 nD1.6344 VD36.76",
      type: "Signed Russian optical glass",
      nd: 1.6344,
      indexReference: "D",
      indexReferenceNote: "Literal patent nD; D589.3nm reference only. Printed VD retained in label, no invented dispersion coefficients or historical melt equivalence.",
      glass: "BF24",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Source F19 nD1.613369 VD34.28",
      type: "Signed Russian optical glass",
      nd: 1.613369,
      indexReference: "D",
      indexReferenceNote: "Literal patent nD; D589.3nm reference only. Printed VD retained in label, no invented dispersion coefficients or historical melt equivalence.",
      glass: "F19",
      cemented: "D2",
    },
    {
      id: 5,
      name: "L5",
      label: "Source STK3 nD1.6594 VD57.33",
      type: "Signed Russian optical glass",
      nd: 1.6594,
      indexReference: "D",
      indexReferenceNote: "Literal patent nD; D589.3nm reference only. Printed VD retained in label, no invented dispersion coefficients or historical melt equivalence.",
      glass: "STK3",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L6",
      label: "Source TK21 nD1.6568 VD51.11",
      type: "Signed Russian optical glass",
      nd: 1.6568,
      indexReference: "D",
      indexReferenceNote: "Literal patent nD; D589.3nm reference only. Printed VD retained in label, no invented dispersion coefficients or historical melt equivalence.",
      glass: "TK21",
    },
  ],
  surfaces: [
    { label: "1", R: 44.264, d: 2.7, sd: 13, medium: 1 },
    { label: "2", R: 143.56, d: 2.2, sd: 12.85 },
    { label: "3", R: 23.879, d: 5.8, sd: 12.1, medium: 2 },
    { label: "4", R: 220.274, d: 4.45, sd: 11.25, medium: 3 },
    { label: "5", R: 15.74, d: 4.3, sd: 9.05 },
    { label: "STO", R: "flat", d: 5.050000000000001 },
    { label: "6", R: -15.17, d: 2.25, sd: 8.75, medium: 4 },
    { label: "7", R: 311.937, d: 5.6, sd: 9.8, medium: 5 },
    { label: "8", R: -21.23, d: 0.2, sd: 10.35 },
    { label: "9", R: 115.61, d: 3.75, sd: 11.8, medium: 6 },
    { label: "10", R: -44.264, d: 38.15, sd: 12.1 },
  ],

  focus: {
    closeFocusM: 1000000000,
    keyframes: [0, 1],
    description: "Fixed infinity only. Retail0.35m focus not reconstructed; no finite movement law.",
  },

  aperture: { nominalFNumber: 2, fStops: [2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16, blades: 6 },

  sensorStack: { source: "none", note: "Film-camera reference; no rear plate in signed source." },

  layout: { yScFill: 0.6 },
} satisfies LensDataV2Input;

export default LENS_DATA;
