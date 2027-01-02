// Root-level draft import. generate:metadata rewrites this import after organizing the lens by maker.
import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ZEISS SONNAR T* 35mm f/2 (Sony DSC-RX1 family)
 *
 * Data source: US 2014/0071333 A1, Numerical Example 4 (Sony Corporation; Kanetaka / Uno).
 * Production mapping: strong RX1-family correlation, but Sony does not explicitly identify this patent/example
 * as the production prescription; exact RX1R III formula continuity remains inferential.
 * 8 elements / 7 air-separated physical groups / 4 functional groups, with 5 aspherical surfaces.
 * Focus: PUBLISHED double-floating focus. GR2 and GR3 move independently objectward; the stop travels with GR2;
 * GR1 and GR4 remain fixed. All three published D2/D7/D12 states are preserved.
 *
 * No uniform scale is applied. Marketing 35 mm f/2 and exact design/model quantities remain separate.
 * Rear source planes 17-21 are represented as three rearPlates, preserving the physical plate stack.
 * Source R=0 flats are normalized to R=1e15. Source surfaces 5, 6, 10, 13, and 14 receive A suffixes.
 *
 * STOP NOTE: the patent publishes F-number but no physical iris diameter. The stop radius is derived from
 * the design f-number, published infinity F/2.05. The prior paraxial fixed-stop calculation independently
 * predicted F/2.1039 and F/2.1844 for the published intermediate and shortest states versus F/2.10/F/2.18.
 * Agreement at infinity is calibration, not independent evidence of a published stop diameter.
 *
 * ASPHERE TRANSCRIPTION NOTE (2026-10-27): Table 14, PDF p. 24, surface 10 prints K=-2.5312E+01, restored here
 * as -25.312 from the former -0.25312. All other K/A/B/C/D cells and Table 13 R/d/nd/vd rows match the print.
 * This is a catalog transcription correction, not a patent erratum; the standard (1+K) sag convention applies.
 *
 * SEMI-DIAMETER NOTE: lens SDs are inferred, not patent-published. The original focus-bundle estimates are
 * superseded at surfaces 8/9/10A (12.8 -> 11.7 mm), just below 10A's slope turnover at 11.79091 mm with the
 * printed coefficients; FIG. 13 supports a common square rim on G4-G5. 14A keeps 18.3 mm although its nearly flat
 * profile reverses slope at 14.30 mm: the printed Y = 21.63 mm corner chief ray needs 17.68 mm there, so a cap would
 * clip the source's own field. G7 has a stepped shoulder, so 13A remains 18.3 mm. The on-axis F/2.05 beam passes.
 * Outer-field Rimmer RI remains unavailable from 27.7° (cosine-map-folds, then rays-not-localized at the corner).
 * Other SDs retain their original focus-bundle estimates; G3 remains geometry-limited to 11.6 mm.
 *
 * FOCUS-POSITION NOTE: focusPositions[1]=0.4657219849 is a model coordinate, not a patent-published actuator
 * position. It is derived from closeFocusM=0.30 m and the verified 0.64416113 m paraxial object-to-image conjugate
 * of the published intermediate spacing state. The source spacings themselves are unmodified.
 */

