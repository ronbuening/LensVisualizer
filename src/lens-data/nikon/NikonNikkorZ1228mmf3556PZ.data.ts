import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║        LENS DATA — NIKON NIKKOR Z DX 12-28mm f/3.5-5.6 PZ VR       ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 2026/0056396 A1, Example 1, Table 1.              ║
 * ║  Four zoom groups: G1(-), G2(+), G3(-), G4(+).                     ║
 * ║  12 elements / 11 air-separated groups, 1 aspherical surface.       ║
 * ║  Focus: G3 is the patent focusing group GF. Table 1 gives only      ║
 * ║  infinity-focus zoom spacings, so close-focus pairs duplicate the   ║
 * ║  infinity values rather than inventing unpublished focus travel.     ║
 * ║                                                                    ║
 * ║  Internal zoom: constant TL = 77.25 mm and BF = 9.815 mm.           ║
 * ║  Zoom variable gaps: D1 after surface 8, D2 after 20, D3 after 22.  ║
 * ║  BF is included as a zoom variable with constant values.            ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║  The patent table does not publish clear-aperture semi-diameters.   ║
 * ║  Values below are conservative rendering apertures estimated from   ║
 * ║  paraxial marginal/chief-ray envelopes, then tightened to satisfy   ║
 * ║  edge-thickness, sd/|R|, element-ratio, and signed cross-gap checks.║
 * ║  Surface 3 was raised to pass the traced chief ray to the patent's  ║
 * ║  Y = 14.25 mm APS-C corner at wide, and L41 (surfaces 23-24) so it  ║
 * ║  also clears the tele corner (2026-09-24 field-coverage audit).     ║
 * ║  Rim lands (2026-10-29): Figure 1 (PDF p. 2), 13.80 native       ║
 * ║  px/mm from its S1-S24 vertex span, draws square outer edges on    ║
 * ║  L12/L13. Faces 4/6 retain the original 11.5/9.5 mm clear caps;    ║
 * ║  rimExtensionSd draws their opaque lands to the opposite faces'   ║
 * ║  15.2/10.2 mm rims. Face 4 can now draw beyond |R| without         ║
 * ║  continuing the sphere. Figure cap/edge ratios are 0.70/0.83;    ║
 * ║  retained caps stay farther out to preserve the optical model.    ║
 * ║                                                                    ║
 * ║  NOTE ON ASPHERIC CONIC:                                           ║
 * ║  The patent uses κ in sqrt(1 - κ y²/R²). LensVisualizer stores the  ║
 * ║  standard conic constant K in sqrt(1 - (1+K)y²/R²), so K = κ - 1.   ║
 * ║  Patent κ = 0.0000 is therefore stored here as K = -1.              ║
 * ║  Rechecked against ¶0103 and Table 1 (PDF pp. 28-29): all terms    ║
 * ║  are verbatim. The 6.5 mm rim has no slope turnover; FIG. 1        ║
 * ║  suggests ~5.4 mm, below the threshold for a figure-only change.    ║
 * ║  Outer-field localization still disagrees with FIGS. 2-3; the     ║
 * ║  cause is unresolved, so no coefficient or rim was fitted.         ║
 * ║  Tracing uses Table 1 FNO 3.64 / 4.58 / 5.73, not market values.   ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-nikkor-z-dx-12-28mm-f35-56-pz-vr",
  maker: "Nikon",
  name: "NIKON NIKKOR Z DX 12-28mm f/3.5-5.6 PZ VR",
  subtitle: "US 2026/0056396 A1 — Example 1 / Nikon Uehara",

  catalog: {
    lensMounts: ["nikon-z"],
    imageFormat: "aps-c",
    specs: [
      "12 elements / 11 groups",
      "Patent f = 12.36-27.16 mm",
      "Marketed 12-28 mm f/3.5-5.6",
      "1 ED element / 1 aspherical surface",
      "GVR cemented VR doublet; G3 inner focus",
    ],
    elementCount: 12,
    groupCount: 11,
    focalLengthMm: { marketing: [12, 28], design: [12.36, 27.16] },
    fNumber: { marketing: 3.5, design: 3.64 },
  },

  source: {
    patentNumber: "US 2026/0056396 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2026,
    authors: ["Takeru Uehara"],
    assignees: ["Nikon Corporation"],
    errata: [
      {
        status: "unresolved",
        note:
          "Example 1, Table 1 (PDF p. 29) and the conic convention in ¶0103 (PDF p. 28) are transcribed verbatim. The trace reproduces focal lengths and approximately -15% wide-end distortion, but outer-field marginal rays near surface 19A miss the chief-ray image by millimetres, unlike the ±0.300 mm coma plots in FIGS. 2-3 (PDF pp. 3-4); close-ray astigmatism also disagrees. Single-coefficient sign/decade/zero trials and coefficient swaps/shifts did not establish a source-supported replacement. Retain the printed prescription pending independent tracing or family-publication evidence.",
      },
    ],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element L11",
      type: "Positive Meniscus",
      nd: 1.5168,
      vd: 64.1,
      focalLengthMm: 176.88,
      glass: "N-BK7 (Schott) / BK7-class crown (516/641)",
      role: "Weak positive front meniscus in fixed negative G1.",
    },
    {
      id: 2,
      name: "L12",
      label: "Element L12",
      type: "Negative Meniscus",
      nd: 1.804,
      vd: 46.6,
      focalLengthMm: -23.68,
      glass: "N-LASF44 (Schott) / 804465 lanthanum flint class",
      role: "First strong negative element of G1.",
    },
    {
      id: 3,
      name: "L13",
      label: "Element L13",
      type: "Biconcave Negative",
      nd: 1.804,
      vd: 46.6,
      focalLengthMm: -16.06,
      glass: "N-LASF44 (Schott) / 804465 lanthanum flint class",
      role: "Strongest negative element in the first group.",
    },
    {
      id: 4,
      name: "L14",
      label: "Element L14",
      type: "Positive Meniscus",
      nd: 1.84666,
      vd: 23.8,
      focalLengthMm: 31.1,
      glass: "S-TIH53 (Ohara) / SF57 dense flint class (847/238)",
      role: "Positive dense-flint meniscus closing the fixed first group.",
    },
    {
      id: 5,
      name: "L21",
      label: "Element L21",
      type: "Biconvex Positive",
      nd: 1.5168,
      vd: 64.1,
      focalLengthMm: 33.6,
      glass: "N-BK7 (Schott) / BK7-class crown (516/641)",
      role: "First positive element of moving G2.",
    },
    {
      id: 6,
      name: "L22",
      label: "Element L22",
      type: "Positive Meniscus",
      nd: 1.60342,
      vd: 38,
      focalLengthMm: 29.92,
      glass: "F5 (Schott) / 603380 flint class",
      role: "Positive pre-stop meniscus in G2.",
    },
    {
      id: 7,
      name: "L23",
      label: "Element L23",
      type: "Biconcave Negative",
      nd: 1.84666,
      vd: 23.8,
      focalLengthMm: -34.88,
      glass: "S-TIH53 (Ohara) / SF57 dense flint class (847/238)",
      role: "Negative dense-flint element immediately ahead of the stop.",
    },
    {
      id: 8,
      name: "L24",
      label: "Element L24",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.5,
      focalLengthMm: 16.3,
      glass: "J-FKH1 (Hikari, 498826) ED fluorophosphate",
      apd: "inferred",
      apdNote:
        "ED assignment inferred from νd = 82.5 and Nikon's published one-ED-element specification; no line indices are published in the patent.",
      role: "Positive ED component of the cemented VR group GVR.",
      cemented: "GVR",
    },
    {
      id: 9,
      name: "L25",
      label: "Element L25",
      type: "Negative Meniscus",
      nd: 1.95,
      vd: 29.4,
      focalLengthMm: -33.11,
      glass: "J-LASFH15 (Hikari, 950294) ultra-high-index lanthanum flint",
      role: "Negative high-index partner in the cemented VR group GVR.",
      cemented: "GVR",
    },
    {
      id: 10,
      name: "L26",
      label: "Element L26",
      type: "Pos. Meniscus (1× Asph)",
      nd: 1.58913,
      vd: 61.2,
      focalLengthMm: 94.15,
      glass: "S-BAL35 (Ohara, 589612) barium crown",
      role: "Weak positive rear G2 meniscus carrying the sole aspherical surface.",
    },
    {
      id: 11,
      name: "L31",
      label: "Element L31",
      type: "Biconcave Negative",
      nd: 1.8061,
      vd: 40.7,
      focalLengthMm: -19.77,
      glass: "NBFD13 (Hoya, 806407) lanthanum flint",
      role: "Single-element focusing group GF.",
    },
    {
      id: 12,
      name: "L41",
      label: "Element L41",
      type: "Positive Meniscus",
      nd: 1.85026,
      vd: 32.3,
      focalLengthMm: 44.07,
      glass: "J-LASF021 (Hikari, 850324) dense lanthanum flint",
      role: "Fixed positive rear field/relay element.",
    },
  ],

  surfaces: [
    { label: "1", R: 66.4503, d: 4.05, sd: 24.0, medium: 1 },
    { label: "2", R: 238.302, d: 0.1, sd: 19.2 },
    { label: "3", R: 46.616, d: 1.7, sd: 15.2, medium: 2 },
    { label: "4", R: 13.299, d: 7.2, sd: 11.5, rimExtensionSd: 15.2 },
    { label: "5", R: -466.4671, d: 1.4, sd: 10.2, medium: 3 },
    { label: "6", R: 13.2979, d: 3.0, sd: 9.5, rimExtensionSd: 10.2 },
    { label: "7", R: 18.355, d: 2.85, sd: 9.5, medium: 4 },
    { label: "8", R: 56.2992, sd: 9.5 },

    { label: "9", R: 71.8433, d: 2.14, sd: 7.8, medium: 5 },
    { label: "10", R: -22.6664, d: 0.1, sd: 7.4 },
    { label: "11", R: 11.7967, d: 1.85, sd: 5.75, medium: 6 },
    { label: "12", R: 32.0363, d: 0.41, sd: 4.7 },
    { label: "13", R: -827.1325, d: 0.95, sd: 4.7, medium: 7 },
    { label: "14", R: 30.6444, d: 1.7, sd: 4.6 },
    { label: "STO", R: "flat", d: 3.2 },
    { label: "16", R: 22.3289, d: 3.0, sd: 5.8, medium: 8 },
    { label: "17", R: -12.1747, d: 1.0, sd: 6.2, medium: 9 },
    { label: "18", R: -20.6586, d: 4.25, sd: 6.5 },
    {
      label: "19A",
      R: -31.4221,
      d: 1.3,
      sd: 6.5,
      medium: 10,
      asphere: { K: -1, A4: -1.6606e-4, A6: 2.26257e-6, A8: -2.73958e-7, A10: 1.18829e-8, A12: -2.0934e-10 },
    },
    { label: "20", R: -20.3664, sd: 6.5 },

    { label: "21", R: -32.0982, d: 1.0, sd: 8.2, medium: 11 },
    { label: "22", R: 32.0982, sd: 8.4 },

    { label: "23", R: -163.0228, d: 3.8, sd: 11.6, medium: 12 },
    { label: "24", R: -30.7917, sd: 12.4 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 12.36, nominalFNumber: 3.64, published: true, label: "12 mm" },
      { focalLengthMm: 18, nominalFNumber: 4.58, published: true },
      { focalLengthMm: 27.16, nominalFNumber: 5.73, published: true, label: "28 mm" },
    ],
    step: 0.004,
  },
  sensorStack: {
    source: "airEquivalent",
    note: "The source expresses back focus as an air-equivalent distance. The model has no separate sensor plate.",
  },

  focus: {
    closeFocusM: 0.19,
    description:
      "Inner focus by the single-element third group G3. Close-focus gap values are not published for Example 1; this data file retains infinity zoom spacings for both focus endpoints.",
  },

  gaps: {
    "8": {
      label: "D1",
      values: [
        [15.974, 15.974],
        [9.269, 9.269],
        [2.039, 2.039],
      ],
    },
    "20": {
      label: "D2",
      values: [
        [3.114, 3.114],
        [4.126, 4.126],
        [8.012, 8.012],
      ],
    },
    "22": {
      label: "D3",
      values: [
        [3.35, 3.35],
        [9.043, 9.043],
        [12.387, 12.387],
      ],
    },
    "24": {
      label: "BF",
      values: [
        [9.815, 9.815],
        [9.815, 9.815],
        [9.815, 9.815],
      ],
    },
  },

  aperture: { fStops: [3.64, 4, 5.6, 8, 11, 16, 22], maxFNumber: 25 },

  groups: [
    { text: "G1(-)", fromSurface: "1", toSurface: "8" },
    { text: "G2(+) / GVR", fromSurface: "9", toSurface: "20" },
    { text: "G3(-) / GF", fromSurface: "21", toSurface: "22" },
    { text: "G4(+)", fromSurface: "23", toSurface: "24" },
  ],
  doublets: [{ text: "GVR", fromSurface: "16", toSurface: "18" }],

  layout: { scFill: 0.62, yScFill: 0.7 },
} satisfies LensDataV2Input;

export default LENS_DATA;
