import type { LensDataV2Input } from "../../types/lensDataV2.js";
/**
 * Miranda Auto E 50mm f/1.4 correlation: US 3,634,001 A, Example 1.
 * Seven elements / five groups; all spherical. Correlation remains unconfirmed.
 * Uniform scale s=0.5 applied to every length; nd/vd unchanged.
 * Infinity prescription only; the source does not specify focus travel.
 * Stop position inferred at midpoint of D5; the stop radius is derived from the
 * design f-number, f/1.4, not a measured or independently verified diaphragm size.
 * Semi-diameters are modeled clear apertures, not patent dimensions.
 * Published BF*0.5 = 35.53 mm retained. Computed paraxial BFD is 35.545147190 mm;
 * source N5 rounding compatibility is documented, with no prescription change.
 * Named glass curves are spectral proxies; historical melt/supplier unconfirmed.
 */
const LENS_DATA = {
  schema: 2,
  key: "miranda-auto-e-50mm-f14",
  maker: "Miranda",
  name: "MIRANDA AUTO E 50mm f/1.4",
  subtitle: "US 3,634,001 A Example 1 — Kunio Shimada; production match not maker-confirmed",

  catalog: {
    lensMounts: ["miranda-bayonet"],
    imageFormat: "135-full-frame",
    specs: ["7 ELEMENTS / 5 GROUPS", "f ≈ 50.004 mm", "F/1.4", "PATENT 2ω = 45°", "ALL SPHERICAL"],
    elementCount: 7,
    groupCount: 5,
    focalLengthMm: { marketing: 50, design: 50.00366482471798 },
    fNumber: { marketing: 1.4, design: 1.4 },
  },

  source: {
    patentNumber: "US 3,634,001 A",
    example: { label: "Example I", id: "1" },
    patentYear: 1972,
    authors: ["Kunio Shimada"],
    assignees: ["Miranda Camera Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.72342,
      vd: 37.9,
      indexReference: "d",
      focalLengthMm: 74.61028773394432,
      glass: "J-BASF8 (Hikari spectral proxy for patent BaSF8; historical supplier/melt unconfirmed)",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.72342,
      vd: 37.9,
      indexReference: "d",
      focalLengthMm: 31.598925917038454,
      glass: "J-BASF8 (Hikari spectral proxy for patent BaSF8; historical supplier/melt unconfirmed)",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.71736,
      vd: 29.5,
      indexReference: "d",
      focalLengthMm: -19.73265530120962,
      glass: "SF1 (Schott spectral proxy for patent SF1; historical supplier/melt unconfirmed)",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.71736,
      vd: 29.5,
      indexReference: "d",
      focalLengthMm: -19.78943569452949,
      glass: "SF1 (Schott spectral proxy for patent SF1; historical supplier/melt unconfirmed)",
      cemented: "D2",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.734,
      vd: 51.3,
      indexReference: "d",
      focalLengthMm: 29.637283750742895,
      glass: "J-LAK09 (Hikari spectral proxy for patent LaK09; historical supplier/melt unconfirmed)",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.66672,
      vd: 48.3,
      indexReference: "d",
      focalLengthMm: 62.60025305121755,
      glass: "J-BAF11 (Hikari spectral proxy for patent BaF11; historical supplier/melt unconfirmed)",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.66672,
      vd: 48.3,
      indexReference: "d",
      focalLengthMm: 94.95463646111911,
      glass: "J-BAF11 (Hikari spectral proxy for patent BaF11; historical supplier/melt unconfirmed)",
    },
  ],

  // Inferred clear radii checked against US 3,634,001 A, PDF p. 2 (4.865 px/mm at 870 px long side).
  // The stated axial beam sets the minimum cap heights. See the 2026-12-31 audit.
  surfaces: [
    { label: "1", R: 38.975, d: 5.775, sd: 18.6, medium: 1 },
    { label: "2", R: 131.525, d: 0.095, sd: 18.6 },
    { label: "3", R: 26.035, d: 7.89, sd: 16.7, medium: 2 },
    { label: "4", R: -163.565, d: 1.73, sd: 16.7, medium: 3 },
    { label: "5", R: 15.565, d: 7.9175, sd: 12.1 },
    { label: "STO", R: "flat", d: 7.9175 },
    { label: "6", R: -14.97, d: 1.83, sd: 12, medium: 4 },
    { label: "7", R: 288.645, d: 7.59, sd: 15, medium: 5 },
    { label: "8", R: -23.265, d: 0.175, sd: 15.5 },
    { label: "9", R: -108.02, d: 4.755, sd: 16.2, medium: 6 },
    { label: "10", R: -30.635, d: 0.095, sd: 16.2 },
    { label: "11", R: 78.07, d: 3.52, sd: 16, medium: 7 },
    { label: "12", R: -328.775, d: 35.53, sd: 16 },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1000000000000000.0,
    description:
      "Only the patent's infinity prescription is modeled. The production lens focuses to 0.43 m, but the source does not establish its optical focus movement.",
  },

  aperture: { nominalFNumber: 1.4, fStops: [1.4, 2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16 },

  projection: { kind: "rectilinear", fullFieldDeg: 45, maxTraceFieldDeg: 22.5 },

  groups: [
    { text: "FRONT", fromSurface: "1", toSurface: "5" },
    { text: "REAR", fromSurface: "6", toSurface: "12" },
  ],
  doublets: [
    { text: "D1", fromSurface: "3", toSurface: "5" },
    { text: "D2", fromSurface: "6", toSurface: "8" },
  ],

  layout: { yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
