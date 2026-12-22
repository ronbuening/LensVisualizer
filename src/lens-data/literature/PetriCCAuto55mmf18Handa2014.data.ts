import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Petri 55mm f/1.8, literature reconstruction: petri @ wiki, "55mm F1.8" table (page last updated 2014-12-09).
 * R, d, glass names, stop split and rear gap exactly as listed; no scaling.
 * nd / vd are the Sumita catalogue values for the listed glass names (d line).
 * Paraxial back focus 38.4609 mm against the listed 38.494 mm; the listed value is kept.
 * Rims measured on the Petri FT section drawing.
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto-55mm-f18-handa-2014",
  maker: "Petri",
  name: "PETRI C.C. AUTO 55mm f/1.8 (Handa 2014)",
  subtitle: "Revised FT-period 6/4 design; table retyped from data supplied by former Petri engineer Yoshiro Handa",

  catalog: {
    specs: ["6 ELEMENTS / 4 GROUPS"],
    elementCount: 6,
    groupCount: 4,
    focalLengthMm: { design: 55.854 },
    fNumber: { design: 1.8 },
  },

  source: {
    sdSource: "figure-measured",
    literature: {
      authors: ["Yoshiro Handa"],
      title: "レンズ計算で見るペトリのレンズ",
      year: 2014,
      publisher: "petri @ ウィキ (AtWiki)",
      locator: "55mm F1.8 table",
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
      label: "BASF7 barium dense flint",
      type: "Biconvex Positive",
      nd: 1.70154,
      vd: 41.1,
      indexReference: "d",
      glass: "BASF7 (SUMITA)",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "SF1 dense flint",
      type: "Biconcave Negative",
      nd: 1.71736,
      vd: 29.5,
      indexReference: "d",
      glass: "SF1 (SCHOTT)",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "SF2 dense flint",
      type: "Biconcave Negative",
      nd: 1.64769,
      vd: 33.9,
      indexReference: "d",
      glass: "SF2 (SCHOTT)",
      cemented: "D2",
    },
    {
      id: 5,
      name: "L5",
      label: "LAFN5 lanthanum flint",
      type: "Biconvex Positive",
      nd: 1.743,
      vd: 49.2,
      indexReference: "d",
      glass: "Unmatched (nd 1.743 / νd 49.2)",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L6",
      label: "LAFN5 lanthanum flint",
      type: "Biconvex Positive",
      nd: 1.743,
      vd: 49.2,
      indexReference: "d",
      glass: "Unmatched (nd 1.743 / νd 49.2)",
    },
  ],

  surfaces: [
    { label: "1", R: 37.55, d: 3.85, sd: 16.2, medium: 1 },
    { label: "2", R: 106.29, d: 0.11, sd: 16.2 },
    { label: "3", R: 23.31, d: 8.2, sd: 14.9, medium: 2 },
    { label: "4", R: -109.9, d: 1.3, sd: 14.9, medium: 3 },
    { label: "5", R: 15.28, d: 6.6, sd: 10.7 },
    { label: "STO", R: "flat", d: 6.5 },
    { label: "6", R: -17.42, d: 1.0, sd: 10.1, medium: 4 },
    { label: "7", R: 164.9, d: 7.5, sd: 11.1, medium: 5 },
    { label: "8", R: -25.43, d: 0.21, sd: 12.6 },
    { label: "9", R: 280.26, d: 3.57, sd: 13.7, medium: 6 },
    { label: "10", R: -46.4, d: 38.494, sd: 13.7 },
  ],

  focus: { closeFocusM: 1e15, description: "Infinity only; the published table gives one state." },

  aperture: { nominalFNumber: 1.8, fStops: [1.8, 2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16 },

  groups: [],
  doublets: [
    { text: "D1", fromSurface: "3", toSurface: "5" },
    { text: "D2", fromSurface: "6", toSurface: "8" },
  ],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
