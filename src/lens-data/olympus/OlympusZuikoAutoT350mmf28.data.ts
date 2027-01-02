import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP S58-14810 A, Example 3 and Figure 3. Radii and spacings are scaled ×3.5 from the printed
 * focal length of 100 to 350 mm. The model uses the printed indices and Abbe numbers.
 * The patent gives no back focus. The film plane is at the calculated d-line paraxial focus,
 * 148.142 mm behind the last powered surface at infinity.
 * The patent tabulates infinity and one near spacing. The near row is labelled 1 m at f = 100 but
 * focuses at 4.722 m from the film at the model scale, and six calculated positions connect the two rows.
 * Five more calculated positions reach Olympus's 3 m. They hold D2 at its near value, close D3 to
 * 5.0 mm and solve D1 for the fixed film, so G6 turns back toward the film, which the
 * patent allows and its Example 1 does.
 * Clear radii follow Olympus's section drawing. The iris is inferred from the ring
 * 35.35 mm behind the last powered surface at infinity, with its opening calculated for f/2.8.
 * Olympus counts nine elements in seven groups including the 46 mm rear filter. The patent
 * omits the filter, so the model contains eight powered elements in six groups.
 * The construction and axial vertex fit strongly link Example 3 to the Zuiko.
 */
const LENS_DATA = {
  schema: 2,
  key: "olympus-zuiko-auto-t-350mm-f28",
  maker: "Olympus",
  name: "OLYMPUS ZUIKO AUTO-T 350mm f/2.8",
  subtitle: "JP S58-14810 A, Example 3 — Olympus / Takase",
  visible: true,
  catalog: {
    lensMounts: ["olympus-om"],
    imageFormat: "135-full-frame",
    elementCount: 8,
    groupCount: 6,
    focalLengthMm: {
      marketing: 350,
      design: 350,
    },
    fNumber: {
      marketing: 2.8,
      design: 2.8,
    },
    closeFocusM: {
      marketing: 3,
    },
    specs: [
      "8 ELEMENTS / 6 GROUPS (OLYMPUS 9/7 INCL. REAR FILTER)",
      "ALL SPHERICAL",
      "2 ED ELEMENTS",
      "INTERNAL FOCUS",
    ],
  },
  source: {
    patentNumber: "JP S58-14810 A",
    example: {
      label: "Example 3",
      id: "3",
    },
    patentYear: 1983,
    authors: ["Hiroshi Takase"],
    assignees: ["Olympus Optical Co., Ltd."],
    sdSource: "figure-measured",
    errata: [
      {
        status: "unresolved",
        note: "The near row of Example 3 is labelled 1 m. Its spacings and the printed focal length of 94.804 trace to 1.255 m from the first surface, or 1.349 m from the film, at f = 100. The 0.6 m row of Example 1 traces to 600.0 mm from the first surface, so the distances count from there. Figure 3 draws a second near state that traces to about 1 m from the first surface. The model uses the printed spacings at the distance where they focus.",
      },
    ],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      focalLengthMm: 297.25,
      glass: "FCD1 (HOYA catalog equivalent; production supplier unspecified)",
      role: "First positive collector in the fixed front section.",
      apd: "inferred",
      apdNote:
        "The printed nd of 1.497 and νd of 81.6 support the placement of the two low-dispersion elements described by Olympus.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      focalLengthMm: 241.9,
      glass: "FCD1 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Second positive collector in the fixed front section.",
      apd: "inferred",
      apdNote:
        "The printed nd of 1.497 and νd of 81.6 support the placement of the two low-dispersion elements described by Olympus.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.68893,
      vd: 31.1,
      indexReference: "d",
      focalLengthMm: -287.61,
      glass: "PBM28 (OHARA, discontinued; catalog equivalent, production supplier unspecified)",
      role: "Negative flint behind the two positive front elements.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.72151,
      vd: 29.2,
      indexReference: "d",
      focalLengthMm: 179.54,
      glass: "PBH18 (OHARA, discontinued; catalog equivalent, production supplier unspecified)",
      role: "Positive front member of the negative G4 doublet.",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.55963,
      vd: 61.2,
      indexReference: "d",
      focalLengthMm: -120.99,
      glass: "S-BAL50 (OHARA catalog equivalent; production supplier unspecified)",
      role: "Negative rear member of the G4 doublet, which moves toward the film.",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Plano-Concave Negative",
      nd: 1.55963,
      vd: 61.2,
      indexReference: "d",
      focalLengthMm: -162.46,
      glass: "S-BAL50 (OHARA catalog equivalent; production supplier unspecified)",
      role: "Negative G5 singlet. It moves toward the film and closes the gap to G4.",
    },
    {
      id: 7,
      name: "L7",
      label: "Element 7",
      type: "Negative Meniscus",
      nd: 1.68893,
      vd: 31.1,
      indexReference: "d",
      focalLengthMm: -213.89,
      glass: "PBM28 (OHARA, discontinued; catalog equivalent, production supplier unspecified)",
      role: "Negative front member of the positive G6 doublet.",
      cemented: "C2",
    },
    {
      id: 8,
      name: "L8",
      label: "Element 8",
      type: "Biconvex Positive",
      nd: 1.691,
      vd: 54.8,
      indexReference: "d",
      focalLengthMm: 96.46,
      glass: "S-LAL9 (OHARA catalog equivalent; production supplier unspecified)",
      role: "Positive rear member of the G6 doublet, which moves toward the subject and then back at close range.",
      cemented: "C2",
    },
  ],
  surfaces: [
    {
      label: "1",
      R: 198.877,
      d: 17.5035,
      sd: 63.5,
      medium: 1,
    },
    {
      label: "2",
      R: -557.6935,
      d: 1.2355,
      sd: 63.5,
    },
    {
      label: "3",
      R: 145.0575,
      d: 18.5325,
      sd: 59.7,
      medium: 2,
    },
    {
      label: "4",
      R: -672.532,
      d: 4.0145,
      sd: 59.7,
    },
    {
      label: "5",
      R: -467.166,
      d: 8.2355,
      sd: 56,
      medium: 3,
    },
    {
      label: "6",
      R: 346.563,
      sd: 56,
    },
    {
      label: "7",
      R: -340.97,
      d: 7.2065,
      sd: 33.9,
      medium: 4,
    },
    {
      label: "8",
      R: -94.7065,
      d: 4.1195,
      sd: 33.9,
      medium: 5,
    },
    {
      label: "9",
      R: 241.262,
      sd: 31.6,
      rimExtensionSd: 33.9,
    },
    {
      label: "10",
      R: "flat",
      d: 4.1195,
      sd: 30.9,
      medium: 6,
    },
    {
      label: "11",
      R: 90.9195,
      sd: 30.9,
    },
    {
      label: "12",
      R: 327.4705,
      d: 4.1195,
      sd: 28,
      rimExtensionSd: 29.5,
      medium: 7,
    },
    {
      label: "13",
      R: 101.1045,
      d: 8.2355,
      sd: 29.5,
      medium: 8,
    },
    {
      label: "14",
      R: -189.091,
      sd: 29.5,
    },
    {
      label: "STO",
      R: "flat",
      d: 112.792,
    },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane. The patent leaves out the rear slip-in filter of the production lens.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 3,
    keyframes: [0, 0.09531, 0.19061, 0.27957, 0.3717, 0.46065, 0.54961, 0.63538, 0.7153, 0.7916, 0.8642, 0.9335, 1],
    published: [7],
    description:
      "Internal focus. G4 and G5 move toward the film and G6 first moves toward the subject. The front three elements stay fixed. The patent tabulates the infinity spacings and one near set that focuses at 4.72 m. The positions between them and from 4.72 m to Olympus's 3 m are calculated. Closer than 4.72 m, G6 turns back toward the film.",
  },
  gaps: {
    "6": {
      label: "D1",
      values: [
        [
          73.9865, 75.4976, 77.0632, 78.5762, 80.199, 81.8226, 83.5051, 85.1865, 87.1969, 89.5242, 92.1019, 94.8777,
          97.8075,
        ],
      ],
    },
    "9": {
      label: "D2",
      values: [
        [7.2065, 6.92883, 6.64116, 6.36313, 6.06495, 5.76661, 5.45745, 5.1485, 5.1485, 5.1485, 5.1485, 5.1485, 5.1485],
      ],
    },
    "11": {
      label: "D3",
      values: [
        [22.743, 20.8149, 18.8173, 16.8868, 14.8162, 12.7446, 10.5978, 8.4525, 6.9692, 5.9702, 5.3668, 5.0725, 5],
      ],
    },
    "14": {
      label: "L8 to iris",
      values: [
        [
          35.35, 36.0447, 36.7644, 37.4599, 38.2059, 38.9522, 39.7257, 40.4985, 39.9714, 38.6431, 36.6687, 34.1873,
          31.33,
        ],
      ],
    },
  },
  aperture: {
    nominalFNumber: 2.8,
    fStops: [2.8, 4, 5.6, 8, 11, 16, 22, 32],
    maxFNumber: 32,
    blades: 9,
  },
  groups: [
    {
      text: "G1–G3 (fixed)",
      fromSurface: "1",
      toSurface: "6",
    },
    {
      text: "G4",
      fromSurface: "7",
      toSurface: "9",
    },
    {
      text: "G5",
      fromSurface: "10",
      toSurface: "11",
    },
    {
      text: "G6",
      fromSurface: "12",
      toSurface: "14",
    },
  ],
  doublets: [
    {
      text: "C1",
      fromSurface: "7",
      toSurface: "9",
    },
    {
      text: "C2",
      fromSurface: "12",
      toSurface: "14",
    },
  ],
  layout: { yScFill: 0.7 },
} satisfies LensDataV2Input;

export default LENS_DATA;
