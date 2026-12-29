import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║          LENS DATA — Nikon AI Nikkor 45mm f/2.8P                   ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║  Data source: JP 2003-005030 A, Example 6 (Nikon / K. Ōshita).     ║
 * ║  Compact all-spherical Tessar-type standard lens.                  ║
 * ║  4 elements / 3 groups, 0 aspherical surfaces.                     ║
 * ║  Focus: unit focusing; only the rear image-space gap changes.      ║
 * ║                                                                    ║
 * ║  NOTE ON SCALING:                                                  ║
 * ║    Patent prescription is normalized to f = 100.000. All radii,    ║
 * ║    thicknesses, back focus, and inferred semi-diameters are scaled  ║
 * ║    ×0.45 to the production 45 mm focal-length class.               ║
 * ║                                                                    ║
 * ║  NOTE ON SURFACE LABELS:                                           ║
 * ║    The patent table includes the aperture stop as row 3. The data   ║
 * ║    file labels it STO and preserves the remaining patent row        ║
 * ║    numbering as surfaces 4–8.                                      ║
 * ║                                                                    ║
 * ║  NOTE ON SEMI-DIAMETERS:                                           ║
 * ║    The patent does not publish clear semi-diameters. Values below   ║
 * ║    were estimated by paraxial marginal/chief-ray tracing at the     ║
 * ║    patent field and aperture, then constrained by element edge      ║
 * ║    thickness and cross-gap sag checks. Corner wide-open rays are    ║
 * ║    allowed to vignette rather than forcing impossible rear-doublet  ║
 * ║    diameters.                                                      ║
 * ║                                                                    ║
 * ║  IMPORTANT: This file describes ONLY the optical design:           ║
 * ║    ✓ Glass elements and surfaces from front element to image plane ║
 * ║    ✓ Aperture stop and unit-focus rear spacing                     ║
 * ║    ✗ No filters, sensor glass, mechanical barrel, or parent design ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-ai-nikkor-45mm-f28-p",
  maker: "Nikon",
  name: "NIKON AI NIKKOR 45mm f/2.8 P",
  subtitle: "JP 2003-005030 A Example 6 — Nikon / Kōichi Ōshita",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: ["4 elements / 3 groups", "f ≈ 45.0 mm", "f/2.8 (patent FNO 2.88)", "2ω = 50.3° patent", "all-spherical"],
    elementCount: 4,
    groupCount: 3,
    focalLengthMm: { marketing: 45, design: 44.9999 },
    fNumber: { marketing: 2.8, design: 2.88 },
  },

  source: {
    patentNumber: "JP 2003-005030 A",
    example: { label: "Example 6", id: "6" },
    patentYear: 2003,
    authors: ["Kouichi Ohshita"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Positive Meniscus",
      nd: 1.816,
      vd: 46.63,
      focalLengthMm: 28.043,
      glass: "S-LAH59 spectral proxy (OHARA catalog; production supplier unconfirmed)",
      apd: false,
      role: "High-index front positive collector; weak rear curvature keeps spherical aberration in check with the forward stop.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.68893,
      vd: 31.07,
      focalLengthMm: -18.074,
      glass: "S-TIM28 spectral proxy (OHARA catalog; production supplier unconfirmed)",
      apd: false,
      role: "Central biconcave diverging element; its rear surface is one of the principal field-flattening surfaces.",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Biconcave Negative",
      nd: 1.68893,
      vd: 31.07,
      focalLengthMm: -34.078,
      glass: "S-TIM28 spectral proxy (OHARA catalog; production supplier unconfirmed)",
      apd: false,
      role: "Negative front member of the rear cemented doublet; shares the same flint as L2.",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Biconvex Positive",
      nd: 1.883,
      vd: 40.77,
      focalLengthMm: 16.018,
      glass: "S-LAH58 spectral proxy (OHARA catalog; production supplier unconfirmed)",
      apd: false,
      role: "Very high-index positive rear element; provides rear-group convergence and supports Petzval correction at the cemented interface.",
      cemented: "D1",
    },
  ],

  surfaces: [
    { label: "1", R: 22.1346, d: 3.911085, sd: 10.1, medium: 1 },
    { label: "2", R: 623.04723, d: 1.564425, sd: 10.1 },
    { label: "STO", R: "flat", d: 1.759995 },
    { label: "4", R: -32.008455, d: 1.271115, sd: 8.2, medium: 2 },
    { label: "5", R: 20.709495, d: 3.422205, sd: 8.2 },
    { label: "6", R: -105.695595, d: 1.271115, sd: 9.8, medium: 3 },
    { label: "7", R: 30.329415, d: 4.30218, sd: 9.7, medium: 4 },
    { label: "8", R: -24.740865, sd: 9.95 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 37.927 mm air gap after surface 8 ends within 0.001 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 0.45,
    description:
      "Unit focusing: the whole optical cell extends about 5.73 mm from infinity to Nikon's 0.45 m minimum focus distance.",
  },

  gaps: { "8": { label: "BF", values: [[37.92726, 43.66026]] } },

  aperture: {
    nominalFNumber: 2.88,
    fStops: [2.88, 4, 5.6, 8, 11, 16, 22],
    maxFNumber: 22,
    blades: 7,
    bladeRoundedness: 1,
  },

  groups: [
    { text: "G1", fromSurface: "1", toSurface: "2" },
    { text: "G2", fromSurface: "4", toSurface: "5" },
    { text: "G3", fromSurface: "6", toSurface: "8" },
  ],
  doublets: [{ text: "D1", fromSurface: "6", toSurface: "8" }],

  layout: { scFill: 0.42, yScFill: 0.38 },
} satisfies LensDataV2Input;

export default LENS_DATA;
