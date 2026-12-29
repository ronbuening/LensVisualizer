import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  LENS DATA — NIKON AI MICRO-NIKKOR 55mm f/2.8                            ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║  Patent source: US 4,260,223 A, Example 1 (Yoshinari Hamanishi).          ║
 * ║  Production correlation: Nikon Ai Micro-Nikkor 55mm f/2.8.               ║
 * ║  Six glass elements in five air-separated groups; all spherical.          ║
 * ║                                                                            ║
 * ║  SCALE: The patent example is normalized to f = 100. All dimensional       ║
 * ║  prescription values are scaled ×0.55. Indices and Abbe numbers are        ║
 * ║  unchanged. There are no aspheric coefficients to transform.               ║
 * ║                                                                            ║
 * ║  FOCUS STATUS: CONSTRAINED_RECONSTRUCTION. The patent publishes infinity   ║
 * ║  and β = -1 states but not the production lens's bare 1:2 endpoint.         ║
 * ║  The close state below is code-solved from Nikon's 0.25 m film-plane MFD   ║
 * ║  and 1:2 maximum reproduction ratio while preserving the patent's single   ║
 * ║  intergroup degree of freedom and the stop's fixed position relative to G2.║
 * ║  In physical camera coordinates, G1 and G2 move objectward by 28.924699 mm ║
 * ║  and 27.466177 mm, respectively. In this lens-relative sequential model,   ║
 * ║  the equivalent changes are D6-to-stop +1.458522 mm and BF +27.466177 mm.  ║
 * ║                                                                            ║
 * ║  STOP: The patent fixes the diaphragm 5.818 normalized units objectward of ║
 * ║  surface 7. After scaling, STO→7 is fixed at 3.199900 mm. The stop radius  ║
 * ║  is derived from the design f-number, published f/2.8; the patent does not ║
 * ║  tabulate the aperture diameter.                                           ║
 * ║                                                                            ║
 * ║  SEMI-DIAMETERS: The patent does not publish clear apertures. SDs are       ║
 * ║  modeling values derived from pupil/chief-ray envelopes at infinity        ║
 * ║  and reconstructed 1:2 focus, then constrained by spherical rim slope,     ║
 * ║  element edge thickness, cross-gap sag intrusion, the patent optical       ║
 * ║  section, and exact rendered-ray proxy checks. They are not source values.  ║
 * ║                                                                            ║
 * ║  GLASS: The patent publishes index/Abbe coordinates and no supplier. The   ║
 * ║  project-default nd/vd reference is retained and compatible catalog curves ║
 * ║  are qualified spectral proxies. No source line data are added.            ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 *
 * Manufacturer references used for marketed identity/mechanics:
 * - https://www.nikonusa.com/pdf/manuals/archive/Micro-Nikkor%2055mm%20f-2.8.pdf
 * - https://imaging.nikon.com/imaging/information/story/0026/
 */

