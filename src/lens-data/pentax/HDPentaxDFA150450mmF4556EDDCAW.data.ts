import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — HD PENTAX-D FA 150–450mm F4.5–5.6 ED DC AW                   ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║ Source: US 2016/0327774 A1, Numerical Embodiment 1 (Minoru Murayama).     ║
 * ║ Correlation target: production HD PENTAX-D FA 150–450mm F4.5–5.6 ED DC   ║
 * ║ AW. Patent design values are not scaled to the marketed endpoints.         ║
 * ║                                                                              ║
 * ║ 18 elements / 14 physical groups; all spherical; five power groups G1–G5. ║
 * ║ Zoom gaps: D6, D9, D17/STO, D26 and BF. G3 and the stop are stationary     ║
 * ║ relative to the image plane within source rounding; no zoom reversal.       ║
 * ║                                                                              ║
 * ║ Focus status: CONSTRAINED_RECONSTRUCTION. The patent publishes infinity    ║
 * ║ zoom states and states that negative G5 moves imageward for closer focus.  ║
 * ║ Close-focus values below were solved at the official 2.0 m MFD with G5     ║
 * ║ alone translating. At each zoom position D26 increases and BF decreases by ║
 * ║ the same amount, conserving D26 + BF. These close-focus rows are not        ║
 * ║ patent-published spacings.                                                   ║
 * ║                                                                              ║
 * ║ Stop: patent surface 17; radius derived from the design f-number at wide    ║
 * ║ and held at every station. The earlier fixed-opening inference from the     ║
 * ║ published FNO values was independently checked at all three zoom states.    ║
 * ║                                                                              ║
 * ║ Semi-diameters: not published. They were derived from W/M/T marginal-ray   ║
 * ║ envelopes at infinity and reconstructed close focus, checked against the    ║
 * ║ patent optical sections (Figs. 1 and 4), including the Fig. 1 L54 profile, ║
 * ║ and the production 86 mm filter /                                              ║
 * ║ 95 mm barrel envelope, then tightened only where the current 0.90 shared-  ║
 * ║ band cross-gap rule requires it. No layout control is used to hide invalid ║
 * ║ geometry.                                                                    ║
 * ║                                                                              ║
 * ║ Glass: the patent publishes only d-line nd/νd coordinates, not vendors or  ║
 * ║ trade names. A fresh six-vendor Stage-4 audit found source-precision        ║
 * ║ ambiguity, so all elements use vendor-neutral six-digit coordinate labels  ║
 * ║ and omit vendor-specific line indices / dPgF.                               ║
 * ║                                                                              ║
 * ║ Manufacturer identity/spec sources:                                          ║
 * ║ https://www.ricoh-imaging.co.jp/english/products/lens/k/telephoto/          ║
 * ║   hdpentax-dfa-150-450/                                                      ║
 * ║ https://news.ricoh-imaging.co.jp/rim_info2/2015/20150205_019076.html        ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "hd-pentax-d-fa-150-450-f45-56-ed-dc-aw",
  maker: "Pentax",
  name: "PENTAX HD D FA 150-450mm f/4.5-5.6 ED DC AW",
  subtitle: "US 2016/0327774 A1 Numerical Embodiment 1 — production match",

  catalog: {
    lensMounts: ["pentax-k"],
    imageFormat: "135-full-frame",
    specs: [
      "Marketed 150–450mm f/4.5–5.6",
      "Design f = 153.50–440.00 mm",
      "Design F/4.6–5.7",
      "18 elements / 14 groups",
      "3 ED + 1 ANOMALOUS-DISPERSION ELEMENT",
      "35 mm full-frame · Y = 21.64 mm",
    ],
    elementCount: 18,
    groupCount: 14,
    focalLengthMm: { marketing: [150, 450], design: [153.5, 440] },
    fNumber: { marketing: 4.5, design: 4.6 },
  },

  source: {
    patentNumber: "US 2016/0327774 A1",
    example: { label: "Numerical Embodiment 1", id: "1" },
    patentYear: 2016,
    authors: ["Minoru Murayama"],
    assignees: ["Ricoh Imaging Company, Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element 11",
      type: "Negative Meniscus",
      nd: 1.7495,
      vd: 35.3,
      focalLengthMm: -318.9279,
      glass: "750353 (vendor unresolved; patent nd/νd coordinate)",
      role: "Negative front corrector in positive G1.",
    },
    {
      id: 2,
      name: "L12",
      label: "Element 12",
      type: "Positive Meniscus",
      nd: 1.497,
      vd: 81.6,
      focalLengthMm: 316.4014,
      glass: "497816 (vendor unresolved; patent nd/νd coordinate)",
      apd: "inferred",
      apdNote:
        "Ricoh's production construction diagram marks this corresponding front-group position as ED; the patent correlation does not establish a production supplier or dPgF.",
      role: "Low-dispersion positive element in G1.",
    },
    {
      id: 3,
      name: "L13",
      label: "Element 13",
      type: "Biconvex Positive",
      nd: 1.53775,
      vd: 74.7,
      focalLengthMm: 259.9572,
      glass: "538747 (vendor unresolved; patent nd/νd coordinate)",
      apd: "inferred",
      apdNote:
        "Ricoh's production construction diagram marks this corresponding front-group position as ED; the patent correlation does not establish a production supplier or dPgF.",
      role: "Second low-dispersion positive element completing G1.",
    },
    {
      id: 4,
      name: "L21",
      label: "Element 21",
      type: "Biconvex Positive",
      nd: 1.71736,
      vd: 29.5,
      focalLengthMm: 113.0373,
      glass: "717295 (vendor unresolved; patent nd/νd coordinate)",
      role: "Positive half of the negative G2 cemented doublet.",
      cemented: "D21-22",
    },
    {
      id: 5,
      name: "L22",
      label: "Element 22",
      type: "Biconcave Negative",
      nd: 1.7859,
      vd: 44.2,
      focalLengthMm: -66.4889,
      glass: "786442 (vendor unresolved; patent nd/νd coordinate)",
      role: "Negative half of G2; the cemented pair is net negative.",
      cemented: "D21-22",
    },
    {
      id: 6,
      name: "L31",
      label: "Element 31",
      type: "Biconvex Positive",
      nd: 1.51633,
      vd: 64.1,
      focalLengthMm: 149.6148,
      glass: "516641 (vendor unresolved; patent nd/νd coordinate)",
      role: "Front positive element of weak negative G3.",
    },
    {
      id: 7,
      name: "L32",
      label: "Element 32",
      type: "Biconcave Negative",
      nd: 1.8061,
      vd: 40.9,
      focalLengthMm: -80.6611,
      glass: "806409 (vendor unresolved; patent nd/νd coordinate)",
      role: "Negative element in stationary G3.",
    },
    {
      id: 8,
      name: "L33",
      label: "Element 33",
      type: "Biconvex Positive",
      nd: 1.6398,
      vd: 34.5,
      focalLengthMm: 52.635,
      glass: "S-TIM27 (OHARA catalog equivalent for patent 640345; production supplier unspecified)",
      role: "Positive half of the net-positive rear cemented pair in G3.",
      cemented: "D33-34",
    },
    {
      id: 9,
      name: "L34",
      label: "Element 34",
      type: "Biconcave Negative",
      nd: 1.757,
      vd: 47.8,
      focalLengthMm: -57.9983,
      glass: "757478 (vendor unresolved; patent nd/νd coordinate)",
      role: "Negative half of the G3 rear cemented pair.",
      cemented: "D33-34",
    },
    {
      id: 10,
      name: "L41",
      label: "Element 41",
      type: "Negative Meniscus",
      nd: 1.71736,
      vd: 29.5,
      focalLengthMm: -175.7332,
      glass: "717295 (vendor unresolved; patent nd/νd coordinate)",
      role: "Negative leading element of strong positive G4.",
    },
    {
      id: 11,
      name: "L42",
      label: "Element 42",
      type: "Biconvex Positive",
      nd: 1.618,
      vd: 63.4,
      focalLengthMm: 81.4105,
      glass: "618634 (vendor unresolved; patent nd/νd coordinate)",
      apd: "inferred",
      apdNote:
        "Ricoh's production construction diagram marks this corresponding G4 position as anomalous-dispersion glass; the patent publishes no production supplier or dPgF.",
      role: "Primary positive power contributor in G4.",
    },
    {
      id: 12,
      name: "L43",
      label: "Element 43",
      type: "Biconvex Positive",
      nd: 1.58913,
      vd: 61.2,
      focalLengthMm: 60.486,
      glass: "589612 (vendor unresolved; patent nd/νd coordinate)",
      role: "Positive half of a nearly afocal cemented pair in G4.",
      cemented: "D43-44",
    },
    {
      id: 13,
      name: "L44",
      label: "Element 44",
      type: "Negative Meniscus",
      nd: 1.7495,
      vd: 35.3,
      focalLengthMm: -58.2959,
      glass: "750353 (vendor unresolved; patent nd/νd coordinate)",
      role: "Negative half of the weak net-negative G4 cemented pair.",
      cemented: "D43-44",
    },
    {
      id: 14,
      name: "L45",
      label: "Element 45",
      type: "Biconvex Positive",
      nd: 1.65844,
      vd: 50.9,
      focalLengthMm: 92.8805,
      glass: "658509 (vendor unresolved; patent nd/νd coordinate)",
      role: "Rear positive element completing G4.",
    },
    {
      id: 15,
      name: "L51",
      label: "Element 51",
      type: "Negative Meniscus",
      nd: 1.83481,
      vd: 42.7,
      focalLengthMm: -91.174,
      glass: "835427 (vendor unresolved; patent nd/νd coordinate)",
      role: "Front negative element of the rear-focus group G5.",
    },
    {
      id: 16,
      name: "L52",
      label: "Element 52",
      type: "Biconvex Positive",
      nd: 1.71736,
      vd: 29.5,
      focalLengthMm: 60.9111,
      glass: "717295 (vendor unresolved; patent nd/νd coordinate)",
      role: "Positive half of the G5 cemented doublet.",
      cemented: "D52-53",
    },
    {
      id: 17,
      name: "L53",
      label: "Element 53",
      type: "Negative Meniscus",
      nd: 1.497,
      vd: 81.6,
      focalLengthMm: -146.8564,
      glass: "497816 (vendor unresolved; patent nd/νd coordinate)",
      apd: "inferred",
      apdNote:
        "Ricoh's production construction diagram marks this corresponding rear-focus position as ED; the patent correlation does not establish a production supplier or dPgF.",
      role: "Low-dispersion negative partner in the G5 cemented doublet.",
      cemented: "D52-53",
    },
    {
      id: 18,
      name: "L54",
      label: "Element 54",
      type: "Biconcave Negative",
      nd: 1.804,
      vd: 46.6,
      focalLengthMm: -58.8375,
      glass: "804466 (vendor unresolved; patent nd/νd coordinate)",
      role: "Rearmost negative element of focusing group G5.",
    },
  ],

  surfaces: [
    { label: "1", R: 316.957, d: 2.966, sd: 40.5, medium: 1 },
    { label: "2", R: 135.722, d: 0.45, sd: 38.6 },
    { label: "3", R: 145.847, d: 8.089, sd: 39.0, medium: 2 },
    { label: "4", R: 1973.988, d: 0.1, sd: 39.0 },
    { label: "5", R: 159.562, d: 8.683, sd: 39.5, medium: 3 },
    { label: "6", R: -1106.779, sd: 39.5 },
    { label: "7", R: 93.601, d: 4.547, sd: 18.8, medium: 4 },
    { label: "8", R: -594.28, d: 1.6, sd: 18.8, medium: 5 },
    { label: "9", R: 57.359, sd: 18.8 },
    { label: "10", R: 79.178, d: 6.05, sd: 17.5, medium: 6 },
    { label: "11", R: -3090.887, d: 1.775, sd: 16.75 },
    { label: "12", R: -86.7, d: 1.45, sd: 17.0, medium: 7 },
    { label: "13", R: 261.975, d: 1.75, sd: 17.0 },
    { label: "14", R: 51.537, d: 7.015, sd: 17.0, medium: 8 },
    { label: "15", R: -92.009, d: 1.563, sd: 17.0, medium: 9 },
    { label: "16", R: 84.591, d: 4.7, sd: 17.0 },
    { label: "STO", R: "flat" },
    { label: "18", R: 303.474, d: 1.703, sd: 18.2, medium: 10 },
    { label: "19", R: 88.857, d: 0.7, sd: 17.7 },
    { label: "20", R: 136.264, d: 6.071, sd: 18.3, medium: 11 },
    { label: "21", R: -78.404, d: 0.885, sd: 18.5 },
    { label: "22", R: 504.407, d: 7.164, sd: 18.5, medium: 12 },
    { label: "23", R: -38.141, d: 1.4, sd: 18.5, medium: 13 },
    { label: "24", R: -304.892, d: 0.1, sd: 18.5 },
    { label: "25", R: 85.399, d: 6.254, sd: 18.3, medium: 14 },
    { label: "26", R: -209.169, sd: 18.3 },
    { label: "27", R: 195.066, d: 1.3, sd: 13.8, medium: 15 },
    { label: "28", R: 54.584, d: 2.158, sd: 13.8 },
    { label: "29", R: 1009.436, d: 4.614, sd: 13.3, medium: 16 },
    { label: "30", R: -45.585, d: 1.684, sd: 13.3, medium: 17 },
    { label: "31", R: -122.906, d: 14.518, sd: 13.3 },
    { label: "32", R: -52.996, d: 1.3, sd: 12.4, medium: 18 },
    { label: "33", R: 445.364, sd: 12.4 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 153.5, nominalFNumber: 4.6, published: true, label: "Wide" },
      { focalLengthMm: 260, nominalFNumber: 5.1, published: true },
      { focalLengthMm: 440, nominalFNumber: 5.7, published: true, label: "Tele" },
    ],
    apertureModel: "fixed-iris",
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.005 mm of paraxial focus across the modeled zoom stations.",
  },

  focus: {
    closeFocusM: 2.0,
    description:
      "CONSTRAINED_RECONSTRUCTION: the patent publishes infinity zoom states and specifies G5 rear focus. Close-focus values are code-solved at the official 2.0 m MFD with only G5 moving imageward; D26 + BF is conserved at each zoom position. These close-focus spacings are not patent-published.",
  },

  gaps: {
    "6": {
      label: "D6",
      values: [
        [19.995, 19.995],
        [82.586, 82.586],
        [133.054, 133.054],
      ],
    },
    "9": {
      label: "D9",
      values: [
        [50.87, 50.87],
        [27.22, 27.22],
        [3.5, 3.5],
      ],
    },
    STO: {
      label: "D17",
      values: [
        [26.239, 26.239],
        [21.425, 21.425],
        [8.433, 8.433],
      ],
    },
    "26": {
      label: "D26",
      values: [
        [29.522, 33.6425063942762],
        [18.749, 26.955504916436514],
        [1.9, 16.166494988940382],
      ],
    },
    "33": {
      label: "BF",
      values: [
        [50.74, 46.619493605723804],
        [66.32, 58.11349508356348],
        [96.17, 81.90350501105962],
      ],
    },
  },

  aperture: { fStops: [4.5, 5.6, 8, 11, 16, 22], maxFNumber: 27, blades: 9 },

  groups: [
    { text: "G1 (+)", fromSurface: "1", toSurface: "6" },
    { text: "G2 (−)", fromSurface: "7", toSurface: "9" },
    { text: "G3 (−)", fromSurface: "10", toSurface: "16" },
    { text: "G4 (+)", fromSurface: "18", toSurface: "26" },
    { text: "G5 (−)", fromSurface: "27", toSurface: "33" },
  ],
  doublets: [
    { text: "D21-22", fromSurface: "7", toSurface: "9" },
    { text: "D33-34", fromSurface: "14", toSurface: "16" },
    { text: "D43-44", fromSurface: "22", toSurface: "24" },
    { text: "D52-53", fromSurface: "29", toSurface: "31" },
  ],

  layout: { yScFill: 0.34 },
} satisfies LensDataV2Input;

export default LENS_DATA;
