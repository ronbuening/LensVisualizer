import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * LENS DATA - FUJIFILM FUJINON XF 8mm f/3.5 R WR
 *
 * Data source: JP 2023-001878 A, Example 7 (FUJIFILM Corporation; Ryosuke Nagami, Hiroki Saito).
 * Production correlation to the XF8mmF3.5 R WR is convergent but not manufacturer-confirmed at patent/example level.
 * 12 elements / 9 air-separated groups, 6 aspherical surfaces on 3 elements.
 *
 * Focus: Example 7 states that L15 moves imageward from infinity toward close focus while all other lenses remain
 * fixed relative to the image plane. No numerical close-focus spacing state is published, so this file implements
 * NO_INTERNAL_RECONSTRUCTION and preserves the published infinity prescription only. closeFocusM is product metadata.
 *
 * Scaling: none. Patent dimensions are retained at scale 1.0.
 *
 * Rear plate: source surfaces 23-24 (Table 19) are the parallel optical member PP (filters and/or cover glass,
 * t = 2.850 mm, nd 1.51680, vd 64.20, theta_gF 0.5343). PP is modeled physically in `rearPlates` (traced, not
 * drawn), followed by the printed 1.104 mm air gap to the image. Surface 22 keeps the patent's 8.622 mm gap to PP.
 *
 * Stop: the patent publishes the stop position and FNo=3.60 but not a diaphragm diameter. The stop radius is derived
 * from the design f-number; it is not a source-published size.
 *
 * SD review: L13–L15 enlarged toward Fig. 20 optical rims (600 dpi); L13 rear and L14 remain
 * capped by rim slope and shared-gap clearance. These are estimates, not published clear apertures.
 * Semi-diameters: the patent publishes no clear apertures. Values below are modeled from corrected exact d-line
 * meridional ray envelopes and the qualitative taper of patent Figure 20. Stage 4 corrected the front apertures so
 * the independently reconstructed 62.2° stop-center chief ray (Table-22 condition 1) is contained, then rechecked
 * edge thickness, actual rim slope, conic domain, shared-band air-gap intrusion, and sampled off-axis containment.
 * They remain modeling values, not source-published clear apertures.
 *
 * Rimmer audit (2026-10-27): Table 19 rows 1–24 and Table 21 KA/A3–A16 were rechecked against page images;
 * all R/d/nd/vd and asphere terms match, with K = KA - 1 and no scaling. All modeled asphere rims remain
 * below their first slope turnover. The tab reaches 62.17°, within the printed 62.2° half-field, but RI remains
 * unavailable at its last two samples (cosine-map-folds / rays-not-localized). Outer-pupil rays encounter the
 * rapidly flattening zone of 19A before the rear plate. Unpublished effective apertures leave that zone's usable
 * extent unresolved; neither prescription changes nor smaller rims are justified by the RI failure alone.
 *
 * Glass: labels remain class/code based because the patent does not name suppliers. The patent publishes theta_gF
 * and its own Delta-theta-gF metric, but LensVisualizer dPgF is the Schott-normal-line deviation; dPgF is therefore
 * recomputed from the patent theta_gF and vd as theta_gF - (0.6438 - 0.001682*vd), not copied from Delta-theta-gF.
 * Catalog-derived nC/nF/ng are included only where the Stage-1 candidate row supplied them; those line indices do
 * not establish the production glass supplier or melt.
 */

