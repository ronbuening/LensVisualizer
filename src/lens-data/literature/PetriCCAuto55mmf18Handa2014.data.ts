import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * The "55mm F1.8" table in レンズ計算で見るペトリのレンズ (petri @ ウィキ, 2014) lists data
 * supplied by former Petri engineer Handa (半田善朗) and edited by the wiki. The table does not
 * identify a version.
 * Its vertices match the revised, 52 mm-filter lens drawn in Petri's FT manual to 0.09 mm rms.
 * The radii, spacings, glass names, iris position and 38.494 mm rear gap are as listed.
 * The Sumita catalogue supplies the d-line indices and Abbe numbers. The listed back focus
 * is 0.033 mm longer than the calculated paraxial value of 38.461 mm.
 * Clear radii follow the FT section, with surfaces 5 and 6 extended beyond the drawn optical
 * edges to pass the nominal f/1.8 axial marginal ray. The extensions stay within the drawn flat
 * edges, which end at 11.2 mm beside surface 5 and, with the small corner bevel left out, at
 * 11.1 mm beside surface 6.
 * The iris radius is calculated for f/1.8.
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto-55mm-f18-handa-2014",
  maker: "Petri",
  name: "PETRI C.C. AUTO 55mm f/1.8 (Handa 2014)",
  subtitle: "Revised 52 mm-filter design drawn in Petri's FT manual",
  visible: true,

  catalog: {
    specs: ["6 ELEMENTS / 4 GROUPS", "ALL SPHERICAL"],
    elementCount: 6,
    groupCount: 4,
    focalLengthMm: { design: 55 },
    fNumber: { design: 1.8 },
  },

  source: {
    literature: {
      authors: ["Yoshiro Handa"],
      title: "レンズ計算で見るペトリのレンズ",
      year: 2014,
      publisher: "petri @ ウィキ",
      locator: "55mm F1.8 table; data from Handa, edited by the wiki",
      url: "https://w.atwiki.jp/petri/pages/243.html",
    },
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      role: "Front positive meniscus, convex toward the object.",
      focalLengthMm: 78.42,
      nd: 1.72342,
      vd: 38.0,
      indexReference: "d",
      glass: "BASF8 (SUMITA)",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      role: "Positive member of the front cemented doublet.",
      focalLengthMm: 28.13,
      nd: 1.70154,
      vd: 41.1,
      indexReference: "d",
      glass: "BASF7 (SUMITA)",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      role: "Negative member of the front doublet, with its steep concave face toward the iris.",
      focalLengthMm: -18.62,
      nd: 1.71736,
      vd: 29.5,
      indexReference: "d",
      glass: "SF1 (SCHOTT)",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      role: "Negative member of the rear doublet, with its steep concave face toward the iris.",
      focalLengthMm: -24.27,
      nd: 1.64769,
      vd: 33.9,
      indexReference: "d",
      glass: "SF2 (SCHOTT)",
      cemented: "C2",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      role: "Positive member of the rear doublet, which has weak net negative power.",
      focalLengthMm: 30.16,
      nd: 1.743,
      vd: 49.2,
      indexReference: "d",
      glass: "LAFN5 (SUMITA)",
      cemented: "C2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      role: "Rear singlet that converges the beam toward the image plane.",
      focalLengthMm: 53.83,
      nd: 1.743,
      vd: 49.2,
      indexReference: "d",
      glass: "LAFN5 (SUMITA)",
    },
  ],

  surfaces: [
    { label: "1", R: 37.55, d: 3.85, sd: 16.2, medium: 1 },
    { label: "2", R: 106.29, d: 0.11, sd: 16.2 },
    { label: "3", R: 23.31, d: 8.2, sd: 14.9, medium: 2 },
    { label: "4", R: -109.9, d: 1.3, sd: 14.9, medium: 3 },
    { label: "5", R: 15.28, d: 6.6, sd: 10.7, rimExtensionSd: 11.2 },
    { label: "STO", R: "flat", d: 6.5 },
    { label: "6", R: -17.42, d: 1.0, sd: 10.1, rimExtensionSd: 11.1, medium: 4 },
    { label: "7", R: 164.9, d: 7.5, sd: 11.1, medium: 5 },
    { label: "8", R: -25.43, d: 0.21, sd: 12.6 },
    { label: "9", R: 280.26, d: 3.57, sd: 13.7, medium: 6 },
    { label: "10", R: -46.4, d: 38.494, sd: 13.7 },
  ],

  sensorStack: {
    source: "none",
    note: "This historical prescription specifies no digital camera or sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1e15,
    description: "Infinity focus only. The published table gives a single set of spacings.",
  },

  aperture: { nominalFNumber: 1.8, fStops: [1.8, 2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "2" },
    { text: "G2", fromSurface: "3", toSurface: "5" },
    { text: "G3", fromSurface: "6", toSurface: "8" },
    { text: "G4", fromSurface: "9", toSurface: "10" },
  ],
  doublets: [
    { text: "C1", fromSurface: "3", toSurface: "5" },
    { text: "C2", fromSurface: "6", toSurface: "8" },
  ],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
