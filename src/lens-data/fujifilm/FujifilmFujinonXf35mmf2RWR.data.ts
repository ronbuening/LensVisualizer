import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * FUJIFILM FUJINON XF 35mm f/2 R WR — patent-model data.
 * Source: US 2017/0010441 A1, Example 1 (FUJIFILM Corporation; Masato Kondo, Takashi Suzuki).
 * The active prescription is the published infinity-focus state: 9 elements / 6 physical air-separated groups.
 * Patent plane-parallel optical member PP (Table 1 s17-s18: 2.850 mm, nd 1.51680, νd 64.20, then 1.787 mm
 * to Sim) is modeled in `rearPlates` (traced, not drawn); s16 keeps the patent's 8.806 mm gap to PP.
 * No dimensional scale is applied (s = 1).
 *
 * Focus status: NO_INTERNAL_RECONSTRUCTION. The patent identifies L21/G2 as the negative inner-focus group
 * and gives its direction of travel, but publishes no second Example 1 spacing state. The manufacturer 0.35 m
 * close-focus specification is metadata only and is not used to invent internal focus travel.
 *
 * Aperture: the patent gives the stop axial position but not its physical diameter. The stop radius is derived
 * from the design f-number (published design F No. 2.09). Therefore agreement with f/2.09 is a calibration result,
 * not independent evidence for a production diaphragm diameter.
 *
 * Semi-diameters are modeled, not patent-published. They were sized from exact meridional rays at the default
 * LensVisualizer on-axis/off-axis pupil fractions, 0.6 × the patent half-field, and the full-field chief ray,
 * then checked for edge thickness, actual rim slope, conic domain, and cross-gap intrusion by the dossier verifier.
 * The repository audit confirms these limits: extending S9A/S10A to the Fig. 2 outline would
 * exceed rim-slope and air-gap limits, so the existing physical apertures are retained.
 *
 * Fujifilm-style conics use sqrt(1 - KA*(h/R)^2); LensVisualizer K = KA - 1. All published A3-A20
 * coefficients are retained at source scale. Glass strings are coordinate/class labels; supplier identity is
 * intentionally not asserted, and no unsupported nC/nF/ng/dPgF values are authored.
 */

