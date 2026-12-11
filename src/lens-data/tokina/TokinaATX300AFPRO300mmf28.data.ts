import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP S61-215513 A, Example 1. Radii and axial distances are scaled by 3
 * from F = 100. The printed infinity and 1:7.5 spacings are retained.
 * Intermediate positions follow the paraxial conjugates with groups II
 * and IV moving together.
 *
 * The model uses the fixed paraxial image plane. The printed back focus,
 * track ratio and group powers disagree with the prescription. The first
 * two Abbe numbers appear transposed and are retained as printed.
 *
 * Clear radii follow Tokina's optical section with adjustments for the
 * axial beam and the narrow L8/L9 gap. The fixed diaphragm is estimated
 * 13.5 mm behind R16 at infinity. Its opening is calculated for f/2.8.
 */
const LENS_DATA = {
  schema: 2,
  key: "tokina-at-x-300-af-pro-300mm-f28",
  maker: "Tokina",
  name: "TOKINA AT-X 300 AF PRO 300mm f/2.8",
  subtitle: "JP S61-215513 A, Example 1 — Tokina / Koike",
  visible: true,
  catalog: {
    lensMounts: ["nikon-f", "canon-ef", "sony-a"],
    imageFormat: "135-full-frame",
    elementCount: 9,
    groupCount: 7,
    focalLengthMm: {
      marketing: 300,
      design: 300,
    },
    fNumber: {
      marketing: 2.8,
      design: 2.8,
    },
    closeFocusM: {
      marketing: 2.4,
    },
    specs: ["9 ELEMENTS / 7 GROUPS", "ALL SPHERICAL", "2 SD ELEMENTS", "INTERNAL REAR FOCUS"],
  },
  source: {
    patentNumber: "JP S61-215513 A",
    patentYear: 1986,
    example: {
      label: "Example 1",
      id: "1",
    },
    authors: ["Kazumi Koike"],
    assignees: ["Tokina Optical Co., Ltd."],
    errata: [
      {
        status: "unresolved",
        note: "At F = 100, Example 1 prints back focus 28.034 at infinity and 24.588 at 1:7.5, with L/F = 0.787. The table gives 36.750 and 33.303 on the fixed paraxial image plane, with L/F = 0.874 at infinity. Each printed group focal length is 0.975 times the corresponding table result, and the printed group IV power also differs. Example 2's summary agrees with its table. No single-value change accounts for the differences.",
      },
      {
        status: "unresolved",
        note: "The printed pairs for L1 and L2 are 1.49700/90.30 and 1.45600/81.60. Swapping the Abbe numbers gives catalog fluorophosphate crowns, agrees with the 1.49700/81.60 pair in Example 2 and better reproduces Figure 2's F-line focus. The model retains both pairs as printed.",
      },
    ],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 90.3,
      indexReferenceNote:
        "The patent does not specify the reference wavelength for this table. Tracing uses the printed values at the helium d line as an approximation.",
      focalLengthMm: 215.44,
      glass: "Unmatched (nd 1.49700 / νd 90.30)",
      apd: "inferred",
      apdNote: "Tokina's optical section marks this element as SD glass.",
      role: "Positive front element of the fixed first group",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.456,
      vd: 81.6,
      indexReferenceNote:
        "The patent does not specify the reference wavelength for this table. Tracing uses the printed values at the helium d line as an approximation.",
      focalLengthMm: 197.53,
      glass: "Unmatched (nd 1.45600 / νd 81.60)",
      apd: "inferred",
      apdNote: "Tokina's optical section marks this element as SD glass.",
      role: "Second positive element of the fixed first group",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.72047,
      vd: 34.7,
      indexReferenceNote:
        "The patent does not specify the reference wavelength for this table. Tracing uses the printed values at the helium d line as an approximation.",
      focalLengthMm: -215.14,
      glass: "S-NBH8 (OHARA)",
      role: "Negative partner to the two positive front elements",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.5927,
      vd: 35.3,
      indexReferenceNote:
        "The patent does not specify the reference wavelength for this table. Tracing uses the printed values at the helium d line as an approximation.",
      focalLengthMm: 151.77,
      glass: "S-FTM16 (OHARA)",
      role: "Positive front member of the moving negative doublet",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.49831,
      vd: 65,
      indexReferenceNote:
        "The patent does not specify the reference wavelength for this table. Tracing uses the printed values at the helium d line as an approximation.",
      focalLengthMm: -61.58,
      glass: "BSL3 (OHARA)",
      role: "Negative rear member of the moving negative doublet",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.6727,
      vd: 32.1,
      indexReferenceNote:
        "The patent does not specify the reference wavelength for this table. Tracing uses the printed values at the helium d line as an approximation.",
      focalLengthMm: -118.64,
      glass: "PBM25 (OHARA)",
      role: "Negative front member of the fixed positive doublet",
      cemented: "C2",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.58913,
      vd: 61,
      indexReferenceNote:
        "The patent does not specify the reference wavelength for this table. Tracing uses the printed values at the helium d line as an approximation.",
      focalLengthMm: 58.11,
      glass: "S-BAL35R (OHARA)",
      role: "Positive rear member of the fixed positive doublet",
      cemented: "C2",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.58913,
      vd: 61,
      indexReferenceNote:
        "The patent does not specify the reference wavelength for this table. Tracing uses the printed values at the helium d line as an approximation.",
      focalLengthMm: -103.66,
      glass: "S-BAL35R (OHARA)",
      role: "Negative front element of the moving rear group",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Positive Meniscus",
      nd: 1.71736,
      vd: 29.5,
      indexReferenceNote:
        "The patent does not specify the reference wavelength for this table. Tracing uses the printed values at the helium d line as an approximation.",
      focalLengthMm: 194.47,
      glass: "E-FD1L (HOYA)",
      role: "Positive rear element of the moving rear group",
    },
  ],
  surfaces: [
    {
      label: "1",
      R: 161.538,
      d: 15.693,
      sd: 54.49,
      medium: 1,
    },
    {
      label: "2",
      R: -307.317,
      d: 0.42,
      sd: 54.35,
    },
    {
      label: "3",
      R: 108.882,
      d: 17.508,
      sd: 49.95,
      medium: 2,
    },
    {
      label: "4",
      R: -495.234,
      d: 3.18,
      sd: 49.6,
    },
    {
      label: "5",
      R: -311.487,
      d: 5.127,
      sd: 48.6,
      medium: 3,
    },
    {
      label: "6",
      R: 310.656,
      sd: 48.6,
    },
    {
      label: "7",
      R: -190.359,
      d: 6.36,
      sd: 27.6,
      medium: 4,
    },
    {
      label: "8",
      R: -61.848,
      d: 2.871,
      sd: 27.6,
      medium: 5,
    },
    {
      label: "9",
      R: 61.848,
      sd: 27.6,
    },
    {
      label: "10",
      R: 129.744,
      d: 1.539,
      sd: 23.46,
      medium: 6,
    },
    {
      label: "11",
      R: 49.179,
      d: 9.486,
      sd: 23.4,
      medium: 7,
    },
    {
      label: "12",
      R: -104.619,
      sd: 23.4,
    },
    {
      label: "13",
      R: -102.051,
      d: 2.196,
      sd: 22.5,
      medium: 8,
    },
    {
      label: "14",
      R: 153.282,
      d: 2.871,
      sd: 20.49,
      rimExtensionSd: 22.5,
    },
    {
      label: "15",
      R: -142.38,
      d: 4.206,
      sd: 20.49,
      rimExtensionSd: 22.5,
      medium: 9,
    },
    {
      label: "16",
      R: -71.334,
      sd: 22.5,
    },
    {
      label: "STO",
      R: "flat",
      d: 96.748454,
    },
  ],
  focus: {
    closeFocusM: 2.576809222,
    keyframes: [
      0, 0.111178564, 0.219691635, 0.325610663, 0.429004627, 0.529949792, 0.62850017, 0.724717988, 0.818672058,
      0.910411275, 1,
    ],
    published: [10],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 10,
        objectDistanceMm: 2314.43,
        distanceReference: "first-surface",
        sourceMagnification: "2:15",
        source:
          "JP S61-215513 A, Example 1, near row: magnification 1/7.5. The object distance is solved from the printed magnification and spacings.",
      },
    ],
    description:
      "PUBLISHED inner and rear focus. Groups II and IV move together 10.338 mm toward the image, with groups I and III and the iris fixed. The patent tabulates infinity and 1:7.5, which focuses at 2.577 m from the image plane. Intermediate positions are calculated. Tokina specifies 2.4 m for the production lens.",
  },
  gaps: {
    "6": {
      label: "D6",
      values: [[60.54, 61.5167, 62.5058, 63.5074, 64.5216, 65.5486, 66.5884, 67.6411, 68.7069, 69.7858, 70.878]],
    },
    "9": {
      label: "D9",
      values: [[15.804, 14.8273, 13.8382, 12.8366, 11.8224, 10.7954, 9.7556, 8.7029, 7.6371, 6.5582, 5.466]],
    },
    "12": {
      label: "D12",
      values: [[4.206, 5.1827, 6.1718, 7.1734, 8.1876, 9.2146, 10.2544, 11.3071, 12.3729, 13.4518, 14.544]],
    },
    "16": {
      label: "R16 to diaphragm",
      values: [[13.5, 12.5233, 11.5342, 10.5326, 9.5184, 8.4914, 7.4516, 6.3989, 5.3331, 4.2542, 3.162]],
    },
  },
  aperture: {
    nominalFNumber: 2.8,
    fStops: [2.8, 4, 5.6, 8, 11, 16, 22, 32],
    maxFNumber: 32,
    blades: 9,
  },
  layout: {
    yScFill: 0.35,
  },
  groups: [
    {
      text: "I (+)",
      fromSurface: "1",
      toSurface: "6",
    },
    {
      text: "II (−)",
      fromSurface: "7",
      toSurface: "9",
    },
    {
      text: "III (+)",
      fromSurface: "10",
      toSurface: "12",
    },
    {
      text: "IV (−)",
      fromSurface: "13",
      toSurface: "16",
    },
  ],
  doublets: [
    {
      text: "C1",
      fromSurface: "7",
      toSurface: "9",
    },
    {
      text: "C2",
      fromSurface: "10",
      toSurface: "12",
    },
  ],
  checks: {
    gapSagFrac: 0.996,
  },
} satisfies LensDataV2Input;

export default LENS_DATA;
