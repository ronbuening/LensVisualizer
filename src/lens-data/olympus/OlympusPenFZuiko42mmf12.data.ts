import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP S42-5581 B, sole example. Sakamoto gives fourteen spherical radii,
 * thirteen axial intervals and eight d-line glass pairs. The table states
 * f = 100 and gives 99.927 units by paraxial trace. Scaling every radius and
 * axial interval by 0.420307 mm per unit gives the marketed 42 mm focal length.
 * Figure 1 supplies the clear radii, with small increases where the f/1.2
 * axial beam needs clearance. Behind L3's concave face Figure 1 draws a flat
 * step; a land carries r5 from its 11.53 mm clear radius out to 14.7 mm,
 * 0.91 of the doublet's edge as drawn. A mechanical section of the
 * production lens places the iris in the central air gap. Its assumed
 * midpoint gives an 11.49 mm stop radius.
 * The rear gap is the paraxial back focus at infinity. Its value at 0.35 m
 * is calculated by moving all eight elements together toward the object.
 */
const LENS_DATA = {
  schema: 2,
  key: "olympus-pen-f-h-zuiko-auto-s-42mm-f12",
  maker: "Olympus",
  name: "OLYMPUS H.ZUIKO AUTO-S 42mm f/1.2",
  subtitle: "JP S42-5581 B, sole example — Olympus / Sakamoto",
  visible: true,
  catalog: {
    lensMounts: ["olympus-pen-f"],
    imageFormat: "half-frame-135",
    elementCount: 8,
    groupCount: 6,
    focalLengthMm: {
      marketing: 42,
      design: 42,
    },
    fNumber: {
      marketing: 1.2,
      design: 1.2,
    },
    specs: ["8 ELEMENTS / 6 GROUPS", "ALL SPHERICAL", "UNIT FOCUS"],
    closeFocusM: {
      marketing: 0.35,
    },
  },
  source: {
    patentNumber: "JP S42-5581 B",
    patentYear: 1967,
    example: {
      label: "Sole example",
      id: null,
    },
    authors: ["Satoru Sakamoto"],
    assignees: ["Olympus Optical Co., Ltd."],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.786,
      vd: 44.3,
      indexReference: "d",
      glass: "S-LAH51 (spectral proxy; patent nd 1.7860 / νd 44.3; supplier and melt unspecified)",
      focalLengthMm: 81.45,
      role: "Weak positive front meniscus that admits the wide axial beam.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.834,
      vd: 37.2,
      indexReference: "d",
      glass: "LASFN14 (Sumita)",
      cemented: "C1",
      focalLengthMm: 43.48,
      role: "Positive front member of the doublet ahead of the diaphragm.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.7847,
      vd: 26.1,
      indexReference: "d",
      glass: "SF56A (Schott)",
      cemented: "C1",
      focalLengthMm: -27.45,
      role: "Negative rear member whose steep concave face borders the diaphragm space.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.6989,
      vd: 30.1,
      indexReference: "d",
      glass: "S-TIM35 (Ohara)",
      cemented: "C2",
      focalLengthMm: -17.04,
      role: "Negative member at the front of the doublet behind the diaphragm.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.757,
      vd: 47.7,
      indexReference: "d",
      glass: "S-LAM54 (Ohara)",
      cemented: "C2",
      focalLengthMm: 22.28,
      role: "Positive member that offsets much of L4’s negative power.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.713,
      vd: 54,
      indexReference: "d",
      glass: "LAC8 (Hoya)",
      focalLengthMm: 235.02,
      role: "First of two weak positive singlets behind the rear doublet.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.717,
      vd: 48,
      indexReference: "d",
      glass: "LAF3 (Hoya)",
      focalLengthMm: 220.03,
      role: "Second weak positive singlet, with shallower curves than L6.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.72,
      vd: 54,
      indexReference: "d",
      glass: "Unmatched (nd 1.72 / νd 54)",
      focalLengthMm: 57.69,
      role: "Final biconvex singlet with the strongest positive power of the three rear singlets.",
    },
  ],
  surfaces: [
    {
      label: "1",
      R: 52.538331253,
      d: 3.78275985,
      sd: 17.96,
      medium: 1,
    },
    {
      label: "2",
      R: 283.706988768,
      d: 0.16812266,
      sd: 17.96,
    },
    {
      label: "3",
      R: 20.931271171,
      d: 7.7336423605,
      sd: 16.1,
      medium: 2,
    },
    {
      label: "4",
      R: 41.190051703,
      d: 1.26091995,
      sd: 16.1,
      medium: 3,
    },
    {
      label: "5",
      R: 13.954180781,
      d: 6.3045997504,
      sd: 11.53,
      rimExtensionSd: 14.7,
    },
    {
      label: "STO",
      R: "flat",
      d: 6.3045997504,
    },
    {
      label: "6",
      R: -15.761499376,
      d: 1.34498128,
      sd: 11.26,
      medium: 4,
    },
    {
      label: "7",
      R: 50.436798003,
      d: 8.7423783206,
      sd: 14.29,
      medium: 5,
    },
    {
      label: "8",
      R: -23.453111072,
      d: 0.16812266,
      sd: 14.29,
    },
    {
      label: "9",
      R: -41.190051703,
      d: 1.6812266,
      sd: 14.3,
      medium: 6,
    },
    {
      label: "10",
      R: -33.624532002,
      d: 0.16812266,
      sd: 14.3,
    },
    {
      label: "11",
      R: -97.721296131,
      d: 1.6812266,
      sd: 14.15,
      medium: 7,
    },
    {
      label: "12",
      R: -60.776341594,
      d: 0.16812266,
      sd: 14.15,
    },
    {
      label: "13",
      R: 50.436798003,
      d: 2.94214655,
      sd: 13.62,
      medium: 8,
    },
    {
      label: "14",
      R: -229.571492245,
      sd: 13.62,
    },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },
  focus: {
    closeFocusM: 0.35,
    description:
      "The patent gives the infinity spacing. Taking the Olympus Pen FT manual’s 0.35 m minimum from subject to film plane, the calculated close position moves all eight elements and the iris 6.51 mm toward the subject.",
  },
  gaps: {
    "14": {
      label: "BF",
      values: [[27.3147, 33.8213]],
    },
  },
  aperture: {
    nominalFNumber: 1.2,
    fStops: [1.2, 2, 2.8, 4, 5.6, 8, 11, 16],
    maxFNumber: 16,
    blades: 8,
  },
  groups: [
    {
      text: "G1",
      fromSurface: "1",
      toSurface: "2",
    },
    {
      text: "G2",
      fromSurface: "3",
      toSurface: "5",
    },
    {
      text: "G3",
      fromSurface: "6",
      toSurface: "8",
    },
    {
      text: "G4",
      fromSurface: "9",
      toSurface: "10",
    },
    {
      text: "G5",
      fromSurface: "11",
      toSurface: "12",
    },
    {
      text: "G6",
      fromSurface: "13",
      toSurface: "14",
    },
  ],
  doublets: [
    {
      text: "C1",
      fromSurface: "3",
      toSurface: "5",
    },
    {
      text: "C2",
      fromSurface: "6",
      toSurface: "8",
    },
  ],
  layout: {
    yScFill: 0.6,
  },
} satisfies LensDataV2Input;

export default LENS_DATA;
