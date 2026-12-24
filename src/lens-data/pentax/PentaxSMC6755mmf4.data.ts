import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — smc Pentax 67 55mm F4 late 8/7 — E3 provisional infinity ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "pentax-67-55-f4-late-us4660940-e3-private-infinity",
  maker: "Pentax",
  name: "smc Pentax 67 55mm F4 late 8/7 — E3 provisional infinity",
  subtitle: "US4660940A E3, scale0.55, sourcef4.1/76.8deg; no exact OEM optical-section confirmation",
  visible: false,

  catalog: {
    lensMounts: ["pentax-67"],
    imageFormat: "6x7",
    imageCircleMm: 89.02246907382428,
    specs: [
      "Late eight-element/seven-group version; older nine/eight model distinct",
      "E3 exact-model database attribution remains provisional; no independent OEM section, E1/E2 also plausible",
      "Signed normalizedf100, f4.1 and76.8deg field scaled0.55 exactly; no glass or gap retuning",
      "Iris inferred at90% ofD10 from joint source astigmatism/distortion, not signed factory seat; all clear apertures estimated",
      "Source native half-field38.4deg versus retail78deg and actual55x70 frame corner separately tested",
      "Derived paraxial BFL75.005609852mm, not a signed BF or camera mount register",
      "Infinity only; no signed near rows, retail0.35m floating motion not modeled",
    ],
    elementCount: 8,
    groupCount: 7,
    focalLengthMm: { marketing: 55, design: 55 },
    fNumber: { marketing: 4, design: 4.1 },
    closeFocusM: { marketing: 0.35 },
  },

  source: {
    patentNumber: "US 4,660,940 A",
    example: { label: "Example 3", id: "3" },
    patentYear: 1987,
    authors: ["Ryota Ogawa", "Shigetada Sato"],
    assignees: ["Asahi Kogaku Kogyo Co., Ltd."],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "L1",
      type: "Lens element",
      nd: 1.51633,
      vd: 64.1,
      indexReference: "d",
      glass: "Signed nd/Vd; no exact factory melt identification",
      diagramLabel: "L1",
    },
    {
      id: 2,
      name: "L2",
      label: "L2",
      type: "Lens element",
      nd: 1.67003,
      vd: 47.3,
      indexReference: "d",
      glass: "Signed nd/Vd; no exact factory melt identification",
      diagramLabel: "L2",
    },
    {
      id: 3,
      name: "L3",
      label: "L3",
      type: "Lens element",
      nd: 1.62004,
      vd: 36.3,
      indexReference: "d",
      glass: "Signed nd/Vd; no exact factory melt identification",
      diagramLabel: "L3",
    },
    {
      id: 4,
      name: "L4",
      label: "L4",
      type: "Lens element",
      nd: 1.71736,
      vd: 29.5,
      indexReference: "d",
      glass: "Signed nd/Vd; no exact factory melt identification",
      diagramLabel: "L4",
    },
    {
      id: 5,
      name: "L5",
      label: "L5",
      type: "Lens element",
      nd: 1.65844,
      vd: 50.9,
      indexReference: "d",
      glass: "Signed nd/Vd; no exact factory melt identification",
      diagramLabel: "L5",
    },
    {
      id: 6,
      name: "L6",
      label: "L6",
      type: "Lens element",
      nd: 1.6968,
      vd: 55.5,
      indexReference: "d",
      glass: "Signed nd/Vd; no exact factory melt identification",
      diagramLabel: "L6",
    },
    {
      id: 7,
      name: "L7",
      label: "L7",
      type: "Lens element",
      nd: 1.834,
      vd: 37.2,
      indexReference: "d",
      glass: "Signed nd/Vd; no exact factory melt identification",
      diagramLabel: "L7",
    },
    {
      id: 8,
      name: "L8",
      label: "L8",
      type: "Lens element",
      nd: 1.6968,
      vd: 55.5,
      indexReference: "d",
      glass: "Signed nd/Vd; no exact factory melt identification",
      diagramLabel: "L8",
    },
  ],
  surfaces: [
    { label: "1", R: 1463.5995000000003, d: 4.4781, sd: 32, medium: 1 },
    { label: "2", R: -319.59125000000006, d: 0.1947, sd: 32 },
    { label: "3", R: 76.40765, d: 2.4337500000000003, sd: 25.5, medium: 2 },
    { label: "4", R: 24.4926, d: 12.217150000000002, sd: 18.1, rimExtensionSd: 25.5 },
    { label: "5", R: -72.88380000000001, d: 1.9470000000000003, sd: 20.5, medium: 3 },
    { label: "6", R: 40.8859, d: 7.01855, sd: 20.5 },
    { label: "7", R: 541.0141000000001, d: 5.198600000000001, sd: 20, medium: 4 },
    { label: "8", R: -79.0691, d: 0.29205000000000003, sd: 20 },
    { label: "9", R: 39.27935, d: 11.584100000000001, sd: 20, medium: 5 },
    { label: "10", R: -99.81895000000002, d: 18.582300000000004, sd: 20 },
    { label: "STO", R: "flat", d: 2.0646999999999984 },
    { label: "11", R: 79.10595, d: 5.4901, sd: 11, medium: 6 },
    { label: "12", R: -19.225800000000003, d: 2.9595500000000006, sd: 11, medium: 7 },
    { label: "13", R: 49.1612, d: 2.4337500000000003, sd: 11 },
    { label: "14", R: "flat", d: 3.2026500000000007, sd: 10.5, medium: 8 },
    { label: "15", R: -35.8237, d: 75.00560985206015, sd: 10.5 },
  ],

  focus: {
    closeFocusM: 1000000000000000,
    description: "Infinity only. Floating unit extension and shortenedD10 are not numerically tabulated; retail0.35m not modeled.",
  },

  aperture: { nominalFNumber: 4.1, fStops: [4.1, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  projection: { kind: "rectilinear", fullFieldDeg: 76.8, maxTraceFieldDeg: 38.4 },

  layout: { scFill: 0.55, yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
