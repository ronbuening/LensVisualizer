import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Sigma 14-24mm F2.8 DG HSM | Art
 * Data source: JP 2018-189733 A, Numerical Example 1 (Sigma / Ryo Shioda).
 *
 * Patent design: 14.50-23.15 mm, F2.93, 21.63 mm image height.
 * Production identification: Sigma 14-24mm F2.8 DG HSM | Art, DSLR full-frame variants.
 * Prescription: 17 glass elements, 11 air-separated groups, 5 aspherical surfaces on 3 elements.
 * Focus: inner focus by G2 toward the image side. Example 1 publishes zoom-position infinity
 * spacings only; close-focus G2 travel is not numerically tabulated, so this file models zoom
 * movement only and records the official 0.26 m close-focus specification as metadata.
 *
 * NOTE ON APERTURE:
 *   The patent lists F2.93 at all three zoom positions but does not tabulate the physical
 *   stop diameter. The stop radius is derived from the design f-number F2.93 at each zoom
 *   station with the Example 1 prescription. nominalFno carries that F2.93 and sizes the
 *   wide-open iris (traced radii 8.63 / 9.43 / 10.69 mm); apertureMarketing records the
 *   marketed F2.8.
 *
 * NOTE ON ASPHERES:
 *   Patent surfaces 5 and 6 contain odd polynomial terms A3, A5, A7, ... A15. The viewer's
 *   asphere model supports those terms directly, so surfaces 5A and 6A store the exact patent
 *   odd/even A3-A16 coefficients.
 *   Surfaces 1A, 28A, and 29A retain the patent even-order coefficients directly.
 *
 * Fresh F-mount source review 2026-10-30: S2/4/6A preserve caps with opaque lands;
 * S17/27 have beam-adjusted inferred cuts. C5 spans its source-supported 12.5 mm
 * outer rim at 25/26/27. All original nd/vd/θgF values and optical controls stay.
 * Catalog names are compatible spectral proxies, not production supplier/melt identities.
 *
 * NOTE ON SEMI-DIAMETERS:
 *   The patent does not publish clear apertures. Semi-diameters were estimated from paraxial
 *   marginal/chief-ray envelopes and then constrained for renderer-safe edge thickness,
 *   sd/|R|, surface slope, and cross-gap sag intrusion. They are not manufacturer mechanical
 *   clear-aperture specifications; the physical front element remains Sigma's published
 *   large molded asphere. Surfaces 1A-11 (G1) were raised to pass the traced wide-end chief
 *   ray to the patent's Y = 21.63 mm corner (2026-09-24 field-coverage audit); surfaces 2
 *   and 4 sit just under the 64.2° rim-slope limit.
 */

