import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * Carl Zeiss Distagon 60mm f/5.6 for the Hasselblad 1600F and 1000F.
 * CH 321571 A, Example I (Günther Lange, Carl Zeiss), published 29 June 1957.
 *
 * The patent prints ten radii, nine thicknesses and air spaces, d-line indices, Abbe numbers, f/5.6 and the back focus,
 * all for a focal length of 1. Every length here is the printed value times 59.5. Marco Cavina quotes a Zeiss data sheet
 * that gives 59.5 mm as the measured focal length of a production lens.
 * The image plane is at the printed back focus, 1.118 f = 66.521 mm. The paraxial focus lies 0.005 mm ahead of it.
 * The iris position and the clear radii are not printed. Both are read from the lens section in H. H. Nasse's Zeiss
 * article of December 2011 (p. 4). The iris sits 60% of the way from r7 to r8. Its radius follows from f/5.6.
 * The patent gives no near focus. The eight focus positions down to 0.5 m from the film are calculated for the whole
 * lens moving as one unit.
 * The patent's Example II fits the Zeiss section equally well. This page shows one of two equally likely published
 * versions, not a confirmed production prescription.
 */
const LENS_DATA = {
  schema: 2,
  key: "zeiss-distagon-60mm-f56-hasselblad-1600f",
  maker: "Carl Zeiss Oberkochen",
  name: "CARL ZEISS DISTAGON 60mm f/5.6 (Hasselblad 1600F / 1000F)",
  subtitle: "CH 321571 A, Example I — Carl Zeiss / Lange; one of two equally likely published versions",
  visible: true,

  catalog: {
    lensMounts: ["hasselblad-f-1600"],
    imageFormat: "6x6",
    specs: ["6 ELEMENTS / 4 GROUPS", "DESIGN f = 59.5 mm", "ALL SPHERICAL"],
    elementCount: 6,
    groupCount: 4,
    focalLengthMm: { marketing: 60, design: 59.5 },
    fNumber: { marketing: 5.6, design: 5.6 },
    closeFocusM: { marketing: 0.5 },
  },

  source: {
    patentNumber: "CH 321571 A",
    example: { label: "Example I", id: "1" },
    patentYear: 1957,
    authors: ["Günther Lange"],
    assignees: ["Carl-Zeiss-Stiftung"],
    sdSource: "figure-measured",
  },

  elements: [
    {
      id: 1,
      name: "LI",
      label: "Element 1",
      diagramLabel: "LI",
      type: "Negative Meniscus",
      nd: 1.55232,
      vd: 63.5,
      indexReference: "d",
      focalLengthMm: -57.71,
      glass: "N-PSK3 (SCHOTT catalog equivalent; production supplier unspecified)",
      role: "Spreads the incoming beam ahead of the main lens, which moves the image far enough back to clear a reflex mirror.",
    },
    {
      id: 2,
      name: "LII",
      label: "Element 2",
      diagramLabel: "LII",
      type: "Biconvex Positive",
      nd: 1.62299,
      vd: 58.1,
      indexReference: "d",
      focalLengthMm: 57.62,
      glass: "BACD15 (HOYA catalog equivalent; production supplier unspecified)",
      role: "Starts the convergence of the spread beam and almost cancels the power of the front element.",
    },
    {
      id: 3,
      name: "LIII",
      label: "Element 3",
      diagramLabel: "LIII",
      type: "Biconvex Positive",
      nd: 1.62045,
      vd: 38.0,
      indexReference: "d",
      focalLengthMm: 18.43,
      glass: "F9 (HOYA catalog equivalent; production supplier unspecified)",
      cemented: "C1",
      role: "Its front face has the strongest converging power of any surface in the lens.",
    },
    {
      id: 4,
      name: "LIV",
      label: "Element 4",
      diagramLabel: "LIV",
      type: "Biconcave Negative",
      nd: 1.72342,
      vd: 38.0,
      indexReference: "d",
      focalLengthMm: -13.75,
      glass: "BASF8 (SUMITA catalog equivalent; production supplier unspecified)",
      cemented: "C1",
      role: "Its hollow rear face, just ahead of the iris, has the strongest diverging power in the lens.",
    },
    {
      id: 5,
      name: "LV",
      label: "Element 5",
      diagramLabel: "LV",
      type: "Biconcave Negative",
      nd: 1.6014,
      vd: 38.3,
      indexReference: "d",
      focalLengthMm: -18.63,
      glass: "F14 (SCHOTT catalog equivalent, discontinued; production supplier unspecified)",
      cemented: "C2",
      role: "Flint partner of LVI. The two correct colour behind the iris.",
    },
    {
      id: 6,
      name: "LVI",
      label: "Element 6",
      diagramLabel: "LVI",
      type: "Biconvex Positive",
      nd: 1.63854,
      vd: 55.5,
      indexReference: "d",
      focalLengthMm: 14.9,
      glass: "K-SK18 (SUMITA catalog equivalent; production supplier unspecified)",
      cemented: "C2",
      role: "Strongest positive element behind the iris. It brings the beam to focus over the long back focus.",
    },
  ],

  surfaces: [
    { label: "1", R: 43.0004715, d: 1.139425, sd: 15.1, medium: 1 },
    { label: "2", R: 18.133101, d: 14.732795, sd: 13.2 },
    { label: "3", R: 48.247598, d: 3.77468, sd: 8.5, medium: 2 },
    { label: "4", R: -135.983085, d: 0.376635, sd: 7.45 },
    { label: "5", R: 14.823949, d: 4.914105, sd: 7.5, medium: 3 },
    { label: "6", R: -43.6236745, d: 1.109675, sd: 6.65, medium: 4 },
    { label: "7", R: 13.0236575, d: 2.8343, sd: 5.95 },
    { label: "STO", R: "flat", d: 1.88167 },
    { label: "8", R: -43.0004715, d: 0.79254, sd: 6, medium: 5 },
    { label: "9", R: 15.256871, d: 5.300855, sd: 6.25, medium: 6 },
    { label: "10", R: -21.8633345, sd: 7.55 },
  ],

  sensorStack: {
    source: "none",
    note: "The source describes a film system with no sensor glass at the image plane.",
    comparisonAir: true,
  },

  focus: {
    closeFocusM: 0.5,
    keyframes: [0, 0.184, 0.352, 0.506, 0.647, 0.775, 0.892, 1],
    description:
      "All six elements and the iris are taken to move forward together. The patent gives the lens at infinity only. The positions down to 0.5 m from the film are calculated.",
  },
  gaps: {
    "10": { label: "BF", values: [[66.521, 67.891, 69.2744, 70.6759, 72.0935, 73.5141, 74.9462, 76.4044]] },
  },

  aperture: { nominalFNumber: 5.6, fStops: [5.6, 8, 11, 16, 22], maxFNumber: 22 },

  doublets: [
    { text: "C1", fromSurface: "5", toSurface: "7" },
    { text: "C2", fromSurface: "8", toSurface: "10" },
  ],

  layout: { yScFill: 0.38 },
} satisfies LensDataV2Input;

export default LENS_DATA;
