import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * LEICA SUPER-ANGULON-R 21mm f/4 — US 3,512,874 Example 3.
 *
 * Source/model notes:
 * - The selected patent example is normalized to f=100 and is uniformly scaled by 0.21 to the patent's stated
 *   21 mm / 24x36 mm implementation. All radii, spacings, semi-diameters, and image-plane distances are scaled;
 *   indices and Abbe numbers remain at the native e-line reference. The design is all-spherical.
 * - Two source corrections are applied only in the modeled branch while the raw Table 3 values remain preserved in
 *   the dossier: r15 = -259.71 (Claim 3 and the printed surface power) and d10 = 18.45 (Claim 3 / priority family).
 * - The aperture stop is inferred from Fig. 3 inside the published d12 diaphragm space. Both drawn iris blades sit
 *   about 58.5% of the way from the r12 vertex to the r13 vertex (600 dpi measurement; the d12 dimension leader, not
 *   a blade, is at about 30%), so the model splits d12 as 1.7002 / 1.2062 mm after scaling. This is a figure
 *   reading, not a published coordinate.
 * - The stop radius is derived from the design f-number, the published f/4 target. It is not a published physical
 *   diaphragm diameter.
 * - NOTE ON SEMI-DIAMETERS: the patent publishes no clear diameters. Values began as exact spherical meridional ray
 *   envelopes (about 2% clearance at the 45° half-field where geometry permits; surfaces 6 and 14/15 limited by the
 *   90%-of-gap intrusion rule). The 2026-09-23 figure pass measured Fig. 3 at 300/600 dpi (≈21.7 px/mm at 300 dpi
 *   from the vertex track). The drawing's rims are uniformly about 0.73x the ray-envelope scale (its iris and L1 rim
 *   agree on that factor), so rims are compared proportionally. Surfaces 7 and 10-12 were reduced to follow the
 *   drawing's flat-topped members IV and V (8.7/8.65/8.5 and 6.4/6.4/6.3 mm); everything else already sat within
 *   ~10% of the drawing and is retained. The complete on-axis bundle and the 45° chief ray are contained; the
 *   default 0.6-field (27°) bundle loses about 5% on its lower rim at surface 10, and the extreme 45° f/4 meridional
 *   bundle is intentionally vignetted.
 * - Focus: infinity only. The 0.2 m production MFD is kept only as product information; the patent supplies no
 *   focus-state prescription or internal-motion law, so focus travel is not modeled.
 * - Production correlation to Leica/Leitz code 11813 is strong research correlation, not manufacturer-confirmed
 *   patent attribution. The patent's 90° design field and the manufacturer's 92° marketed angle remain distinct.
 * - Leitz manufacturer literature confirms f/22 as an available production stop; maxFstop/fstopSeries retain that
 *   mechanical aperture range without changing the published f/4 wide-open optical state.
 */

