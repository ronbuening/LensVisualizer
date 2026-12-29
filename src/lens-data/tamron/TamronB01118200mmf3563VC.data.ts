import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Tamron 18-200mm f/3.5-6.3 Di III VC (B011)
 *
 * Data source: JP 2012-181525 A, Example 1 (第1実施形態).
 * Production correlation: TAMRON B011 18-200mm F/3.5-6.3 Di III VC.
 * Patent prescription is retained unscaled: 18.50 / 60.00 / 194.00 mm at infinity,
 * with modeled F-numbers 3.56 / 5.50 / 6.47. Marketing values remain separate.
 *
 * Physical design: 17 physical lenses in 13 air-spaced groups. The hybrid asphere
 * is represented by two optical media entries (resin + glass substrate), so the
 * authored elements array contains 18 entries while elementCount remains 17.
 * Five patent aspherical surfaces are retained with the patent's standard conic K.
 *
 * Zoom variable gaps: D6, D15, D16 (STO->F), D18, and the normalized rear image gap.
 * D16 and D18 reverse between the middle and telephoto states. The aperture stop and
 * M carrier co-move to source precision (STO->M ~= 12.308 mm at all three states).
 *
 * Focus: infinity only. The patent publishes only a telephoto
 * close-focus row; wide and middle close-focus rows are absent, and the tele row does
 * not uniquely determine a continuous mechanism after reference-plane normalization.
 * Therefore all focus pairs are infinity-only zoom states with identical
 * [infinity, close] values. closeFocusM records the marketed 0.5 m MOD only; focus
 * travel is not modeled.
 *
 * Rear-plate normalization: patent surfaces 34-35 form a 2.000 mm, nd=1.51680
 * plane-parallel plate. It is omitted under the project sensor-cover/filter rule.
 * The last authored surface therefore uses the independently verified air-equivalent
 * Gaussian image gap from patent surface 33: 14.8252828501 / 42.2719338920 /
 * 51.6793316884 mm for wide / middle / tele. Raw patent D33 values are
 * 12.500 / 39.912 / 49.348 mm and are preserved in the audit artifacts.
 *
 * Semi-diameters are inferred, not patent-published. They were derived from exact meridional ray
 * envelopes at all three infinity zoom states using the modeled wide-open stop, the full on-axis pupil,
 * the default 0.6x off-axis field bundle, and the full-field chief ray, then given a small mechanical
 * margin. The nominalFno array sets the per-position wide-open iris radius, 6.424 / 6.423 / 7.000 mm at
 * wide / middle / tele. The semi-diameters were checked for positive edge thickness, actual rim slope,
 * conic domain, shared-band cross-gap intrusion, ray containment, and absence of geometry-forced render
 * trim.
 *
 * Spectral discipline: the patent publishes nd and vd only. No element-level nC, nF,
 * ng, or dPgF values are invented. Glass strings are vendor-neutral classes/codes or
 * explicit Unmatched labels because the patent does not identify a glass vendor.
 *
 * Manufacturer identity/specification sources:
 * https://www.tamron.com/global/consumer/lenses/b011/
 * https://www.tamron.com/global/consumer/lenses/b011/spec.html
 */

