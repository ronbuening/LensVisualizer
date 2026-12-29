/**
 * Hidden two-mirror fixture for state-dependent folded tracing.
 *
 * At infinity the f = 100 mm paraboloid at z = 75 has its focus at z = −25 mm.
 * The convex hyperboloid at z = 15 relays that focus to z = 95. Its focal
 * distances are 40 and 80 mm, so the eccentricity is 3 and the secondary's
 * magnification is 2. The system EFL is 200 mm and the 25 mm pupil gives f/8.
 *
 * At close focus the object is 10 m from the image plane (z = −9905 mm).
 * The Gaussian mirror equation puts the primary's finite focus at
 * z = 75 − 100 × 9980 / (9980 − 100). Solving 1/p − 1/q = 2/160 for the
 * same image plane, with p measured from that primary focus to the secondary
 * and q from the secondary to the image, moves the secondary 0.810533666 mm
 * toward the object. The stop, primary and image plane stay fixed.
 */

import type { LensDataV2Input } from "../../types/lensDataV2.js";

const LENS_DATA = {
  schema: 2,
  key: "reference-cassegrain-moving-focus",
  maker: "Reference",
  name: "REFERENCE Cassegrain Moving Focus",
  visible: false,

  catalog: {
    elementCount: 2,
    groupCount: 2,
    focalLengthMm: { design: 200 },
    fNumber: { design: 8 },
  },

  elements: [
    {
      id: 1,
      name: "M2",
      label: "Convex hyperboloidal secondary",
      type: "Convex First-Surface Mirror",
      nd: 1,
      vd: 0,
      span: ["SECB", "SEC"],
    },
    {
      id: 2,
      name: "M1",
      label: "Annular paraboloidal primary",
      type: "Annular Concave First-Surface Mirror",
      nd: 1,
      vd: 0,
      focalLengthMm: 100,
    },
  ],

  surfaces: [
    // The stop matches the primary rim and the secondary's shadow for an axial collimated beam.
    { label: "STO", R: "flat", sd: 12.5, innerSd: 6 },
    { label: "SECB", R: "flat", d: 1, sd: 6, medium: 1 },
    {
      label: "SEC",
      R: -160,
      sd: 6,
      asphere: { K: -9 },
      interaction: { type: "reflect", incidentSide: "rear", inactiveSide: "block", mirrorKind: "first-surface" },
    },
    {
      label: "M1",
      R: -200,
      d: 2,
      sd: 12.5,
      innerSd: 2.5,
      medium: 2,
      asphere: { K: -1 },
      interaction: { type: "reflect", incidentSide: "front", inactiveSide: "block", mirrorKind: "first-surface" },
    },
    { label: "M1B", R: "flat", d: 0, sd: 12.5, innerSd: 2.5 },
  ],
  sensorStack: {
    source: "none",
    note: "This reference tests image formation in a folded optical path. It specifies no camera stack.",
  },

  focus: {
    closeFocusM: 10,
    keyframes: [0, 1],
    description: "The secondary moves toward the object to focus at 10 m from the fixed image plane.",
  },
  gaps: {
    STO: { values: [[14, 13.189466334]] },
    SEC: { values: [[60, 60.810533666]] },
  },

  aperture: { nominalFNumber: 8, fStops: [8, 11], maxFNumber: 11 },
  projection: { kind: "rectilinear", fullFieldDeg: 1, maxTraceFieldDeg: 0.5 },
  opticalPath: { surfaceOrder: ["STO", "SEC", "M1", "SEC"], imagePlane: { z: 95 } },

  groups: [
    { text: "M2", fromSurface: "SECB", toSurface: "SEC" },
    { text: "M1", fromSurface: "M1", toSurface: "M1B" },
  ],
  layout: { scFill: 0.62, yScFill: 0.5 },
} satisfies LensDataV2Input;

export default LENS_DATA;
