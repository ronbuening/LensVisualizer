import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — ISCO-Göttingen Westrogon 24mm f/4 — CH352160A            ║
 * ║ representative                                                       ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "isco-westrogon24mm-f4-ch352160-provisional",
  maker: "ISCO",
  name: "ISCO-Göttingen Westrogon 24mm f/4 — CH352160A representative",
  subtitle: "Provisional source association; nominal0.24 scale, printed plane, d-line infinity only",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.266615305567875,
    specs: [
      "Provisional PtP-associated CH352160A sole-example representative, equivalent DE1063826B. Eight elements/six groups agree with period production specifications; exact factory prescription is not established.",
      "Nominal0.24 scale retained without focal-length renormalization: calculated24.012462mm. Historian0.2477 scale is not adopted as a factory dimension.",
      "Original Swiss/German facsimile tables print f4 and R12-34.86. The identical-glass US2878724 counterpart prints f3; publication difference retained, no silent aperture substitution.",
      "Signed image-plane36.552mm retained; derived d-line BFL36.592620mm leaves+40.620micron. No fitted glass or image-plane correction.",
      "D7 is explicitly iris space; midpoint location and physical radius4.884213mm are inferred for source f4. Quarter/three-quarter controls are separate diagnostics, not extra retail variants.",
      "All clear radii are inferred. Surface-specific tapered rims preserve the f4 axial pupil and native wide-field chiefs with positive separation; gap-sag0.92 is the smallest two-decimal allowance for R11=3.95mm, residual clearance0.178759mm. No signed rim or powered surface alteration.",
      "Secondary1960flyer tracing supports topology but has17.670px RMS common-scale contour residual; original production section and glass identity remain unverified. No exact OEM geometry or MTF parity claim.",
      "Retail82deg is contextual. At this conditional scale, actual native36x24mm corner requires42.1305deg half field; source says greater than80deg full. Raw mapping is not forced to the marketed angle.",
      "Printed-plane reference MTF is deliberately retained despite weak wide-open center/edge performance. Separate best-axial diagnostics apply-0.283091mm at f4 and-0.146896mm at f8; neither shift is authored into the model.",
      "Reference d-line infinity only: no calibrated photopic dispersion, supplier/melt identity, generic camera stack, finite travel or extrapolation to retail1.7ft focus. Circular and smaller simulated apertures are comparative, not measured blade geometry or factory minimum aperture.",
    ],
    elementCount: 8,
    groupCount: 6,
    focalLengthMm: { marketing: 24, design: 24.012461931078118 },
    fNumber: { marketing: 4, design: 4 },
    closeFocusM: { marketing: 0.5181600000000001 },
  },

  source: {
    patentNumber: "CH 352160 A",
    example: { label: "Sole example", id: null },
    patentYear: 1961,
    authors: ["Rudolf Solisch"],
    assignees: ["ISCO Optische Werke GmbH"],
    sdSource: "heuristic",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "L1",
      type: "Spherical source lens",
      nd: 1.4989,
      vd: 65.2,
      indexReference: "d",
      glass: "Signed nd/Vd only, partial dispersion and melt not identified",
    },
    {
      id: 2,
      name: "L2",
      label: "L2",
      type: "Spherical source lens",
      nd: 1.6989,
      vd: 30.1,
      indexReference: "d",
      glass: "Signed nd/Vd only, partial dispersion and melt not identified",
    },
    {
      id: 3,
      name: "L3",
      label: "L3",
      type: "Spherical source lens",
      nd: 1.5014,
      vd: 56.5,
      indexReference: "d",
      glass: "Signed nd/Vd only, partial dispersion and melt not identified",
    },
    {
      id: 4,
      name: "L4",
      label: "L4",
      type: "Spherical source lens",
      nd: 1.7387,
      vd: 28.2,
      indexReference: "d",
      glass: "Signed nd/Vd only, partial dispersion and melt not identified",
    },
    {
      id: 5,
      name: "L5",
      label: "L5",
      type: "Spherical source lens",
      nd: 1.4707,
      vd: 67.2,
      indexReference: "d",
      glass: "Signed nd/Vd only, partial dispersion and melt not identified",
    },
    {
      id: 6,
      name: "L6",
      label: "L6",
      type: "Spherical source lens",
      nd: 1.8069,
      vd: 25.5,
      indexReference: "d",
      glass: "Signed nd/Vd only, partial dispersion and melt not identified",
    },
    {
      id: 7,
      name: "L7",
      label: "L7",
      type: "Spherical source lens",
      nd: 1.7603,
      vd: 26.5,
      indexReference: "d",
      glass: "Signed nd/Vd only, partial dispersion and melt not identified",
    },
    {
      id: 8,
      name: "L8",
      label: "L8",
      type: "Spherical source lens",
      nd: 1.6385,
      vd: 55.5,
      indexReference: "d",
      glass: "Signed nd/Vd only, partial dispersion and melt not identified",
    },
  ],
  surfaces: [
    { label: "R1", R: 53.6376, d: 3.3912, sd: 35, medium: 1 },
    { label: "R2", R: 30.5448, d: 16.4736, sd: 27 },
    { label: "R3", R: 140.0856, d: 9.592799999999999, sd: 26, medium: 2 },
    { label: "R4", R: -69.7704, d: 3.3912, sd: 23, medium: 3 },
    { label: "R5", R: 23.256, d: 28.586399999999998, sd: 20.69 },
    { label: "R6", R: 32.510400000000004, d: 1.9392, sd: 9.17, medium: 4 },
    { label: "R7", R: -74.61599999999999, d: 1.9379999999999997, sd: 9.17 },
    { label: "STO", R: "flat", d: 1.9379999999999997 },
    { label: "R8", R: 10.2216, d: 2.52, sd: 6.66, medium: 5 },
    { label: "R9", R: "flat", d: 0.8712, sd: 6.66, medium: 6 },
    { label: "R10", R: 10.368, d: 2.2295999999999996, sd: 6.66 },
    { label: "R11", R: -6.7824, d: 1.164, sd: 3.95, medium: 7 },
    { label: "R12", R: -8.366399999999999, d: 0.096, sd: 5.5 },
    { label: "R13", R: -45.5448, d: 4.5552, sd: 10.44, medium: 8 },
    { label: "R14", R: -12.4032, d: 36.552, sd: 10.44 },
  ],

  focus: {
    closeFocusM: 1000000000000000,
    description: "Infinity reference only; retail1.7ft contextual; no signed finite spacing or validated focus schedule",
  },

  aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  projection: { kind: "rectilinear", fullFieldDeg: 82, maxTraceFieldDeg: 41 },

  sensorStack: { source: "unresolved", note: "Film lens; no source plate or invented generic stack", profile: null },

  layout: { scFill: 0.6, yScFill: 0.4 },
  checks: { gapSagFrac: 0.92 },
} satisfies LensDataV2Input;

export default LENS_DATA;
