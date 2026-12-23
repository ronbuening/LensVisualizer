import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — MAMIYA APO-SEKOR Z 250mm f/4.5                           ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "mamiya-apo250-jph1152234-ml-inferred-infinity-v1",
  maker: "Mamiya",
  name: "MAMIYA APO-SEKOR Z 250mm f/4.5",
  subtitle: "Provisional patent-derived infinity model; inferred iris and best-focus plane; factory cardinal differences remain",
  visible: false,

  catalog: {
    lensMounts: ["mamiya-rz67"],
    imageFormat: "6x7",
    specs: [
      "7 elements / 5 groups; patent master lens only",
      "Calculated EFL 244.9 mm using OEM cardinal-derived uniform scale",
      "Inferred infinity best-focus plane 77.312 micrometres ahead of calculated paraxial plane",
      "Estimated clear apertures; no finite bellows motion authored",
      "Not a factory-exact prescription or factory MTF reproduction",
    ],
    elementCount: 7,
    groupCount: 5,
    focalLengthMm: { marketing: 250, design: 244.9 },
    fNumber: { marketing: 4.5, design: 4.5 },
  },

  source: {
    patentNumber: "JP H11-52234 A",
    patentYear: 1999,
    authors: ["Sato"],
    assignees: ["Mamiya-OP Co., Ltd."],
    sdSource: "heuristic",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Source glass 1",
      type: "Meniscus Positive",
      nd: 1.4875,
      vd: 70.21,
      glass: "Unidentified source glass; nd/Vd only",
    },
    {
      id: 2,
      name: "L2",
      label: "Source glass 2",
      type: "Meniscus Positive",
      nd: 1.4559,
      vd: 90.31,
      glass: "Unidentified source glass; nd/Vd only",
    },
    {
      id: 3,
      name: "L3",
      label: "Source glass 3",
      type: "Meniscus Positive",
      nd: 1.4559,
      vd: 90.31,
      glass: "Unidentified source glass; nd/Vd only",
    },
    {
      id: 4,
      name: "L4",
      label: "Source glass 4",
      type: "Meniscus Positive",
      nd: 1.6502,
      vd: 39.39,
      glass: "Unidentified source glass; nd/Vd only",
    },
    {
      id: 5,
      name: "L5",
      label: "Source glass 5",
      type: "Biconcave Negative",
      nd: 1.6134,
      vd: 43.84,
      glass: "Unidentified source glass; nd/Vd only",
    },
    {
      id: 6,
      name: "L6",
      label: "Source glass 6",
      type: "Biconcave Negative",
      nd: 1.6034,
      vd: 38.01,
      glass: "Unidentified source glass; nd/Vd only",
    },
    {
      id: 7,
      name: "L7",
      label: "Source glass 7",
      type: "Biconvex Positive",
      nd: 1.8061,
      vd: 40.95,
      glass: "Unidentified source glass; nd/Vd only",
    },
  ],
  surfaces: [
    { label: "1", R: 132.79886274774933, d: 7.011348485482056, sd: 36.282502652144906, medium: 1 },
    { label: "2", R: 206.81026511722598, d: 0.4903040898938501, sd: 36.282502652144906 },
    { label: "3", R: 84.74906193815198, d: 10.002203433834541, sd: 33.34067811278181, medium: 2 },
    { label: "4", R: 1532.5434937812072, d: 0.4903040898938501, sd: 33.34067811278181 },
    { label: "5", R: 78.44865438301602, d: 10.002203433834541, sd: 29.418245393631008, medium: 3 },
    { label: "6", R: 415.43465536705924, d: 2.819248516889638, sd: 29.418245393631008 },
    { label: "7", R: -2611.187976343183, d: 12.91951276870295, sd: 25.495812674480206, medium: 4 },
    { label: "8", R: -102.54710040129874, d: 18.11673612157776, sd: 25.495812674480206, medium: 5 },
    { label: "9", R: 44.985400247760744, d: 23.042707864110348, sd: 17.650947236178602 },
    { label: "STO", R: "flat", d: 11.67082170037424 },
    { label: "10", R: -319.9234186557372, d: 12.796936746229486, sd: 19.612163595754005, medium: 6 },
    { label: "11", R: 87.22509759211592, d: 10.002203433834541, sd: 19.612163595754005, medium: 7 },
    { label: "12", R: -294.9669404801402, sd: 19.612163595754005 },
  ],

  focus: {
    closeFocusM: 1.86,
    description: "Infinity-only master-lens prescription. Retail bellows focusing/MFD are metadata, not source finite poses; no motion or finite performance authored.",
  },
  gaps: {
    "12": {
      label: "Inferred infinity best-focus BF (see plane audit)",
      values: [[122.82246098958281, 122.82246098958281]],
    },
  },

  aperture: { nominalFNumber: 4.5, fStops: [4.5, 5.6, 8, 11, 16, 22, 32, 45], maxFNumber: 45 },

  layout: { yScFill: 0.72 },
} satisfies LensDataV2Input;

export default LENS_DATA;
