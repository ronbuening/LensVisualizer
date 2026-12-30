import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * US 2,748,656 A, Example I, is a probable match for the first five-element
 * Rolleiflex Planar 75mm f/3.5. The patent gives the radii, spacings, glass
 * constants and back focus at f = 1. All lengths are scaled ×75.
 * Glass names are catalog equivalents for dispersion. The patent does
 * not identify the production glasses.
 * Fig. 1 and the Zeiss section in H. H. Nasse's Das Planar, p. 4, give
 * estimates of the clear radii and iris position. Fig. 1 sets the common
 * edge of the rear doublet. The iris opening follows from f/3.5.
 * The finite positions are calculated for whole-lens travel to 35½ inches
 * from the film, the nearest distance in the Rolleiflex 3.5 manual.
 */
const LENS_DATA = {
  schema: 2,
  key: "carl-zeiss-planar-75mm-f35-rolleiflex",
  maker: "Carl Zeiss Oberkochen",
  name: "CARL ZEISS PLANAR 75mm f/3.5 (Rolleiflex)",
  subtitle: "US 2,748,656 A, Example I — Carl Zeiss / Berger and Lange",
  visible: true,
  catalog: {
    lensMounts: ["fixed-lens-camera"],
    imageFormat: "6x6",
    specs: ["5 ELEMENTS / 4 GROUPS", "ALL-SPHERICAL"],
    elementCount: 5,
    groupCount: 4,
    focalLengthMm: { marketing: 75, design: 75 },
    fNumber: { marketing: 3.5, design: 3.5 },
    closeFocusM: { marketing: 0.9017 },
  },
  source: {
    patentNumber: "US 2,748,656 A",
    example: { label: "Example I", id: "1" },
    patentYear: 1956,
    authors: ["Johannes Berger", "Günther Lange"],
    assignees: ["Carl-Zeiss-Stiftung"],
    sdSource: "figure-measured",
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element I",
      type: "Positive Meniscus",
      nd: 1.62041,
      vd: 60.3,
      indexReference: "d",
      focalLengthMm: 58.50561302,
      glass: "N-SK16 (Schott)",
      diagramLabel: "I",
      role: "Collects the incoming beam and supplies most of the front pair’s positive power.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element II",
      type: "Negative Meniscus",
      nd: 1.78472,
      vd: 25.7,
      indexReference: "d",
      focalLengthMm: -90.07998449,
      glass: "SF11 (Schott)",
      diagramLabel: "II",
      role: "Reduces the convergence of the axial beam before the diaphragm and offsets part of the first element’s chromatic contribution.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element III",
      type: "Biconcave Negative",
      nd: 1.75520,
      vd: 27.5,
      indexReference: "d",
      focalLengthMm: -21.08859194,
      glass: "SF4 (Schott)",
      diagramLabel: "III",
      role: "Provides the strong negative refraction just behind the diaphragm.",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element IV",
      type: "Biconvex Positive",
      nd: 1.74400,
      vd: 44.7,
      indexReference: "d",
      focalLengthMm: 29.48864370,
      glass: "N-LAF2 (Schott)",
      diagramLabel: "IV",
      role: "Offsets part of the negative power of L3 in the cemented pair.",
      cemented: "D1",
    },
    {
      id: 5,
      name: "L5",
      label: "Element V",
      type: "Positive Meniscus",
      nd: 1.78472,
      vd: 25.7,
      indexReference: "d",
      focalLengthMm: 68.29559389,
      glass: "SF11 (Schott)",
      diagramLabel: "V",
      role: "Converges the emerging beam toward the film.",
    },
  ],
  surfaces: [
    { label: "1", R: 22.91115, d: 4.0065, sd: 12.7, medium: 1 },
    { label: "2", R: 57.96495, d: 0.1005, sd: 12.7 },
    { label: "3", R: 22.261125, d: 4.50675, sd: 10.5, medium: 2 },
    { label: "4", R: 15.422625, d: 7.08625, sd: 8.9, rimExtensionSd: 10.5 },
    { label: "STO", R: "flat", d: 6.73475 },
    { label: "5", R: -16.693575, d: 1.00125, sd: 8, rimExtensionSd: 11.2, medium: 3 },
    { label: "6", R: 355.35525, d: 5.00775, sd: 11.2, medium: 4 },
    { label: "7", R: -23.24265, d: 0.1005, sd: 11.2 },
    { label: "8", R: -135.498, d: 2.7045, sd: 13.3, medium: 5 },
    { label: "9", R: -38.740425, sd: 13.3 },
  ],
  doublets: [{ text: "D1", fromSurface: "5", toSurface: "7" }],
  sensorStack: {
    source: "none",
    note: "This fixed lens forms its image on film. The prescription has no sensor stack.",
    comparisonAir: true,
  },
  focus: {
    closeFocusM: 0.9017,
    keyframes: [0, 0.23, 0.444, 0.643, 0.828, 1],
    description: "The focusing knob moves the entire lens panel. Finite spacings are calculated for distances measured from the film plane.",
  },
  gaps: {
    "9": {
      label: "BF",
      values: [
        [56.9925, 58.4835, 59.9819, 61.4866, 62.9968, 64.5125],
      ],
    },
  },
  aperture: { nominalFNumber: 3.5, fStops: [3.5, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },
  layout: { yScFill: 0.6 },
} satisfies LensDataV2Input;

export default LENS_DATA;
