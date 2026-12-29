import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔════════════════════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — SONY DT 16-50mm f/2.8 SSM                                           ║
 * ╠════════════════════════════════════════════════════════════════════════════════════╣
 * ║ Patent source: US 2012/0307129 A1, Numerical Value Embodiment 1 / Example 1.    ║
 * ║ Production identity: Sony SAL1650 official specifications.                       ║
 * ║ Correlation: 16 physical lenses / 13 groups, APS-C, 16.48-48.50 mm, f/2.89.      ║
 * ║ No prescription scaling is applied.                                              ║
 * ║                                                                                    ║
 * ║ MODELING NOTE — COMPOUND ASPHERES                                                 ║
 * ║ G4 and G13 are patent-counted single lenses with optically active 1.53420/41.7   ║
 * ║ compound-asphere layers. The schema therefore uses 18 optical-media entries      ║
 * ║ while elementCount remains the patent/production physical count of 16.            ║
 * ║ The layer material is not identified by the patent and is kept Unmatched.         ║
 * ║                                                                                    ║
 * ║ ZOOM / FOCUS                                                                      ║
 * ║ Infinity zoom gaps are Table 4 values D5, D15, D22, and BF.                      ║
 * ║ Focus status: CONSTRAINED_RECONSTRUCTION. The patent states that GR2 alone       ║
 * ║ focuses but publishes no close-focus spacing table. At each zoom state, GR2      ║
 * ║ is translated with D5 + D15 conserved, all other groups and IMG fixed, and the   ║
 * ║ close pairs are code-solved for Sony's 0.300 m sensor-plane minimum focus.       ║
 * ║ Tele close focus gives |m| = 0.194595x, consistent with Sony's rounded 0.2x.      ║
 * ║ D22 and BF are zoom-only. GR2 reverses direction in sensor-normalized zoom       ║
 * ║ motion between the wide/intermediate and tele states.                             ║
 * ║                                                                                    ║
 * ║ STOP                                                                              ║
 * ║ S16 is the patent aperture stop and moves with GR3. Its published diameter is     ║
 * ║ absent. The stop radius is derived from the design f-number at each zoom station; ║
 * ║ nominalFno=2.89 is the authoritative zoom-wide-open aperture target for           ║
 * ║ buildLens() stop/pupil geometry. Independent reconstruction gave wide/mid/tele    ║
 * ║ stop radii of 6.9714 / 8.1516 / 9.4947 mm.                                        ║
 * ║                                                                                    ║
 * ║ SEMI-DIAMETERS                                                                    ║
 * ║ The patent publishes no clear apertures. SDs were derived from the maximum of     ║
 * ║ infinity and reconstructed-close paraxial marginal+chief-ray envelopes at the     ║
 * ║ default 0.60 field fraction, then given approximately 3% clearance where the     ║
 * ║ current edge/rim/cross-gap geometry allowed. S27A is geometry-limited to 12.25   ║
 * ║ mm by the 2.45 mm S27A-S28 air gap and still contains the 0.60-field envelope.   ║
 * ║ The Fig. 2 optical section and Sony's 72 mm filter / 81 mm barrel were used only ║
 * ║ as reasonableness checks, not as scale-accurate aperture sources.                 ║
 * ║ Surfaces 1-5, 6A and 7 were raised to pass the traced chief ray to the patent's   ║
 * ║ Y = 14.40 mm image height (Figs. 3-5; the APS-C corner is 14.175 mm) at all       ║
 * ║ three zoom stations; S4 is scaled with S5 (2026-09-24 field-coverage audit).      ║
 * ║                                                                                    ║
 * ║ SOURCE CORRECTIONS / OMISSIONS                                                    ║
 * ║ - Paragraph 0099 says D6/D17/D24; Table 4 and the actual group boundaries give   ║
 * ║   D5/D15/D22. The Table 4 values are used.                                        ║
 * ║ - Paragraph 0093 repeats G15 for the final GR4 lens; Fig. 2 explicitly identifies ║
 * ║   the final lens as G16; Table 1's last biconvex surface pair is consistent.      ║
 * ║ - The unparameterized filter and sensor cover glass mentioned in paragraph 0094  ║
 * ║   are excluded. No defensible air-equivalent plate correction can be computed.   ║
 * ║ - Patent spectral data are d-line nd/vd only; no nC, nF, ng, or dPgF are invented.║
 * ║                                                                                    ║
 * ║ Manufacturer source:                                                             ║
 * ║ https://www.sony.com/electronics/support/lenses-a-mount-lenses/sal1650/specifications ║
 * ╚════════════════════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "sony-dt-16-50mm-f28-ssm",
  maker: "Sony",
  name: "SONY DT 16-50mm f/2.8 SSM",
  subtitle: "US 2012/0307129 A1 Example 1 — unscaled patent prescription matched to Sony SAL1650",

  catalog: {
    lensMounts: ["sony-a"],
    imageFormat: "aps-c",
    specs: [
      "16 ELEMENTS / 13 GROUPS",
      "PATENT f = 16.48-48.50 mm",
      "F/2.89 DESIGN (f/2.8 MARKETED)",
      "85.5°-33.0° PATENT FULL FIELD",
      "2 COMPOUND ASPHERES / 3 INFERRED ED ELEMENTS",
    ],
    elementCount: 16,
    groupCount: 13,
    focalLengthMm: { marketing: [16, 50], design: [16.48, 48.5] },
    fNumber: { marketing: 2.8, design: 2.89 },
  },

  source: {
    patentNumber: "US 2012/0307129 A1",
    example: { label: "Numerical Value Embodiment 1", id: "1" },
    patentYear: 2012,
    authors: ["Hideki Kai", "Makoto Kanai"],
    assignees: ["Sony Corporation"],
  },

  /* ── Optical media / elements ──
   * Named glasses are catalog equivalents selected from the stored d-line nd/vd pair; they do not assert a
   * production vendor melt. The two compound-asphere layers remain explicitly Unmatched.
   */
  elements: [
    {
      id: 1,
      name: "G1",
      label: "G1",
      type: "Negative Meniscus",
      nd: 1.84666,
      vd: 23.7,
      indexReference: "d",
      focalLengthMm: -122.94155,
      glass: "J-SF03 catalog equivalent (patent class 847237; production supplier unspecified)",
      role: "GR1 front negative component; cemented to G2.",
      diagramLabel: "G1",
      cemented: "D1",
    },
    {
      id: 2,
      name: "G2",
      label: "G2",
      type: "Biconvex Positive",
      nd: 1.8042,
      vd: 46.5,
      indexReference: "d",
      focalLengthMm: 102.08879,
      glass: "N-LASF44 (SCHOTT catalog equivalent; production supplier unspecified; patent class 804465)",
      role: "GR1 positive component cemented to G1.",
      diagramLabel: "G2",
      cemented: "D1",
    },
    {
      id: 3,
      name: "G3",
      label: "G3",
      type: "Positive Meniscus",
      nd: 1.8042,
      vd: 46.5,
      indexReference: "d",
      focalLengthMm: 97.85381,
      glass: "N-LASF44 (SCHOTT catalog equivalent; production supplier unspecified; patent class 804465)",
      role: "GR1 rear positive meniscus.",
      diagramLabel: "G3",
    },
    {
      id: 4,
      name: "G4r",
      label: "G4 compound layer",
      type: "Hybrid Asphere Layer",
      nd: 1.5342,
      vd: 41.7,
      indexReference: "d",
      focalLengthMm: -205.55725,
      glass: "Unmatched (compound-asphere layer; material unspecified by patent)",
      role: "Thin object-side compound-asphere optical layer on G4.",
      diagramLabel: "G4r",
      cemented: "H1",
    },
    {
      id: 5,
      name: "G4",
      label: "G4 substrate",
      type: "Negative Meniscus",
      nd: 1.91082,
      vd: 35.2,
      indexReference: "d",
      focalLengthMm: -21.52816,
      glass: "K-LaSFn23 (SUMITA catalog equivalent; production supplier unspecified; patent class 911352)",
      role: "GR2 negative-meniscus substrate carrying the front compound asphere.",
      diagramLabel: "G4",
      cemented: "H1",
    },
    {
      id: 6,
      name: "G5",
      label: "G5",
      type: "Biconcave Negative",
      nd: 1.883,
      vd: 40.8,
      indexReference: "d",
      focalLengthMm: -24.67788,
      glass: "S-LAH58 (OHARA catalog equivalent; production supplier unspecified; patent class 883408)",
      role: "GR2 biconcave negative element.",
      diagramLabel: "G5",
    },
    {
      id: 7,
      name: "G6",
      label: "G6",
      type: "Biconvex Positive",
      nd: 1.64769,
      vd: 33.8,
      indexReference: "d",
      focalLengthMm: 27.10242,
      glass: "E-FD2 (HOYA catalog equivalent; production supplier unspecified; patent class 648338)",
      role: "GR2 positive element.",
      diagramLabel: "G6",
    },
    {
      id: 8,
      name: "G7",
      label: "G7",
      type: "Biconcave Negative",
      nd: 1.7725,
      vd: 49.6,
      indexReference: "d",
      focalLengthMm: -18.78792,
      glass: "J-LASF016 (HIKARI catalog equivalent; production supplier unspecified; patent class 773496)",
      role: "GR2 negative component cemented to G8.",
      diagramLabel: "G7",
      cemented: "D2",
    },
    {
      id: 9,
      name: "G8",
      label: "G8",
      type: "Biconvex Positive",
      nd: 1.84666,
      vd: 23.8,
      indexReference: "d",
      focalLengthMm: 32.09372,
      glass: "J-SF03 (HIKARI catalog equivalent; production supplier unspecified; patent class 847238)",
      role: "GR2 positive component cemented to G7.",
      diagramLabel: "G8",
      cemented: "D2",
    },
    {
      id: 10,
      name: "G9",
      label: "G9",
      type: "Biconvex Positive",
      nd: 1.80611,
      vd: 40.7,
      indexReference: "d",
      focalLengthMm: 31.16461,
      glass: "NBFD13 (HOYA catalog equivalent; production supplier unspecified; patent class 806407)",
      role: "GR3 front positive element.",
      diagramLabel: "G9",
    },
    {
      id: 11,
      name: "G10",
      label: "G10",
      type: "Positive Meniscus",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      focalLengthMm: 70.91781,
      glass: "H-FK61 (CDGM catalog equivalent; production supplier unspecified; patent class 497816)",
      apd: "inferred",
      apdNote:
        "One of Sony's three production ED positions; the patent nd/vd row maps to an ED fluorophosphate class, but publishes no partial-dispersion value.",
      role: "GR3 positive meniscus.",
      diagramLabel: "G10",
    },
    {
      id: 12,
      name: "G11",
      label: "G11",
      type: "Biconcave Negative",
      nd: 1.83481,
      vd: 42.7,
      indexReference: "d",
      focalLengthMm: -24.45707,
      glass: "S-LAH55 (OHARA catalog equivalent; production supplier unspecified; patent class 835427)",
      role: "GR3 rear negative element.",
      diagramLabel: "G11",
    },
    {
      id: 13,
      name: "G12",
      label: "G12",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      focalLengthMm: 32.40868,
      glass: "H-FK61 (CDGM catalog equivalent; production supplier unspecified; patent class 497816)",
      apd: "inferred",
      apdNote:
        "One of Sony's three production ED positions; the patent nd/vd row maps to an ED fluorophosphate class, but publishes no partial-dispersion value.",
      role: "GR4 front positive element.",
      diagramLabel: "G12",
    },
    {
      id: 14,
      name: "G13",
      label: "G13 substrate",
      type: "Biconcave Negative",
      nd: 1.90366,
      vd: 31.3,
      indexReference: "d",
      focalLengthMm: -72.97715,
      glass: "N-LASF46B (SCHOTT catalog equivalent; production supplier unspecified; patent class 904313)",
      role: "GR4 negative substrate carrying the rear compound asphere.",
      diagramLabel: "G13",
      cemented: "H2",
    },
    {
      id: 15,
      name: "G13r",
      label: "G13 compound layer",
      type: "Hybrid Asphere Layer",
      nd: 1.5342,
      vd: 41.7,
      indexReference: "d",
      focalLengthMm: 228.60257,
      glass: "Unmatched (compound-asphere layer; material unspecified by patent)",
      role: "Thin image-side compound-asphere optical layer on G13.",
      diagramLabel: "G13r",
      cemented: "H2",
    },
    {
      id: 16,
      name: "G14",
      label: "G14",
      type: "Biconcave Negative",
      nd: 1.84666,
      vd: 23.8,
      indexReference: "d",
      focalLengthMm: -31.35274,
      glass: "J-SF03 (HIKARI catalog equivalent; production supplier unspecified; patent class 847238)",
      role: "GR4 negative component cemented to G15.",
      diagramLabel: "G14",
      cemented: "D3",
    },
    {
      id: 17,
      name: "G15",
      label: "G15",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      focalLengthMm: 45.48899,
      glass: "H-FK61 (CDGM catalog equivalent; production supplier unspecified; patent class 497816)",
      apd: "inferred",
      apdNote:
        "One of Sony's three production ED positions; the patent nd/vd row maps to an ED fluorophosphate class, but publishes no partial-dispersion value.",
      role: "GR4 positive component cemented to G14.",
      diagramLabel: "G15",
      cemented: "D3",
    },
    {
      id: 18,
      name: "G16",
      label: "G16",
      type: "Biconvex Positive",
      nd: 1.62004,
      vd: 36.3,
      indexReference: "d",
      focalLengthMm: 41.24211,
      glass: "E-F2 (HOYA catalog equivalent; production supplier unspecified; patent class 620363)",
      role: "GR4 final positive element.",
      diagramLabel: "G16",
    },
  ],

  /* ── Surface prescription: US 2012/0307129 A1 Table 1 ── */
  /* (moved from asph) ── Aspheres: patent Table 2, standard conic K convention ── */
  surfaces: [
    { label: "1", R: 546.11, d: 1.5, sd: 27.7, medium: 1 },
    { label: "2", R: 87.316, d: 6.5, sd: 25.7, medium: 2 },
    { label: "3", R: -1328.7, d: 0.15, sd: 25.0 },
    { label: "4", R: 46.384, d: 4.98, sd: 22.5, medium: 3 },
    { label: "5", R: 107.566, sd: 20.8 },
    {
      label: "6A",
      R: 94.01,
      d: 0.2,
      sd: 13.1,
      medium: 4,
      asphere: { K: 4.4, A4: 2.35559e-5, A6: -6.0351e-8, A8: 3.97207e-10, A10: -1.64571e-12, A12: 3.67325e-15, A14: 0 },
    },
    { label: "7", R: 50.611, d: 0.9, sd: 12.8, medium: 5 },
    { label: "8", R: 14.013, d: 7.27, sd: 9.9 },
    { label: "9", R: -37.64, d: 1.0, sd: 8.2, medium: 6 },
    { label: "10", R: 52.394, d: 0.3, sd: 8.3 },
    { label: "11", R: 34.2, d: 4.5, sd: 8.4, medium: 7 },
    { label: "12", R: -34.2, d: 2.19, sd: 8.8 },
    { label: "13", R: -16.454, d: 0.9, sd: 8.8, medium: 8 },
    { label: "14", R: 126.01, d: 3.1, sd: 9.0, medium: 9 },
    { label: "15", R: -34.252, sd: 9.7 },
    { label: "STO", R: "flat", d: 1.3 },
    { label: "17", R: 42.385, d: 4.29, sd: 10.5, medium: 10 },
    { label: "18", R: -58.895, d: 0.2, sd: 11.1 },
    { label: "19", R: 32.06, d: 3.62, sd: 11.1, medium: 11 },
    { label: "20", R: 341.362, d: 2.49, sd: 11.0 },
    { label: "21", R: -38.864, d: 1.0, sd: 11.0, medium: 12 },
    { label: "22", R: 43.518, sd: 11.1 },
    { label: "23", R: 26.197, d: 7.0, sd: 11.5, medium: 13 },
    { label: "24", R: -38.11, d: 0.5, sd: 12.4 },
    { label: "25", R: -379.68, d: 2.0, sd: 12.5, medium: 14 },
    { label: "26", R: 80.008, d: 0.3, sd: 12.5, medium: 15 },
    {
      label: "27A",
      R: 231.713,
      d: 2.45,
      sd: 12.25,
      asphere: { K: 0, A4: 3.58853e-5, A6: 1.32515e-8, A8: 1.07342e-10, A10: -1.35072e-13, A12: 0, A14: 0 },
    },
    { label: "28", R: -79.73, d: 0.9, sd: 12.9, medium: 16 },
    { label: "29", R: 40.0, d: 5.02, sd: 13.1, medium: 17 },
    { label: "30", R: -49.83, d: 0.2, sd: 14.5 },
    { label: "31", R: 122.57, d: 4.75, sd: 14.5, medium: 18 },
    { label: "32", R: -31.834, sd: 15.1 },
  ],

  zoom: {
    /* (moved from zoomPositions) ── Zoom / focus variable spacings ── */
    stations: [
      { focalLengthMm: 16.48, published: true, label: "Wide" },
      { focalLengthMm: 28.28, published: true },
      { focalLengthMm: 48.5, published: true, label: "Tele" },
    ],
  },
  sensorStack: {
    source: "airEquivalent",
    note: "The source describes the filter and cover glass in paragraph 0094 without a separate layer in the modeled table. The last gap represents the path to the image in air.",
  },

  focus: {
    closeFocusM: 0.3,
    description:
      "CONSTRAINED_RECONSTRUCTION: the patent publishes GR2-only close-range focusing but no close-focus spacing " +
      "table. " +
      "At each zoom position, only GR2 translates; D5 + D15 is conserved, GR1/GR3/GR4/STO/IMG stay fixed, and the " +
      "close pairs are code-solved for a 0.300 m sensor-plane object distance. Tele |m| = 0.194595x; these rows " +
      "are not " +
      "patent-published focus data.",
  },

  gaps: {
    "5": {
      label: "D5",
      values: [
        [2.43, 0.9811863735174566],
        [14.09, 12.062067209511502],
        [25.76, 22.688735588749136],
      ],
    },
    "15": {
      label: "D15",
      values: [
        [13.35, 14.798813626482543],
        [6.08, 8.107932790488498],
        [1.1, 4.171264411250865],
      ],
    },
    "22": {
      label: "D22",
      values: [
        [7.54, 7.54],
        [3.11, 3.11],
        [1.0, 1.0],
      ],
    },
    "32": {
      label: "BF",
      values: [
        [37.34, 37.34],
        [47.98, 47.98],
        [59.87, 59.87],
      ],
    },
  },

  aperture: { nominalFNumber: 2.89, fStops: [2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 7 },

  groups: [
    { text: "GR1 (+)", fromSurface: "1", toSurface: "5" },
    { text: "GR2 (-)", fromSurface: "6A", toSurface: "15" },
    { text: "GR3 (+)", fromSurface: "17", toSurface: "22" },
    { text: "GR4 (+)", fromSurface: "23", toSurface: "32" },
  ],
  doublets: [
    { text: "D1", fromSurface: "1", toSurface: "3" },
    { text: "H1", fromSurface: "6A", toSurface: "8" },
    { text: "D2", fromSurface: "13", toSurface: "15" },
    { text: "H2", fromSurface: "25", toSurface: "27A" },
    { text: "D3", fromSurface: "28", toSurface: "30" },
  ],

  layout: { yScFill: 0.36 },
} satisfies LensDataV2Input;

export default LENS_DATA;