const LENS_DATA = {
  schema: 2,
  key: "tamron-b011-18-200mm-f35-63-di-iii-vc",
  maker: "Tamron",
  name: "TAMRON 18-200mm f/3.5-6.3 Di III VC (B011)",
  subtitle: "JP 2012-181525 A Example 1 - unscaled patent prescription matched to Model B011",

  catalog: {
    lensMounts: ["sony-fe", "canon-ef-m"],
    imageFormat: "aps-c",
    specs: [
      "17 ELEMENTS / 13 GROUPS",
      "18.50-194.00 mm PATENT EFL",
      "f/3.56-6.47 PATENT",
      "5 ASPHERICAL SURFACES",
      "INNER FOCUS / VC",
    ],
    elementCount: 17,
    groupCount: 13,
    focalLengthMm: { marketing: [18, 200], design: [18.49979079905787, 193.99844549317712] },
    fNumber: { marketing: 3.5, design: 3.56 },
  },

  source: {
    patentNumber: "JP 2012-181525 A",
    example: { label: "Embodiment 1", id: "1" },
    patentYear: 2012,
    authors: ["Nobuyuki Adachi", "Hisayuki Yamanaka"],
    assignees: ["Tamron Optical Foshan Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "G1 front cemented element",
      type: "Negative Meniscus",
      nd: 1.90366,
      vd: 31.3,
      focalLengthMm: -118.6898913152981,
      glass: "904313 - lanthanum-flint class",
      role: "Front component of the weak cemented pair in positive group G1.",
      cemented: "J1",
    },
    {
      id: 2,
      name: "L2",
      label: "G1 rear cemented element",
      type: "Biconvex Positive",
      nd: 1.435,
      vd: 95.0,
      focalLengthMm: 120.81525651881772,
      glass: "K-CaFK95 (Sumita catalog equivalent; production supplier unspecified)",
      apd: "inferred",
      apdNote:
        "K-CaFK95 catalog-equivalent fluor-crown; coefficient-derived ΔPgF ≈ +0.0477. The patent identifies only nd/vd, not the production supplier.",
      role: "Ultra-low-dispersion positive partner in the front cemented pair.",
      cemented: "J1",
    },
    {
      id: 3,
      name: "L3",
      label: "G1 positive singlet",
      type: "Positive Meniscus",
      nd: 1.72916,
      vd: 54.7,
      focalLengthMm: 92.15630067956499,
      glass: "729547 - lanthanum-crown class",
      role: "Positive singlet completing the front positive zoom group.",
    },
    {
      id: 4,
      name: "L4r",
      label: "G2 hybrid asphere resin layer",
      type: "Hybrid Resin Layer (1x Asph)",
      nd: 1.5146,
      vd: 50.0,
      focalLengthMm: -304.6034477520645,
      glass: "Unmatched (hybrid asphere resin/polymer, nd=1.51460, vd=50.0)",
      role: "Thin aspherical resin layer bonded to the G2 hybrid substrate.",
      diagramLabel: "4r",
      cemented: "H1",
    },
    {
      id: 5,
      name: "L4g",
      label: "G2 hybrid asphere glass substrate",
      type: "Negative Meniscus",
      nd: 1.883,
      vd: 40.8,
      focalLengthMm: -20.375268759619992,
      glass: "883408 - high-index lanthanum-flint class",
      role: "High-index glass substrate of the hybrid negative element.",
      diagramLabel: "4",
      cemented: "H1",
    },
    {
      id: 6,
      name: "L5",
      label: "G2 negative singlet",
      type: "Biconcave Negative",
      nd: 1.8042,
      vd: 46.5,
      focalLengthMm: -29.78505126257319,
      glass: "804465 - lanthanum-flint class",
      role: "Negative zoom-group element following the hybrid asphere.",
      diagramLabel: "5",
    },
    {
      id: 7,
      name: "L6",
      label: "G2 positive singlet",
      type: "Biconvex Positive",
      nd: 1.92286,
      vd: 20.9,
      focalLengthMm: 21.379828726303618,
      glass: "923209 - dense-flint class",
      role: "Strong positive element embedded within the net-negative G2 group.",
      diagramLabel: "6",
    },
    {
      id: 8,
      name: "L7",
      label: "G2 rear aspherical singlet",
      type: "Negative Meniscus (1x Asph)",
      nd: 1.80139,
      vd: 45.4,
      focalLengthMm: -31.67314434393763,
      glass: "M-TAF31 (Hoya catalog equivalent; production supplier unspecified)",
      role: "Rear negative aspherical element of G2 adjacent to the stop cavity.",
      diagramLabel: "7",
    },
    {
      id: 9,
      name: "L8",
      label: "F focusing element",
      type: "Biconvex Positive (2x Asph)",
      nd: 1.6935,
      vd: 53.2,
      focalLengthMm: 34.71260279519849,
      glass: "694532 - low-Tg molded lanthanum-crown class",
      role: "Single positive inner-focus element immediately behind the aperture stop.",
      diagramLabel: "8",
    },
    {
      id: 10,
      name: "L9",
      label: "MA cemented positive element",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.6,
      focalLengthMm: 20.719068053642527,
      glass: "497816 - low-dispersion crown class",
      role: "Positive front component of the first MA cemented pair.",
      diagramLabel: "9",
      cemented: "J2",
    },
    {
      id: 11,
      name: "L10",
      label: "MA cemented negative element",
      type: "Negative Meniscus",
      nd: 1.8061,
      vd: 33.3,
      focalLengthMm: -50.87166822646843,
      glass: "806333 - high-index flint class",
      role: "Negative rear component of the first MA cemented pair.",
      diagramLabel: "10",
      cemented: "J2",
    },
    {
      id: 12,
      name: "L11",
      label: "MA cemented negative element",
      type: "Negative Meniscus",
      nd: 1.90366,
      vd: 31.3,
      focalLengthMm: -22.725164014103445,
      glass: "904313 - lanthanum-flint class",
      role: "Negative front component of the second MA cemented pair.",
      diagramLabel: "11",
      cemented: "J3",
    },
    {
      id: 13,
      name: "L12",
      label: "MA cemented positive element",
      type: "Positive Meniscus",
      nd: 1.497,
      vd: 81.6,
      focalLengthMm: 22.496083264287122,
      glass: "497816 - low-dispersion crown class",
      role: "Positive rear component of the second MA cemented pair.",
      diagramLabel: "12",
      cemented: "J3",
    },
    {
      id: 14,
      name: "L13",
      label: "MVC aspherical positive element",
      type: "Biconvex Positive (1x Asph)",
      nd: 1.68893,
      vd: 31.1,
      focalLengthMm: 16.449519517328504,
      glass: "689311 - low-Tg molded flint class",
      role: "Positive front component of the laterally shifted VC cemented group.",
      diagramLabel: "13",
      cemented: "J4",
    },
    {
      id: 15,
      name: "L14",
      label: "MVC negative element",
      type: "Biconcave Negative",
      nd: 1.83481,
      vd: 42.7,
      focalLengthMm: -9.111585241774701,
      glass: "835427 - high-index lanthanum-flint class",
      role: "Negative rear component that makes the MVC pair net negative.",
      diagramLabel: "14",
      cemented: "J4",
    },
    {
      id: 16,
      name: "L15",
      label: "MC positive singlet",
      type: "Biconvex Positive",
      nd: 1.54072,
      vd: 47.2,
      focalLengthMm: 26.751054861601798,
      glass: "541472 - flint class",
      role: "Positive front singlet of the MC rear relay.",
      diagramLabel: "15",
    },
    {
      id: 17,
      name: "L16",
      label: "MC negative singlet",
      type: "Negative Meniscus",
      nd: 1.883,
      vd: 40.8,
      focalLengthMm: -22.633215114969623,
      glass: "883408 - high-index lanthanum-flint class",
      role: "Negative middle singlet of the MC rear relay.",
      diagramLabel: "16",
    },
    {
      id: 18,
      name: "L17",
      label: "MC rear positive singlet",
      type: "Biconvex Positive",
      nd: 1.6727,
      vd: 32.2,
      focalLengthMm: 47.194550731706926,
      glass: "673322 - dense-flint class",
      role: "Final positive singlet before the normalized image-space gap.",
      diagramLabel: "17",
    },
  ],

  surfaces: [
    { label: "2", R: 132.68, d: 1.5, sd: 27.3, medium: 1 },
    { label: "3", R: 58.992, d: 7.413, sd: 26.7, medium: 2 },
    { label: "4", R: -463.265, d: 0.2, sd: 26.7 },
    { label: "5", R: 58.944, d: 5.895, sd: 26.5, medium: 3 },
    { label: "6", R: 459.705, sd: 26.3 },
    {
      label: "7A",
      R: 52.006,
      d: 0.2,
      sd: 11.5,
      medium: 4,
      asphere: { K: 0, A4: 2.11773e-5, A6: -7.42565e-8, A8: 2.76094e-10, A10: 4.23754e-13, A12: 0, A14: 0 },
    },
    { label: "8", R: 38.999, d: 1.2, sd: 11.2, medium: 5 },
    { label: "9", R: 12.134, d: 6.494, sd: 8.9 },
    { label: "10", R: -24.705, d: 0.8, sd: 7.6, medium: 6 },
    { label: "11", R: 798.423, d: 0.2, sd: 7.4 },
    { label: "12", R: 38.348, d: 3.0, sd: 7.2, medium: 7 },
    { label: "13", R: -39.115, d: 1.264, sd: 7.1 },
    { label: "14", R: -17.349, d: 1.0, sd: 7.0, medium: 8 },
    {
      label: "15A",
      R: -56.221,
      sd: 7.1,
      asphere: { K: 0, A4: -2.56488e-6, A6: -1.77205e-8, A8: -1.29711e-9, A10: 1.69949e-11, A12: 0, A14: 0 },
    },
    { label: "STO", R: "flat" },
    {
      label: "17A",
      R: 38.831,
      d: 2.6,
      sd: 9.0,
      medium: 9,
      asphere: { K: 2.50125, A4: -9.11521e-6, A6: -7.20102e-7, A8: 1.32972e-8, A10: -1.24641e-10, A12: 0, A14: 0 },
    },
    {
      label: "18A",
      R: -61.605,
      sd: 9.2,
      asphere: { K: 0, A4: 1.01753e-5, A6: -8.28466e-7, A8: 1.46868e-8, A10: -1.30385e-10, A12: 0, A14: 0 },
    },
    { label: "19", R: 19.089, d: 5.206, sd: 9.5, medium: 10 },
    { label: "20", R: -20.334, d: 1.656, sd: 9.4, medium: 11 },
    { label: "21", R: -41.8, d: 1.237, sd: 9.4 },
    { label: "22", R: 22.199, d: 1.221, sd: 8.7, medium: 12 },
    { label: "23", R: 10.389, d: 3.774, sd: 7.8, medium: 13 },
    { label: "24", R: 129.045, d: 1.1, sd: 7.7 },
    {
      label: "25A",
      R: 244.003,
      d: 3.5,
      sd: 7.5,
      medium: 14,
      asphere: { K: 0, A4: 4.27471e-5, A6: -5.26048e-7, A8: 1.52615e-8, A10: -1.07325e-10, A12: 0, A14: 0 },
    },
    { label: "26", R: -11.815, d: 0.8, sd: 7.3, medium: 15 },
    { label: "27", R: 22.012, d: 1.905, sd: 7.0 },
    { label: "28", R: 36.993, d: 7.0, sd: 7.2, medium: 16 },
    { label: "29", R: -22.175, d: 2.991, sd: 7.6 },
    { label: "30", R: -13.027, d: 1.0, sd: 7.9, medium: 17 },
    { label: "31", R: -38.763, d: 0.2, sd: 8.9 },
    { label: "32", R: 98.457, d: 3.051, sd: 9.8, medium: 18 },
    { label: "33", R: -46.273, sd: 10.2 },
  ],

  zoom: {
    stations: [
      { focalLengthMm: 18.5, nominalFNumber: 3.56, published: true, label: "Wide" },
      { focalLengthMm: 60, nominalFNumber: 5.5, published: true },
      { focalLengthMm: 194, nominalFNumber: 6.47, published: true, label: "Tele" },
    ],
  },

  focus: {
    closeFocusM: 0.5,
    description:
      "Infinity focus only. The patent names the single positive F element as its inner-focus group but publishes a close-focus row at tele only, " +
      "so focus travel is not modeled; zoom movement is. " +
      "Tamron's 0.5 m minimum object distance is product information.",
  },

  gaps: {
    "6": {
      label: "D6",
      values: [
        [0.8, 0.8],
        [25.131, 25.131],
        [55.897, 55.897],
      ],
    },
    "15A": {
      label: "D15",
      values: [
        [18.053, 18.053],
        [4.815, 4.815],
        [1.05, 1.05],
      ],
    },
    STO: {
      label: "D16",
      values: [
        [4.056, 4.056],
        [5.655, 5.655],
        [1.898, 1.898],
      ],
    },
    "18A": {
      label: "D18",
      values: [
        [5.652, 5.652],
        [4.054, 4.054],
        [7.81, 7.81],
      ],
    },
    "33": {
      label: "BF (cover-normalized)",
      values: [
        [14.825282850114665, 14.825282850114665],
        [42.27193389202423, 42.27193389202423],
        [51.67933168844558, 51.67933168844558],
      ],
    },
  },

  aperture: { fStops: [3.5, 4, 4.5, 5.6, 6.3, 8, 11, 16, 22, 32, 40], maxFNumber: 40, blades: 7 },

  sensorStack: {
    source: "airEquivalent",
    note: "The source lists plates behind the lens; the last gap holds them as air (t/n).",
  },

  groups: [
    { text: "G1", fromSurface: "2", toSurface: "6" },
    { text: "G2", fromSurface: "7A", toSurface: "15A" },
    { text: "F", fromSurface: "17A", toSurface: "18A" },
    { text: "MA", fromSurface: "19", toSurface: "24" },
    { text: "MVC", fromSurface: "25A", toSurface: "27" },
    { text: "MC", fromSurface: "28", toSurface: "33" },
  ],
  doublets: [
    { text: "J1", fromSurface: "2", toSurface: "4" },
    { text: "H1", fromSurface: "7A", toSurface: "9" },
    { text: "J2", fromSurface: "19", toSurface: "21" },
    { text: "J3", fromSurface: "22", toSurface: "24" },
    { text: "J4", fromSurface: "25A", toSurface: "27" },
  ],

  layout: { yScFill: 0.38 },
} satisfies LensDataV2Input;

export default LENS_DATA;
