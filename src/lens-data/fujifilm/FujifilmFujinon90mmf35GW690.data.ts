import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * JP S54-104335 A, Embodiment 3, Table 3 and Claim 2. The table gives ten
 * spherical radii, nine spacings and five index and Abbe-number pairs.
 * Lengths scale by 90/1.015 to millimetres. The model assumes d-line indices.
 * JP S57-16327 B2 renumbers the design as Table 1. Its claim differs on d6
 * and its table reverses the sign of d8. Both spacings follow the A publication.
 * B2 Figure 1 gives the clear rims, two flat lands and the iris position
 * about 59% of the way from surface 6 to 7. The iris radius follows from f/3.5.
 * Paraxial focus sets the rear gaps at infinity and at 1 m from the film.
 */

const LENS_DATA = {
  schema: 2,
  key: "fujifilm-fujinon-90f35-gw690",
  maker: "Fujifilm",
  name: "FUJIFILM EBC FUJINON 90mm f/3.5 (Fujica GW690 Professional)",
  visible: true,
  subtitle: "JP S54-104335 A, Embodiment 3 — Fuji Photo Optical / Doi, Sakai & Ohno",
  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "6x9",
    elementCount: 5,
    groupCount: 5,
    focalLengthMm: { marketing: 90, design: 89.99 },
    fNumber: { marketing: 3.5, design: 3.5 },
    closeFocusM: { marketing: 1 },
    specs: ["5 ELEMENTS / 5 GROUPS", "ALL SPHERICAL", "UNIT FOCUS"],
  },
  source: {
    patentNumber: "JP S54-104335 A",
    example: { label: "Embodiment 3", id: "3" },
    patentYear: 1979,
    authors: ["Ryoichi Doi", "Yutaka Sakai", "Kazunori Ohno"],
    assignees: ["Fuji Photo Optical Co., Ltd."],
    sdSource: "figure-measured",
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.734,
      vd: 51.3,
      indexReference: "d",
      focalLengthMm: 103.24,
      glass: "Unmatched (nd 1.734 / νd 51.3)",
      role: "Collects light ahead of the closely spaced second positive meniscus.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.744,
      vd: 44.9,
      indexReference: "d",
      focalLengthMm: 86.01,
      glass: "LAF2 (HOYA)",
      role: "Adds convergence before the negative meniscus in front of the iris.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.7847,
      vd: 25.7,
      indexReference: "d",
      focalLengthMm: -44.66,
      glass: "FD110 (HOYA)",
      role: "Diverges the beam at its strongly curved rear face before the iris.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Negative Meniscus",
      nd: 1.6727,
      vd: 32.2,
      indexReference: "d",
      focalLengthMm: -113.15,
      glass: "SF5 (SCHOTT)",
      role: "Supplies negative power immediately behind the iris.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Positive Meniscus",
      nd: 1.5891,
      vd: 61.2,
      indexReference: "d",
      focalLengthMm: 57.35,
      glass: "SK5 (SUMITA)",
      role: "Provides the strongest positive power and directs the beam onto the film.",
    },
  ],
  surfaces: [
    { label: "1", R: 36.41674877, d: 5.43546798, sd: 21.6, medium: 1 },
    { label: "2", R: 65.67783251, d: 0.19507389, sd: 21.6 },
    { label: "3", R: 30.64433498, d: 8.15763547, sd: 19, medium: 2 },
    { label: "4", R: 52.12906404, d: 1.72019704, sd: 19 },
    { label: "5", R: 41.92315271, d: 1.808867, sd: 17.3, medium: 3 },
    { label: "6", R: 18.7270936, d: 10.85541872, sd: 11, rimExtensionSd: 17.3 },
    { label: "STO", R: "flat", d: 7.54359606 },
    { label: "7", R: -15.6591133, d: 3.63546798, sd: 9.6, rimExtensionSd: 14, medium: 4 },
    { label: "8", R: -21.55566502, d: 0.19507389, sd: 14 },
    { label: "9", R: -117.29261084, d: 6.93399015, sd: 16.5, medium: 5 },
    { label: "10", R: -26.80492611, sd: 16.5 },
  ],
  sensorStack: {
    source: "none",
    note: "This fixed lens forms its image on film. The prescription has no sensor stack.",
    comparisonAir: true,
  },
  focus: {
    closeFocusM: 1,
    description:
      "All five elements and the iris move together. From the patent’s infinity position, the calculated travel is 9.85 mm toward the subject for a focus distance of 1 m measured from the film.",
  },
  gaps: { "10": { label: "BF", values: [[60.659, 70.508]] } },
  aperture: { nominalFNumber: 3.5, fStops: [3.5, 4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32 },
  groups: [
    { text: "G1", fromSurface: "1", toSurface: "2" },
    { text: "G2", fromSurface: "3", toSurface: "4" },
    { text: "G3", fromSurface: "5", toSurface: "6" },
    { text: "G4", fromSurface: "7", toSurface: "8" },
    { text: "G5", fromSurface: "9", toSurface: "10" },
  ],
  layout: { yScFill: 0.4 },
} satisfies LensDataV2Input;

export default LENS_DATA;
