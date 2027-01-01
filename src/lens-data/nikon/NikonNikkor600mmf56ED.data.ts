import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Yoshiyuki Shimizu's sole example in JP S54-16854 B2 gives the radii,
 * spacings, d-line glass data and a back focus of 248.2 mm at infinity.
 * One length unit corresponds to 1 mm at the stated 600 mm focal length.
 * Clear radii follow Nikon's lens section on sheet 108-04-141, scaled by the
 * 300 mm distance between the first and last glass vertices. The focusing
 * unit carries the diaphragm. Its position 1 mm behind surface 9 is estimated,
 * and its radius follows from the printed f/5.6 aperture.
 */
const LENS_DATA = {
  schema: 2,
  key: "nikon-nikkor-600mm-f56-ed",
  maker: "Nikon",
  name: "NIKON NIKKOR 600mm f/5.6 ED",
  visible: true,
  publishedAt: "2026-12-05T00:00:00Z",
  subtitle: "JP S54-16854 B2, sole example — Nippon Kogaku / Shimizu",
  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    elementCount: 5,
    groupCount: 4,
    focalLengthMm: {
      marketing: 600,
      design: 599.82,
    },
    fNumber: {
      marketing: 5.6,
      design: 5.6,
    },
    specs: ["5 ELEMENTS / 4 GROUPS", "ALL SPHERICAL", "1 ED ELEMENT", "UNIT FOCUS"],
    closeFocusM: {
      marketing: 11,
    },
  },
  source: {
    patentNumber: "JP S54-16854 B2",
    example: {
      label: "Sole example",
      id: null,
    },
    patentYear: 1979,
    authors: ["Yoshiyuki Shimizu"],
    assignees: ["Nippon Kogaku K.K."],
    sdSource: "figure-measured",
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.50032,
      vd: 81.9,
      indexReference: "d",
      role: "Converges the incoming beam with the lowest dispersion of the five elements.",
      diagramLabel: "L1",
      focalLengthMm: 250.45,
      glass: "Unmatched (nd 1.50032 / νd 81.9)",
      apd: "inferred",
      apdNote: "Nikon identifies ED glass in the head, and L1 has the only ED-class Abbe number in the prescription.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.744,
      vd: 44.9,
      indexReference: "d",
      diagramLabel: "L2",
      focalLengthMm: -211.47,
      glass: "H-LaF3B (CDGM)",
      role: "Offsets part of the two positive front elements’ chromatic power.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Plano-Convex Positive",
      nd: 1.56965,
      vd: 49.5,
      indexReference: "d",
      diagramLabel: "L3",
      focalLengthMm: 374.62,
      glass: "H-BaF2 (CDGM)",
      role: "Adds positive power before the long air space to the rear doublet.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.52682,
      vd: 51.1,
      indexReference: "d",
      diagramLabel: "L4",
      focalLengthMm: -120.29,
      glass: "Unmatched (nd 1.52682 / νd 51.1)",
      role: "Provides the diverging power of the rear doublet.",
      cemented: "D1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.62374,
      vd: 47,
      indexReference: "d",
      diagramLabel: "L5",
      focalLengthMm: 136.69,
      glass: "E-BAF8 (HIKARI)",
      role: "Adds positive power to the rear doublet, which remains weakly diverging.",
      cemented: "D1",
    },
  ],
  surfaces: [
    {
      label: "1",
      R: 206,
      d: 15,
      sd: 56,
      medium: 1,
    },
    {
      label: "2",
      R: -312.1,
      d: 6,
      sd: 56,
    },
    {
      label: "3",
      R: -299,
      d: 6,
      sd: 54,
      medium: 2,
    },
    {
      label: "4",
      R: 334.9,
      d: 1.5,
      sd: 54,
    },
    {
      label: "5",
      R: 213.4,
      d: 10,
      sd: 54,
      medium: 3,
    },
    {
      label: "6",
      R: "flat",
      d: 254,
      sd: 54,
    },
    {
      label: "7",
      R: -93,
      d: 1.5,
      sd: 24,
      medium: 4,
    },
    {
      label: "8",
      R: 200,
      d: 6,
      sd: 24,
      medium: 5,
    },
    {
      label: "9",
      R: -146.9,
      d: 1,
      sd: 24,
    },
    {
      label: "STO",
      R: "flat",
      d: 247.2,
    },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 247.200 mm air gap after surface STO ends within 0.075 mm of paraxial focus.",
  },
  focus: {
    closeFocusM: 1e15,
    description:
      "The model shows the patent’s infinity setting. The AU-1 moves the entire head to focus as close as 11 m from the film plane, where Nikon gives a reproduction ratio of 1:16.1.",
  },
  aperture: {
    nominalFNumber: 5.6,
    fStops: [5.6, 8, 11, 16, 22],
    maxFNumber: 22,
    blades: 9,
  },
  groups: [
    {
      text: "FRONT",
      fromSurface: "1",
      toSurface: "6",
    },
    {
      text: "REAR",
      fromSurface: "7",
      toSurface: "9",
    },
  ],
  doublets: [
    {
      text: "D1",
      fromSurface: "7",
      toSurface: "9",
    },
  ],
  layout: {
    yScFill: 0.35,
  },
} satisfies LensDataV2Input;

export default LENS_DATA;
