import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Petri C.C. 135mm f/2.8 Preset — wide-open factory        ║
 * ║ reference                                                            ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "petri-cc135mm-f28-preset-factory",
  maker: "Petri",
  name: "Petri C.C. 135mm f/2.8 Preset — wide-open factory reference",
  subtitle: "Earlier preset5/4, not Auto TypeI5/5; d-line infinity, circular wide-open reference only",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.2666,
    specs: [
      "Original factory img213 left, earlier preset5/4; separately listed by V6 OEM manual, no duplicate of Auto TypeI5/5",
      "All source radii, spacings, effective clear caps and68.1643mm image interval retained; physical blank diameters separate",
      "Physical star-shaped intermediate aperture photograph cannot be represented by a circular stopped iris; stopped-down states deliberately excluded",
      "Circular/native wide-open mathematical reference only; not exact measured pupil shape, throughput or factory MTF parity",
      "Iris station inferred13mm after S7 in signed26mm long air gap; reflection-count lead unverified, controls quantify uncertainty",
      "Nominal Sumita d-line only; no exact historical melt or broadband material identity, no unsigned plate or sensor stack",
      "Infinity only; no signed finite travel or extrapolation to advertised1.5m",
    ],
    elementCount: 5,
    groupCount: 4,
    focalLengthMm: { marketing: 135, design: 134.9384 },
    fNumber: { marketing: 2.8, design: 2.828896209921534 },
  },

  source: { sdSource: "source-table", issuer: "Petri Camera Co." },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Factory glass 1",
      type: "Factory spherical glass",
      nd: 1.62041,
      vd: 60.3,
      indexReference: "d",
      glass: "SK16 — nominal Sumita d-line reference, no exact historical melt or broadband identity",
    },
    {
      id: 2,
      name: "L2",
      label: "Factory glass 2",
      type: "Factory spherical glass",
      nd: 1.62041,
      vd: 60.3,
      indexReference: "d",
      glass: "SK16 — nominal Sumita d-line reference, no exact historical melt or broadband identity",
    },
    {
      id: 3,
      name: "L3",
      label: "Factory glass 3",
      type: "Factory spherical glass",
      nd: 1.54072,
      vd: 47.2,
      indexReference: "d",
      glass: "LLF2 — nominal Sumita d-line reference, no exact historical melt or broadband identity",
      cemented: "C1",
    },
    {
      id: 4,
      name: "L4",
      label: "Factory glass 4",
      type: "Factory spherical glass",
      nd: 1.68893,
      vd: 31.2,
      indexReference: "d",
      glass: "SF8 — nominal Sumita d-line reference, no exact historical melt or broadband identity",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Factory glass 5",
      type: "Factory spherical glass",
      nd: 1.71736,
      vd: 29.5,
      indexReference: "d",
      glass: "SF1 — nominal Sumita d-line reference, no exact historical melt or broadband identity",
    },
  ],
  surfaces: [
    { label: "S1", R: 58.84, d: 7.53, sd: 23.85, clearSd: 23.85, medium: 1 },
    { label: "S2", R: 205.26, d: 0.27, sd: 23.5, clearSd: 23.5 },
    { label: "S3", R: 46.525, d: 8.21, sd: 22.8, clearSd: 22.8, medium: 2 },
    { label: "S4", R: 191.57, d: 5.47, sd: 21.75, clearSd: 21.75 },
    { label: "S5", R: 396.83, d: 6.16, sd: 19.3, clearSd: 19.3, medium: 3 },
    { label: "S6", R: -260, d: 4.105, sd: 17.5, clearSd: 17.5, medium: 4 },
    { label: "S7", R: 30.5, d: 13, sd: 15.7, clearSd: 15.7 },
    { label: "STO", R: "flat", d: 13 },
    { label: "S8", R: 157.36, d: 6.16, sd: 13.3, clearSd: 13.3, medium: 5 },
    { label: "S9", R: -348.93, d: 68.1643, sd: 12.75, clearSd: 12.75 },
  ],

  focus: {
    closeFocusM: 1000000000000000,
    description: "Infinity reference only; no signed finite distances or focus travel.",
  },

  aperture: { nominalFNumber: 2.7556145234073472, fStops: [2.7556145234073472], maxFNumber: 2.7556145234073472 },

  projection: { kind: "rectilinear" },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
