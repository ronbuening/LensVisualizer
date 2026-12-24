import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Native mm/d-line source values; production association is construction-based only.
 * Source physical rear plate is traced, not counted among powered lenses.
 * Aperture and rims are inferred; no supplier/melt identity or spectral certification.
 * NOTE ON SEMI-DIAMETERS: no effective diameters are published. Values are estimated from CN118244463A
 * Figure 1 (to scale, 0.108 mm/px at 150 dpi) and floor-checked by real-ray trace at f/1.45 in both focus
 * states. Surfaces 5 and 9 follow the drawn optical extent, with opaque lands to their established outer rims;
 * 8A stays at 10.95 mm, the largest value the default cross-gap limit admits in the 1.79 mm gap 8A-9
 * (the figure draws 11.0).
 * The L5/L6 doublet (surfaces 10, 11) shares 12.6 mm with L7 because the figure draws the two level.
 * Source summary residuals and rounded indices are preserved without optimization; only two air gaps are re-solved.
 * Image plane re-solved for paraxial focus (LENS_DATA_SPEC Image-Plane Consistency): S15 d 25.55 -> 25.292661 mm
 * (offset -0.257339 -> 0); near D11 9.71 -> 9.585506 at D0 = 370 mm; closeFocusM 0.44811 -> 0.4477 m.
 * CN118244463A controls; B grant changes summaries but not surfaces. D0 is first-surface distance.
 */

