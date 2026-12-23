import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — smc Pentax-M★67 400mm F4 ED [IF] — provisional infinity  ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "pentax-m-star67-400f4-ed-if-jps6151117-e2-infinity-private-v1",
  maker: "Pentax",
  name: "smc Pentax-M★67 400mm F4 ED [IF] — provisional infinity",
  subtitle: "JPS6151117A E2 powered-only; inferred iris/rims; finite focus held",
  visible: false,

  catalog: {
    lensMounts: ["pentax-67"],
    imageFormat: "6x7",
    imageCircleMm: 89.6,
    specs: [
      "ExactM★67 400mm f/4 ED[IF], distinct fromM★300",
      "Nine powered singlets; unsigned separate67mm filter/holder omitted, not invented as a tenth optic",
      "Source fullfield12.7deg; model12.8 includes full6x7 corner and rounding control",
      "Signed700x4=2800mm object-to-image near; EFL breathes to343.895mm",
      "Estimated fixed iris beforeG3 and clear radii; no certified retail transmission",
      "SourceL2/L4 partial-dispersion0.812 retained in audit; exact spectral convention/melts unresolved",
      "Infinity-only integration scope: signed 2.8m pose retained separately in diagnostics, not enabled",
      "Estimated iris3mm beforeS13, fixed physical opening calibrated paraxially to f4; no factory stop dimensions",
      "Reference d-line validation; source partial dispersion0.812 unresolved, no factory chromatic/MTF parity claim",
    ],
    elementCount: 9,
    groupCount: 9,
    focalLengthMm: { marketing: 400, design: 400 },
    fNumber: { marketing: 4, design: 4 },
    closeFocusM: { marketing: 2.8 },
  },

  source: {
    patentNumber: "JP S61-51117 A",
    example: { label: "Example 2", id: "2" },
    patentYear: 1986,
    authors: [],
    assignees: ["Asahi Kogaku Kogyo Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "L1",
      type: "Lens element",
      nd: 1.48749,
      vd: 70.1,
      indexReference: "d",
      glass: "Signednd/Vd; exact production supplier/spectrum unspecified",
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
      glass: "Signednd/Vd; exact production supplier/spectrum unspecified",
      diagramLabel: "L2",
    },
    {
      id: 3,
      name: "L3",
      label: "L3",
      type: "Lens element",
      nd: 1.72,
      vd: 50.3,
      indexReference: "d",
      glass: "Signednd/Vd; exact production supplier/spectrum unspecified",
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
      glass: "Signednd/Vd; exact production supplier/spectrum unspecified",
      diagramLabel: "L4",
    },
    {
      id: 5,
      name: "L5",
      label: "L5",
      type: "Lens element",
      nd: 1.58913,
      vd: 60.1,
      indexReference: "d",
      glass: "Signednd/Vd; exact production supplier/spectrum unspecified",
      diagramLabel: "L5",
    },
    {
      id: 6,
      name: "L6",
      label: "L6",
      type: "Lens element",
      nd: 1.68893,
      vd: 31.1,
      indexReference: "d",
      glass: "Signednd/Vd; exact production supplier/spectrum unspecified",
      diagramLabel: "L6",
    },
    {
      id: 7,
      name: "L7",
      label: "L7",
      type: "Lens element",
      nd: 1.7432,
      vd: 49.3,
      indexReference: "d",
      glass: "Signednd/Vd; exact production supplier/spectrum unspecified",
      diagramLabel: "L7",
    },
    {
      id: 8,
      name: "L8",
      label: "L8",
      type: "Lens element",
      nd: 1.56732,
      vd: 42.8,
      indexReference: "d",
      glass: "Signednd/Vd; exact production supplier/spectrum unspecified",
      diagramLabel: "L8",
    },
    {
      id: 9,
      name: "L9",
      label: "L9",
      type: "Lens element",
      nd: 1.6935,
      vd: 50.8,
      indexReference: "d",
      glass: "Signednd/Vd; exact production supplier/spectrum unspecified",
      diagramLabel: "L9",
    },
  ],
  surfaces: [
    { label: "1", R: 206.44, d: 12.28, sd: 55, medium: 1 },
    { label: "2", R: -2132.52, d: 1, sd: 55 },
    { label: "3", R: 113.72, d: 16.04, sd: 52, medium: 2 },
    { label: "4", R: 10529.04, d: 1.84, sd: 52 },
    { label: "5", R: 7472.96, d: 8.32, sd: 47, medium: 3 },
    { label: "6", R: 77.888, d: 2.04, sd: 47 },
    { label: "7", R: 80.424, d: 16.64, sd: 45, medium: 4 },
    { label: "8", R: 1008.88, d: 27.72, sd: 45 },
    { label: "9", R: -519.92, d: 5.6, sd: 38, medium: 5 },
    { label: "10", R: 164.4, d: 15.24, sd: 38 },
    { label: "11", R: 656.4, d: 6.6, sd: 37, medium: 6 },
    { label: "12", R: -656.4, d: 63.48, sd: 37 },
    { label: "STO", R: "flat", d: 3 },
    { label: "13", R: 1117.04, d: 7.12, sd: 31, medium: 7 },
    { label: "14", R: -136.44, d: 26.56, sd: 31 },
    { label: "15", R: -103.652, d: 4.28, sd: 33, medium: 8 },
    { label: "16", R: 103.652, d: 18.36, sd: 33 },
    { label: "17", R: 124.24, d: 6.6, sd: 34, medium: 9 },
    { label: "18", R: 419.72, d: 141.888, sd: 34 },
  ],

  focus: {
    closeFocusM: 1000000000000000,
    description: "Infinity only. Signed finite source poses are preserved separately and held for optical quality and pupil/rim uncertainty.",
  },

  aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  projection: { kind: "rectilinear", fullFieldDeg: 12.8, maxTraceFieldDeg: 6.4 },

  groups: [
    { text: "G1 fixed", fromSurface: "1", toSurface: "8" },
    { text: "G2 internal focus", fromSurface: "9", toSurface: "12" },
    { text: "G3 fixed", fromSurface: "13", toSurface: "18" },
  ],

  layout: { scFill: 0.55, yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
