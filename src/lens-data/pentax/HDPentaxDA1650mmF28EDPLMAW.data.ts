import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP 2021-192088 A, Numerical Example 1; native millimetres, no scaling or source-value fitting.
 * Dec 15 private E1 reconstruction from verified November 7 signed anchor work; not recovered November 21 artifact.
 * Calculated G3 infinity-only positions are unpublished; source anchors and every printed optical value remain unchanged.
 * Estimated H2 square caps 9-12 are 12.8 mm; default 0.90 gap-sag guard, not the former override.
 * 16 glass substrates / 10 physical components; 18 material intervals include two bonded resin layers.
 * Source values: R/d/nd/vd/aspheres and three infinity spacing rows; stop is source row 16.
 * Inferences: figure-based clear apertures, paraxial F2.9 iris and spectral catalog proxies.
 * Infinity only. Required focus endpoints repeat the same geometry; 1e15 m is a UI sentinel, not MFD.
 * Three source anchors are published; all other G3 positions are calculated, not a factory cam.
 * Source BF is literal at the anchors and interpolated between them; residual defocus remains a result.
 * No factory identity or retail F2.8/0.3 m focus claim. See analysis/audit companions.
 */

const LENS_DATA = {
  schema: 2,
  key: "pentax-da-star-1650-plm-jp2021192088-e1-reconstructed",
  maker: "Pentax",
  name: "PENTAX HD DA★ 16.5-48.6mm f/2.9 PLM (E1 reconstruction)",
  subtitle: "JP 2021-192088 A — Numerical Example 1; reconstructed infinity path, not recovered November 21 artifact",
  visible: false,

  catalog: {
  "imageFormat": "aps-c",
  "imageCircleMm": 28.48,
  "specs": [
    "PRIVATE E1 INTEGRATION RECONSTRUCTION",
    "16 GLASS / 10 COMPONENTS",
    "INFINITY ONLY",
    "CALCULATED G3 INTERPOLATION"
  ],
  "elementCount": 16,
  "groupCount": 10,
  "focalLengthMm": {
    "design": [
      16.5,
      48.6
    ],
    "marketing": [
      16,
      50
    ]
  },
  "fNumber": {
    "design": 2.9,
    "marketing": 2.8
  },
  "lensMounts": [
    "pentax-k"
  ],
  "closeFocusM": {
    "marketing": 0.3
  }
},

  source: {
    patentNumber: "JP 2021-192088 A",
    example: { label: "Numerical Example 1", id: "1" },
    patentYear: 2021,
    authors: ["Takahiro Nakayama", "Tomoya Koga"],
    assignees: ["Ricoh Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "Glass L11",
      type: "Negative Meniscus",
      nd: 1.85896,
      vd: 22.73,
      indexReference: "d",
      glass: "S-NPH5 (OHARA)",
      role: "Negative front member of cemented G1 pair.",
      diagramLabel: "L11",
      cemented: "C1",
    },
    {
      id: 2,
      name: "L12",
      label: "Glass L12",
      type: "Positive Meniscus",
      nd: 1.74100,
      vd: 52.64,
      indexReference: "d",
      glass: "S-LAL61 (OHARA)",
      role: "Positive partner in G1 front doublet.",
      diagramLabel: "L12",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L13",
      label: "Glass L13",
      type: "Positive Meniscus",
      nd: 1.73400,
      vd: 51.47,
      indexReference: "d",
      glass: "S-LAL59 (OHARA)",
      role: "Positive rear G1 meniscus.",
      diagramLabel: "L13",
    },
    {
      id: 4,
      name: "R21",
      label: "Bonded resin R21",
      type: "Aspheric Resin Layer",
      nd: 1.52970,
      vd: 42.70,
      indexReference: "d",
      glass: "Unmatched (optical resin; source nd and Abbe only)",
      role: "Object-side bonded aspheric resin on L21; not an extra marketed glass piece.",
      diagramLabel: "R21",
      cemented: "H1",
    },
    {
      id: 5,
      name: "L21",
      label: "Glass L21",
      type: "Negative Meniscus",
      nd: 1.80400,
      vd: 46.53,
      indexReference: "d",
      glass: "S-LAH65VS (OHARA)",
      role: "Negative G2 glass substrate bearing front resin.",
      diagramLabel: "L21",
      cemented: "H1",
    },
    {
      id: 6,
      name: "L22",
      label: "Glass L22",
      type: "Biconcave Negative",
      nd: 1.80400,
      vd: 46.53,
      indexReference: "d",
      glass: "S-LAH65VS (OHARA)",
      role: "Negative member of cemented G2 stack.",
      diagramLabel: "L22",
      cemented: "H2",
    },
    {
      id: 7,
      name: "L23",
      label: "Glass L23",
      type: "Biconvex Positive",
      nd: 1.73800,
      vd: 32.33,
      indexReference: "d",
      glass: "S-NBH53V (OHARA)",
      role: "Positive G2 glass substrate bearing rear resin.",
      diagramLabel: "L23",
      cemented: "H2",
    },
    {
      id: 8,
      name: "R23",
      label: "Bonded resin R23",
      type: "Aspheric Resin Layer",
      nd: 1.52970,
      vd: 42.70,
      indexReference: "d",
      glass: "Unmatched (optical resin; source nd and Abbe only)",
      role: "Image-side bonded aspheric resin on L23; not an extra marketed glass piece.",
      diagramLabel: "R23",
      cemented: "H2",
    },
    {
      id: 9,
      name: "L31",
      label: "Glass L31",
      type: "Biconcave Negative",
      nd: 1.73400,
      vd: 51.47,
      indexReference: "d",
      glass: "S-LAL59 (OHARA)",
      role: "Negative G3 focus-doublet member.",
      diagramLabel: "L31",
      cemented: "C3",
    },
    {
      id: 10,
      name: "L32",
      label: "Glass L32",
      type: "Biconvex Positive",
      nd: 1.85883,
      vd: 30.00,
      indexReference: "d",
      glass: "NBFD30 (HOYA)",
      role: "Positive G3 focus-doublet member.",
      diagramLabel: "L32",
      cemented: "C3",
    },
    {
      id: 11,
      name: "L41",
      label: "Glass L41",
      type: "Biconvex Positive (2x Asph)",
      nd: 1.49700,
      vd: 81.54,
      indexReference: "d",
      glass: "S-FPL51 (OHARA)",
      role: "Two-sided low-dispersion G4 glass asphere immediately after the iris.",
      diagramLabel: "L41",
    },
    {
      id: 12,
      name: "L42",
      label: "Glass L42",
      type: "Biconvex Positive",
      nd: 1.59522,
      vd: 67.73,
      indexReference: "d",
      glass: "S-FPM2 (OHARA)",
      role: "Positive member of G4 cemented pair.",
      diagramLabel: "L42",
      cemented: "C4",
    },
    {
      id: 13,
      name: "L43",
      label: "Glass L43",
      type: "Negative Meniscus",
      nd: 1.84666,
      vd: 23.78,
      indexReference: "d",
      glass: "S-TIH53W (OHARA)",
      role: "Negative member of G4 cemented pair.",
      diagramLabel: "L43",
      cemented: "C4",
    },
    {
      id: 14,
      name: "L51",
      label: "Glass L51",
      type: "Biconcave Negative",
      nd: 1.80100,
      vd: 34.97,
      indexReference: "d",
      glass: "S-LAM66 (OHARA)",
      role: "Negative member of G5 cemented pair.",
      diagramLabel: "L51",
      cemented: "C5",
    },
    {
      id: 15,
      name: "L52",
      label: "Glass L52",
      type: "Positive Meniscus",
      nd: 1.92286,
      vd: 20.88,
      indexReference: "d",
      glass: "E-FDS1-W (HOYA)",
      role: "Positive member of G5 cemented pair.",
      diagramLabel: "L52",
      cemented: "C5",
    },
    {
      id: 16,
      name: "L61",
      label: "Glass L61",
      type: "Negative Meniscus",
      nd: 2.00100,
      vd: 29.13,
      indexReference: "d",
      glass: "TAFD55 (HOYA)",
      role: "Negative member of G6 cemented pair.",
      diagramLabel: "L61",
      cemented: "C6",
    },
    {
      id: 17,
      name: "L62",
      label: "Glass L62",
      type: "Positive Meniscus",
      nd: 1.49700,
      vd: 81.61,
      indexReference: "d",
      glass: "FCD1 (HOYA)",
      role: "Low-dispersion positive partner in G6.",
      diagramLabel: "L62",
      cemented: "C6",
    },
    {
      id: 18,
      name: "L63",
      label: "Glass L63",
      type: "Biconvex Positive (2x Asph)",
      nd: 1.49700,
      vd: 81.54,
      indexReference: "d",
      glass: "S-FPL51 (OHARA)",
      role: "Two-sided low-dispersion final glass asphere.",
      diagramLabel: "L63",
    },
  ],

  surfaces: [
    { label: "1", R: 349.940, d: 2.17, sd: 30, medium: 1 },
    { label: "2", R: 125.000, d: 4.08, sd: 30, medium: 2 },
    { label: "3", R: 303.720, d: 0.15, sd: 30 },
    { label: "4", R: 63.693, d: 6.42, sd: 27.5, medium: 3 },
    { label: "5", R: 198.470, sd: 27.5 },
    { label: "6", R: 123.440, d: 0.10, sd: 18, medium: 4, asphere: { K: 0, A4: 1.55019E-05, A6: -2.22450E-08, A8: 2.51370E-11, A10: 1.87942E-15 } },
    { label: "7", R: 68.456, d: 1.50, sd: 18, medium: 5 },
    { label: "8", R: 16.537, d: 8.56, sd: 13 },
    { label: "9", R: -51.212, d: 1.20, sd: 12.8, medium: 6 },
    { label: "10", R: 66.763, d: 5.00, sd: 12.8, medium: 7 },
    { label: "11", R: -47.401, d: 0.12, sd: 12.8, medium: 8 },
    { label: "12", R: -44.020, sd: 12.8, asphere: { K: 0, A4: 3.29948E-06, A6: -4.54242E-09, A8: -6.26158E-11, A10: 3.89206E-13 } },
    { label: "13", R: -33.451, d: 0.90, sd: 12.3, medium: 9 },
    { label: "14", R: 33.451, d: 3.75, sd: 12.3, medium: 10 },
    { label: "15", R: -424.930, sd: 12.3 },
    { label: "STO", R: "flat", d: 1.40 },
    { label: "17", R: 41.636, d: 6.20, sd: 14.5, medium: 11, asphere: { K: 0, A4: -9.95529E-06, A6: -2.30967E-09, A8: -2.60998E-11, A10: 9.49283E-14 } },
    { label: "18", R: -62.583, d: 0.20, sd: 14.5, asphere: { K: 0, A4: -1.02858E-06, A6: -2.30427E-09, A8: -3.63509E-11, A10: 9.32441E-14 } },
    { label: "19", R: 75.999, d: 6.88, sd: 14.5, medium: 12 },
    { label: "20", R: -33.020, d: 1.21, sd: 14.5, medium: 13 },
    { label: "21", R: -51.212, sd: 14.5 },
    { label: "22", R: -140.160, d: 1.20, sd: 13, medium: 14 },
    { label: "23", R: 22.069, d: 4.32, sd: 13, medium: 15 },
    { label: "24", R: 53.657, sd: 13 },
    { label: "25", R: 43.199, d: 1.10, sd: 13.3, medium: 16 },
    { label: "26", R: 19.825, d: 6.30, sd: 13.3, medium: 17 },
    { label: "27", R: 116.850, d: 0.32, sd: 13.3 },
    { label: "28", R: 47.716, d: 7.65, sd: 14.5, medium: 18, asphere: { K: 0, A4: -3.22716E-06, A6: 5.53584E-09, A8: -3.85931E-11, A10: 8.74751E-14 } },
    { label: "29", R: -33.842, sd: 14.5, asphere: { K: 0, A4: 1.10134E-06, A6: -1.08719E-08, A8: 2.37398E-12, A10: -1.65988E-13 } },
  ],

  zoom: {
  "stations": [
    {
      "focalLengthMm": 16.5,
      "label": "Source wide",
      "published": true
    },
    {
      "focalLengthMm": 16.59256726090004,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 16.731141858303218,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 16.871074379817475,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 17.01235568519096,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 17.154977759906107,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 17.298933643384835,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 17.444217363450086,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 17.59082387642365,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 17.738749012309693,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 17.887989424576105,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 18.03854254409887,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 18.190406536882193,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 18.3435802652087,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 18.49806325191037,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 18.65385564748299,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 18.81095819979551,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 18.969372226170826,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 19.129099587636837,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 19.290142665166208,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 19.452504337741455,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 19.61618796209712,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 19.78119735400522,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 19.947536770982726,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 20.115210896310558,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 20.284224824264616,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 20.45458404646739,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 20.626294439277647,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 20.799362252142593,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 20.973794096843612,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 21.149596937572937,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 21.326778081783544,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 21.505345171759856,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 21.685306176861115,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 21.866669386393372,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 22.049443403069688,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 22.233637137021365,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 22.41925980032637,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 22.606320902023555,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 22.794830243584,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 22.984797914813015,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 23.176234290158714,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 23.3691500254045,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 23.563556054725233,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 23.759463588088032,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 23.956884108980155,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 24.155829372448345,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 24.35631140343442,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 24.558342495393987,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 24.761935209185573,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 24.96710237221874,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 25.173857077850965,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 25.38221268502323,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 25.59218281812583,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 25.803781367086234,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 26.017022487671674,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 26.231920601999697,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 26.44849039925061,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 26.66674683657651,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 26.88670514020168,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 27.108380806709956,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 27.331789604515325,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 27.55694757551203,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 27.783871036900983,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 28,
      "label": "Source middle",
      "published": true
    },
    {
      "focalLengthMm": 28.246469609100888,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 28.48253508247895,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 28.7207950099295,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 28.961271799350676,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 29.203988263617315,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 29.448967624489082,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 29.696233516741906,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 29.945809992520257,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 30.197721525908747,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 30.4519930177223,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 30.708649800513438,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 30.967717643796853,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 31.229222759490792,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 31.49319180757537,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 31.7596519019686,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 32.02863061662062,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 32.3001559918274,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 32.57425654076528,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 32.85096125624772,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 33.13029961770656,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 33.412301598399566,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 33.69699767284706,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 33.98441882449986,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 34.274596553642205,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 34.56756288553169,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 34.8633503787812,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 35.16199213398495,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 35.463521802593824,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 35.76797359604353,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 36.07538229514023,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 36.385783259708326,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 36.69921243850555,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 37.01570637941004,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 37.335302239885756,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 37.65803779773093,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 37.98395146211683,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 38.313082284921734,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 38.645469972367984,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 38.98115489696798,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 39.32017810978705,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 39.662581353030085,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 40.00840707295994,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 40.357698433155896,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 40.710499328120015,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 41.06685439724064,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 41.42680903912211,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 41.79040942628941,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 42.15770252027874,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 42.52873608712272,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 42.90355871324236,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 43.2822198217552,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 43.66476968921206,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 44.05125946277356,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 44.44174117783894,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 44.83626777613984,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 45.23489312431155,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 45.63767203295655,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 46.04466027621305,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 46.455914611844264,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 46.87149280186307,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 47.29145363370779,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 47.71585694198539,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 48.14476363079967,
      "label": "Calculated infinity",
      "published": false
    },
    {
      "focalLengthMm": 48.6,
      "label": "Source tele",
      "published": true
    }
  ],
  "step": 0.000244140625
},
  focus: {
  "closeFocusM": 1000000000000000,
  "description": "Infinity-only reconstruction from signed E1. Three published source states are exact. Calculated G3 positions between them compensate paraxial focus while the other gaps interpolate; no factory cam or finite-focus prescription is claimed."
},
  gaps: {
  "5": {
    "label": "D1",
    "values": [
      [
        1.25,
        1.25
      ],
      [
        1.390328125,
        1.390328125
      ],
      [
        1.53065625,
        1.53065625
      ],
      [
        1.670984375,
        1.670984375
      ],
      [
        1.8113125,
        1.8113125
      ],
      [
        1.951640625,
        1.951640625
      ],
      [
        2.09196875,
        2.09196875
      ],
      [
        2.2322968750000003,
        2.2322968750000003
      ],
      [
        2.372625,
        2.372625
      ],
      [
        2.512953125,
        2.512953125
      ],
      [
        2.65328125,
        2.65328125
      ],
      [
        2.793609375,
        2.793609375
      ],
      [
        2.9339375,
        2.9339375
      ],
      [
        3.074265625,
        3.074265625
      ],
      [
        3.21459375,
        3.21459375
      ],
      [
        3.354921875,
        3.354921875
      ],
      [
        3.49525,
        3.49525
      ],
      [
        3.635578125,
        3.635578125
      ],
      [
        3.77590625,
        3.77590625
      ],
      [
        3.916234375,
        3.916234375
      ],
      [
        4.0565625,
        4.0565625
      ],
      [
        4.196890625,
        4.196890625
      ],
      [
        4.33721875,
        4.33721875
      ],
      [
        4.477546875,
        4.477546875
      ],
      [
        4.617875,
        4.617875
      ],
      [
        4.758203125,
        4.758203125
      ],
      [
        4.89853125,
        4.89853125
      ],
      [
        5.038859375,
        5.038859375
      ],
      [
        5.1791875,
        5.1791875
      ],
      [
        5.319515625,
        5.319515625
      ],
      [
        5.45984375,
        5.45984375
      ],
      [
        5.600171875,
        5.600171875
      ],
      [
        5.7405,
        5.7405
      ],
      [
        5.880828125,
        5.880828125
      ],
      [
        6.02115625,
        6.02115625
      ],
      [
        6.161484375,
        6.161484375
      ],
      [
        6.3018125,
        6.3018125
      ],
      [
        6.4421406249999995,
        6.4421406249999995
      ],
      [
        6.58246875,
        6.58246875
      ],
      [
        6.722796875,
        6.722796875
      ],
      [
        6.863125,
        6.863125
      ],
      [
        7.003453125,
        7.003453125
      ],
      [
        7.14378125,
        7.14378125
      ],
      [
        7.284109375,
        7.284109375
      ],
      [
        7.4244375,
        7.4244375
      ],
      [
        7.564765625,
        7.564765625
      ],
      [
        7.70509375,
        7.70509375
      ],
      [
        7.8454218749999995,
        7.8454218749999995
      ],
      [
        7.9857499999999995,
        7.9857499999999995
      ],
      [
        8.126078125,
        8.126078125
      ],
      [
        8.26640625,
        8.26640625
      ],
      [
        8.406734375,
        8.406734375
      ],
      [
        8.5470625,
        8.5470625
      ],
      [
        8.687390624999999,
        8.687390624999999
      ],
      [
        8.82771875,
        8.82771875
      ],
      [
        8.968046875,
        8.968046875
      ],
      [
        9.108375,
        9.108375
      ],
      [
        9.248703125,
        9.248703125
      ],
      [
        9.38903125,
        9.38903125
      ],
      [
        9.529359375,
        9.529359375
      ],
      [
        9.6696875,
        9.6696875
      ],
      [
        9.810015625,
        9.810015625
      ],
      [
        9.95034375,
        9.95034375
      ],
      [
        10.090671875,
        10.090671875
      ],
      [
        10.231,
        10.231
      ],
      [
        10.60559375,
        10.60559375
      ],
      [
        10.9801875,
        10.9801875
      ],
      [
        11.35478125,
        11.35478125
      ],
      [
        11.729375000000001,
        11.729375000000001
      ],
      [
        12.10396875,
        12.10396875
      ],
      [
        12.4785625,
        12.4785625
      ],
      [
        12.853156250000001,
        12.853156250000001
      ],
      [
        13.22775,
        13.22775
      ],
      [
        13.60234375,
        13.60234375
      ],
      [
        13.9769375,
        13.9769375
      ],
      [
        14.351531249999999,
        14.351531249999999
      ],
      [
        14.726125,
        14.726125
      ],
      [
        15.100718749999999,
        15.100718749999999
      ],
      [
        15.475312500000001,
        15.475312500000001
      ],
      [
        15.84990625,
        15.84990625
      ],
      [
        16.2245,
        16.2245
      ],
      [
        16.59909375,
        16.59909375
      ],
      [
        16.973687499999997,
        16.973687499999997
      ],
      [
        17.34828125,
        17.34828125
      ],
      [
        17.722875,
        17.722875
      ],
      [
        18.097468749999997,
        18.097468749999997
      ],
      [
        18.4720625,
        18.4720625
      ],
      [
        18.84665625,
        18.84665625
      ],
      [
        19.221249999999998,
        19.221249999999998
      ],
      [
        19.59584375,
        19.59584375
      ],
      [
        19.9704375,
        19.9704375
      ],
      [
        20.345031249999998,
        20.345031249999998
      ],
      [
        20.719625,
        20.719625
      ],
      [
        21.09421875,
        21.09421875
      ],
      [
        21.4688125,
        21.4688125
      ],
      [
        21.84340625,
        21.84340625
      ],
      [
        22.218,
        22.218
      ],
      [
        22.59259375,
        22.59259375
      ],
      [
        22.9671875,
        22.9671875
      ],
      [
        23.34178125,
        23.34178125
      ],
      [
        23.716375,
        23.716375
      ],
      [
        24.090968750000002,
        24.090968750000002
      ],
      [
        24.465562499999997,
        24.465562499999997
      ],
      [
        24.84015625,
        24.84015625
      ],
      [
        25.214749999999995,
        25.214749999999995
      ],
      [
        25.589343749999998,
        25.589343749999998
      ],
      [
        25.9639375,
        25.9639375
      ],
      [
        26.338531249999996,
        26.338531249999996
      ],
      [
        26.713124999999998,
        26.713124999999998
      ],
      [
        27.08771875,
        27.08771875
      ],
      [
        27.462312499999996,
        27.462312499999996
      ],
      [
        27.83690625,
        27.83690625
      ],
      [
        28.211499999999997,
        28.211499999999997
      ],
      [
        28.586093749999996,
        28.586093749999996
      ],
      [
        28.9606875,
        28.9606875
      ],
      [
        29.335281249999998,
        29.335281249999998
      ],
      [
        29.709874999999997,
        29.709874999999997
      ],
      [
        30.08446875,
        30.08446875
      ],
      [
        30.459062499999998,
        30.459062499999998
      ],
      [
        30.833656249999997,
        30.833656249999997
      ],
      [
        31.20825,
        31.20825
      ],
      [
        31.58284375,
        31.58284375
      ],
      [
        31.957437499999997,
        31.957437499999997
      ],
      [
        32.33203125,
        32.33203125
      ],
      [
        32.706624999999995,
        32.706624999999995
      ],
      [
        33.081218750000005,
        33.081218750000005
      ],
      [
        33.4558125,
        33.4558125
      ],
      [
        33.83040625,
        33.83040625
      ],
      [
        34.205,
        34.205
      ]
    ]
  },
  "12": {
    "label": "D2",
    "values": [
      [
        6.218,
        6.218
      ],
      [
        6.424023883060576,
        6.424023883060576
      ],
      [
        6.6201776855054595,
        6.6201776855054595
      ],
      [
        6.80662783923412,
        6.80662783923412
      ],
      [
        6.983660843644344,
        6.983660843644344
      ],
      [
        7.151551030713958,
        7.151551030713958
      ],
      [
        7.310561238105408,
        7.310561238105408
      ],
      [
        7.460943435155223,
        7.460943435155223
      ],
      [
        7.602939305782397,
        7.602939305782397
      ],
      [
        7.73678079193518,
        7.73678079193518
      ],
      [
        7.862690600838631,
        7.862690600838631
      ],
      [
        7.980882678981752,
        7.980882678981752
      ],
      [
        8.091562655501537,
        8.091562655501537
      ],
      [
        8.194928257366946,
        8.194928257366946
      ],
      [
        8.291169698545108,
        8.291169698545108
      ],
      [
        8.380470045128003,
        8.380470045128003
      ],
      [
        8.463005558222232,
        8.463005558222232
      ],
      [
        8.538946016242841,
        8.538946016242841
      ],
      [
        8.608455018109138,
        8.608455018109138
      ],
      [
        8.671690268710993,
        8.671690268710993
      ],
      [
        8.72880384789869,
        8.72880384789869
      ],
      [
        8.779942464143929,
        8.779942464143929
      ],
      [
        8.825247693924798,
        8.825247693924798
      ],
      [
        8.864856207803733,
        8.864856207803733
      ],
      [
        8.898899984086963,
        8.898899984086963
      ],
      [
        8.927506510886559,
        8.927506510886559
      ],
      [
        8.950798977340332,
        8.950798977340332
      ],
      [
        8.968896454687606,
        8.968896454687606
      ],
      [
        8.981914067845729,
        8.981914067845729
      ],
      [
        8.989963158083135,
        8.989963158083135
      ],
      [
        8.99315143734266,
        8.99315143734266
      ],
      [
        8.991583134724852,
        8.991583134724852
      ],
      [
        8.985359135609013,
        8.985359135609013
      ],
      [
        8.974577113850504,
        8.974577113850504
      ],
      [
        8.959331657465514,
        8.959331657465514
      ],
      [
        8.939714388185049,
        8.939714388185049
      ],
      [
        8.915814075232248,
        8.915814075232248
      ],
      [
        8.88771674365476,
        8.88771674365476
      ],
      [
        8.855505777520277,
        8.855505777520277
      ],
      [
        8.819262018263759,
        8.819262018263759
      ],
      [
        8.779063858455174,
        8.779063858455174
      ],
      [
        8.734987331239147,
        8.734987331239147
      ],
      [
        8.687106195682071,
        8.687106195682071
      ],
      [
        8.635492018246758,
        8.635492018246758
      ],
      [
        8.580214250600953,
        8.580214250600953
      ],
      [
        8.521340303953181,
        8.521340303953181
      ],
      [
        8.458935620097122,
        8.458935620097122
      ],
      [
        8.393063739334949,
        8.393063739334949
      ],
      [
        8.323786365439311,
        8.323786365439311
      ],
      [
        8.251163427804464,
        8.251163427804464
      ],
      [
        8.17525314092747,
        8.17525314092747
      ],
      [
        8.096112061352423,
        8.096112061352423
      ],
      [
        8.013795142203254,
        8.013795142203254
      ],
      [
        7.928355785421822,
        7.928355785421822
      ],
      [
        7.839845891823719,
        7.839845891823719
      ],
      [
        7.748315909075055,
        7.748315909075055
      ],
      [
        7.6538148776900075,
        7.6538148776900075
      ],
      [
        7.556390475141337,
        7.556390475141337
      ],
      [
        7.456089058172573,
        7.456089058172573
      ],
      [
        7.352955703394561,
        7.352955703394561
      ],
      [
        7.24703424624456,
        7.24703424624456
      ],
      [
        7.13836731838271,
        7.13836731838271
      ],
      [
        7.026996383595502,
        7.026996383595502
      ],
      [
        6.912961772272702,
        6.912961772272702
      ],
      [
        6.796,
        6.796
      ],
      [
        6.86844045825248,
        6.86844045825248
      ],
      [
        6.93846694739158,
        6.93846694739158
      ],
      [
        7.006419122646734,
        7.006419122646734
      ],
      [
        7.072333106133143,
        7.072333106133143
      ],
      [
        7.136244226470876,
        7.136244226470876
      ],
      [
        7.1981870429687245,
        7.1981870429687245
      ],
      [
        7.258195368934323,
        7.258195368934323
      ],
      [
        7.316302294150333,
        7.316302294150333
      ],
      [
        7.372540206553135,
        7.372540206553135
      ],
      [
        7.426940813149345,
        7.426940813149345
      ],
      [
        7.479535160203363,
        7.479535160203363
      ],
      [
        7.530353652728061,
        7.530353652728061
      ],
      [
        7.579426073307713,
        7.579426073307713
      ],
      [
        7.626781600282433,
        7.626781600282433
      ],
      [
        7.672448825321538,
        7.672448825321538
      ],
      [
        7.716455770410247,
        7.716455770410247
      ],
      [
        7.758829904276103,
        7.758829904276103
      ],
      [
        7.799598158277051,
        7.799598158277051
      ],
      [
        7.838786941774157,
        7.838786941774157
      ],
      [
        7.876422157009986,
        7.876422157009986
      ],
      [
        7.912529213512873,
        7.912529213512873
      ],
      [
        7.947133042046364,
        7.947133042046364
      ],
      [
        7.980258108122144,
        7.980258108122144
      ],
      [
        8.011928425094363,
        8.011928425094363
      ],
      [
        8.042167566851434,
        8.042167566851434
      ],
      [
        8.070998680122159,
        8.070998680122159
      ],
      [
        8.09844449641088,
        8.09844449641088
      ],
      [
        8.124527343576462,
        8.124527343576462
      ],
      [
        8.149269157069217,
        8.149269157069217
      ],
      [
        8.172691490838908,
        8.172691490838908
      ],
      [
        8.194815527927059,
        8.194815527927059
      ],
      [
        8.215662090755393,
        8.215662090755393
      ],
      [
        8.235251651122356,
        8.235251651122356
      ],
      [
        8.253604339919162,
        8.253604339919162
      ],
      [
        8.270739956575852,
        8.270739956575852
      ],
      [
        8.28667797824798,
        8.28667797824798
      ],
      [
        8.301437568753727,
        8.301437568753727
      ],
      [
        8.315037587271085,
        8.315037587271085
      ],
      [
        8.327496596804192,
        8.327496596804192
      ],
      [
        8.338832872427696,
        8.338832872427696
      ],
      [
        8.349064409317675,
        8.349064409317675
      ],
      [
        8.358208930577064,
        8.358208930577064
      ],
      [
        8.366283894863704,
        8.366283894863704
      ],
      [
        8.373306503828273,
        8.373306503828273
      ],
      [
        8.379293709369545,
        8.379293709369545
      ],
      [
        8.384262220713952,
        8.384262220713952
      ],
      [
        8.388228511326249,
        8.388228511326249
      ],
      [
        8.391208825657495,
        8.391208825657495
      ],
      [
        8.393219185737118,
        8.393219185737118
      ],
      [
        8.394275397614722,
        8.394275397614722
      ],
      [
        8.39439305765766,
        8.39439305765766
      ],
      [
        8.393587558710003,
        8.393587558710003
      ],
      [
        8.391874096118483,
        8.391874096118483
      ],
      [
        8.389267673630414,
        8.389267673630414
      ],
      [
        8.385783109169145,
        8.385783109169145
      ],
      [
        8.381435040491578,
        8.381435040491578
      ],
      [
        8.376237930732993,
        8.376237930732993
      ],
      [
        8.370206073843455,
        8.370206073843455
      ],
      [
        8.363353599920458,
        8.363353599920458
      ],
      [
        8.355694480442663,
        8.355694480442663
      ],
      [
        8.347242533408062,
        8.347242533408062
      ],
      [
        8.338011428381664,
        8.338011428381664
      ],
      [
        8.328014691456387,
        8.328014691456387
      ],
      [
        8.317,
        8.317
      ]
    ]
  },
  "15": {
    "label": "D3",
    "values": [
      [
        27.029,
        27.029
      ],
      [
        26.589007366939427,
        26.589007366939427
      ],
      [
        26.15888481449454,
        26.15888481449454
      ],
      [
        25.738465910765882,
        25.738465910765882
      ],
      [
        25.327464156355653,
        25.327464156355653
      ],
      [
        24.92560521928604,
        24.92560521928604
      ],
      [
        24.532626261894592,
        24.532626261894592
      ],
      [
        24.148275314844774,
        24.148275314844774
      ],
      [
        23.7723106942176,
        23.7723106942176
      ],
      [
        23.404500458064817,
        23.404500458064817
      ],
      [
        23.04462189916137,
        23.04462189916137
      ],
      [
        22.69246107101825,
        22.69246107101825
      ],
      [
        22.347812344498465,
        22.347812344498465
      ],
      [
        22.010477992633056,
        22.010477992633056
      ],
      [
        21.680267801454896,
        21.680267801454896
      ],
      [
        21.356998704871998,
        21.356998704871998
      ],
      [
        21.040494441777767,
        21.040494441777767
      ],
      [
        20.73058523375716,
        20.73058523375716
      ],
      [
        20.427107481890864,
        20.427107481890864
      ],
      [
        20.12990348128901,
        20.12990348128901
      ],
      [
        19.83882115210131,
        19.83882115210131
      ],
      [
        19.553713785856075,
        19.553713785856075
      ],
      [
        19.274439806075204,
        19.274439806075204
      ],
      [
        19.000862542196266,
        19.000862542196266
      ],
      [
        18.732850015913037,
        18.732850015913037
      ],
      [
        18.470274739113442,
        18.470274739113442
      ],
      [
        18.213013522659672,
        18.213013522659672
      ],
      [
        17.960947295312394,
        17.960947295312394
      ],
      [
        17.713960932154272,
        17.713960932154272
      ],
      [
        17.471943091916863,
        17.471943091916863
      ],
      [
        17.234786062657342,
        17.234786062657342
      ],
      [
        17.002385615275152,
        17.002385615275152
      ],
      [
        16.77464086439099,
        16.77464086439099
      ],
      [
        16.551454136149495,
        16.551454136149495
      ],
      [
        16.332730842534488,
        16.332730842534488
      ],
      [
        16.118379361814952,
        16.118379361814952
      ],
      [
        15.90831092476775,
        15.90831092476775
      ],
      [
        15.70243950634524,
        15.70243950634524
      ],
      [
        15.500681722479726,
        15.500681722479726
      ],
      [
        15.302956731736241,
        15.302956731736241
      ],
      [
        15.109186141544829,
        15.109186141544829
      ],
      [
        14.919293918760857,
        14.919293918760857
      ],
      [
        14.733206304317928,
        14.733206304317928
      ],
      [
        14.550851731753244,
        14.550851731753244
      ],
      [
        14.372160749399047,
        14.372160749399047
      ],
      [
        14.19706594604682,
        14.19706594604682
      ],
      [
        14.025501879902876,
        14.025501879902876
      ],
      [
        13.857405010665055,
        13.857405010665055
      ],
      [
        13.69271363456069,
        13.69271363456069
      ],
      [
        13.531367822195538,
        13.531367822195538
      ],
      [
        13.373309359072529,
        13.373309359072529
      ],
      [
        13.218481688647575,
        13.218481688647575
      ],
      [
        13.066829857796748,
        13.066829857796748
      ],
      [
        12.91830046457818,
        12.91830046457818
      ],
      [
        12.772841608176282,
        12.772841608176282
      ],
      [
        12.630402840924944,
        12.630402840924944
      ],
      [
        12.490935122309992,
        12.490935122309992
      ],
      [
        12.354390774858661,
        12.354390774858661
      ],
      [
        12.220723441827428,
        12.220723441827428
      ],
      [
        12.089888046605438,
        12.089888046605438
      ],
      [
        11.96184075375544,
        11.96184075375544
      ],
      [
        11.83653893161729,
        11.83653893161729
      ],
      [
        11.713941116404499,
        11.713941116404499
      ],
      [
        11.5940069777273,
        11.5940069777273
      ],
      [
        11.477,
        11.477
      ],
      [
        11.312278291747521,
        11.312278291747521
      ],
      [
        11.149970552608423,
        11.149970552608423
      ],
      [
        10.989737127353266,
        10.989737127353266
      ],
      [
        10.83154189386686,
        10.83154189386686
      ],
      [
        10.675349523529125,
        10.675349523529125
      ],
      [
        10.521125457031275,
        10.521125457031275
      ],
      [
        10.368835881065678,
        10.368835881065678
      ],
      [
        10.218447705849666,
        10.218447705849666
      ],
      [
        10.069928543446867,
        10.069928543446867
      ],
      [
        9.923246686850657,
        9.923246686850657
      ],
      [
        9.778371089796636,
        9.778371089796636
      ],
      [
        9.635271347271939,
        9.635271347271939
      ],
      [
        9.493917676692288,
        9.493917676692288
      ],
      [
        9.354280899717569,
        9.354280899717569
      ],
      [
        9.216332424678463,
        9.216332424678463
      ],
      [
        9.080044229589753,
        9.080044229589753
      ],
      [
        8.945388845723897,
        8.945388845723897
      ],
      [
        8.81233934172295,
        8.81233934172295
      ],
      [
        8.680869308225844,
        8.680869308225844
      ],
      [
        8.550952842990014,
        8.550952842990014
      ],
      [
        8.422564536487126,
        8.422564536487126
      ],
      [
        8.295679457953636,
        8.295679457953636
      ],
      [
        8.170273141877857,
        8.170273141877857
      ],
      [
        8.046321574905637,
        8.046321574905637
      ],
      [
        7.9238011831485675,
        7.9238011831485675
      ],
      [
        7.802688819877841,
        7.802688819877841
      ],
      [
        7.682961753589121,
        7.682961753589121
      ],
      [
        7.564597656423539,
        7.564597656423539
      ],
      [
        7.447574592930783,
        7.447574592930783
      ],
      [
        7.331871009161093,
        7.331871009161093
      ],
      [
        7.217465722072941,
        7.217465722072941
      ],
      [
        7.104337909244608,
        7.104337909244608
      ],
      [
        6.992467098877645,
        6.992467098877645
      ],
      [
        6.881833160080838,
        6.881833160080838
      ],
      [
        6.772416293424149,
        6.772416293424149
      ],
      [
        6.66419702175202,
        6.66419702175202
      ],
      [
        6.557156181246274,
        6.557156181246274
      ],
      [
        6.451274912728915,
        6.451274912728915
      ],
      [
        6.346534653195809,
        6.346534653195809
      ],
      [
        6.242917127572303,
        6.242917127572303
      ],
      [
        6.140404340682323,
        6.140404340682323
      ],
      [
        6.038978569422936,
        6.038978569422936
      ],
      [
        5.938622355136296,
        5.938622355136296
      ],
      [
        5.839318496171726,
        5.839318496171726
      ],
      [
        5.741050040630455,
        5.741050040630455
      ],
      [
        5.643800279286047,
        5.643800279286047
      ],
      [
        5.547552738673753,
        5.547552738673753
      ],
      [
        5.452291174342504,
        5.452291174342504
      ],
      [
        5.357999564262881,
        5.357999564262881
      ],
      [
        5.264662102385278,
        5.264662102385278
      ],
      [
        5.1722631923423386,
        5.1722631923423386
      ],
      [
        5.080787441289997,
        5.080787441289997
      ],
      [
        4.990219653881516,
        4.990219653881516
      ],
      [
        4.900544826369586,
        4.900544826369586
      ],
      [
        4.811748140830856,
        4.811748140830856
      ],
      [
        4.723814959508422,
        4.723814959508422
      ],
      [
        4.636730819267008,
        4.636730819267008
      ],
      [
        4.550481426156543,
        4.550481426156543
      ],
      [
        4.465052650079542,
        4.465052650079542
      ],
      [
        4.380430519557336,
        4.380430519557336
      ],
      [
        4.296601216591938,
        4.296601216591938
      ],
      [
        4.213551071618335,
        4.213551071618335
      ],
      [
        4.131266558543613,
        4.131266558543613
      ],
      [
        4.05,
        4.05
      ]
    ]
  },
  "21": {
    "label": "D4",
    "values": [
      [
        1.491,
        1.491
      ],
      [
        1.603609375,
        1.603609375
      ],
      [
        1.7162187500000001,
        1.7162187500000001
      ],
      [
        1.8288281250000002,
        1.8288281250000002
      ],
      [
        1.9414375000000001,
        1.9414375000000001
      ],
      [
        2.054046875,
        2.054046875
      ],
      [
        2.16665625,
        2.16665625
      ],
      [
        2.2792656250000003,
        2.2792656250000003
      ],
      [
        2.391875,
        2.391875
      ],
      [
        2.5044843750000005,
        2.5044843750000005
      ],
      [
        2.6170937500000004,
        2.6170937500000004
      ],
      [
        2.7297031250000003,
        2.7297031250000003
      ],
      [
        2.8423125000000002,
        2.8423125000000002
      ],
      [
        2.954921875,
        2.954921875
      ],
      [
        3.06753125,
        3.06753125
      ],
      [
        3.180140625,
        3.180140625
      ],
      [
        3.2927500000000003,
        3.2927500000000003
      ],
      [
        3.405359375,
        3.405359375
      ],
      [
        3.5179687500000005,
        3.5179687500000005
      ],
      [
        3.630578125,
        3.630578125
      ],
      [
        3.7431875000000003,
        3.7431875000000003
      ],
      [
        3.8557968750000002,
        3.8557968750000002
      ],
      [
        3.96840625,
        3.96840625
      ],
      [
        4.081015625,
        4.081015625
      ],
      [
        4.193625,
        4.193625
      ],
      [
        4.306234375000001,
        4.306234375000001
      ],
      [
        4.418843750000001,
        4.418843750000001
      ],
      [
        4.5314531250000005,
        4.5314531250000005
      ],
      [
        4.6440625,
        4.6440625
      ],
      [
        4.756671875,
        4.756671875
      ],
      [
        4.86928125,
        4.86928125
      ],
      [
        4.981890625,
        4.981890625
      ],
      [
        5.0945,
        5.0945
      ],
      [
        5.207109375,
        5.207109375
      ],
      [
        5.319718750000001,
        5.319718750000001
      ],
      [
        5.432328125,
        5.432328125
      ],
      [
        5.5449375000000005,
        5.5449375000000005
      ],
      [
        5.657546875,
        5.657546875
      ],
      [
        5.77015625,
        5.77015625
      ],
      [
        5.882765625000001,
        5.882765625000001
      ],
      [
        5.995375,
        5.995375
      ],
      [
        6.107984375,
        6.107984375
      ],
      [
        6.220593750000001,
        6.220593750000001
      ],
      [
        6.333203125,
        6.333203125
      ],
      [
        6.4458125,
        6.4458125
      ],
      [
        6.5584218750000005,
        6.5584218750000005
      ],
      [
        6.67103125,
        6.67103125
      ],
      [
        6.783640625,
        6.783640625
      ],
      [
        6.89625,
        6.89625
      ],
      [
        7.008859375,
        7.008859375
      ],
      [
        7.121468750000001,
        7.121468750000001
      ],
      [
        7.234078125,
        7.234078125
      ],
      [
        7.346687500000001,
        7.346687500000001
      ],
      [
        7.459296875000001,
        7.459296875000001
      ],
      [
        7.5719062500000005,
        7.5719062500000005
      ],
      [
        7.684515625,
        7.684515625
      ],
      [
        7.797125,
        7.797125
      ],
      [
        7.909734375,
        7.909734375
      ],
      [
        8.022343750000001,
        8.022343750000001
      ],
      [
        8.134953125000001,
        8.134953125000001
      ],
      [
        8.2475625,
        8.2475625
      ],
      [
        8.360171874999999,
        8.360171874999999
      ],
      [
        8.47278125,
        8.47278125
      ],
      [
        8.585390625,
        8.585390625
      ],
      [
        8.698,
        8.698
      ],
      [
        8.774000000000001,
        8.774000000000001
      ],
      [
        8.850000000000001,
        8.850000000000001
      ],
      [
        8.926,
        8.926
      ],
      [
        9.002,
        9.002
      ],
      [
        9.078,
        9.078
      ],
      [
        9.154,
        9.154
      ],
      [
        9.23,
        9.23
      ],
      [
        9.306000000000001,
        9.306000000000001
      ],
      [
        9.382000000000001,
        9.382000000000001
      ],
      [
        9.458,
        9.458
      ],
      [
        9.534,
        9.534
      ],
      [
        9.610000000000001,
        9.610000000000001
      ],
      [
        9.686,
        9.686
      ],
      [
        9.762,
        9.762
      ],
      [
        9.838,
        9.838
      ],
      [
        9.914,
        9.914
      ],
      [
        9.99,
        9.99
      ],
      [
        10.065999999999999,
        10.065999999999999
      ],
      [
        10.142,
        10.142
      ],
      [
        10.218,
        10.218
      ],
      [
        10.294,
        10.294
      ],
      [
        10.370000000000001,
        10.370000000000001
      ],
      [
        10.446,
        10.446
      ],
      [
        10.522,
        10.522
      ],
      [
        10.598,
        10.598
      ],
      [
        10.674,
        10.674
      ],
      [
        10.75,
        10.75
      ],
      [
        10.826,
        10.826
      ],
      [
        10.902000000000001,
        10.902000000000001
      ],
      [
        10.978,
        10.978
      ],
      [
        11.053999999999998,
        11.053999999999998
      ],
      [
        11.129999999999999,
        11.129999999999999
      ],
      [
        11.206,
        11.206
      ],
      [
        11.282,
        11.282
      ],
      [
        11.358,
        11.358
      ],
      [
        11.434,
        11.434
      ],
      [
        11.51,
        11.51
      ],
      [
        11.586,
        11.586
      ],
      [
        11.662,
        11.662
      ],
      [
        11.738,
        11.738
      ],
      [
        11.814,
        11.814
      ],
      [
        11.889999999999999,
        11.889999999999999
      ],
      [
        11.966,
        11.966
      ],
      [
        12.042,
        12.042
      ],
      [
        12.117999999999999,
        12.117999999999999
      ],
      [
        12.193999999999999,
        12.193999999999999
      ],
      [
        12.27,
        12.27
      ],
      [
        12.346,
        12.346
      ],
      [
        12.422,
        12.422
      ],
      [
        12.498000000000001,
        12.498000000000001
      ],
      [
        12.573999999999998,
        12.573999999999998
      ],
      [
        12.649999999999999,
        12.649999999999999
      ],
      [
        12.725999999999999,
        12.725999999999999
      ],
      [
        12.802,
        12.802
      ],
      [
        12.878,
        12.878
      ],
      [
        12.954,
        12.954
      ],
      [
        13.03,
        13.03
      ],
      [
        13.106,
        13.106
      ],
      [
        13.182,
        13.182
      ],
      [
        13.258,
        13.258
      ],
      [
        13.334,
        13.334
      ],
      [
        13.409999999999998,
        13.409999999999998
      ],
      [
        13.485999999999999,
        13.485999999999999
      ],
      [
        13.562,
        13.562
      ]
    ]
  },
  "24": {
    "label": "D5",
    "values": [
      [
        13.817,
        13.817
      ],
      [
        13.704390625,
        13.704390625
      ],
      [
        13.59178125,
        13.59178125
      ],
      [
        13.479171875,
        13.479171875
      ],
      [
        13.3665625,
        13.3665625
      ],
      [
        13.253953124999999,
        13.253953124999999
      ],
      [
        13.141343749999999,
        13.141343749999999
      ],
      [
        13.028734374999999,
        13.028734374999999
      ],
      [
        12.916125,
        12.916125
      ],
      [
        12.803515625000001,
        12.803515625000001
      ],
      [
        12.690906250000001,
        12.690906250000001
      ],
      [
        12.578296875000001,
        12.578296875000001
      ],
      [
        12.465687500000001,
        12.465687500000001
      ],
      [
        12.353078125,
        12.353078125
      ],
      [
        12.24046875,
        12.24046875
      ],
      [
        12.127859375,
        12.127859375
      ],
      [
        12.01525,
        12.01525
      ],
      [
        11.902640625,
        11.902640625
      ],
      [
        11.79003125,
        11.79003125
      ],
      [
        11.677421875,
        11.677421875
      ],
      [
        11.5648125,
        11.5648125
      ],
      [
        11.452203125,
        11.452203125
      ],
      [
        11.339593749999999,
        11.339593749999999
      ],
      [
        11.226984374999999,
        11.226984374999999
      ],
      [
        11.114375,
        11.114375
      ],
      [
        11.001765625,
        11.001765625
      ],
      [
        10.889156250000001,
        10.889156250000001
      ],
      [
        10.776546875,
        10.776546875
      ],
      [
        10.663937500000001,
        10.663937500000001
      ],
      [
        10.551328125000001,
        10.551328125000001
      ],
      [
        10.43871875,
        10.43871875
      ],
      [
        10.326109375,
        10.326109375
      ],
      [
        10.2135,
        10.2135
      ],
      [
        10.100890625,
        10.100890625
      ],
      [
        9.98828125,
        9.98828125
      ],
      [
        9.875671875,
        9.875671875
      ],
      [
        9.7630625,
        9.7630625
      ],
      [
        9.650453125,
        9.650453125
      ],
      [
        9.53784375,
        9.53784375
      ],
      [
        9.425234375,
        9.425234375
      ],
      [
        9.312625,
        9.312625
      ],
      [
        9.200015624999999,
        9.200015624999999
      ],
      [
        9.08740625,
        9.08740625
      ],
      [
        8.974796875,
        8.974796875
      ],
      [
        8.862187500000001,
        8.862187500000001
      ],
      [
        8.749578125,
        8.749578125
      ],
      [
        8.636968750000001,
        8.636968750000001
      ],
      [
        8.524359375,
        8.524359375
      ],
      [
        8.411750000000001,
        8.411750000000001
      ],
      [
        8.299140625,
        8.299140625
      ],
      [
        8.18653125,
        8.18653125
      ],
      [
        8.073921875,
        8.073921875
      ],
      [
        7.9613125,
        7.9613125
      ],
      [
        7.848703125,
        7.848703125
      ],
      [
        7.73609375,
        7.73609375
      ],
      [
        7.623484375,
        7.623484375
      ],
      [
        7.510875,
        7.510875
      ],
      [
        7.3982656250000005,
        7.3982656250000005
      ],
      [
        7.28565625,
        7.28565625
      ],
      [
        7.173046875000001,
        7.173046875000001
      ],
      [
        7.060437500000001,
        7.060437500000001
      ],
      [
        6.947828125000001,
        6.947828125000001
      ],
      [
        6.83521875,
        6.83521875
      ],
      [
        6.722609375,
        6.722609375
      ],
      [
        6.61,
        6.61
      ],
      [
        6.534078125,
        6.534078125
      ],
      [
        6.45815625,
        6.45815625
      ],
      [
        6.382234375,
        6.382234375
      ],
      [
        6.306312500000001,
        6.306312500000001
      ],
      [
        6.230390625,
        6.230390625
      ],
      [
        6.1544687499999995,
        6.1544687499999995
      ],
      [
        6.078546875000001,
        6.078546875000001
      ],
      [
        6.002625,
        6.002625
      ],
      [
        5.926703125,
        5.926703125
      ],
      [
        5.85078125,
        5.85078125
      ],
      [
        5.774859375000001,
        5.774859375000001
      ],
      [
        5.6989375,
        5.6989375
      ],
      [
        5.623015625,
        5.623015625
      ],
      [
        5.54709375,
        5.54709375
      ],
      [
        5.4711718750000005,
        5.4711718750000005
      ],
      [
        5.395250000000001,
        5.395250000000001
      ],
      [
        5.319328125,
        5.319328125
      ],
      [
        5.24340625,
        5.24340625
      ],
      [
        5.167484375,
        5.167484375
      ],
      [
        5.0915625,
        5.0915625
      ],
      [
        5.0156406250000005,
        5.0156406250000005
      ],
      [
        4.93971875,
        4.93971875
      ],
      [
        4.863796875,
        4.863796875
      ],
      [
        4.7878750000000005,
        4.7878750000000005
      ],
      [
        4.711953125,
        4.711953125
      ],
      [
        4.63603125,
        4.63603125
      ],
      [
        4.560109375000001,
        4.560109375000001
      ],
      [
        4.4841875,
        4.4841875
      ],
      [
        4.408265625,
        4.408265625
      ],
      [
        4.33234375,
        4.33234375
      ],
      [
        4.256421875,
        4.256421875
      ],
      [
        4.1805,
        4.1805
      ],
      [
        4.104578125,
        4.104578125
      ],
      [
        4.02865625,
        4.02865625
      ],
      [
        3.952734375,
        3.952734375
      ],
      [
        3.8768125,
        3.8768125
      ],
      [
        3.800890625,
        3.800890625
      ],
      [
        3.7249687500000004,
        3.7249687500000004
      ],
      [
        3.649046875,
        3.649046875
      ],
      [
        3.573125,
        3.573125
      ],
      [
        3.497203125,
        3.497203125
      ],
      [
        3.4212812500000003,
        3.4212812500000003
      ],
      [
        3.345359375,
        3.345359375
      ],
      [
        3.2694375000000004,
        3.2694375000000004
      ],
      [
        3.193515625,
        3.193515625
      ],
      [
        3.11759375,
        3.11759375
      ],
      [
        3.041671875,
        3.041671875
      ],
      [
        2.96575,
        2.96575
      ],
      [
        2.889828125,
        2.889828125
      ],
      [
        2.81390625,
        2.81390625
      ],
      [
        2.737984375,
        2.737984375
      ],
      [
        2.6620625,
        2.6620625
      ],
      [
        2.586140625,
        2.586140625
      ],
      [
        2.51021875,
        2.51021875
      ],
      [
        2.434296875,
        2.434296875
      ],
      [
        2.358375,
        2.358375
      ],
      [
        2.282453125,
        2.282453125
      ],
      [
        2.20653125,
        2.20653125
      ],
      [
        2.130609375,
        2.130609375
      ],
      [
        2.0546875,
        2.0546875
      ],
      [
        1.9787656249999999,
        1.9787656249999999
      ],
      [
        1.90284375,
        1.90284375
      ],
      [
        1.8269218749999998,
        1.8269218749999998
      ],
      [
        1.751,
        1.751
      ]
    ]
  },
  "29": {
    "label": "BF",
    "values": [
      [
        39.247,
        39.247
      ],
      [
        39.415046875,
        39.415046875
      ],
      [
        39.583093749999996,
        39.583093749999996
      ],
      [
        39.751140625,
        39.751140625
      ],
      [
        39.9191875,
        39.9191875
      ],
      [
        40.087234375,
        40.087234375
      ],
      [
        40.25528125,
        40.25528125
      ],
      [
        40.423328125000005,
        40.423328125000005
      ],
      [
        40.591375,
        40.591375
      ],
      [
        40.759421875,
        40.759421875
      ],
      [
        40.92746875,
        40.92746875
      ],
      [
        41.095515625,
        41.095515625
      ],
      [
        41.2635625,
        41.2635625
      ],
      [
        41.431609375,
        41.431609375
      ],
      [
        41.599656249999995,
        41.599656249999995
      ],
      [
        41.767703125000004,
        41.767703125000004
      ],
      [
        41.93575,
        41.93575
      ],
      [
        42.103796875,
        42.103796875
      ],
      [
        42.27184375,
        42.27184375
      ],
      [
        42.439890625000004,
        42.439890625000004
      ],
      [
        42.6079375,
        42.6079375
      ],
      [
        42.77598437500001,
        42.77598437500001
      ],
      [
        42.94403125,
        42.94403125
      ],
      [
        43.112078125,
        43.112078125
      ],
      [
        43.280125,
        43.280125
      ],
      [
        43.448171875,
        43.448171875
      ],
      [
        43.61621875,
        43.61621875
      ],
      [
        43.784265625,
        43.784265625
      ],
      [
        43.952312500000005,
        43.952312500000005
      ],
      [
        44.120359375,
        44.120359375
      ],
      [
        44.28840625,
        44.28840625
      ],
      [
        44.456453125,
        44.456453125
      ],
      [
        44.6245,
        44.6245
      ],
      [
        44.792546875,
        44.792546875
      ],
      [
        44.96059375,
        44.96059375
      ],
      [
        45.128640625,
        45.128640625
      ],
      [
        45.296687500000004,
        45.296687500000004
      ],
      [
        45.464734375000006,
        45.464734375000006
      ],
      [
        45.63278125,
        45.63278125
      ],
      [
        45.800828125,
        45.800828125
      ],
      [
        45.968875000000004,
        45.968875000000004
      ],
      [
        46.136921875,
        46.136921875
      ],
      [
        46.30496875,
        46.30496875
      ],
      [
        46.473015625,
        46.473015625
      ],
      [
        46.641062500000004,
        46.641062500000004
      ],
      [
        46.809109375000006,
        46.809109375000006
      ],
      [
        46.97715625,
        46.97715625
      ],
      [
        47.145203125,
        47.145203125
      ],
      [
        47.31325,
        47.31325
      ],
      [
        47.481296875,
        47.481296875
      ],
      [
        47.64934375,
        47.64934375
      ],
      [
        47.817390625,
        47.817390625
      ],
      [
        47.9854375,
        47.9854375
      ],
      [
        48.153484375000005,
        48.153484375000005
      ],
      [
        48.32153125000001,
        48.32153125000001
      ],
      [
        48.489578125,
        48.489578125
      ],
      [
        48.657625,
        48.657625
      ],
      [
        48.825671875,
        48.825671875
      ],
      [
        48.99371875,
        48.99371875
      ],
      [
        49.161765625,
        49.161765625
      ],
      [
        49.3298125,
        49.3298125
      ],
      [
        49.497859375000004,
        49.497859375000004
      ],
      [
        49.665906250000006,
        49.665906250000006
      ],
      [
        49.833953125,
        49.833953125
      ],
      [
        50.002,
        50.002
      ],
      [
        50.188328125000005,
        50.188328125000005
      ],
      [
        50.37465625,
        50.37465625
      ],
      [
        50.560984375000004,
        50.560984375000004
      ],
      [
        50.74731250000001,
        50.74731250000001
      ],
      [
        50.933640624999995,
        50.933640624999995
      ],
      [
        51.11996875,
        51.11996875
      ],
      [
        51.306296875,
        51.306296875
      ],
      [
        51.492625000000004,
        51.492625000000004
      ],
      [
        51.678953125,
        51.678953125
      ],
      [
        51.86528125,
        51.86528125
      ],
      [
        52.051609375000005,
        52.051609375000005
      ],
      [
        52.2379375,
        52.2379375
      ],
      [
        52.424265625000004,
        52.424265625000004
      ],
      [
        52.61059375,
        52.61059375
      ],
      [
        52.796921874999995,
        52.796921874999995
      ],
      [
        52.98325,
        52.98325
      ],
      [
        53.169578125,
        53.169578125
      ],
      [
        53.355906250000004,
        53.355906250000004
      ],
      [
        53.54223437500001,
        53.54223437500001
      ],
      [
        53.7285625,
        53.7285625
      ],
      [
        53.914890625000005,
        53.914890625000005
      ],
      [
        54.10121875,
        54.10121875
      ],
      [
        54.287546875,
        54.287546875
      ],
      [
        54.47387500000001,
        54.47387500000001
      ],
      [
        54.660203125,
        54.660203125
      ],
      [
        54.84653125,
        54.84653125
      ],
      [
        55.032859375,
        55.032859375
      ],
      [
        55.219187500000004,
        55.219187500000004
      ],
      [
        55.40551562500001,
        55.40551562500001
      ],
      [
        55.591843749999995,
        55.591843749999995
      ],
      [
        55.778171875,
        55.778171875
      ],
      [
        55.9645,
        55.9645
      ],
      [
        56.150828125000004,
        56.150828125000004
      ],
      [
        56.33715625000001,
        56.33715625000001
      ],
      [
        56.523484375,
        56.523484375
      ],
      [
        56.7098125,
        56.7098125
      ],
      [
        56.896140625,
        56.896140625
      ],
      [
        57.082468750000004,
        57.082468750000004
      ],
      [
        57.26879687499999,
        57.26879687499999
      ],
      [
        57.455124999999995,
        57.455124999999995
      ],
      [
        57.641453125,
        57.641453125
      ],
      [
        57.82778125,
        57.82778125
      ],
      [
        58.014109375000004,
        58.014109375000004
      ],
      [
        58.2004375,
        58.2004375
      ],
      [
        58.386765625,
        58.386765625
      ],
      [
        58.57309375,
        58.57309375
      ],
      [
        58.759421875,
        58.759421875
      ],
      [
        58.945750000000004,
        58.945750000000004
      ],
      [
        59.132078125,
        59.132078125
      ],
      [
        59.318406249999995,
        59.318406249999995
      ],
      [
        59.504734375,
        59.504734375
      ],
      [
        59.6910625,
        59.6910625
      ],
      [
        59.877390625,
        59.877390625
      ],
      [
        60.06371875,
        60.06371875
      ],
      [
        60.250046875,
        60.250046875
      ],
      [
        60.436375,
        60.436375
      ],
      [
        60.622703125,
        60.622703125
      ],
      [
        60.809031250000004,
        60.809031250000004
      ],
      [
        60.995359375,
        60.995359375
      ],
      [
        61.181687499999995,
        61.181687499999995
      ],
      [
        61.368015625,
        61.368015625
      ],
      [
        61.55434375,
        61.55434375
      ],
      [
        61.740671875,
        61.740671875
      ],
      [
        61.927,
        61.927
      ]
    ]
  }
},
  aperture: {
    nominalFNumber: 2.9,
    fStops: [2.9, 4, 5.6, 8, 11, 16],
  },
  groups: [
    { text: "G1 (+)", fromSurface: "1", toSurface: "5" },
    { text: "G2 (-), hybrids", fromSurface: "6", toSurface: "12" },
    { text: "G3 (-), focus", fromSurface: "13", toSurface: "15" },
    { text: "G4 (+)", fromSurface: "STO", toSurface: "21" },
    { text: "G5 (-)", fromSurface: "22", toSurface: "24" },
    { text: "G6 (+)", fromSurface: "25", toSurface: "29" },
  ],
  doublets: [
    { text: "C1", fromSurface: "1", toSurface: "3" },
    { text: "H1", fromSurface: "6", toSurface: "8" },
    { text: "H2", fromSurface: "9", toSurface: "12" },
    { text: "C3", fromSurface: "13", toSurface: "15" },
    { text: "C4", fromSurface: "19", toSurface: "21" },
    { text: "C5", fromSurface: "22", toSurface: "24" },
    { text: "C6", fromSurface: "25", toSurface: "27" },
  ],
  layout: { yScFill: 0.42 },
} satisfies LensDataV2Input;

export default LENS_DATA;
