import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Leitz Summitar50mm f/2 — DE685572 scalar reference       ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "leitz-summitar50-f2-de685572-scalar-reference",
  maker: "Leitz",
  name: "Leitz Summitar50mm f/2 — DE685572 scalar reference",
  visible: false,

  catalog: {
    lensMounts: ["leica-ltm"],
    imageFormat: "135-full-frame",
    imageCircleMm: 43.28,
    specs: [
      "Provisional ordinary seven-element Summitar family association, not exact factory prescription",
      "Literal normalizedf1 prescription at disclosed50mm scale; no forced power or missing image-plane claim",
      "Infinity plane derived from original scalar matrix; source publishes no back focus",
      "Printed central iris split0.116/0.091 preserved; F2-derived iris opening and figure-estimated caps",
      "Original spectral line unprinted. Native d coordinate is a computational assumption only; scalar monochromatic results are conditional",
      "No dispersion, photopic or measured production performance claim; no finite or collapsible mechanics",
      "Patent about50deg field and maker45deg are different literals; no factory corner-performance parity",
      "No rear glass or generic sensor stack",
    ],
    elementCount: 7,
    groupCount: 4,
    focalLengthMm: { marketing: 50, design: 49.99459521505891 },
    fNumber: { marketing: 2, design: 2 },
  },

  source: {
    patentNumber: "DE 685572 C",
    example: { label: "Sole example", id: null },
    patentYear: 1939,
    authors: [],
    assignees: ["Ernst Leitz"],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Literal scalar glass 1",
      type: "Unmatched source glass",
      nd: 1.5338,
      indexReference: "d",
      indexReferenceNote: "Original Glasart table supplies index/dispersion pairs without naming a spectral line. d is an explicit computational587.5618nm coordinate assumption only, not historical helium-d identification. No V or invented dispersion is attached. See audit for literal second values and conditional MTF scope.",
      glass: "Literal original glass index; spectral line unspecified",
      cemented: "C1",
    },
    {
      id: 2,
      name: "L2",
      label: "Literal scalar glass 2",
      type: "Unmatched source glass",
      nd: 1.6727,
      indexReference: "d",
      indexReferenceNote: "Original Glasart table supplies index/dispersion pairs without naming a spectral line. d is an explicit computational587.5618nm coordinate assumption only, not historical helium-d identification. No V or invented dispersion is attached. See audit for literal second values and conditional MTF scope.",
      glass: "Literal original glass index; spectral line unspecified",
      cemented: "C1",
    },
    {
      id: 3,
      name: "L3",
      label: "Literal scalar glass 3",
      type: "Unmatched source glass",
      nd: 1.67,
      indexReference: "d",
      indexReferenceNote: "Original Glasart table supplies index/dispersion pairs without naming a spectral line. d is an explicit computational587.5618nm coordinate assumption only, not historical helium-d identification. No V or invented dispersion is attached. See audit for literal second values and conditional MTF scope.",
      glass: "Literal original glass index; spectral line unspecified",
      cemented: "C2",
    },
    {
      id: 4,
      name: "L4",
      label: "Literal scalar glass 4",
      type: "Unmatched source glass",
      nd: 1.6645,
      indexReference: "d",
      indexReferenceNote: "Original Glasart table supplies index/dispersion pairs without naming a spectral line. d is an explicit computational587.5618nm coordinate assumption only, not historical helium-d identification. No V or invented dispersion is attached. See audit for literal second values and conditional MTF scope.",
      glass: "Literal original glass index; spectral line unspecified",
      cemented: "C2",
    },
    {
      id: 5,
      name: "L5",
      label: "Literal scalar glass 5",
      type: "Unmatched source glass",
      nd: 1.5673,
      indexReference: "d",
      indexReferenceNote: "Original Glasart table supplies index/dispersion pairs without naming a spectral line. d is an explicit computational587.5618nm coordinate assumption only, not historical helium-d identification. No V or invented dispersion is attached. See audit for literal second values and conditional MTF scope.",
      glass: "Literal original glass index; spectral line unspecified",
      cemented: "C3",
    },
    {
      id: 6,
      name: "L6",
      label: "Literal scalar glass 6",
      type: "Unmatched source glass",
      nd: 1.6204,
      indexReference: "d",
      indexReferenceNote: "Original Glasart table supplies index/dispersion pairs without naming a spectral line. d is an explicit computational587.5618nm coordinate assumption only, not historical helium-d identification. No V or invented dispersion is attached. See audit for literal second values and conditional MTF scope.",
      glass: "Literal original glass index; spectral line unspecified",
      cemented: "C3",
    },
    {
      id: 7,
      name: "L7",
      label: "Literal scalar glass 7",
      type: "Unmatched source glass",
      nd: 1.6074,
      indexReference: "d",
      indexReferenceNote: "Original Glasart table supplies index/dispersion pairs without naming a spectral line. d is an explicit computational587.5618nm coordinate assumption only, not historical helium-d identification. No V or invented dispersion is attached. See audit for literal second values and conditional MTF scope.",
      glass: "Literal original glass index; spectral line unspecified",
    },
  ],
  surfaces: [
    { label: "1", R: 34.43, d: 5.4, sd: 14, medium: 1 },
    { label: "2", R: -61.480000000000004, d: 1.5, sd: 14, medium: 2 },
    { label: "3", R: -978.2500000000001, d: 0.1, sd: 14 },
    { label: "4", R: 16.625, d: 4.9, sd: 12.5, medium: 3 },
    { label: "5", R: 23.115, d: 1.5, sd: 12, medium: 4 },
    { label: "6", R: 11.755, d: 5.800000000000001, sd: 9.4 },
    { label: "STO", R: "flat", d: 4.55 },
    { label: "7", R: -14.115, d: 1.5, sd: 9.2, medium: 5 },
    { label: "8", R: 44.265, d: 5.4, sd: 11, medium: 6 },
    { label: "9", R: -18.935, d: 0.1, sd: 11 },
    { label: "10", R: -978.2500000000001, d: 2.45, sd: 12, medium: 7 },
    { label: "11", R: -33.545, d: 34.19145058516826, sd: 12 },
  ],

  focus: {
    closeFocusM: 1000000000,
    description: "Infinity source reference only. Rear image distance34.19145059mm is independently derived, not printed or tuned. No source finite conjugate or focus law.",
  },
  gaps: {},

  aperture: { nominalFNumber: 2, fStops: [2], maxFNumber: 2 },

  sensorStack: { source: "unresolved", note: "No source plate; no generic stack" },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
