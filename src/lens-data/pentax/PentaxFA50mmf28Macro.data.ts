import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — smc Pentax-D FA Macro50mm f/2.8 — fixed1:1 source        ║
 * ║ reference                                                            ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "pentax-d-fa-macro-50mm-f28-us4923292-e2-life-size",
  maker: "Pentax",
  name: "smc Pentax-D FA Macro50mm f/2.8 — fixed1:1 source reference",
  subtitle: "Provisional source-associated life-size state only; infinity and focus travel unqualified",
  visible: true,

  catalog: {
    lensMounts: ["pentax-k"],
    imageFormat: "135-full-frame",
    imageCircleMm: 43.28,
    specs: [
      "Fixed1:1 signed E2 state only; no continuous focus or infinity qualification",
      "All signed optical rows retained; D11=12.75mm, BF=68.82mm",
      "Physical iris radius inherited from source infinityf2.8 geometry, not enlarged",
      "Local Gaussian entrance f-number2.6605308202809295 keeps identical7.3543189mm iris; working image-sidef4.738",
      "Approximate OEM contour association and MFD corroboration, not exact retail formula",
      "Infinity source meridional-curve mismatch retained in diagnostic, not concealed",
      "Reference d-line only; no photopic or vendor-glass identity claim",
      "Local Gaussian aperture labels are derived at the finite state; source nominalf2.8 is the infinity reference, physical iris unchanged",
      "No olderFA equivalence, factory production formula, infinity or continuous-focus performance asserted",
    ],
    elementCount: 8,
    groupCount: 7,
    focalLengthMm: { marketing: 50, design: 47.517697919601225 },
    fNumber: { marketing: 2.8, design: 2.6605308202809295 },
    closeFocusM: { marketing: 0.195 },
  },

  source: {
    patentNumber: "US 4,923,292 A",
    example: { label: "Example 2", id: "2" },
    patentYear: 1990,
    authors: ["Hirofumi Matsuo"],
    assignees: ["Asahi Kogaku Kogyo Kabushiki Kaisha"],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Source E2 element1",
      type: "Signed source lens",
      nd: 1.62012,
      vd: 49.6,
      indexReference: "d",
      glass: "Signed source Nd/Vd; factory melt and partial dispersion unspecified",
    },
    {
      id: 2,
      name: "L2",
      label: "Source E2 element2",
      type: "Signed source lens",
      nd: 1.6968,
      vd: 55.5,
      indexReference: "d",
      glass: "Signed source Nd/Vd; factory melt and partial dispersion unspecified",
    },
    {
      id: 3,
      name: "L3",
      label: "Source E2 element3",
      type: "Signed source lens",
      nd: 1.5927,
      vd: 35.3,
      indexReference: "d",
      glass: "Signed source Nd/Vd; factory melt and partial dispersion unspecified",
    },
    {
      id: 4,
      name: "L4",
      label: "Source E2 element4",
      type: "Signed source lens",
      nd: 1.69895,
      vd: 30.1,
      indexReference: "d",
      glass: "Signed source Nd/Vd; factory melt and partial dispersion unspecified",
      cemented: "C1",
    },
    {
      id: 5,
      name: "L5",
      label: "Source E2 element5",
      type: "Signed source lens",
      nd: 1.6968,
      vd: 55.5,
      indexReference: "d",
      glass: "Signed source Nd/Vd; factory melt and partial dispersion unspecified",
      cemented: "C1",
    },
    {
      id: 6,
      name: "L6",
      label: "Source E2 element6",
      type: "Signed source lens",
      nd: 1.79952,
      vd: 42.2,
      indexReference: "d",
      glass: "Signed source Nd/Vd; factory melt and partial dispersion unspecified",
    },
    {
      id: 7,
      name: "L7",
      label: "Source E2 element7",
      type: "Signed source lens",
      nd: 1.6935,
      vd: 53.2,
      indexReference: "d",
      glass: "Signed source Nd/Vd; factory melt and partial dispersion unspecified",
    },
    {
      id: 8,
      name: "L8",
      label: "Source E2 element8",
      type: "Signed source lens",
      nd: 1.60323,
      vd: 42.3,
      indexReference: "d",
      glass: "Signed source Nd/Vd; factory melt and partial dispersion unspecified",
    },
  ],
  surfaces: [
    { label: "S1", R: 61.748, d: 1.5, sd: 17.8, medium: 1 },
    { label: "S2", R: 28.608, d: 14.34, sd: 17.8 },
    { label: "S3", R: 26.525, d: 4.94, sd: 13.5, medium: 2 },
    { label: "S4", R: 197.685, d: 7.57, sd: 13.5 },
    { label: "S5", R: 18.425, d: 3.79, sd: 9, medium: 3 },
    { label: "S6", R: 13.55, d: 6.03, sd: 9 },
    { label: "STO", R: "flat", d: 6.03 },
    { label: "S7", R: -12.947, d: 1.3, sd: 10.3, medium: 4 },
    { label: "S8", R: 129.576, d: 5.05, sd: 10.3, medium: 5 },
    { label: "S9", R: -17.827, d: 0.05, sd: 10.3 },
    { label: "S10", R: 67.312, d: 3.68, sd: 12.5, medium: 6 },
    { label: "S11", R: -59.77, d: 12.75, sd: 12.5 },
    { label: "S12", R: 125.474, d: 1.3, sd: 13.5, medium: 7 },
    { label: "S13", R: 34.56, d: 3.72, sd: 13.5 },
    { label: "S14", R: 171.423, d: 3, sd: 14, medium: 8 },
    { label: "S15", R: -90, d: 68.82, sd: 14 },
  ],

  focus: {
    closeFocusM: 0.19460809182159808,
    range: { kind: "fixed" },
    description: "Signed source life-size configuration only. SourceMagnification1:1 determines object conjugate, rounded to50.75mm from front vertex by native audit. No focus travel or infinity enabled.",
    conjugates: [
      {
        zoomStation: 0,
        keyframe: 0,
        objectDistanceMm: 50.75,
        distanceReference: "first-surface",
        sourceMagnification: "1:1",
        source: "US4923292A Example2 p4 table: d11=12.75mm andBF68.82mm explicitly for a life-size shot (1×); source drawing description p2 explicitly says Fig6 is life-size. Object distance is solved from this magnification and signed rows; not printed or borrowed from OEM MFD. Native magnification audit solves50.7451746mm for the exact printed1:1 ratio; entered50.75mm to0.01mm per sourceMagnification protocol, retaining resulting signed-plane defocus. The paraxial in-focus distance50.7380918mm and beta−1.000149 remain separately reported.",
      },
    ],
  },
  gaps: {},

  aperture: { nominalFNumber: 2.6605308202809295, fStops: [2.6605308202809295, 4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32 },

  sensorStack: { source: "unresolved", note: "No source camera-side stack signed; no generic plate added", profile: null },

  layout: { scFill: 0.6, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
