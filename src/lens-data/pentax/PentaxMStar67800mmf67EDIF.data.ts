import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — smc Pentax-M★67 800mm F6.7 ED [IF] — provisional         ║
 * ║ infinity                                                             ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "pentax-m-star67-800f67-ed-if-jps5988715-e1-private-infinity-v1",
  maker: "Pentax",
  name: "smc Pentax-M★67 800mm F6.7 ED [IF] — provisional infinity",
  subtitle: "JPS5988715A E1 powered optics; source iris position, derived image plane, estimated rims",
  visible: false,

  catalog: {
    lensMounts: ["pentax-67"],
    imageFormat: "6x7",
    imageCircleMm: 89.6,
    specs: [
      "Nine powered elements/eight groups; L7/L8 contact atS14; exact production prescription not independently proven",
      "Infinity-only; source fullfield6.2deg, maker6.4deg, model6.4deg full-format control",
      "Signed iris2.4mm imageward ofS12; diameter derived paraxially forf6.7; caps estimated from patentFig1 and PF128 mechanical clue",
      "Derived optical back206.912233mm, no signedBF; mount register84.95mm remains distinct",
      "Unsigned rear67mm filter and optional frontPF128 omitted; no invented plate",
      "Manufacturer IF/breathing; finite8m pose is only an inferred diagnostic, disabled",
    ],
    elementCount: 9,
    groupCount: 8,
    focalLengthMm: { marketing: 800, design: 800 },
    fNumber: { marketing: 6.7, design: 6.7 },
    closeFocusM: { marketing: 8 },
  },

  source: {
    patentNumber: "JP S59-88715 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 1984,
    authors: [],
    assignees: ["Asahi Kogaku Kogyo Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "L1",
      type: "Lens element",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      glass: "Source d-line index/Abbe; production melt and complete dispersion unverified",
      diagramLabel: "L1",
    },
    {
      id: 2,
      name: "L2",
      label: "L2",
      type: "Lens element",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      glass: "Source d-line index/Abbe; production melt and complete dispersion unverified",
      diagramLabel: "L2",
    },
    {
      id: 3,
      name: "L3",
      label: "L3",
      type: "Lens element",
      nd: 1.7432,
      vd: 49.3,
      indexReference: "d",
      glass: "Source d-line index/Abbe; production melt and complete dispersion unverified",
      diagramLabel: "L3",
    },
    {
      id: 4,
      name: "L4",
      label: "L4",
      type: "Lens element",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      glass: "Source d-line index/Abbe; production melt and complete dispersion unverified",
      diagramLabel: "L4",
    },
    {
      id: 5,
      name: "L5",
      label: "L5",
      type: "Lens element",
      nd: 1.68893,
      vd: 31.1,
      indexReference: "d",
      glass: "Source d-line index/Abbe; production melt and complete dispersion unverified",
      diagramLabel: "L5",
    },
    {
      id: 6,
      name: "L6",
      label: "L6",
      type: "Lens element",
      nd: 1.54072,
      vd: 47.2,
      indexReference: "d",
      glass: "Source d-line index/Abbe; production melt and complete dispersion unverified",
      diagramLabel: "L6",
    },
    {
      id: 7,
      name: "L7",
      label: "L7",
      type: "Lens element",
      nd: 1.691,
      vd: 54.8,
      indexReference: "d",
      glass: "Source d-line index/Abbe; production melt and complete dispersion unverified",
      diagramLabel: "L7",
    },
    {
      id: 8,
      name: "L8",
      label: "L8",
      type: "Lens element",
      nd: 1.58144,
      vd: 40.7,
      indexReference: "d",
      glass: "Source d-line index/Abbe; production melt and complete dispersion unverified",
      diagramLabel: "L8",
    },
    {
      id: 9,
      name: "L9",
      label: "L9",
      type: "Lens element",
      nd: 1.72,
      vd: 42,
      indexReference: "d",
      glass: "Source d-line index/Abbe; production melt and complete dispersion unverified",
      diagramLabel: "L9",
    },
  ],
  surfaces: [
    { label: "1", R: 496.336, d: 7.784, sd: 64, medium: 1 },
    { label: "2", R: 201.776, d: 3.928, sd: 64 },
    { label: "3", R: 206.888, d: 21.384, sd: 64, medium: 2 },
    { label: "4", R: -250.68, d: 4.928, sd: 64 },
    { label: "5", R: -246.008, d: 7.808, sd: 64, medium: 3 },
    { label: "6", R: 2100.408, d: 1, sd: 64 },
    { label: "7", R: 282.248, d: 12.832, sd: 64, medium: 4 },
    { label: "8", R: -1123.536, d: 231.488, sd: 64 },
    { label: "9", R: -253.88, d: 7, sd: 40, medium: 5 },
    { label: "10", R: -537.464, d: 0.8, sd: 40 },
    { label: "11", R: 859.312, d: 8, sd: 40, medium: 6 },
    { label: "12", R: -370.072, d: 2.4, sd: 40 },
    { label: "STO", R: "flat", d: 3.544 },
    { label: "13", R: 575.616, d: 6, sd: 38.5, medium: 7 },
    { label: "14", R: 83.344, d: 13, sd: 38.5, medium: 8 },
    { label: "15", R: -586, d: 101, sd: 38.5 },
    { label: "16", R: -650.128, d: 3.96, sd: 24.5, medium: 9 },
    { label: "17", R: 186.76, d: 206.91223304130932, sd: 24.5 },
  ],

  focus: {
    closeFocusM: 1000000000000000,
    description: "Infinity only. Source has no signed finite pose; manufacturer8m IF does not establish iris motion or exact cam.",
  },

  aperture: { nominalFNumber: 6.7, fStops: [6.7, 8, 11, 16, 22, 32, 45], maxFNumber: 45 },

  projection: { kind: "rectilinear", fullFieldDeg: 6.4, maxTraceFieldDeg: 3.2 },

  groups: [
    { text: "G1 fixed", fromSurface: "1", toSurface: "8" },
    { text: "G2 IF, infinity pose", fromSurface: "9", toSurface: "12" },
    { text: "G3 fixed", fromSurface: "13", toSurface: "17" },
  ],

  layout: { scFill: 0.55, yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
