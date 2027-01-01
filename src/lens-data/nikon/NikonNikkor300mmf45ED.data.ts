import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Yoshiyuki Shimizu's sole example in JP S54-16853 B2 gives the radii and
 * spacings on the 300 mm scale, d-line glass data and a 77.3 mm back focus
 * at infinity. The film plane follows that printed back focus, 0.119 mm
 * behind the calculated paraxial focus. The clear radii come from Nikon's
 * dimensioned drawing. The iris position, 3 mm behind surface 7 in the
 * 115 mm air space, is an estimate. Its radius follows from f/4.5.
 */
const LENS_DATA = {
  schema: 2,
  key: "nikon-nikkor-300mm-f45-ed",
  maker: "Nikon",
  visible: true,
  publishedAt: "2026-12-05T00:00:00Z",
  name: "NIKON NIKKOR 300mm f/4.5 ED",
  subtitle: "JP S54-16853 B2, sole example — Nippon Kogaku / Shimizu",
  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    acceptsTeleconverters: true,
    specs: ["6 ELEMENTS / 4 GROUPS", "ALL SPHERICAL", "2 ED ELEMENTS", "UNIT FOCUS"],
    elementCount: 6,
    groupCount: 4,
    focalLengthMm: {
      marketing: 300,
      design: 299.76,
    },
    fNumber: {
      marketing: 4.5,
      design: 4.5,
    },
    closeFocusM: {
      marketing: 4,
    },
  },
  source: {
    patentNumber: "JP S54-16853 B2",
    patentYear: 1979,
    authors: ["Yoshiyuki Shimizu"],
    assignees: ["Nippon Kogaku K.K."],
    sdSource: "figure-measured",
    example: {
      label: "Sole example",
      id: null,
    },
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
      glass: "Unmatched (nd 1.50032 / νd 81.9)",
      role: "Converges the incoming beam with low dispersion at the widest part of the lens.",
      diagramLabel: "L1",
      focalLengthMm: 138.35,
      apd: "inferred",
      apdNote:
        "Nikon specifies ED glass, and the two positive singlets share the highest Abbe number in the prescription, 81.9.",
    },
    {
      id: 2,
      name: "L2a",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.61266,
      vd: 44.3,
      indexReference: "d",
      glass: "Unmatched (nd 1.61266 / νd 44.3)",
      role: "Supplies the negative power of the front cemented doublet.",
      cemented: "D1",
      diagramLabel: "L2a",
      focalLengthMm: -73.44,
    },
    {
      id: 3,
      name: "L2b",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.6393,
      vd: 45,
      indexReference: "d",
      glass: "BAF12 (SUMITA)",
      role: "Offsets part of the preceding element's negative power at the shared curved interface.",
      cemented: "D1",
      diagramLabel: "L2b",
      focalLengthMm: 138.64,
    },
    {
      id: 4,
      name: "L3",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.50032,
      vd: 81.9,
      indexReference: "d",
      glass: "Unmatched (nd 1.50032 / νd 81.9)",
      role: "Adds positive power with low dispersion before the long air space.",
      diagramLabel: "L3",
      focalLengthMm: 220.15,
      apd: "inferred",
      apdNote:
        "Nikon specifies ED glass, and the two positive singlets share the highest Abbe number in the prescription, 81.9.",
    },
    {
      id: 5,
      name: "L4a",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.62041,
      vd: 60.3,
      indexReference: "d",
      glass: "N-SK16 (SCHOTT)",
      role: "Diverges the converging beam in the rear telephoto group.",
      cemented: "D2",
      diagramLabel: "L4a",
      focalLengthMm: -57.4,
    },
    {
      id: 6,
      name: "L4b",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.62004,
      vd: 36.3,
      indexReference: "d",
      glass: "E-F2 (HOYA)",
      role: "Adds positive power and balances colour in the rear negative doublet.",
      cemented: "D2",
      diagramLabel: "L4b",
      focalLengthMm: 104.35,
    },
  ],
  surfaces: [
    {
      label: "1",
      R: 133,
      d: 12,
      sd: 34,
      medium: 1,
    },
    {
      label: "2",
      R: -140,
      d: 4,
      sd: 34,
    },
    {
      label: "3",
      R: -128,
      d: 3,
      sd: 32.8,
      medium: 2,
    },
    {
      label: "4",
      R: 70,
      d: 9,
      sd: 32.8,
      medium: 3,
    },
    {
      label: "5",
      R: 316.3,
      d: 1,
      sd: 32.8,
    },
    {
      label: "6",
      R: 82.75,
      d: 7.7,
      sd: 32.8,
      medium: 4,
    },
    {
      label: "7",
      R: 322.4,
      d: 3,
      sd: 32.8,
    },
    {
      label: "STO",
      R: "flat",
      d: 112,
    },
    {
      label: "8",
      R: -42.56,
      d: 1,
      sd: 14.9,
      medium: 5,
    },
    {
      label: "9",
      R: 220,
      d: 3.5,
      sd: 14.9,
      medium: 6,
    },
    {
      label: "10",
      R: -91.1,
      d: 77.3,
      sd: 14.9,
    },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 77.300 mm air gap after surface 10 ends within 0.119 mm of paraxial focus.",
  },
  focus: {
    closeFocusM: 1e15,
    description:
      "The patent gives the spacings at infinity only. The production lens focuses to 4 m by moving all six elements together on its own helicoid.",
  },
  aperture: {
    nominalFNumber: 4.5,
    fStops: [4.5, 5.6, 8, 11, 16, 22],
    maxFNumber: 22,
    blades: 6,
  },
  groups: [
    {
      text: "FRONT",
      fromSurface: "1",
      toSurface: "7",
    },
    {
      text: "REAR",
      fromSurface: "8",
      toSurface: "10",
    },
  ],
  doublets: [
    {
      text: "D1",
      fromSurface: "3",
      toSurface: "5",
    },
    {
      text: "D2",
      fromSurface: "8",
      toSurface: "10",
    },
  ],
  layout: {
    yScFill: 0.42,
  },
} satisfies LensDataV2Input;

export default LENS_DATA;
