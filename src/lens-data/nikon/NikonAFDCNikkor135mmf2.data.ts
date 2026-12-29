import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔════════════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — NIKON AF DC-NIKKOR 135mm f/2 D                               ║
 * ╠════════════════════════════════════════════════════════════════════════════╣
 * ║ Data source: US 4,908,639 A, Example 2 (Masaaki Yanagisawa / Nikon).     ║
 * ║ Patent prescription: 7 elements / 6 groups, all spherical.               ║
 * ║ Production correlation: 135mm f/2, 18° full field, 7/6 construction,     ║
 * ║ cemented front pair, rear three-element focusing group, and DC motion.    ║
 * ║                                                                            ║
 * ║ FOCUS-STATE STATUS                                                        ║
 * ║   PUBLISHED anchors: corrected infinity; corrected, under-corrected, and  ║
 * ║   over-corrected states at β = -0.0333. The modeled close endpoint is     ║
 * ║   4.0967736 m object-to-image-plane, not the production 1.1 m MFD.        ║
 * ║   The runtime layers the published close-state DC spacing deltas onto the ║
 * ║   two-point focus interpolation. Only the four anchors are source-exact;  ║
 * ║   intermediate focus×DC combinations and DC-at-infinity are constrained   ║
 * ║   visualization interpolations, not patent-published states.              ║
 * ║                                                                            ║
 * ║ STOP MODEL                                                                 ║
 * ║   Fig. 4 places the stop between G2 and GR but gives no coordinate. A      ║
 * ║   zero-offset stop at the S7 vertex intersects the strongly curved S7      ║
 * ║   surface at the f/2 pupil radius. The stop is therefore placed 8.000 mm   ║
 * ║   behind the S7 vertex, within the published d7 gap; STO.d carries the     ║
 * ║   remaining d7 distance. The stop station is held fixed while G2 moves     ║
 * ║   around it during DC adjustment; this mechanism-constrained inference is  ║
 * ║   not numerically specified by the patent. The stop radius is derived from ║
 * ║   the design f-number, f/2.                                                ║
 * ║                                                                            ║
 * ║ SEMI-DIAMETERS                                                             ║
 * ║   The patent publishes no clear apertures. SDs were derived from exact     ║
 * ║   spherical tracing of the f/2 axial bundle and the default 0.6× field     ║
 * ║   bundle in all four published states, then constrained by edge thickness,║
 * ║   actual rim slope, shared-gap intrusion, and the Fig. 4 silhouette.       ║
 * ║                                                                            ║
 * ║ GLASS DATA                                                                 ║
 * ║   nd/νd are the patent's d-line values. All seven media resolve to       ║
 * ║   qualified catalog spectral proxies. Catalog-only nC/nF/ng/dPgF copies   ║
 * ║   are removed so the current compatible coefficient curves are used.     ║
 * ║   Source spectral-line data and production supplier/melt are unspecified.║
 * ║                                                                            ║
 * ║ The production protective glass and all mechanical parts are excluded.    ║
 * ╚════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-af-dc-nikkor-135mm-f2",
  maker: "Nikon",
  name: "NIKON AF DC-NIKKOR 135mm f/2 D",
  subtitle: "US 4,908,639 A — Example 2; strong production match",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "7 ELEMENTS / 6 GROUPS",
      "135mm f/2",
      "18° FULL FIELD",
      "REAR FOCUS + DEFOCUS CONTROL",
      "PATENT CLOSE STATE β = -0.0333",
    ],
    elementCount: 7,
    groupCount: 6,
    focalLengthMm: { marketing: 135, design: 134.820643667 },
    fNumber: { marketing: 2, design: 2.00000003 },
  },

  source: {
    patentNumber: "US 4,908,639 A",
    example: { label: "Example 2", id: "2" },
    patentYear: 1990,
    authors: ["Masaaki Yanagisawa"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.620409,
      vd: 60.14,
      focalLengthMm: 85.608194,
      glass: "J-SK16 (HIKARI; coordinate-compatible current catalog match)",
      role: "Front positive member of the cemented G1 collector and achromatizing pair.",
      diagramLabel: "L1",
      cemented: "L1/L2",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.648311,
      vd: 33.75,
      focalLengthMm: -537.323355,
      glass: "SF12 (SUMITA catalog equivalent; production supplier unspecified)",
      role: "Weak negative cemented partner that moderates G1 power and longitudinal color.",
      diagramLabel: "L2",
      cemented: "L1/L2",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.713,
      vd: 53.93,
      focalLengthMm: 105.814046,
      glass: "J-LAK8 (HIKARI; coordinate-compatible current catalog match)",
      role: "Positive member of G2; its spacing from G1 is the primary DC variable.",
      diagramLabel: "L3",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.749501,
      vd: 35.19,
      focalLengthMm: -45.544,
      glass: "J-LAF7 (HIKARI; coordinate-compatible current catalog match)",
      role: "Strong negative member completing G2 and controlling the converging bundle before the stop.",
      diagramLabel: "L4",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 1.68893,
      vd: 31.08,
      focalLengthMm: -59.292864,
      glass: "J-SF8 (HIKARI; coordinate-compatible current catalog match)",
      role: "Negative leading member of the rear focusing group GR.",
      diagramLabel: "L5",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.76684,
      vd: 46.8,
      focalLengthMm: 88.382325,
      glass: "J-LASFH2 (HIKARI; coordinate-compatible current catalog match)",
      role: "High-index positive member of GR that restores convergence after L5.",
      diagramLabel: "L6",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Biconvex Positive",
      nd: 1.796681,
      vd: 45.37,
      focalLengthMm: 94.683964,
      glass: "J-LASF017 (Hikari catalog equivalent to patent 797454; production supplier unspecified)",
      role: "Final positive member of GR and principal contributor to the rear group's net positive power.",
      diagramLabel: "L7",
    },
  ],

  surfaces: [
    { label: "1", R: 58, d: 14.5, sd: 35, medium: 1 },
    { label: "2", R: -569.905, d: 3, sd: 34.5, medium: 2 },
    { label: "3", R: 897.932, d: 10, sd: 33.5 },
    { label: "4", R: 44.435, d: 8, sd: 26, medium: 3 },
    { label: "5", R: 100.005, d: 2.6, sd: 26 },
    { label: "6", R: 626.47, d: 3, sd: 23.3, medium: 4 },
    { label: "7", R: 32.305, d: 8, sd: 20.5, rimExtensionSd: 23.3 },
    { label: "STO", R: "flat" },
    { label: "8", R: -40.174, d: 3, sd: 17.5, medium: 5 },
    { label: "9", R: -2506.608, d: 7, sd: 18 },
    { label: "10", R: -412.962, d: 5, sd: 20.2, medium: 6 },
    { label: "11", R: -58.526, d: 0.2, sd: 20.6 },
    { label: "12", R: 165.943, d: 4, sd: 21.1, medium: 7 },
    { label: "13", R: -136.822, sd: 21.1 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 61.145 mm air gap after surface 13 ends within 0.002 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 4.0967736,
    description:
      "Published rear-focus anchors: corrected infinity to β = -0.0333 at 4.0967736 m object-to-image-plane. GR moves 6.8090 mm objectward while G1 and G2 remain fixed. The production 1.1 m minimum-focus endpoint is not reconstructed. DC motion changes D3 and compensates with GR motion while the inferred stop station remains fixed; the three close DC positions are patent-published.",
    // (moved from publishedStations) The close-focus row is source-tabulated.
    published: [1],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 1,
        objectDistanceMm: 3938.0404,
        distanceReference: "first-surface",
        source:
          "US 4,908,639 A, Example 2, Table 2, 2 pos (PDF pp. 12–13): D0=3938.0404 mm, defined as object to first lens surface; d3=10.0000 mm, d7=30.4792 mm (8 mm before STO plus 22.4792 mm after), Bf=67.9540 mm.",
      },
    ],
  },

  gaps: {
    STO: { label: "D7 AFTER STOP", values: [[29.2882, 22.4792]] },
    "13": { label: "BF", values: [[61.145, 67.954]] },
  },

  aperture: { nominalFNumber: 2.00000003, fStops: [2, 2.8, 4, 5.6, 8, 11, 16], blades: 9 },

  aberrationControl: {
    label: "DC",
    description:
      "Published close-state DC offsets. R/UNDER and F/OVER are source-exact only at the modeled β = -0.0333 close endpoint; other focus×DC combinations are constrained visualization interpolations.",
    minLabel: "R / UNDER",
    centerLabel: "0 / SHARP",
    maxLabel: "F / OVER",
    step: 0.001,
    gaps: {
      "3": { label: "D3", values: [10.2, 10, 9.9] },
      "7": { label: "S7 TO STOP", values: [7.8, 8, 8.1] },
      STO: { label: "D7 AFTER STOP", values: [29.6738, 29.2882, 29.0965] },
      "13": { label: "BF", values: [60.7593, 61.145, 61.3367] },
    },
  },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "3" },
    { text: "G2", fromSurface: "4", toSurface: "7" },
    { text: "GR", fromSurface: "8", toSurface: "13" },
  ],
  doublets: [],

  layout: { yScFill: 0.42 },
} satisfies LensDataV2Input;

export default LENS_DATA;
