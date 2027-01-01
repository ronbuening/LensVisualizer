import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔════════════════════════════════════════════════════════════════════════════╗
 * ║ NIKON AI-S ZOOM-NIKKOR 35-70mm f/3.5                                    ║
 * ╠════════════════════════════════════════════════════════════════════════════╣
 * ║ Data source: US 4,266,860, Second Embodiment / Claim 8.                  ║
 * ║ Inventor: Kiyoshi Hayashi; Assignee: Nippon Kogaku K.K.                  ║
 * ║                                                                          ║
 * ║ 10 elements / 9 air-spaced groups; all spherical surfaces.               ║
 * ║ Patent focal range: f = 36.0–68.8 mm, F/3.5.                             ║
 * ║ Production lens: NIKON AI-S ZOOM-NIKKOR 35-70mm f/3.5.                   ║
 * ║                                                                          ║
 * ║ Zoom variables:                                                          ║
 * ║   D8: L1–L2 separation, 33.45 mm at wide and 0.65 mm at tele.            ║
 * ║   BF: patent back focal distance, 43.7 mm at wide and 66.3 mm at tele.   ║
 * ║                                                                          ║
 * ║ Focus variables:                                                         ║
 * ║   D6: close-distance correction spacing between L11 and L12,             ║
 * ║       5.7 mm at infinity and 6.2 mm at beta = -0.25.                    ║
 * ║   D8 close values are paraxial derived, not patent-tabulated:            ║
 * ║       L2 and the image plane are held fixed while L11/L12 move           ║
 * ║       objectward; D8 is solved to give beta = -0.25.                     ║
 * ║                                                                          ║
 * ║ NOTE ON STOP PLACEMENT:                                                  ║
 * ║   The patent does not identify an aperture-stop surface. A synthetic     ║
 * ║   flat STO is inserted in the d15 air space between L8 and L9, splitting ║
 * ║   the 3.9 mm patent gap into 1.95 mm + 1.95 mm. This preserves the       ║
 * ║   prescription's optical power while providing a stable renderer pupil.  ║
 * ║                                                                          ║
 * ║ NOTE ON SEMI-DIAMETERS:                                                  ║
 * ║   Semi-diameters are inferred from paraxial marginal/chief ray envelopes ║
 * ║   plus edge-thickness and cross-gap sag checks. They are clear-aperture  ║
 * ║   estimates, not patent-published mechanical diameters.                  ║
 * ╚════════════════════════════════════════════════════════════════════════════╝
 */

// Fresh exact Figure3 PDF3 restores continuous S1/S2/S3 caps26.4/26.4/23.4.
// Source-visible S4/S6 concave cuts are inferred and pass complete final-beam margins.
// All10 source d-line n/ν pairs remain; labels are qualified compatible spectral proxies.

