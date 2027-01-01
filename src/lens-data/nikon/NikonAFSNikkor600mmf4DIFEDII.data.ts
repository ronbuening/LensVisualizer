import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — NIKON AI AF-S NIKKOR 600mm f/4 D IF-ED II                      ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║ Source: US 5,745,306 A, Example 3 (Susumu Sato / Nikon Corporation).       ║
 * ║ Correlation: Nikon AI AF-S Nikkor ED 600mm f/4D II IF.                     ║
 * ║ The model draws 10 powered elements / 7 groups plus both source filter      ║
 * ║ plates. The inactive S2 plane is folded into its adjacent air gap; neither  ║
 * ║ plate is counted in `elementCount`.                                          ║
 * ║ All powered surfaces are spherical.                                         ║
 * ║                                                                              ║
 * ║ FOCUS STATUS: PUBLISHED. G2 translates imageward by 10.8634 mm from the     ║
 * ║ infinity state to the patent's R = 6000 mm object-to-image close state.      ║
 * ║ Variable gaps are source d11 = 33.4177 → 44.2811 mm and                     ║
 * ║ d16 = 16.5738 → 5.7105 mm. No production-MFD extrapolation is modeled.      ║
 * ║                                                                              ║
 * ║ NO SCALING. The design remains the patent's approximately 588 mm, f/4.08    ║
 * ║ prescription; 600 mm f/4 is marketing metadata only.                         ║
 * ║                                                                              ║
 * ║ SOURCE PLATES: surfaces 1–2 are the front protective plane plate: 5.0 mm,    ║
 * ║ nd 1.516800, νd 64.10, followed by the printed 1.2 mm air to surface 3.    ║
 * ║ Its inferred square sd=77 mm clears the measured 72.9841 mm beam envelope   ║
 * ║ by 5%, rounded up to 0.5 mm. Source surface 21 is an inactive bookkeeping   ║
 * ║ plane folded into air; no rear-focus recalibration is applied. Source       ║
 * ║ surfaces 22–23 (rear filter, 2.0 mm, nd 1.516800, νd 64.10) are drawn as a   ║
 * ║ plane-parallel plate element and traced by every analysis; its               ║
 * ║ semi-diameter is a ray-trace estimate (the source lists none). STO stores    ║
 * ║ 36.5 + 2.0 = 38.5 mm to the filter (the S21 plane is folded out), then       ║
 * ║ Bf = 115.6862 mm to the image.                                               ║
 * ║ Air-equivalent STO-to-image: 38.5 + 2.0/1.5168 + 115.6862 = 155.504765 mm.   ║
 * ║                                                                              ║
 * ║ SEMI-DIAMETERS: the patent does not tabulate per-surface clear apertures.    ║
 * ║ Surface 3 is anchored to the printed condition (12), Φ/f1 = 0.593, with      ║
 * ║ independently traced f1 giving Φ ≈ 144.08 mm (sd ≈ 72.04 mm). Remaining      ║
 * ║ SDs are constrained by f/4.08 marginal-ray heights, Fig. 7 proportions,     ║
 * ║ the printed G2 effective-diameter scale, and current edge/slope/cross-gap    ║
 * ║ geometry checks. The printed G2 diameter 38.8 mm is not treated as a hard   ║
 * ║ clear-aperture cap because that would clip the f/4.08 paraxial marginal ray.║
 * ║                                                                              ║
 * ║ GLASS: the patent publishes nd/νd only. Vendor provenance is unresolved, so ║
 * ║ qualified catalog-equivalent curves are spectral proxies, not production    ║
 * ║ identities. nC/nF/ng/dPgF remain intentionally unauthored.                  ║
 * ║                                                                              ║
 * ║ Manufacturer identity/specification sources:                                 ║
 * ║ https://cdn-10.nikon-cdn.com/pdf/manuals/lenses/AF/AFS_600_4_04.pdf          ║
 * ║ https://imaging.nikon.com/imaging/information/products_history/2000/         ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "nikon-af-s-nikkor-600mm-f4d-if-ed-ii",
  maker: "Nikon",
  name: "NIKON AI AF-S NIKKOR 600mm f/4 D IF-ED II",
  subtitle: "US 5,745,306 A — Example 3 — Nikon internal-focus telephoto match",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "10 ELEMENTS / 7 GROUPS",
      "600 mm f/4 (marketed)",
      "EFL ≈ 587.793 mm (design)",
      "F/4.08 DESIGN",
      "3 ED ELEMENTS",
      "135 FORMAT",
    ],
    elementCount: 10,
    groupCount: 7,
    acceptsTeleconverters: true, // Nikon lists this lens as compatible with the AF-S TC-20E III
    focalLengthMm: { marketing: 600, design: 587.7929294517706 },
    fNumber: { marketing: 4, design: 4.08 },
  },

  source: {
    patentNumber: "US 5,745,306 A",
    example: { label: "Example 3", id: "3" },
    patentYear: 1998,
    authors: ["Susumu Sato"],
    assignees: ["Nikon Corporation"],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L11",
      label: "L11 — ED",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.52,
      focalLengthMm: 369.599452,
      glass: "J-FKH1 catalog equivalent (patent 498825; production supplier unspecified)",
      apd: "inferred",
      apdNote:
        "ED assignment from Nikon's three-element production specification and the prescription's three 1.49782/82.52 positions; the patent publishes nd/νd only.",
      role: "First positive collector in G11; one of the three production-correlated ED/high-Abbe elements.",
      diagramLabel: "L11",
    },
    {
      id: 2,
      name: "L12",
      label: "L12 — ED",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.52,
      focalLengthMm: 305.823995,
      glass: "J-FKH1 catalog equivalent (patent 498825; production supplier unspecified)",
      apd: "inferred",
      apdNote:
        "ED assignment from Nikon's three-element production specification and the prescription's three 1.49782/82.52 positions; the patent publishes nd/νd only.",
      role: "Second positive collector in G11; one of the three production-correlated ED/high-Abbe elements.",
      diagramLabel: "L12",
    },
    {
      id: 3,
      name: "L13",
      label: "L13",
      type: "Biconcave Negative",
      nd: 1.804109,
      vd: 46.54,
      focalLengthMm: -261.91592,
      glass: "TAF3D catalog equivalent (patent 804465; production supplier unspecified)",
      role: "Negative G11 corrector immediately behind the two positive front elements.",
      diagramLabel: "L13",
    },
    {
      id: 4,
      name: "L14a",
      label: "L14a",
      type: "Negative Meniscus (convex to object)",
      nd: 1.804109,
      vd: 46.54,
      focalLengthMm: -258.787937,
      glass: "TAF3D catalog equivalent (patent 804465; production supplier unspecified)",
      role: "Negative front component of the positive cemented G12 doublet.",
      diagramLabel: "L14a",
      cemented: "L14",
    },
    {
      id: 5,
      name: "L14b",
      label: "L14b — ED",
      type: "Positive Meniscus (convex to object)",
      nd: 1.49782,
      vd: 82.52,
      focalLengthMm: 137.825098,
      glass: "J-FKH1 catalog equivalent (patent 498825; production supplier unspecified)",
      apd: "inferred",
      apdNote:
        "ED assignment from Nikon's three-element production specification and the prescription's three 1.49782/82.52 positions; the patent publishes nd/νd only.",
      role: "Positive rear component of G12; the third production-correlated ED/high-Abbe element.",
      diagramLabel: "L14b",
      cemented: "L14",
    },
    {
      id: 6,
      name: "L21",
      label: "L21",
      type: "Negative Meniscus (convex to object)",
      nd: 1.787971,
      vd: 47.47,
      focalLengthMm: -145.383568,
      glass: "TAF4 catalog equivalent (patent 788475; production supplier unspecified)",
      role: "First negative element of the translating internal-focus group G2.",
      diagramLabel: "L21",
    },
    {
      id: 7,
      name: "L22a",
      label: "L22a",
      type: "Positive Meniscus (concave to object)",
      nd: 1.805182,
      vd: 25.41,
      focalLengthMm: 101.458936,
      glass: "SF6 catalog equivalent (patent 805254; production supplier unspecified)",
      role: "Positive front component of the cemented negative G2 doublet.",
      diagramLabel: "L22a",
      cemented: "L22",
    },
    {
      id: 8,
      name: "L22b",
      label: "L22b",
      type: "Biconcave Negative",
      nd: 1.64,
      vd: 60.03,
      focalLengthMm: -57.087016,
      glass: "S-BSM81 catalog equivalent (patent 640600; production supplier unspecified)",
      role: "Negative rear component of the cemented negative G2 doublet.",
      diagramLabel: "L22b",
      cemented: "L22",
    },
    {
      id: 9,
      name: "L3a",
      label: "L3a",
      type: "Biconvex Positive",
      nd: 1.518601,
      vd: 69.98,
      focalLengthMm: 93.589918,
      glass: "J-PKH1 catalog equivalent (patent 519700; production supplier unspecified)",
      role: "Positive front component of the cemented positive rear group G3.",
      diagramLabel: "L3a",
      cemented: "L3",
    },
    {
      id: 10,
      name: "L3b",
      label: "L3b",
      type: "Negative Meniscus (concave to object)",
      nd: 1.80384,
      vd: 33.89,
      focalLengthMm: -221.760734,
      glass: "E-LAFH2 catalog equivalent (patent 804339; production supplier unspecified)",
      role: "Negative rear component of the cemented positive rear group G3.",
      diagramLabel: "L3b",
      cemented: "L3",
    },
    {
      id: 11,
      name: "F",
      label: "Slip-in filter F",
      type: "Plane-Parallel Plate",
      nd: 1.5168,
      vd: 64.1,
      glass: "J-BK7A catalog-coordinate proxy (production supplier unspecified)",
      role: "Plane-parallel filter plate of the patent prescription (US 5,745,306 A, Example 3 Table 3 surfaces 22–23), in the rear filter holder. The design is computed with it in place, so it is drawn and traced as part of the working system. Semi-diameter is a ray-trace estimate; the source lists none. Not counted in elementCount.",
    },
    {
      id: 12,
      name: "P1",
      label: "Front protective filter P1",
      type: "Plane-Parallel Plate",
      nd: 1.5168,
      vd: 64.1,
      glass: "J-BK7A catalog-coordinate proxy (production supplier unspecified)",
      diagramLabel: "P1",
      role: "Source Table 3 surfaces 1–2: 5 mm front protective plane plate, followed by 1.2 mm air. The unprinted square semi-diameter is the full wide-open beam envelope (72.9841 mm) plus 5%, rounded up to 0.5 mm. Separate from the ten powered elements; not counted in elementCount.",
    },
  ],

  /* ── Source prescription: surfaces 1–20, plus rear filter surfaces 22–23 ── */
  surfaces: [
    // Source-listed front protective plate; no optionality clause was established.
    { label: "1", R: "flat", d: 5.0, sd: 77, medium: 12 },
    { label: "2", R: "flat", d: 1.2, sd: 77 },
    { label: "3", R: 247.184, d: 18.3, sd: 72.05, medium: 1 },
    { label: "4", R: -702.03, d: 0.2, sd: 72.05 },
    { label: "5", R: 217.555, d: 19.8, sd: 72.05, medium: 2 },
    { label: "6", R: -491.808, d: 2.5, sd: 72.05 },
    { label: "7", R: -463.433, d: 6.5, sd: 68.5, medium: 3 },
    { label: "8", R: 388.465, d: 154.5, sd: 68.5 },
    { label: "9", R: 104.65, d: 5.5, sd: 40.0, medium: 4 },
    { label: "10", R: 68.001, d: 14.9, sd: 40.0, medium: 5 },
    { label: "11", R: 7079.0, sd: 40.0 },
    { label: "12", R: 524.96, d: 2.8, sd: 21.5, medium: 6 },
    { label: "13", R: 93.816, d: 3.4, sd: 21.5 },
    { label: "14", R: -284.159, d: 5.7, sd: 20.55, medium: 7 },
    { label: "15", R: -64.019, d: 2.8, sd: 20.55, medium: 8 },
    { label: "16", R: 86.558, sd: 20.55 },
    { label: "17", R: 112.205, d: 7.0, sd: 20.5, medium: 9 },
    { label: "18", R: -83.713, d: 3.5, sd: 20.5, medium: 10 },
    { label: "19", R: -160.774, d: 2.7, sd: 20.5 },
    // STO → rear filter: source d20 36.5 + d21 2.0 (inactive S21 plane folded out)
    { label: "STO", R: "flat", d: 38.5 },
    // Slip-in filter F (US 5,745,306 A, Example 3 Table 3 surfaces 22–23), drawn as a plane-parallel plate.
    // Its sd is a ray-trace estimate (the source lists none).
    // Gap to the image: Bf 115.6862 at infinity and close focus
    { label: "22", R: "flat", d: 2.0, sd: 21, medium: 11 },
    { label: "23", R: "flat", d: 115.6862, sd: 21 }, // slip-in filter → image plane
  ],
  sensorStack: {
    source: "air",
    note: "The lens filter stays in the optical path. The table lists no separate sensor glass. The 115.686 mm air gap after surface 23 ends within 0.001 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 6.0,
    description:
      "PUBLISHED inner focus: G2 translates imageward by 10.8634 mm from infinity to the patent R=6000 mm object-to-image state; d11 33.4177→44.2811 mm and d16 16.5738→5.7105 mm. This endpoint is not Nikon's marketed 5.4/5.6 m MFD.",
    // (moved from publishedStations) The close-focus row is source-tabulated.
    published: [1],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 5537.434,
        distanceReference: "first-surface",
        source:
          "US5745306-2, Example 3, Table 3, Variable Interval Upon Focusing, Closest Distance column, D0 row, PDF p. 23: D0 = 5537.4340 (mm); d11=44.2811 mm, d16=5.7105 mm. Distance reference: PDF p. 23, printed col. 14.",
      },
    ],
  },

  gaps: { "11": { label: "D11", values: [[33.4177, 44.2811]] }, "16": { label: "D16", values: [[16.5738, 5.7105]] } },

  aperture: { nominalFNumber: 4.08, fStops: [4.08, 5.6, 8, 11, 16] },

  groups: [
    { text: "G1", fromSurface: "3", toSurface: "11" },
    { text: "G2 (FOCUS)", fromSurface: "12", toSurface: "16" },
    { text: "G3", fromSurface: "17", toSurface: "19" },
  ],
  doublets: [
    { text: "L14", fromSurface: "9", toSurface: "11" },
    { text: "L22", fromSurface: "14", toSurface: "16" },
    { text: "L3", fromSurface: "17", toSurface: "19" },
  ],

  layout: { yScFill: 0.55 },
} satisfies LensDataV2Input;

export default LENS_DATA;
