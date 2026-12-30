import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║   LENS DATA — NIKON R-UW AF FISHEYE-NIKKOR 13mm f/2.8              ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 5,579,169 Example 1, Table 1 (Mouri / Nikon).     ║
 * ║  Underwater fisheye for the Nikonos RS AF SLR system.              ║
 * ║  10 elements / 7 groups, all spherical.                            ║
 * ║                                                                    ║
 * ║  The object-side medium is water (n = 1.33306). The patent gives   ║
 * ║  F = 12.32 mm, FNO = 2.87, and 2ω = 170.6°. Independent paraxial   ║
 * ║  trace of the tabulated prescription gives EFL = 12.3995 mm and    ║
 * ║  BFD = 39.3394 mm from R17 to the paraxial image plane.            ║
 * ║                                                                    ║
 * ║  WATER MEDIUM (2026-11-03): LensVisualizer launches rays in air, so ║
 * ║  a zero-power artificial WTR plane 0.001 mm before R1 establishes  ║
 * ║  the water medium, as on the R-UW 20-35mm. WTR is not a patent      ║
 * ║  surface and is not counted in the element or group totals.        ║
 * ║  Without it the model traced R1 from air: EFL 15.348 mm and the     ║
 * ║  image plane 1.153 mm behind paraxial focus; with it, EFL 12.3995  ║
 * ║  mm and zero offset. A flat air-water entry caps the in-water ray  ║
 * ║  angle at 48.6°, so the traced field (30.7° half field in air) is  ║
 * ║  far short of the 85.3° underwater half field; tracing that field  ║
 * ║  needs an object-space medium in the launch path.                  ║
 * ║                                                                    ║
 * ║  Stop handling: the patent table does not assign an axial stop     ║
 * ║  coordinate, but FIG. 1 places SP between G4 and G5, close to G5.  ║
 * ║  The 10.30 mm R9-R10 air gap is therefore split as                 ║
 * ║  8.80 mm + 1.50 mm. The stop radius is derived from the design     ║
 * ║  f-number, F/2.87.                                                 ║
 * ║                                                                    ║
 * ║  Focus: the patent allows either unit focus or a G1/G7-fixed       ║
 * ║  internal-unit focus moving G2-G6 together. No close-focus spacing ║
 * ║  table is published, so this file models the infinity prescription ║
 * ║  only and leaves `var` empty.                                      ║
 * ║                                                                    ║
 * ║  NOTE ON G7: the plane-parallel plate is retained because it is a  ║
 * ║  patent-listed optical group in Example 1 and may be a waterproof  ║
 * ║  rear window. It has zero optical power but shifts the image plane. ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS: the patent omits clear apertures. The SDs ║
 * ║  below are conservative renderer-safe estimates constrained by:     ║
 * ║    • sd/|R| < 0.90,                                                ║
 * ║    • front/rear element SD ratio ≤ 1.25,                           ║
 * ║    • positive edge thickness at each element rim, and              ║
 * ║    • signed cross-gap sag intrusion ≤ 90% of each air gap.         ║
 * ║  They are not patent-published mechanical clear apertures.          ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-r-uw-af-fisheye-nikkor-13mm-f28",
  maker: "Nikon",
  name: "NIKON R-UW AF FISHEYE-NIKKOR 13mm f/2.8",
  subtitle: "US 5,579,169 Example 1 — Nikon / Mouri",

  catalog: {
    lensMounts: ["nikonos-rs"],
    imageFormat: "135-full-frame",
    specs: ["10 ELEMENTS / 7 GROUPS", "f = 12.32 mm in water", "F/2.87", "2ω = 170.6°", "ALL-SPHERICAL"],
    elementCount: 10,
    groupCount: 7,
    focalLengthMm: { marketing: 13, design: 12.399525799174961 },
    fNumber: { marketing: 2.8, design: 2.87 },
  },

  source: {
    patentNumber: "US 5,579,169",
    example: { label: "Example 1", id: "1" },
    patentYear: 1996,
    authors: ["Motohisa Mouri"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "G1 water-contact meniscus",
      type: "Negative Meniscus",
      nd: 1.5168,
      vd: 64.1,
      focalLengthMm: -106.9,
      glass: "N-BK7 (SCHOTT) / 517642 crown class",
      role: "Low-index near-concentric front meniscus in direct contact with water.",
    },
    {
      id: 2,
      name: "L2",
      label: "G2 negative meniscus",
      type: "Negative Meniscus",
      nd: 1.67025,
      vd: 57.5,
      focalLengthMm: -32.3,
      glass: "J-LAK02 (HIKARI) / 670574 class, close",
      role: "First strong negative meniscus after the water-contact element.",
    },
    {
      id: 3,
      name: "L3",
      label: "G3 negative meniscus",
      type: "Negative Meniscus",
      nd: 1.6968,
      vd: 55.6,
      focalLengthMm: -35.0,
      glass: "S-LAL14 (OHARA) / 697555 lanthanum crown class",
      role: "Second strong negative meniscus, reinforcing the front-group divergence.",
    },
    {
      id: 4,
      name: "L4",
      label: "G41 positive doublet element",
      type: "Biconvex Positive",
      nd: 1.59507,
      vd: 35.5,
      focalLengthMm: 19.4,
      glass: "Unmatched dense flint (595355)",
      role: "Positive front component of the fourth-group cemented doublet.",
      cemented: "G4",
    },
    {
      id: 5,
      name: "L5",
      label: "G42 negative doublet element",
      type: "Negative Meniscus",
      nd: 1.79668,
      vd: 45.4,
      focalLengthMm: -49.6,
      glass: "J-LASF017 (Hikari catalog-equivalent to patent 797454; supplier not identified)",
      role: "High-index negative rear component of G4; contributes Petzval correction.",
      cemented: "G4",
    },
    {
      id: 6,
      name: "L6",
      label: "G51 negative doublet element",
      type: "Negative Meniscus",
      nd: 1.79631,
      vd: 40.9,
      focalLengthMm: -35.4,
      glass: "NBFD2 (HOYA catalog equivalent; production supplier unspecified; patent 796409)",
      role: "High-index negative front component of the fifth-group cemented doublet.",
      cemented: "G5",
    },
    {
      id: 7,
      name: "L7",
      label: "G52 positive doublet element",
      type: "Biconvex Positive",
      nd: 1.5186,
      vd: 69.9,
      focalLengthMm: 28.8,
      glass: "J-PKH1 (HIKARI) / 519699 phosphate crown",
      role: "High-Abbe positive rear component of G5 for lateral-color correction.",
      cemented: "G5",
    },
    {
      id: 8,
      name: "L8",
      label: "G61 positive doublet element",
      type: "Biconvex Positive",
      nd: 1.5168,
      vd: 69.9,
      focalLengthMm: 26.4,
      glass: "517699 phosphate-crown class; J-PKH1 catalog spectral proxy (production supplier unspecified)",
      role: "High-Abbe positive front component of the stronger rear cemented doublet.",
      cemented: "G6",
    },
    {
      id: 9,
      name: "L9",
      label: "G62 negative doublet element",
      type: "Negative Meniscus",
      nd: 1.80518,
      vd: 25.3,
      focalLengthMm: -73.4,
      glass: "N-SF6HT (SCHOTT) / 805254 dense flint class",
      role: "Low-Abbe negative rear component of G6; strongest chromatic partner in the system.",
      cemented: "G6",
    },
    {
      id: 10,
      name: "L10",
      label: "G7 plane-parallel plate",
      type: "Plane Parallel Plate",
      nd: 1.5168,
      vd: 64.1,
      focalLengthMm: 1e15,
      glass: "N-BK7 (SCHOTT) / 517642 crown class",
      role: "Zero-power patent-listed rear plate; usable as waterproof window or filter plate.",
    },
  ],

  media: [{ id: "m1", nd: 1.33306 }],

  surfaces: [
    { label: "WTR", R: "flat", d: 0.001, sd: 50.0, medium: "m1" },
    { label: "1", R: 54.988, d: 8.0, sd: 44.5, medium: 1 },
    { label: "2", R: 39.999, d: 20.0, sd: 35.8 },
    { label: "3", R: 107.519, d: 3.0, sd: 19.8, medium: 2 },
    { label: "4", R: 17.841, d: 12.0, sd: 15.9 },
    { label: "5", R: 62.107, d: 2.3, sd: 10.6, medium: 3 },
    { label: "6", R: 17.236, d: 2.4, sd: 8.5 },
    { label: "7", R: 30.492, d: 10.9, sd: 10.6, medium: 4 },
    { label: "8", R: -16.104, d: 13.5, sd: 10.6, medium: 5 },
    { label: "9", R: -37.279, d: 8.8, sd: 13.0 },
    { label: "STO", R: "flat", d: 1.5 },
    { label: "10", R: 77.9174, d: 1.5, sd: 9.5, medium: 6 },
    { label: "11", R: 20.537, d: 4.7, sd: 9.5, medium: 7 },
    { label: "12", R: -50.576, d: 1.0, sd: 10.5 },
    { label: "13", R: 76.226, d: 5.2, sd: 10.5, medium: 8 },
    { label: "14", R: -16.237, d: 1.5, sd: 10.5, medium: 9 },
    { label: "15", R: -23.312, d: 1.5, sd: 11.5 },
    { label: "16", R: "flat", d: 1.2, sd: 12.0, medium: 10 },
    { label: "17", R: "flat", d: 39.33944735429087, sd: 12.0 },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 0.15,
    description:
      "US 5,579,169 permits either unit focus or G1/G7-fixed internal-unit focus by translating G2-G6 together; no close-focus spacing table is published.",
  },

  aperture: { nominalFNumber: 2.87, fStops: [2.87, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  projection: {
    kind: "fisheye-equidistant",
    focalLengthMm: 13,
    fullFieldDeg: 170.6,
    imageCircleMm: 43.3,
    maxTraceFieldDeg: 85.3,
  },

  groups: [
    { text: "WATER", fromSurface: "WTR", toSurface: "WTR" },
    { text: "G1", fromSurface: "1", toSurface: "2" },
    { text: "G2", fromSurface: "3", toSurface: "4" },
    { text: "G3", fromSurface: "5", toSurface: "6" },
    { text: "G4", fromSurface: "7", toSurface: "9" },
    { text: "G5", fromSurface: "10", toSurface: "12" },
    { text: "G6", fromSurface: "13", toSurface: "15" },
    { text: "G7", fromSurface: "16", toSurface: "17" },
  ],
  doublets: [
    { text: "G4", fromSurface: "7", toSurface: "9" },
    { text: "G5", fromSurface: "10", toSurface: "12" },
    { text: "G6", fromSurface: "13", toSurface: "15" },
  ],

  layout: { scFill: 0.72, yScFill: 0.92 },
} satisfies LensDataV2Input;

export default LENS_DATA;
