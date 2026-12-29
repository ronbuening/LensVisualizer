import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — ALBERT SCHACHT S-TRAVENAR 135mm f/2.8                                 ║
 * ╠══════════════════════════════════════════════════════════════════════════════════════╣
 * ║ Source: Swiss Patent CH 479 879, sole example (Ludwig Bertele; Jürgen Bertele).    ║
 * ║ Patent example normalized at F = 100 mm; every dimensional prescription value      ║
 * ║ is uniformly scaled ×1.35 to the patent's stated 13.5 cm / 24×36 mm form.          ║
 * ║ Four elements / four air-spaced groups; all eight refracting surfaces are spherical.║
 * ║                                                                                      ║
 * ║ STOP MODEL: The patent drawing places the iris in l3 between r6 and r7 but gives no  ║
 * ║ dimension. The model places STO at 40% of the scaled l3 gap after r6, preserving     ║
 * ║ l3 = 20.52 mm. The stop radius is derived from the design f-number f/2.8 at          ║
 * ║ infinity. Agreement with f/2.8 is therefore a calibration target, not independent    ║
 * ║ evidence for an unpublished production diaphragm diameter.                           ║
 * ║                                                                                      ║
 * ║ SEMI-DIAMETERS: No patent SDs are published. The authored SDs are modeled values   ║
 * ║ checked against exact meridional ray sampling and the patent optical section, then  ║
 * ║ checked for edge thickness, actual spherical rim slope, and shared-gap intrusion.   ║
 * ║                                                                                      ║
 * ║ FOCUS: Infinity only. The patent gives one optical state and no close-focus data,    ║
 * ║ and no reliable minimum focus distance for the product has been found.               ║
 * ║ closeFocusM = 1e15 holds the lens at infinity; it is not a product figure.           ║
 * ║                                                                                      ║
 * ║ PRODUCT MATCH: Strong attribution to the S-Travenar 2,8/135, but no manufacturer     ║
 * ║ source found links CH 479 879's example to that product.                             ║
 * ╚══════════════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "schacht-s-travenar-135f28",
  maker: "Schacht",
  name: "SCHACHT S-TRAVENAR 135mm f/2.8",
  subtitle: "CH 479 879 sole example ×1.35 — likely production match, not maker-confirmed",

  catalog: {
    lensMounts: ["m42", "exakta"],
    imageFormat: "135-full-frame",
    specs: [
      "4 ELEMENTS / 4 GROUPS",
      "135 mm f/2.8 marketed",
      "f = 135.0119 mm modeled",
      "24×36 mm; patent field ≈ ±10°",
      "ALL-SPHERICAL",
    ],
    elementCount: 4,
    groupCount: 4,
    /* ── Marketing / design metadata ── */
    focalLengthMm: { marketing: 135, design: 135.01185447986737 },
    fNumber: { marketing: 2.8, design: 2.8 },
  },

  source: {
    patentNumber: "CH 479 879",
    example: { label: "Sole example", id: null },
    patentYear: 1969,
    authors: ["Ludwig Bertele", "Jürgen Bertele"],
    assignees: [],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Element",
      nd: 1.52054,
      vd: 69.7,
      indexReference: "d",
      focalLengthMm: 133.77975749120597,
      glass: "PK50 — phosphate crown (SCHOTT catalog equivalent; supplier unconfirmed)",
      apd: false,
      role: "Front positive collector; standalone thick-element power is positive.",
      diagramLabel: "L1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.62041,
      vd: 60.3,
      indexReference: "d",
      focalLengthMm: 110.83744821384943,
      glass: "620603 — SK16/BSM16 class (supplier unconfirmed)",
      apd: false,
      role: "Positive meniscus curved toward L1, following the patent architecture.",
      diagramLabel: "L2",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.72151,
      vd: 29.2,
      indexReference: "d",
      focalLengthMm: -46.933722669846766,
      glass: "722292 — dense flint (catalog-equivalent S-TIH18; supplier unconfirmed)",
      apd: false,
      role: "Strong negative element; its more strongly curved surface faces the image side.",
      diagramLabel: "L3",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.72825,
      vd: 28.4,
      indexReference: "d",
      focalLengthMm: 146.44047394276146,
      glass: "728284 — SF10-class dense flint (supplier unconfirmed)",
      apd: false,
      role: "Rear positive element completing the positive-positive-negative-positive power sequence.",
      diagramLabel: "L4",
    },
  ],

  /* ── Surface prescription ──
   * Source r1…r8 values and spacings are uniformly scaled ×1.35.
   * STO is the only inserted plane and merely splits the source l3 air gap.
   */
  surfaces: [
    { label: "1", R: 63.0045, d: 5.994, sd: 27.2, medium: 1 },
    { label: "2", R: 639.9, d: 0.1485, sd: 27.2 },
    { label: "3", R: 46.467, d: 18.2925, sd: 27.5, medium: 2 },
    { label: "4", R: 121.7025, d: 1.6065, sd: 27.5 },
    { label: "5", R: 360.045, d: 10.395, sd: 22.6, medium: 3 },
    { label: "6", R: 30.5775, d: 8.208, sd: 22.6 },
    // Figure-based inference: STO at 40% of source l3 after r6; l3 total remains 20.52 mm.
    { label: "STO", R: "flat", d: 12.312 },
    { label: "7", R: 179.955, d: 3.996, sd: 18.5, medium: 4 },
    { label: "8", R: -259.335, d: 68.445, sd: 18.5 },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  /* ── Focus configuration ── */
  // 1e15 holds the lens at infinity: no reliable minimum focus distance for the product is known.
  focus: {
    closeFocusM: 1e15,
    description:
      "Infinity focus only. The patent gives one prescription and no close-focus data, and no reliable minimum focus distance for the product has been found, so focus travel is not modeled.",
  },

  /* ── Aperture configuration ── */
  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16] },

  groups: [],
  doublets: [],

  /* ── Layout ── */
  layout: { yScFill: 0.34 },
} satisfies LensDataV2Input;

export default LENS_DATA;
