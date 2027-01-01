import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP S43-21770 B, sole example. Table I gives the spherical prescription at
 * f = 100. Multiplying every length by 0.2 gives the 20 mm design. Table II
 * gives its Seidel coefficients. The printed back focus corresponds to 26.46 mm.
 * Figure 1 supplies the clear radii except at r7 and r11, where the axial beam
 * requires more of the drawn glass edge. Its vertical lands behind r2 and r5
 * reach 8.9 and 5.6 mm. The undrawn iris sits halfway through
 * d7 in the model, with its radius calculated for f/3.5. The model calculates
 * the rear air gap at infinity and for unit focus at 0.2 m from the film plane.
 */
const LENS_DATA = {
  schema: 2,
  key: "olympus-pen-f-g-zuiko-auto-w-20mm-f35",
  maker: "Olympus",
  name: "OLYMPUS G.ZUIKO AUTO-W 20mm f/3.5",
  subtitle: "JP S43-21770 B, sole example — Olympus / Taira",
  visible: true,
  source: {
    patentNumber: "JP S43-21770 B",
    patentYear: 1968,
    authors: ["Akio Taira"],
    assignees: ["Olympus Optical Co., Ltd."],
    example: {
      label: "Sole example",
      id: null,
    },
  },
  catalog: {
    lensMounts: ["olympus-pen-f"],
    imageFormat: "half-frame-135",
    elementCount: 7,
    groupCount: 6,
    focalLengthMm: {
      marketing: 20,
      design: 20,
    },
    fNumber: {
      marketing: 3.5,
      design: 3.5,
    },
    closeFocusM: {
      marketing: 0.2,
    },
    specs: ["7 ELEMENTS / 6 GROUPS", "ALL SPHERICAL", "RETROFOCUS"],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      glass: "K-BK7 (Sumita)",
      role: "Diverges the incoming beam ahead of the cemented pair.",
      focalLengthMm: -37.43,
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.62606,
      vd: 39.1,
      indexReference: "d",
      glass: "BAFD1 (Hoya)",
      role: "Positive front member of the negative doublet in section I.",
      focalLengthMm: 19.19,
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.51742,
      vd: 52.2,
      indexReference: "d",
      glass: "E-CF6 (Hoya)",
      role: "Negative rear member that gives the cemented pair its diverging power.",
      focalLengthMm: -12.55,
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.58313,
      vd: 59.3,
      indexReference: "d",
      glass: "S-BAL42 (Ohara)",
      role: "First converging element of section II, immediately ahead of the iris.",
      focalLengthMm: 24.43,
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      glass: "K-BK7 (Sumita)",
      role: "Converges the beam just behind the iris.",
      focalLengthMm: 29.96,
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.72825,
      vd: 28.3,
      indexReference: "d",
      glass: "E-FD10 (Hoya)",
      role: "Offsets the positive power of L5 and L7 with its strongly concave rear face.",
      focalLengthMm: -16.11,
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.61729,
      vd: 62.7,
      indexReference: "d",
      glass: "S-PHM51 (spectral proxy; patent nd 1.61729 / νd 62.7; supplier and melt unspecified)",
      role: "Brings the beam to focus beyond the rear vertex.",
      focalLengthMm: 18.57,
    },
  ],
  surfaces: [
    {
      label: "1",
      R: 27.296,
      d: 1.418,
      sd: 10.67,
      medium: 1,
    },
    {
      label: "2",
      R: 11.1148,
      d: 4.6,
      sd: 8.15,
      rimExtensionSd: 8.9,
    },
    {
      label: "3",
      R: 33.094,
      d: 4.6,
      sd: 7.9,
      medium: 2,
    },
    {
      label: "4",
      R: -17.8454,
      d: 1.418,
      sd: 7.9,
      medium: 3,
    },
    {
      label: "5",
      R: 10.4892,
      d: 5.66,
      sd: 5,
      rimExtensionSd: 5.6,
    },
    {
      label: "6",
      R: 22.874,
      d: 3.182,
      sd: 4.42,
      medium: 4,
    },
    {
      label: "7",
      R: -35.84,
      d: 0.516,
      sd: 4.3,
    },
    {
      label: "STO",
      R: "flat",
      d: 0.516,
    },
    {
      label: "8",
      R: 13.0816,
      d: 1.914,
      sd: 4.5,
      medium: 5,
    },
    {
      label: "9",
      R: 80.552,
      d: 2.28,
      sd: 4.13,
    },
    {
      label: "10",
      R: 126.008,
      d: 0.704,
      sd: 4.07,
      medium: 6,
    },
    {
      label: "11",
      R: 10.7072,
      d: 3.578,
      sd: 3.6,
    },
    {
      label: "12",
      R: 104.732,
      d: 2.082,
      sd: 5.71,
      medium: 7,
    },
    {
      label: "13",
      R: -12.7774,
      sd: 5.73,
    },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },
  focus: {
    closeFocusM: 0.2,
    description:
      "The patent gives the infinity spacing. To focus at 0.2 m from the film plane, the model moves all seven elements and the iris 2.827 mm toward the subject.",
  },
  gaps: {
    "13": {
      label: "BF",
      values: [[26.4589, 29.2859]],
    },
  },
  aperture: {
    nominalFNumber: 3.5,
    maxFNumber: 16,
    fStops: [3.5, 4, 5.6, 8, 11, 16],
  },
  groups: [
    {
      text: "I (−)",
      fromSurface: "1",
      toSurface: "5",
    },
    {
      text: "II (+)",
      fromSurface: "6",
      toSurface: "13",
    },
  ],
  doublets: [
    {
      text: "C1",
      fromSurface: "3",
      toSurface: "5",
    },
  ],
  layout: {
    scFill: 0.6,
    yScFill: 0.5,
  },
} satisfies LensDataV2Input;

export default LENS_DATA;
