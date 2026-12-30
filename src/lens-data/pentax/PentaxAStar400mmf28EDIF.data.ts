import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 4,545,654 A, Example 5 and FIG. 9, by Shigetada Sato of Asahi Kogaku Kogyo. The patent gives f = 100, f/2.9 and a
 * 6.21° full field at infinity. All lengths are multiplied by 4 for the 400 mm lens.
 * Example 5 is a probable match for the Pentax lens. The eight separate elements and the length fit. No Pentax section
 * drawing was found, and Example 1 of the same patent is not excluded.
 * Correction: the US example table, US Claim 7 and JP S58-82217 A all print d1 = 4.952. That gives f = 99.965 and a
 * focus 0.233 behind the image plane set by the printed overall length of 92.506. With 4.592 the values are 99.998 and
 * 0.001, like the patent's other examples. No other single-digit change or digit swap in the table does this. The
 * corrected value also restores the spherical aberration and sine condition drawn in FIG. 10. The model uses
 * d1 = 4.592 (18.368 mm).
 * The image plane follows from the printed overall length, 121.216 mm behind surface 16. The calculated paraxial focus
 * is at 121.212 mm.
 * The patent neither draws nor lists an iris. Its place, 6 mm behind surface 14, is inferred from the astigmatism curves
 * of FIG. 10, which fit best between about 3 and 9 mm. Its opening is calculated for f/2.9.
 * The clear radii are measured from FIG. 9 of the Japanese publication. The flat rims outside surfaces 6 and 16 stand
 * for the chamfers drawn there.
 * The patent prints the partial dispersion θg,d = (ng − nd)/(nF − nC) for L1, L2 and L4. Each dPgF is calculated from
 * it with (nF − nd)/(nF − nC) taken from the named catalog glass.
 * The patent focuses by moving Gn1 (L5 and L6) toward the image and tabulates infinity only. The ten finite rows, down
 * to Pentax's 4.5 m minimum, are calculated with the image plane and the other groups held fixed.
 * The 49 mm rear filter is not in the patent and is not drawn.
 */
