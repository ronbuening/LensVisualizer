import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 4,348,084, Example 5 and Figure 9, at infinity. All lengths are scaled ×4 from nominal f = 100
 * to 400 mm. Radii, axial spacings, d-line indices and Abbe numbers follow the printed prescription.
 * Claim 9 gives the R5 that reproduces the patent’s combined focal length for groups I–III.
 * The image plane follows the printed back focus of 154.20 mm. Paraxial back focus is 154.265 mm.
 * The clear radii are measured from Figure 9. The figure omits the iris. Its position 18 mm behind R8
 * is estimated and its opening is calculated for f/2.8.
 * Canon counts ten elements in eight groups, including two front protective glasses. The 48 mm
 * drop-in filter sits behind the optics. The patent gives no prescription for these three flat glasses,
 * so the model contains the eight powered elements in six groups.
 */
const LENS_DATA = {
  schema: 2,
  key: "canon-new-fd-400mm-f28-l",
  maker: "Canon",
  name: "CANON NEW FD 400mm f/2.8 L",
  visible: true,
  subtitle: "US 4,348,084, Example 5 — Canon / Kitagishi & Fujibayashi",
  catalog: {
    imageFormat: "135-full-frame",
    lensMounts: ["canon-fd"],
    elementCount: 8,
    groupCount: 6,
    focalLengthMm: {
      marketing: 400,
      design: 399.57,
    },
    fNumber: {
      marketing: 2.8,
      design: 2.8,
    },
    closeFocusM: {
      marketing: 4,
    },
    specs: ["8 ELEMENTS / 6 GROUPS (CANON 10/8 INCL. 2 FRONT PROTECTORS)", "ALL SPHERICAL", "2 UD ELEMENTS", "REAR FOCUS"],
    acceptsTeleconverters: true,
  },
  source: {
    patentNumber: "US 4,348,084",
    patentYear: 1982,
    example: {
      label: "Example 5",
      id: "5",
    },
    authors: ["Nozomu Kitagishi", "Kazuo Fujibayashi"],
    assignees: ["Canon Inc."],
    sdSource: "figure-measured",
    errata: [
      {
        status: "corrected",
        surface: "5",
        field: "R",
        printed: -462.72,
        applied: -460.32,
        evidence: ["claims", "source-summary"],
        note: "With R5 = −115.08 from Claim 9, groups I–III have a focal length of 213.114 in the patent’s units, matching the printed 213.11. The full lens gives f = 99.89 and back focus 38.566 against the stated 100 and 38.55. The body table’s −115.68 gives 211.16, 99.60 and 38.35, respectively.",
      },
    ],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      focalLengthMm: 282.58,
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      glass: "FCD1 (Hoya catalog equivalent)",
      role: "Front collector of group I. Its low dispersion limits the color introduced at the largest ray heights.",
      apd: "inferred",
      apdNote:
        "MIR’s optical section places the first UD element here, consistent with the patent’s nd = 1.497 and νd = 81.6.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      focalLengthMm: 244.37,
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      glass: "FCD1 (Hoya catalog equivalent)",
      role: "Second converging element of group I. It shares the positive power with L1 ahead of the negative L3.",
      apd: "inferred",
      apdNote:
        "MIR’s optical section places the second UD element here, consistent with the patent’s nd = 1.497 and νd = 81.6.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      focalLengthMm: -250.29,
      nd: 1.72047,
      vd: 34.6,
      indexReference: "d",
      glass: "S-NBH8 (Ohara catalog equivalent)",
      role: "Diverging rear element of group I. Its higher dispersion balances the two positive UD elements.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      focalLengthMm: -1313.41,
      nd: 1.58913,
      vd: 61.1,
      indexReference: "d",
      glass: "S-BAL35 (Ohara catalog equivalent)",
      role: "Weak negative meniscus of group II. Its rear curvature helps correct spherical aberration from group I.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      focalLengthMm: 159.82,
      nd: 1.7552,
      vd: 27.5,
      indexReference: "d",
      glass: "E-FD4 (Hoya catalog equivalent)",
      role: "Positive member of the moving doublet in group III. Its convex rear face is cemented to L6.",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconcave Negative",
      focalLengthMm: -80.86,
      nd: 1.6134,
      vd: 43.8,
      indexReference: "d",
      glass: "BPM4 (Ohara catalog equivalent)",
      role: "Negative member of the focusing doublet. Its power makes group III diverging.",
      cemented: "C1",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Negative Meniscus",
      focalLengthMm: -161.55,
      nd: 1.7725,
      vd: 49.6,
      indexReference: "d",
      glass: "S-LAH66 (Ohara catalog equivalent)",
      role: "Negative front member of the fixed rear doublet. Its concave rear face is cemented to L8.",
      cemented: "C2",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      focalLengthMm: 104.95,
      nd: 1.6175,
      vd: 55,
      indexReference: "d",
      glass: "Unmatched (nd 1.6175 / νd 55.0)",
      role: "Positive rear member of the final doublet. Its power gives group IV net convergence.",
      cemented: "C2",
    },
  ],
  surfaces: [
    {
      label: "1",
      R: 175.148,
      sd: 74.4,
      medium: 1,
      d: 23.36,
    },
    {
      label: "2",
      R: -677.4,
      sd: 74.4,
      d: 0.52,
    },
    {
      label: "3",
      R: 149.184,
      sd: 68,
      medium: 2,
      d: 22.32,
    },
    {
      label: "4",
      R: -620.96,
      sd: 68,
      d: 3.88,
    },
    {
      label: "5",
      R: -460.32,
      sd: 64.5,
      medium: 3,
      d: 6.52,
    },
    {
      label: "6",
      R: 298.224,
      sd: 64.5,
      d: 43.96,
    },
    {
      label: "7",
      R: 62.688,
      sd: 44.3,
      medium: 4,
      d: 8.52,
    },
    {
      label: "8",
      R: 55.068,
      sd: 44.3,
      d: 18,
    },
    {
      label: "STO",
      R: "flat",
      d: 7.08,
    },
    {
      label: "9",
      R: -310.768,
      sd: 35.2,
      medium: 5,
      d: 8.04,
    },
    {
      label: "10",
      R: -87.9,
      sd: 35.2,
      medium: 6,
      d: 3.52,
    },
    {
      label: "11",
      R: 115.564,
      sd: 35.2,
      d: 38.36,
    },
    {
      label: "12",
      R: 226.484,
      sd: 29.5,
      medium: 7,
      d: 3,
    },
    {
      label: "13",
      R: 79.996,
      sd: 29.5,
      medium: 8,
      d: 9.32,
    },
    {
      label: "14",
      R: -326.068,
      sd: 29.5,
      d: 154.2,
    },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },
  focus: {
    closeFocusM: 1e15,
    description:
      "The model is focused at infinity, the only position the patent gives. Group III moves toward the film for closer subjects. The production lens focuses to 4 m from the film plane.",
  },
  aperture: {
    nominalFNumber: 2.8,
    fStops: [2.8, 4, 5.6, 8, 11, 16, 22, 32],
    maxFNumber: 32,
    blades: 9,
  },
  groups: [
    {
      text: "I",
      fromSurface: "1",
      toSurface: "6",
    },
    {
      text: "II",
      fromSurface: "7",
      toSurface: "8",
    },
    {
      text: "III",
      fromSurface: "9",
      toSurface: "11",
    },
    {
      text: "IV",
      fromSurface: "12",
      toSurface: "14",
    },
  ],
  doublets: [
    {
      text: "C1",
      fromSurface: "9",
      toSurface: "11",
    },
    {
      text: "C2",
      fromSurface: "12",
      toSurface: "14",
    },
  ],
  layout: {
    yScFill: 0.68,
  },
} satisfies LensDataV2Input;

export default LENS_DATA;