const LENS_DATA = {
  schema: 2,
  key: "fujifilm-fujinon-xf-35mm-f2-r-wr",
  maker: "Fujifilm",
  name: "FUJIFILM FUJINON XF 35mm f/2 R WR",
  subtitle: "US 2017/0010441 A1 Example 1 — strong production match; not maker-confirmed",

  catalog: {
    lensMounts: ["fujifilm-x"],
    imageFormat: "aps-c",
    specs: [
      "9 ELEMENTS / 6 GROUPS",
      "DESIGN f = 35.326 mm",
      "DESIGN F/2.09",
      "PATENT 2ω = 47.2°",
      "4 ASPHERICAL SURFACES",
    ],
    elementCount: 9,
    groupCount: 6,
    focalLengthMm: { marketing: 35, design: 35.3260143979 },
    fNumber: { marketing: 2, design: 2.09 },
  },

  source: {
    patentNumber: "US 2017/0010441 A1",
    example: { label: "Example 1", id: "1" },
    patentYear: 2017,
    authors: ["Masato Kondo", "Takashi Suzuki"],
    assignees: ["Fujifilm Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element L11",
      type: "Positive Meniscus",
      nd: 1.883,
      vd: 40.76,
      indexReference: "d",
      focalLengthMm: 71.9427984366,
      glass: "S-LAH58 catalog proxy; 883408 — dense lanthanum-flint class (supplier unconfirmed)",
      role: "Front positive lens of G1.",
      diagramLabel: "L11",
    },
    {
      id: 2,
      name: "L12",
      label: "Element L12",
      type: "Plano-Convex Positive",
      nd: 1.755,
      vd: 52.32,
      indexReference: "d",
      focalLengthMm: 34.8553907285,
      glass: "J-LASKH2 catalog proxy; 755523 — lanthanum-crown class (supplier unconfirmed)",
      role: "Positive member of the G1 cemented pair.",
      diagramLabel: "L12",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L13",
      label: "Element L13",
      type: "Plano-Concave Negative",
      nd: 1.89286,
      vd: 20.36,
      indexReference: "d",
      focalLengthMm: -92.4012163161,
      glass: "893204 — dense-flint class; S-NPH4 coordinate match (supplier unconfirmed)",
      role: "Negative member of the G1 cemented pair.",
      diagramLabel: "L13",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L21",
      label: "Element L21",
      type: "Biconcave Negative",
      nd: 1.755,
      vd: 52.32,
      indexReference: "d",
      focalLengthMm: -24.3682918707,
      glass: "J-LASKH2 catalog proxy; 755523 — lanthanum-crown class (supplier unconfirmed)",
      role: "Single negative G2 inner-focus element; infinity state only.",
      diagramLabel: "L21",
    },
    {
      id: 5,
      name: "L31",
      label: "Element L31",
      type: "Biconvex Positive (2× Asph)",
      nd: 1.61881,
      vd: 63.85,
      indexReference: "d",
      focalLengthMm: 26.5869170529,
      glass: "M-PCD4 catalog proxy; 619639 — low-dispersion precision-molding crown class (supplier unconfirmed)",
      role: "Front positive element of G3; both surfaces aspherical.",
      diagramLabel: "L31",
    },
    {
      id: 6,
      name: "L32",
      label: "Element L32",
      type: "Positive Meniscus",
      nd: 1.7725,
      vd: 49.6,
      indexReference: "d",
      focalLengthMm: 22.8675068421,
      glass: "J-LASF016 catalog proxy; 773496 — lanthanum-flint class (supplier unconfirmed)",
      role: "Positive front member of the G3 cemented triplet.",
      diagramLabel: "L32",
      cemented: "T1",
    },
    {
      id: 7,
      name: "L33",
      label: "Element L33",
      type: "Biconcave Negative",
      nd: 1.60342,
      vd: 38.03,
      indexReference: "d",
      focalLengthMm: -11.5166360449,
      glass: "J-F5 catalog proxy; 603380 — flint class (supplier unconfirmed)",
      role: "Negative middle member of the G3 cemented triplet.",
      diagramLabel: "L33",
      cemented: "T1",
    },
    {
      id: 8,
      name: "L34",
      label: "Element L34",
      type: "Biconvex Positive",
      nd: 1.7725,
      vd: 49.6,
      indexReference: "d",
      focalLengthMm: 15.3163000656,
      glass: "J-LASF016 catalog proxy; 773496 — lanthanum-flint class (supplier unconfirmed)",
      role: "Positive rear member of the G3 cemented triplet.",
      diagramLabel: "L34",
      cemented: "T1",
    },
    {
      id: 9,
      name: "L35",
      label: "Element L35",
      type: "Negative Meniscus (2× Asph)",
      nd: 1.51633,
      vd: 64.06,
      indexReference: "d",
      focalLengthMm: -32.4004835615,
      glass: "L-BSL7 catalog proxy (low-Tg crown; supplier unconfirmed)",
      role: "Rear negative element of G3; both surfaces aspherical.",
      diagramLabel: "L35",
    },
  ],

  surfaces: [
    { label: "1", R: 48.07692, d: 2.794, sd: 13.3, medium: 1 },
    { label: "2", R: 192.30769, d: 0.1, sd: 12.8 },
    { label: "3", R: 26.31582, d: 4.01, sd: 11.8, medium: 2 },
    { label: "4", R: "flat", d: 0.925, sd: 11.0, medium: 3 },
    { label: "5", R: 82.50135, d: 3.214, sd: 10.3 },
    { label: "6", R: -249.99982, d: 0.85, sd: 8.2, medium: 4 },
    { label: "7", R: 19.88862, d: 7.498, sd: 7.4 },
    { label: "STO", R: "flat", d: 3.994 },
    {
      label: "9A",
      R: 62.31229,
      d: 3.125,
      sd: 6.6,
      medium: 5,
      asphere: {
        K: -1.04748686,
        A4: 1.0564294e-04,
        A6: -4.0381816e-05,
        A8: -1.8547523e-05,
        A10: 1.0273073e-06,
        A12: 2.3251601e-10,
        A14: -9.6610366e-10,
        A16: 1.8361819e-11,
        A18: -3.8276515e-14,
        A20: -9.0677432e-16,
        A3: -1.2643757e-18,
        A5: -8.4672574e-05,
        A7: 5.4863043e-05,
        A9: 7.1905820e-07,
        A11: -2.3209720e-07,
        A13: 6.8269048e-09,
        A15: -1.0773615e-11,
        A17: -1.8742420e-12,
        A19: 1.8367620e-14,
      },
    },
    {
      label: "10A",
      R: -21.92593,
      d: 0.225,
      sd: 7.0,
      asphere: {
        K: -0.54007933,
        A4: 1.3648227e-04,
        A6: -1.4750820e-04,
        A8: -4.3615873e-05,
        A10: 1.9712984e-06,
        A12: -2.7267968e-08,
        A14: -2.2666307e-10,
        A16: 1.2408051e-11,
        A18: -1.6023253e-13,
        A20: 7.4848161e-16,
        A3: -1.6447749e-18,
        A5: -1.8257331e-05,
        A7: 1.3195012e-04,
        A9: 2.5433238e-06,
        A11: -3.9405286e-07,
        A13: 1.3302317e-08,
        A15: -2.2810661e-10,
        A17: 2.0954425e-12,
        A19: -8.2114964e-15,
      },
    },
    { label: "11", R: -20.27815, d: 4.385, sd: 7.0, medium: 6 },
    { label: "12", R: -10.33058, d: 0.86, sd: 7.6, medium: 7 },
    { label: "13", R: 21.89752, d: 7.5, sd: 8.4, medium: 8 },
    { label: "14", R: -21.89752, d: 5.519, sd: 8.9 },
    {
      label: "15A",
      R: -14.20456,
      d: 1.0,
      sd: 8.7,
      medium: 9,
      asphere: {
        K: -2.6703883,
        A4: -2.5784133e-04,
        A6: -1.1145518e-04,
        A8: 2.9935319e-06,
        A10: 7.4602330e-09,
        A12: -1.4435222e-09,
        A14: 2.3633018e-11,
        A16: -1.4708308e-13,
        A18: 1.9896264e-16,
        A20: 8.5380389e-19,
        A3: -1.9493628e-18,
        A5: 2.7063703e-04,
        A7: 1.3088266e-05,
        A9: -8.8653080e-07,
        A11: 1.8805990e-08,
        A13: -1.6166265e-10,
        A15: 8.1185882e-14,
        A17: 6.7434567e-15,
        A19: -2.8464253e-17,
      },
    },
    {
      label: "16A",
      R: -96.37645,
      d: 8.806,
      sd: 9.7,
      asphere: {
        K: 9.635854,
        A4: -1.1573006e-05,
        A6: -2.2887143e-05,
        A8: 9.7674734e-07,
        A10: -3.5471268e-08,
        A12: 5.0526237e-10,
        A14: -2.8646816e-12,
        A16: -5.0468383e-16,
        A18: 8.0823827e-17,
        A20: -2.7827820e-19,
        A3: -3.1677145e-18,
        A5: 6.7399444e-05,
        A7: 2.1959363e-08,
        A9: -3.6780866e-08,
        A11: 3.4858475e-09,
        A13: -7.5632002e-11,
        A15: 7.4736294e-13,
        A17: -3.7482823e-15,
        A19: 7.8330549e-18,
      },
    },
  ],

  focus: {
    closeFocusM: 0.35,
    description:
      "Only the published infinity prescription is modeled. G2/L21 moves toward the image for nearer focus, but the patent does not supply travel distances.",
  },

  aperture: { nominalFNumber: 2.09, fStops: [2.09, 2.8, 4, 5.6, 8, 11, 16] },

  /* ── Optical member PP (patent Table 1 surfaces 17–18): traced, not drawn ── */
  rearPlates: [
    {
      label: "PP",
      thicknessMm: 2.85,
      nd: 1.5168,
      vd: 64.2,
      glass: "N-BK7",
      gapAfterMm: 1.787,
      source: "US 2017/0010441 A1, Example 1 Table 1 surfaces 17–18",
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
    { text: "G1 (+)", fromSurface: "1", toSurface: "5" },
    { text: "G2 (−)", fromSurface: "6", toSurface: "7" },
    { text: "G3 (+)", fromSurface: "9A", toSurface: "16A" },
  ],
  doublets: [
    { text: "D1", fromSurface: "3", toSurface: "5" },
    { text: "T1", fromSurface: "11", toSurface: "14" },
  ],

  layout: { yScFill: 0.36 },
} satisfies LensDataV2Input;

export default LENS_DATA;
