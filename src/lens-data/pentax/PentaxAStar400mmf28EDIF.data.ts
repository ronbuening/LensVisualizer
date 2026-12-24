import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — smc Pentax-A★ 400mm F2.8 ED IF — ParaxialRegistration /  ║
 * ║ source f2.9                                                          ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "pentax-a-star400-f28-us4545654-e5-private-paraxialregistration-5",
  maker: "Pentax",
  name: "smc Pentax-A★ 400mm F2.8 ED IF — ParaxialRegistration / source f2.9",
  subtitle: "US4545654A E5 / JPS5882217A; powered-only, inferred iris/rims; literal source datum unresolved",
  visible: false,

  catalog: {
    lensMounts: ["pentax-k"],
    imageFormat: "135-full-frame",
    imageCircleMm: 43.266615305567875,
    specs: [
      "Exact A-star K-mount400f2.8, distinct from67M-star400f4; sourcef2.9 preserved",
      "Eight signed powered singlets, no unsigned49mm rear/145mm front filters modeled",
      "Source fullfield6.21deg/maker6.2deg; fullframe test, no artificial field trim",
      "Source table/printed total same inUS/JP; impliedBF119.776 versus computed120.708981mm",
      "This version ParaxialRegistration: image gap120.7089813287419mm; all powered radii/glass/spacing untouched",
      "Estimated iris in Gn1-to-Gn2 air gap and sourceFigure9 rim estimates; not factory aperture data",
      "Theta_g,d1.22100/1.23153 retained literally in audit, not silently remapped to native spectral convention",
      "Infinity only; unsigned/inferred4.5m focus remains held; no retail cam/magnification claim",
    ],
    elementCount: 8,
    groupCount: 8,
    focalLengthMm: { marketing: 400, design: 400 },
    fNumber: { marketing: 2.8, design: 2.9 },
    closeFocusM: { marketing: 4.5 },
  },

  source: {
    patentNumber: "US 4,545,654 A",
    example: { label: "Example 5", id: "5" },
    patentYear: 1985,
    authors: ["Shigetada Sato"],
    assignees: ["Asahi Kogaku Kogyo Co., Ltd."],
    errata: [
      {
        status: "unresolved",
        note: "US E5/JP E5 both print same rows and overall92.506x4mm. Their impliedBF119.776mm differs by+.932981mm from independent paraxial d-line focus. No text correction or filter geometry established; this file explicitly labels its image plane.",
      },
    ],
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "L1",
      type: "Lens element",
      nd: 1.48749,
      vd: 70.1,
      indexReference: "d",
      glass: "Signed nd/Vd; exact factory melt/full spectral convention unverified",
      diagramLabel: "L1",
    },
    {
      id: 2,
      name: "L2",
      label: "L2",
      type: "Lens element",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      glass: "Signed nd/Vd; exact factory melt/full spectral convention unverified",
      diagramLabel: "L2",
    },
    {
      id: 3,
      name: "L3",
      label: "L3",
      type: "Lens element",
      nd: 1.7432,
      vd: 49.3,
      indexReference: "d",
      glass: "Signed nd/Vd; exact factory melt/full spectral convention unverified",
      diagramLabel: "L3",
    },
    {
      id: 4,
      name: "L4",
      label: "L4",
      type: "Lens element",
      nd: 1.497,
      vd: 81.6,
      indexReference: "d",
      glass: "Signed nd/Vd; exact factory melt/full spectral convention unverified",
      diagramLabel: "L4",
    },
    {
      id: 5,
      name: "L5",
      label: "L5",
      type: "Lens element",
      nd: 1.8061,
      vd: 40.9,
      indexReference: "d",
      glass: "Signed nd/Vd; exact factory melt/full spectral convention unverified",
      diagramLabel: "L5",
    },
    {
      id: 6,
      name: "L6",
      label: "L6",
      type: "Lens element",
      nd: 1.72151,
      vd: 29.2,
      indexReference: "d",
      glass: "Signed nd/Vd; exact factory melt/full spectral convention unverified",
      diagramLabel: "L6",
    },
    {
      id: 7,
      name: "L7",
      label: "L7",
      type: "Lens element",
      nd: 1.6935,
      vd: 53.2,
      indexReference: "d",
      glass: "Signed nd/Vd; exact factory melt/full spectral convention unverified",
      diagramLabel: "L7",
    },
    {
      id: 8,
      name: "L8",
      label: "L8",
      type: "Lens element",
      nd: 1.65844,
      vd: 50.9,
      indexReference: "d",
      glass: "Signed nd/Vd; exact factory melt/full spectral convention unverified",
      diagramLabel: "L8",
    },
  ],
  surfaces: [
    { label: "1", R: 270.408, d: 19.808, sd: 72, medium: 1 },
    { label: "2", R: -561.224, d: 1.532, sd: 72 },
    { label: "3", R: 161.724, d: 24.552, sd: 70, medium: 2 },
    { label: "4", R: -415.836, d: 2.216, sd: 70 },
    { label: "5", R: -386.764, d: 9.692, sd: 67, medium: 3 },
    { label: "6", R: 126.304, d: 2.04, sd: 67 },
    { label: "7", R: 119.668, d: 21.848, sd: 60, medium: 4 },
    { label: "8", R: -4687.616, d: 49.836, sd: 60 },
    { label: "9", R: -240.816, d: 5.876, sd: 46, medium: 5 },
    { label: "10", R: 544.068, d: 21.784, sd: 46 },
    { label: "11", R: -481.632, d: 7.04, sd: 44.5, medium: 6 },
    { label: "12", R: -159.696, d: 42.532, sd: 44.5 },
    { label: "STO", R: "flat", d: 5 },
    { label: "13", R: 100.272, d: 6.624, sd: 34, medium: 7 },
    { label: "14", R: 300.928, d: 25.276, sd: 34 },
    { label: "15", R: 117.904, d: 4.592, sd: 24, medium: 8 },
    { label: "16", R: 49.98, d: 120.7089813287419, sd: 24 },
  ],

  focus: {
    closeFocusM: 1000000000000000,
    description: "Infinity only. Retail4.5m IF does not certify an inferred source cam; finite held.",
  },

  aperture: { nominalFNumber: 2.9, fStops: [2.9, 4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32 },

  projection: { kind: "rectilinear", fullFieldDeg: 6.21, maxTraceFieldDeg: 3.105 },

  groups: [
    { text: "Gp fixed front", fromSurface: "1", toSurface: "8" },
    { text: "Gn1 infinity pose", fromSurface: "9", toSurface: "12" },
    { text: "Gn2 fixed rear", fromSurface: "13", toSurface: "16" },
  ],

  layout: { scFill: 0.55, yScFill: 0.3 },
} satisfies LensDataV2Input;

export default LENS_DATA;
