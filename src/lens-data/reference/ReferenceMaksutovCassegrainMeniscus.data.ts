import type { LensDataV2Input } from "../../types/lensDataV2.js";

const PRIMARY_RADIUS_MM = -197.475701279528;

/**
 * Hidden regression fixture for folded systems with a refractive meniscus
 * ahead of a Cassegrain-style primary/secondary mirror pair.
 *
 * Per unit entrance height the paraxial ray reaches the primary at height
 * 1.05 with slope +0.000634220. Its unfolded slope after reflection is
 * -0.01, so the 105 mm to focus divides into 35 mm back to the flat
 * secondary and 70 mm to z = 135. The 25 mm entrance pupil gives f/4
 * at 100 mm EFL. The first SEC crossing checks clearance of the opaque
 * back of the secondary. Only the return crossing reflects.
 */

const LENS_DATA = {
  schema: 2,
  key: "reference-maksutov-cassegrain-meniscus",
  maker: "Reference",
  name: "REFERENCE Maksutov Cassegrain Meniscus",
  subtitle: "Hidden folded-path meniscus fixture",
  visible: false,

  catalog: {
    specs: ["MENISCUS CORRECTOR", "CASSEGRAIN-STYLE", "ANNULAR PRIMARY", "BACK FOCUS"],
    elementCount: 3,
    groupCount: 3,
    focalLengthMm: { marketing: 100, design: 100 },
    fNumber: { marketing: 4, design: 4 },
  },

  source: { patentYear: 2026 },

  elements: [
    {
      id: 1,
      name: "MEN",
      label: "Diverging meniscus corrector",
      type: "Negative Meniscus",
      nd: 1.5168,
      vd: 64.2,
      focalLengthMm: -1576.74058793193,
      glass: "N-BK7 reference crown",
      apd: false,
      role: "Diverging refractive corrector placed ahead of the folded mirror train.",
      span: ["MEN1", "MEN2"],
    },
    {
      id: 2,
      name: "M2",
      label: "Central secondary mirror",
      type: "Flat First-Surface Mirror",
      nd: 1.0,
      vd: 0,
      glass: "Aluminized front surface",
      apd: false,
      role: "Central secondary that blocks the incoming core and reflects the returning primary beam.",
      span: ["SEC", "SECB"],
    },
    {
      id: 3,
      name: "M1",
      label: "Annular primary mirror",
      type: "Annular Concave First-Surface Mirror",
      nd: 1.0,
      vd: 0,
      focalLengthMm: -PRIMARY_RADIUS_MM / 2,
      glass: "Aluminized annular front surface",
      apd: false,
      role: "Spherical primary mirror with a central hole for the back-focus beam.",
      span: ["M1", "M1B"],
    },
  ],

  surfaces: [
    { label: "STO", R: "flat", d: 10, sd: 12.5 },
    { label: "MEN1", R: 300, d: 4, sd: 30, medium: 1 },
    { label: "MEN2", R: 218.276209663094, d: 51, sd: 30 },
    {
      label: "SEC",
      R: "flat",
      d: 0.5,
      sd: 9.203,
      medium: 2,
      interaction: { type: "reflect", incidentSide: "rear", inactiveSide: "block", mirrorKind: "first-surface" },
    },
    // Across the ±4° field the inbound ray can move inward by less than 0.08 mm over the backing thickness.
    { label: "SECB", R: "flat", d: 34.5, sd: 9.12, medium: 2 },
    {
      label: "M1",
      R: PRIMARY_RADIUS_MM,
      d: 2,
      sd: 30,
      innerSd: 8.1,
      medium: 3,
      interaction: { type: "reflect", incidentSide: "front", inactiveSide: "block", mirrorKind: "first-surface" },
    },
    { label: "M1B", R: "flat", d: 0, sd: 30, innerSd: 8.1, medium: 3 },
  ],
  sensorStack: {
    source: "none",
    note: "This reference tests image formation in a folded optical path. It specifies no camera stack.",
  },

  focus: { closeFocusM: 10 },

  aperture: { nominalFNumber: 4, fStops: [4, 5.5], maxFNumber: 5.5 },

  projection: { kind: "rectilinear", fullFieldDeg: 8, maxTraceFieldDeg: 4 },

  opticalPath: {
    surfaceOrder: ["MEN1", "MEN2", "SEC", "M1", "SEC"],
    imagePlane: { z: 135, label: "IMG" },
    maxInteractions: 12,
  },

  groups: [
    { text: "Corrector", fromSurface: "MEN1", toSurface: "MEN2" },
    { text: "M2", fromSurface: "SEC", toSurface: "SECB" },
    { text: "M1", fromSurface: "M1", toSurface: "M1B" },
  ],
  doublets: [],

  layout: { scFill: 0.62, yScFill: 0.5 },

  rays: { rayLeadFrac: 0.25 },
} satisfies LensDataV2Input;

export default LENS_DATA;
