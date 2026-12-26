import type { LensDataV2Input } from "../../types/lensDataV2.js";

/** CN120276109A Example 1, original PDF pp8-9; Figure1 p14.
 * Literal R/d/nd/vd source precision, scale 1; 12 lenses in 9 components.
 * Fresh F-mount shape/glass review 2026-10-30: both configurations retained; shared MF audit/analysis apply.
 * Camera-side source 23-24 retained through rearPlates, physical gaps unchanged.
 * Source numerical prescription has no asphere coefficients. Paragraph 0087's
 * unsupported asphere claim is disclosed, not implemented by invented terms.
 * Printed 174.9637 mm differs from computed 174.9230647 mm; source image remains
 * 0.0438908 mm before paraxial infinity focus. No optimization or source repair.
 * SDs are inferred from Figure1 and real-ray checks; the stop radius is derived from the design f-number, F4.6,
 * not independently measured. Gap 6-7 uses a disclosed 0.922 shared-gap allowance; all other gaps pass 0.90.
 * S7 SD14.1mm (the gap 6-7 shared radius) validates literal rows only, not unrounded manufacturing tolerances.
 * 2026-10-09 SD pass vs Figure1 (scale 0.0681 mm/px, 5-state real-ray floor): S6 14.2->16.5 (L3 drawn square-cut),
 * S17/S18 10->9.5 (D3 drawn as one square block); other rims within ~5% of the figure and retained.
 * Second review: S8/S9 14.5->15.5 (Figure1 draws the D1 block at 15.7 mm, taller than L12; S7 stays pinned at 14.1).
 * PUBLISHED MF/AF states are separate complete configurations of the same lens.
 * Interpolated positions are app convenience, not a published cam or AF law.
 * No finiteConjugates certification: AF object labels lack a clear reference datum
 * and differ from literal-table conjugates. No macro-firmware motion is invented.
 * Vendor labels are equivalent curves, not manufactured supplier/melt identities;
 * unmatched pairs retain native values. No proxy spectral line indices are copied.
 * Marketed 180mm f/4.5, full-frame / 13.7 degrees and APO branding are separate source claims.
 */

