import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Petri C.C. Auto 21mm f/4 — factory reference             ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-cc-auto21-f4-factory1973",
  maker: "Petri",
  name: "Petri C.C. Auto 21mm f/4 — factory reference",
  subtitle: "1973 production-associated original internal sheet img205, left table; native d-line infinity",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2666,
    specs: [
      "Original Petri factory prescription with9elements/6groups and three signed cemented contacts",
      "Signed effective clear diameters preserved; physical glass diameters recorded separately, not substituted as clear openings",
      "Literal56.69mm thickness sum retained; archival55.69mm track legend is not an optical correction",
      "Inferred iris1.5mm afterL6,1.8mm beforeL7; source has no signed iris radius or position row",
      "Nominal supplied Sumita d-line indices reproduce factory f21.60/BF37.099 without fitting",
      "Native d-line infinity only; no finite motion, generic camera stack, historical melt or broadband parity claim",
      "Exact spherical cap clearance verified positive; smallest staged gap-sag allowance0.919 preserves every signed aperture",
      "Inferred physical iris calibrated to real source f4 pupil; signed S12clear8.5mm limits actual admitted axial opening to f4.0399 without cap enlargement",
    ],
    elementCount: 9,
    groupCount: 6,
    focalLengthMm: { marketing: 21, design: 21.6 },
    fNumber: { marketing: 4, design: 4.0399010988363475 },
  },

  source: { sdSource: "source-table", issuer: "Petri Camera Co." },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Factory glass 1",
      type: "Factory named spherical glass",
      nd: 1.63854,
      vd: 55.5,
      indexReference: "d",
      glass: "SK18 — supplied Sumita nominal d-line, historic melt unknown",
      cemented: "C1",
    },
    {
      id: 2,
      name: "L2",
      label: "Factory glass 2",
      type: "Factory named spherical glass",
      nd: 1.68893,
      vd: 31.2,
      indexReference: "d",
      glass: "SF8 — supplied Sumita nominal d-line, historic melt unknown",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Factory glass 3",
      type: "Factory named spherical glass",
      nd: 1.63854,
      vd: 55.5,
      indexReference: "d",
      glass: "SK18 — supplied Sumita nominal d-line, historic melt unknown",
    },
    {
      id: 4,
      name: "L4",
      label: "Factory glass 4",
      type: "Factory named spherical glass",
      nd: 1.63854,
      vd: 55.5,
      indexReference: "d",
      glass: "SK18 — supplied Sumita nominal d-line, historic melt unknown",
    },
    {
      id: 5,
      name: "L5",
      label: "Factory glass 5",
      type: "Factory named spherical glass",
      nd: 1.63854,
      vd: 55.5,
      indexReference: "d",
      glass: "SK18 — supplied Sumita nominal d-line, historic melt unknown",
      cemented: "C2",
    },
    {
      id: 6,
      name: "L6",
      label: "Factory glass 6",
      type: "Factory named spherical glass",
      nd: 1.69895,
      vd: 30,
      indexReference: "d",
      glass: "SF15 — supplied Sumita nominal d-line, historic melt unknown",
      cemented: "C2",
    },
    {
      id: 7,
      name: "L7",
      label: "Factory glass 7",
      type: "Factory named spherical glass",
      nd: 1.71736,
      vd: 29.5,
      indexReference: "d",
      glass: "SF1 — supplied Sumita nominal d-line, historic melt unknown",
      cemented: "C3",
    },
    {
      id: 8,
      name: "L8",
      label: "Factory glass 8",
      type: "Factory named spherical glass",
      nd: 1.6228,
      vd: 56.9,
      indexReference: "d",
      glass: "SK10 — supplied Sumita nominal d-line, historic melt unknown",
      cemented: "C3",
    },
    {
      id: 9,
      name: "L9",
      label: "Factory glass 9",
      type: "Factory named spherical glass",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      glass: "BK7 — supplied Sumita nominal d-line, historic melt unknown",
    },
  ],
  surfaces: [
    { label: "S1", R: 52.69, d: 11, sd: 29.25, medium: 1 },
    { label: "S2", R: "flat", d: 1.5, sd: 28, medium: 2 },
    { label: "S3", R: 160.5, d: 0.1, sd: 25.5 },
    { label: "S4", R: 25.57, d: 2, sd: 16, medium: 3 },
    { label: "S5", R: 14.03, d: 5, sd: 11.75 },
    { label: "S6", R: 39.92, d: 1.5, sd: 11.75, medium: 4 },
    { label: "S7", R: 10.12, d: 6.9, sd: 8.25 },
    { label: "S8", R: 43.732, d: 5, sd: 7, medium: 5 },
    { label: "S9", R: 14.6, d: 7.9, sd: 5.5, medium: 6 },
    { label: "S10", R: -50.76, d: 1.5, sd: 4.1 },
    { label: "STO", R: "flat", d: 1.8 },
    { label: "S11", R: -49.15, d: 1.5, sd: 4.25, medium: 7 },
    { label: "S12", R: 10.11, d: 7.27, sd: 4.25, medium: 8 },
    { label: "S13", R: -20.54, d: 0.6, sd: 6.4 },
    { label: "S14", R: -155.8, d: 3.12, sd: 7.3, medium: 9 },
    { label: "S15", R: -20.737, d: 37.099, sd: 7.9 },
  ],

  focus: { closeFocusM: 1000000000, description: "Factory infinity reference only; no finite prescription supplied." },
  gaps: {},

  aperture: {
    nominalFNumber: 3.920524441222647,
    fStops: [3.920524441222647, 5.4887342177117056, 7.841048882445294, 10.78144221336228, 15.682097764890589],
    maxFNumber: 15.682097764890589,
  },

  projection: { kind: "rectilinear" },

  sensorStack: { source: "unresolved", note: "No signed camera plate; no generic stack added", profile: null },

  layout: { scFill: 0.6, yScFill: 0.5 },
  checks: { gapSagFrac: 0.919 },
} satisfies LensDataV2Input;

export default LENS_DATA;
