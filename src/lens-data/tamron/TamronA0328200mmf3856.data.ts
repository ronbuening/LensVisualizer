import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — TAMRON AF 28-200mm f/3.8-5.6 Super XR Aspherical [IF] MACRO             ║
 * ╠══════════════════════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 6,437,923 B1, Example 1 / Table 1 (Yasuharu Yamada, Tamron).        ║
 * ║  Production correlation: Tamron Model A03. Manufacturer metadata is kept separate    ║
 * ║  from the patent design values.                                                      ║
 * ║                                                                                      ║
 * ║  Physical prescription: 15 lens pieces / 14 air-separated groups.                    ║
 * ║  Modeling entries: 18, because each of the three composite aspherical lens pieces    ║
 * ║  is represented as a glass substrate plus its bonded 0.2 mm resin layer.             ║
 * ║  Four moving optical groups: G1 positive, G2 negative, G3 positive, G4 positive.     ║
 * ║                                                                                      ║
 * ║  Zoom variables: D6, D15, D23, and derived BF.                                       ║
 * ║  Focus variables: D6 and D15 only. The patent states G2-only inner focus but does    ║
 * ║  not publish close-focus spacing rows. Close focus is therefore a                    ║
 * ║  CONSTRAINED_RECONSTRUCTION solved at Tamron's 0.49 m MFD with the image plane       ║
 * ║  fixed, G1/G3/G4 fixed, G2 translating only, and D6 + D15 conserved at each zoom     ║
 * ║  station. The 0.49 m object distance is normalized from object plane to the fixed    ║
 * ║  paraxial image/focal plane.                                                         ║
 * ║                                                                                      ║
 * ║  SOURCE CORRECTION, SURFACE 31: patent Table 1 visibly prints surface 31             ║
 * ║  n=1.53610, ν=48.9. Independent three-state EFL fitting requires n=1.53172; this     ║
 * ║  file uses 1.53172 and retains the raw printed value here for auditability. The      ║
 * ║  printed index gives f = 28.53 / 72.69 / 186.67 mm against the stated 29.07 /        ║
 * ║  74.76 / 193.0 mm and a full-aperture marginal focus -0.50 / -0.71 / -0.89 mm        ║
 * ║  from the paraxial one, where Figs. 2-4 plot about -0.24 / -0.13 / -0.06 mm.         ║
 * ║                                                                                      ║
 * ║  SOURCE CORRECTION, ASPHERE SIGNS: the patent's coefficient block prints five        ║
 * ║  terms without a minus sign that this file carries negative:                         ║
 * ║      r7   A6 = 8.27233e-09, A8 = 1.82191e-11                                         ║
 * ║      r30  A6 = 1.08319e-07, A8 = 2.76656e-10, A10 = 1.51768e-11                      ║
 * ║  As printed, the full-aperture marginal ray focuses +11.6 / +50.7 / +84.9 mm from    ║
 * ║  the paraxial focus at the three zoom states, against the -0.24 / -0.13 / -0.06      ║
 * ║  mm of Figs. 2-4; the chief rays at the printed half-angles 37.1 / 15.6 / 6.2 deg    ║
 * ║  reach 22.53 / 21.78 / 21.60 mm, which no single image height satisfies within       ║
 * ║  the rounding of the angles; and no single stop radius gives the printed F3.69 /     ║
 * ║  F5.03 / F5.82. With the five minus signs the marginal ray focuses -0.23 / -0.12     ║
 * ║  / -0.05 mm from the paraxial focus, the chief rays reach 21.60 / 21.71 / 21.59      ║
 * ║  mm (one image height of 21.63-21.65 mm fits all three), and a stop radius of        ║
 * ║  8.469-8.472 mm gives all three f-numbers. Of the 4096 sign combinations of the      ║
 * ║  twelve polynomial terms this is the only one that follows the                       ║
 * ║  spherical-aberration, astigmatism and distortion curves of Figs. 2-4. The           ║
 * ║  printed f-numbers and half-angles fail with the printed r7 block, need the r7 A6    ║
 * ║  sign, and hold with the corrected set; with r7 corrected the half-angles exclude    ║
 * ║  the printed r30 block by a narrow margin (37.1 deg chief ray at 21.89 mm). The      ║
 * ║  signs of r7 A8 and of the three r30 terms are fixed by the figures. See             ║
 * ║  sourceErrata and the audit log.                                                     ║
 * ║                                                                                      ║
 * ║  The r17 A10 line is garbled in print ("-1.73954x-10 12"). It is read as             ║
 * ║  -1.73954e-12, the only reading of those characters that follows Figs. 2-4.          ║
 * ║                                                                                      ║
 * ║  Semi-diameters are not published. Values below are modeled from the patent ray      ║
 * ║  envelopes, the fixed stop inferred from the three published f-numbers, Fig. 1       ║
 * ║  relative element sizes, condition (9)'s compact-front constraint, and the           ║
 * ║  current edge/slope/conic/cross-gap geometry limits. The compact front group         ║
 * ║  intentionally permits field-dependent vignetting as described by the patent.        ║
 * ║  Surfaces 22 and 23 (L10) carry 8.8 mm: the stated on-axis ray reaches 8.7546 and    ║
 * ║  8.7385 mm there at 193 mm, the station that needs most, rounded up to one decimal.  ║
 * ║  Fig. 1 draws L10 with a square-cut rim, and its two faces carry one value.          ║
 * ║                                                                                      ║
 * ║  gapSagFrac is 0.91 for the pair 21/22 (L9 rear, L10 front). At 8.8 mm the two       ║
 * ║  sags fill 1.2718 mm of the fixed 1.400 mm air space (90.84 %) and leave 0.128 mm    ║
 * ║  clear; the default 0.90 stops at 8.7595 mm. The faces meet at 9.228 mm, and Fig. 1  ║
 * ║  draws L9 and L10 in contact outside the concave face of L10.                        ║
 * ║                                                                                      ║
 * ║  Spectral note: the patent publishes only d-line-like nd/νd coordinates and names    ║
 * ║  no glass supplier. Vendor-neutral six-digit classes are therefore used. nC, nF,     ║
 * ║  ng, and dPgF are intentionally not invented from a particular supplier's catalog.   ║
 * ║                                                                                      ║
 * ║  No uniform prescription scaling is applied.                                         ║
 * ╚══════════════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "tamron-a03-28-200mm-f3p8-5p6",
  maker: "Tamron",
  name: "TAMRON AF 28-200mm f/3.8-5.6 Super XR Aspherical [IF] MACRO",
  subtitle:
    "US 6,437,923 B1 Example 1 — Model A03 match; documented surface-31 index and asphere-sign corrections",

  catalog: {
    lensMounts: ["nikon-f", "canon-ef", "sony-a", "pentax-k"],
    imageFormat: "135-full-frame",
    specs: [
      "28-200mm marketing / 29.07-193.0mm patent design",
      "15 PHYSICAL LENS PIECES / 14 GROUPS",
      "3 COMPOSITE ASPHERICAL LENSES",
      "0.49m MFD / 1:4 AT 200mm (MARKETING)",
    ],
    elementCount: 15,
    groupCount: 14,
    focalLengthMm: { marketing: [28, 200], design: [29.07140766359664, 192.98818547276178] },
    fNumber: {
      design: 3.69, // Table 1 heading: F3.69 through F5.03 to F5.82
    },
  },

  source: {
    patentNumber: "US 6,437,923 B1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2002,
    authors: ["Yasuharu Yamada"],
    assignees: ["Tamron Co., Ltd."],
    errata: [
      {
        status: "corrected",
        surface: "7A",
        field: "A6",
        printed: 8.27233e-9,
        applied: -8.27233e-9,
        evidence: ["aberration-figure", "source-summary"],
        note: "Printed without a minus sign. With the printed sign and the other corrections the tele marginal ray focuses −1.00 mm from the paraxial focus where Fig. 4 plots about −0.06 mm, the 37.1° chief ray reaches 22.02 mm against 21.59 mm at 6.2°, and no single stop radius gives F3.69, F5.03 and F5.82; the negative sign gives −0.05 mm, 21.60 mm and one radius of 8.469–8.472 mm.",
      },
      {
        status: "corrected",
        surface: "7A",
        field: "A8",
        printed: 1.82191e-11,
        applied: -1.82191e-11,
        evidence: ["aberration-figure", "source-summary"],
        note: "Printed without a minus sign. With the printed sign and the other corrections the tele marginal ray focuses −0.20 mm from the paraxial focus where Fig. 4 plots about −0.06 mm, and distortion at 37.1° is −1.04 % where Fig. 2 plots about −1.75 %; the negative sign gives −0.05 mm and −1.75 %. The printed half-angles and f-numbers reject the printed r7 block and hold with the corrected one; they hold with either sign of this one term.",
      },
      {
        status: "corrected",
        surface: "30A",
        field: "A6",
        printed: 1.08319e-7,
        applied: -1.08319e-7,
        evidence: ["aberration-figure", "source-summary"],
        note: "Printed without a minus sign. With the printed sign and the other corrections the marginal ray focuses +6.0 / +20.0 / +31.1 mm from the paraxial focus at the three zoom states where Figs. 2-4 plot about −0.24 / −0.13 / −0.06 mm; the negative sign gives −0.23 / −0.12 / −0.05 mm. With the three r30 terms as printed the 37.1° chief ray reaches 21.89 mm, 0.06 mm outside what the rounding of the angles allows beside the 21.76 and 21.60 mm of the 15.6° and 6.2° rays; with them negative the three reach 21.60 / 21.71 / 21.59 mm. The half-angles do not separate this term from the other two r30 terms.",
      },
      {
        status: "corrected",
        surface: "30A",
        field: "A8",
        printed: 2.76656e-10,
        applied: -2.76656e-10,
        evidence: ["aberration-figure", "source-summary"],
        note: "Printed without a minus sign. With the printed sign and the other corrections the marginal ray focuses +0.73 / +3.04 / +4.69 mm from the paraxial focus at the three zoom states where Figs. 2-4 plot about −0.24 / −0.13 / −0.06 mm; the negative sign gives −0.23 / −0.12 / −0.05 mm. With the three r30 terms as printed the 37.1° chief ray reaches 21.89 mm, 0.06 mm outside what the rounding of the angles allows beside the 21.76 and 21.60 mm of the 15.6° and 6.2° rays; with them negative the three reach 21.60 / 21.71 / 21.59 mm. The half-angles do not separate this term from the other two r30 terms.",
      },
      {
        status: "corrected",
        surface: "30A",
        field: "A10",
        printed: 1.51768e-11,
        applied: -1.51768e-11,
        evidence: ["aberration-figure", "source-summary"],
        note: "Printed without a minus sign. With the printed sign and the other corrections the marginal ray focuses +3.14 / +13.74 / +22.30 mm from the paraxial focus at the three zoom states where Figs. 2-4 plot about −0.24 / −0.13 / −0.06 mm; the negative sign gives −0.23 / −0.12 / −0.05 mm. With the three r30 terms as printed the 37.1° chief ray reaches 21.89 mm, 0.06 mm outside what the rounding of the angles allows beside the 21.76 and 21.60 mm of the 15.6° and 6.2° rays; with them negative the three reach 21.60 / 21.71 / 21.59 mm. The half-angles do not separate this term from the other two r30 terms.",
      },
      {
        status: "corrected",
        surface: "31",
        field: "nd",
        printed: 1.5361,
        applied: 1.53172,
        evidence: ["source-summary", "aberration-figure"],
        note: "Table 1 prints 1.53610, the resin index of rows 7, 17 and 29, beside ν 48.9. It gives f = 28.53 / 72.69 / 186.67 mm against the stated 29.07 / 74.76 / 193.0 mm and a marginal focus −0.50 / −0.71 / −0.89 mm from the paraxial one where Figs. 2-4 plot about −0.24 / −0.13 / −0.06 mm; 1.53172 gives 29.07 / 74.76 / 192.99 mm and −0.23 / −0.12 / −0.05 mm.",
      },
    ],
  },

  /* ── Elements ──
   * fl values are isolated-in-air first-order focal lengths of the individual modeling entries.
   * The three composite aspherical physical pieces are split into resin + substrate entries.
   */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.84666,
      vd: 23.8,
      focalLengthMm: -110.584526,
      glass: "847238 (vendor-neutral d-line class)",
      role: "G1 front negative meniscus; compact-front high-index member.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.6968,
      vd: 55.5,
      focalLengthMm: 77.694653,
      glass: "697555 (vendor-neutral d-line class)",
      role: "G1 positive member.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.7725,
      vd: 49.6,
      focalLengthMm: 118.924033,
      glass: "773496 (vendor-neutral d-line class)",
      role: "G1 rear positive meniscus.",
    },
    {
      id: 4,
      name: "L4r",
      label: "Element 4 resin layer",
      type: "Negative Meniscus (Asph)",
      nd: 1.5361,
      vd: 41.2,
      focalLengthMm: -571.028259,
      glass: "Unmatched (composite-asphere resin; nd=1.53610, νd=41.2)",
      role: "Bonded front resin layer of physical L4; surface 7A carries the patent asphere.",
      diagramLabel: "4r",
      cemented: "H1",
    },
    {
      id: 5,
      name: "L4",
      label: "Element 4 substrate",
      type: "Negative Meniscus",
      nd: 1.83481,
      vd: 42.7,
      focalLengthMm: -23.185503,
      glass: "835427 (vendor-neutral d-line class)",
      role: "Glass substrate of physical L4 in the negative focusing group G2.",
      diagramLabel: "4",
      cemented: "H1",
    },
    {
      id: 6,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.72,
      vd: 50.2,
      focalLengthMm: -30.510771,
      glass: "720502 (vendor-neutral d-line class)",
      role: "G2 negative element.",
      diagramLabel: "5",
    },
    {
      id: 7,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.84666,
      vd: 23.8,
      focalLengthMm: 20.000234,
      glass: "847238 (vendor-neutral d-line class)",
      role: "Strong positive member within G2.",
      diagramLabel: "6",
    },
    {
      id: 8,
      name: "L7",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.83481,
      vd: 42.7,
      focalLengthMm: -29.027707,
      glass: "835427 (vendor-neutral d-line class)",
      role: "G2 rear negative meniscus.",
      diagramLabel: "7",
    },
    {
      id: 9,
      name: "L8r",
      label: "Element 8 resin layer",
      type: "Meniscus Resin Layer (Asph)",
      nd: 1.5361,
      vd: 41.2,
      focalLengthMm: 32270.633934,
      glass: "Unmatched (composite-asphere resin; nd=1.53610, νd=41.2)",
      role: "Bonded front resin layer of physical L8; surface 17A carries the patent asphere.",
      diagramLabel: "8r",
      cemented: "H2",
    },
    {
      id: 10,
      name: "L8",
      label: "Element 8 substrate",
      type: "Biconvex Positive",
      nd: 1.79952,
      vd: 42.2,
      focalLengthMm: 42.835133,
      glass: "800422 (vendor-neutral d-line class)",
      role: "First positive lens piece of G3.",
      diagramLabel: "8",
      cemented: "H2",
    },
    {
      id: 11,
      name: "L9",
      label: "Element 9",
      type: "Positive Meniscus",
      nd: 1.72,
      vd: 50.2,
      focalLengthMm: 42.957701,
      glass: "720502 (vendor-neutral d-line class)",
      role: "G3 positive meniscus.",
      diagramLabel: "9",
    },
    {
      id: 12,
      name: "L10",
      label: "Element 10",
      type: "Biconcave Negative",
      nd: 1.84666,
      vd: 23.8,
      focalLengthMm: -36.974022,
      glass: "847238 (vendor-neutral d-line class)",
      role: "G3 negative rear element.",
      diagramLabel: "10",
    },
    {
      id: 13,
      name: "L11",
      label: "Element 11",
      type: "Biconvex Positive",
      nd: 1.51633,
      vd: 64.1,
      focalLengthMm: 33.429674,
      glass: "516641 (vendor-neutral d-line class)",
      role: "G4 front positive element.",
      diagramLabel: "11",
    },
    {
      id: 14,
      name: "L12",
      label: "Element 12",
      type: "Negative Meniscus",
      nd: 1.8061,
      vd: 40.9,
      focalLengthMm: -31.225697,
      glass: "806409 (vendor-neutral d-line class)",
      role: "G4 negative meniscus.",
      diagramLabel: "12",
    },
    {
      id: 15,
      name: "L13",
      label: "Element 13 substrate",
      type: "Biconvex Positive",
      nd: 1.51823,
      vd: 59,
      focalLengthMm: 28.949353,
      glass: "518590 (vendor-neutral d-line class)",
      role: "Glass substrate of physical L13 composite asphere in G4.",
      diagramLabel: "13",
      cemented: "H3",
    },
    {
      id: 16,
      name: "L13r",
      label: "Element 13 resin layer",
      type: "Meniscus Resin Layer (Asph)",
      nd: 1.5361,
      vd: 41.2,
      focalLengthMm: 34653.261974,
      glass: "Unmatched (composite-asphere resin; nd=1.53610, νd=41.2)",
      role: "Bonded rear resin layer of physical L13; surface 30A carries the patent asphere.",
      diagramLabel: "13r",
      cemented: "H3",
    },
    {
      id: 17,
      name: "L14",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.53172,
      vd: 48.9,
      focalLengthMm: 18.203627,
      glass: "532489 (vendor-neutral d-line class; source-corrected nd)",
      role: "Positive front member of the cemented rear pair; patent surface-31 n corrected from 1.53610 to 1.53172.",
      diagramLabel: "14",
      cemented: "D1",
    },
    {
      id: 18,
      name: "L15",
      label: "Element 15",
      type: "Biconcave Negative",
      nd: 1.7725,
      vd: 49.6,
      focalLengthMm: -12.937963,
      glass: "773496 (vendor-neutral d-line class)",
      role: "Negative rear member of the cemented G4 pair.",
      diagramLabel: "15",
      cemented: "D1",
    },
  ],

  /* ── Surface prescription ── */
  /* (moved from asph) ── Aspheres ──
   * Patent formula (10), with the division sign the print omits before the square bracket:
   * X(H) = (H²/R)/[1 + {1 − (1 + ε)(H²/R²)}^(1/2)] + A4·H⁴ + A6·H⁶ + A8·H⁸ + A10·H¹⁰, so K = ε.
   * Five polynomial terms carry a minus sign the patent's coefficient block does not print (see header, sourceErrata).
   */
  surfaces: [
    { label: "1", R: 179.53, d: 1.5, sd: 24.5, medium: 1 },
    { label: "2", R: 61.3, d: 1, sd: 24.5 },
    { label: "3", R: 61.62, d: 6.5, sd: 23.5, medium: 2 },
    { label: "4", R: -426.53, d: 0.2, sd: 23.5 },
    { label: "5", R: 48.45, d: 3.8, sd: 20.2, medium: 3 },
    { label: "6", R: 99.01, sd: 20.2 },
    {
      label: "7A",
      R: 67.95,
      d: 0.2,
      sd: 12.5,
      medium: 4,
      asphere: {
        K: 1.8366,
        A4: 9.76517e-6,
        A6: -8.27233e-9, // patent prints 8.27233×10-09 without the minus sign
        A8: -1.82191e-11, // patent prints 1.82191×10-11 without the minus sign
        A10: 6.33815e-13,
        A12: 0,
        A14: 0,
      },
    },
    { label: "8", R: 55.55, d: 0.8, sd: 12.5, medium: 5 },
    // Figure 1 air-facing land; cut held outward at 10.0 mm by the full beam guard.
    { label: "9", R: 14.26, d: 5.8, sd: 12.5, rimCutDepthMm: 4.093997835923897 },
    { label: "10", R: -35.32, d: 0.9, sd: 9.6, medium: 6 },
    { label: "11", R: 58.73, d: 0.1, sd: 9.6 },
    { label: "12", R: 30.04, d: 3.8, sd: 10.7, medium: 7 },
    { label: "13", R: -36.56, d: 0.7, sd: 10.7 },
    { label: "14", R: -23.34, d: 0.8, sd: 8.5, medium: 8 },
    { label: "15", R: -643.51, sd: 8.5 },
    { label: "STO", R: "flat", d: 0.9 },
    {
      label: "17A",
      R: 34.75,
      d: 0.2,
      sd: 9.6,
      medium: 9,
      asphere: {
        K: -0.1979,
        A4: 3.72528e-6,
        A6: 3.39383e-8,
        A8: 1.6258e-11,
        A10: -1.73954e-12, // patent line is garbled ("−1.73954×−10 12"); read as ×10-12, see header
        A12: 0,
        A14: 0,
      },
    },
    { label: "18", R: 34.75, d: 2.6, sd: 9.6, medium: 10 },
    { label: "19", R: -2289.84, d: 0.1, sd: 9.6 },
    { label: "20", R: 26.02, d: 2.5, sd: 9.8, medium: 11 },
    { label: "21", R: 157.33, d: 1.4, sd: 9.8 },
    { label: "22", R: -38.27, d: 0.8, sd: 8.8, medium: 12 }, // stated on-axis ray: 8.7546 mm at 193 mm
    { label: "23", R: 173.64, sd: 8.8 }, // stated on-axis ray: 8.7385 mm at 193 mm
    { label: "24", R: 23.69, d: 4.3, sd: 11.4, medium: 13 },
    { label: "25", R: -59.67, d: 0.2, sd: 11.4 },
    { label: "26", R: 58.16, d: 0.8, sd: 12.4, medium: 14 },
    { label: "27", R: 17.46, d: 0.7, sd: 12.4 },
    { label: "28", R: 24.79, d: 3.8, sd: 7.9, medium: 15 },
    { label: "29", R: -36.01, d: 0.2, sd: 7.9, medium: 16 },
    {
      label: "30A",
      R: -36.01,
      d: 0.2,
      sd: 7.9,
      asphere: {
        K: 1.3716,
        A4: 6.11041e-7,
        A6: -1.08319e-7, // patent prints 1.08319×10-07 without the minus sign
        A8: -2.76656e-10, // patent prints 2.76656×10-10 without the minus sign
        A10: -1.51768e-11, // patent prints 1.51768×10-11 without the minus sign
        A12: 0,
        A14: 0,
      },
    },
    { label: "31", R: 152.16, d: 5.8, sd: 8.8, medium: 17 },
    { label: "32", R: -10.2, d: 0.8, sd: 8.8, medium: 18 },
    { label: "33", R: 513.23, sd: 8.8 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 29.07, nominalFNumber: 3.696023631890291, published: true, label: "Wide" },
      { focalLengthMm: 74.76, nominalFNumber: 5.021169537267115, published: true },
      { focalLengthMm: 193, nominalFNumber: 5.820482752595908, published: true, label: "Tele" },
    ],
    apertureModel: "fixed-iris",
    step: 0.004,
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.001 mm of paraxial focus across the modeled zoom stations.",
  },

  focus: {
    closeFocusM: 0.49,
    description:
      "CONSTRAINED_RECONSTRUCTION: patent-published G2-only inner focus, solved at the Tamron A03 0.49 m MFD with a fixed paraxial image plane; G1/G3/G4 remain fixed, only G2 translates, and D6 + D15 is conserved at every zoom station.",
  },

  /* (moved from var) ── Zoom and constrained close-focus spacings ── */
  gaps: {
    "6": {
      label: "D6 (G1-G2)",
      values: [
        [1.768, 0.604588403745379],
        [23.261, 20.465266844641988],
        [42.131, 32.89149560148394],
      ],
    },
    "15": {
      label: "D15 (G2-STO)",
      values: [
        [19.553, 20.716411596254623],
        [10.101, 12.896733155358012],
        [0.969, 10.208504398516062],
      ],
    },
    "23": {
      label: "D23 (G3-G4)",
      values: [
        [5.785, 5.785],
        [3.36, 3.36],
        [1.913, 1.913],
      ],
    },
    "33": {
      label: "BF",
      values: [
        [41.12441709596909, 41.12441709596909],
        [62.042475480738446, 62.042475480738446],
        [73.8502682963781, 73.8502682963781],
      ],
    },
  },

  aperture: { fStops: [3.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "6" },
    { text: "G2", fromSurface: "7A", toSurface: "15" },
    { text: "G3", fromSurface: "17A", toSurface: "23" },
    { text: "G4", fromSurface: "24", toSurface: "33" },
  ],
  doublets: [
    { text: "H1", fromSurface: "7A", toSurface: "9" },
    { text: "H2", fromSurface: "17A", toSurface: "19" },
    { text: "H3", fromSurface: "28", toSurface: "30A" },
    { text: "D1", fromSurface: "31", toSurface: "33" },
  ],

  layout: { yScFill: 0.42 },

  checks: {
    gapSagFrac: 0.91, // pair 21/22 (L9 rear, L10 front): sags fill 90.84 % of the 1.400 mm gap at sd 8.8
  },
} satisfies LensDataV2Input;

export default LENS_DATA;