const LENS_DATA = {
  schema: 2,
  key: "laowa-180mm-f45-ultra-macro-apo",
  maker: "Laowa",
  name: "LAOWA 180mm f/4.5 1.5× Ultra Macro APO",
  subtitle: "CN 120276109 A Example 1; construction-based production association; MF configuration",

  catalog: {
    lensMounts: ["canon-ef", "sony-fe", "nikon-z", "fujifilm-x", "canon-rf", "l-mount", "nikon-f"],
    imageFormat: "135-full-frame",
    specs: ["12 ELEMENTS / 9 GROUPS", "DESIGN f = 174.92 mm", "DESIGN F/4.6", "MF AND AF FOCUS CONFIGURATIONS"],
    elementCount: 12,
    groupCount: 9,
    opticalConfiguration: { groupKey: "laowa-180mm-f45-dual-focus", label: "MF", order: 0 },
    focalLengthMm: { marketing: 180, design: 174.9230647018209 },
    fNumber: { marketing: 4.5, design: 4.6 },
  },

  source: {
    patentNumber: "CN 120276109 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 2025,
    authors: ["Dayong Li"],
    assignees: ["Anhui Changgeng Optics Technology Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.618,
      vd: 68.0,
      indexReference: "d",
      focalLengthMm: 274.479433,
      glass: "Unmatched (crown, native 1.6180/68.00)",
      role: "Fixed front positive group G1.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.61,
      indexReference: "d",
      focalLengthMm: 89.695704,
      glass: "FCD1 (HOYA, coordinate equivalent)",
      apd: "inferred",
      apdNote:
        "Patent ¶0060 and ¶0090 describe this G2a glass (nd=1.49700, νd=81.61) as ultra-low-dispersion fluor-crown, and Laowa marks elements 2 and 3 as ED. APD is a fluor-crown class inference; the patent identifies low dispersion but supplies neither an anomalous-partial-dispersion identification nor partial-dispersion data.",
      role: "Low-dispersion positive singlet in MF group G2a.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.497,
      vd: 81.61,
      indexReference: "d",
      focalLengthMm: 74.376594,
      glass: "FCD1 (HOYA, coordinate equivalent)",
      apd: "inferred",
      apdNote:
        "Patent ¶0060 and ¶0090 describe this G2a glass (nd=1.49700, νd=81.61) as ultra-low-dispersion fluor-crown, and Laowa marks elements 2 and 3 as ED. APD is a fluor-crown class inference; the patent identifies low dispersion but supplies neither an anomalous-partial-dispersion identification nor partial-dispersion data.",
      role: "Second low-dispersion positive singlet in G2a; no unsupported source asphere terms invented.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.80518,
      vd: 25.46,
      indexReference: "d",
      focalLengthMm: -19.715166,
      glass: "FD60 (HOYA, coordinate equivalent)",
      role: "Negative front of cemented D1 in G2a.",
      cemented: "D1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.9229,
      vd: 20.88,
      indexReference: "d",
      focalLengthMm: 31.915524,
      glass: "E-FDS1 (HOYA, coordinate equivalent)",
      role: "Positive rear of cemented D1 in G2a.",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.90366,
      vd: 31.31,
      indexReference: "d",
      focalLengthMm: -40.322396,
      glass: "TAFD25 (HOYA, near coordinate equivalent)",
      role: "Negative front of cemented D2 in G2b.",
      cemented: "D2",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.60342,
      vd: 38.01,
      indexReference: "d",
      focalLengthMm: 27.517991,
      glass: "E-F5 (HOYA, coordinate equivalent)",
      role: "Positive rear of cemented D2 in G2b.",
      cemented: "D2",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Negative Meniscus",
      nd: 1.883,
      vd: 45.8,
      indexReference: "d",
      focalLengthMm: -57.982175,
      glass: "Unmatched (high-index crown, native 1.8830/45.80)",
      role: "Negative singlet at front of AF group G3a.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.78472,
      vd: 25.72,
      indexReference: "d",
      focalLengthMm: 53.409117,
      glass: "H-ZF13 (CDGM, coordinate equivalent)",
      role: "Positive front of cemented D3 in G3a.",
      cemented: "D3",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconcave Negative",
      nd: 1.6968,
      vd: 55.46,
      indexReference: "d",
      focalLengthMm: -38.4799,
      glass: "LAC14 (HOYA, coordinate equivalent)",
      role: "Negative rear of cemented D3 in G3a.",
      cemented: "D3",
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Negative Meniscus",
      nd: 1.7292,
      vd: 58.67,
      indexReference: "d",
      focalLengthMm: -78.127977,
      glass: "Unmatched (crown, native 1.7292/58.67)",
      role: "Fixed negative rear singlet in G3b; not cemented to L12.",
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Biconvex Positive",
      nd: 1.5481,
      vd: 45.82,
      indexReference: "d",
      focalLengthMm: 90.253834,
      glass: "E-FEL1 (HOYA, coordinate equivalent)",
      role: "Fixed positive rear singlet in G3b.",
    },
  ],

  // Figure 1 (PDF p14): concave cap-end lands rechecked 2026-10-29; cuts clear full inferred-cut beams.
  surfaces: [
    { label: "1", R: 101.7202, d: 4.149, sd: 20.5, medium: 1 },
    { label: "2", R: 250.1294, sd: 20.5 },
    { label: "3", R: 67.0978, d: 6.5, sd: 18.5, medium: 2 },
    { label: "4", R: -128.5551, d: 0.15, sd: 18.5 },
    { label: "5", R: 35.1035, d: 5.2, sd: 16.5, medium: 3 },
    { label: "6", R: 662.7343, d: 0.9382, sd: 16.5 },
    { label: "7", R: -139.4136, d: 1.5, sd: 14.1, medium: 4 },
    { label: "8", R: 18.0, d: 6.3085, sd: 15.5, medium: 5 },
    { label: "9", R: 38.4994, d: 7.8658, sd: 15.5, rimCutDepthMm: 2.60 },
    { label: "10", R: 49.6617, d: 1.0, sd: 12, medium: 6 },
    { label: "11", R: 20.8162, d: 6.0, sd: 12, medium: 7 },
    { label: "12", R: -73.174, d: 0.7888, sd: 12 },
    { label: "STO", R: "flat" },
    { label: "14", R: 60.2468, d: 1.1145, sd: 9.5, medium: 8 },
    { label: "15", R: 27.4375, d: 1.4087, sd: 9.5 },
    { label: "16", R: 95.3817, d: 3.0, sd: 9.5, medium: 9 },
    { label: "17", R: -73.7281, d: 1.0, sd: 9.5, medium: 10 },
    { label: "18", R: 42.3714, sd: 9.5 },
    { label: "19", R: -42.1014, d: 0.8, sd: 14, rimCutDepthMm: 2.14, medium: 11 },
    { label: "20", R: -162.5994, d: 0.15, sd: 14 },
    { label: "21", R: 54.7442, d: 4.0, sd: 15, medium: 12 },
    { label: "22", R: -500.0, d: 1.0, sd: 15 },
  ],

  focus: {
    closeFocusM: 0.3047553693696014,
    keyframes: [0, 0.8582272721318963, 1],
    description:
      "MF configuration, from the patent's MF table: infinity and two published close stations at -1.0x and -1.5x. G2 and the stop move together toward the object, 31.05 mm in total; G1 and G3 stay fixed. Calculated paraxial object-to-image distances at the two stations are 355.098678 mm and 304.755369 mm; the slider scale uses these calculated distances, not the marketed 0.30 m MF or 1.5 m original AF limits. Between the three published states the spacings are interpolated for display only: this is not a published cam law, and distance labels between stations report where the interpolated spacings focus. The combined MF-plus-AF use of the production lens is not modeled, and the launch and effective-f-number readouts at close focus are approximate.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 205.03,
        distanceReference: "first-surface",
        sourceMagnification: "1.0",
        source: "CN 120276109 A, Example 1 (PDF p. 9): prints “倍率 -1.0x” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription: it focuses the state on its image plane, where the paraxial magnification is 1.00086.",
      },
      {
        zoomStation: 0,
        keyframe: 2,
        objectDistanceMm: 154.69,
        distanceReference: "first-surface",
        sourceMagnification: "1.5",
        source: "CN 120276109 A, Example 1 (PDF p. 9): prints “倍率 -1.5x” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription: it focuses the state on its image plane, where the paraxial magnification is 1.49616.",
      },
    ],
    published: [1, 2],
  },

  gaps: {
    "2": { label: "D2", values: [[31.8334, 10.4054, 0.7795]] },
    STO: { label: "D13", values: [[1.0, 22.428, 32.0539]] },
    "18": { label: "D18", values: [[26.4211, 26.4211, 26.4211]] },
  },

  aperture: { nominalFNumber: 4.6, fStops: [4.6, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32, blades: 9 },

  rearPlates: [
    {
      label: "Filter",
      thicknessMm: 2,
      nd: 1.5168,
      vd: 64.2,
      glass: "BSC7 (HOYA, coordinate equivalent)",
      indexReference: "d",
      gapAfterMm: 35.9416,
      source:
        "CN120276109A Example 1 p8 paragraph 0069 surfaces 23-24; sensor-protecting filter per paragraph 0063. Physical gap from S22 is 1.0000 mm.",
      identity: {
        role: "unresolved",
        owner: "unknown",
        basis: "stated",
        evidence:
          "The patent says that the third lens group may also have a filter to protect the sensor (¶0063). It puts the plate 1 mm behind the last lens and 35.94 mm ahead of the image, so whether it belongs to the lens or stands for the camera's glass is open.",
      },
    },
  ],
  sensorStack: {
    source: "unresolved",
    note: "Whether the plate belongs to the lens or stands for the camera's glass is open.",
  },

  groups: [
    { text: "G1 (+)", fromSurface: "1", toSurface: "2" },
    { text: "G2a (+)", fromSurface: "3", toSurface: "9" },
    { text: "G2b (+)", fromSurface: "10", toSurface: "12" },
    { text: "G3a (-)", fromSurface: "14", toSurface: "18" },
    { text: "G3b (-)", fromSurface: "19", toSurface: "22" },
  ],
  doublets: [
    { text: "D1", fromSurface: "7", toSurface: "9" },
    { text: "D2", fromSurface: "10", toSurface: "12" },
    { text: "D3", fromSurface: "16", toSurface: "18" },
  ],

  layout: { yScFill: 0.3 },

  checks: { gapSagFrac: 0.922 },
} satisfies LensDataV2Input;

export default LENS_DATA;