const LENS_DATA = {
  schema: 2,
  key: "thypoch-simera-50mm-f14",
  maker: "Thypoch",
  name: "THYPOCH SIMERA 50mm f/1.4 ASPH.",
  subtitle: "CN 118244463 A Example 1; construction-based production association",

  catalog: {
    lensMounts: ["leica-m", "nikon-z"],
    imageFormat: "135-full-frame",
    specs: ["8 ELEMENTS / 6 GROUPS", "DESIGN f = 51.76 mm", "DESIGN F/1.45", "2 ASPHERICAL SURFACES / 1 ELEMENT"],
    elementCount: 8,
    groupCount: 6,
    focalLengthMm: { marketing: 50, design: 51.763364556639296 },
    fNumber: { marketing: 1.4, design: 1.45 },
    closeFocusM: { marketing: 0.45 },
  },

  source: {
    patentNumber: "CN 118244463 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 2024,
    authors: ["Kuang Jian", "Ouyang Xia", "Ye Bo", "Li Zenghui", "Liu Xiaojuan"],
    assignees: ["Shenzhen Dongzheng Optical Technology Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.95,
      vd: 32.28,
      indexReference: "d",
      focalLengthMm: 51.90807171944483,
      glass: "Unmatched (native nd=1.95000, vd=32.28; no tight six-vendor coordinate match)",
      diagramLabel: "L1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.5,
      vd: 81.6,
      indexReference: "d",
      focalLengthMm: 47.32078246523686,
      glass: "Unmatched (native nd=1.50000, vd=81.60; no tight six-vendor coordinate match)",
      apdNote:
        "CN118244463A claim 9 and paragraphs 0068-0069 name L2 (νd = 81.6) the target lens and state that it is made of ultra-low-dispersion glass; Thypoch marks the same position ED. The patent prints nd to two decimals and no partial-dispersion data; anomalous partial dispersion is unestablished. No catalog glass or spectral override is assigned.",
      diagramLabel: "L2",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.85,
      vd: 25.15,
      indexReference: "d",
      focalLengthMm: -21.180663465067752,
      glass: "Unmatched (native nd=1.85000, vd=25.15; no tight six-vendor coordinate match)",
      diagramLabel: "L3",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus (2x Asph)",
      nd: 1.77,
      vd: 49.24,
      indexReference: "d",
      focalLengthMm: 140.23685610981545,
      glass: "Unmatched (native nd=1.77000, vd=49.24; no tight six-vendor coordinate match)",
      diagramLabel: "L4",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.6,
      vd: 38.01,
      indexReference: "d",
      focalLengthMm: -22.782419976902794,
      glass: "Unmatched (native nd=1.60000, vd=38.01; no tight six-vendor coordinate match)",
      diagramLabel: "L5",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.88,
      vd: 39.22,
      indexReference: "d",
      focalLengthMm: 19.07378809665932,
      glass: "Unmatched (native nd=1.88000, vd=39.22; no tight six-vendor coordinate match)",
      diagramLabel: "L6",
      cemented: "D2",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconcave Negative",
      nd: 1.65,
      vd: 33.89,
      indexReference: "d",
      focalLengthMm: -50.67654278499593,
      glass: "Unmatched (native nd=1.65000, vd=33.89; no tight six-vendor coordinate match)",
      diagramLabel: "L7",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.88,
      vd: 39.22,
      indexReference: "d",
      focalLengthMm: 44.65940935887174,
      glass: "Unmatched (native nd=1.88000, vd=39.22; no tight six-vendor coordinate match)",
      diagramLabel: "L8",
    },
  ],

  surfaces: [
    { label: "1", R: 34.66, d: 5.31, sd: 18, medium: 1 },
    { label: "2", R: 107.94, d: 0.58, sd: 18 },
    { label: "3", R: 21.12, d: 7.22, sd: 15.4, medium: 2 },
    { label: "4", R: 174.29, d: 2.51, sd: 15.4, medium: 3 },
    { label: "5", R: 16.21, d: 5.86, sd: 11.3, rimExtensionSd: 15.4 },
    { label: "STO", R: "flat", d: 2.46 },
    {
      label: "7A",
      R: -101.2,
      d: 2.58,
      sd: 11,
      medium: 4,
      asphere: { K: 0, A4: -7.31e-06, A6: -5.17e-09, A8: 3.21e-10, A10: 5.91e-13, A12: -1.47e-14, A14: 0, A16: 0 },
    },
    {
      label: "8A",
      R: -52.82,
      d: 1.79,
      sd: 10.95,
      asphere: { K: 0, A4: -3.42e-08, A6: -7.62e-09, A8: 3.35e-10, A10: 4.39e-13, A12: -1.24e-14, A14: 0, A16: 0 },
    },
    { label: "9", R: -23.38, d: 1.19, sd: 11, medium: 5, rimExtensionSd: 12.6 },
    { label: "10", R: 33.54, d: 6.12, sd: 12.6, medium: 6 },
    { label: "11", R: -30.73, sd: 12.6 },
    { label: "12", R: -140.3, d: 1.19, sd: 12.6, medium: 7 },
    { label: "13", R: 43.19, d: 1.04, sd: 12.6 },
    { label: "14", R: 58.41, d: 3.65, sd: 13.5, medium: 8 },
    { label: "15", R: -116.61, d: 25.292661, sd: 13.5 }, // printed 25.55; re-solved for paraxial focus
  ],

  focus: {
    closeFocusM: 0.4477,
    keyframes: [0, 1],
    description:
      "Floating focus: G1 (L1-L6 with the stop) moves 9.195506 mm toward the object while G2 (L7, L8) stays fixed to the image plane, so D11 opens from 0.39 mm at infinity to 9.585506 mm at the patent's near state (object 370 mm in front of the first surface, 0.4477 m from the image plane). The patent prints D11 = 9.71 mm (9.32 mm travel); with its two-decimal indices that row is out of focus, so the back focus and the near D11 are re-solved for paraxial focus. Only these two states are published; intermediate positions are interpolated, not a measured cam law.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 370,
        distanceReference: "first-surface",
        source:
          "CN118244463A Example1 Tables1a/1b PDF7–8: D0=0.37m; printed D11=9.71mm, re-solved to 9.585506mm (and S15 d 25.55 to 25.292661mm) so the row is in paraxial focus at the printed distance.",
      },
    ],
    published: [1],
  },

  gaps: { "11": { label: "D11", values: [[0.39, 9.585506]] } }, // printed 0.39 / 9.71; near row re-solved for paraxial focus

  aperture: { nominalFNumber: 1.45, fStops: [1.45, 2, 2.8, 4, 5.6, 8, 11, 16], maxFNumber: 16, blades: 14 },

  rearPlates: [
    {
      label: "CG",
      thicknessMm: 0.85,
      nd: 1.52,
      vd: 64.2,
      glass: "Unmatched (native nd=1.52000, vd=64.20; no tight six-vendor coordinate match)",
      indexReference: "d",
      gapAfterMm: 0.5,
      source: "CN118244463A Example1 source 16/17; original physical plate retained, no published clear diameter",
      identity: {
        role: "coverGlass",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent lists a separate 0.85 mm protective plate CG, the plate of the maker's other patent. It stands 0.5 mm ahead of the image, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "11" },
    { text: "G2", fromSurface: "12", toSurface: "15" },
  ],
  doublets: [
    { text: "D1", fromSurface: "3", toSurface: "5" },
    { text: "D2", fromSurface: "9", toSurface: "11" },
  ],

  layout: { scFill: 0.72, yScFill: 0.62 },
} satisfies LensDataV2Input;

export default LENS_DATA;