const LENS_DATA = {
  schema: 2,
  key: "nikon-ai-s-zoom-nikkor-35-70mm-f35",
  maker: "Nikon",
  name: "NIKON AI-S ZOOM-NIKKOR 35-70mm f/3.5",
  subtitle: "US 4,266,860, Second Embodiment — Nippon Kogaku / Hayashi",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "10 elements / 9 groups",
      "f = 36.02–68.79 mm design; marketed 35–70 mm",
      "F/3.5 constant aperture",
      "negative-positive two-group zoom",
      "differential L11/L12 close-distance correction",
    ],
    elementCount: 10,
    groupCount: 9,
    focalLengthMm: { marketing: [35, 70], design: [36.02194, 68.79028] },
    fNumber: { marketing: 3.5, design: 3.5 },
    closeFocusM: { marketing: 0.35 },
  },

  source: {
    patentNumber: "US 4,266,860",
    example: { label: "Embodiment 2", id: "2" },
    patentYear: 1981,
    authors: ["Kiyoshi Hayashi"],
    assignees: ["Nippon Kogaku K.K."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.60323,
      vd: 42.5,
      focalLengthMm: 97.03,
      glass: "603/425 barium flint; Sumita K-BaSF5-equivalent",
      apd: false,
      role: "Front positive collector in the divergent L11 sub-group.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.6779,
      vd: 55.5,
      focalLengthMm: -36.14,
      glass: "S-LAL12 (OHARA), lanthanum crown",
      apd: false,
      role: "Primary negative-power element of L11.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.713,
      vd: 53.9,
      focalLengthMm: -78.98,
      glass: "S-LAL8 (OHARA), lanthanum crown",
      apd: false,
      role: "Secondary negative meniscus completing the divergent L11 power.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.59507,
      vd: 35.6,
      focalLengthMm: 95.31,
      glass: "FF5 loose spectral proxy (source 1.59507/35.6; catalog 1.59270/35.45, supplier unspecified)",
      apd: false,
      role: "Convergent L12 element; the close-distance correction element within L1.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.62041,
      vd: 60.3,
      focalLengthMm: 59.25,
      glass: "S-BSM16 / SK16 class dense barium crown",
      apd: false,
      role: "Positive crown member of the cemented achromat at the front of L2.",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Negative Meniscus",
      nd: 1.80518,
      vd: 25.5,
      focalLengthMm: -183.99,
      glass: "S-TIH6 / SF6 class dense flint",
      apd: false,
      role: "Dense-flint member of the cemented achromat.",
      cemented: "D1",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.51118,
      vd: 50.9,
      focalLengthMm: 58.02,
      glass: "KF8 (SUMITA catalog equivalent for patent coordinate; production supplier unspecified)",
      apd: false,
      role: "Positive relay element in the second group.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Positive Meniscus",
      nd: 1.5168,
      vd: 64.2,
      focalLengthMm: 127.95,
      glass: "N-BK7 catalog proxy (SCHOTT; source 1.51680/64.2, supplier unspecified)",
      apd: false,
      role: "Moderate positive relay meniscus behind L7.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconcave Negative",
      nd: 1.80518,
      vd: 25.5,
      focalLengthMm: -22.07,
      glass: "S-TIH6 / SF6 class dense flint",
      apd: false,
      role: "Strong negative field-flattening and chromatic-correction element in L2.",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconvex Positive",
      nd: 1.64831,
      vd: 33.8,
      focalLengthMm: 38.17,
      glass: "SF12 dense flint (SUMITA) compatible spectral proxy (source 1.64831/33.8; supplier unspecified)",
      apd: false,
      role: "Rear positive element controlling final convergence, field curvature, and distortion balance.",
    },
  ],

  surfaces: [
    { label: "1", R: 61.849, d: 8.2, sd: 26.4, medium: 1 },
    { label: "2", R: -1037.164, d: 0.7, sd: 26.4 },
    { label: "3", R: 1000.0, d: 1.5, sd: 23.4, medium: 2 },
    { label: "4", R: 23.9, d: 6.8, sd: 23.4, rimCutDepthMm: 7.15 },
    { label: "5", R: 178.734, d: 1.5, sd: 16.8, medium: 3 },
    { label: "6", R: 42.672, sd: 16.8, rimCutDepthMm: 3.30 },
    { label: "7", R: 34.11, d: 3.9, sd: 18.0, medium: 4 },
    { label: "8", R: 81.925, sd: 17.8 },
    { label: "9", R: 72.84, d: 3.5, sd: 14.5, medium: 5 },
    { label: "10", R: -72.84, d: 1.0, sd: 14.5, medium: 6 },
    { label: "11", R: -144.173, d: 0.1, sd: 14.5 },
    { label: "12", R: 26.644, d: 4.9, sd: 14.5, medium: 7 },
    { label: "13", R: 246.0, d: 0.1, sd: 14.5 },
    { label: "14", R: 20.743, d: 4.5, sd: 13.8, medium: 8 },
    { label: "15", R: 27.99, d: 1.95, sd: 13.2 },
    { label: "STO", R: "flat", d: 1.95 },
    { label: "16", R: -370.855, d: 1.5, sd: 11.2, medium: 9 },
    { label: "17", R: 18.7, d: 5.2, sd: 11.2 },
    { label: "18", R: 64.66, d: 3.8, sd: 12.0, medium: 10 },
    { label: "19", R: -39.168, sd: 12.0 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 36.02194, closeFocusM: 0.234, published: true, label: "35 mm" },
      { focalLengthMm: 68.79028, closeFocusM: 0.344, published: true, label: "70 mm" },
    ],
    step: 0.004,
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.011 mm of paraxial focus across the modeled zoom stations.",
  },

  focus: {
    closeFocusM: 0.234,
    description:
      "L11 and L12 move objectward for close focus, with L11 moving farther so D6 increases from 5.7 mm to 6.2 mm; D8 close-focus values are paraxial beta=-0.25 proxy values.",
  },

  gaps: {
    "6": {
      label: "D6 close correction",
      values: [
        [5.7, 6.2],
        [5.7, 6.2],
      ],
    },
    "8": {
      label: "D8 L1–L2 spacing",
      values: [
        [33.45, 57.06354],
        [0.65, 12.32451],
      ],
    },
    "19": {
      label: "BF",
      values: [
        [43.7, 43.7],
        [66.3, 66.3],
      ],
    },
  },

  aperture: { blades: 7, nominalFNumber: 3.5, fStops: [3.5, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  groups: [
    { text: "L11", fromSurface: "1", toSurface: "6" },
    { text: "L12", fromSurface: "7", toSurface: "8" },
    { text: "L1", fromSurface: "1", toSurface: "8" },
    { text: "L2", fromSurface: "9", toSurface: "19" },
  ],
  doublets: [{ text: "D1", fromSurface: "9", toSurface: "11" }],

  layout: { scFill: 0.62, yScFill: 0.5 },

  rays: { offAxisFieldFrac: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