const LENS_DATA = {
  /* ── Identity ── */
  schema: 2,
  key: "nikon-ai-micro-nikkor-55f28",
  maker: "Nikon",
  name: "NIKON AI MICRO-NIKKOR 55mm f/2.8",
  subtitle: "US 4,260,223 A — Example 1; ×0.55 production match",

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: ["6 ELEMENTS / 5 GROUPS", "55mm", "f/2.8", "43°", "0.25m / 1:2"],
    elementCount: 6,
    groupCount: 5,
    focalLengthMm: { marketing: 55, design: 54.998916492 },
    fNumber: { marketing: 2.8, design: 2.8 },
  },

  source: {
    patentNumber: "US 4,260,223 A",
    example: { label: "Embodiment 1", id: "1" },
    patentYear: 1981,
    authors: ["Yoshinari Hamanishi"],
    assignees: ["Nippon Kogaku K.K."],
  },

  /* ── Elements ── */
  elements: [
    {
      id: 1,
      name: "L1",
      label: "Element 1",
      type: "Biconvex Positive",
      nd: 1.77279,
      vd: 49.4,
      focalLengthMm: 61.19644,
      glass: "M-TAF1 (Hoya catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      apd: false,
      role: "Front positive element of G1.",
      diagramLabel: "L1",
    },
    {
      id: 2,
      name: "L2",
      label: "Element 2",
      type: "Positive Meniscus",
      nd: 1.713,
      vd: 53.9,
      focalLengthMm: 59.909762,
      glass: "LAC8 (Hoya catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      apd: false,
      role: "Second positive element of G1.",
      diagramLabel: "L2",
    },
    {
      id: 3,
      name: "L3",
      label: "Element 3",
      type: "Negative Meniscus",
      nd: 1.61293,
      vd: 36.9,
      focalLengthMm: -32.135825,
      glass: "F3 (Sumita catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      apd: false,
      role: "Negative rear element of G1.",
      diagramLabel: "L3",
    },
    {
      id: 4,
      name: "L4a",
      label: "Element 4a",
      type: "Biconcave Negative",
      nd: 1.69895,
      vd: 30,
      focalLengthMm: -29.664241,
      glass: "SF15 (Sumita catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      apd: false,
      role: "Negative front member of the cemented L4 pair in G2.",
      diagramLabel: "L4a",
      cemented: "L4",
    },
    {
      id: 5,
      name: "L4b",
      label: "Element 4b",
      type: "Biconvex Positive",
      nd: 1.74443,
      vd: 49.4,
      focalLengthMm: 31.330906,
      glass: "M-NBF1 (Hoya approximate catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      apd: false,
      role: "Positive rear member of the cemented L4 pair in G2.",
      diagramLabel: "L4b",
      cemented: "L4",
    },
    {
      id: 6,
      name: "L5",
      label: "Element 5",
      type: "Biconvex Positive",
      nd: 1.79668,
      vd: 45.4,
      focalLengthMm: 94.616866,
      glass: "J-LASF017 (Hikari approximate catalog spectral proxy; patent nd/vd retained; production supplier unspecified)",
      apd: false,
      role: "Rear positive element of G2.",
      diagramLabel: "L5",
    },
  ],

  /* ── Surface prescription ── */
  surfaces: [
    { label: "1", R: 51.1951, d: 3.7499, sd: 15.8, medium: 1 },
    { label: "2", R: -600.4999, d: 0.1001, sd: 15.8 },
    { label: "3", R: 18.99975, d: 3.7499, sd: 13.5, medium: 2 },
    { label: "4", R: 31.40995, d: 1.04995, sd: 9.2 },
    { label: "5", R: 89.9998, d: 1.04995, sd: 11, medium: 3 },
    { label: "6", R: 16.0886, sd: 11, rimCutDepthMm: 3.15 },
    { label: "STO", R: "flat", d: 3.1999 },
    { label: "7", R: -22.30525, d: 1.04995, sd: 10.5, rimExtensionSd: 12.7, medium: 4 },
    { label: "8", R: 300.00025, d: 8.0498, sd: 12.7, medium: 5 },
    { label: "9", R: -25.00025, d: 0.1001, sd: 12.7 },
    { label: "10", R: 190.0459, d: 3.7499, sd: 13.4, medium: 6 },
    { label: "11", R: -123.8391, sd: 13.4 },
  ],
  sensorStack: {
    source: "air",
    note: "The prescription lists no camera glass. The 42.456 mm air gap after surface 11 ends within 0.001 mm of paraxial focus.",
  },

  focus: {
    closeFocusM: 0.25,
    description:
      "CONSTRAINED_RECONSTRUCTION to the production 1:2 endpoint at 0.25 m. The patent's d6 is split at the " +
      "published diaphragm: STO→7 remains 3.199900 mm, while 6→STO changes 4.115650→5.574172 mm. The BF change " +
      "42.456380→69.922557 mm is the lens-relative equivalent of both groups moving objectward " +
      "against a fixed film plane.",
  },

  /* (moved from var) ── Focus model ── */
  gaps: {
    "6": { label: "D6", values: [[4.11565, 5.574172105]] },
    "11": { label: "BF", values: [[42.456380475, 69.922557076]] },
  },

  aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16, 22, 32], maxFNumber: 32 },

  groups: [
    { text: "G1 (+) / FOCUS → OBJ", fromSurface: "1", toSurface: "6" },
    { text: "G2 (+) / FOCUS → OBJ", fromSurface: "7", toSurface: "11" },
  ],
  doublets: [{ text: "L4", fromSurface: "7", toSurface: "9" }],

  layout: { yScFill: 0.4 },
} satisfies LensDataV2Input;

export default LENS_DATA;
