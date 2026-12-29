import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * LENS DATA — LEICA SUMMILUX-M 35mm f/1.4
 * Data source: FR 1.233.449, Example 1 / Tableau 1 (fig. 1).
 * Corroborating family source: US 2,975,673, Table 1 / Fig. 1.
 * L7 retains FR νe = 47.69; US prints 47.59 (unresolved source discrepancy).
 * Strongly correlated to the 1961 Summilux-M 35 f/1.4 optical design, but
 * the patent-to-production attribution is not manufacturer-confirmed.
 * 7 elements / 5 air-separated groups, all spherical.
 * Native patent glass coordinates are ne / νe and are retained as such.
 *
 * SCALING: the normalized patent prescription (f = 1.0) is scaled uniformly
 * ×35.0 to the production nominal focal-length scale. All R, d, SD, and
 * image-plane distances are scaled by 35; refractive coordinates are not.
 * The resulting paraxial EFL is 35.14317683 mm; it is not forced to 35 mm.
 *
 * STOP MODEL: the patent fixes the diaphragm only within a2, between r5 and
 * r6. The modeled STO is placed 75% of the way from r5 toward r6:
 * r5→STO = 6.061125 mm and STO→r6 = 2.020375 mm, preserving a2 exactly.
 * The stop radius is derived from the design f-number, the patent's published
 * f/1.4 ratio. This is not an independently published or measured physical
 * diaphragm diameter.
 *
 * SEMI-DIAMETERS: inferred, not published. Fig. 1 suggests outer front/rear
 * rims of about 13/10.4 mm, but with the modeled stop those clip the chief ray
 * short of the patent's 64° field. Surfaces 1-2 and 11-12 were therefore
 * raised to 14.9/12.9 mm to pass the traced chief ray to the 24 × 36 corner
 * (21.65 mm at 31.5°; 2026-09-24 field-coverage audit). Inner rims remain
 * geometry-constrained; gapSagFrac 0.985 retains positive 7–8 gap separation
 * at the 7.56 mm shared rim.
 *
 * FOCUS: NO_INTERNAL_RECONSTRUCTION. FR Example 1 publishes one optical
 * state only. closeFocusM = 1.0 m is production metadata and does not drive
 * any authored internal var spacing.
 *
 * MTF image-plane audit (2026-09-25): FR1233449 Tableau 1 (PDF p. 1,
 * repeated p. 2) matches every R/d and native ne/ve coordinate at scale 35.
 * The printed rear distance a5=0.5469 becomes 19.1415 mm, versus native-e
 * paraxial BFL 19.116417 mm; offset -0.025083 mm. No plates, aspherics or
 * other focus state are listed. The source establishes neither a best-focus
 * interpretation nor a single correctable misprint.
 * Image-plane re-solve (LENS_DATA_SPEC Image-Plane Consistency, 2026-11-03):
 * S12 d 19.1415 → 19.116417 mm puts the infinity row in paraxial focus
 * (was −0.025083 mm, 10.9 depths at f/1.4).
 */

