import type { LensDataV2Input } from "../../types/lensDataV2.js";

/* JP2000330014A Example 2: unchanged source radii, spacings, indices and coefficients.
 * No dimensional scaling. Faithful-table qualified model, not a repaired patent.
 * Computed f5 differs from printed 41.28 mm; f5/f is below literal 0.8, though it rounds 0.80.
 * Production correlation is not manufacturer-confirmed.
 * NO_INTERNAL_RECONSTRUCTION: infinity-only, closeFocusM=1e15, var empty.
 * Source stop is plane 7. Its radius is derived from the design f-number, source f/1.53,
 * using the current runtime's real on-axis ray calibration; it is not a published
 * aperture.
 * Lens semi-diameters are estimated from patent FIG. 3 (the Example 2 section, 0.066 mm/px at
 * 400 dpi) and floor-checked by real-ray trace; none is a published aperture. Surfaces 4, 6 and 8
 * carry the optical extent the figure draws inside flat annuli. Surface 5 is 14.2 mm: under the
 * paraxial stop rule the f/1.53 axial ray meets it at 14.18 mm, and checks.gapSagFrac 0.93 is the
 * smallest fraction at which the 4→5 cross-gap check admits it (combined sag 1.150 of 1.2378 mm).
 * FIG. 3 seats L3 against the flat rear land of L2, which its front curve reaches at about
 * 14.1-14.3 mm, and draws a flat land above that to 15.3 mm on S5 that would violate cross-gap clearance. Draw the S4, S6 and S8 lands.
 * FIG. 3 draws the cemented pair as one square-cut block 15.0 mm
 * high, so surfaces 9 and 10 share one rim (15.5 mm, 3 % above the figure); L6 keeps 16 mm
 * (figure 15.2 mm). Surface 12A turns over at 12.95 mm, below the f/1.53 axial ray height of
 * 13.30 mm there, so its rim lies past the turnover; FIG. 3 draws that reversal.
 * Rimmer localization audit (2026-10-27): the 23.19° field reached max referred deviation
 * 0.05529 in skew rays crossing 12A at 15.46–15.52 mm, past the reversal and the drawn rim.
 * These rays also graze cemented interface 9 (about 78° incidence); the failure is not isolated
 * to one coefficient. With the paraxial stop rule and the 14.2 mm surface 5 it is 0.0506, still
 * past the 0.05 limit. No source-supported numerical correction or beam-preserving turnover cap.
 * source.errata discloses the previously recorded unresolved f5 summary/ratio discrepancy.
 * LABELS: the patent names five lens groups 21-25 (claim 1: positive, positive, negative, negative,
 * positive) with stop 27 between the third and fourth; `groups` G1-G5 follow that order.
 * `diagramLabel` carries the FIG. 3 numerals: 21, 22, 23 and 25 are single-lens groups, 24a/24b the
 * components of cemented group 24 (D1). Numerals 25a/25b in FIG. 3 are the aspherical faces 11A/12A.
 * Glass labels are coordinate-equal HOYA rows, not supplier/melt identifications.
 * No rear plate is listed in the source; none is introduced.
 */
