import type { LensDataV2Input } from "../../types/lensDataV2.js";

// NIKON AI ZOOM-NIKKOR 25-50mm f/4
// Source: US 4,189,212, Example 8 (Nippon Kogaku K.K., Mizutani/Nakamura).
// The Example 8 table prints r11 as +219.5, but Claim 20 repeats the same prescription with r11 = -219.5.
// Paraxial verification confirms that the negative sign is required: +219.5 gives a wide EFL of ~57.55 mm;
// -219.5 gives 25.499 mm, matching the patent's 25.50 mm value.
//
// Patent d8 is the variable separation from r8 to r9. The data model inserts STO in this gap, just ahead of
// the converging group, so surface 8 stores d8 - 0.1 mm and STO.d stores the remaining 0.1 mm. Nikon's
// design note describes a zoom-cammed aperture that moves with the second group and changes diameter to
// preserve f/4. The stop radius is derived from the design f-number, the production constant f/4, at each
// zoom station (8.356 / 9.616 / 11.479 mm). At the tele station r8's rim sags past the stop plane; the trace steps
// back to the stop there, and the beam traces about f/4.08, limited by the rim of surface 17.
//
// Semi-diameters: the patent does not publish per-surface clear apertures. Values are visualization estimates
// from marginal/chief ray envelopes, reduced where needed for positive edge thickness, sane adjacent-surface
// proportions, and renderer-safe cross-gap sag clearance.

