import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Carl Zeiss Jena Apo-Germinar375mm f/9 — early6/6         ║
 * ║ fixed1:1                                                             ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "zeiss-jena-apo-germinar375-f9-early-dd24255-e2-unity",
  maker: "Carl Zeiss Jena",
  name: "Carl Zeiss Jena Apo-Germinar375mm f/9 — early6/6 fixed1:1",
  subtitle: "DD24255 E2 uniformly scaled3.75; source-associated historical glass, no exact factory or spectral parity",
  visible: false,

  catalog: {
    imageCircleMm: 621,
    specs: [
      "Early all-air-spaced six-element design, distinct from later4/4",
      "Fixed1:1 reproduction reference only; no infinity or continuous focus certification",
      "621mm circle is historical calculated f22 unity coverage, not measured MTF",
      "All source surfaces/index/Abbe retained at nominal3.75 uniform scale",
      "Central stop station signed; physical iris and clear rims inferred from nominal aperture and original optical sheet",
      "Reference d-line only; no historical melt identities or photopic correction claimed",
      "Full621mm coverage tested at markedf22 only (workingf44 atunity); wide-open field vignetting retained",
      "Clear rims inferred and constrained to positive gap geometry; no powered surface changed",
      "No source numerical MTF or aberration plots available; calculated d-line MTF only",
    ],
    elementCount: 6,
    groupCount: 6,
    focalLengthMm: { marketing: 375, design: 375.1567022966288 },
    fNumber: { marketing: 9, design: 9 },
  },

  source: {
    patentNumber: "DD 24,255",
    example: { label: "Example 2", id: "2" },
    patentYear: 1962,
    authors: ["Harry Zöllner", "Fritz Disep"],
    assignees: ["VEB Carl Zeiss Jena"],
    sdSource: "heuristic",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "DD24255 E2 lens1",
      type: "Signed historical glass",
      nd: 1.62146,
      vd: 57.4,
      indexReference: "d",
      glass: "Original nd/V only; vendor dispersion and melt unverified",
    },
    {
      id: 2,
      name: "L2",
      label: "DD24255 E2 lens2",
      type: "Signed historical glass",
      nd: 1.5496,
      vd: 50,
      indexReference: "d",
      glass: "Original nd/V only; vendor dispersion and melt unverified",
    },
    {
      id: 3,
      name: "L3",
      label: "DD24255 E2 lens3",
      type: "Signed historical glass",
      nd: 1.49715,
      vd: 66.9,
      indexReference: "d",
      glass: "Original nd/V only; vendor dispersion and melt unverified",
    },
    {
      id: 4,
      name: "L4",
      label: "DD24255 E2 lens4",
      type: "Signed historical glass",
      nd: 1.49715,
      vd: 66.9,
      indexReference: "d",
      glass: "Original nd/V only; vendor dispersion and melt unverified",
    },
    {
      id: 5,
      name: "L5",
      label: "DD24255 E2 lens5",
      type: "Signed historical glass",
      nd: 1.5496,
      vd: 50,
      indexReference: "d",
      glass: "Original nd/V only; vendor dispersion and melt unverified",
    },
    {
      id: 6,
      name: "L6",
      label: "DD24255 E2 lens6",
      type: "Signed historical glass",
      nd: 1.62146,
      vd: 57.4,
      indexReference: "d",
      glass: "Original nd/V only; vendor dispersion and melt unverified",
    },
  ],
  surfaces: [
    { label: "S1", R: 76.95, d: 12.9375, sd: 22, medium: 1 },
    { label: "S2", R: -154.38750000000002, d: 0.34875, sd: 22 },
    { label: "S3", R: -143.775, d: 8.1375, sd: 19.5, medium: 2 },
    { label: "S4", R: 63.5625, d: 3, sd: 19.5 },
    { label: "S5", R: 480.97499999999997, d: 5.324999999999999, sd: 24.5, medium: 3 },
    { label: "S6", R: "flat", d: 2.4937500000000004, sd: 24.5 },
    { label: "STO", R: "flat", d: 2.4937500000000004 },
    { label: "S7", R: "flat", d: 5.324999999999999, sd: 24.5, medium: 4 },
    { label: "S8", R: -480.97499999999997, d: 3, sd: 24.5 },
    { label: "S9", R: -63.5625, d: 8.1375, sd: 19.5, medium: 5 },
    { label: "S10", R: 143.775, d: 0.34875, sd: 19.5 },
    { label: "S11", R: 154.38750000000002, d: 12.9375, sd: 22, medium: 6 },
    { label: "S12", R: -76.95, d: 723.4362614176222, sd: 22 },
  ],

  focus: {
    closeFocusM: 1.5113575228352443,
    range: { kind: "fixed" },
    description: "Symmetric unity conjugate derived from unchanged signed normalized E2 scaled3.75. Historical reproduction use at1:1 independently documented; distances are inferred, not printed patent stations. No inferred motion law. This is a derived source-reference station, not a printed patent conjugate or certified factory registration.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 0,
        objectDistanceMm: 723.44,
        distanceReference: "first-surface",
        sourceMagnification: "1:1",
        source: "Cröll historical lens study pp15–16 explicitly optimised at1:1 and calculates coverage at1:1; original DDR24255 describes symmetric reproduction objective. Symmetric object/image distances derived from signed E2 paraxial matrix, not printed source distances; rounded0.01mm for native magnification audit.",
      },
    ],
  },
  gaps: {},

  aperture: { nominalFNumber: 9, fStops: [9, 11, 16, 22, 32, 45, 64], maxFNumber: 64 },

  sensorStack: { source: "unresolved", note: "No plate signed or added", profile: null },

  layout: { scFill: 0.55, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