const LENS_DATA = {
  schema: 2,
  key: "voigtlander-nokton-50mm-f15-aspherical-l39",
  maker: "Voigtländer",
  name: "VOIGTLÄNDER NOKTON 50mm f/1.5 Aspherical L39",
  subtitle: "JP 2000-330014 A, Example 2 — supported but unconfirmed L39 production match",

  catalog: {
    lensMounts: ["leica-ltm"],
    imageFormat: "135-full-frame",
    specs: [
      "6 ELEMENTS / 5 GROUPS",
      "DESIGN f = 51.60 mm",
      "DESIGN F/1.53",
      "2 ASPHERICAL SURFACES / 1 ELEMENT",
      "INFINITY PRESCRIPTION ONLY",
    ],
    elementCount: 6,
    groupCount: 5,
    focalLengthMm: { marketing: 50, design: 51.600113235 },
    fNumber: { marketing: 1.5, design: 1.53 },
  },

  source: {
    patentNumber: "JP 2000-330014 A",
    example: { label: "Example 2", id: "2" },
    patentYear: 2000,
    authors: ["Koji Shiokawa"],
    assignees: ["Cosina Co., Ltd."],
    errata: [
      {
        status: "unresolved",
        note: "Example 2 Table 3 (PDF p5) gives rear-singlet f5 = 41.258080 mm and f5/f = 0.799573431, versus the printed f5 = 41.28 mm and inclusive 0.8 lower bound in paragraphs 0022–0023. System f = 51.60 mm and back focus = 36.4275 mm are reproduced. No unique source correction is established; the printed prescription is retained.",
      },
    ],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.8042,
      vd: 46.5,
      indexReference: "d",
      focalLengthMm: 76.364077404,
      glass: "TAF3 (HOYA, coordinate equivalent; supplier unconfirmed)",
      diagramLabel: "21",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.8042,
      vd: 46.5,
      indexReference: "d",
      focalLengthMm: 100.434927322,
      glass: "TAF3 (HOYA, coordinate equivalent; supplier unconfirmed)",
      diagramLabel: "22",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.72825,
      vd: 28.3,
      indexReference: "d",
      focalLengthMm: -39.184773051,
      glass: "E-FD10 (HOYA, coordinate equivalent; supplier unconfirmed)",
      diagramLabel: "23",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.62004,
      vd: 36.3,
      indexReference: "d",
      focalLengthMm: -16.068683687,
      glass: "E-F2 (HOYA, coordinate equivalent; supplier unconfirmed)",
      diagramLabel: "24a",
      cemented: "D1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.8042,
      vd: 46.5,
      indexReference: "d",
      focalLengthMm: 19.310696802,
      glass: "TAF3 (HOYA, coordinate equivalent; supplier unconfirmed)",
      diagramLabel: "24b",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive (2× Asph)",
      nd: 1.6935,
      vd: 53.3,
      indexReference: "d",
      focalLengthMm: 41.258079567,
      glass: "LAC13 (HOYA, coordinate equivalent; supplier unconfirmed)",
      diagramLabel: "25",
    },
  ],

  surfaces: [
    { label: "1", R: 47.8289, d: 5.1295, sd: 23, medium: 1 },
    { label: "2", R: 205.9071, d: 0.15, sd: 23 },
    { label: "3", R: 23.7302, d: 4.971, sd: 18, medium: 2 },
    { label: "4", R: 30.4651, d: 1.2378, sd: 14.3, rimExtensionSd: 17.2 },
    { label: "5", R: 43.8618, d: 3.2, sd: 14.2, medium: 3 },
    { label: "6", R: 16.757, d: 6.2699, sd: 12, rimExtensionSd: 15.3 },
    { label: "STO", R: "flat", d: 5.3407 },
    { label: "8", R: -20.6522, d: 1.5, sd: 11.8, rimExtensionSd: 15.5, medium: 4 },
    { label: "9", R: 19.7851, d: 9.8071, sd: 15.5, medium: 5 },
    { label: "10", R: -56.2503, d: 0.2, sd: 15.5 },
    {
      label: "11A",
      R: 88.6043,
      d: 5.4237,
      sd: 16,
      medium: 6,
      asphere: { K: 0, A4: 7.584e-06, A6: -1.473e-09, A8: 2.323e-10, A10: 6.597e-14 },
    },
    {
      label: "12A",
      R: -41.1996,
      d: 36.4275,
      sd: 16,
      asphere: { K: 0, A4: 1.656e-05, A6: 2.224e-08, A8: 8.509e-11, A10: 9.492e-13 },
    },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1000000000000000.0,
    description:
      "Infinity-only published prescription; close focus is not modeled. The production lens focuses manually with rangefinder coupling down to 0.9 m, but the patent publishes no focusing movement.",
  },

  aperture: { nominalFNumber: 1.53, fStops: [1.53, 2, 2.8, 4, 5.6, 8, 11, 16], blades: 10 },

  groups: [
    { text: "G1 +", fromSurface: "1", toSurface: "2" },
    { text: "G2 +", fromSurface: "3", toSurface: "4" },
    { text: "G3 −", fromSurface: "5", toSurface: "6" },
    { text: "G4 −", fromSurface: "8", toSurface: "10" },
    { text: "G5 +", fromSurface: "11A", toSurface: "12A" },
  ],
  doublets: [{ text: "D1", fromSurface: "8", toSurface: "10" }],

  checks: { gapSagFrac: 0.93 },
  layout: { yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