const LENS_DATA = {
  schema: 2,
  key: "zeiss-sonnar-35f2-sony-rx1",
  maker: "Sony",
  name: "SONY ZEISS SONNAR T* 35mm f/2 (Sony DSC-RX1 family)",
  subtitle: "US 2014/0071333 A1, Numerical Example 4 — inferred RX1-family match",

  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "135-full-frame",
    specs: [
      "8 ELEMENTS / 7 GROUPS",
      "4 FUNCTIONAL GROUPS",
      "f ≈ 34.03 mm",
      "F/2.05 DESIGN",
      "2ω = 64.96°",
      "5 ASPHERICAL SURFACES",
    ],
    elementCount: 8,
    groupCount: 7,
    focalLengthMm: { marketing: 35, design: 34.0261939353 },
    fNumber: { marketing: 2, design: 2.05 },
  },

  source: {
    patentNumber: "US 2014/0071333 A1",
    example: { label: "Numerical Example 4", id: "4" },
    patentYear: 2014,
    authors: ["Fumikazu Kanetaka", "Hisashi Uno"],
    assignees: ["Sony Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "G1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.5168,
      vd: 64.2,
      indexReference: "d",
      focalLengthMm: -292.0649978284,
      glass: "517-642 / BSC7 class (supplier unconfirmed)",
      apd: false,
      role: "Fixed front negative meniscus of GR1.",
      diagramLabel: "G1",
    },
    {
      id: 2,
      name: "G2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.8052,
      vd: 25.46,
      indexReference: "d",
      focalLengthMm: -69.7054182935,
      glass: "805-255 / FD60 class (supplier unconfirmed)",
      apd: false,
      role: "Negative element of moving positive functional group GR2.",
      diagramLabel: "G2",
    },
    {
      id: 3,
      name: "G3",
      label: "Element 3",
      type: "Biconvex Positive (2× Asph)",
      nd: 1.882,
      vd: 37.22,
      indexReference: "d",
      focalLengthMm: 23.0930818466,
      glass: "882-372 / M-TAFD307 class (supplier unconfirmed)",
      apd: false,
      role: "Strong aspherical positive element completing moving group GR2.",
      diagramLabel: "G3",
    },
    {
      id: 4,
      name: "G4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.9229,
      vd: 20.88,
      indexReference: "d",
      focalLengthMm: -12.8066352754,
      glass: "923-209 / E-FDS1 class (supplier unconfirmed)",
      apd: false,
      role: "Negative member of the cemented G4-G5 pair in moving group GR3.",
      diagramLabel: "G4",
      cemented: "D1",
    },
    {
      id: 5,
      name: "G5",
      label: "Element 5",
      type: "Biconvex Positive (1× Asph)",
      nd: 1.882,
      vd: 37.22,
      indexReference: "d",
      focalLengthMm: 23.062663096,
      glass: "882-372 / M-TAFD307 class (supplier unconfirmed)",
      apd: false,
      role: "Positive aspherical member cemented to G4 in moving group GR3.",
      diagramLabel: "G5",
      cemented: "D1",
    },
    {
      id: 6,
      name: "G6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 2.001,
      vd: 29.13,
      indexReference: "d",
      focalLengthMm: 23.5586271679,
      glass: "001-291 / TAFD55-W / S-LAH99 class (supplier unconfirmed)",
      apd: false,
      role: "High-index positive rear element of moving functional group GR3.",
      diagramLabel: "G6",
    },
    {
      id: 7,
      name: "G7",
      label: "Element 7",
      type: "Biconcave Negative (2× Asph)",
      nd: 1.5831,
      vd: 59.46,
      indexReference: "d",
      focalLengthMm: -29.4166666431,
      glass: "583-595 / M-BACD12 class (supplier unconfirmed)",
      apd: false,
      role: "Fixed aspherical negative element of the rearmost negative functional group GR4.",
      diagramLabel: "G7",
    },
    {
      id: 8,
      name: "G8",
      label: "Element 8",
      type: "Plano-Convex Positive",
      nd: 1.9037,
      vd: 31.31,
      indexReference: "d",
      focalLengthMm: 103.1780458117,
      glass: "904-313 lanthanum-flint class (TAFD25L / S-LAH95 near match; supplier unconfirmed)",
      apd: false,
      role: "Fixed weak positive element completing GR4 immediately ahead of the rear plate stack.",
      diagramLabel: "G8",
    },
  ],

  surfaces: [
    { label: "1", R: 159.6, d: 1.5, sd: 17.5, medium: 1 },
    { label: "2", R: 77.326, sd: 17.5 },
    { label: "3", R: -69.425, d: 1.0, sd: 13.6, medium: 2 },
    { label: "4", R: 294.9, d: 0.3, sd: 13.6 },
    {
      label: "5A",
      R: 21.781,
      d: 3.58,
      sd: 11.6,
      medium: 3,
      asphere: { K: 0.31491, A4: -2.2869e-6, A6: -2.3122e-9, A8: 5.0257e-10, A10: -4.1528e-12 },
    },
    {
      label: "6A",
      R: -289.804,
      d: 2.5,
      sd: 11.6,
      asphere: { K: 0, A4: 1.1201e-5, A6: -1.2788e-8, A8: 4.7065e-10, A10: -4.6757e-12 },
    },
    { label: "STO", R: "flat" },
    { label: "8", R: -18.224, d: 1.0, sd: 11.7, medium: 4 },
    { label: "9", R: 34.516, d: 4.05, sd: 11.7, medium: 5 },
    {
      label: "10A",
      R: -46.808,
      d: 0.3,
      sd: 11.7,
      // Table 14, surface 10: -2.5312E+01 (catalog exponent transcription corrected).
      asphere: { K: -25.312, A4: -5.1489e-6, A6: 1.8946e-7, A8: -5.4584e-10, A10: 1.6124e-12 },
    },
    { label: "11", R: 192.783, d: 5.65, sd: 15.2, medium: 6 },
    { label: "12", R: -26.475, sd: 15.2 },
    {
      label: "13A",
      R: -17.604,
      d: 1.5,
      sd: 18.3,
      medium: 7,
      asphere: { K: -1.1868, A4: 2.5789e-5, A6: -2.4014e-7, A8: 7.2212e-10, A10: -6.0888e-13 },
    },
    {
      label: "14A",
      R: 690.328,
      d: 0.3,
      sd: 18.3,
      asphere: { K: 0, A4: 2.051e-5, A6: -1.2562e-7, A8: 2.2322e-10, A10: -1.1277e-13 },
    },
    { label: "15", R: 93.242, d: 3.48, sd: 21.5, medium: 8 },
    { label: "16", R: "flat", d: 1.0, sd: 21.5 },
  ],

  focus: {
    closeFocusM: 0.3,
    keyframes: [0, 0.4657219849, 1],
    description:
      "Published double-floating focus: GR2 (with STO) and GR3 move independently objectward while GR1 and GR4 remain fixed; infinity, intermediate, and shortest source states are preserved.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 584.15,
        distanceReference: "first-surface",
        sourceMagnification: "0.06",
        source: "US 2014/0071333 A1, Numerical Example 4 (PDF p. 24): prints “shooting magnification: 0.06” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription: it focuses the state on its image plane, where the paraxial magnification is 0.05879.",
      },
      {
        zoomStation: 0,
        keyframe: 2,
        objectDistanceMm: 239.77,
        distanceReference: "first-surface",
        sourceMagnification: "0.15",
        source: "US 2014/0071333 A1, Numerical Example 4 (PDF p. 24): prints “shooting magnification: 0.15” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription: it focuses the state on its image plane, where the paraxial magnification is 0.14640.",
      },
    ],
    // (moved from publishedStations) Every focus keyframe is a source row.
    published: [1, 2],
  },

  gaps: {
    "2": { label: "D2", values: [[7.33, 6.04, 4.08]] },
    STO: { label: "D7", values: [[7.86, 7.56, 7.11]] },
    "12": { label: "D12", values: [[14.6, 16.19, 18.6]] },
  },

  aperture: { nominalFNumber: 2.05, fStops: [2.05, 2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 9 },

  rearPlates: [
    {
      label: "FL1",
      thicknessMm: 1.43,
      nd: 1.549,
      vd: 64.2,
      glass: "Unmatched (source plate; 1.549 / 64.2; supplier unconfirmed)",
      gapAfterMm: 0.0,
      source: "US 2014/0071333 A1, Example 4, Table 13 source surfaces 17-18",
      identity: {
        role: "opticalFilter",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent arranges a filter FL, of three plates, between the third lens group and the image plane without saying what each plate does. The stack belongs to a fixed-lens camera.",
      },
    },
    {
      label: "FL2",
      thicknessMm: 0.59,
      nd: 1.519,
      vd: 64.2,
      glass: "BK7G18 class (Schott spectral proxy; supplier unconfirmed)",
      gapAfterMm: 0.42,
      source: "US 2014/0071333 A1, Example 4, Table 13 source surfaces 18-20",
      identity: {
        role: "opticalFilter",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent arranges a filter FL, of three plates, between the third lens group and the image plane without saying what each plate does. The stack belongs to a fixed-lens camera.",
      },
    },
    {
      label: "FL3",
      thicknessMm: 0.7,
      nd: 1.5168,
      vd: 64.2,
      glass: "N-BK7 class (Schott spectral proxy; supplier unconfirmed)",
      gapAfterMm: 0.92,
      source: "US 2014/0071333 A1, Example 4, Table 13 source surfaces 20-21 to image plane",
      identity: {
        role: "opticalFilter",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent arranges a filter FL, of three plates, between the third lens group and the image plane without saying what each plate does. The stack belongs to a fixed-lens camera.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 3 },

  groups: [
    { text: "GR1", fromSurface: "1", toSurface: "2" },
    { text: "GR2", fromSurface: "3", toSurface: "6A" },
    { text: "GR3", fromSurface: "8", toSurface: "12" },
    { text: "GR4", fromSurface: "13A", toSurface: "16" },
  ],
  doublets: [{ text: "D1", fromSurface: "8", toSurface: "10A" }],

  layout: { yScFill: 0.55 },
} satisfies LensDataV2Input;

export default LENS_DATA;
