import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — TAMRON 14-150mm f/3.5-5.8 Di III (C001)                              ║
 * ╠══════════════════════════════════════════════════════════════════════════════════════╣
 * ║ Source: US 2014/0347522 A1, Example 3, Tables 9-12 (Yoshito Iwasawa / Tamron).     ║
 * ║ Product correlation is strong but inferential: the patent does not name C001.      ║
 * ║ Example 3 is a six-functional-group + - + - - + zoom with 17 physical lens         ║
 * ║ elements in 13 air-separated optical groups and four aspherical surfaces.           ║
 * ║                                                                                      ║
 * ║ MODEL NORMALIZATION                                                                  ║
 * ║ - Uniform scale factor s = 1.0; no focal-length scaling is applied.                 ║
 * ║ - Source 0.0100 mm cement/adhesive layers at s2/s22/s26/s30 are collapsed into     ║
 * ║   the downstream element at the same axial station. Their thickness is added to     ║
 * ║   the downstream element thickness; source surfaces s3/s23/s27/s31 are omitted.    ║
 * ║ - The optically active s7 hybrid-asphere resin layer is retained as a separate      ║
 * ║   modeling material entry (L4r). elementCount remains the 17 physical lenses;       ║
 * ║   elements[] therefore contains 18 material entries including L4r.                  ║
 * ║ - Rear plane-parallel plate s37-s38 (4.2000 mm, nd 1.51680, vd 64.20) and the      ║
 * ║   1.0000 mm air gap to the image are modeled in `rearPlates` (traced, not drawn).   ║
 * ║   Surface 36 keeps the patent's 11.0000 mm gap to the plate.                        ║
 * ║                                                                                      ║
 * ║ ZOOM / FOCUS                                                                          ║
 * ║ - zoomPositions are the patent Table 11 values 14.43 / 57.85 / 145.40 mm.          ║
 * ║ - Zoom-only variable gaps: D6, D15, D34.                                            ║
 * ║ - Zoom + focus gaps: D28, D32; D28 + D32 is conserved at each zoom position.       ║
 * ║ - Focus status: CONSTRAINED_RECONSTRUCTION. Patent Table 12 is an approximately     ║
 * ║   1.0 m subject-to-image state, not the production 0.5 m MOD. The close pairs here  ║
 * ║   are code-solved for 0.5 m subject-to-image distance with G4 as the only focus     ║
 * ║   group, preserving the published mechanism constraint. Re-solved 2026-09-23 with   ║
 * ║   the rear plate traced physically, so 0.5 m is measured to the stored image plane. ║
 * ║ - G3 and G5 share one zoom track. G4 reverses relative motion with respect to G3.   ║
 * ║ - Source discrepancy retained in audit: paragraph 0096 says G2 moves imageward      ║
 * ║   W->T, while Table 11 sensor-fixed geometry requires 3.7597 mm objectward motion.   ║
 * ║                                                                                      ║
 * ║ STOP / F-NUMBER                                                                      ║
 * ║ - The patent publishes F-number but no stop diameter. nominalFno stores the Table 11 ║
 * ║   F-No. row, 3.6708 / 5.4085 / 5.9148, and apertureDesign its wide-end value.        ║
 * ║ - zoomApertureModel "fixed-iris" holds one wide-open iris at every station. It is    ║
 * ║   5.5773 mm, the semi-diameter whose real marginal ray gives f/3.6708 at 14.43 mm,   ║
 * ║   and it traces f/5.406 at 57.85 mm and f/5.908 at 145.40 mm, 0.05 % and 0.11 %      ║
 * ║   below the patent values. The iris is the limiting aperture at all three stations.  ║
 * ║ - Taken one station at a time, the three F-numbers need 5.5773 / 5.5744 / 5.5708 mm  ║
 * ║   by real marginal ray, a 0.12 % spread, so one stop fits Table 11 to about 0.1 %.   ║
 * ║ - The three F-numbers imply paraxial radii of 5.53950 / 5.48791 / 5.50041 mm. These  ║
 * ║   are not patent-listed apertures; the wide-open iris is sized from nominalFno.      ║
 * ║                                                                                      ║
 * ║ SEMI-DIAMETERS                                                                         ║
 * ║ - Example 3 publishes no clear-aperture table. SDs are modeling inferences from      ║
 * ║   marginal/chief-ray envelopes, the patent optical section, Tamron's production     ║
 * ║   construction diagram, the 52 mm filter / 63.5 mm barrel envelope, and exact sag  ║
 * ║   geometry. They were checked for edge thickness, actual rim slope, conic limits,   ║
 * ║   shared-band cross-gap intrusion, and paraxial vignetting-limited off-axis rays.   ║
 * ║   They are not represented as patent-published clear apertures.                      ║
 * ║ - Surfaces 7A and 8 were raised to pass the traced wide-end chief ray to the Four    ║
 * ║   Thirds corner (10.82 mm at 39.56°; Table 11's ω = 37.102° reaches 9.89 mm), which  ║
 * ║   Fig. 9's L4 front face supports (2026-09-24 field-coverage audit).                 ║
 * ║                                                                                      ║
 * ║ ASPHERES / SPECTRAL DATA                                                              ║
 * ║ - Patent epsilon convention converts as K = epsilon - 1; all Example 3 epsilon=1,   ║
 * ║   hence K=0. Aspheres are source surfaces 7, 17, 18, and 21.                        ║
 * ║ - The patent provides d-line nd/nu_d only. It does not publish per-element nC, nF,  ║
 * ║   ng, or dPgF; those optional fields are intentionally omitted rather than inferred.║
 * ╚══════════════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "tamron-c001-14-150mm-f3p5-5p8",
  maker: "Tamron",
  name: "TAMRON 14-150mm f/3.5-5.8 Di III (C001)",
  subtitle: "US 2014/0347522 A1 Example 3 — strong C001 match; 0.5 m focus travel modeled under constraints",

  catalog: {
    lensMounts: ["micro-four-thirds"],
    imageFormat: "four-thirds",
    specs: [
      "17 ELEMENTS / 13 GROUPS",
      "PATENT 14.43-145.40 mm",
      "PATENT f/3.6708-5.9148",
      "4 ASPHERICAL SURFACES",
      "0.5 m MOD (CONSTRAINED RECONSTRUCTION)",
    ],
    elementCount: 17,
    groupCount: 13,
    focalLengthMm: { marketing: [14, 150], design: [14.432369813903854, 145.38500443927072] },
    fNumber: { marketing: 3.5, design: 3.6708 },
  },

  source: {
    patentNumber: "US 2014/0347522 A1",
    example: { label: "Example 3", id: "3" },
    patentYear: 2014,
    authors: ["Yoshito Iwasawa"],
    assignees: ["Tamron Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.90366,
      vd: 31.31,
      focalLengthMm: -113.7493392986127,
      glass: "904313 class (vendor unresolved)",
      role: "Front negative meniscus of the G1 cemented pair.",
      cemented: "D1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 78.53584908686351,
      glass: "497816 fluorophosphate / ED-crown class (vendor unresolved)",
      role: "High-Abbe positive partner in the G1 cemented pair.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.618,
      vd: 63.39,
      focalLengthMm: 96.8386367912967,
      glass: "618634 phosphate-crown class (vendor unresolved)",
      role: "Positive rear element of G1.",
    },
    {
      id: 4,
      name: "L4r",
      label: "L4 Hybrid Resin Layer",
      type: "Hybrid Aspherical Resin Layer",
      nd: 1.5146,
      vd: 49.96,
      focalLengthMm: -719.4750881344959,
      glass: "Unmatched (hybrid-asphere resin, nd=1.51460, vd=49.96)",
      role: "Thin optically active aspherical layer on the L4 substrate; separate modeling entry, not an extra physical lens count.",
      diagramLabel: "4r",
      cemented: "H1",
    },
    {
      id: 5,
      name: "L4",
      label: "Element 4 Substrate",
      type: "Negative Meniscus (Hybrid Substrate)",
      nd: 1.91082,
      vd: 35.25,
      focalLengthMm: -16.909659059449694,
      glass: "911353 class (vendor unresolved)",
      role: "High-index negative substrate carrying the thin L4r aspherical layer.",
      diagramLabel: "4",
      cemented: "H1",
    },
    {
      id: 6,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.91082,
      vd: 35.25,
      focalLengthMm: -16.678349842901394,
      glass: "911353 class (vendor unresolved)",
      role: "Strong negative element in G2.",
      diagramLabel: "5",
    },
    {
      id: 7,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.92286,
      vd: 20.88,
      focalLengthMm: 14.785216631390718,
      glass: "923209 dense-flint class (vendor unresolved)",
      role: "Strong positive element inside the net-negative G2 group.",
      diagramLabel: "6",
    },
    {
      id: 8,
      name: "L7",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.7725,
      vd: 49.62,
      focalLengthMm: -27.727330926386948,
      glass: "773496 class (vendor unresolved)",
      role: "Rear negative meniscus of G2.",
      diagramLabel: "7",
    },
    {
      id: 9,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive (2x Asph)",
      nd: 1.58313,
      vd: 59.46,
      focalLengthMm: 16.55804418944958,
      glass: "583595 crown class (vendor unresolved)",
      role: "Strong positive, double-aspheric front element of G3.",
      diagramLabel: "8",
    },
    {
      id: 10,
      name: "L9",
      label: "Element 9",
      type: "Negative Meniscus",
      nd: 1.86188,
      vd: 42.08,
      focalLengthMm: -24.78547334702815,
      glass: "LASFN13 (Sumita catalog equivalent; production supplier unspecified)",
      role: "Negative correction element within G3.",
      diagramLabel: "9",
    },
    {
      id: 11,
      name: "L10",
      label: "Element 10",
      type: "Biconvex Positive (Front Asph)",
      nd: 1.58313,
      vd: 59.46,
      focalLengthMm: 21.23416316978257,
      glass: "583595 crown class (vendor unresolved)",
      role: "Positive aspheric member of the first G3 cemented pair.",
      diagramLabel: "10",
      cemented: "D2",
    },
    {
      id: 12,
      name: "L11",
      label: "Element 11",
      type: "Negative Meniscus",
      nd: 1.90766,
      vd: 33.41,
      focalLengthMm: -41.887333909190076,
      glass: "908334 class (catalog unresolved)",
      role: "Negative partner cemented to L10.",
      diagramLabel: "11",
      cemented: "D2",
    },
    {
      id: 13,
      name: "L12",
      label: "Element 12",
      type: "Negative Meniscus",
      nd: 1.91082,
      vd: 35.25,
      focalLengthMm: -27.10679624899593,
      glass: "911353 class (vendor unresolved)",
      role: "Negative member of the second G3 cemented pair.",
      diagramLabel: "12",
      cemented: "D3",
    },
    {
      id: 14,
      name: "L13",
      label: "Element 13",
      type: "Biconvex Positive",
      nd: 1.61882,
      vd: 64.32,
      focalLengthMm: 15.098733425124887,
      glass: "M-PCD4 (Hoya catalog equivalent; production supplier unspecified)",
      role: "Positive partner cemented to L12.",
      diagramLabel: "13",
      cemented: "D3",
    },
    {
      id: 15,
      name: "L14",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: 38.22676550487945,
      glass: "805255 dense-flint class (vendor unresolved)",
      role: "Positive front member of the negative G4 focus doublet.",
      diagramLabel: "14",
      cemented: "D4",
    },
    {
      id: 16,
      name: "L15",
      label: "Element 15",
      type: "Biconcave Negative",
      nd: 1.8042,
      vd: 46.5,
      focalLengthMm: -16.043137116530836,
      glass: "804465 class (vendor unresolved)",
      role: "Strong negative rear member of the translating G4 focus doublet.",
      diagramLabel: "15",
      cemented: "D4",
    },
    {
      id: 17,
      name: "L16",
      label: "Element 16",
      type: "Negative Meniscus",
      nd: 1.80518,
      vd: 25.46,
      focalLengthMm: -68.81777910814843,
      glass: "805255 dense-flint class (vendor unresolved)",
      role: "Negative G5 element sharing the G3 zoom track.",
      diagramLabel: "16",
    },
    {
      id: 18,
      name: "L17",
      label: "Element 17",
      type: "Positive Meniscus",
      nd: 1.72916,
      vd: 54.67,
      focalLengthMm: 70.17469711062927,
      glass: "729547 class (vendor unresolved)",
      role: "Fixed positive G6 rear relay element.",
      diagramLabel: "17",
    },
  ],

  surfaces: [
    { label: "1", R: 109.0553, d: 1.5, sd: 20.0, medium: 1 },
    // Source s2/s3 collapsed at the s2 station; 0.0100 mm adhesive thickness is folded into L2.
    { label: "2", R: 52.5697, d: 5.58, sd: 20.0, medium: 2 },
    { label: "4", R: -146.2327, d: 0.2, sd: 20.0 },
    { label: "5", R: 39.5728, d: 3.97, sd: 17.5, medium: 3 },
    { label: "6", R: 112.3407, sd: 17.5 },
    {
      label: "7A",
      R: 79.0234,
      d: 0.2,
      sd: 9.9,
      medium: 4,
      asphere: { K: 0, A4: 1.19556e-5, A6: -5.12224e-8, A8: 4.21707e-10, A10: 2.89639e-12, A12: 0, A14: 0 },
    },
    { label: "8", R: 65.0676, d: 0.9, sd: 9.7, medium: 5 },
    { label: "9", R: 12.3717, d: 4.1854, sd: 7.5 },
    { label: "10", R: -23.873, d: 0.75, sd: 7.2, medium: 6 },
    { label: "11", R: 42.3962, d: 0.493, sd: 7.2 },
    { label: "12", R: 28.5426, d: 3.373, sd: 7.5, medium: 7 },
    { label: "13", R: -24.6589, d: 1.015, sd: 7.5 },
    { label: "14", R: -14.8587, d: 0.75, sd: 7.5, medium: 8 },
    { label: "15", R: -49.5781, sd: 7.5 },
    { label: "STO", R: "flat", d: 1.5 },
    {
      label: "17A",
      R: 13.2954,
      d: 3.248,
      sd: 7.3,
      medium: 9,
      asphere: { K: 0, A4: -4.81203e-5, A6: -6.04617e-7, A8: 2.40398e-8, A10: -4.15344e-10, A12: 0, A14: 0 },
    },
    {
      label: "18A",
      R: -32.0948,
      d: 0.2,
      sd: 7.3,
      asphere: { K: 0, A4: 1.17843e-4, A6: -9.32847e-7, A8: 2.61092e-8, A10: -4.24829e-10, A12: 0, A14: 0 },
    },
    { label: "19", R: 62.5251, d: 0.62, sd: 7.0, medium: 10 },
    { label: "20", R: 15.8491, d: 2.02, sd: 7.0 },
    {
      label: "21A",
      R: 61.739,
      d: 2.85,
      sd: 7.4,
      medium: 11,
      asphere: { K: 0, A4: -5.75515e-6, A6: -1.80638e-7, A8: 2.44731e-9, A10: -5.4334e-12, A12: 0, A14: 0 },
    },
    // Source s22/s23 collapsed at the s22 station; 0.0100 mm adhesive thickness is folded into L11.
    { label: "22", R: -15.2253, d: 0.61, sd: 7.4, medium: 12 },
    { label: "24", R: -25.8791, d: 1.02, sd: 7.4 },
    { label: "25", R: 109.2068, d: 0.58, sd: 7.7, medium: 13 },
    // Source s26/s27 collapsed at the s26 station; 0.0100 mm adhesive thickness is folded into L13.
    { label: "26", R: 20.0859, d: 3.7347, sd: 7.7, medium: 14 },
    { label: "28", R: -16.2282, sd: 7.7 },
    { label: "29", R: 51.3428, d: 1.683, sd: 7.5, medium: 15 },
    // Source s30/s31 collapsed at the s30 station; 0.0100 mm adhesive thickness is folded into L15.
    { label: "30", R: -75.7267, d: 0.61, sd: 7.5, medium: 16 },
    { label: "32", R: 15.6073, sd: 7.5 },
    { label: "33", R: -18.5559, d: 0.9, sd: 9.0, medium: 17 },
    { label: "34", R: -28.5021, sd: 9.0 },
    { label: "35", R: -152.2485, d: 2.3543, sd: 11.2, medium: 18 },
    // Last surface: patent gap from s36 to the rear plate (s37-s38 in rearPlates).
    { label: "36", R: -38.5471, d: 11.0, sd: 11.2 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 14.43, nominalFNumber: 3.6708, published: true, label: "Wide" },
      { focalLengthMm: 57.85, nominalFNumber: 5.4085, published: true },
      { focalLengthMm: 145.4, nominalFNumber: 5.9148, published: true, label: "Tele" },
    ],
    apertureModel: "fixed-iris",
  },

  focus: {
    closeFocusM: 0.5,
    description:
      "CONSTRAINED_RECONSTRUCTION: production 0.5 m subject-to-image-plane MOD solved by translating G4 only, with the rear plate traced physically; D28 + D32 is conserved at each zoom position. Patent Table 12 itself represents an approximately 1.0 m subject-to-image state.",
  },

  gaps: {
    "6": {
      label: "D6",
      values: [
        [1.133, 1.133],
        [24.2823, 24.2823],
        [41.7003, 41.7003],
      ],
    },
    "15": {
      label: "D15",
      values: [
        [21.7353, 21.7353],
        [5.4909, 5.4909],
        [1.7, 1.7],
      ],
    },
    "28": {
      label: "D28 / FOCUS",
      values: [
        [1.4374, 1.6110744051830532],
        [6.0872, 7.508402913928238],
        [3.6419, 9.514974971429059],
      ],
    },
    "32": {
      label: "D32 / FOCUS",
      values: [
        [12.1029, 11.929225594816947],
        [7.4531, 6.031897086071762],
        [9.8984, 4.025325028570942],
      ],
    },
    "34": {
      label: "D34",
      values: [
        [1.03, 1.03],
        [19.1189, 19.1189],
        [24.825, 24.825],
      ],
    },
  },

  aperture: { fStops: [3.5, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 7 },

  /* ── Rear plane-parallel plate (patent Table 9 surfaces 37–38): traced, not drawn ── */
  rearPlates: [
    {
      thicknessMm: 4.2,
      nd: 1.5168,
      vd: 64.2,
      glass: "N-BK7",
      gapAfterMm: 1.0,
      source: "US 2014/0347522 A1, Example 3 Table 9 surfaces 37–38",
      identity: {
        role: "sensorStack",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent's table ends with a flat plate ahead of the image plane without saying what it is. It stands 1 mm ahead of the image, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "6" },
    { text: "G2", fromSurface: "7A", toSurface: "15" },
    { text: "G3", fromSurface: "17A", toSurface: "28" },
    { text: "G4", fromSurface: "29", toSurface: "32" },
    { text: "G5", fromSurface: "33", toSurface: "34" },
    { text: "G6", fromSurface: "35", toSurface: "36" },
  ],
  doublets: [
    { text: "D1", fromSurface: "1", toSurface: "4" },
    { text: "H1", fromSurface: "7A", toSurface: "9" },
    { text: "D2", fromSurface: "21A", toSurface: "24" },
    { text: "D3", fromSurface: "25", toSurface: "28" },
    { text: "D4", fromSurface: "29", toSurface: "32" },
  ],

  layout: { yScFill: 0.52 },
} satisfies LensDataV2Input;

export default LENS_DATA;
