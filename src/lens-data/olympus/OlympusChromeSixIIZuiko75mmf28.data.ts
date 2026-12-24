import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║ LENS DATA — Olympus Ace-E E.Zuiko 45mm f/2.8 — patent representative ║
 * ╠══════════════════════════════════════════════════════════════════════╣
 * ║ Exported from Build your own lens. Verify data and provenance.       ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

const LENS_DATA = {
  schema: 2,
  key: "olympus-ace-e-ezuiko45-jps25003066-e1",
  maker: "Olympus",
  name: "Olympus Ace-E E.Zuiko 45mm f/2.8 — patent representative",
  subtitle: "Provisional comparative 0.45× signed infinity prescription; sodiumD5893Å indices, estimated iris/rims/plane. No exact factory manufacturing or finite claim.",
  visible: false,

  catalog: {
    imageFormat: "135-full-frame",
    imageCircleMm: 43.266615305567875,
    specs: [
      "JPS25-003066B sole numberedexample; fiveglass/fourgroups matches manufacturer Ace-E manual topology",
      "Normalized100mm scaled exactly0.45; no forced EFL45.0; allR/thickness/index rows retained",
      "Source sodiumD5893Å, engineD589.2938nm marker; nd values remain exact signedreference",
      "Unsigned irisS6+3.0mm in4.5mmgap; radiusfromf2.8; clear rims andparaxial plane inferred",
      "54degree source fullfield and35mmformat retained; infinityonly, no signed finite schedule",
    ],
    elementCount: 5,
    groupCount: 4,
    focalLengthMm: { marketing: 45, design: 44.980769881193076 },
    fNumber: { marketing: 2.8, design: 2.8 },
  },

  source: {
    patentNumber: "JP S25-003066 B",
    example: { label: "Example 1", id: "1" },
    patentYear: 1950,
    authors: ["Saburō Yanagawa"],
    assignees: ["Olympus Optical Industries Co., Ltd."],
    sdSource: "heuristic",
  },

  elements: [
    {
      id: 1,
      name: "L1",
      label: "Glass1",
      type: "Lens element",
      nd: 1.6228,
      vd: 56.9,
      indexReference: "D",
      indexReferenceNote: "Original n at5893Å; engineDdoubletmarker589.2938nm differs.0062nm. Signed reference values unchanged; no partial dispersion or named glass inferred.",
      glass: "Signed sodiumDindex andV only, exact material identity unknown",
    },
    {
      id: 2,
      name: "L2",
      label: "Glass2",
      type: "Lens element",
      nd: 1.6228,
      vd: 56.9,
      indexReference: "D",
      indexReferenceNote: "Original n at5893Å; engineDdoubletmarker589.2938nm differs.0062nm. Signed reference values unchanged; no partial dispersion or named glass inferred.",
      glass: "Signed sodiumDindex andV only, exact material identity unknown",
    },
    {
      id: 3,
      name: "L3",
      label: "Glass3",
      type: "Lens element",
      nd: 1.62,
      vd: 36.3,
      indexReference: "D",
      indexReferenceNote: "Original n at5893Å; engineDdoubletmarker589.2938nm differs.0062nm. Signed reference values unchanged; no partial dispersion or named glass inferred.",
      glass: "Signed sodiumDindex andV only, exact material identity unknown",
    },
    {
      id: 4,
      name: "L4",
      label: "Glass4",
      type: "Lens element",
      nd: 1.5145,
      vd: 54.7,
      indexReference: "D",
      indexReferenceNote: "Original n at5893Å; engineDdoubletmarker589.2938nm differs.0062nm. Signed reference values unchanged; no partial dispersion or named glass inferred.",
      glass: "Signed sodiumDindex andV only, exact material identity unknown",
    },
    {
      id: 5,
      name: "L5",
      label: "Glass5",
      type: "Lens element",
      nd: 1.6228,
      vd: 56.9,
      indexReference: "D",
      indexReferenceNote: "Original n at5893Å; engineDdoubletmarker589.2938nm differs.0062nm. Signed reference values unchanged; no partial dispersion or named glass inferred.",
      glass: "Signed sodiumDindex andV only, exact material identity unknown",
    },
  ],
  surfaces: [
    { label: "1", R: 26.6985, d: 1.3815, sd: 11.3223, medium: 1 },
    { label: "2", R: 56.3985, d: 0.12150000000000001, sd: 11.3223 },
    { label: "3", R: 13.1715, d: 3.0015, sd: 8.8501, medium: 2 },
    { label: "4", R: 92.39850000000001, d: 0.9, sd: 8.8501 },
    { label: "5", R: -540, d: 0.9, sd: 10, medium: 3 },
    { label: "6", R: 10.5615, d: 3, sd: 7.8344 },
    { label: "STO", R: "flat", d: 1.5 },
    { label: "7", R: -54, d: 0.7200000000000001, sd: 7.8344, medium: 4 },
    { label: "8", R: 15.232500000000002, d: 5.985, sd: 10.126, medium: 5 },
    { label: "9", R: -25.2225, d: 34.05122285910176, sd: 10.126 },
  ],

  focus: {
    closeFocusM: 1000000000000000,
    description: "Infinityonly; no signedfiniteconjugates or production focus motion.",
  },

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22], maxFNumber: 22 },

  projection: { kind: "rectilinear", fullFieldDeg: 54, maxTraceFieldDeg: 27 },

  layout: { scFill: 0.55, yScFill: 0.4 },
} satisfies LensDataV2Input;

export default LENS_DATA;
