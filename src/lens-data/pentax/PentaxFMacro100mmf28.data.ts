import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 4,770,516 A, Example 5, is a probable match for the PENTAX SMC F MACRO 100mm f/2.8. Example 2 is nearly the same
 * lens and cannot be excluded. No Pentax section of the F lens itself was found. Pentax's section of the later FA
 * Macro 100mm f/2.8, which matches the F in construction, angle and close focus, supports both examples and does not
 * decide between them.
 * The table in column 6 gives the prescription in millimetres, with a 47.16 mm back focus, and claim 8 repeats it.
 * Both print d11 = 48.087 mm for life size, which gives only 0.989×. The model uses 48.587 mm. The patent states
 * 46.09 mm of travel for Examples 1, 2 and 5 at a magnification of unity, and Examples 1 and 2 print 48.587 mm.
 * Only the front group moves. The 38 positions between infinity and life size are calculated on the fixed image plane.
 * The clear radii follow Fig. 17, to about 0.3 mm. The patent neither draws nor tabulates the iris. The model places
 * it 5.9 mm behind S6, inferred from the astigmatism plot and f/4.8 marking in Fig. 20, and calculates its radius for
 * f/2.8.
 */
const LENS_DATA = {
  schema: 2,
  key: "pentax-smc-f-macro-100mm-f28",
  maker: "Pentax",
  name: "PENTAX SMC F MACRO 100mm f/2.8",
  subtitle: "US 4,770,516 A, Example 5 — Asahi Kogaku Kogyo / Yamagata",
  visible: true,

  catalog: {
    lensMounts: ["pentax-k"],
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2,
    specs: ["9 ELEMENTS / 8 GROUPS", "DESIGN f = 100.12 mm", "ALL SPHERICAL", "1:1 MACRO"],
    elementCount: 9,
    groupCount: 8,
    focalLengthMm: { marketing: 100, design: 100.12 },
    fNumber: { marketing: 2.8, design: 2.8 },
    closeFocusM: { marketing: 0.306 },
  },

  source: {
    patentNumber: "US 4,770,516 A",
    example: { label: "Example 5", id: "5" },
    patentYear: 1988,
    authors: ["Masakazu Yamagata"],
    assignees: ["Asahi Kogaku Kogyo Co., Ltd."],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.7859,
      vd: 44.2,
      indexReference: "d",
      focalLengthMm: 89,
      glass: "S-LAH51 (OHARA)",
      role: "Front positive with a nearly flat rear surface. It starts converging the beam.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.8061,
      vd: 40.9,
      indexReference: "d",
      focalLengthMm: 70.5,
      glass: "S-LAH53 (OHARA)",
      role: "Second front positive, bent toward the subject to share the converging power with L1.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.80518,
      vd: 25.4,
      indexReference: "d",
      focalLengthMm: -40.7,
      glass: "S-TIH6 (OHARA)",
      role: "High-dispersion negative ahead of the iris. Its strong rear surface corrects spherical aberration.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.68893,
      vd: 31.1,
      indexReference: "d",
      focalLengthMm: -38.7,
      glass: "PBM28 (OHARA, discontinued)",
      cemented: "C1",
      role: "Negative front member of the cemented pair behind the iris.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.744,
      vd: 44.7,
      indexReference: "d",
      focalLengthMm: 49.6,
      glass: "S-LAM2 (OHARA)",
      cemented: "C1",
      role: "Positive rear member of the cemented pair, offsetting most of the power of L4.",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.72,
      vd: 42,
      indexReference: "d",
      focalLengthMm: 64.6,
      glass: "S-LAM58 (OHARA)",
      role: "Last positive of the front group. It supplies most of the converging power behind the iris.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Positive Meniscus",
      nd: 1.80518,
      vd: 25.4,
      indexReference: "d",
      focalLengthMm: 89.6,
      glass: "S-TIH6 (OHARA)",
      role: "High-dispersion positive at the front of the fixed rear group, ahead of the strong negative L8.",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconcave Negative",
      nd: 1.8061,
      vd: 40.9,
      indexReference: "d",
      focalLengthMm: -31,
      glass: "S-LAH53 (OHARA)",
      role: "Strong negative that gives the rear group its diverging power and helps flatten the field.",
    },
    {
      id: 9,
      name: "L9",
      label: "Element 9",
      type: "Biconvex Positive",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      focalLengthMm: 87.8,
      glass: "S-BSL7 (OHARA)",
      role: "Rear positive, well separated from L8. It partly offsets the power of L8 close to the image.",
    },
  ],

  surfaces: [
    { label: "1", R: 64, d: 4.45, sd: 18.3, medium: 1 },
    { label: "2", R: 727.416, d: 3.29, sd: 18.3 },
    { label: "3", R: 31.747, d: 5.11, sd: 16.4, medium: 2 },
    { label: "4", R: 66.762, d: 2, sd: 15.4, rimExtensionSd: 16.4 },
    { label: "5", R: 130.32, d: 1.5, sd: 14.9, medium: 3 },
    { label: "6", R: 26.047, d: 5.9, sd: 13.7, rimExtensionSd: 14.9 },
    { label: "STO", R: "flat", d: 4.93 },
    { label: "7", R: -24.94, d: 1.8, sd: 13.2, rimExtensionSd: 14.6, medium: 4 },
    { label: "8", R: -403.219, d: 5.26, sd: 14.6, medium: 5 },
    { label: "9", R: -34.018, d: 0.15, sd: 14.6 },
    { label: "10", R: 244.668, d: 4.15, sd: 14.5, medium: 6 },
    { label: "11", R: -57, sd: 14.5 },
    { label: "12", R: -1351.297, d: 3.31, sd: 13.9, medium: 7 },
    { label: "13", R: -68.597, d: 4.65, sd: 13.9 },
    { label: "14", R: -55.555, d: 1.5, sd: 13.4, medium: 8 },
    { label: "15", R: 46.035, d: 11.41, sd: 13.4 },
    { label: "16", R: 51.387, d: 5.52, sd: 17.9, medium: 9 },
    { label: "17", R: -370, d: 47.16, sd: 17.9 },
  ],

  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 47.160 mm air gap after surface 17 ends within 0.005 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 0.30614,
    keyframes: [
      0, 0.0691, 0.1306, 0.1885, 0.2429, 0.294, 0.3421, 0.3874, 0.43, 0.4702, 0.508, 0.5436, 0.5771, 0.6086, 0.6383,
      0.6663, 0.6926, 0.7174, 0.7407, 0.7626, 0.7832, 0.8026, 0.8208, 0.8379, 0.854, 0.8691, 0.8832, 0.8964, 0.9088,
      0.9204, 0.9312, 0.9413, 0.9507, 0.9595, 0.9676, 0.9751, 0.9821, 0.9885, 0.9944, 1,
    ],
    description:
      "The front group G1 (L1–L6) extends by 46.087 mm while the rear group G2 stays fixed. The patent gives the spacings at infinity and life size, and a misprint in the life-size spacing is corrected. The 38 positions between them are calculated.",
    published: [39],
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 39,
        objectDistanceMm: 145.46,
        distanceReference: "first-surface",
        sourceMagnification: "1:1",
        source:
          "US 4,770,516 A, Example 5, cols. 2 and 7 and Figs. 19–20: the closest state is the life-size shot, “imaging at a magnification of unity”, with no object distance. The object distance is solved from the prescription at d11 = 48.587 mm.",
      },
    ],
  },

  gaps: {
    "11": {
      label: "G1–G2 (d11)",
      values: [
        [
          2.5, 3.5827, 4.6164, 5.66, 6.7109, 7.7684, 8.8343, 9.909, 10.9906, 12.0828, 13.1816, 14.2886, 15.4027,
          16.5231, 17.6527, 18.7918, 19.9362, 21.0906, 22.251, 23.4182, 24.5933, 25.7784, 26.9695, 28.1688, 29.3798,
          30.5987, 31.821, 33.0506, 34.293, 35.5446, 36.8007, 38.0687, 39.3442, 40.6374, 41.9286, 43.2276, 44.5483,
          45.867, 47.1982, 48.587,
        ],
      ],
    },
  },

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32, blades: 8 },
  groups: [
    { text: "G1 (focus)", fromSurface: "1", toSurface: "11" },
    { text: "G2", fromSurface: "12", toSurface: "17" },
  ],
  doublets: [{ text: "C1", fromSurface: "7", toSurface: "9" }],

  layout: { scFill: 0.55, yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
