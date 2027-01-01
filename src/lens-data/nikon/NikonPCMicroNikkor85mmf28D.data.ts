import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP 4395913 B2, Embodiment 1, Table 2. The eleven spherical surfaces are in millimetres.
 * They give an infinity focal length of 85.30 mm, although the table heading reads 85.02 mm.
 * Clear radii follow Figure 4(a). The figure draws r4 and r5 meeting at the rim. Their curves
 * end at 14.7 mm, where the 1.5 mm air gap has nearly closed, and flat lands (rimExtensionSd)
 * carry both faces to the drawn 16.4 mm rim. The flat lands the figure draws outside the concave
 * faces r6 and r7 reach 16.4 and 13.9 mm. Every land is opaque and lies outside its clear radius.
 * The table places the iris 5.0 mm ahead of r7. Its 11.34 mm radius follows from the printed f/2.84.
 * The two printed focus states give D1 at infinity and at 1:2. Both image gaps are
 * calculated. The 22 intermediate positions follow the printed straight-line group motion
 * and are spaced by their in-focus object-to-image distances.
 * Nikon's instruction manual gives a 68 mm image circle, ±12.4 mm shift and ±8.3° tilt.
 * The infinity rear vertex stands in for the mechanical hinge, whose position Nikon does not specify.
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-pc-micro-nikkor-85mm-f28d",
  maker: "Nikon",
  name: "NIKON PC MICRO-NIKKOR 85mm f/2.8 D",
  subtitle: "JP 4395913 B2, Embodiment 1 — Nikon / Mouri",
  visible: true,
  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    imageCircleMm: 68,
    elementCount: 6,
    groupCount: 5,
    focalLengthMm: {
      marketing: 85,
      design: 85.3,
    },
    fNumber: {
      marketing: 2.8,
      design: 2.84,
    },
    closeFocusM: {
      marketing: 0.39,
    },
    specs: ["6 ELEMENTS / 5 GROUPS", "ALL SPHERICAL", "1:2 CLOSE FOCUS"],
  },
  source: {
    patentNumber: "JP 4395913 B2",
    example: {
      label: "Embodiment 1",
      id: "1",
    },
    patentYear: 2010,
    authors: ["Motohisa Mouri"],
    assignees: ["Nikon Corporation"],
    sdSource: "figure-measured",
    errata: [
      {
        status: "unresolved",
        note: "Table 2 gives 85.02 mm in its heading. Its printed surfaces give 85.30 mm; at Figure 5's field angles they land on image heights of 17.0, 21.6, 27.2 and 34.0 mm. The model follows the table.",
      },
    ],
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.713,
      vd: 53.93,
      role: "Front element of LF. Its convex front face supplies most of its converging power.",
      indexReference: "d",
      focalLengthMm: 90.36,
      glass: "J-LAK8 (HIKARI)",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.6935,
      vd: 53.75,
      role: "Adds positive power behind L1, with its convex face toward the object.",
      indexReference: "d",
      focalLengthMm: 102.64,
      glass: "Unmatched (nd 1.69350 / νd 53.75)",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.61293,
      vd: 36.98,
      role: "The steep rear face supplies negative power ahead of the iris, offsetting part of the convergence from L1 and L2.",
      indexReference: "d",
      focalLengthMm: -51.09,
      glass: "J-F3 (HIKARI)",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.69895,
      vd: 30.04,
      role: "Front glass of the patent’s L4 doublet. Its concave face points toward the iris, and it supplies the pair’s negative power.",
      cemented: "C1",
      indexReference: "d",
      focalLengthMm: -46.97,
      glass: "E-FD15 (HOYA)",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.74442,
      vd: 49.52,
      role: "Rear glass of the patent’s L4 doublet. Its positive power and lower dispersion offset part of the front member’s chromatic power.",
      cemented: "C1",
      indexReference: "d",
      focalLengthMm: 62.84,
      glass: "Unmatched (nd 1.74442 / νd 49.52)",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Positive Meniscus",
      nd: 1.76684,
      vd: 46.8,
      role: "Final singlet of LR, labelled L5 in Figure 4. Its convex exit face supplies most of its positive power.",
      indexReference: "d",
      focalLengthMm: 90.74,
      glass: "J-LASFH2 (HIKARI)",
    },
  ],
  surfaces: [
    {
      label: "1",
      R: 68.672,
      sd: 17.3,
      d: 4.5,
      medium: 1,
    },
    {
      label: "2",
      R: -1014.3935,
      sd: 17.3,
      d: 0.1,
    },
    {
      label: "3",
      R: 30.7624,
      sd: 16.4,
      d: 4.6,
      medium: 2,
    },
    {
      label: "4",
      R: 50.8567,
      sd: 14.7,
      rimExtensionSd: 16.4,
      d: 1.5,
    },
    {
      label: "5",
      R: 129.6859,
      sd: 14.7,
      rimExtensionSd: 16.4,
      d: 4,
      medium: 3,
    },
    {
      label: "6",
      R: 24.9286,
      sd: 14.75,
      rimExtensionSd: 16.4,
    },
    {
      label: "STO",
      R: "flat",
      d: 5,
    },
    {
      label: "7",
      R: -27.6036,
      sd: 12.25,
      rimExtensionSd: 13.9,
      d: 1.5,
      medium: 4,
    },
    {
      label: "8",
      R: -177.3434,
      sd: 13.9,
      d: 9.5,
      medium: 5,
    },
    {
      label: "9",
      R: -37.8622,
      sd: 13.9,
      d: 0.1,
    },
    {
      label: "10",
      R: -254.1709,
      sd: 14.9,
      d: 3.4,
      medium: 6,
    },
    {
      label: "11",
      R: -54.9438,
      sd: 14.9,
    },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 68.948 mm air gap after surface 11 ends within 0.001 mm of paraxial focus.",
  },
  focus: {
    closeFocusM: 0.3933,
    keyframes: [
      0, 0.0901665865, 0.1735735132, 0.250723159, 0.3221047802, 0.388166808, 0.4493189846, 0.5059276768, 0.5583326128,
      0.6068433824, 0.6517428327, 0.693289072, 0.7317185698, 0.7672517139, 0.8000884178, 0.8304106736, 0.8583887569,
      0.8841807637, 0.9079302909, 0.9297695714, 0.9498217916, 0.9682026199, 0.9850158118, 1,
    ],
    published: [23],
    description:
      "Table 2 gives the gap from L3 to the iris at infinity and at 1:2. Between those settings the front group moves 52.01 mm toward the subject and the rear group carries the iris forward 42.45 mm. The 22 intermediate positions are calculated from the same straight-line travel.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 23,
        objectDistanceMm: 232.07,
        distanceReference: "first-surface",
        sourceMagnification: "1/2",
        source:
          "JP 4395913 B2, Table 2, p. 7. The printed D1 of 15.63 mm and magnification of −1/2 give a calculated object distance of 232.07 mm from the first vertex.",
      },
    ],
  },
  gaps: {
    "6": {
      label: "D1 (L3 to iris)",
      values: [
        [
          6.07, 6.4435, 6.8206, 7.2012, 7.5853, 7.973, 8.3643, 8.7593, 9.158, 9.5604, 9.9667, 10.3769, 10.7912, 11.2095,
          11.632, 12.0587, 12.4899, 12.9255, 13.3657, 13.8107, 14.2606, 14.7154, 15.1755, 15.63,
        ],
      ],
    },
    "11": {
      label: "Back focus",
      values: [
        [
          68.9475, 70.6059, 72.2804, 73.9704, 75.676, 77.3974, 79.1349, 80.8886, 82.6588, 84.4458, 86.2499, 88.0714,
          89.9106, 91.768, 93.644, 95.5389, 97.4532, 99.3875, 101.3423, 103.3181, 105.3155, 107.3353, 109.3781,
          111.3962,
        ],
      ],
    },
  },
  aperture: {
    nominalFNumber: 2.84,
    fStops: [2.8, 4, 5.6, 8, 11, 16, 22, 32, 45],
    maxFNumber: 45,
    blades: 9,
    bladeRoundedness: 0.7,
  },
  groups: [
    {
      text: "LF",
      fromSurface: "1",
      toSurface: "6",
    },
    {
      text: "LR",
      fromSurface: "7",
      toSurface: "11",
    },
  ],
  doublets: [
    {
      text: "C1",
      fromSurface: "7",
      toSurface: "9",
    },
  ],
  layout: {
    yScFill: 0.55,
  },
  perspectiveControl: {
    shiftRangeMm: [-12.4, 12.4],
    tiltRangeDeg: [-8.3, 8.3],
    shiftStepMm: 0.1,
    tiltStepDeg: 0.1,
    tiltPivot: {
      frame: "camera",
      basis: "rear-vertex-fallback",
      zOffsetFromImagePlaneMm: -68.9475,
    },
  },
} satisfies LensDataV2Input;

export default LENS_DATA;
