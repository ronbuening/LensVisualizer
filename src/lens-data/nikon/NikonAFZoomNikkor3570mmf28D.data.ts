import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Nikon AF Zoom-Nikkor 35-70mm f/2.8D
 *
 * Data source: US 6,320,698 B1, Example 3 / Table 3 (Kenzaburo Suzuki, Nikon).
 * Four-group negative-positive-negative-positive standard zoom with the third group
 * specified as the vibration-reduction group in the patent. The production lens
 * does not implement VR; this file transcribes the patent optical prescription.
 *
 * 15 elements / 12 air-spaced groups, all spherical surfaces.
 * Zoom variable gaps: d8, d16, d21, and BF. The patent provides no close-focus
 * prescription, so the close-focus entries intentionally repeat the infinity values.
 *
 * Aperture stop and flare stop: Table 3 gives only the total d16 and d21 air gaps,
 * while Fig. 7 shows S between G2/G3 and FS between G3/G4. The stop and flare stop
 * are inserted as zero-power flat surfaces for rendering and layout: d16 is split
 * as 4.07243 + 1.50000 at wide, and d21 as 15.75710 + 2.00000 at wide. The stop
 * radius is derived from the design f-number at each zoom station; the patent FNO
 * values do not establish a fixed iris diameter across the zoom range.
 *
 * Semi-diameters are not tabulated in the patent. They were estimated from the
 * paraxial marginal/chief-ray envelope and then constrained by edge thickness,
 * element semi-diameter ratio, sd/|R|, and signed cross-gap sag intrusion checks.
 */