const LENS_DATA = {
  schema: 2,
  key: "fujifilm-fujinon-xf-8mm-f35-r-wr",
  maker: "Fujifilm",
  name: "FUJIFILM FUJINON XF 8mm f/3.5 R WR",
  subtitle: "JP 2023-001878 A Example 7 - inferred production match",

  catalog: {
    lensMounts: ["fujifilm-x"],
    imageFormat: "aps-c",
    specs: [
      "12 ELEMENTS / 9 GROUPS",
      "DESIGN f = 8.211 mm",
      "DESIGN F/3.60",
      "DESIGN 2ω = 124.4°",
      "6 ASPHERICAL SURFACES / 3 ASPHERICAL ELEMENTS",
    ],
    elementCount: 12,
    groupCount: 9,
    focalLengthMm: { marketing: 8, design: 8.21139311343623 },
    fNumber: { marketing: 3.5, design: 3.6 },
  },

  source: {
    patentNumber: "JP 2023-001878 A",
    example: { label: "Example 7", id: "7" },
    patentYear: 2023,
    authors: ["Ryosuke Nagami", "Hiroki Saito"],
    assignees: ["Fujifilm Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element L11",
      type: "Negative Meniscus",
      nd: 1.72916,
      vd: 54.68,
      indexReference: "d",
      focalLengthMm: -25.983307227740216,
      glass: "729547 lanthanum-crown class (supplier unconfirmed)",
      role: "Front negative meniscus of the wide-angle front group.",
      diagramLabel: "L11",
      dPgF: -0.00702824,
    },
    {
      id: 2,
      name: "L12",
      label: "Element L12",
      type: "Neg. Meniscus (2x Asph)",
      nd: 1.58313,
      vd: 59.46,
      indexReference: "d",
      focalLengthMm: -22.338023443958903,
      glass: "583595 BACD12/ZK2 class (supplier unconfirmed)",
      role: "Second negative front-group element; both surfaces are aspherical.",
      diagramLabel: "L12",
      dPgF: -0.00318828,
    },
    {
      id: 3,
      name: "L13",
      label: "Element L13",
      type: "Plano-Concave Negative",
      nd: 1.603,
      vd: 65.44,
      indexReference: "d",
      focalLengthMm: -18.60626865671642,
      glass: "603655 phosphate-crown class (supplier unconfirmed)",
      role: "Third negative element in the front wide-angle section.",
      diagramLabel: "L13",
      dPgF: 0.00647008,
    },
    {
      id: 4,
      name: "L14",
      label: "Element L14",
      type: "Biconvex Positive",
      nd: 1.61266,
      vd: 44.46,
      indexReference: "d",
      focalLengthMm: 35.21316885720476,
      glass: "613445 KZFH class (supplier unconfirmed)",
      role: "Positive front-group element following the three negative entrance elements.",
      diagramLabel: "L14",
      dPgF: -0.00501828,
    },
    {
      id: 5,
      name: "L15",
      label: "Element L15",
      type: "Biconvex Positive (2x Asph)",
      nd: 1.58313,
      vd: 59.46,
      indexReference: "d",
      focalLengthMm: 52.966282974780896,
      glass: "583595 BACD12/ZK2 class (supplier unconfirmed)",
      role: "Published single-element focus group; fixed at the infinity position in this model.",
      diagramLabel: "L15",
      dPgF: -0.00318828,
    },
    {
      id: 6,
      name: "L16",
      label: "Element L16",
      type: "Negative Meniscus",
      nd: 1.91082,
      vd: 35.25,
      indexReference: "d",
      focalLengthMm: -23.23113950893801,
      glass: "911353 TAFD35/H-ZLaF4LA class (supplier unconfirmed)",
      role: "Negative member of the cemented L16-L17 pair before the stop.",
      diagramLabel: "L16",
      cemented: "D1",
      dPgF: -0.0023095,
    },
    {
      id: 7,
      name: "L17",
      label: "Element L17",
      type: "Biconvex Positive",
      nd: 1.6541,
      vd: 39.54,
      indexReference: "d",
      focalLengthMm: 10.47709366777202,
      glass: "H-TF5 coordinate-compatible special-flint proxy (supplier unconfirmed)",
      role: "Positive member of the cemented L16-L17 pair immediately before the stop.",
      diagramLabel: "L17",
      cemented: "D1",
      dPgF: -0.00479372,
    },
    {
      id: 8,
      name: "L21",
      label: "Element L21",
      type: "Negative Meniscus",
      nd: 1.95375,
      vd: 32.33,
      indexReference: "d",
      focalLengthMm: -12.943866960131103,
      glass: "954323 high-index lanthanum-flint class (supplier unconfirmed)",
      role: "Negative member of the first cemented pair behind the stop.",
      diagramLabel: "L21",
      cemented: "D2",
      dPgF: 0.00117906,
    },
    {
      id: 9,
      name: "L22",
      label: "Element L22",
      type: "Positive Meniscus",
      nd: 1.4565,
      vd: 90.27,
      indexReference: "d",
      focalLengthMm: 17.527689114279752,
      glass: "457903 fluorophosphate/ED class (supplier unconfirmed)",
      apd: "patent",
      role: "Low-dispersion positive member of the L21-L22 cemented pair.",
      diagramLabel: "L22",
      cemented: "D2",
      dPgF: 0.04303414,
    },
    {
      id: 10,
      name: "L23",
      label: "Element L23",
      type: "Biconvex Positive (2x Asph)",
      nd: 1.58313,
      vd: 59.46,
      indexReference: "d",
      focalLengthMm: 18.982489712051326,
      glass: "583595 BACD12/ZK2 class (supplier unconfirmed)",
      role: "Positive rear-group asphere between the two cemented pairs.",
      diagramLabel: "L23",
      dPgF: -0.00318828,
    },
    {
      id: 11,
      name: "L24",
      label: "Element L24",
      type: "Plano-Concave Negative",
      nd: 1.91082,
      vd: 35.25,
      indexReference: "d",
      focalLengthMm: -15.41863375859116,
      glass: "911353 TAFD35/H-ZLaF4LA class (supplier unconfirmed)",
      role: "Negative member of the final cemented rear pair.",
      diagramLabel: "L24",
      cemented: "D3",
      dPgF: -0.0023095,
    },
    {
      id: 12,
      name: "L25",
      label: "Element L25",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.54,
      indexReference: "d",
      focalLengthMm: 19.257506506546274,
      glass: "497816 fluorophosphate/ED class (supplier unconfirmed)",
      apd: "patent",
      role: "Low-dispersion positive final element of the powered lens.",
      diagramLabel: "L25",
      cemented: "D3",
      dPgF: 0.03085028,
    },
  ],

  // JP 2023-001878 A, PDF p. 38. S2 ends at 10.5 mm. Its flat land reaches the 14 mm front rim.
  surfaces: [
    { label: "1", R: 45.15513, d: 1.11, sd: 14, medium: 1 },
    { label: "2", R: 13.20789, d: 2.4, sd: 10.5, rimExtensionSd: 14 },
    {
      label: "3A",
      R: 174.41661,
      d: 1.35,
      sd: 10.1,
      medium: 2,
      asphere: {
        K: -4.0000004,
        A4: 4.9487091e-4,
        A6: -1.654081e-4,
        A8: -4.0747508e-7,
        A10: -4.4813603e-9,
        A12: -2.4901866e-11,
        A14: -1.3239953e-12,
        A16: -1.4450456e-15,
        A5: 4.9741863e-4,
        A7: 1.751983e-5,
        A9: -1.4731992e-8,
        A11: 4.223858e-10,
        A13: 9.5563701e-12,
        A15: 7.2564061e-14,
      },
    },
    {
      label: "4A",
      R: 12.0862,
      d: 5.68,
      sd: 8.3,
      asphere: {
        K: 0.3330054,
        A4: 1.1246059e-3,
        A6: 3.9012925e-4,
        A8: 2.3303155e-5,
        A10: -2.5013434e-8,
        A12: -2.3194237e-9,
        A14: -3.0305885e-11,
        A16: -1.9371825e-14,
        A5: -4.691084e-4,
        A7: -1.4261742e-4,
        A9: -1.5623393e-6,
        A11: 1.3655424e-8,
        A13: 3.4506102e-10,
        A15: 1.2811186e-12,
      },
    },
    { label: "5", R: "flat", d: 0.8, sd: 10.5, medium: 3 },
    { label: "6", R: 11.21958, d: 2.22, sd: 9.2 },
    { label: "7", R: 26.59657, d: 3.29, sd: 7.6, medium: 4 },
    { label: "8", R: -108.86637, d: 3.128, sd: 7.1 },
    {
      label: "9A",
      R: 36.76899,
      d: 2.45,
      sd: 8.0,
      medium: 5,
      asphere: {
        K: -1.87313612,
        A4: -1.0196629e-6,
        A6: 2.9084823e-5,
        A8: -7.6112222e-7,
        A10: 2.3172404e-8,
        A12: 2.3383099e-9,
        A14: 1.3237416e-10,
        A16: 2.6075998e-13,
        A5: -9.3998369e-5,
        A7: -1.5051023e-6,
        A9: 2.9450842e-8,
        A11: -3.7382963e-9,
        A13: -8.5382189e-10,
        A15: -9.452883e-12,
      },
    },
    {
      label: "10A",
      R: -188.30998,
      d: 3.801,
      sd: 7.9,
      asphere: {
        K: -4,
        A4: 2.2546535e-4,
        A6: 1.6675347e-4,
        A8: -3.2221691e-6,
        A10: -5.6592891e-8,
        A12: 4.8360862e-9,
        A14: -1.0578917e-11,
        A16: 1.2124261e-13,
        A5: -3.61923e-4,
        A7: -2.7532931e-5,
        A9: 1.5778332e-6,
        A11: -3.7290165e-8,
        A13: -4.6760331e-11,
        A15: -1.3117822e-12,
      },
    },
    { label: "11", R: 17.18628, d: 1.52, sd: 5.4, medium: 6 },
    { label: "12", R: 9.0837, d: 3.8, sd: 5.2, medium: 7 },
    { label: "13", R: -23.29081, d: 1.7, sd: 4.6 },
    { label: "STO", R: "flat", d: 2.58 },
    { label: "15", R: 16.09332, d: 0.96, sd: 4.3, medium: 8 },
    { label: "16", R: 6.7827, d: 2.98, sd: 4.4, medium: 9 },
    { label: "17", R: 38.40003, d: 2.87, sd: 5.2 },
    {
      label: "18A",
      R: 137.0576,
      d: 3.97,
      sd: 7.5,
      medium: 10,
      asphere: {
        K: 3.9989554,
        A4: 2.6245673e-4,
        A6: 1.0938223e-4,
        A8: -1.0204552e-6,
        A10: 1.1160608e-8,
        A12: -5.3228796e-9,
        A14: -1.6347919e-10,
        A16: -1.0256516e-13,
        A5: -2.745841e-4,
        A7: -1.8437536e-5,
        A9: 6.2231054e-7,
        A11: -6.742695e-9,
        A13: 1.5553671e-9,
        A15: 7.2844763e-12,
      },
    },
    {
      label: "19A",
      R: -11.91332,
      d: 0.2,
      sd: 7.8,
      asphere: {
        K: 0.1376218,
        A4: 4.6484978e-5,
        A6: -1.1163781e-4,
        A8: -5.8248842e-6,
        A10: 9.8547972e-8,
        A12: -1.2437786e-9,
        A14: 8.3049095e-11,
        A16: 2.6121335e-13,
        A5: 1.4308724e-4,
        A7: 3.8111592e-5,
        A9: -1.8944463e-8,
        A11: -8.8876089e-10,
        A13: -2.3619694e-10,
        A15: -7.8530735e-12,
      },
    },
    { label: "20", R: "flat", d: 0.9, sd: 8.5, medium: 11 },
    { label: "21", R: 14.0436, d: 8.63, sd: 9, medium: 12 },
    { label: "22", R: -23.92085, d: 8.622, sd: 10.5 }, // patent d22: gap to PP
  ],

  focus: {
    closeFocusM: 0.18,
    description:
      "Example 7 publishes L15 moving imageward for closer focus, but no numerical close-focus spacing state; the model therefore remains at the published infinity prescription with no internal reconstruction.",
  },

  aperture: { nominalFNumber: 3.6, fStops: [3.6, 4, 5.6, 8, 11, 16] },

  projection: { kind: "rectilinear", fullFieldDeg: 124.4, maxTraceFieldDeg: 62.2 },

  /* ── Parallel optical member PP (patent Table 19 surfaces 23–24): traced, not drawn ── */
  rearPlates: [
    {
      label: "PP",
      thicknessMm: 2.85,
      nd: 1.5168,
      vd: 64.2,
      glass: "N-BK7",
      dPgF: -0.0015156,
      gapAfterMm: 1.104,
      source: "JP 2023-001878 A, Example 7 Table 19 surfaces 23–24 (patent θgF 0.5343)",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "stated",
        evidence:
          "The patent describes PP, a plane-parallel optical member between the lens and the image plane, as standing for camera-side cover glass and filters.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "FRONT Gf", fromSurface: "1", toSurface: "13" },
    { text: "REAR Gr", fromSurface: "15", toSurface: "22" },
  ],
  doublets: [
    { text: "D1", fromSurface: "11", toSurface: "13" },
    { text: "D2", fromSurface: "15", toSurface: "17" },
    { text: "D3", fromSurface: "20", toSurface: "22" },
  ],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
