import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Fujifilm GS645S Professional Wide60 — Fujinon 60mm f/4   ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "fujifilm-gs645s-professional-wide60mm-f4",
  maker: "Fujifilm",
  name: "Fujifilm GS645S Professional Wide60 — Fujinon 60mm f/4",
  subtitle: "Provisional US5548447A E6 / Claim 8 representative; 0.6 scale, signed plane, d-line infinity only",
  visible: false,

  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "645",
    imageCircleMm: 70.30113797087498,
    specs: [
      "Seven elements/five groups; original Claim 8 resolves three inconsistent signs in Table VI; two cemented contacts and all signed optical values preserved at scale 0.6.",
      "1994 patent priority postdates the 1984 camera. Period brochure geometry and numbered assignment support a provisional representative, not exact factory glass or prescription identity.",
      "Signed 37.344mm image plane retained; calculated d-line EFL60.029632mm and BFL37.368817mm, residual +24.817micron. No image-plane or glass fitting.",
      "Native56x42.5mm frame; source Figure12 labels30.4deg half-field while table/claim header prints68.8deg full. Full native corner tracing also checked at30.534deg.",
      "Unsigned iris split estimated halfway in D8, stop radius5.564701mm for paraxialf/4. Conservative geometry-derived rims, circular iris; not measured factory clear apertures or illumination.",
      "Original Figure12 review supports d-line curve shapes with retained marginal LSA discrepancy about0.072mm native; graph wavelength/pupil conventions unspecified. No exact source-curve or production MTF equality.",
      "Reference d-line infinity qualification only. No supplier/melt, calibrated photopic performance, generic sensor stack, finite cam or extrapolation to OEM1m.",
      "Smaller simulated apertures are comparative settings; no assertion of retail minimum aperture or blade geometry.",
    ],
    elementCount: 7,
    groupCount: 5,
    focalLengthMm: { marketing: 60, design: 60 },
    fNumber: { marketing: 4, design: 4 },
  },

  source: {
    patentNumber: "US 5,548,447 A",
    example: { label: "Example 6", id: "6" },
    patentYear: 1996,
    authors: ["Nobuaki Toyama"],
    assignees: ["Fuji Photo Optical Co., Ltd."],
    sdSource: "heuristic",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "L1",
      type: "Spherical lens",
      nd: 1.6968,
      vd: 55.6,
      indexReference: "d",
      glass: "Signed Nd/Vd only; supplier, melt and partial dispersion unproved",
    },
    {
      id: 2,
      name: "L2",
      label: "L2",
      type: "Spherical lens",
      nd: 1.69895,
      vd: 30,
      indexReference: "d",
      glass: "Signed Nd/Vd only; supplier, melt and partial dispersion unproved",
    },
    {
      id: 3,
      name: "L3",
      label: "L3",
      type: "Spherical lens",
      nd: 1.54072,
      vd: 47.2,
      indexReference: "d",
      glass: "Signed Nd/Vd only; supplier, melt and partial dispersion unproved",
    },
    {
      id: 4,
      name: "L4",
      label: "L4",
      type: "Spherical lens",
      nd: 1.62606,
      vd: 39.1,
      indexReference: "d",
      glass: "Signed Nd/Vd only; supplier, melt and partial dispersion unproved",
    },
    {
      id: 5,
      name: "L5",
      label: "L5",
      type: "Spherical lens",
      nd: 1.6228,
      vd: 56.9,
      indexReference: "d",
      glass: "Signed Nd/Vd only; supplier, melt and partial dispersion unproved",
    },
    {
      id: 6,
      name: "L6",
      label: "L6",
      type: "Spherical lens",
      nd: 1.58144,
      vd: 40.8,
      indexReference: "d",
      glass: "Signed Nd/Vd only; supplier, melt and partial dispersion unproved",
    },
    {
      id: 7,
      name: "L7",
      label: "L7",
      type: "Spherical lens",
      nd: 1.67003,
      vd: 47.2,
      indexReference: "d",
      glass: "Signed Nd/Vd only; supplier, melt and partial dispersion unproved",
    },
  ],
  surfaces: [
    { label: "1", R: 15.8592, d: 5.724, sd: 11.93, medium: 1 },
    { label: "2", R: -276.6486, d: 0.708, sd: 11.93, medium: 2 },
    { label: "3", R: 25.0236, d: 1.374, sd: 11.93 },
    { label: "4", R: -59.8152, d: 0.744, sd: 6.56, medium: 3 },
    { label: "5", R: 16.353, d: 1.242, sd: 6.56 },
    { label: "6", R: 24.7746, d: 2.706, sd: 9.08, medium: 4 },
    { label: "7", R: -44.9634, d: 3.24, sd: 9.08 },
    { label: "STO", R: "flat", d: 3.24 },
    { label: "8", R: -34.8228, d: 2.322, sd: 12.18, medium: 5 },
    { label: "9", R: -18.8268, d: 1.476, sd: 12.18 },
    { label: "10", R: -13.6056, d: 1.176, sd: 9.58, medium: 6 },
    { label: "11", R: 948.5004, d: 4.482, sd: 9.58, medium: 7 },
    { label: "12", R: -28.332, d: 37.344, sd: 9.58 },
  ],

  focus: { closeFocusM: 1, description: "Infinity only; OEM1m contextual, no signed finite gaps or motion law" },

  aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  projection: { kind: "rectilinear", fullFieldDeg: 60.8, maxTraceFieldDeg: 30.4 },

  sensorStack: { source: "unresolved", note: "Film lens, no source plate and no generic digital stack added", profile: null },

  layout: { scFill: 0.6, yScFill: 0.4 },
} satisfies LensDataV2Input;

export default LENS_DATA;
