import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * The "55mm F1.4" table in レンズ計算で見るペトリのレンズ (petri @ ウィキ, 9 December 2014).
 * The editor transcribed data supplied by former Petri engineer Yoshiro Handa (半田善朗).
 * Radii, spacings, glass names, stop position and back focus follow the table in millimetres.
 * The Sumita catalogue supplies the d-line indices and Abbe numbers for the listed glasses.
 * Clear radii come from the Petri FA-1 booklet section, whose vertices agree to 0.11 mm RMS
 * (0.24 mm maximum). The production version remains uncertain.
 * The iris radius is calculated for f/1.4, and the model adds the f-stop list.
 * The image plane uses the listed 37.9738 mm back focus (37.9713 mm paraxial).
 */
const LENS_DATA = {
  schema: 2,
  key: "petri-55mm-f14-handa-2014",
  maker: "Petri",
  name: "PETRI 55mm f/1.4 (Handa 2014)",
  subtitle: "Seven-element double-Gauss design matching the Petri FA-1 booklet section",
  visible: true,

  catalog: {
    specs: ["7 ELEMENTS / 5 GROUPS", "ALL SPHERICAL"],
    elementCount: 7,
    groupCount: 5,
    focalLengthMm: { design: 55 },
    fNumber: { design: 1.4 },
  },

  source: {
    sdSource: "figure-measured",
    literature: {
      authors: ["Yoshiro Handa"],
      title: "レンズ計算で見るペトリのレンズ",
      year: 2014,
      publisher: "petri @ ウィキ",
      locator: "55mm F1.4 table; data from Handa, edited by the wiki",
      url: "https://w.atwiki.jp/petri/pages/243.html",
    },
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.72342,
      vd: 38.0,
      indexReference: "d",
      focalLengthMm: 90.29,
      glass: "BASF8 (SUMITA)",
      role: "Positive front meniscus that begins converging the incoming beam.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Plano-Convex Positive",
      nd: 1.6935,
      vd: 53.4,
      indexReference: "d",
      focalLengthMm: 40.49,
      glass: "LAK13 (SUMITA)",
      role: "Positive crown of the front doublet, joined to L3 at a plane interface.",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Plano-Concave Negative",
      nd: 1.64769,
      vd: 33.9,
      indexReference: "d",
      focalLengthMm: -25.6,
      glass: "SF2 (SCHOTT)",
      role: "Negative flint of the front doublet, with its concave face toward the stop.",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.69895,
      vd: 30.0,
      indexReference: "d",
      focalLengthMm: -23.79,
      glass: "SF15 (SUMITA)",
      role: "Negative flint of the rear doublet, with its steeper face toward the stop.",
      cemented: "C2",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.7335,
      vd: 51.2,
      indexReference: "d",
      focalLengthMm: 36.92,
      glass: "LAKN12 (SUMITA)",
      role: "Positive crown of the rear doublet, with most of its power at the rear face.",
      cemented: "C2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.692,
      vd: 50.6,
      indexReference: "d",
      focalLengthMm: 64.26,
      glass: "LAKN10 (SUMITA)",
      role: "Positive meniscus that adds convergence behind the rear doublet.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.6935,
      vd: 53.4,
      indexReference: "d",
      focalLengthMm: 117.17,
      glass: "LAK13 (SUMITA)",
      role: "Weak positive rear singlet, with a nearly flat exit face.",
    },
  ],

  surfaces: [
    { label: "1", R: 43.38, d: 6.71, sd: 20.5, medium: 1 },
    { label: "2", R: 120.78, d: 0.1, sd: 20.5 },
    { label: "3", R: 28.08, d: 9.5, sd: 18.6, medium: 2 },
    { label: "4", R: "flat", d: 1.75, sd: 18.6, medium: 3 },
    { label: "5", R: 16.58, d: 9.76, sd: 13.3 },
    { label: "STO", R: "flat", d: 8.0 },
    { label: "6", R: -17.67, d: 2.27, sd: 12.8, medium: 4 },
    { label: "7", R: 296.06, d: 9.31, sd: 16.1, medium: 5 },
    { label: "8", R: -29.41, d: 0.2, sd: 16.1 },
    { label: "9", R: -191.4, d: 4.95, sd: 16.7, medium: 6 },
    { label: "10", R: -36.464, d: 0.1, sd: 16.7 },
    { label: "11", R: 98.182, d: 3.54, sd: 18.0, medium: 7 },
    { label: "12", R: -464.4, d: 37.9738, sd: 18.0 },
  ],

  sensorStack: {
    source: "none",
    note: "This historical prescription specifies no digital camera or sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1e15,
    description: "Infinity only. The published table gives one set of spacings.",
  },

  aperture: { nominalFNumber: 1.4, fStops: [1.4, 2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "2" },
    { text: "G2", fromSurface: "3", toSurface: "5" },
    { text: "G3", fromSurface: "6", toSurface: "8" },
    { text: "G4", fromSurface: "9", toSurface: "10" },
    { text: "G5", fromSurface: "11", toSurface: "12" },
  ],
  doublets: [
    { text: "C1", fromSurface: "3", toSurface: "5" },
    { text: "C2", fromSurface: "6", toSurface: "8" },
  ],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
