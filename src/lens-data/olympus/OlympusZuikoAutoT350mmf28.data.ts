import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — OLYMPUS ZUIKO AUTO-T 350mm f/2.8 ED-IF                   ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "olympus-om-350mm-f28-jps5814810a-e3-private",
  maker: "Olympus",
  name: "OLYMPUS ZUIKO AUTO-T 350mm f/2.8 ED-IF",
  subtitle: "JPS5814810A Example3; provisional infinity powered optics; unsigned rear filter omitted",
  visible: false,

  catalog: {
    lensMounts: ["olympus-om"],
    imageFormat: "135-full-frame",
    specs: [
      "8 powered elements / 6 groups; retail9/7 includes rear filter not prescribed",
      "Calculated EFL350.233mm; iris/caps estimated",
      "Infinity only; no inferred retail finite cam",
      "No unsigned plate dimensions invented",
    ],
    elementCount: 8,
    groupCount: 6,
    focalLengthMm: { marketing: 350, design: 350 },
    fNumber: { marketing: 2.8, design: 2.8 },
  },

  source: {
    patentNumber: "JP S58-14810 A",
    example: { label: "Example 3", id: "3" },
    patentYear: 1983,
    authors: [],
    assignees: ["Olympus Optical Co., Ltd."],
    sdSource: "heuristic",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Source glass 1",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.6,
      glass: "Unidentified source glass; nd/Vd retained",
    },
    {
      id: 2,
      name: "L2",
      label: "Source glass 2",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.6,
      glass: "Unidentified source glass; nd/Vd retained",
    },
    {
      id: 3,
      name: "L3",
      label: "Source glass 3",
      type: "Biconcave Negative",
      nd: 1.68893,
      vd: 31.1,
      glass: "Unidentified source glass; nd/Vd retained",
    },
    {
      id: 4,
      name: "L4",
      label: "Source glass 4",
      type: "Meniscus Negative",
      nd: 1.72151,
      vd: 29.2,
      glass: "Unidentified source glass; nd/Vd retained",
    },
    {
      id: 5,
      name: "L5",
      label: "Source glass 5",
      type: "Meniscus Positive",
      nd: 1.55963,
      vd: 61.2,
      glass: "Unidentified source glass; nd/Vd retained",
    },
    {
      id: 6,
      name: "L6",
      label: "Source glass 6",
      type: "Plano-Concave Negative",
      nd: 1.55963,
      vd: 61.2,
      glass: "Unidentified source glass; nd/Vd retained",
    },
    {
      id: 7,
      name: "L7",
      label: "Source glass 7",
      type: "Meniscus Negative",
      nd: 1.68893,
      vd: 31.1,
      glass: "Unidentified source glass; nd/Vd retained",
    },
    {
      id: 8,
      name: "L8",
      label: "Source glass 8",
      type: "Biconvex Positive",
      nd: 1.691,
      vd: 54.8,
      glass: "Unidentified source glass; nd/Vd retained",
    },
  ],
  surfaces: [
    { label: "1", R: 198.877, d: 17.503500000000003, sd: 63, medium: 1 },
    { label: "2", R: -557.6935000000001, d: 1.2355, sd: 63 },
    { label: "3", R: 145.0575, d: 18.5325, sd: 59, medium: 2 },
    { label: "4", R: -672.5319999999999, d: 4.0145, sd: 59 },
    { label: "5", R: -467.166, d: 8.2355, sd: 56, medium: 3 },
    { label: "6", R: 346.563, d: 73.98649999999999, sd: 56 },
    { label: "7", R: -340.97, d: 7.2065, sd: 31.5, medium: 4 },
    { label: "8", R: -94.7065, d: 4.1195, sd: 31.5, medium: 5 },
    { label: "9", R: 241.262, d: 3.60325, sd: 31.5 },
    { label: "STO", R: "flat", d: 3.60325 },
    { label: "10", R: "flat", d: 4.1195, sd: 28.25, medium: 6 },
    { label: "11", R: 90.9195, d: 22.743000000000002, sd: 28.25 },
    { label: "12", R: 327.4705, d: 4.1195, sd: 30.5, medium: 7 },
    { label: "13", R: 101.1045, d: 8.2355, sd: 30.5, medium: 8 },
    { label: "14", R: -189.091, sd: 30.5 },
  ],

  focus: {
    closeFocusM: 3,
    description: "INFINITY ONLY. Signed finite spacing table retained in audit, not instantiated as a retail focus cam; mandatory retail rear filter dimensions and production iris unverified.",
  },
  gaps: {
    "14": {
      label: "Calculated infinity BF; omitted unsigned rear filter",
      values: [[148.1420665557123, 148.1420665557123]],
    },
  },

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  layout: { yScFill: 0.72 },
} satisfies LensDataV2Input;

export default LENS_DATA;