const LENS_DATA = {
  schema: 2,
  key: "nikon-ai-zoom-nikkor-25-50mm-f4",
  maker: "Nikon",
  name: "NIKON AI ZOOM-NIKKOR 25-50mm f/4",
  subtitle: "US 4,189,212 Example 8 — Nippon Kogaku wide-angle zoom",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "25-50 mm f/4",
      "11 elements / 10 groups",
      "Two-group negative-positive wide-angle zoom",
      "All-spherical prescription",
      "Nikon F mount / 135 full-frame",
    ],
    elementCount: 11,
    groupCount: 10,
    focalLengthMm: { marketing: [25, 50], design: [25.4988, 48.8007] },
    fNumber: { marketing: 4, design: 4 },
  },

  source: {
    patentNumber: "US 4,189,212",
    example: { label: "Example 8", id: "8" },
    patentYear: 1980,
    authors: ["Norio Mizutani", "Soichi Nakamura"],
    assignees: ["Nippon Kogaku K.K."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.77279,
      vd: 49.4,
      focalLengthMm: -73.069,
      glass: "M-TAF1 (Hoya catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "High-index negative front meniscus; reduces oblique-ray deviation and front-group diameter.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.60342,
      vd: 38.0,
      focalLengthMm: 130.696,
      glass: "S-TIM5 (Ohara catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Low-Abbe positive member paired with L3 through a converging air chamber.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.80279,
      vd: 46.8,
      focalLengthMm: -40.874,
      glass: "S-LAH65V (Ohara catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Strongest negative element in the diverging group; controls wide-end distortion with the L2-L3 air lens.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.80518,
      vd: 25.5,
      focalLengthMm: 152.352,
      glass: "S-TIH6 (Ohara catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Dense-flint positive meniscus completing the diverging group and assisting field-curvature correction.",
    },
    {
      id: 5,
      name: "L5a",
      label: "Element 5a",
      type: "Biconvex Positive",
      nd: 1.53172,
      vd: 48.9,
      focalLengthMm: 64.997,
      glass: "S-TIL6 (Ohara catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Positive front element of the cemented L5 doublet.",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L5b",
      label: "Element 5b",
      type: "Negative Meniscus",
      nd: 1.80518,
      vd: 25.5,
      focalLengthMm: -178.697,
      glass: "S-TIH6 (Ohara catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Dense-flint rear element of the cemented L5 doublet; axial color and long-end spherical-color correction.",
      cemented: "D1",
    },
    {
      id: 7,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.50137,
      vd: 56.5,
      focalLengthMm: 74.333,
      glass: "K10 (Schott catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Low-index positive member in the Sonnar-type converging group.",
    },
    {
      id: 8,
      name: "L7",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.50137,
      vd: 56.5,
      focalLengthMm: 58.822,
      glass: "K10 (Schott catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Main positive relay member ahead of the high-index negative L8.",
    },
    {
      id: 9,
      name: "L8",
      label: "Element 8",
      type: "Negative Meniscus",
      nd: 1.79504,
      vd: 28.4,
      focalLengthMm: -20.877,
      glass: "LAF9 (Schott catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "High-index negative element for Petzval and spherical-aberration balance in the rear group.",
    },
    {
      id: 10,
      name: "L9a",
      label: "Element 9a",
      type: "Biconvex Positive",
      nd: 1.4645,
      vd: 65.8,
      focalLengthMm: 94.823,
      glass: "FC3 (Hoya catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Forward half of the split rear positive member used by the Type II converging group.",
    },
    {
      id: 11,
      name: "L9b",
      label: "Element 9b",
      type: "Biconvex Positive",
      nd: 1.50137,
      vd: 56.5,
      focalLengthMm: 88.042,
      glass: "K10 (Schott catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      role: "Rear positive field and distortion-control member.",
    },
  ],

  surfaces: [
    { label: "1", R: 80.0, d: 3.5, sd: 27.5, medium: 1 },
    { label: "2", R: 32.471, d: 10.0, sd: 22.0, rimExtensionSd: 27.5 },
    { label: "3", R: -630.0, d: 5.0, sd: 22.0, medium: 2 },
    { label: "4", R: -70.3, d: 0.1, sd: 21.0 },
    { label: "5", R: -217.401, d: 3.3, sd: 21.5, medium: 3 },
    { label: "6", R: 38.907, d: 18.9, sd: 21.5, rimCutDepthMm: 4.8 },
    { label: "7", R: 57.924, d: 3.6, sd: 19.0, medium: 4 },
    { label: "8", R: 106.702, sd: 18.2 },
    { label: "STO", R: "flat", d: 0.1 },
    { label: "9", R: 56.8, d: 2.9, sd: 11.8, medium: 5 },
    { label: "10", R: -86.7, d: 1.2, sd: 12.4, medium: 6 },
    { label: "11", R: -219.5, d: 0.1, sd: 12.4 },
    { label: "12", R: 31.648, d: 4.0, sd: 12.4, medium: 7 },
    { label: "13", R: 201.0, d: 0.1, sd: 12.6 },
    { label: "14", R: 21.636, d: 6.8, sd: 12.6, medium: 8 },
    { label: "15", R: 72.7, d: 3.8, sd: 11.8 },
    { label: "16", R: -2100.0, d: 2.4, sd: 9.5, medium: 9 },
    { label: "17", R: 16.739, d: 1.9, sd: 7.6 },
    { label: "18", R: 185.0, d: 3.8, sd: 11.8, medium: 10 },
    { label: "19", R: -57.432, d: 0.1, sd: 13.0 },
    { label: "20", R: 174.5, d: 2.3, sd: 13.0, medium: 11 },
    { label: "21", R: -58.829, sd: 13.0 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.007 mm of paraxial focus across the modeled zoom stations.",
  },

  zoom: { stations: [{ focalLengthMm: 25.5, published: true }, { focalLengthMm: 35.15, published: true }, { focalLengthMm: 48.805, published: true }], step: 0.004 },

  focus: {
    closeFocusM: 0.6,
    description:
      "Unit-focus manual helicoid. Close-focus back-focus values are approximated from the published 0.6 m minimum focus distance because the patent publishes only infinity-focus spacings.",
  },

  gaps: {
    "8": {
      label: "ZG",
      values: [
        [35.312, 35.312],
        [15.242, 15.242],
        [0.403, 0.403],
      ],
    },
    "21": {
      label: "BF",
      values: [
        [39.612, 40.989414],
        [48.348, 50.970114],
        [60.709, 65.93652],
      ],
    },
  },

  aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  groups: [
    { text: "G1 diverging", fromSurface: "1", toSurface: "8" },
    { text: "G2 converging", fromSurface: "9", toSurface: "21" },
  ],
  doublets: [{ text: "D1", fromSurface: "9", toSurface: "11" }],

  layout: { scFill: 0.68, yScFill: 0.42 },
} satisfies LensDataV2Input;

export default LENS_DATA;
