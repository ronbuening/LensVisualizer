import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Carl Zeiss Arriflex Distagon 35mm f/1.2 T1.4 — E5        ║
 * ║ provisional infinity                                                 ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "zeiss-arriflex-distagon35-f12-t14-us4089591-e5-private",
  maker: "Carl Zeiss Oberkochen",
  name: "Carl Zeiss Arriflex Distagon 35mm f/1.2 T1.4 — E5 provisional infinity",
  subtitle: "Early T1.4 8/6 SuperSpeed, not claimed T1.3 equivalent; signed f/1.24, total-sag asphere, estimated iris/rims",
  visible: false,

  catalog: {
    imageFormat: "35mm-cinema",
    imageCircleMm: 30,
    specs: [
      "Original ARRI T1.4 catalog311-127, front engravingf1.2; laterT1.3 equivalence not established",
      "OEM Arri Heavy Duty steel Bayonet Lock mount for35BL/35IIC; taxonomy omitted rather than mislabeledStandard orPL",
      "E5 signed headerf1.24, TableIIintendedf1.23; geometric model keeps header, Tstop not equated withfnumber",
      "Original total-sag asphere at sourceS8, purequadratic baseK−1 plus scaled coefficients; no spherical higher-order double count",
      "Academy22x16 and OEMfull18x24cine; circle30mm, source45.5degree field tested separately; not36x24stills",
      "Iris inferred from exact OEM marker, all clear radii estimated; no supported finite motion or retail15inch cam claim",
    ],
    elementCount: 8,
    groupCount: 6,
    focalLengthMm: { marketing: 35, design: 35 },
    fNumber: { marketing: 1.2, design: 1.24 },
  },

  source: {
    patentNumber: "US 4,089,591 A",
    example: { label: "Example 5", id: "5" },
    patentYear: 1978,
    authors: ["Erhard Glatzel", "Heinz Zajadatz"],
    assignees: ["Carl Zeiss Stiftung"],
    errata: [
      {
        status: "unresolved",
        note: "E5 headerf1.24 vs TableIIintendedf1.23 and retailfrontf1.2/T1.4 are separate. No signed stop radius/SDs or finite states. E5 frontasphereRnormalized−51.95926, not E3−51.95935.",
      },
    ],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "L1",
      type: "Lens element",
      nd: 1.61772,
      vd: 49.78,
      indexReference: "d",
      glass: "Literal signed nd/Vd, production melt not verified",
      diagramLabel: "L1",
    },
    {
      id: 2,
      name: "L2",
      label: "L2",
      type: "Lens element",
      nd: 1.78831,
      vd: 47.37,
      indexReference: "d",
      glass: "Literal signed nd/Vd, production melt not verified",
      diagramLabel: "L2",
    },
    {
      id: 3,
      name: "L3",
      label: "L3",
      type: "Lens element",
      nd: 1.78831,
      vd: 47.37,
      indexReference: "d",
      glass: "Literal signed nd/Vd, production melt not verified",
      diagramLabel: "L3",
    },
    {
      id: 4,
      name: "L4",
      label: "L4",
      type: "Lens element",
      nd: 1.71736,
      vd: 29.52,
      indexReference: "d",
      glass: "Literal signed nd/Vd, production melt not verified",
      diagramLabel: "L4",
    },
    {
      id: 5,
      name: "L5",
      label: "L5",
      type: "Lens element",
      nd: 1.54814,
      vd: 45.75,
      indexReference: "d",
      glass: "Literal signed nd/Vd, production melt not verified",
      diagramLabel: "L5",
    },
    {
      id: 6,
      name: "L6",
      label: "L6",
      type: "Lens element",
      nd: 1.7618,
      vd: 26.95,
      indexReference: "d",
      glass: "Literal signed nd/Vd, production melt not verified",
      diagramLabel: "L6",
    },
    {
      id: 7,
      name: "L7",
      label: "L7",
      type: "Lens element",
      nd: 1.78831,
      vd: 47.37,
      indexReference: "d",
      glass: "Literal signed nd/Vd, production melt not verified",
      diagramLabel: "L7",
    },
    {
      id: 8,
      name: "L8",
      label: "L8",
      type: "Lens element",
      nd: 1.78831,
      vd: 47.37,
      indexReference: "d",
      glass: "Literal signed nd/Vd, production melt not verified",
      diagramLabel: "L8",
    },
  ],
  surfaces: [
    { label: "1", R: 271.88875, d: 2.46015, sd: 23.56, medium: 1 },
    { label: "2", R: 37.0545, d: 21.224735, sd: 20.15 },
    { label: "3", R: 53.47965, d: 9.261700000000001, sd: 20.15, medium: 2 },
    { label: "4", R: -146.45085, d: 0.09646, sd: 18.6 },
    { label: "5", R: 34.4778, d: 8.39342, sd: 18.6, medium: 3 },
    { label: "6", R: -497.63315, d: 7.380415, sd: 18.6, medium: 4 },
    { label: "7", R: 30.0727, d: 4.675834903622153, sd: 17.05 },
    { label: "STO", R: "flat", d: 2.492340096377845 },
    {
      label: "8",
      R: -1818.5741,
      d: 1.833055,
      sd: 12.09,
      medium: 5,
      asphere: { K: -1, A4: -0.000026780767346938775, A6: 0 },
    },
    { label: "9", R: 31.628800000000002, d: 5.692085, sd: 12.1 },
    { label: "10", R: -28.80115, d: 1.4471450000000001, sd: 12.1, medium: 6 },
    { label: "11", R: 33.50025, d: 7.23569, sd: 13.02, medium: 7 },
    { label: "12", R: -28.59535, d: 0.09646, sd: 13.02 },
    { label: "13", R: 51.211299999999994, d: 4.24494, sd: 13.02, medium: 8 },
    { label: "14", R: -75.00254999999999, d: 25.1244, sd: 13.33 },
  ],

  focus: {
    closeFocusM: 1000000000000000,
    description: "Infinity only; no signed finite rows, retail15inches not a modeled focus law",
  },
  gaps: {},

  aperture: { nominalFNumber: 1.24, fStops: [1.24, 2, 2.8, 4, 5.6, 8, 11], maxFNumber: 11 },

  projection: { kind: "rectilinear", fullFieldDeg: 45.5, maxTraceFieldDeg: 22.75 },

  layout: { scFill: 0.55, yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