// Source Table 3 d-line n(D)/ν and g-line n(G) (435.8 nm) are retained.
// Current catalog resolution does not override a compatible curve with an ng-only
// anchor; these genuine source indices are retained without inventing C/F or θ.
// Catalog glass names below are qualified current spectral proxies.
const LENS_DATA = {
  schema: 2,
  key: "nikon-af-zoom-nikkor-35-70mm-f28d",
  maker: "Nikon",
  name: "NIKON AF ZOOM-NIKKOR 35-70mm f/2.8 D",
  subtitle: "US 6,320,698 B1 Example 3 - Nikon / Suzuki",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "15 elements / 12 groups",
      "35-70mm f/2.8",
      "Patent EFL 36.0-68.5 mm",
      "Patent FNO 2.85-2.86",
      "All-spherical",
      "Nikon F / 135 full-frame",
    ],
    elementCount: 15,
    groupCount: 12,
    focalLengthMm: { marketing: [35, 70], design: [36.0148, 68.4968] },
    fNumber: { marketing: 2.8, design: 2.85 },
  },

  source: {
    patentNumber: "US 6,320,698 B1",
    example: { label: "Embodiment 3", id: "3" },
    patentYear: 2001,
    authors: ["Kenzaburo Suzuki"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.80458,
      vd: 25.5,
      focalLengthMm: 295.6,
      glass: "Dense flint (805255; S-TIH6/J-SF6 class)",
      apd: false,
      role: "Weak positive front meniscus that moderates the negative front group power.",
      ng: 1.84634,
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 1.67025,
      vd: 57.53,
      focalLengthMm: -71.6,
      glass: "S-LAL52 (OHARA catalog equivalent for patent 670575 coordinate; production supplier unspecified)",
      apd: false,
      role: "Strong negative meniscus and principal diverging component of G1.",
      ng: 1.68466,
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.67025,
      vd: 57.53,
      focalLengthMm: -60.5,
      glass: "S-LAL52 (OHARA catalog equivalent for patent 670575 coordinate; production supplier unspecified)",
      apd: false,
      role: "Second negative component of G1, sharing the L2 glass family.",
      ng: 1.68466,
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.86074,
      vd: 23.01,
      focalLengthMm: 131.6,
      glass: "J-SFH2 catalog-coordinate proxy (HIKARI; supplier unspecified)",
      apd: false,
      role: "High-index dense-flint rear corrector for G1.",
      ng: 1.91065,
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Negative Meniscus",
      nd: 1.86074,
      vd: 23.01,
      focalLengthMm: -85.2,
      glass: "J-SFH2 catalog-coordinate proxy (HIKARI; supplier unspecified)",
      apd: false,
      role: "Front negative component of the G2 cemented triplet.",
      cemented: "T1",
      ng: 1.91065,
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.41,
      focalLengthMm: 41.4,
      glass: "N-FK5 catalog-coordinate proxy (SCHOTT; supplier unspecified)",
      apd: false,
      role: "Low-dispersion positive core of the G2 cemented triplet.",
      cemented: "T1",
      ng: 1.49596,
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.80458,
      vd: 25.5,
      focalLengthMm: -233.9,
      glass: "Dense flint (805255; S-TIH6/J-SF6 class)",
      apd: false,
      role: "Rear flint component of the G2 cemented triplet.",
      cemented: "T1",
      ng: 1.84634,
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.48749,
      vd: 70.41,
      focalLengthMm: 68.2,
      glass: "N-FK5 catalog-coordinate proxy (SCHOTT; supplier unspecified)",
      apd: false,
      role: "Standalone low-dispersion positive variator element.",
      ng: 1.49596,
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Positive Meniscus",
      nd: 1.51835,
      vd: 60.23,
      focalLengthMm: 126.7,
      glass: "BALK3 (SUMITA catalog equivalent for patent coordinate; production supplier unspecified)",
      apd: false,
      role: "Weak positive meniscus closing G2.",
      ng: 1.52897,
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Positive Meniscus",
      nd: 1.86074,
      vd: 23.01,
      focalLengthMm: 77.6,
      glass: "J-SFH2 catalog-coordinate proxy (HIKARI; supplier unspecified)",
      apd: false,
      role: "Positive front element of the G3 cemented doublet.",
      cemented: "D1",
      ng: 1.91065,
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Biconcave Negative",
      nd: 1.5186,
      vd: 69.98,
      focalLengthMm: -59.6,
      glass: "J-PKH1 catalog-coordinate proxy (HIKARI; supplier unspecified)",
      apd: false,
      role: "High-Abbe negative element inside the G3 cemented doublet.",
      cemented: "D1",
      ng: 1.52766,
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Biconcave Negative",
      nd: 1.5186,
      vd: 69.98,
      focalLengthMm: -57.0,
      glass: "J-PKH1 catalog-coordinate proxy (HIKARI; supplier unspecified)",
      apd: false,
      role: "Strongest negative component of the vibration-reduction group.",
      ng: 1.52766,
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Positive Meniscus",
      nd: 1.58913,
      vd: 61.09,
      focalLengthMm: 85.5,
      glass: "S-BAL35 catalog-coordinate proxy (OHARA; supplier unspecified)",
      apd: false,
      role: "Positive relay meniscus following G3.",
      ng: 1.60102,
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.62041,
      vd: 60.14,
      focalLengthMm: 49.5,
      glass: "J-SK16 / N-SK16 class",
      apd: false,
      role: "Main positive element of the rear relay group.",
      ng: 1.63314,
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Negative Meniscus",
      nd: 1.80458,
      vd: 25.5,
      focalLengthMm: -53.3,
      glass: "Dense flint (805255; S-TIH6/J-SF6 class)",
      apd: false,
      role: "Final dense-flint negative field-correcting meniscus.",
      ng: 1.84634,
    },
  ],

  surfaces: [
    { label: "1", R: 149.4295, d: 3.0, sd: 30.0, medium: 1 },
    { label: "2", R: 398.3922, d: 0.2, sd: 29.0 },
    { label: "3", R: 214.5071, d: 2.1, sd: 25.2, medium: 2 },
    { label: "4", R: 39.0567, d: 7.7, sd: 22.2, rimExtensionSd: 25.2 },
    { label: "5", R: -720.3689, d: 2.0, sd: 21.5, medium: 3 },
    { label: "6", R: 42.9937, d: 3.1, sd: 23.8 },
    { label: "7", R: 42.4532, d: 3.5, sd: 24.5, medium: 4 },
    { label: "8", R: 65.3028, sd: 24.5 },
    { label: "9", R: 44.0854, d: 1.4, sd: 20.8, medium: 5 },
    { label: "10", R: 27.129, d: 9.0, sd: 17.3, medium: 6 },
    { label: "11", R: -70.466, d: 1.4, sd: 17.3, medium: 7 },
    { label: "12", R: -113.6333, d: 0.1, sd: 17.2 },
    { label: "13", R: 56.671, d: 5.8, sd: 18.3, medium: 8 },
    { label: "14", R: -77.8313, d: 0.1, sd: 18.3 },
    { label: "15", R: 34.8137, d: 3.6, sd: 19.0, medium: 9 },
    { label: "16", R: 71.4894, sd: 18.5 },
    { label: "STO", R: "flat", d: 1.5 },
    { label: "17", R: -60.8388, d: 2.4, sd: 12.8, medium: 10 },
    { label: "18", R: -32.421, d: 1.1, sd: 12.8, medium: 11 },
    { label: "19", R: 680.4752, d: 1.3, sd: 12.3 },
    { label: "20", R: -111.6932, d: 1.4, sd: 12.3, medium: 12 },
    { label: "21", R: 40.4027, sd: 12.3 },
    { label: "FS", R: "flat", d: 2.0, sd: 13.5 },
    { label: "22", R: -64.1884, d: 5.0, sd: 18.4, medium: 13 },
    { label: "23", R: -29.0449, d: 0.1, sd: 18.4 },
    { label: "24", R: 56.9417, d: 5.0, sd: 16.6, medium: 14 },
    { label: "25", R: -64.3742, d: 2.3, sd: 16.6 },
    { label: "26", R: -32.8044, d: 1.4, sd: 15.5, medium: 15 },
    { label: "27", R: -142.6489, sd: 15.5 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 36, published: true, label: "Wide" },
      { focalLengthMm: 68.5, published: true, label: "Tele" },
    ],
    step: 0.004,
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.009 mm of paraxial focus across the modeled zoom stations.",
  },

  focus: {
    closeFocusM: 0.28,
    description:
      "Patent Table 3 gives infinity zoom spacings only; production close focus is 0.6 m normally and 0.28 m in macro mode at 35 mm, but no close-focus optical spacing is published.",
  },

  gaps: {
    "8": {
      label: "d8 / G1-G2",
      values: [
        [35.90188, 35.90188],
        [2.80378, 2.80378],
      ],
    },
    "16": {
      label: "d16 / G2-STO",
      values: [
        [4.07243, 4.07243],
        [14.93503, 14.93503],
      ],
    },
    "21": {
      label: "d21 / G3-FS",
      values: [
        [15.7571, 15.7571],
        [4.7945, 4.7945],
      ],
    },
    "27": {
      label: "BF",
      values: [
        [37.8905, 37.8905],
        [48.7527, 48.7527],
      ],
    },
  },

  aperture: { nominalFNumber: 2.85, fStops: [2.85, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "8" },
    { text: "G2", fromSurface: "9", toSurface: "16" },
    { text: "G3 / VR", fromSurface: "17", toSurface: "21" },
    { text: "G4", fromSurface: "22", toSurface: "27" },
  ],
  doublets: [
    { text: "L5-L7", fromSurface: "9", toSurface: "12" },
    { text: "L10-L11", fromSurface: "17", toSurface: "19" },
  ],

  layout: { scFill: 0.62, yScFill: 0.64 },
} satisfies LensDataV2Input;

export default LENS_DATA;