const LENS_DATA = {
  schema: 2,
  key: "pentax-a-star-400mm-f28-ed-if",
  maker: "Pentax",
  name: "PENTAX SMC A* 400mm f/2.8 ED [IF]",
  subtitle: "US 4,545,654 A, Example 5 — Asahi Kogaku / Sato",
  visible: true,
  catalog: {
    lensMounts: ["pentax-k"],
    imageFormat: "135-full-frame",
    specs: ["8 ELEMENTS / 8 GROUPS", "ALL SPHERICAL", "2 ED ELEMENTS", "DESIGN F/2.9", "INNER FOCUS"],
    elementCount: 8,
    groupCount: 8,
    focalLengthMm: { marketing: 400, design: 400 },
    fNumber: { marketing: 2.8, design: 2.9 },
    closeFocusM: { marketing: 4.5 },
  },
  source: {
    patentNumber: "US 4,545,654 A",
    example: { label: "Example 5", id: "5" },
    patentYear: 1985,
    authors: ["Shigetada Sato"],
    assignees: ["Asahi Kogaku Kogyo Co., Ltd."],
    sdSource: "figure-measured",
    errata: [
      {
        status: "corrected",
        surface: "1",
        field: "d",
        printed: 19.808,
        applied: 18.368,
        evidence: ["source-summary", "aberration-figure"],
        note: "At the patent's f = 100 the example table, Claim 7 and JP S58-82217 A all print d1 = 4.952. That gives f = 99.965 and a focus 0.233 behind the image plane of the printed overall length, 92.506. With 4.592 the values are 99.998 and 0.001, and the spherical aberration and sine condition match FIG. 10.",
      },
    ],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      role: "Front positive element in ordinary fluor crown, placed ahead of the softer ED glass.",
      nd: 1.48749,
      vd: 70.1,
      indexReference: "d",
      focalLengthMm: 377.06,
      glass: "FC5 (HOYA spectral proxy, νd 0.35 above the patent value; production supplier unspecified)",
      dPgF: 0.0042,
      apdNote: "The patent prints θg,d = 1.22100 and states that this glass is not an anomalous-dispersion material.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      role: "First of the two strong ED positives in the fixed front group.",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      focalLengthMm: 237.64,
      glass: "S-FPL51 (OHARA catalog equivalent; production supplier unspecified)",
      apd: "patent",
      dPgF: 0.0306,
      apdNote: "The patent specifies anomalous dispersion for this lens and prints θg,d = 1.23153.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      role: "Only negative element of the front group, between the two ED positives.",
      nd: 1.7432,
      vd: 49.3,
      indexReference: "d",
      focalLengthMm: -127.09,
      glass: "S-LAM60 (OHARA catalog equivalent; production supplier unspecified)",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      role: "Second strong ED positive, closing the fixed front group.",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      focalLengthMm: 235.14,
      glass: "S-FPL51 (OHARA catalog equivalent; production supplier unspecified)",
      apd: "patent",
      dPgF: 0.0306,
      apdNote: "The patent specifies anomalous dispersion for this lens and prints θg,d = 1.23153.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      role: "Negative element that gives the focusing group its net negative power.",
      nd: 1.8061,
      vd: 40.9,
      indexReference: "d",
      focalLengthMm: -206.39,
      glass: "S-LAH53 (OHARA catalog equivalent; production supplier unspecified)",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      role: "Dense-flint positive that partly offsets L5 in the focusing group.",
      nd: 1.72151,
      vd: 29.2,
      indexReference: "d",
      focalLengthMm: 328.12,
      glass: "S-TIH18 (OHARA catalog equivalent; production supplier unspecified)",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Positive Meniscus",
      role: "Positive front element of the fixed rear group.",
      nd: 1.6935,
      vd: 53.2,
      indexReference: "d",
      focalLengthMm: 213.95,
      glass: "LAC13 (HOYA catalog equivalent; production supplier unspecified)",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Negative Meniscus",
      role: "Rear negative element that gives the fixed rear group net negative power.",
      nd: 1.65844,
      vd: 50.9,
      indexReference: "d",
      focalLengthMm: -135.39,
      glass: "BACED5 (HOYA catalog equivalent; production supplier unspecified)",
    },
  ],
  surfaces: [
    { label: "1", R: 270.408, d: 18.368, sd: 70.6, medium: 1 },
    { label: "2", R: -561.224, d: 1.532, sd: 70.6 },
    { label: "3", R: 161.724, d: 24.552, sd: 66.2, medium: 2 },
    { label: "4", R: -415.836, d: 2.216, sd: 66.2 },
    { label: "5", R: -386.764, d: 9.692, sd: 63.8, medium: 3 },
    { label: "6", R: 126.304, d: 2.04, sd: 58.2, rimExtensionSd: 63.8 },
    { label: "7", R: 119.668, d: 21.848, sd: 58.2, medium: 4 },
    { label: "8", R: -4687.616, sd: 58.2 },
    { label: "9", R: -240.816, d: 5.876, sd: 45.1, medium: 5 },
    { label: "10", R: 544.068, d: 21.784, sd: 45.1 },
    { label: "11", R: -481.632, d: 7.04, sd: 44.1, medium: 6 },
    { label: "12", R: -159.696, sd: 44.1 },
    { label: "13", R: 100.272, d: 6.624, sd: 33.9, medium: 7 },
    { label: "14", R: 300.928, d: 6, sd: 33.9 },
    { label: "STO", R: "flat", d: 19.276 },
    { label: "15", R: 117.904, d: 4.592, sd: 24.5, medium: 8 },
    { label: "16", R: 49.98, d: 121.216, sd: 22.6, rimExtensionSd: 24.5 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 121.216 mm air gap after surface 16 ends within 0.004 mm of paraxial focus. The patent leaves out the rear filter of the production lens.",
  },
  focus: {
    closeFocusM: 4.5,
    keyframes: [0, 0.111, 0.219, 0.325, 0.428, 0.529, 0.628, 0.724, 0.818, 0.91, 1],
    description:
      "Gn1 (L5 and L6) moves toward the image for closer subjects. The patent gives spacings for infinity only. The 37.8 mm travel to 4.5 m, Pentax's minimum distance, is calculated with the iris, film plane and other groups held fixed.",
  },
  gaps: {
    "8": {
      label: "Gp to Gn1",
      values: [[49.836, 53.3813, 56.9646, 60.618, 64.3053, 68.0608, 71.8847, 75.736, 79.6524, 83.6335, 87.6789]],
    },
    "12": {
      label: "Gn1 to Gn2",
      values: [[47.532, 43.9867, 40.4034, 36.75, 33.0627, 29.3072, 25.4833, 21.632, 17.7156, 13.7345, 9.6891]],
    },
  },
  aperture: { nominalFNumber: 2.9, fStops: [2.9, 4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32, blades: 8 },
  groups: [
    { text: "Gp", fromSurface: "1", toSurface: "8" },
    { text: "Gn1", fromSurface: "9", toSurface: "12" },
    { text: "Gn2", fromSurface: "13", toSurface: "16" },
  ],
  layout: { yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
