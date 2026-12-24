import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Carl Zeiss Distagon 60mm f/5.6 Hasselblad F — E1         ║
 * ║ provisional infinity                                                 ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "zeiss-distagon60-f56-ch321571-e1-private",
  maker: "Carl Zeiss Oberkochen",
  name: "Carl Zeiss Distagon 60mm f/5.6 Hasselblad F — E1 provisional infinity",
  subtitle: "1954 six-element F 1600F/1000F, CH321571 E1; not later C/CB; inferred iris/rims",
  visible: false,

  catalog: {
    imageFormat: "6x6",
    imageCircleMm: 80.61017305526642,
    specs: [
      "First-generation 1954 six-element Distagon; not later seven-element C/CB",
      "CH321571 signed powered geometry scaled once by59.5; source image plane preserved",
      "E1 exact database/Cavina association provisional: E2 silhouette near tie and closer production BFL",
      "Iris location estimated from OEM section; clear optical radii estimated from drawing, not certified clear apertures",
      "Infinity only, no signed finite motion; retail0.5m not simulated",
    ],
    elementCount: 6,
    groupCount: 4,
    focalLengthMm: { marketing: 60, design: 59.5 },
    fNumber: { marketing: 5.6, design: 5.6 },
  },

  source: {
    patentNumber: "CH 321571 A",
    example: { label: "Example 1", id: "1" },
    patentYear: 1957,
    authors: ["Günther Lange"],
    assignees: ["Carl Zeiss"],
    errata: [],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "L1",
      type: "Lens element",
      nd: 1.55232,
      vd: 63.5,
      indexReference: "d",
      glass: "Signed nd/Vd; no production melt substitution",
      diagramLabel: "L1",
    },
    {
      id: 2,
      name: "L2",
      label: "L2",
      type: "Lens element",
      nd: 1.62299,
      vd: 58.1,
      indexReference: "d",
      glass: "Signed nd/Vd; no production melt substitution",
      diagramLabel: "L2",
    },
    {
      id: 3,
      name: "L3",
      label: "L3",
      type: "Lens element",
      nd: 1.62045,
      vd: 38,
      indexReference: "d",
      glass: "Signed nd/Vd; no production melt substitution",
      diagramLabel: "L3",
    },
    {
      id: 4,
      name: "L4",
      label: "L4",
      type: "Lens element",
      nd: 1.72342,
      vd: 38,
      indexReference: "d",
      glass: "Signed nd/Vd; no production melt substitution",
      diagramLabel: "L4",
    },
    {
      id: 5,
      name: "L5",
      label: "L5",
      type: "Lens element",
      nd: 1.6014,
      vd: 38.3,
      indexReference: "d",
      glass: "Signed nd/Vd; no production melt substitution",
      diagramLabel: "L5",
    },
    {
      id: 6,
      name: "L6",
      label: "L6",
      type: "Lens element",
      nd: 1.63854,
      vd: 55.5,
      indexReference: "d",
      glass: "Signed nd/Vd; no production melt substitution",
      diagramLabel: "L6",
    },
  ],
  surfaces: [
    { label: "1", R: 43.0004715, d: 1.1394250000000001, sd: 15, medium: 1 },
    { label: "2", R: 18.133101, d: 14.732795, sd: 15 },
    { label: "3", R: 48.247598, d: 3.7746799999999996, sd: 8.5, medium: 2 },
    { label: "4", R: -135.983085, d: 0.376635, sd: 8.5 },
    { label: "5", R: 14.823949, d: 4.914105, sd: 7.2, medium: 3 },
    { label: "6", R: -43.6236745, d: 1.109675, sd: 7.2, medium: 4 },
    { label: "7", R: 13.0236575, d: 2.8621433749999987, sd: 7.2 },
    { label: "STO", R: "flat", d: 1.8538266250000008 },
    { label: "8", R: -43.0004715, d: 0.79254, sd: 7.6, medium: 5 },
    { label: "9", R: 15.256870999999999, d: 5.300855, sd: 7.6, medium: 6 },
    { label: "10", R: -21.8633345, d: 66.521, sd: 7.6 },
  ],

  focus: { closeFocusM: 1000000000000000, description: "Infinity only; no finite source poses" },
  gaps: {},

  aperture: { nominalFNumber: 5.6, fStops: [5.6, 8, 11, 16, 22], maxFNumber: 22 },

  projection: { kind: "rectilinear", fullFieldDeg: 65, maxTraceFieldDeg: 32.5 },

  layout: { scFill: 0.55, yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