const LENS_DATA = {
  schema: 2,
  key: "leica-summilux-m-35f14",
  maker: "Leica",
  name: "LEICA SUMMILUX-M 35mm f/1.4",
  subtitle:
    "FR 1.233.449 / US 2,975,673 Example 1 — strong match to the 1961 Summilux-M 35 f/1.4; attribution not maker-confirmed",

  catalog: {
    lensMounts: ["leica-m"],
    imageFormat: "135-full-frame",
    specs: ["7 ELEMENTS / 5 GROUPS", "f = 35.143 mm MODELED", "f/1.4 CALIBRATED STOP", "2ω = 64° PATENT"],
    elementCount: 7,
    groupCount: 5,
    focalLengthMm: { marketing: 35, design: 35.14317682867564 },
    fNumber: { marketing: 1.4, design: 1.4 },
  },

  source: {
    patentNumber: "FR 1.233.449",
    example: { label: "Table 1", id: "1" },
    patentYear: 1960,
    authors: ["Walter Mandler", "Erich Wagner"],
    assignees: ["Ernst Leitz Canada Limited"],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.72341,
      vd: 50.1,
      indexReference: "e",
      focalLengthMm: 59.13229840179422,
      glass: "LAC10 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)",
      apd: false,
      role: "Front positive collector preceding the first negative cemented pair.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.7899,
      vd: 48,
      indexReference: "e",
      focalLengthMm: 27.39004492299925,
      glass: "TAF4 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)",
      apd: false,
      role: "Positive member of the front cemented negative meniscus assembly.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.70444,
      vd: 29.84,
      indexReference: "e",
      focalLengthMm: -18.464424831012636,
      glass: "SF15 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)",
      apd: false,
      role: "Negative member completing the front cemented assembly ahead of the diaphragm.",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.7899,
      vd: 48,
      indexReference: "e",
      focalLengthMm: 80.10556112896559,
      glass: "TAF4 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)",
      apd: false,
      role: "Interposed positive meniscus immediately behind the modeled diaphragm plane.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 1.76167,
      vd: 27.34,
      indexReference: "e",
      focalLengthMm: -21.504355264338525,
      glass: "SF4 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)",
      apd: false,
      role: "Negative member of the rear cemented meniscus assembly.",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.7899,
      vd: 48,
      indexReference: "e",
      focalLengthMm: 28.604536799873042,
      glass: "TAF4 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)",
      apd: false,
      role: "Positive member cemented behind L5 in the rear assembly.",
      cemented: "D2",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.72056,
      vd: 47.69,
      indexReference: "e",
      focalLengthMm: 42.552847946602554,
      glass: "S-LAM3 (coordinate-compatible dispersion proxy; historical supplier unconfirmed)",
      apd: false,
      role: "Final positive meniscus preceding the source image plane.",
    },
  ],

  surfaces: [
    { label: "1", R: 29.45985, d: 3.5, sd: 14.9, medium: 1 },
    { label: "2", R: 89.9115, d: 0.021, sd: 14.9 },
    { label: "3", R: 13.447, d: 4.5395, sd: 11.65, medium: 2 },
    { label: "4", R: 30.2365, d: 1.309, sd: 11.65, medium: 3 },
    { label: "5", R: 8.932, d: 6.061125, sd: 8.02 },
    { label: "STO", R: "flat", d: 2.020375 },
    { label: "6", R: -56.2695, d: 1.939, sd: 8, medium: 4 },
    { label: "7", R: -30.2365, d: 1.729, sd: 7.56 },
    { label: "8", R: -12.068, d: 1.309, sd: 9.4, medium: 5 },
    { label: "9", R: -47.999, d: 4.599, sd: 9.4, medium: 6 },
    { label: "10", R: -16.0125, d: 0.5985, sd: 10.6 },
    { label: "11", R: -700, d: 4.7985, sd: 12.9, medium: 7 },
    { label: "12", R: -29.4595, d: 19.116417, sd: 12.9 }, // printed 19.1415 (a5 0.5469 × 35); re-solved for paraxial focus
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 19.116 mm air gap after surface 12 ends within 0.001 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 1,
    description: "Infinity prescription only; the patent gives no focus travel. The production lens focuses to 1.0 m.",
  },

  aperture: { nominalFNumber: 1.4, fStops: [1.4, 2, 2.8, 4, 5.6, 8, 11, 16] },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "2" },
    { text: "G2", fromSurface: "3", toSurface: "5" },
    { text: "G3", fromSurface: "6", toSurface: "7" },
    { text: "G4", fromSurface: "8", toSurface: "10" },
    { text: "G5", fromSurface: "11", toSurface: "12" },
  ],
  doublets: [
    { text: "D1", fromSurface: "3", toSurface: "5" },
    { text: "D2", fromSurface: "8", toSurface: "10" },
  ],

  layout: { yScFill: 0.45 },

  checks: { gapSagFrac: 0.985 },
} satisfies LensDataV2Input;

export default LENS_DATA;
