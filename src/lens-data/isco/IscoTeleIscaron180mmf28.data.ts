import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 2,910,914 A, sole example. The five-element section strongly matches ISCO's catalog drawing.
 * Both tables give the same radii, spacings and glass constants. All printed lengths are scaled
 * by ×1.8 from f = 100. The printed back focus of 41.15 (74.07 mm) is re-solved to 73.9115 mm
 * for paraxial focus. The nine finite settings are calculated for whole-lens travel to 1.8 m.
 * The patent figure supplies all eight clear radii and the inferred iris position. The f/2.8 pupil
 * sets the iris radius. The M42 Lens Database reports 15 blades for the M42 version.
 * The bevel starts at a radius of 19.1 mm on surface 6 in the patent and about 26 mm in the
 * catalog. The model follows the patent and joins the end of the curve to the cemented edge.
 * The text gives upper limits of 0.1 and 1.0 for the L2–L3 index difference. The tabulated indices differ by 0.07727.
 * Glass names identify catalog equivalents. The production glasses are unknown.
 */
const LENS_DATA = {
  schema: 2,
  key: "isco-tele-iscaron-180mm-f28",
  maker: "ISCO",
  name: "ISCO TELE-ISCARON 180mm f/2.8",
  subtitle: "US 2,910,914 A, sole example — ISCO / Solisch",
  visible: true,
  catalog: {
    imageFormat: "135-full-frame",
    lensMounts: ["exakta", "m42"],
    elementCount: 5,
    groupCount: 3,
    focalLengthMm: {
      design: 180,
      marketing: 180,
    },
    fNumber: {
      design: 2.8,
      marketing: 2.8,
    },
    closeFocusM: {
      marketing: 1.8,
    },
    specs: ["5 ELEMENTS / 3 GROUPS", "ALL SPHERICAL"],
  },

  source: {
    patentNumber: "US 2,910,914 A",
    example: {
      label: "Sole example",
      id: null,
    },
    patentYear: 1959,
    authors: ["Rudolf Solisch"],
    assignees: ["Isco Optische Werke GmbH"],
    sdSource: "figure-measured",
    errata: [
      {
        status: "unresolved",
        note: "The text gives different upper bounds of 0.1 and 1.0 for the L2–L3 index difference. The indices in both tables differ by 0.07727.",
      },
    ]
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      diagramLabel: "L1",
      type: "Positive Meniscus",
      nd: 1.58913,
      vd: 61.2,
      indexReference: "d",
      glass: "SK5 (Sumita)",
      role: "Positive front singlet",
      focalLengthMm: 222.94,
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      diagramLabel: "L2",
      type: "Positive Meniscus",
      nd: 1.59181,
      vd: 58.3,
      indexReference: "d",
      glass: "BACD13 (Hoya)",
      role: "Positive front member of the cemented triplet",
      cemented: "C1",
      focalLengthMm: 181.57,
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      diagramLabel: "L3",
      type: "Biconvex Positive",
      nd: 1.51454,
      vd: 54.6,
      indexReference: "d",
      glass: "KF3 (Sumita)",
      role: "Low-index middle member of the cemented triplet",
      cemented: "C1",
      focalLengthMm: 198.69,
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      diagramLabel: "L4",
      type: "Biconcave Negative",
      nd: 1.71736,
      vd: 29.5,
      indexReference: "d",
      glass: "SF1 (Schott)",
      role: "Negative rear member of the cemented triplet",
      cemented: "C1",
      focalLengthMm: -53.05,
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      diagramLabel: "L5",
      type: "Plano-Convex Positive",
      nd: 1.69895,
      vd: 30.1,
      indexReference: "d",
      glass: "SF15 (Sumita)",
      role: "Positive rear singlet behind the iris",
      focalLengthMm: 183.08,
    }
  ],

  surfaces: [
    {
      label: "1",
      R: 118.908,
      sd: 33.2,
      medium: 1,
      d: 6.48,
    },
    {
      label: "2",
      R: 1230.552,
      sd: 33.2,
      d: 0.18,
    },
    {
      label: "3",
      R: 63,
      sd: 31.3,
      medium: 2,
      d: 16.38,
    },
    {
      label: "4",
      R: 137.556,
      sd: 31.3,
      medium: 3,
      d: 26.64,
    },
    {
      label: "5",
      R: -371.952,
      sd: 31.3,
      medium: 4,
      d: 4.14,
    },
    {
      label: "6",
      R: 42.588,
      sd: 19.1,
      d: 23.15,
    },
    {
      label: "STO",
      R: "flat",
      d: 21.13,
    },
    {
      label: "7",
      R: 127.962,
      sd: 22.3,
      medium: 5,
      d: 6.66,
    },
    {
      label: "8",
      R: "flat",
      sd: 22.3,
    }
  ],

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1.8,
    keyframes: [0, 0.135, 0.264, 0.386, 0.501, 0.612, 0.716, 0.816, 0.91, 1],
    description: "Whole-lens travel is calculated from infinity to 1.8 m measured from the film plane. The infinity gap is re-solved for paraxial focus.",
  },

  gaps: {
    "8": {
      label: "Back focus",
      values: [
        // printed 74.07 at infinity (41.15 × 1.8); re-solved for paraxial focus
        [73.9115, 76.4006, 78.9134, 81.424, 83.9228, 86.4698, 88.9897, 91.5478, 94.0864, 96.6522],
      ]
    },
  },

  aperture: {
    nominalFNumber: 2.8,
    fStops: [2.8, 4, 5.6, 8, 11, 16, 22],
    maxFNumber: 22,
    blades: 15,
  },

  groups: [
    { text: "I", fromSurface: "1", toSurface: "2" },
    { text: "II", fromSurface: "3", toSurface: "6" },
    { text: "III", fromSurface: "7", toSurface: "8" },
  ],
  doublets: [
    { text: "C1", fromSurface: "3", toSurface: "6" },
  ],

  layout: {
    yScFill: 0.7,
  }
} satisfies LensDataV2Input;

export default LENS_DATA;
