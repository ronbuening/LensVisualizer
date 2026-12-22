import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri 55mm f/1.4, literature reconstruction: petri @ wiki, "55mm F1.4" table (page last updated 2014-12-09).
 * R, d, glass names, stop split and rear gap exactly as listed; no scaling.
 * nd / vd are the Sumita catalogue values for the listed glass names (d line).
 * Paraxial back focus 37.9713 mm against the listed 37.9738 mm; the listed value is kept.
 * Rims measured on the Petri FA-1 booklet section.
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-55mm-f14-handa-2014",
  maker: "Petri",
  name: "PETRI 55mm f/1.4 (Handa 2014)",
  subtitle: "7/5 design drawn in the Petri FA-1 booklet; table retyped from data supplied by former Petri engineer Yoshiro Handa",

  catalog: {
    specs: ["7 ELEMENTS / 5 GROUPS"],
    elementCount: 7,
    groupCount: 5,
    focalLengthMm: { design: 56.609 },
    fNumber: { design: 1.4 },
  },

  source: {
    sdSource: "figure-measured",
    literature: {
      authors: ["Yoshiro Handa"],
      title: "レンズ計算で見るペトリのレンズ",
      year: 2014,
      publisher: "petri @ ウィキ (AtWiki)",
      locator: "55mm F1.4 table",
      url: "https://w.atwiki.jp/petri/pages/243.html",
    },
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "BASF8 barium dense flint",
      type: "Positive Meniscus",
      nd: 1.72342,
      vd: 38.0,
      indexReference: "d",
      glass: "BASF8 (SUMITA)",
    },
    {
      id: 2,
      name: "L2",
      label: "LAK13 lanthanum crown",
      type: "Plano-Convex",
      nd: 1.6935,
      vd: 53.4,
      indexReference: "d",
      glass: "LAC13 (HOYA)",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "SF2 dense flint",
      type: "Plano-Concave",
      nd: 1.64769,
      vd: 33.9,
      indexReference: "d",
      glass: "SF2 (SCHOTT)",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "SF15 dense flint",
      type: "Biconcave Negative",
      nd: 1.69895,
      vd: 30.0,
      indexReference: "d",
      glass: "SF15 (SUMITA)",
      cemented: "D2",
    },
    {
      id: 5,
      name: "L5",
      label: "LAKN12 lanthanum crown",
      type: "Biconvex Positive",
      nd: 1.7335,
      vd: 51.2,
      indexReference: "d",
      glass: "LAKN12 (SUMITA)",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L6",
      label: "LAKN10 lanthanum crown",
      type: "Positive Meniscus",
      nd: 1.692,
      vd: 50.6,
      indexReference: "d",
      glass: "Unmatched (nd 1.692 / νd 50.6)",
    },
    {
      id: 7,
      name: "L7",
      label: "LAK13 lanthanum crown",
      type: "Biconvex Positive",
      nd: 1.6935,
      vd: 53.4,
      indexReference: "d",
      glass: "LAC13 (HOYA)",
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

  focus: { closeFocusM: 1e15, description: "Infinity only; the published table gives one state." },

  aperture: { nominalFNumber: 1.4, fStops: [1.4, 2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16 },

  groups: [],
  doublets: [
    { text: "D1", fromSurface: "3", toSurface: "5" },
    { text: "D2", fromSurface: "6", toSurface: "8" },
  ],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
