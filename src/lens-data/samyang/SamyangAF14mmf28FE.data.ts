import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔════════════════════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA - SAMYANG AF 14mm f/2.8 FE                                             ║
 * ╠════════════════════════════════════════════════════════════════════════════════════╣
 * ║ Source: KR 10-1933088 B1, Numerical Example 1 (Samyang Optics Co., Ltd.).        ║
 * ║ Unscaled d-line prescription: 14 elements / 10 air-separated groups, 6 aspheric ║
 * ║ surfaces on 3 elements. Focus status: PUBLISHED. G21 alone translates; G11 and   ║
 * ║ G31 remain fixed. Published D1/D2 states are retained at infinity, MAG=-1/30,     ║
 * ║ and TL=0.2 m. The middle focusT coordinate is the normalized published focus-   ║
 * ║ distance coordinate 0.2/0.516934471 = 0.386896234, not a reconstructed state.   ║
 * ║                                                                                  ║
 * ║ The plane-parallel rear optical element (patent surfaces 26-27, t=2.500 mm,      ║
 * ║ nd=1.51680, vd=64.20) is modeled physically in `rearPlates` (traced, not drawn). ║
 * ║ Surface 25 stores patent D3 = 22.66 mm, fixed in every focus state. Patent D4    ║
 * ║ and D5 vary, but D4 + D5 = 0.500000 mm in every state and D5 is a trailing       ║
 * ║ image/reference bookkeeping coordinate, so the plate's gapAfterMm is that fixed  ║
 * ║ sum, 0.500 mm (derived from printed D4/D5, not printed as one value).            ║
 * ║                                                                                  ║
 * ║ Semi-diameters: patent H-Ape values are used verbatim on 5A (18.04 mm) and 6A   ║
 * ║ (15.21 mm). The remaining clear apertures are modeled from exact meridional ray  ║
 * ║ footprints at the published 57.031 deg infinity half-field, the inferred source  ║
 * ║ f/2.867 stop radius, Fig. 1 proportions, and current edge/slope/gap/conic checks.║
 * ║ The stop radius is derived from the design f-number, not patent-published.       ║
 * ║                                                                                  ║
 * ║ Glass labels intentionally remain six-digit/class or Unmatched annotations. The  ║
 * ║ patent publishes nd/vd only and no vendor, nC, nF, ng, PgF, or dPgF data; no      ║
 * ║ catalog-specific line indices are invented here.                                 ║
 * ╚════════════════════════════════════════════════════════════════════════════════════╝
 */