const LENS_DATA = {
  schema: 2,
  key: "sigma-14-24mm-f28-dg-hsm-art",
  maker: "Sigma",
  name: "SIGMA 14-24mm f/2.8 DG HSM | Art",
  subtitle: "JP 2018-189733 A Example 1 — Sigma / Ryo Shioda",

  catalog: {
    lensMounts: ["sigma-sa", "canon-ef", "nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "17 elements / 11 groups",
      "14.50-23.15 mm design",
      "F2.93 design / F2.8 marketed",
      "21.63 mm image height",
      "5 aspherical surfaces / 3 aspherical elements",
    ],
    elementCount: 17,
    groupCount: 11,
    focalLengthMm: { marketing: [14, 24], design: [14.50005, 23.15006] },
    fNumber: { marketing: 2.8, design: 2.93 },
  },

  source: {
    patentNumber: "JP 2018-189733 A",
    example: { label: "Numerical Example 1", id: "1" },
    patentYear: 2018,
    authors: ["Ryo Shioda"],
    assignees: ["Sigma Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus (1x Asph)",
      nd: 1.6935,
      vd: 53.18,
      focalLengthMm: -65.1,
      glass: "L-LAL13 (OHARA, low-Tg molded asphere glass)",
      apd: false,
      role: "Large molded entrance asphere; primary distortion correction in the negative front group.",
      dPgF: -0.006151,
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus",
      nd: 2.001,
      vd: 29.13,
      focalLengthMm: -61.8,
      glass: "TAFD55-W / TAFD55 (HOYA, 001/291 high-index flint)",
      apd: false,
      role: "LS1 high-index negative meniscus required by condition (1).",
      dPgF: 0.004597,
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus (2x Asph)",
      nd: 1.58913,
      vd: 61.25,
      focalLengthMm: -100.9,
      glass: "M-BACD5N (HOYA, 589613 moldable barium crown)",
      apd: false,
      role: "Carrier of SA2 and its rear companion asphere; mid-field distortion and astigmatism shaping.",
      dPgF: -0.003478,
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.55032,
      vd: 75.5,
      focalLengthMm: -182.3,
      glass: "FCD705 (HOYA, 550/755 low-dispersion glass)",
      apd: "patent",
      apdNote: "SLD candidate; patent theta_gF = 0.5400; project dPgF = +0.023191",
      role: "Weak low-dispersion negative meniscus contributing to the G1 anomalous-dispersion average.",
      dPgF: 0.023191,
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.437,
      vd: 95.1,
      focalLengthMm: -56.6,
      glass: "FCD100 (HOYA) / S-FPL53-class fluorophosphate",
      apd: "patent",
      apdNote: "FLD fluorophosphate; patent theta_gF = 0.5334; project dPgF = +0.049558",
      role: "FLD-class negative member of the G1 cemented doublet.",
      cemented: "C1",
      dPgF: 0.049558,
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.90043,
      vd: 37.37,
      focalLengthMm: 38.8,
      glass: "TAFD37A (HOYA, 900/374 high-index lanthanum flint class)",
      apd: false,
      role: "LS2 positive member of the G1 cemented doublet; high-index correction of residual distortion/color.",
      cemented: "C1",
      dPgF: -0.003744,
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.92286,
      vd: 20.88,
      focalLengthMm: -38.2,
      glass: "N-SF66 (SCHOTT) / E-FDS1-W (HOYA) class, 923/209",
      apd: "inferred",
      apdNote: "Source θgF = 0.6388 is retained (engine dPgF +0.03012). L7 is outside the source anomaly-condition groups; its positive-APD class flag is inferred, not an individual patent anomalous-material identification.",
      role: "High-dispersion flint member of the first G2 cemented doublet.",
      cemented: "C2",
      dPgF: 0.03012,
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Positive Meniscus",
      nd: 1.72047,
      vd: 34.71,
      focalLengthMm: 33.9,
      glass: "N-KZFS8 (Schott, 720347)",
      apd: false,
      role: "Positive partner completing the first G2 achromat.",
      cemented: "C2",
      dPgF: -0.002018,
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.85478,
      vd: 24.8,
      focalLengthMm: 22.8,
      glass: "S-NBH56 (OHARA, 855248)",
      apd: false,
      role: "Main positive power in G2.",
      cemented: "C3",
      dPgF: 0.010114,
    },
    {
      id: 10,
      name: "L10",
      label: "Element 10",
      type: "Biconcave Negative",
      nd: 1.87071,
      vd: 40.73,
      focalLengthMm: -28.4,
      glass: "TAFD32 (HOYA) / high-index lanthanum class, 871/407",
      apd: false,
      role: "Negative partner completing the second G2 cemented achromat.",
      cemented: "C3",
      dPgF: -0.007092,
    },
    {
      id: 11,
      name: "L11",
      label: "Element 11",
      type: "Negative Meniscus",
      nd: 1.83481,
      vd: 42.72,
      focalLengthMm: -43.1,
      glass: "TAFD5G (HOYA) / S-LAH55V-class equivalent",
      apd: false,
      role: "Leading negative member of the post-stop cemented triplet.",
      cemented: "C4",
      dPgF: -0.007145,
    },
    {
      id: 12,
      name: "L12",
      label: "Element 12",
      type: "Biconvex Positive",
      nd: 1.437,
      vd: 95.1,
      focalLengthMm: 27.3,
      glass: "FCD100 (HOYA) / S-FPL53-class fluorophosphate",
      apd: "patent",
      apdNote: "FLD fluorophosphate; patent theta_gF = 0.5334; project dPgF = +0.049558",
      role: "FLD-class central positive member of the post-stop triplet.",
      cemented: "C4",
      dPgF: 0.049558,
    },
    {
      id: 13,
      name: "L13",
      label: "Element 13",
      type: "Negative Meniscus",
      nd: 1.883,
      vd: 40.8,
      focalLengthMm: -44.1,
      glass: "TAFD30 (HOYA) / S-LAH58-class equivalent",
      apd: false,
      role: "Rear negative member of the post-stop triplet.",
      cemented: "C4",
      dPgF: -0.009774,
    },
    {
      id: 14,
      name: "L14",
      label: "Element 14",
      type: "Biconvex Positive",
      nd: 1.437,
      vd: 95.1,
      focalLengthMm: 40.3,
      glass: "FCD100 (HOYA) / S-FPL53-class fluorophosphate",
      apd: "patent",
      apdNote: "FLD fluorophosphate; patent theta_gF = 0.5334; project dPgF = +0.049558",
      role: "Second post-stop FLD-class positive element for axial secondary-spectrum correction.",
      dPgF: 0.049558,
    },
    {
      id: 15,
      name: "L15",
      label: "Element 15",
      type: "Negative Meniscus",
      nd: 1.883,
      vd: 40.8,
      focalLengthMm: -41.3,
      glass: "TAFD30 (HOYA) / S-LAH58-class equivalent",
      apd: false,
      role: "High-index negative member of the rear cemented doublet.",
      cemented: "C5",
      dPgF: -0.009774,
    },
    {
      id: 16,
      name: "L16",
      label: "Element 16",
      type: "Positive Meniscus",
      nd: 1.497,
      vd: 81.61,
      focalLengthMm: 55.9,
      glass: "FCD1 (HOYA) / N-PK52A (SCHOTT) / S-FPL51-equivalent",
      apd: "patent",
      apdNote: "SLD candidate; patent theta_gF = 0.5388; project dPgF = +0.032268",
      role: "Low-dispersion positive partner in the rear cemented doublet.",
      cemented: "C5",
      dPgF: 0.032268,
    },
    {
      id: 17,
      name: "L17",
      label: "Element 17",
      type: "Positive Meniscus (2x Asph)",
      nd: 1.55332,
      vd: 71.68,
      focalLengthMm: 131.8,
      glass: "M-FCD500 (HOYA, 553717)",
      apd: "patent",
      apdNote: "Moldable SLD-class glass; patent theta_gF = 0.5402; project dPgF = +0.016966",
      role: "Rearmost double-aspheric field-finishing element.",
      dPgF: 0.016966,
    },
  ],

  surfaces: [
    {
      label: "1A",
      R: 103.2579,
      d: 3.9,
      sd: 37.3,
      medium: 1,
      asphere: { K: 0, A4: 6.55174e-6, A6: -5.9525e-9, A8: 5.79271e-12, A10: -2.8862e-15, A12: 6.61914e-19 },
    },
    { label: "2", R: 30.9115, d: 8.0372, sd: 27.8, rimExtensionSd: 37.3 },
    { label: "3", R: 40.7164, d: 2.75, sd: 27.2, medium: 2 },
    { label: "4", R: 23.7204, d: 9.2439, sd: 21.3, rimExtensionSd: 27.2 },
    {
      label: "5A",
      R: 55.7625,
      d: 2.05,
      sd: 21.0,
      medium: 3,
      asphere: {
        K: 0,
        A4: -3.68159e-5,
        A6: -6.73333e-7,
        A8: -6.28671e-9,
        A10: 1.65903e-11,
        A12: 8.8693e-15,
        A14: -9.32433e-19,
        A16: -5.26081e-21,
        A3: 1.93222e-4,
        A5: 5.25855e-6,
        A7: 9.17837e-8,
        A9: 3.30188e-11,
        A11: -7.27135e-13,
        A13: -2.15003e-17,
        A15: 2.26985e-19,
      },
    },
    {
      label: "6A",
      R: 28.3734,
      d: 6.7015,
      sd: 18.7,
      rimExtensionSd: 21.0,
      asphere: {
        K: 0,
        A4: -2.79917e-5,
        A6: -2.89294e-7,
        A8: -4.95413e-9,
        A10: 1.90161e-11,
        A12: 1.29484e-14,
        A14: -2.64408e-18,
        A16: 1.09024e-20,
        A3: 1.94996e-4,
        A5: 3.65169e-6,
        A7: 5.54599e-8,
        A9: 4.32334e-12,
        A11: -8.8954e-13,
        A13: 5.98468e-17,
        A15: -2.71372e-19,
      },
    },
    { label: "7", R: 82.8041, d: 1.4, sd: 18.4, medium: 4 },
    { label: "8", R: 45.0874, d: 7.5827, sd: 18.4 },
    { label: "9", R: -77.7055, d: 1.5463, sd: 17.3, medium: 5 },
    { label: "10", R: 36.4668, d: 6.133, sd: 17.0, medium: 6 },
    { label: "11", R: -775.0963, sd: 17.0 },
    { label: "12", R: 57.615, d: 0.8, sd: 13.4, medium: 7 },
    { label: "13", R: 21.7173, d: 4.5092, sd: 13.2, medium: 8 },
    { label: "14", R: 178.1154, d: 0.15, sd: 13.2 },
    { label: "15", R: 41.7845, d: 6.1027, sd: 14.5, medium: 9 },
    { label: "16", R: -34.1098, d: 0.8, sd: 14.0, medium: 10 },
    { label: "17", R: 90.6372, sd: 14.0, rimCutDepthMm: 0.80 },
    { label: "STO", R: "flat", d: 1.2451 },
    { label: "19", R: 61.743, d: 1.6529, sd: 12.5, medium: 11 },
    { label: "20", R: 22.4609, d: 8.7241, sd: 12.8, medium: 12 },
    { label: "21", R: -22.4609, d: 0.9, sd: 12.8, medium: 13 },
    { label: "22", R: -54.0822, d: 0.15, sd: 12.8 },
    { label: "23", R: 30.543, d: 6.6588, sd: 13.4, medium: 14 },
    { label: "24", R: -38.9423, d: 0.15, sd: 13.4 },
    { label: "25", R: 33.4494, d: 0.9, sd: 12.5, medium: 15 },
    { label: "26", R: 17.2295, d: 5.1983, sd: 12.5, medium: 16 },
    { label: "27", R: 40.7628, d: 3.0166, sd: 12.5, rimCutDepthMm: 1.67 },
    {
      label: "28A",
      R: -59.7876,
      d: 2.5013,
      sd: 11.6,
      medium: 17,
      asphere: {
        K: 0,
        A4: 2.90946e-6,
        A6: 2.52437e-7,
        A8: -2.81316e-9,
        A10: 1.11245e-11,
        A12: 5.16896e-14,
        A14: -7.20468e-16,
        A16: 1.89635e-18,
      },
    },
    {
      label: "29A",
      R: -33.3434,
      sd: 11.6,
      asphere: {
        K: 0,
        A4: 1.2916e-5,
        A6: 2.41692e-7,
        A8: -2.80692e-9,
        A10: 1.94763e-11,
        A12: -6.96686e-14,
        A14: 1.18168e-17,
        A16: 2.9992e-19,
      },
    },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 14.5, published: true, label: "Wide" },
      { focalLengthMm: 17.98, published: true },
      { focalLengthMm: 23.15, published: true, label: "Tele" },
    ],
    step: 0.004,
  },
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The final air gap ends within 0.001 mm of paraxial focus across the modeled zoom stations.",
  },

  focus: {
    closeFocusM: 0.26,
    description:
      "Inner focusing by the G2 block toward the image side. Patent Example 1 publishes infinity zoom spacings only; close-focus travel is not numerically modeled.",
  },

  gaps: {
    "11": {
      label: "d11 G1-G2",
      values: [
        [29.2621, 29.2621],
        [15.3732, 15.3732],
        [2.3, 2.3],
      ],
    },
    "17": {
      label: "d17 G2-G3",
      values: [
        [8.4844, 8.4844],
        [9.0291, 9.0291],
        [9.7754, 9.7754],
      ],
    },
    "29A": {
      label: "BF",
      values: [
        [38.85, 38.85],
        [44.5092, 44.5092],
        [53.0211, 53.0211],
      ],
    },
  },

  aperture: { nominalFNumber: 2.93, fStops: [2.93, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 9 },

  groups: [
    { text: "G1", fromSurface: "1A", toSurface: "11" },
    { text: "G2", fromSurface: "12", toSurface: "17" },
    { text: "G3", fromSurface: "STO", toSurface: "29A" },
  ],
  doublets: [
    { text: "C1", fromSurface: "9", toSurface: "11" },
    { text: "C2", fromSurface: "12", toSurface: "14" },
    { text: "C3", fromSurface: "15", toSurface: "17" },
    { text: "C4", fromSurface: "19", toSurface: "22" },
    { text: "C5", fromSurface: "25", toSurface: "27" },
  ],

  layout: { scFill: 0.62, yScFill: 0.78 },
} satisfies LensDataV2Input;

export default LENS_DATA;
