import type { LensDataV2Input } from "../../types/lensDataV2.js";

// Canon EF-M 32mm f/1.4 STM
// Source: JP2018180366A, Numerical Data 1 / Example 1 (Canon Inc.).
// Patent design values: f = 32.34 mm, Fno = 1.45, 2ω = 45.8°.
// No production scaling is applied. The prescription is transcribed in patent millimeters.
// The patent's plane-parallel GB block (surfaces 24-25: 1.75 mm, nd 1.54400, vd 60.0; no catalog
// match, Abbe dispersion) and the 1.55 mm air gap to the image are modeled in `rearPlates`
// (traced, not drawn). Surface 23 keeps the patent's 8.52 mm gap to GB; the air-equivalent
// back focus is 8.52 + 1.75 / 1.54400 + 1.55 = 11.2034 mm (patent BF 11.20).
// Surface 20 is aspherical and is labeled 20A here. The only variable focus gap is d20.
// Semi-diameters are inferred clear apertures, not patent-published values. They were constrained
// by paraxial marginal/chief ray behavior, element edge thickness, front/rear element SD ratios,
// and signed cross-gap sag clearance.

const LENS_DATA = {
  schema: 2,
  key: "canon-ef-m-32mm-f14-stm",
  maker: "Canon",
  name: "CANON EF-M 32mm f/1.4 STM",
  subtitle: "JP2018180366A Numerical Data 1 — Canon Inc.",

  catalog: {
    lensMounts: ["canon-ef-m"],
    imageFormat: "aps-c",
    specs: [
      "14 elements / 8 groups",
      "f = 32.34 mm design",
      "F/1.45 design; f/1.4 marketed",
      "2ω = 45.8°",
      "1 aspherical surface",
    ],
    elementCount: 14,
    groupCount: 8,
    focalLengthMm: { marketing: 32, design: 32.3513 },
    fNumber: { marketing: 1.4, design: 1.45 },
    closeFocusM: { marketing: 0.23 },
  },

  source: {
    patentNumber: "JP 2018-180366 A",
    example: { label: "Numerical Data 1", id: "1" },
    patentYear: 2018,
    authors: ["Kenji Shinohara"],
    assignees: ["Canon Inc."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Front negative",
      type: "Biconcave Negative",
      nd: 1.6134,
      vd: 44.3,
      focalLengthMm: -33.43,
      glass: "S-NBM51 (OHARA, 613443)",
      role: "Front flare and field-angle control before the high-index collector stack.",
    },
    {
      id: 2,
      name: "L2",
      label: "Front collector, positive member",
      type: "Biconvex Positive",
      nd: 1.91082,
      vd: 35.3,
      focalLengthMm: 21.88,
      glass: "TAFD35L (HOYA, 911353)",
      role: "Very-high-index positive collector in the first cemented doublet.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Front collector, negative member",
      type: "Negative Meniscus",
      nd: 1.85478,
      vd: 24.8,
      focalLengthMm: -39.96,
      glass: "S-NBH56 (OHARA, 855248)",
      role: "Dense high-dispersion negative partner for front achromatization.",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "High-index positive singlet",
      type: "Biconvex Positive",
      nd: 1.91082,
      vd: 35.3,
      focalLengthMm: 28.55,
      glass: "TAFD35L (HOYA, 911353)",
      role: "Front positive power using the same very-high-index class as L2.",
    },
    {
      id: 5,
      name: "L5",
      label: "LF positive member",
      type: "Biconvex Positive",
      nd: 1.59282,
      vd: 68.6,
      focalLengthMm: 34.17,
      glass: "FCD515 (HOYA catalog-equivalent; 593686, production supplier unspecified)",
      apd: "patent",
      apdNote: "Patent-listed θgF = 0.5441; ΔPgF ≈ +0.0157 against the project normal line.",
      role: "Low-dispersion positive member immediately in front of the stop.",
      cemented: "LF",
      dPgF: 0.0157,
    },
    {
      id: 6,
      name: "L6",
      label: "LF negative member",
      type: "Biconcave Negative",
      nd: 1.738,
      vd: 32.3,
      focalLengthMm: -19.23,
      glass: "S-NBH53/S-NBH53V class (OHARA, 738323)",
      apd: "patent",
      apdNote: "Patent-listed θgF = 0.5899; ΔPgF ≈ +0.0004 against the project normal line.",
      role: "High-dispersion negative member of the stop-front chromatic-correction doublet.",
      cemented: "LF",
      dPgF: 0.0004,
    },
    {
      id: 7,
      name: "L7",
      label: "LR positive member",
      type: "Positive Meniscus",
      nd: 1.76385,
      vd: 48.5,
      focalLengthMm: 42.69,
      glass: "S-LAH96 (OHARA, 764485)",
      apd: "patent",
      apdNote: "Patent-listed θgF = 0.5589; ΔPgF ≈ -0.0033 against the project normal line.",
      role: "Positive member of the stop-rear LR doublet, satisfying the patent's partial-dispersion condition.",
      cemented: "LR",
      dPgF: -0.0033,
    },
    {
      id: 8,
      name: "L8",
      label: "LR negative member",
      type: "Negative Meniscus",
      nd: 1.67542,
      vd: 34.8,
      focalLengthMm: -17.53,
      glass: "Unmatched (675/348 partial-dispersion flint; patent nd=1.67542, vd=34.8, θgF=0.5825)",
      apd: "patent",
      apdNote:
        "Patent-listed θgF = 0.5825; ΔPgF ≈ -0.0028 against the project normal line. No exact public catalog match was found in the checked OHARA, HOYA, Schott, HIKARI, Sumita, and CDGM references.",
      role: "Negative member of the patent's principal LR doublet; contributes net negative power and secondary-spectrum correction.",
      cemented: "LR",
      dPgF: -0.0028,
    },
    {
      id: 9,
      name: "L9",
      label: "Rear moving positive member",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 40.8,
      focalLengthMm: 12.66,
      glass: "S-LAH58 (OHARA, 883408)",
      role: "Strong high-index positive power behind the LR doublet.",
      cemented: "D4",
    },
    {
      id: 10,
      name: "L10",
      label: "Rear moving negative member",
      type: "Negative Meniscus",
      nd: 1.6727,
      vd: 32.1,
      focalLengthMm: -35.38,
      glass: "S-TIM25 (OHARA, 673321)",
      role: "Flint partner for the high-power L9 element.",
      cemented: "D4",
    },
    {
      id: 11,
      name: "L11",
      label: "Rear moving negative member",
      type: "Biconcave Negative",
      nd: 1.51742,
      vd: 52.4,
      focalLengthMm: -25.8,
      glass: "S-NSL36 (OHARA, 517524)",
      role: "Low-index negative element preceding the molded aspherical positive member.",
      cemented: "D5",
    },
    {
      id: 12,
      name: "L12",
      label: "Rear moving aspherical positive member",
      type: "Biconvex Positive (1× Asph)",
      nd: 1.85135,
      vd: 40.1,
      focalLengthMm: 36.26,
      glass: "MP-TAFD305 / MC-TAFD305 (HOYA, 851401)",
      role: "High-index molded-glass aspherical member correcting spherical and off-axis residuals before the fixed rear relay.",
      cemented: "D5",
    },
    {
      id: 13,
      name: "L13",
      label: "Fixed rear positive member",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 40.8,
      focalLengthMm: 25.16,
      glass: "S-LAH58 (OHARA, 883408)",
      role: "Positive member of the fixed rear relay group.",
      cemented: "D6",
    },
    {
      id: 14,
      name: "L14",
      label: "Fixed rear negative member",
      type: "Negative Meniscus",
      nd: 2.00069,
      vd: 25.5,
      focalLengthMm: -35.01,
      glass: "TAFD40-W / TAFD40 (HOYA, 001255)",
      role: "Ultra-high-index dense-flint negative partner controlling the exit-side ray geometry.",
      cemented: "D6",
    },
  ],

  // Inferred clear radii checked against JP 2018-180366 A, PDF p. 22 (2.217 px/mm at 870 px long side).
  // Blank heights follow the glass vertex span. See the 2026-12-31 native-section audit.
  surfaces: [
    { label: "1", R: -34.245, d: 1.1, sd: 14.0, medium: 1 },
    { label: "2", R: 51.752, d: 1.16, sd: 12.9, rimExtensionSd: 14 },
    { label: "3", R: 136.382, d: 6.98, sd: 13.7, medium: 2 },
    { label: "4", R: -22.773, d: 1.0, sd: 13.7, medium: 3 },
    { label: "5", R: -69.705, d: 0.3, sd: 13.7 },
    { label: "6", R: 28.667, d: 5.32, sd: 13.8, medium: 4 },
    { label: "7", R: -255.377, d: 0.3, sd: 13.8 },
    { label: "8", R: 33.178, d: 6.27, sd: 12.5, medium: 5 },
    { label: "9", R: -48.343, d: 1.0, sd: 12.5, medium: 6 },
    { label: "10", R: 20.267, d: 4.11, sd: 12.5 },
    { label: "STO", R: "flat", d: 4.08 },
    { label: "12", R: -19.197, d: 2.3, sd: 9.5, rimCutDepthMm: 2.136, medium: 7 },
    { label: "13", R: -12.71, d: 0.72, sd: 9.5, medium: 8 },
    { label: "14", R: 177.418, d: 0.3, sd: 9.5 },
    { label: "15", R: 32.469, d: 7.65, sd: 10.3, medium: 9 },
    { label: "16", R: -15.16, d: 0.78, sd: 10.3, medium: 10 },
    { label: "17", R: -42.629, d: 1.52, sd: 9.55, rimExtensionSd: 10.3 },
    { label: "18", R: -20.007, d: 0.82, sd: 9.55, rimExtensionSd: 11.5, medium: 11 },
    { label: "19", R: 40.687, d: 3.81, sd: 11.5, medium: 12 },
    {
      label: "20A",
      R: -122.383,
      sd: 11.5,
      asphere: { K: 0, A4: 2.81172e-5, A6: -5.36397e-8, A8: 1.08573e-9, A10: -7.33305e-12, A12: 1.98301e-14, A14: 0 },
    },
    { label: "21", R: 99.228, d: 5.55, sd: 12.9, medium: 13 },
    { label: "22", R: -27.877, d: 0.92, sd: 12.9, medium: 14 },
    { label: "23", R: -138.637, d: 8.52, sd: 12.9 }, // patent gap to the GB plate
  ],

  focus: {
    closeFocusM: 0.27,
    description:
      "Patent first-group focusing: surfaces 1-20A, including the stop, move objectward while rear group 21-23 remains fixed. The implemented variable gap is patent d20 = 1.10 mm at infinity and 9.71 mm at the patent close state (β≈-0.188).",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 192.39,
        distanceReference: "first-surface",
        sourceMagnification: "0.188",
        source: "JP 2018-180366 A, Numerical Data 1 (PDF p. 13): prints “近距離撮像倍率：−0.188” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription: it focuses the state on its image plane, where the paraxial magnification is 0.18777.",
      },
    ],
    // (moved from publishedStations) The close-focus row is source-tabulated.
    published: [1],
  },

  gaps: { "20A": { label: "D20", values: [[1.1, 9.71]] } },

  aperture: { nominalFNumber: 1.45, fStops: [1.45, 2, 2.8, 4, 5.6, 8, 11, 16], blades: 7 },

  /* ── Glass block GB (patent surfaces 24–25): traced, not drawn ── */
  rearPlates: [
    {
      label: "GB",
      thicknessMm: 1.75,
      nd: 1.544,
      vd: 60.0,
      gapAfterMm: 1.55,
      source: "JP 2018-180366 A, Numerical Data 1 surfaces 24–25",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent's table ends with a plane-parallel block GB, the sign that Canon's other patents give an optical block of filters and faceplate. It stands 1.55 mm ahead of the image, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "L1 moving group", fromSurface: "1", toSurface: "20A" },
    { text: "L2 fixed rear group", fromSurface: "21", toSurface: "23" },
  ],
  doublets: [
    { text: "D1", fromSurface: "3", toSurface: "5" },
    { text: "LF", fromSurface: "8", toSurface: "10" },
    { text: "LR", fromSurface: "12", toSurface: "14" },
    { text: "D4", fromSurface: "15", toSurface: "17" },
    { text: "D5", fromSurface: "18", toSurface: "20A" },
    { text: "D6", fromSurface: "21", toSurface: "23" },
  ],

  layout: { scFill: 0.58, yScFill: 0.48 },
} satisfies LensDataV2Input;

export default LENS_DATA;