// Element names are the patent's reference signs L11 to L141, the same strings as the diagram labels: the tens
// digits count elements front to rear and the trailing 1 marks Example 1.
// The 2026-09-09 Figure 1 optical-rim audit reduced L121 and the final doublet; see the companion audit.
const LENS_DATA = {
  schema: 2,
  key: "samyang-af-14mm-f2p8-fe",
  maker: "Samyang",
  name: "SAMYANG AF 14mm f/2.8 FE",
  subtitle: "KR 10-1933088 B1 - Numerical Example 1",

  catalog: {
    lensMounts: ["sony-fe"],
    imageFormat: "135-full-frame",
    specs: [
      "14 ELEMENTS / 10 GROUPS",
      "MARKETED 14mm f/2.8",
      "PARAXIAL EFL 14.5408 mm",
      "MODELED F/2.86767; PATENT HFOV 57.031 deg",
      "6 ASPHERICAL SURFACES / 3 ASPH ELEMENTS",
      "INNER FOCUS",
    ],
    elementCount: 14,
    groupCount: 10,
    focalLengthMm: { marketing: 14, design: 14.540814965552375 },
    fNumber: { marketing: 2.8, design: 2.8676723004254447 },
  },

  source: {
    patentNumber: "KR 10-1933088 B1",
    example: { label: "Numerical Example 1", id: "1" },
    patentYear: 2018,
    authors: ["Jae Myung Yu", "Hae Jin Lee", "Jung Du Lee"],
    assignees: ["Samyang Optics Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.6968,
      vd: 55.46,
      focalLengthMm: 359.563099,
      glass: "697555 - LAK14-class lanthanum crown",
      role: "Positive front collector in the fixed negative G11 group.",
      diagramLabel: "L11",
    },
    {
      id: 2,
      name: "L21",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.8061,
      vd: 33.27,
      focalLengthMm: -40.559023,
      glass: "806333 - NBFD15/J-LASFH6-class dense flint",
      role: "Negative meniscus in G11 contributing the front retrofocus power distribution.",
      diagramLabel: "L21",
    },
    {
      id: 3,
      name: "L31",
      label: "Element 3",
      type: "Negative Meniscus (2x Asph)",
      nd: 1.805,
      vd: 40.9,
      focalLengthMm: -46.178036,
      glass: "P-LASF47 catalog-equivalent (patent coordinates retained; production supplier unspecified)",
      role: "Double-aspheric negative meniscus in G11; the patent assigns front-group aspheres to aberration correction.",
      diagramLabel: "L31",
    },
    {
      id: 4,
      name: "L41",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: -44.719374,
      glass: "497816 - low-dispersion ED crown class",
      apd: "inferred",
      apdNote:
        "Samyang’s production construction marks this position ED; inferred through the patent/product correlation. The patent supplies no partial-dispersion measurement or supplier identity.",
      role: "Low-dispersion negative meniscus closing the fixed G11 group.",
      diagramLabel: "L41",
    },
    {
      id: 5,
      name: "L51",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.84666,
      vd: 23.78,
      focalLengthMm: 22.717412,
      glass: "847238 - dense flint class",
      role: "Positive front member of the translating G21 focusing cemented pair.",
      diagramLabel: "L51",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L61",
      label: "Element 6",
      type: "Biconcave Negative",
      nd: 1.92286,
      vd: 20.88,
      focalLengthMm: -82.419994,
      glass: "923209 - very-high-index dense flint class",
      role: "Negative cemented partner in the positive-net-power G21 focusing group.",
      diagramLabel: "L61",
      cemented: "C1",
    },
    {
      id: 7,
      name: "L71",
      label: "Element 7",
      type: "Negative Meniscus (2x Asph)",
      nd: 1.87795,
      vd: 37.3,
      focalLengthMm: -1959.314489,
      glass: "Unmatched (nd=1.877950, vd=37.3)",
      role: "Weak negative double-aspheric follower moving with the positive-net-power G21 focusing group.",
      diagramLabel: "L71",
    },
    {
      id: 8,
      name: "L81",
      label: "Element 8",
      type: "Negative Meniscus",
      nd: 1.71736,
      vd: 29.5,
      focalLengthMm: -15.565955,
      glass: "717295 - SF1/FD1-class dense flint",
      role: "Negative front member of the fixed G31 cemented triplet.",
      diagramLabel: "L81",
      cemented: "C2",
    },
    {
      id: 9,
      name: "L91",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.60342,
      vd: 38.01,
      focalLengthMm: 9.974692,
      glass: "603380 - F5/F1-class flint",
      role: "Strong positive middle member of the G31 cemented triplet.",
      diagramLabel: "L91",
      cemented: "C2",
    },
    {
      id: 10,
      name: "L101",
      label: "Element 10",
      type: "Negative Meniscus",
      nd: 1.84666,
      vd: 23.78,
      focalLengthMm: -33.911722,
      glass: "847238 - dense flint class",
      role: "Negative rear member of the fixed G31 cemented triplet.",
      diagramLabel: "L101",
      cemented: "C2",
    },
    {
      id: 11,
      name: "L111",
      label: "Element 11",
      type: "Biconcave Negative",
      nd: 1.56384,
      vd: 60.83,
      focalLengthMm: -35.589619,
      glass: "564608 - SK11/BACD11-class crown",
      role: "Negative relay/correction element in the fixed rear group after the stop.",
      diagramLabel: "L111",
    },
    {
      id: 12,
      name: "L121",
      label: "Element 12",
      type: "Biconvex Positive (2x Asph)",
      nd: 1.58853,
      vd: 60.37,
      focalLengthMm: 13.625278,
      glass: "S-BAL35 catalog-equivalent (patent coordinates retained; production supplier unspecified)",
      role: "Strong positive double-aspheric rear-group element.",
      diagramLabel: "L121",
    },
    {
      id: 13,
      name: "L131",
      label: "Element 13",
      type: "Biconcave Negative",
      nd: 1.782,
      vd: 37.1,
      focalLengthMm: -10.306269,
      glass: "H-LaF7 catalog-equivalent (patent coordinates retained; production supplier unspecified)",
      role: "Negative front member of the final cemented doublet.",
      diagramLabel: "L131",
      cemented: "C3",
    },
    {
      id: 14,
      name: "L141",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 22.430314,
      glass: "497816 - low-dispersion ED crown class",
      apd: "inferred",
      apdNote:
        "Samyang’s production construction marks this position ED; inferred through the patent/product correlation. The patent supplies no partial-dispersion measurement or supplier identity.",
      role: "Low-dispersion positive rear member of the final cemented doublet.",
      diagramLabel: "L141",
      cemented: "C3",
    },
  ],

  surfaces: [
    { label: "1", R: 110.229, d: 5.9, sd: 35.0, medium: 1 },
    { label: "2", R: 192.497, d: 0.1, sd: 32.5 },
    { label: "3", R: 61.219, d: 2.32, sd: 26.0, medium: 2 },
    { label: "4", R: 20.952, d: 3.373, sd: 17.8 },
    {
      label: "5A",
      R: 63.395,
      d: 2.65,
      sd: 18.04,
      medium: 3,
      asphere: {
        K: 0.391538,
        A4: 1.294741e-4,
        A6: -4.620516e-7,
        A8: 1.022139e-9,
        A10: -2.140571e-12,
        A12: 3.117095e-15,
        A14: -5.194795e-19,
        A16: -3.00603e-21,
      },
    },
    {
      label: "6A",
      R: 22.996,
      d: 5.2,
      sd: 15.21,
      asphere: {
        K: -0.952731,
        A4: 1.455188e-4,
        A6: -1.616711e-8,
        A8: -4.025521e-9,
        A10: 1.498157e-11,
        A12: -1.802555e-14,
        A14: 5.813824e-22,
        A16: -2.109536e-33,
      },
    },
    { label: "7", R: 37.48, d: 1.4, sd: 14.0, medium: 4 },
    { label: "8", R: 13.779, sd: 12.2 },
    { label: "9", R: 23.816, d: 4.2, sd: 8.5, medium: 5 },
    { label: "10", R: -91.888, d: 1.1, sd: 8.3, medium: 6 },
    { label: "11", R: 444.168, d: 0.1, sd: 8.0 },
    {
      label: "12A",
      R: 200.0,
      d: 2.0,
      sd: 7.8,
      medium: 7,
      asphere: {
        K: -58.835394,
        A4: 3.854496e-5,
        A6: -4.672307e-8,
        A8: 1.578082e-9,
        A10: -3.278302e-12,
        A12: -1.408525e-14,
        A14: -3.446867e-27,
      },
    },
    {
      label: "13A",
      R: 178.331,
      sd: 7.5,
      asphere: {
        K: -63.853601,
        A4: 5.292057e-5,
        A6: -1.175961e-7,
        A8: 3.507457e-9,
        A10: -1.557372e-11,
        A12: 2.022021e-15,
        A14: 7.638678e-28,
      },
    },
    { label: "14", R: 88.87, d: 0.9, sd: 7.3, medium: 8 },
    { label: "15", R: 9.878, d: 7.55, sd: 7.2, medium: 9 },
    { label: "16", R: -10.975, d: 0.9, sd: 6.9, medium: 10 },
    { label: "17", R: -18.434, d: 0.129, sd: 6.7 },
    { label: "STO", R: "flat", d: 2.963 },
    { label: "19", R: -59.894, d: 0.9, sd: 8.2, medium: 11 },
    { label: "20", R: 30.341, d: 0.86, sd: 8.5 },
    {
      label: "21A",
      R: 17.909,
      d: 6.61,
      sd: 8.0,
      medium: 12,
      asphere: {
        K: -0.478183,
        A4: -8.843514e-6,
        A6: 1.583978e-7,
        A8: -4.698134e-10,
        A10: -1.156605e-11,
        A12: 1.836682e-13,
        A14: 3.932483e-17,
        A16: -1.920661e-33,
      },
    },
    {
      label: "22A",
      R: -12.535,
      d: 0.1,
      sd: 8.0,
      asphere: {
        K: -0.741465,
        A4: 4.603878e-5,
        A6: -1.152029e-7,
        A8: 2.865089e-9,
        A10: -4.187808e-11,
        A12: 3.13381e-13,
        A14: 4.174785e-26,
        A16: -1.923668e-33,
      },
    },
    { label: "23", R: -18.801, d: 0.9, sd: 8.4, medium: 13 },
    { label: "24", R: 14.403, d: 7.65, sd: 9.8, medium: 14 },
    { label: "25", R: -40.628, d: 22.66, sd: 9.8 }, // patent D3 to the rear plate
  ],

  focus: {
    closeFocusM: 0.2,
    keyframes: [0, 0.3868962338942183, 1],
    description:
      "PUBLISHED inner focus: G21 translates imageward while G11 and G31 remain fixed; infinity, MAG=-1/30, and TL=0.2 m D1/D2 states are retained. The 2.500 mm rear plate is traced (not drawn) at fixed D3 = 22.66 mm with the fixed D4 + D5 = 0.500 mm trailing gap; D5 is not modeled as a signed gap.",
    // (moved from publishedStations) Every focus keyframe is a source row.
    published: [1, 2],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 411.570745,
        distanceReference: "first-surface",
        source:
          "KR 10-1933088 B1, Numerical Example 1, Table 3 (¶0093), MAG=-1/30 column, PDF p. 13: D0=411.570745 mm; D1=18.786854 mm, D2=3.111872 mm. Table 1: \"object | infinity | D0\" in the lens-surface/R/Dn columns, immediately before surface 1 (PDF p. 11, ¶0089).",
      },
      {
        zoomStation: 0,
        keyframe: 2,
        objectDistanceMm: 94.636274,
        distanceReference: "first-surface",
        source:
          "KR 10-1933088 B1, Numerical Example 1, Table 3 (¶0093), TL=0.2m column, PDF p. 13: D0=94.636274 mm; D1=19.865161 mm, D2=2.033566 mm. Table 1: \"object | infinity | D0\" in the lens-surface/R/Dn columns, immediately before surface 1 (PDF p. 11, ¶0089).",
      },
    ],
  },

  gaps: {
    "8": { label: "D1 (G11-G21)", values: [[18.418548, 18.786854, 19.865161]] },
    "13A": { label: "D2 (G21-G31)", values: [[3.480179, 3.111872, 2.033566]] },
  },

  aperture: {
    nominalFNumber: 2.8676723004254447,
    fStops: [2.8676723004254447, 4, 5.6, 8, 11, 16, 22],
    maxFNumber: 22,
    blades: 7,
  },

  projection: { kind: "rectilinear", fullFieldDeg: 114.062, maxTraceFieldDeg: 57.031 },

  /* ── Rear optical element OD1 (patent surfaces 26-27): traced, not drawn ── */
  rearPlates: [
    {
      label: "OD1",
      thicknessMm: 2.5,
      nd: 1.5168,
      vd: 64.2,
      glass: "N-BK7",
      gapAfterMm: 0.5,
      source:
        "KR 10-1933088 B1, Example 1 Table 1 surfaces 26-27 (p. 12); gapAfter = Table 3 D4 + D5 = 0.500000 mm in every state (derived, not printed)",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent describes the rear optical device as a low-pass filter, an infrared-cut filter or a cover glass.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "G11 (FIXED -)", fromSurface: "1", toSurface: "8" },
    { text: "G21 (FOCUS +)", fromSurface: "9", toSurface: "13A" },
    { text: "G31 (FIXED +)", fromSurface: "14", toSurface: "25" },
  ],
  doublets: [
    { text: "C1", fromSurface: "9", toSurface: "11" },
    { text: "C2", fromSurface: "14", toSurface: "17" },
    { text: "C3", fromSurface: "23", toSurface: "25" },
  ],

  layout: { yScFill: 0.72 },
} satisfies LensDataV2Input;

export default LENS_DATA;
