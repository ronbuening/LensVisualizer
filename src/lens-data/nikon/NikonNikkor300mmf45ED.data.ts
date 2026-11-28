import type { LensDataV2Input } from "../../types/lensDataV2.js";

/** Private production-source correction; same catalog key, no second entry.
 * Root visually verified JPS5416853B2 pp83-84, Sole embodiment (Claim 1).
 * Root PDF SHA256: 0c2f1c4fcf704d8b181e6f58224dd0b4d3a76eaf5e97567e3c024b5f8f88674b.
 * Geometry, printed 77.3 mm image spacing, inferred stop/caps are unchanged from the tested candidate.
 * STO 3 mm after R7 splits source 115 mm into 3+112; caps are heuristic, not factory measurements.
 * Native f/4.5 is paraxial; exact axial marginal equivalent is f/4.651917.
 * D-line infinity only; no finite motion or spectral glass substitution. US3774991 is a precursor.
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-nikkor-300mm-f45-ed",
  maker: "Nikon",
  name: "NIKON NIKKOR 300mm f/4.5 ED",
  subtitle: "Early non-IF ED — Sole embodiment (Claim 1), Japanese production source",
  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: ["6 ELEMENTS / 4 GROUPS", "f = 299.76 mm", "F/4.5", "2ω = 8°10′ retail; 9° patent", "ALL-SPHERICAL"],
    elementCount: 6,
    groupCount: 4,
    focalLengthMm: {
      marketing: 300,
      design: 299.7596927325553,
    },
    fNumber: {
      marketing: 4.5,
      design: 4.5,
    },
  },
  source: {
    patentNumber: "JP S54-016853 B2",
    patentYear: 1979,
    authors: ["Yoshiyuki Shimizu"],
    assignees: ["Nippon Kogaku K.K."],
    sdSource: "heuristic",
    example: {
      label: "Claim 1",
      id: "1",
    },
  },
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.50032,
      vd: 81.9,
      indexReference: "d",
      glass: "Published nd/Vd 1.50032/81.9; manufacturer and spectral dispersion unverified",
      role: "Nikon production-source ED coordinate; no catalog glass or spectral melt assigned.",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Biconcave Negative",
      nd: 1.61266,
      vd: 44.3,
      indexReference: "d",
      glass: "Published nd/Vd 1.61266/44.3; manufacturer and spectral dispersion unverified",
      role: "Literal Japanese production-source coordinate for element 2; no spectral proxy retained.",
      cemented: "D1",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Positive Meniscus",
      nd: 1.6393,
      vd: 45,
      indexReference: "d",
      glass: "Published nd/Vd 1.6393/45; manufacturer and spectral dispersion unverified",
      role: "Literal Japanese production-source coordinate for element 3; no spectral proxy retained.",
      cemented: "D1",
    },
    {
      id: 4,
      name: "L4",
      label: "Element 4",
      type: "Positive Meniscus",
      nd: 1.50032,
      vd: 81.9,
      indexReference: "d",
      glass: "Published nd/Vd 1.50032/81.9; manufacturer and spectral dispersion unverified",
      role: "Nikon production-source ED coordinate; no catalog glass or spectral melt assigned.",
    },
    {
      id: 5,
      name: "L5",
      label: "Element 5",
      type: "Biconcave Negative",
      nd: 1.62041,
      vd: 60.3,
      indexReference: "d",
      glass: "Published nd/Vd 1.62041/60.3; manufacturer and spectral dispersion unverified",
      role: "Literal Japanese production-source coordinate for element 5; no spectral proxy retained.",
      cemented: "D2",
    },
    {
      id: 6,
      name: "L6",
      label: "Element 6",
      type: "Biconvex Positive",
      nd: 1.62004,
      vd: 36.3,
      indexReference: "d",
      glass: "Published nd/Vd 1.62004/36.3; manufacturer and spectral dispersion unverified",
      role: "Literal Japanese production-source coordinate for element 6; no spectral proxy retained.",
      cemented: "D2",
    },
  ],
  surfaces: [
    {
      label: "1",
      R: 133,
      d: 12,
      sd: 34.6,
      medium: 1,
    },
    {
      label: "2",
      R: -140,
      d: 4,
      sd: 34.1,
    },
    {
      label: "3",
      R: -128,
      d: 3,
      sd: 32.7,
      medium: 2,
    },
    {
      label: "4",
      R: 70,
      d: 9,
      sd: 31.2,
      medium: 3,
    },
    {
      label: "5",
      R: 316.3,
      d: 1,
      sd: 30.8,
    },
    {
      label: "6",
      R: 82.75,
      d: 7.7,
      sd: 30.3,
      medium: 4,
    },
    {
      label: "7",
      R: 322.4,
      d: 3,
      sd: 29.6,
    },
    {
      label: "STO",
      R: "flat",
      d: 112,
    },
    {
      label: "8",
      R: -42.56,
      d: 1,
      sd: 17.6,
      medium: 5,
    },
    {
      label: "9",
      R: 220,
      d: 3.5,
      sd: 18.2,
      medium: 6,
    },
    {
      label: "10",
      R: -91.1,
      d: 77.3,
      sd: 18.3,
    },
  ],
  focus: {
    closeFocusM: 4,
    description:
      "Signed infinity geometry only. Retail 4 m close focus is contextual metadata; no finite spacing, motion or conjugate is authored or certified.",
  },
  aperture: {
    nominalFNumber: 4.5,
    fStops: [4.5, 5.6, 8, 11, 16, 22],
    maxFNumber: 22,
  },
  projection: {
    kind: "rectilinear",
    fullFieldDeg: 8.166666666666666,
    maxTraceFieldDeg: 4.083333333333333,
  },
  groups: [
    {
      text: "G1",
      fromSurface: "1",
      toSurface: "2",
    },
    {
      text: "G2",
      fromSurface: "3",
      toSurface: "5",
    },
    {
      text: "G3",
      fromSurface: "6",
      toSurface: "7",
    },
    {
      text: "G4",
      fromSurface: "8",
      toSurface: "10",
    },
  ],
  doublets: [
    {
      text: "D1",
      fromSurface: "3",
      toSurface: "5",
    },
    {
      text: "D2",
      fromSurface: "8",
      toSurface: "10",
    },
  ],
  layout: {
    yScFill: 0.42,
  },
} satisfies LensDataV2Input;

export default LENS_DATA;
