import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Yoshiyuki Shimizu's sole example in JP S54-16855 B2 gives nine radii, eight
 * spacings, five d-line index and Abbe-number pairs, and a back focus of 241.0 mm
 * at infinity. At the stated 800 mm focal length, one length unit is 1 mm.
 * The clear radii come from Figure 1, using the front section for scale.
 * The Seidel coefficients place the design stop 250.0 mm behind surface 6.
 * Its radius follows from f/8. Nikon's sheet identifies a manual iris in the head.
 */
const LENS_DATA = {
  schema: 2,
  key: "nikon-nikkor-800mm-f8-ed",
  maker: "Nikon",
  name: "NIKON NIKKOR 800mm f/8 ED",
  subtitle: "JP S54-16855 B2, sole example — Nippon Kogaku / Shimizu",
  visible: true,
  publishedAt: "2026-12-05T00:00:00Z",
  source: {
    patentNumber: "JP S54-16855 B2",
    patentYear: 1979,
    example: { label: "Sole example", id: null },
    authors: ["Yoshiyuki Shimizu"],
    assignees: ["Nippon Kogaku K.K."],
    sdSource: "figure-measured",
  },
  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    elementCount: 5,
    groupCount: 4,
    focalLengthMm: { marketing: 800, design: 800.27 },
    fNumber: { marketing: 8, design: 8 },
    closeFocusM: { marketing: 20 },
    specs: ["5 ELEMENTS / 4 GROUPS", "ALL SPHERICAL", "1 ED ELEMENT"],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      diagramLabel: "L1",
      type: "Biconvex Positive",
      nd: 1.50032,
      vd: 81.9,
      indexReference: "d",
      focalLengthMm: 363.87,
      glass: "Unmatched (nd 1.50032 / νd 81.9)",
      apd: "inferred",
      apdNote:
        "Nikon specifies ED glass for this head, and L1 has the high Abbe number of the ED front glass in this series.",
      role: "Converges the incoming beam with the lowest dispersion of the five elements.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      diagramLabel: "L2",
      type: "Biconcave Negative",
      nd: 1.61266,
      vd: 44.3,
      indexReference: "d",
      focalLengthMm: -281.46,
      glass: "Unmatched (nd 1.61266 / νd 44.3)",
      role: "Offsets part of the longitudinal colour of the two positive front lenses.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      diagramLabel: "L3",
      type: "Biconvex Positive",
      nd: 1.56965,
      vd: 49.5,
      indexReference: "d",
      focalLengthMm: 446.85,
      glass: "H-BaF2 (CDGM)",
      role: "Converges the beam before the long air space leading to the rear doublet.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      diagramLabel: "L4",
      type: "Plano-Concave Negative",
      nd: 1.51885,
      vd: 59,
      indexReference: "d",
      focalLengthMm: -289.1,
      glass: "Unmatched (nd 1.51885 / νd 59.0)",
      role: "Supplies the negative power of the rear doublet at its concave front face.",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      diagramLabel: "L5",
      type: "Plano-Convex Positive",
      nd: 1.62399,
      vd: 47,
      indexReference: "d",
      focalLengthMm: 374.53,
      glass: "Unmatched (nd 1.62399 / νd 47.0)",
      role: "Partly offsets the divergence of L4 at the convex rear face of the doublet.",
      cemented: "C1",
    },
  ],
  surfaces: [
    { label: "1", R: 305, d: 13, sd: 55, medium: 1 },
    { label: "2", R: -445.2, d: 7.3, sd: 55 },
    { label: "3", R: -391.7, d: 7.5, sd: 52.9, medium: 2 },
    { label: "4", R: 310.3, d: 1.5, sd: 52.9 },
    { label: "5", R: 290, d: 10, sd: 53.2, medium: 3 },
    { label: "6", R: -2056.2, d: 250, sd: 53.2 },
    { label: "STO", R: "flat", d: 185 },
    { label: "7", R: -150, d: 2, sd: 24.1, medium: 4 },
    { label: "8", R: "flat", d: 5, sd: 24.1, medium: 5 },
    { label: "9", R: -233.7, d: 241, sd: 24.1 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 241.000 mm air gap after surface 9 ends within 0.089 mm of paraxial focus.",
  },
  focus: {
    closeFocusM: 1e15,
    description:
      "The patent gives only the infinity spacings. The AU-1 moves the whole head to focus as close as 20 m from the film plane.",
  },
  aperture: {
    nominalFNumber: 8,
    maxFNumber: 64,
    fStops: [8, 11, 16, 22, 32, 45, 64],
    blades: 12,
  },
  groups: [
    { text: "FRONT", fromSurface: "1", toSurface: "6" },
    { text: "REAR", fromSurface: "7", toSurface: "9" },
  ],
  doublets: [{ text: "C1", fromSurface: "7", toSurface: "9" }],
  layout: { yScFill: 0.42 },
} satisfies LensDataV2Input;

export default LENS_DATA;
