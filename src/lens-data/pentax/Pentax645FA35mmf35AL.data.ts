// This import is correct for a root-level draft. generate:metadata will rewrite it after organization.
import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — PENTAX SMC FA 645 35mm f/3.5 AL [IF]                                                   ║
 * ╠══════════════════════════════════════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 2001/0007512 A1, Embodiment 4 (Takayuki Sensui / Asahi Kogaku Kogyo).              ║
 * ║  Unscaled 36.000133 mm d-line retrofocus prescription; 10 physical elements / 8 patent groups.       ║
 * ║  The authored elements array has 11 entries because the bonded synthetic-resin asphere is modeled    ║
 * ║  as a separate optical medium while elementCount retains the patent's 10 physical elements.          ║
 * ║  Focus status: PUBLISHED. G2 (surfaces 13–19A, including STO) moves 7.810 mm objectward; the          ║
 * ║  endpoint gaps are published, and linear interpolation reproduces the x=-1/40 row within 0.003 mm.  ║
 * ║                                                                                                      ║
 * ║  PRODUCT-CORRELATION CAVEAT: the patent (priority December 1999) is attributed to the smc FA645     ║
 * ║  35mm announced in March 2001; it is not a confirmed production formula. The patent has 10          ║
 * ║  elements / 8 groups and m=0.200 at minimum distance; Ricoh lists the lens as 10 elements / 7       ║
 * ║  groups and 0.25x. The 2015 HD D FA645 35mm is based on this lens with a new glass-molded asphere.  ║
 * ║                                                                                                      ║
 * ║  NO SCALING: radii, spacings and coefficient magnitudes retain the Embodiment 4 scale.             ║
 * ║  SOURCE ERRATA: surface 5A K, A6, A8 and A10 have restored minus signs; the printed positive block   ║
 * ║  contradicts Figures 14A/C/D, the 44.8° / y=34.85 mm field and surface 5 of Embodiments 1 and 2.     ║
 * ║  Corrected under the errata standard without the JP Hei 11-354772 print; see source.errata, audit.   ║
 * ║                                                                                                      ║
 * ║  SEMI-DIAMETERS: inferred rather than published. Figure 13 sets the strong front-to-rear taper; the   ║
 * ║  ray envelope and geometry limits set the minimum clear apertures. Surface 5A is restored to the     ║
 * ║  Figure 13 optical rim (17.0 mm); the obsolete K>0 cap clipped the corner chief ray. Edge thickness, ║
 * ║  rim slope and cross-gap checks cover both authored focus endpoints. The stop radius is derived     ║
 * ║  from the design f-number, published f/3.6.                                                          ║
 * ║                                                                                                      ║
 * ║  No cover glass, filter, inactive dummy/flare-cutter plane, blocker, or mechanical part is included. ║
 * ╚══════════════════════════════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "pentax-645-fa-35mm-f35-al-if",
  maker: "Pentax",
  name: "PENTAX SMC FA 645 35mm f/3.5 AL [IF]",
  subtitle:
    "US 2001/0007512 A1 Embodiment 4 — filed ahead of the 2001 lens; 10 elements in 8 groups against Ricoh's 10 in 7",

  catalog: {
    lensMounts: ["pentax-645"],
    imageFormat: "645",
    specs: [
      "10 PHYSICAL ELEMENTS / 8 PATENT GROUPS",
      "PATENT DESIGN f = 36.000 mm",
      "MODELED f/3.6",
      "2ω = 89.6° AT y = 34.85 mm",
      "2 ASPHERICAL SURFACES",
      "PUBLISHED REAR-FOCUS ENDPOINT m = 0.200",
    ],
    elementCount: 10,
    groupCount: 8,
    focalLengthMm: { marketing: 35, design: 36.000133 },
    fNumber: { marketing: 3.5, design: 3.6 },
  },

  source: {
    patentNumber: "US 2001/0007512 A1",
    example: { label: "Embodiment 4", id: "4" },
    patentYear: 2001,
    authors: ["Takayuki Sensui"],
    assignees: ["Asahi Kogaku Kogyo Co., Ltd."],
    errata: [
      {
        status: "corrected",
        surface: "5A",
        field: "K",
        printed: 1,
        applied: -1,
        evidence: ["aberration-figure", "source-summary", "sibling-example"],
        note:
          "PDF p.14, paragraph 0078: signs restored as one surface-5 block. Among all 32 sign combinations, Figures 14A/C/D isolate K=-1, A4 positive, A6/A8/A10 negative (edge T/S=-0.218/-0.101 mm); the 44.8-degree field gives y=34.819 mm, consistent with the rounded 34.85 mm / 44.8-degree source field. Printed block gives y=24.280 mm and edge T=+960.6 mm. Sibling examples: Embodiments 1 and 2 (PDF p.13, paragraphs 0069 and 0072) print the same surface 5 as K -1.00, A4 positive, A6 and A8 negative; Embodiment 2 also prints A10 negative (Embodiment 1 has no A10 term).",
      },
      {
        status: "corrected",
        surface: "5A",
        field: "A6",
        printed: 2.868e-9,
        applied: -2.868e-9,
        evidence: ["aberration-figure", "source-summary", "sibling-example"],
        note:
          "PDF p.14, paragraph 0078: signs restored as one surface-5 block. Among all 32 sign combinations, Figures 14A/C/D isolate K=-1, A4 positive, A6/A8/A10 negative (edge T/S=-0.218/-0.101 mm); the 44.8-degree field gives y=34.819 mm, consistent with the rounded 34.85 mm / 44.8-degree source field. Printed block gives y=24.280 mm and edge T=+960.6 mm. Sibling examples: Embodiments 1 and 2 (PDF p.13, paragraphs 0069 and 0072) print the same surface 5 as K -1.00, A4 positive, A6 and A8 negative; Embodiment 2 also prints A10 negative (Embodiment 1 has no A10 term).",
      },
      {
        status: "corrected",
        surface: "5A",
        field: "A8",
        printed: 1.268e-11,
        applied: -1.268e-11,
        evidence: ["aberration-figure", "source-summary", "sibling-example"],
        note:
          "PDF p.14, paragraph 0078: signs restored as one surface-5 block. Among all 32 sign combinations, Figures 14A/C/D isolate K=-1, A4 positive, A6/A8/A10 negative (edge T/S=-0.218/-0.101 mm); the 44.8-degree field gives y=34.819 mm, consistent with the rounded 34.85 mm / 44.8-degree source field. Printed block gives y=24.280 mm and edge T=+960.6 mm. Sibling examples: Embodiments 1 and 2 (PDF p.13, paragraphs 0069 and 0072) print the same surface 5 as K -1.00, A4 positive, A6 and A8 negative; Embodiment 2 also prints A10 negative (Embodiment 1 has no A10 term).",
      },
      {
        status: "corrected",
        surface: "5A",
        field: "A10",
        printed: 4.817e-16,
        applied: -4.817e-16,
        evidence: ["aberration-figure", "source-summary", "sibling-example"],
        note:
          "PDF p.14, paragraph 0078: signs restored as one surface-5 block. Among all 32 sign combinations, Figures 14A/C/D isolate K=-1, A4 positive, A6/A8/A10 negative (edge T/S=-0.218/-0.101 mm); the 44.8-degree field gives y=34.819 mm, consistent with the rounded 34.85 mm / 44.8-degree source field. Printed block gives y=24.280 mm and edge T=+960.6 mm. Sibling examples: Embodiments 1 and 2 (PDF p.13, paragraphs 0069 and 0072) print the same surface 5 as K -1.00, A4 positive, A6 and A8 negative; Embodiment 2 also prints A10 negative (Embodiment 1 has no A10 term).",
      },
    ],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.7725,
      vd: 49.6,
      focalLengthMm: -55.10757,
      glass: "773496 — lanthanum-flint class (vendor unresolved)",
      apd: false,
      role: "Front negative meniscus of the fixed negative group.",
    },
    {
      id: 2,
      name: "L2g",
      label: "Element 2 glass substrate",
      type: "Negative Meniscus",
      nd: 1.72916,
      vd: 54.7,
      focalLengthMm: -56.961549,
      glass: "729547 — lanthanum-crown class (vendor unresolved)",
      apd: false,
      role: "Glass substrate of the bonded hybrid asphere.",
      cemented: "H1",
    },
    {
      id: 3,
      name: "L2r",
      label: "Element 2 synthetic-resin layer",
      type: "Negative Meniscus (1× Asph)",
      nd: 1.527,
      vd: 43.7,
      focalLengthMm: -252.107126,
      glass: "Unmatched (synthetic resin; patent nd=1.52700, νd=43.7)",
      apd: false,
      role: "Bonded 0.400 mm resin layer carrying the image-side hybrid asphere 5A.",
      cemented: "H1",
    },
    {
      id: 4,
      name: "L3",
      label: "Element 3",
      type: "Biconvex Positive",
      nd: 1.7552,
      vd: 27.5,
      focalLengthMm: 68.226169,
      glass: "755275 — dense-flint class (vendor unresolved)",
      apd: false,
      role: "Positive element following the front negative pair.",
    },
    {
      id: 5,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.51742,
      vd: 52.4,
      focalLengthMm: 52.347624,
      glass: "517524 — crown-flint class (vendor unresolved)",
      apd: false,
      role: "Positive front member of the first cemented pair.",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L5",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 1.804,
      vd: 46.6,
      focalLengthMm: -31.141651,
      glass: "804466 — lanthanum-flint class (vendor unresolved)",
      apd: false,
      role: "Negative rear member of D1; the cemented pair is net negative in air.",
      cemented: "D1",
    },
    {
      id: 7,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.51823,
      vd: 59,
      focalLengthMm: 59.735483,
      glass: "518590 — crown class (vendor unresolved)",
      apd: false,
      role: "Final positive element of the fixed negative group G1.",
    },
    {
      id: 8,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.2,
      focalLengthMm: 46.87832,
      glass: "487702 — fluor-crown class (vendor unresolved)",
      apd: false,
      role: "Positive front member of the moving rear cemented pair.",
      cemented: "D2",
    },
    {
      id: 9,
      name: "L8",
      label: "Element 8",
      type: "Negative Meniscus",
      nd: 1.84666,
      vd: 23.8,
      focalLengthMm: -135.995313,
      glass: "847238 — special dense-flint class (vendor unresolved)",
      apd: false,
      role: "Negative rear member of D2; the cemented pair remains net positive in air.",
      cemented: "D2",
    },
    {
      id: 10,
      name: "L9",
      label: "Element 9",
      type: "Negative Meniscus",
      nd: 1.84666,
      vd: 23.8,
      focalLengthMm: -110.619878,
      glass: "847238 — special dense-flint class (vendor unresolved)",
      apd: false,
      role: "Negative meniscus behind the internal diaphragm.",
    },
    {
      id: 11,
      name: "L10",
      label: "Element 10",
      type: "Biconvex Positive (1× Asph)",
      nd: 1.58636,
      vd: 60.9,
      focalLengthMm: 108.520463,
      glass: "Unmatched (barium-crown vicinity; no exact public-catalog match)",
      apd: false,
      role: "Final positive element with aspherical image-side surface 19A.",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspherical coefficients ── */
  surfaces: [
    { label: "1", R: 53.064, d: 2.2, sd: 26.8, medium: 1 },
    { label: "2", R: 23.194, d: 10.016, sd: 20.8 },
    { label: "3", R: 59.563, d: 2, sd: 20.3, medium: 2 },
    { label: "4", R: 24.124, d: 0.4, sd: 18.3, medium: 3 },
    {
      label: "5A",
      R: 20.3,
      d: 12.107,
      sd: 17.0, // Figure 13 optical curve endpoint; excludes the outer flat mechanical rim.
      asphere: {
        K: -1, // Source erratum: printed +1; block isolated by Figures 14A/C/D and source field summary.
        A4: 3.06e-6,
        A6: -2.868e-9, // Source erratum: printed positive; same independently checked sign block.
        A8: -1.268e-11, // Source erratum: printed positive; same independently checked sign block.
        A10: -4.817e-16, // Source erratum: printed positive; edge T changes +0.086 to -0.218 mm.
      },
    },
    { label: "6", R: 53.743, d: 5.485, sd: 18.8, medium: 4 },
    { label: "7", R: -1193.312, d: 2.137, sd: 18.8 },
    { label: "8", R: -192.777, d: 11, sd: 18.5, medium: 5 },
    { label: "9", R: -24.211, d: 2, sd: 18.5, medium: 6 },
    { label: "10", R: -760.091, d: 0.165, sd: 18.4 },
    { label: "11", R: -440.523, d: 8.739, sd: 17.5, medium: 7 },
    { label: "12", R: -29.12, sd: 18.7 },
    { label: "13", R: 35.438, d: 5.24, sd: 12.4, medium: 8 },
    { label: "14", R: -61.231, d: 1.5, sd: 12.4, medium: 9 },
    { label: "15", R: -132.245, d: 9.424, sd: 12.4 },
    { label: "STO", R: "flat", d: 12.318 },
    { label: "16", R: 97.265, d: 1.492, sd: 10.5, medium: 10 },
    { label: "17", R: 47.378, d: 0.949, sd: 10.5 },
    { label: "18", R: 182.535, d: 2.752, sd: 10.2, medium: 11 },
    { label: "19A", R: -97.141, sd: 10.5, asphere: { K: 0, A4: 7.658e-6, A6: 9.964e-9, A8: 2.314e-11, A10: 0 } },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 57.800 mm air gap after surface 19A ends within 0.001 mm of paraxial focus.",
  },

  /* ── Focus configuration ── */
  focus: {
    closeFocusM: 0.336052,
    description:
      "PUBLISHED rear focus: G2 (13–19A, including STO) translates 7.810 mm objectward. " +
      "The patent endpoint is m=0.200 and solves to 0.336052 m object-to-image distance; the marketed " +
      "0.3 m / 0.25x values are not forced onto this prescription.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 177.05,
        distanceReference: "first-surface",
        sourceMagnification: "0.200",
        source: "US 2001/0007512 A1, Embodiment 4 (PDF p. 14): prints “x−1/5 (minimum distance); m = 0.200” for the close-focus state whose gaps this keyframe carries, a magnification with no object distance. The object distance is solved from the prescription: it focuses the state on its image plane, where the paraxial magnification is 0.20000.",
      },
    ],
    // (moved from publishedStations) The close-focus row is source-tabulated.
    published: [1],
  },

  /* (moved from var) ── Published rear-focus movement ── */
  gaps: { "12": { label: "D12", values: [[11.274, 3.464]] }, "19A": { label: "BF", values: [[57.8, 65.61]] } },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 3.6, fStops: [3.6, 4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32, blades: 8 },

  projection: { kind: "rectilinear", fullFieldDeg: 89.6, maxTraceFieldDeg: 44.8 },

  /* ── Visual annotations ── */
  groups: [
    { text: "G1 — FIXED NEGATIVE", fromSurface: "1", toSurface: "12" },
    { text: "G2 — MOVING POSITIVE", fromSurface: "13", toSurface: "19A" },
  ],
  doublets: [
    { text: "H1", fromSurface: "3", toSurface: "5A" },
    { text: "D1", fromSurface: "8", toSurface: "10" },
    { text: "D2", fromSurface: "13", toSurface: "15" },
  ],

  /* ── Layout ── */
  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
