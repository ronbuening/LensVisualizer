import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║           LENS DATA — SAMSUNG 30mm f/2                            ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: US 2010/0149663 A1, First Embodiment / Example 1.   ║
 * ║  Correlated production lens: Samsung 30mm F2 NX standard prime.   ║
 * ║  Five air-spaced elements / five groups; one aspherical surface.  ║
 * ║  Focus: infinity only. The patent publishes                        ║
 * ║  only one infinity prescription; no focus movement is modeled.     ║
 * ║                                                                    ║
 * ║  SCALING: None. Patent radii, thicknesses, and asphere values are  ║
 * ║  retained without dimensional scaling.                             ║
 * ║                                                                    ║
 * ║  SEMI-DIAMETERS: The patent publishes no clear apertures. Values   ║
 * ║  are inferred from the f/2.07 pupil solution, the 25.33° half-     ║
 * ║  field bundles, the patent optical section, and the current edge-  ║
 * ║  thickness, rim-slope, conic-domain, shared-gap, containment, and  ║
 * ║  render-trim rules. The stop radius is derived from the design     ║
 * ║  f-number f/2.07 by exact Snell tracing; the first-order value is  ║
 * ║  5.290722 mm.                                                      ║
 * ║  Full-field wide-open corner rays are intentionally vignetted.     ║
 * ║                                                                    ║
 * ║  A 2026-08-04 Figure 1 audit found every hand-read element rim     ║
 * ║  within the repository's 25% change threshold; SDs are unchanged.  ║
 * ║                                                                    ║
 * ║  SPECTRAL DATA: The patent supplies nd and νd only. nC, nF, ng,   ║
 * ║  and dPgF are intentionally omitted rather than inferred from a    ║
 * ║  speculative vendor melt or an Abbe-only dispersion model.         ║
 * ║                                                                    ║
 * ║  No sensor cover glass, filter, dummy plane, or mechanical part   ║
 * ║  is included.                                                       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "samsung-30mm-f2",
  maker: "Samsung",
  name: "SAMSUNG 30mm f/2",
  subtitle: "US 2010/0149663 A1 Example 1 — Samsung Digital Imaging / Min Heu",

  catalog: {
    lensMounts: ["samsung-nx"],
    imageFormat: "aps-c",
    specs: ["5 ELEMENTS / 5 GROUPS", "DESIGN f = 30.756 mm", "DESIGN f/2.07", "2ω = 50.66°", "1 ASPHERICAL SURFACE"],
    elementCount: 5,
    groupCount: 5,
    focalLengthMm: { marketing: 30, design: 30.7560033 },
    fNumber: { marketing: 2, design: 2.07 },
  },

  source: {
    patentNumber: "US 2010/0149663 A1",
    example: { label: "Embodiment 1", id: "1" },
    patentYear: 2010,
    authors: ["Min Heu"],
    assignees: ["Samsung Digital Imaging Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.6968,
      vd: 55.5,
      focalLengthMm: 27.37199,
      glass: "J-LAK14 catalog equivalent; production supplier unspecified",
      apd: false,
      role: "Front positive collector; concave surface faces the stop.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Negative Meniscus (1× Asph)",
      nd: 1.68384,
      vd: 31.6,
      focalLengthMm: -43.7789,
      glass: "Unmatched (684316 dense-flint class; vendor unresolved)",
      apd: false,
      role: "Front negative meniscus; aspherical rear surface faces the stop.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.78472,
      vd: 25.7,
      focalLengthMm: -12.59488,
      glass: "H-ZF13 catalog equivalent; production supplier unspecified",
      apd: false,
      role: "Strong rear-side negative meniscus immediately behind the stop.",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.8042,
      vd: 46.5,
      focalLengthMm: 20.06079,
      glass: "N-LASF44 catalog equivalent; production supplier unspecified",
      apd: false,
      role: "High-index positive meniscus paired across a narrow air gap with L3.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 40.8,
      focalLengthMm: 26.80181,
      glass: "S-LAH58 catalog equivalent; production supplier unspecified",
      apd: false,
      role: "Rear positive collector and final converging element.",
    },
  ],

  // Inferred rims from US 2010/0149663 A1, PDF p. 2, Fig. 1 (6.227 px/mm at 870 px long side).
  // Flat lands from cap to blank radius on 4A (6 to 7 mm), 6 (5.6 to 6.7 mm).
  surfaces: [
    { label: "1", R: 12.875, d: 3.34, sd: 9.4, medium: 1 },
    { label: "2", R: 35.4, d: 0.29, sd: 9.4 },
    { label: "3", R: 13.83, d: 1.85, sd: 7, medium: 2 },
    { label: "4A", R: 8.946, d: 4.25, sd: 7, rimCutDepthMm: 2.34, asphere: { K: 0.02, A4: 1.10721e-5, A6: 1.837e-7, A8: 0, A10: 0, A12: 0, A14: 0 } },
    { label: "STO", R: "flat", d: 5.4 },
    { label: "6", R: -8.3, d: 0.65, sd: 5.6, rimExtensionSd: 6.7, medium: 3 },
    { label: "7", R: -53.59, d: 0.22, sd: 6.7 },
    { label: "8", R: -37.47, d: 3.62, sd: 9.0, medium: 4 },
    { label: "9", R: -11.763, d: 0.12, sd: 9.0 },
    { label: "10", R: 206.3, d: 3.5, sd: 10.2, medium: 5 },
    { label: "11", R: -26.52, d: 21.35, sd: 10.2 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 21.350 mm air gap after surface 11 ends within 0.002 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 0.25,
    description:
      "Infinity focus only. The patent publishes only the infinity prescription, so focus travel is not modeled. " +
      "Samsung's 0.25 m minimum focus distance is product information only.",
  },

  aperture: { nominalFNumber: 2.07, fStops: [2.07, 2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22, blades: 7 },

  groups: [],
  doublets: [],

  layout: { scFill: 0.55, yScFill: 0.44 },
} satisfies LensDataV2Input;

export default LENS_DATA;