const LENS_DATA = {
  schema: 2,
  key: "leica-super-angulon-r-21mm-f4",
  maker: "Leica",
  name: "LEICA SUPER-ANGULON-R 21mm f/4",
  subtitle: "US 3,512,874 Example 3 — strong production match; not maker-confirmed attribution",

  catalog: {
    lensMounts: ["leica-r"],
    imageFormat: "135-full-frame",
    specs: [
      "10 ELEMENTS / 8 GROUPS",
      "21mm (20.9993mm MODELED EFL)",
      "f/4",
      "90° PATENT FIELD / 92° MARKETED ANGLE",
      "ALL-SPHERICAL",
    ],
    elementCount: 10,
    groupCount: 8,
    focalLengthMm: { marketing: 21, design: 20.9993225372 },
    fNumber: { marketing: 4, design: 4 },
  },

  source: {
    patentNumber: "US 3,512,874",
    example: { label: "Example 3", id: "3" },
    patentYear: 1970,
    authors: ["Walter Wöltche"],
    assignees: ["Jos. Schneider & Co., Optische Werke"],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.52736,
      vd: 64.31,
      indexReference: "e",
      focalLengthMm: 164.830086,
      glass: "PC3 (HOYA equivalent; PK3 class, supplier unproven)",
      role: "Front positive meniscus preceding the two negative front menisci.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.62287,
      vd: 60.06,
      indexReference: "e",
      focalLengthMm: -53.796526,
      glass: "N-SK16 class (supplier unproven)",
      role: "First negative meniscus of the front retrofocus section.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.66104,
      vd: 57.08,
      indexReference: "e",
      focalLengthMm: -23.689676,
      glass: "K-LaK11 (SUMITA equivalent; LaK11 class, supplier unproven)",
      role: "Second negative front meniscus; completes the strongly negative front component A.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Plano-Concave Negative",
      nd: 1.62287,
      vd: 60.06,
      indexReference: "e",
      focalLengthMm: -27.484387,
      glass: "N-SK16 class (supplier unproven)",
      role: "Negative first lens of the thick positive fourth member.",
      cemented: "IV",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.5353,
      vd: 45.67,
      indexReference: "e",
      focalLengthMm: 25.164583,
      glass: "FTM8 (OHARA proxy; supplier unproven)",
      role: "Positive second lens of member IV; the cemented member is deliberately thick ahead of the diaphragm.",
      cemented: "IV",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.61114,
      vd: 45.92,
      indexReference: "e",
      focalLengthMm: 29.548135,
      glass: "H-BaF6 class (supplier unproven)",
      role: "Positive first lens of the fifth member immediately before the diaphragm.",
      cemented: "V",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.5343,
      vd: 48.66,
      indexReference: "e",
      focalLengthMm: 53.773349,
      glass: "S-TIL6 class (supplier unproven)",
      role: "Positive second lens of member V; its cemented interface is cited for higher-order pupil/asymmetry control.",
      cemented: "V",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.74618,
      vd: 27.97,
      indexReference: "e",
      focalLengthMm: -15.13237,
      glass: "FD3 (HOYA equivalent; SF3 class, supplier unproven)",
      role: "Negative sixth member immediately behind the diaphragm.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Positive Meniscus",
      nd: 1.62287,
      vd: 60.06,
      indexReference: "e",
      focalLengthMm: 29.256133,
      glass: "N-SK16 class (supplier unproven)",
      role: "Positive seventh member in the rear component.",
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Plano-Convex Positive",
      nd: 1.59142,
      vd: 61.03,
      indexReference: "e",
      focalLengthMm: 34.715938,
      glass: "N-SK5 (SCHOTT equivalent; supplier unproven)",
      role: "Positive rear member completing the long-back-focus relay.",
    },
  ],

  surfaces: [
    { label: "1", R: 59.9151, d: 5.8128, sd: 27.45, medium: 1 },
    { label: "2", R: 186.3645, d: 0.0966, sd: 26.4 },
    { label: "3", R: 29.0577, d: 2.1315, sd: 18.55, medium: 2 },
    { label: "4", R: 15.1242, d: 5.8128, sd: 13.54 },
    { label: "5", R: 30.849, d: 1.743, sd: 13.15, medium: 3 },
    { label: "6", R: 10.1535, d: 5.3298, sd: 8.6 },
    { label: "7", R: "flat", d: 6.783, sd: 8.7, medium: 4 },
    { label: "8", R: 17.1192, d: 4.263, sd: 8.65, medium: 5 },
    { label: "9", R: -57.7164, d: 0.1932, sd: 8.5 },
    { label: "10", R: 23.5347, d: 3.8745, sd: 6.4, medium: 6 },
    { label: "11", R: -72.7545, d: 5.6196, sd: 6.4, medium: 7 },
    { label: "12", R: -21.1512, d: 1.7002, sd: 6.3 },
    { label: "STO", R: "flat", d: 1.2062 },
    { label: "13", R: -15.1725, d: 1.0668, sd: 4.9, medium: 8 },
    { label: "14", R: 45.4692, d: 0.6783, sd: 5.45 },
    { label: "15", R: -54.5391, d: 1.9383, sd: 5.45, medium: 9 },
    { label: "16", R: -13.8453, d: 0.0966, sd: 6.3 },
    { label: "17", R: "flat", d: 1.9383, sd: 7.3, medium: 10 },
    { label: "18", R: -20.5317, d: 36.5226699516, sd: 7.5 },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 0.2,
    description:
      "Infinity focus only. The patent gives one static prescription and no close-focus data, so focus travel is not modeled. The 0.2 m minimum focus distance is product information.",
  },

  aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  projection: { kind: "rectilinear", fullFieldDeg: 90, maxTraceFieldDeg: 45 },

  groups: [
    { text: "A", fromSurface: "1", toSurface: "6" },
    { text: "B", fromSurface: "7", toSurface: "9" },
    { text: "C", fromSurface: "10", toSurface: "12" },
    { text: "D", fromSurface: "13", toSurface: "18" },
  ],
  doublets: [
    { text: "IV", fromSurface: "7", toSurface: "9" },
    { text: "V", fromSurface: "10", toSurface: "12" },
  ],

  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
