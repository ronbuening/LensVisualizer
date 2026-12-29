import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — KODAK EKTAR 52mm f/1.5                                       ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║ Data source: US 2,397,565, Example 1 (Willy Schade / Eastman Kodak).       ║
 * ║ Seven elements in four air-spaced components; all surfaces are spherical.   ║
 * ║ Focus: infinity only. Example 1 publishes one fixed prescription and no      ║
 * ║ close-focus movement.                                                       ║
 * ║                                                                              ║
 * ║ SCALE: the patent example is normalized to F = 100 mm. All dimensional      ║
 * ║ prescription values are uniformly scaled ×0.52 for the selected 52 mm       ║
 * ║ correlation. The resulting paraxial design EFL is 52.0206869999 mm.         ║
 * ║                                                                              ║
 * ║ INDEX REFERENCE: the patent explicitly gives N at the historical D line.    ║
 * ║ LensDataInput has d/e reference labels only, so the unchanged rounded D-line ║
 * ║ N/V coordinates are stored in the nd/vd slots with indexReference: "d" as  ║
 * ║ a source-precision schema approximation; no D→d numerical conversion is     ║
 * ║ claimed.                                                                     ║
 * ║                                                                              ║
 * ║ STOP: Fig. 1 places the diaphragm within source gap s3 (R7→R8) but does not  ║
 * ║ dimension it. A 600 dpi measurement of the figure places it about 0.78 of    ║
 * ║ the way from R7 to R8; the 10.9 mm source gap is therefore split 8.5/2.4 mm  ║
 * ║ before scaling. The stop radius is derived from the design f-number: the     ║
 * ║ engine's real-ray radius for f/1.5 (paraxial EP 17.34 mm traced to the stop: ║
 * ║ 10.955 mm); Fig. 1's stop bar inner edge scales to about 10.7–10.9 mm. The   ║
 * ║ derived radius is a model value, not a published diaphragm diameter.         ║
 * ║                                                                              ║
 * ║ NOTE ON SEMI-DIAMETERS: no numerical clear apertures are published. Values   ║
 * ║ follow the Fig. 1 silhouette (300 dpi, 0.0475 mm/px from the R1→R11 vertex   ║
 * ║ span) subject to the engine's wide-open axial marginal ray (S1 17.34, S2     ║
 * ║ 16.70, S3 15.61, S5 12.69, S8 11.00, S9 10.85 mm). Fig. 1 draws the front    ║
 * ║ components smaller than f/1.5 needs, so S1–S3 sit just above that floor.     ║
 * ║ S5 is capped by the R5→R6 shared-gap sag rule. Not production claims.        ║
 * ║                                                                              ║
 * ║ PRODUCT CORRELATION: the selected Kodak Ektar 52 mm f/1.5 association with   ║
 * ║ Example 1 is plausible from secondary specimen/design sources, but no exact  ║
 * ║ Kodak primary product source has been found confirming the attribution.       ║
 * ║ Original mount and image format therefore remain unset.                      ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "kodak-ektar-52f15",
  maker: "Kodak",
  name: "KODAK EKTAR 52mm f/1.5",
  subtitle: "US 2,397,565 — Example 1; scaled ×0.52; plausible production match, not maker-confirmed",

  catalog: {
    specs: ["7 ELEMENTS / 4 GROUPS", "f = 52.0207 mm (scaled design)", "f/1.5", "ALL-SPHERICAL"],
    elementCount: 7,
    groupCount: 4,
    focalLengthMm: { design: 52.020686999914865 },
    fNumber: { design: 1.5 },
  },

  source: {
    patentNumber: "US 2,397,565",
    example: { label: "Example 1", id: "1" },
    patentYear: 1946,
    authors: ["Willy Schade"],
    assignees: ["Eastman Kodak Company"],
  },

  elements: [
    {
      id: 1,
      name: "I",
      label: "Element I",
      type: "Positive Meniscus",
      nd: 1.638,
      vd: 55.5,
      indexReference: "d",
      focalLengthMm: 79.38465029133101,
      glass: "K-SK18 catalog proxy; 638555 SK18 class (supplier unconfirmed)",
      apd: false,
      role: "Front positive collector; source coordinate N_D=1.638, V=55.5.",
      diagramLabel: "I",
    },
    {
      id: 2,
      name: "II",
      label: "Element II",
      type: "Negative Meniscus",
      nd: 1.617,
      vd: 38.5,
      indexReference: "d",
      focalLengthMm: -70.98663744614885,
      glass: "Unmatched (vintage barium-flint class, N_D=1.617, V=38.5)",
      apd: false,
      role: "Negative front member of the cemented second component.",
      diagramLabel: "II",
      cemented: "C2",
    },
    {
      id: 3,
      name: "III",
      label: "Element III",
      type: "Positive Meniscus",
      nd: 1.638,
      vd: 55.5,
      indexReference: "d",
      focalLengthMm: 33.19986560126641,
      glass: "K-SK18 catalog proxy; 638555 SK18 class (supplier unconfirmed)",
      apd: false,
      role: "Positive rear member of the cemented second component; higher index than II by 0.021.",
      diagramLabel: "III",
      cemented: "C2",
    },
    {
      id: 4,
      name: "IV",
      label: "Element IV",
      type: "Biconcave Negative",
      nd: 1.673,
      vd: 32.2,
      indexReference: "d",
      focalLengthMm: -25.302158057141042,
      glass: "SF5 catalog proxy; 673322 dense-flint class (supplier unconfirmed)",
      apd: false,
      role: "Air-spaced negative third component immediately ahead of the diaphragm gap.",
      diagramLabel: "IV",
    },
    {
      id: 5,
      name: "V",
      label: "Element V",
      type: "Biconvex Positive",
      nd: 1.67,
      vd: 47.2,
      indexReference: "d",
      focalLengthMm: 21.367121987236963,
      glass: "S-BAH10 catalog proxy; 670472 BAF10 class (supplier unconfirmed)",
      apd: false,
      role: "Positive front member of the cemented rear triplet.",
      diagramLabel: "V",
      cemented: "C4",
    },
    {
      id: 6,
      name: "VI",
      label: "Element VI",
      type: "Biconcave Negative",
      nd: 1.541,
      vd: 47.5,
      indexReference: "d",
      focalLengthMm: -20.216642437162793,
      glass: "S-TIL2 catalog proxy; 541472 light-flint class (supplier unconfirmed)",
      apd: false,
      role: "Low-index biconcave middle member of the cemented rear triplet.",
      diagramLabel: "VI",
      cemented: "C4",
    },
    {
      id: 7,
      name: "VII",
      label: "Element VII",
      type: "Biconvex Positive",
      nd: 1.734,
      vd: 51.1,
      indexReference: "d",
      focalLengthMm: 33.22579852853801,
      glass: "TAC4 catalog proxy; 734511 lanthanum-crown class (supplier unconfirmed)",
      apd: false,
      role: "High-index positive rear member of the cemented rear triplet.",
      diagramLabel: "VII",
      cemented: "C4",
    },
  ],

  surfaces: [
    { label: "1", R: 38.48, d: 6.552, sd: 17.6, medium: 1 },
    { label: "2", R: 149.552, d: 0.312, sd: 17 },
    { label: "3", R: 26.468, d: 3.12, sd: 15.9, medium: 2 },
    { label: "4", R: 15.756, d: 7.384, sd: 14.15, medium: 3 },
    { label: "5", R: 50.284, d: 2.288, sd: 12.9 },
    { label: "6", R: -236.496, d: 1.872, sd: 13, medium: 4 },
    { label: "7", R: 18.408, d: 4.42, sd: 12 },
    { label: "STO", R: "flat", d: 1.248 },
    { label: "8", R: 63.076, d: 7.124, sd: 11.4, medium: 5 },
    { label: "9", R: -17.68, d: 1.872, sd: 11.4, medium: 6 },
    { label: "10", R: 29.744, d: 4.732, sd: 14, medium: 7 },
    { label: "11", R: -126.308, d: 26.38628440114587, sd: 14 },
  ],
  sensorStack: {
    source: "none",
    note: "This historical prescription specifies no digital camera or sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 1e15,
    description:
      "Infinity focus only. Example 1 gives one fixed prescription and no close-focus data, so focus travel is not modeled. The focus control is held at infinity; the stored value is not a product minimum focus distance.",
  },

  aperture: { nominalFNumber: 1.5, fStops: [1.5, 2, 2.8, 4, 5.6, 8, 11, 16] },

  groups: [
    { text: "G1 (+)", fromSurface: "1", toSurface: "2" },
    { text: "G2 (+)", fromSurface: "3", toSurface: "5" },
    { text: "G3 (−)", fromSurface: "6", toSurface: "7" },
    { text: "G4 (+)", fromSurface: "8", toSurface: "11" },
  ],
  doublets: [
    { text: "C2", fromSurface: "3", toSurface: "5" },
    { text: "C4", fromSurface: "8", toSurface: "11" },
  ],

  layout: { yScFill: 0.42 },
} satisfies LensDataV2Input;

export default LENS_DATA;
