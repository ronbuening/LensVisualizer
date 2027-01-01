import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Koichi Yuda's sole example in JP S42-987 B, scaled by 0.25 from f = 100 to 25 mm.
 * The patent gives the spherical radii, axial spacings and five d-line glass pairs.
 * R9 reads −128.0 in the table. The focal length, claims and surface-9 Petzval
 * coefficient support −1280.0, or −320 mm at the scale of the production lens.
 * The clear radii follow Figure 1, with extra clearance at R9 for the axial f/4 ray.
 * Lands at R2 and R8 extend L1 and L4 to the flat outer edges drawn in Figure 1.
 * The model places the iris midway between L3 and L4 and calculates its radius for f/4.
 * Paraxial focus sets the rear gap at infinity and the whole-lens extension
 * at 0.25 m. The patent gives only the infinity prescription.
 */
const LENS_DATA = {
  schema: 2,
  key: "olympus-pen-f-e-zuiko-auto-w-25mm-f4",
  maker: "Olympus",
  name: "OLYMPUS E.ZUIKO AUTO-W 25mm f/4",
  subtitle: "JP S42-987 B, sole example — Olympus / Yuda",
  visible: true,
  source: {
    patentNumber: "JP S42-987 B",
    patentYear: 1967,
    authors: ["Koichi Yuda"],
    assignees: ["Olympus Optical Co., Ltd."],
    example: { label: "Sole example", id: null },
    errata: [
      {
        status: "corrected",
        surface: "9",
        field: "R",
        printed: -32,
        applied: -320,
        evidence: ["source-summary", "claims"],
        note: "At the patent’s scale, R9 = −128.0 gives f = 168.15, back focus 1.108f and first vertex to image 1.70f. It also violates the claimed ranges for the first lens and the first air gap. R9 = −1280.0 gives f = 100.15, back focus 1.078f and first vertex to image 2.066f, close to the stated 100, 1.08f and 2.06f. It satisfies the claims and gives a surface-9 Petzval coefficient of −0.02968 against the printed −0.0296. Figure 1 shows a nearly flat face.",
      },
    ],
  },
  catalog: {
    lensMounts: ["olympus-pen-f"],
    imageFormat: "half-frame-135",
    elementCount: 5,
    groupCount: 5,
    focalLengthMm: { marketing: 25, design: 25.04 },
    fNumber: { marketing: 4, design: 4 },
    closeFocusM: { marketing: 0.25 },
    specs: ["5 ELEMENTS / 5 GROUPS", "ALL SPHERICAL", "RETROFOCUS"],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Negative Meniscus",
      nd: 1.4875,
      vd: 70,
      indexReference: "d",
      focalLengthMm: -40.42,
      glass: "S-FSL5 (spectral proxy; patent nd 1.4875 / νd 70.0; supplier and melt unspecified)",
      role: "Diverges the incoming beam across the long front air gap",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconvex Positive",
      nd: 1.8061,
      vd: 40.7,
      indexReference: "d",
      focalLengthMm: 24.08,
      glass: "NBFD13 (HOYA equivalent)",
      role: "Converges the beam from L1 before it enters the rear triplet",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.6516,
      vd: 58.5,
      indexReference: "d",
      focalLengthMm: 29.36,
      glass: "LAL7 (OHARA equivalent)",
      role: "Converges the beam at the front of the rear triplet",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconcave Negative",
      nd: 1.699,
      vd: 30.1,
      indexReference: "d",
      focalLengthMm: -10.66,
      glass: "SF15 (SUMITA equivalent)",
      role: "Offsets the positive power of the two outer triplet members",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.6127,
      vd: 58.6,
      indexReference: "d",
      focalLengthMm: 17.49,
      glass: "BACD4 (HOYA equivalent)",
      role: "Brings the beam from L4 to focus with its strongly curved rear face",
    },
  ],
  surfaces: [
    { label: "1", R: 80, d: 1.325, sd: 9.78, medium: 1 },
    { label: "2", R: 15.725, d: 10.625, sd: 8.8, rimExtensionSd: 9.78 },
    { label: "3", R: 28.05, d: 2.325, sd: 5.69, medium: 2 },
    { label: "4", R: -60.725, d: 0.675, sd: 5.69 },
    { label: "5", R: 12.8, d: 1.975, sd: 4.13, medium: 3 },
    { label: "6", R: 36.325, d: 0.825, sd: 4.13 },
    { label: "STO", R: "flat", d: 0.825 },
    { label: "7", R: -21.2, d: 0.85, sd: 3.63, medium: 4 },
    { label: "8", R: 11.675, d: 2.65, sd: 3.2, rimExtensionSd: 3.63 },
    { label: "9", R: -320, d: 2.675, sd: 3.36, medium: 5 },
    { label: "10", R: -10.4, sd: 4.07 },
  ],
  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },
  focus: {
    closeFocusM: 0.25,
    description:
      "The model moves all five elements together toward the subject. Reaching 0.25 m from the film plane requires 3.31 mm of extension from infinity.",
  },
  gaps: { "10": { label: "BF", values: [[26.9886, 30.2998]] } },
  aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8, 11, 16], maxFNumber: 16, blades: 5 },
  groups: [
    { text: "Front attachment", fromSurface: "1", toSurface: "4" },
    { text: "Rear triplet", fromSurface: "5", toSurface: "10" },
  ],
  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
