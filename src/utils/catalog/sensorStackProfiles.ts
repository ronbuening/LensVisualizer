/**
 * Sensor-stack profile registry — the shared, sourced camera stacks a simulation can place behind a lens.
 *
 * An id is stable and versioned: when a profile's optics change, add a new id and leave the old one out, so a saved
 * link falls back visibly instead of tracing different glass under the same name. A mount appears in
 * `SENSOR_STACK_MOUNT_DEFAULTS` only when its evidence agrees; `SENSOR_STACK_MOUNTS_WITHOUT_DEFAULT` says why the
 * others are left out. Never choose or adjust a thickness by comparing simulated MTF with a maker's chart.
 *
 * Teardown figures usually count the removable filters alone. The window bonded to the sensor is separate glass and is
 * a layer of its own here. How the profiles were chosen: `agent_docs/architecture/optics-engine.md`
 * § Sensor Stack Simulation; how to add one: `agent_docs/adding_a_sensor_stack_profile.md`.
 */

import type { SensorStackLayer, SensorStackProfile } from "../../types/sensorStack.js";
import type { ImageFormatId, LensMountId } from "./lensTaxonomy.js";

/** The borosilicate crown the makers' patents print for these plates. */
const CROWN_5168 = { nd: 1.5168, vd: 64.2, glass: "N-BK7" } as const;
const CROWN_5163 = { nd: 1.51633, vd: 64.14, glass: "S-BSL7 (OHARA)" } as const;

/**
 * The window bonded to the sensor, where nobody has measured the body's own. Caldwell's non-contact optical readings of
 * eleven cameras run from 0.46 to 1.01 mm at an assumed index of 1.523 and cluster at 0.71 mm.
 */
const TYPICAL_BONDED_WINDOW = { role: "coverGlass", thicknessMm: 0.71, nd: 1.523, vd: 58.6 } as const;
const LENSRENTALS =
  "R. Cicala, “Sensor Stack Thickness: When Does It Matter?”, Lensrentals, June 2014, https://www.lensrentals.com/blog/2014/06/sensor-stack-thickness-when-does-it-matter/";
const CALDWELL = `B. Caldwell, bonded cover-glass table (air-equivalent thickness and air gap by autostigmatic microscope), comment of 10 June 2014 on ${LENSRENTALS}`;
const KOLARI_SCOPE =
  "Kolari Vision states that its figures count the removable filter layers and leave out the window bonded to the sensor (quoted by L. Chambers, 28 August 2021, https://diglloyd.com/blog/2021/20210828_1200-sensor-cover-glass-thickness.html)";

/** A removable filter pack of known total thickness in front of a separate sensor window. */
function filterAndWindow(
  thicknessMm: number,
  role: "infraredCutFilter" | "opticalFilter" | "lowPassFilter",
  windowMm: number = TYPICAL_BONDED_WINDOW.thicknessMm,
): SensorStackLayer[] {
  return [
    { role, thicknessMm, ...CROWN_5168, gapAfterMm: 0.5 },
    { ...TYPICAL_BONDED_WINDOW, thicknessMm: windowMm, gapAfterMm: 0.9 },
  ];
}

/** The Canon conversion measurements distinguish two filters from the glass still on the sensor. */
function canonCropStack(windowMm: number): SensorStackLayer[] {
  return [
    { role: "opticalFilter", thicknessMm: 0.6, ...CROWN_5168, gapAfterMm: 0.3 },
    { role: "opticalFilter", thicknessMm: 0.6, ...CROWN_5168, gapAfterMm: 0.3 },
    { ...TYPICAL_BONDED_WINDOW, thicknessMm: windowMm, gapAfterMm: 0.9 },
  ];
}

const WINDOW_ASSUMPTION =
  "The removable glass is modeled as one clear crown plate. The 0.71 mm bonded window, air gaps and glass indices are assumed.";

const ICX413AQ_WINDOW: SensorStackLayer = {
  role: "coverGlass",
  thicknessMm: 0.7,
  nd: 1.5,
  vd: 58.6,
  gapAfterMm: 0.5,
};
const ICX413AQ_PACKAGE =
  "Sony ICX413AQ package outline, p. 18, notes 6 and 8. The 0.70 mm cover has index 1.5. Its front is 1.20 mm above the image area, leaving 0.50 mm of air nominally. https://www.mallincam.net/uploads/2/6/9/1/26913006/icx413aq.pdf#page=18";
const ICX413AQ_SOURCES = [
  "DPReview identifies the Sony ICX413AQ CCD in the Pentax *ist D and Nikon D100. https://www.dpreview.com/reviews/3032658243/pentaxistd/",
  ICX413AQ_PACKAGE,
];
const ICX413AQ_ASSUMPTION =
  "The model assumes the standard CCD package, uses the published index at the d line and estimates dispersion. The removable glass is modeled as clear crown with an assumed gap to the window.";

/** Scalar refraction through a crystal plate. The tracer does not split the ray by polarization. */
const QUARTZ = { nd: 1.54428, vd: 69.69, dPgF: 0.000688 } as const;
const QUARTZ_SOURCE =
  "G. Ghosh, Optics Communications 163 (1999), 95–102, ordinary ray in alpha quartz. The C, d, F and g indices give an Abbe number of 69.69 and relative partial dispersion of 0.52727. https://doi.org/10.1016/S0030-4018(99)00091-7";
const NIKON_FILTER_ASSUMPTION =
  "The model assumes a 0.71 mm window and estimates the air gaps. The low-pass plates use ordinary quartz and the other filters use clear crown. It omits absorption, adhesive thickness and polarization splitting.";

/** Olympus bodies 11A and 11B share the same dust filter, IR glass and window. Only the crystal cuts change. */
function olympusDslrStack(diagonalMm: number, axialMm: number): SensorStackLayer[] {
  const crystal = { role: "lowPassFilter", ...QUARTZ, nd: 1.544 } as const;
  return [
    { role: "opticalFilter", thicknessMm: 1, nd: 1.52, vd: 64.2, gapAfterMm: 0.5 },
    { ...crystal, thicknessMm: diagonalMm, gapAfterMm: 0 },
    { role: "infraredCutFilter", thicknessMm: 0.5, nd: 1.542, vd: 58.6, gapAfterMm: 0 },
    { ...crystal, thicknessMm: diagonalMm, gapAfterMm: 0 },
    { ...crystal, thicknessMm: axialMm, gapAfterMm: 0.3 },
    { role: "coverGlass", thicknessMm: 0.6, nd: 1.52, vd: 58.6, gapAfterMm: 0.9 },
  ];
}
const OLYMPUS_DSLR_SOURCE =
  "Olympus US 7,753,603 B2, Figs. 1A–1B, gives the thicknesses and indices of the dust filter, cemented four-part low-pass filter and protective window. https://patents.google.com/patent/US7753603B2/en";
const OLYMPUS_DSLR_ASSUMPTION =
  "This is a Four Thirds DSLR design example. Published indices are treated as d-line values. Air gaps and dispersion are estimated. The model omits adhesive thickness, absorption and the polarization splitting of the three crystal plates.";

/**
 * The Lensrentals optical column gives a single equivalent plate for the entire path at n = 1.52.
 * Only the air behind the window comes from Caldwell's separate cover-glass table.
 */
function opticalEquivalent<Id extends string>(
  id: Id,
  camera: string,
  mounts: LensMountId[],
  thicknessMm: number,
  gapAfterMm: number,
) {
  return {
    id,
    name: `${camera} optical equivalent`,
    kind: "estimated",
    mounts,
    layers: [{ role: "sensorStack", thicknessMm, nd: 1.52, vd: 64.2, gapAfterMm }],
    sources: [
      `B. Caldwell measured ${thicknessMm} mm of equivalent glass for the ${camera} at index 1.52. See the Optical mm column in ${LENSRENTALS}`,
      CALDWELL,
    ],
    assumptions:
      "One plate includes the bonded window. Its thickness represents the optical effect of the glass. The physical layers and internal gaps can differ. The final air gap is measured and the dispersion is assumed.",
  } satisfies SensorStackProfile;
}

const designPlate = (
  thicknessMm: number,
  gapAfterMm: number,
  glass: Pick<SensorStackLayer, "nd" | "vd" | "glass"> = CROWN_5168,
): SensorStackLayer => ({ role: "sensorStack", thicknessMm, ...glass, gapAfterMm });

const DESIGN_ASSUMPTION =
  "One plate stands for the whole of the cover glass and filters, as in the patents; it is a design value, not a measurement of a camera.";

export const SENSOR_STACK_PROFILES = [
  {
    id: "mobile-ir-design-v1",
    name: "Mobile camera infrared filter",
    kind: "patentEquivalent",
    // A comparison reference only. Fixed-lens cameras have no common interchangeable mount.
    mounts: [],
    layers: [{ role: "infraredCutFilter", thicknessMm: 0.15, nd: 1.516, vd: 64.1, gapAfterMm: 0.0971 }],
    sources: [
      "US 2016/0341934 A1, Example 11, Table 11A, surfaces 16–17 and the following air gap. https://patents.google.com/patent/US20160341934A1/en",
    ],
    assumptions:
      "Only the infrared filter specified in this mobile camera example is included. Its dispersion is estimated from the printed Abbe number.",
  },
  {
    id: "nikon-z-design-v1",
    name: "Nikon Z design plate",
    kind: "patentEquivalent",
    mounts: ["nikon-z"],
    layers: [designPlate(1.6, 1)],
    sources: [
      "Patents for 13 Nikon Z lenses, 11 from Nikon and 2 from Konica Minolta, print a 1.6 mm plate of nd 1.5168, νd 63.88–64.2 ahead of the image, among them WO 2019/049372 A1 (Z 24-70mm f/4 S), WO 2019/229849 A1 (Z 58mm f/0.95 S) and JP 2020-173366 A (Z 85mm f/1.8 S)",
      "Independent check: 1.1 mm of removable glass measured on the Z6 and Z7 (Kolari Vision, https://kolarivision.com/nikon-z6-disassembly-teardown/) plus a bonded window of typically 0.7 mm",
    ],
    assumptions:
      "One plate stands for the whole stack; it is a design value, not a measurement of a camera. The final air gap is the value most of these patents print.",
  },
  {
    id: "nikon-z6-teardown-v1",
    name: "Nikon Z6 teardown",
    kind: "estimated",
    mounts: ["nikon-z"],
    layers: [
      { role: "opticalFilter", thicknessMm: 0.3, ...CROWN_5168, gapAfterMm: 0.3 },
      { role: "lowPassFilter", thicknessMm: 0.8, ...CROWN_5168, gapAfterMm: 0.3 },
      { ...TYPICAL_BONDED_WINDOW, gapAfterMm: 0.9 },
    ],
    sources: [
      "Dust-reduction glass “a bit over 0.3 mm” and low-pass/IR-cut filter 0.8 mm: Kolari Vision, Nikon Z6 teardown, https://kolarivision.com/nikon-z6-disassembly-teardown/",
      CALDWELL,
      KOLARI_SCOPE,
    ],
    assumptions:
      "The bonded window, every air gap and the index of the filters are assumed: the teardown measured only the two removable plates. One published estimate puts the whole stack at about 2.1 to 2.3 mm.",
  },
  {
    id: "sony-e-full-frame-design-v1",
    name: "Sony E full-frame design plate",
    kind: "patentEquivalent",
    mounts: ["sony-fe"],
    layers: [designPlate(2.5, 1)],
    sources: [
      "Sony patents for 8 full-frame E-mount lenses print a 2.5 mm plate of nd 1.5168, νd 64.2 and 1.0 mm of air, among them WO 2019/187633 A1 (FE 135mm f/1.8 GM), JP 2022-140076 A (FE 50mm f/1.2 GM) and WO 2016/136352 A1 (FE 90mm f/2.8 Macro); US 2015/0092100 A1 (FE 55mm f/1.8 ZA) prints 2.0 mm",
      "Tamron, Samyang and Zeiss Batis patents for the mount print the same 2.5 mm (JP 2021-43375 A, KR 10-1825708 B1, JP 2015-096915 A)",
    ],
    assumptions: DESIGN_ASSUMPTION,
  },
  {
    id: "sony-e-aps-c-design-v1",
    name: "Sony E APS-C design plate",
    kind: "patentEquivalent",
    mounts: ["sony-fe"],
    layers: [designPlate(2, 1)],
    sources: [
      "Patents for every APS-C E-mount lens in the catalog that lists a plate print 2.0 mm: JP 2012-242690 A (Sony E 50mm f/1.8 OSS), CN 211826699 U and CN 211955965 U (Viltrox), CN 214795390 U and CN 220171327 U (Yongnuo)",
      "Independent check: 1.25 mm of filter glass measured on the NEX-5N and NEX-6 plus a 0.71 mm bonded window measured on the a6000 (profile “Sony NEX-6 / a6000 teardown”)",
    ],
    assumptions: DESIGN_ASSUMPTION,
  },
  {
    id: "sony-a7r-teardown-v1",
    name: "Sony A7R teardown",
    kind: "measured",
    mounts: ["sony-fe"],
    layers: [
      { role: "opticalFilter", thicknessMm: 1.5, ...CROWN_5168, gapAfterMm: 0.3 },
      { role: "coverGlass", thicknessMm: 0.711, nd: 1.523, vd: 58.6, gapAfterMm: 0.896 },
    ],
    sources: [
      "Filter glass “about 1.5 mm”: R. Cicala and A. Closz, “The A7R teardown”, Lensrentals blog, January 2014, https://www.lensrentals.com/blog/2014/01/the-a7r-teardown-a-look-inside-sonys-awesome-full-frame-mirrorless-camera/",
      CALDWELL,
    ],
    assumptions:
      "The two readings are from different cameras of one model. The filter's index, the window's index (1.523, as its measurer assumed) and the air gap between them are assumed.",
  },
  {
    id: "sony-e-aps-c-teardown-v1",
    name: "Sony NEX-6 / a6000 teardown",
    kind: "estimated",
    mounts: ["sony-fe"],
    layers: [
      { role: "opticalFilter", thicknessMm: 1.25, ...CROWN_5168, gapAfterMm: 0.3 },
      { role: "coverGlass", thicknessMm: 0.711, nd: 1.523, vd: 58.6, gapAfterMm: 1.114 },
    ],
    sources: [
      "Filter glass 1.25 mm on the NEX-5N and NEX-6: measured by a camera converter (“Wiebe”), comment of 10 June 2014 on the Lensrentals article cited for the bonded window",
      CALDWELL,
    ],
    assumptions:
      "The filter and the window were measured on different models of the same sensor generation. The filter's index and the air gap between the layers are assumed.",
  },
  {
    id: "sony-a7r-iv-teardown-v1",
    name: "Sony A7R IV teardown",
    kind: "estimated",
    mounts: ["sony-fe"],
    layers: filterAndWindow(1.75, "opticalFilter"),
    sources: [
      "Kolari Vision measured the original removable filter pack at 1.75 mm before conversion. https://kolarivision.com/the-sony-a7r-iv-disassembly-and-teardown/",
      CALDWELL,
      KOLARI_SCOPE,
    ],
    assumptions: WINDOW_ASSUMPTION,
  },
  opticalEquivalent("sony-a7r-optical-v1", "Sony A7R", ["sony-fe"], 2.55, 0.896),
  opticalEquivalent("sony-nex-5-optical-v1", "Sony NEX-5", ["sony-fe"], 2, 1.143),
  {
    id: "fujifilm-x-design-v1",
    name: "Fujifilm X design plate",
    kind: "patentEquivalent",
    mounts: ["fujifilm-x"],
    layers: [designPlate(2.85, 1.1)],
    sources: [
      "Fujifilm patents for 30 X-mount lenses print a 2.85 mm optical member PP “assuming various filters and/or cover glass”, nd 1.5168, νd 64.2, among them US 2022/0011542 A1 (XF 18mm f/1.4) and US 2022/0276464 A1 (XF 33mm f/1.4); its earliest designs print 2.7–2.8 mm",
      "Independent check: 2.5 mm reported for the X-Pro1 without a stated method (L. Chambers, 13 March 2012, https://www.diglloyd.com/blog/2012/20120313_2-FujiXPro1-sensor.html)",
    ],
    assumptions: DESIGN_ASSUMPTION,
  },
  {
    id: "fujifilm-g-design-v1",
    name: "Fujifilm GFX design plate",
    kind: "patentEquivalent",
    mounts: ["fujifilm-g"],
    layers: [designPlate(3.2, 1)],
    sources: [
      "Fujifilm patents for 11 GF lenses and the GF1.4X converter print a 3.2 mm plate PP of nd 1.5168, νd 64.2, among them US 2018/0100988 A1 (GF 110mm f/2) and US 2021/0294073 A1 (GF 80mm f/1.7); two more print 3.25 mm",
      "Independent check: 3.24 mm of glass measured in the GFX 100 (profile “Fujifilm GFX 100 teardown”)",
    ],
    assumptions: DESIGN_ASSUMPTION,
  },
  {
    id: "fujifilm-gfx100-teardown-v1",
    name: "Fujifilm GFX 100 teardown",
    kind: "measured",
    mounts: ["fujifilm-g"],
    layers: [
      { role: "opticalFilter", thicknessMm: 0.9, ...CROWN_5168, gapAfterMm: 0.5 },
      { role: "opticalFilter", thicknessMm: 1.34, ...CROWN_5168, gapAfterMm: 0.5 },
      { role: "coverGlass", thicknessMm: 1, nd: 1.523, vd: 58.6, gapAfterMm: 0.9 },
    ],
    sources: [
      "Three pieces, 0.9 mm, 1.34 mm and 1 mm glued to the sensor, 3.24 mm in all: R. Cicala, “The Fujifilm GFX 100 vs Salt Water Teardown”, Lensrentals blog, August 2020, https://www.lensrentals.com/blog/2020/08/the-fujifilm-gfx-100-vs-salt-water-teardown/",
    ],
    assumptions: "The article notes two air gaps without giving them, so every air gap is assumed, as are the indices.",
  },
  {
    id: "micro-four-thirds-design-v1",
    name: "Micro Four Thirds design plate",
    kind: "patentEquivalent",
    mounts: ["micro-four-thirds"],
    layers: [designPlate(4.11, 1, CROWN_5163)],
    sources: [
      "Olympus and OM System patents print 4.0–4.14 mm plates and Panasonic, Tamron and Cosina patents 4.2 mm; this is the plate of US 10,073,255 B2 (M.Zuiko 17mm f/1.2 PRO) and JP 2020-154139 A (M.Zuiko 12-200mm)",
      "Independent check: “a bit over 4 mm” measured in a Panasonic GX1 (R. Cicala, “The Glass in the Path”, Lensrentals blog, June 2014, https://www.lensrentals.com/blog/2014/06/the-glass-in-the-path-sensor-stacks-and-adapted-lenses/)",
    ],
    assumptions:
      "One plate stands for the whole stack; it is a design value. Bodies differ: Blackmagic cameras for this mount are reported at about 2.4 mm.",
  },
  opticalEquivalent("olympus-e-m5-optical-v1", "Olympus OM-D E-M5", ["micro-four-thirds"], 4, 0.664),
  opticalEquivalent("panasonic-gf1-optical-v1", "Panasonic GF1", ["micro-four-thirds"], 4.2, 0.627),
  opticalEquivalent("panasonic-g6-optical-v1", "Panasonic G6", ["micro-four-thirds"], 4.1, 0.721),
  opticalEquivalent("panasonic-gh4-optical-v1", "Panasonic GH4", ["micro-four-thirds"], 4.15, 0.705),
  opticalEquivalent("blackmagic-2-5k-optical-v1", "Blackmagic 2.5K", ["micro-four-thirds", "canon-ef"], 2.4, 1.29),
  {
    id: "hasselblad-xcd-design-v1",
    name: "Hasselblad X design plate",
    kind: "patentEquivalent",
    mounts: ["hasselblad-xcd"],
    layers: [designPlate(1.8, 1)],
    sources: [
      "Patents for five XCD lenses, two from Nittoh and three from Panasonic, print 1.8 mm of cover glass, among them US 2020/0192060 A1 (XCD 120mm f/3.5), US 2024/0329362 A1 (XCD 25mm f/2.5 V) and US 2020/0319427 A1 (XCD 65mm f/2.8, as 0.8 + 1.0 mm)",
    ],
    assumptions: `${DESIGN_ASSUMPTION} No independent measurement was found.`,
  },
  {
    id: "nikon-1-design-v1",
    name: "Nikon 1 design stack",
    kind: "patentEquivalent",
    mounts: ["nikon-1"],
    layers: [
      { role: "opticalFilter", thicknessMm: 0.5, nd: 1.5168, vd: 63.88, glass: "J-BK7A", gapAfterMm: 1.11 },
      { role: "opticalFilter", thicknessMm: 1.59, nd: 1.5168, vd: 63.88, glass: "J-BK7A", gapAfterMm: 0.3 },
      { role: "opticalFilter", thicknessMm: 0.7, nd: 1.5168, vd: 63.88, glass: "J-BK7A", gapAfterMm: 0.7 },
    ],
    sources: [
      "Filter group FL, three plates and their air gaps: WO 2014/061226 A1, Example 1 (1 NIKKOR 32mm f/1.2); JP 2011-248340 A (1 NIKKOR 10mm f/2.8) prints the same three thicknesses",
    ],
    assumptions:
      "The patents say the group holds a low-pass and an infrared-cut filter without saying which plate is which. The J1 optical measurement supports the total thickness only.",
  },
  opticalEquivalent("nikon-j1-optical-v1", "Nikon J1", ["nikon-1"], 2.8, 0.793),
  {
    id: "panasonic-lumix-s-design-v1",
    name: "Panasonic Lumix S design plate",
    kind: "patentEquivalent",
    mounts: ["l-mount"],
    layers: [designPlate(2.1, 1)],
    sources: [
      "Patents for eight Lumix S lenses print a 2.1 mm plate of nd 1.5168, νd 64.2, among them WO 2020/158622 A1 (S PRO 50mm f/1.4) and US 2021/0055531 A1 (S PRO 24-70mm f/2.8)",
      "Independent check: 1.45 mm of removable glass measured on the S1R (Kolari Vision, https://kolarivision.com/the-panasonic-s1r-disassembly-and-teardown/) plus a bonded window of typically 0.7 mm",
    ],
    assumptions: `${DESIGN_ASSUMPTION} It stands for Panasonic bodies, not for every L-Mount camera.`,
  },
  {
    id: "panasonic-s1r-teardown-v1",
    name: "Panasonic Lumix S1R teardown",
    kind: "estimated",
    mounts: ["l-mount"],
    layers: filterAndWindow(1.45, "infraredCutFilter"),
    sources: [
      "Kolari Vision measured about 1.45 mm for the two removable UV/IR filters together. https://kolarivision.com/the-panasonic-s1r-disassembly-and-teardown/",
      CALDWELL,
      KOLARI_SCOPE,
    ],
    assumptions: `${WINDOW_ASSUMPTION} Kolari estimates about 2.4 mm in all with a thicker window.`,
  },
  {
    id: "leica-sl-design-v1",
    name: "Leica SL design plate",
    kind: "patentEquivalent",
    mounts: ["l-mount"],
    layers: [designPlate(1.41, 0.8)],
    sources: [
      "EP 3 136 147 A1 (Summilux-SL 50mm f/1.4) prints a 1.41 mm plate PT “equivalent to the total optical thickness of the cover glass of the image sensor”; JP 2018-087903 A (Super-Vario-Elmar-SL 16-35mm) prints 1.4 mm",
    ],
    assumptions: `${DESIGN_ASSUMPTION} JP 2022-182997 A (Summicron-SL 50mm f/2) prints 2.1 mm instead, so Leica bodies are not settled by these patents.`,
  },
  {
    id: "canon-eos-r-teardown-v1",
    name: "Canon EOS R teardown",
    kind: "estimated",
    mounts: ["canon-rf"],
    layers: filterAndWindow(1.6, "lowPassFilter"),
    sources: [
      "Low-pass filter and dust-reduction glass “about 1.6 mm” together: Kolari Vision, Canon EOS R teardown, https://kolarivision.com/unbiased-canon-eos-r-disassembly-teardown/",
      CALDWELL,
      KOLARI_SCOPE,
    ],
    assumptions: "The bonded window, every air gap and the index of the filters are assumed.",
  },
  {
    id: "canon-eos-r6-teardown-v1",
    name: "Canon EOS R6 teardown",
    kind: "estimated",
    mounts: ["canon-rf"],
    layers: filterAndWindow(1.25, "infraredCutFilter"),
    sources: [
      "Filter 1.25 mm: Kolari Vision, Canon EOS R6 teardown, https://kolarivision.com/the-canon-eos-r6-disassembly-and-teardown/",
      CALDWELL,
      KOLARI_SCOPE,
    ],
    assumptions: "The bonded window, every air gap and the index of the filter are assumed.",
  },
  {
    id: "kolari-ultra-thin-conversion-v1",
    name: "Kolari Ultra-Thin conversion",
    kind: "estimated",
    mounts: ["sony-fe", "nikon-z", "canon-rf", "l-mount"],
    layers: filterAndWindow(0.2, "opticalFilter"),
    sources: [
      "Kolari Vision specifies a 0.2 mm replacement filter and lists Sony A7, Nikon Z, Canon R and Panasonic S1 conversions. https://kolarivision.com/product/sony-a7-series-thin-filter-legacy-lens-upgrade/",
      "Kolari Vision describes replacing the original Sony A7R IV filter pack. https://kolarivision.com/the-sony-a7r-iv-disassembly-and-teardown/",
      CALDWELL,
      KOLARI_SCOPE,
    ],
    assumptions: `For modified bodies only. ${WINDOW_ASSUMPTION} The conversion service also recalibrates focus. Choose the refocused image plane to compensate for the glass change.`,
  },
  {
    id: "canon-ef-m-zoom-design-v1",
    name: "Canon EF-M 55-200mm design plate",
    kind: "patentEquivalent",
    mounts: ["canon-ef-m"],
    layers: [{ role: "sensorStack", thicknessMm: 1.5, nd: 1.544, vd: 60, gapAfterMm: 1.73 }],
    sources: [
      "JP 2014-219616 A Example 1, surfaces 30–31: the camera-side optical block GB (¶0023, ¶0064). https://patents.google.com/patent/JP2014219616A/en",
    ],
    assumptions: DESIGN_ASSUMPTION,
  },
  {
    id: "canon-ef-m-prime-design-v1",
    name: "Canon EF-M 32mm design plate",
    kind: "patentEquivalent",
    mounts: ["canon-ef-m"],
    layers: [{ role: "sensorStack", thicknessMm: 1.75, nd: 1.544, vd: 60, gapAfterMm: 1.55 }],
    sources: ["JP 2018-180366 A, Numerical Data 1 surfaces 24–25. https://patents.google.com/patent/JP2018180366A/en"],
    assumptions: DESIGN_ASSUMPTION,
  },
  {
    id: "samsung-nx-zoom-design-v1",
    name: "Samsung NX 18-55mm design plate",
    kind: "patentEquivalent",
    mounts: ["samsung-nx"],
    layers: [{ role: "lowPassFilter", thicknessMm: 2.24, nd: 1.51633, vd: 64.14, gapAfterMm: 0.1, glass: "S-BSL7" }],
    sources: [
      "US 8,385,002 B2, Embodiment 1, Table 1, surfaces 23–24. https://patents.google.com/patent/US8385002B2/en",
    ],
    assumptions: DESIGN_ASSUMPTION,
  },
  {
    id: "samsung-nx-macro-design-v1",
    name: "Samsung NX 60mm design plate",
    kind: "patentEquivalent",
    mounts: ["samsung-nx"],
    layers: [{ role: "opticalFilter", thicknessMm: 2.8, nd: 1.5168, vd: 64.2, gapAfterMm: 1 }],
    sources: [
      "US 8,203,795 B2, Embodiment 5, Table 10 surfaces S23–S24 and Table 11 gap G. https://patents.google.com/patent/US8203795B2/en",
    ],
    assumptions: DESIGN_ASSUMPTION,
  },
  {
    id: "four-thirds-tele-design-v1",
    name: "Olympus Four Thirds 50-200mm design plate",
    kind: "patentEquivalent",
    mounts: ["four-thirds"],
    layers: [{ role: "lowPassFilter", thicknessMm: 4, nd: 1.51633, vd: 64.14, gapAfterMm: 1, glass: "S-BSL7" }],
    sources: [
      "US 2004/0042087 A1, Numerical data 3, r33-r34: 4 mm low-pass filter followed by 1 mm of air. https://patents.google.com/patent/US20040042087A1/en",
    ],
    assumptions: DESIGN_ASSUMPTION,
  },
  {
    id: "four-thirds-standard-design-v1",
    name: "Olympus Four Thirds 12-60mm design plate",
    kind: "patentEquivalent",
    mounts: ["four-thirds"],
    layers: [{ role: "coverGlass", thicknessMm: 4.6, nd: 1.51633, vd: 64.14, gapAfterMm: 1.0586, glass: "S-BSL7" }],
    sources: ["US 7,583,450 B2, Example 4 surfaces 27–28. https://patents.google.com/patent/US7583450B2/en"],
    assumptions: DESIGN_ASSUMPTION,
  },
  {
    id: "four-thirds-compact-design-v1",
    name: "Olympus Four Thirds 40-150mm design plate",
    kind: "patentEquivalent",
    mounts: ["four-thirds"],
    layers: [{ role: "sensorStack", thicknessMm: 4.63, nd: 1.5163, vd: 64.1, gapAfterMm: 2.5, glass: "S-BSL7" }],
    sources: [
      "US 2008/0062534 A1, Example 1, r23-r24: camera-side filter block F, separate from the 12 lens elements. https://patents.google.com/patent/US20080062534A1/en",
    ],
    assumptions: DESIGN_ASSUMPTION,
  },
  {
    id: "olympus-four-thirds-7um-design-v1",
    name: "Olympus Four Thirds 7 µm pixel design",
    kind: "patentEquivalent",
    mounts: ["four-thirds"],
    layers: olympusDslrStack(0.84, 1.19),
    sources: [
      `Body 11A with 7 µm pixels uses 0.84, 0.84 and 1.19 mm crystal plates. ${OLYMPUS_DSLR_SOURCE}`,
      QUARTZ_SOURCE,
    ],
    assumptions: OLYMPUS_DSLR_ASSUMPTION,
  },
  {
    id: "olympus-four-thirds-5um-design-v1",
    name: "Olympus Four Thirds 5 µm pixel design",
    kind: "patentEquivalent",
    mounts: ["four-thirds"],
    layers: olympusDslrStack(0.6, 0.85),
    sources: [
      `Body 11B with 5 µm pixels uses 0.60, 0.60 and 0.85 mm crystal plates. ${OLYMPUS_DSLR_SOURCE}`,
      QUARTZ_SOURCE,
    ],
    assumptions: OLYMPUS_DSLR_ASSUMPTION,
  },
  {
    id: "pentax-q-prime-design-v1",
    name: "Pentax Q 01 Standard Prime design stack",
    kind: "patentEquivalent",
    mounts: ["pentax-q"],
    layers: [
      { role: "opticalFilter", thicknessMm: 0.55, nd: 1.5168, vd: 64.2, gapAfterMm: 2.02, glass: "BSC7 (HOYA)" },
      { role: "coverGlass", thicknessMm: 0.5, nd: 1.5168, vd: 64.2, gapAfterMm: 0.53, glass: "BSC7 (HOYA)" },
    ],
    sources: [
      "US 2012/0268834 A1, Numerical Embodiment 1 Table 1 surfaces 15–16 and 17–18; Table 3 dB = 0.53. https://patents.google.com/patent/US20120268834A1/en",
    ],
    assumptions:
      "The two plates stand for the body filter and cover glass. Their separation comes from this design example.",
  },
  {
    id: "pentax-q-zoom-design-v1",
    name: "Pentax Q 02 Standard Zoom design stack",
    kind: "patentEquivalent",
    mounts: ["pentax-q"],
    layers: [
      { role: "opticalFilter", thicknessMm: 0.5, nd: 1.51633, vd: 64.1, gapAfterMm: 0.62, glass: "S-BSL7" },
      { role: "coverGlass", thicknessMm: 0.5, nd: 1.51633, vd: 64.1, gapAfterMm: 0.53, glass: "S-BSL7" },
    ],
    sources: [
      "US 8,824,059 B2, Numerical Embodiment 1 Table 1 surfaces 18–19 and 20–21; Table 2 fB = 0.53. https://patents.google.com/patent/US8824059B2/en",
    ],
    assumptions:
      "The two plates stand for the body filter and cover glass. Their separation comes from this design example.",
  },
  {
    id: "dslr-representative-v1",
    name: "Representative DSLR stack",
    kind: "estimated",
    mounts: ["canon-ef", "canon-ef-s", "nikon-f", "pentax-k", "sony-a", "sigma-sa"],
    layers: [designPlate(2, 1)],
    sources: [
      "“Most SLRs are around 2 mm”; three Canon bodies ranged from 1.8 to 2.45 mm: R. Cicala, “Sensor Stack Thickness Part III: The Summary”, Lensrentals blog, July 2014, https://www.lensrentals.com/blog/2014/07/sensor-stack-thickness-part-iii-the-summary/",
      "Patents print 2.0 mm for the AF-S 20mm f/1.8G (JP 2016-021011 A) and for three Pentax K lenses (US 2010/0073777 A1, US 2019/0250367 A1, US 2020/0301101 A1)",
    ],
    assumptions:
      "A representative value for digital SLRs of any maker, which differ by about half a millimetre. It does not describe film cameras for these mounts.",
  },
  opticalEquivalent("canon-5d-optical-v1", "Canon EOS 5D", ["canon-ef"], 2, 0.33),
  {
    id: "canon-6d-teardown-v1",
    name: "Canon EOS 6D teardown",
    kind: "estimated",
    mounts: ["canon-ef"],
    layers: [
      { role: "opticalFilter", thicknessMm: 0.78, ...CROWN_5168, gapAfterMm: 0.3 },
      { role: "infraredCutFilter", thicknessMm: 0.45, ...CROWN_5168, gapAfterMm: 0.3 },
      { ...TYPICAL_BONDED_WINDOW, gapAfterMm: 0.9 },
    ],
    sources: [
      "Conversion vendor asanmax gives factory dimensions for the two 6D filters, 0.78 mm and 0.45 mm. Cloudy Nights, 27 July 2022, post 6. https://www.cloudynights.com/forums/topic/833783-need-help-about-mod/",
      "G. Honis, Canon 6D full spectrum conversion, steps 38–39, identifies LPF1 as the front filter. https://garyhonislegacy.com/6Dmod/Canon6Dmod4.html",
      "Step 40 shows the separate IR-cut LPF2 and the cover that remains on the sensor. https://www.garyhonislegacy.com/6Dmod/Canon6Dmod5.html",
      CALDWELL,
    ],
    assumptions:
      "The 0.71 mm window, gaps and indices are assumed. The two measured filter dimensions describe the removable assemblies. Both are treated as clear crown without polarization splitting.",
  },
  {
    id: "canon-300d-teardown-v1",
    name: "Canon EOS 300D / Digital Rebel teardown",
    kind: "estimated",
    mounts: ["canon-ef", "canon-ef-s"],
    layers: filterAndWindow(2.7, "infraredCutFilter"),
    sources: [
      "G. Honis, Canon Digital Rebel 300D modification. The original IR-cut filter measures 27 × 19.6 × 2.7 mm. https://www.garyhonislegacy.com/rebelmod.html",
      CALDWELL,
    ],
    assumptions: WINDOW_ASSUMPTION,
  },
  {
    id: "canon-350d-teardown-v1",
    name: "Canon EOS 350D / Rebel XT teardown",
    kind: "estimated",
    mounts: ["canon-ef", "canon-ef-s"],
    layers: filterAndWindow(2.48, "infraredCutFilter"),
    sources: [
      "C. Buil, Canon EOS 350D filter removal. The original IR rejection filter is 2.48 mm thick. https://buil.astrosurf.com/350d/350d.htm",
      "M. Keinath measured 2.46 mm on another 350D. https://www.4photos.de/camera-diy/exchangeable-filter-dslr.html",
      CALDWELL,
    ],
    assumptions: `This profile uses Buil's reading. ${WINDOW_ASSUMPTION}`,
  },
  {
    id: "canon-650d-teardown-v1",
    name: "Canon EOS 650D / Rebel T4i teardown",
    kind: "measured",
    mounts: ["canon-ef", "canon-ef-s"],
    layers: canonCropStack(0.6),
    sources: [
      `In his June 10 reply to Wiebe, Cicala reports breaking a T4i sensor open and finding three 0.6 mm pieces. The two front filters alone account for the table's 1.2 mm. ${LENSRENTALS}`,
      "Canon Camera Museum lists EF and EF-S lenses for this body. https://global.canon/en/c-museum/product/dslr811.html",
    ],
    assumptions: "The last piece is treated as the sensor window. All air gaps and glass indices are assumed.",
  },
  {
    id: "canon-50d-teardown-v1",
    name: "Canon EOS 50D / 450D–550D teardown",
    kind: "estimated",
    mounts: ["canon-ef", "canon-ef-s"],
    layers: canonCropStack(TYPICAL_BONDED_WINDOW.thicknessMm),
    sources: [
      `Camera converter Wiebe reports two removable 0.6 mm plates for the 50D, 450D, 500D and 550D in a June 10 comment on ${LENSRENTALS}`,
      "Wiebe also gives a combined 1.2 mm for the 550D in the conversion guide. https://www.ir-photo.net/ir_mod.html",
      CALDWELL,
    ],
    assumptions:
      "The 0.71 mm bonded window, air gaps and glass indices are assumed. For the 450D, the alternate Honis profile uses a thicker front filter.",
  },
  {
    id: "canon-60d-teardown-v1",
    name: "Canon EOS 60D",
    kind: "estimated",
    mounts: ["canon-ef", "canon-ef-s"],
    layers: filterAndWindow(1.1, "opticalFilter"),
    sources: [
      "Conversion vendor asanmax reports 1.10 mm for the two original EOS 60D filters together. The replacement glass was 1.00 mm. Cloudy Nights, July 2021. https://www.cloudynights.com/forums/topic/781608-astro-modified-canon-60d-infinity-focus/",
      CALDWELL,
    ],
    assumptions: `The individual filter thicknesses are unknown. ${WINDOW_ASSUMPTION}`,
  },
  {
    id: "canon-450d-honis-v1",
    name: "Canon EOS 450D / Rebel XSi (Honis)",
    kind: "estimated",
    mounts: ["canon-ef", "canon-ef-s"],
    layers: [
      { role: "opticalFilter", thicknessMm: 0.73, ...CROWN_5168, gapAfterMm: 0.3 },
      { role: "infraredCutFilter", thicknessMm: 0.6, ...CROWN_5168, gapAfterMm: 0.3 },
      { ...TYPICAL_BONDED_WINDOW, gapAfterMm: 0.9 },
    ],
    sources: [
      "G. Honis reports 0.73 mm for LPF1 and 0.60 mm for LPF2 in the stock 450D, 1.33 mm combined. Cloudy Nights, 21 January 2015, post 5. https://www.cloudynights.com/forums/topic/488823-ability-to-reach-infinity-with-lens-self-mod-cam/",
      `Wiebe reports 1.20 mm combined for several bodies including the 450D in a June 10 comment on ${LENSRENTALS}`,
      CALDWELL,
    ],
    assumptions:
      "This uses Honis’s 450D-specific dimensions. The 0.71 mm window, gaps and glass indices are assumed. Both filters are treated as clear crown without polarization splitting.",
  },
  {
    id: "nikon-d70-teardown-v1",
    name: "Nikon D70 teardown",
    kind: "estimated",
    mounts: ["nikon-f"],
    layers: filterAndWindow(1.33, "infraredCutFilter"),
    sources: [
      "C. Buil, Nikon D70 IR cut filter removal, part three (f). The removable IR filter is about 1.33 mm thick. https://buil.astrosurf.com/d70/ircut.htm",
      `Shane Elen reports a similar D70 physical measurement of 1.4 mm in ${LENSRENTALS}`,
      CALDWELL,
    ],
    assumptions: WINDOW_ASSUMPTION,
  },
  {
    id: "nikon-d90-teardown-v1",
    name: "Nikon D90 teardown",
    kind: "estimated",
    mounts: ["nikon-f"],
    layers: [
      { role: "infraredCutFilter", thicknessMm: 0.72, ...CROWN_5168, gapAfterMm: 0.3 },
      { role: "opticalFilter", thicknessMm: 0.318, ...CROWN_5168, gapAfterMm: 0 },
      { role: "infraredCutFilter", thicknessMm: 0.318, ...CROWN_5168, gapAfterMm: 0 },
      { role: "lowPassFilter", thicknessMm: 0.737, ...QUARTZ, gapAfterMm: 0.3 },
      { ...TYPICAL_BONDED_WINDOW, gapAfterMm: 0.9 },
    ],
    sources: [
      "T. J. Nelson, Nikon D90 infrared conversion. The front dust filter is 0.72 mm. The cemented pack measures 1.374 ± 0.002 mm, with clear, color correction and low-pass layers of 0.318, 0.318 and 0.737 mm. https://www.randombio.com/d90infrared.html",
      "T. Lombry gives a different pair of figures, 0.7 and 1 mm, in the D90 filter photograph caption. https://www.astrosurf.com/luxorion/photo-ir-uv.htm",
      QUARTZ_SOURCE,
      CALDWELL,
    ],
    assumptions: `Nelson’s individual readings sum to 1.373 mm for the cemented pack, within his measurement tolerance. ${NIKON_FILTER_ASSUMPTION}`,
  },
  {
    id: "nikon-d100-ccd-v1",
    name: "Nikon D100 CCD",
    kind: "estimated",
    mounts: ["nikon-f"],
    layers: [{ role: "infraredCutFilter", thicknessMm: 0.75, ...CROWN_5168, gapAfterMm: 0.5 }, ICX413AQ_WINDOW],
    sources: [
      `S. Elen reports 0.75 mm for the D100 in the physical measurements column of ${LENSRENTALS}`,
      "Life Pixel shows the D100 hot mirror lifting out of its retainer. https://www.lifepixel.com/tutorials/infrared-diy-tutorials/nikon-d100",
      ...ICX413AQ_SOURCES,
    ],
    assumptions: `The 0.75 mm reading is attributed to the removable filter because the CCD alone carries a 0.70 mm window. The table leaves this distinction open. ${ICX413AQ_ASSUMPTION}`,
  },
  {
    id: "nikon-d600-teardown-v1",
    name: "Nikon D600 teardown",
    kind: "estimated",
    mounts: ["nikon-f"],
    layers: [
      { role: "lowPassFilter", thicknessMm: 0.8, ...QUARTZ, gapAfterMm: 0.3 },
      { role: "infraredCutFilter", thicknessMm: 0.484, ...CROWN_5168, gapAfterMm: 0.3 },
      { ...TYPICAL_BONDED_WINDOW, gapAfterMm: 0.9 },
    ],
    sources: [
      "The Landingfield, 1 March 2017. The D600 color filter measured 0.484 mm by micrometer. A roughly 5 µm beam separation through the front UV/IR filter suggested a 0.8 mm crystal. The photo shows a separate sensor cover. https://landingfield.wordpress.com/2017/03/01/no-aa-filter-more-of-a-marketing-hype/",
      QUARTZ_SOURCE,
      CALDWELL,
    ],
    assumptions: `The front plate thickness is inferred from the author's microscope observation. ${NIKON_FILTER_ASSUMPTION}`,
  },
  {
    id: "nikon-d800e-teardown-v1",
    name: "Nikon D800E teardown",
    kind: "estimated",
    mounts: ["nikon-f"],
    layers: [
      { role: "opticalFilter", thicknessMm: 0.5, ...CROWN_5168, gapAfterMm: 0 },
      { role: "lowPassFilter", thicknessMm: 1, ...QUARTZ, gapAfterMm: 0.3 },
      { role: "coverGlass", thicknessMm: 1, ...QUARTZ, gapAfterMm: 0.9 },
    ],
    sources: [
      "R. O’Toole, Photomacrography, 30–31 December 2019. Calipers showed a cemented 0.50 and 1.00 mm pair, a gasket gap and 1.00 mm of glass on the D800E sensor. https://www.photomacrography.net/forum/viewtopic.php?p=256932#p256923",
      "Nikon Professional Services, D800/D800E Tips, explains how the D800E’s second low-pass plate reverses the separation from the first. https://nps.nikonimaging.com/technical_info/technical_solutions/d800_d800e_tips/d800e/",
      "The Landingfield, 22 April 2017, identifies a quartz cover on the IMX094AQP. https://landingfield.wordpress.com/2017/04/22/microscopic-survey-of-recent-image-sensors/",
      QUARTZ_SOURCE,
    ],
    assumptions:
      "The 2.50 mm total counts visible glass only. The observer could not rule out hidden layers. The model assumes a crown front plate, two ordinary quartz plates including the sensor cover, and estimated air gaps. It omits adhesive and polarization splitting.",
  },
  {
    id: "nikon-d810-teardown-v1",
    name: "Nikon D810",
    kind: "estimated",
    mounts: ["nikon-f"],
    layers: [
      { role: "opticalFilter", thicknessMm: 0.6, ...CROWN_5168, gapAfterMm: 0.3 },
      { role: "infraredCutFilter", thicknessMm: 0.6, ...CROWN_5168, gapAfterMm: 0.3 },
      { ...TYPICAL_BONDED_WINDOW, gapAfterMm: 0.9 },
    ],
    sources: [
      "Vikt(or), Monitor repair forum, 13 March 2020. The D810 has a 46 × 40 mm IR-coated dust plate and a 44 × 28 mm blue-green filter, each 0.60 mm thick. https://forum-monitor.net.ru/threads/653891/",
      "Life Pixel, Nikon D810 infrared conversion, steps 16–17, shows the two filters in removal order. https://www.lifepixel.com/tutorials/infrared-diy-tutorials/life-pixel-nikon-d810-diy-digital-infrared-conversion-tutorial",
      CALDWELL,
    ],
    assumptions:
      "The repair report gives no measurement method. Both filters use clear crown in the model. The 0.71 mm sensor window, glass indices and air gaps are assumed.",
  },
  {
    id: "nikon-d850-optical-v1",
    name: "Nikon D850 optical equivalent",
    kind: "estimated",
    mounts: ["nikon-f"],
    layers: [{ role: "sensorStack", thicknessMm: 2.5, nd: 1.52, vd: 64.2, gapAfterMm: 0.9 }],
    sources: [
      "L. Chambers, 3 November 2018 update, estimates about 2.5 mm for the D850. https://diglloyd.com/blog/2018/20181009_1248-NikonZ7-cover-glass-thickness.html",
      "Chambers, 28 August 2021, defines his totals as including the bonded glass and lists the D850 at 2.5 mm. https://diglloyd.com/blog/2021/20210828_1200-sensor-cover-glass-thickness.html",
    ],
    assumptions:
      "One plate represents the entire stack including the sensor window. The same author gives both estimates without a measurement method or layer dimensions. The index of 1.52, dispersion and final air gap are assumed.",
  },
  {
    id: "nikon-d7000-teardown-v1",
    name: "Nikon D7000 teardown",
    kind: "estimated",
    mounts: ["nikon-f"],
    layers: [
      { role: "lowPassFilter", thicknessMm: 0.538, ...QUARTZ, gapAfterMm: 0.3 },
      { role: "infraredCutFilter", thicknessMm: 0.644, ...CROWN_5168, gapAfterMm: 0 },
      { role: "lowPassFilter", thicknessMm: 0.538, ...QUARTZ, gapAfterMm: 0.3 },
      { ...TYPICAL_BONDED_WINDOW, gapAfterMm: 0.9 },
    ],
    sources: [
      "The Landingfield, Nikon D7000 H-Alpha Conversion, 25 April 2012. Micrometer readings give 1.182 mm for the rear pack and 0.538 mm for its crystal. The front dust filter is described as similar in thickness to that crystal. https://landingfield.wordpress.com/2012/04/25/nikon-d7000-h-alpha-conversion/",
      QUARTZ_SOURCE,
      CALDWELL,
    ],
    assumptions: `The front plate is assumed to match the rear crystal. The wave plate and color filter share the remaining 0.644 mm of the rear pack and are traced together. ${NIKON_FILTER_ASSUMPTION}`,
  },
  {
    id: "nikon-d5300-teardown-v1",
    name: "Nikon D5300 teardown",
    kind: "estimated",
    mounts: ["nikon-f"],
    layers: filterAndWindow(0.72, "infraredCutFilter"),
    sources: [
      "Conversion vendor asanmax reports 0.72 ± 0.01 mm for the factory pack. Cloudy Nights, 17 February 2021, post 13. https://www.cloudynights.com/forums/topic/705820-diy-astromoding-a-nikon-d5300-camera/",
      "Mike in Rancho measured 0.75 mm with digital calipers. Cloudy Nights, post 16. https://www.cloudynights.com/forums/topic/761679-nikon-d5300-modification-how-to/",
      "Night Sky Camera shows the D5300 double filter and explains the remaining protective glass. https://nightskycamera.com/services_full_spectrum/",
      CALDWELL,
    ],
    assumptions: `The model uses the converter's 0.72 mm reading. ${WINDOW_ASSUMPTION}`,
  },
  {
    id: "nikon-d5500-teardown-v1",
    name: "Nikon D5500 teardown",
    kind: "estimated",
    mounts: ["nikon-f"],
    layers: filterAndWindow(0.7, "infraredCutFilter"),
    sources: [
      "Conversion vendor asanmax gives 0.70 mm for the factory filter pack and describes at least two bonded components. Cloudy Nights, September 2021, posts 3 and 7. https://www.cloudynights.com/forums/topic/786806-ha-modding-a-nikon-d5500-what-are-my-options/",
      "Life Pixel shows the removable D5500 filter. https://www.lifepixel.com/tutorials/infrared-diy-tutorials/life-pixel-nikon-d5500-diy-digital-infrared-conversion-tutorial",
      CALDWELL,
    ],
    assumptions: WINDOW_ASSUMPTION,
  },
  {
    id: "pentax-ist-d-ccd-v1",
    name: "Pentax *ist D CCD",
    kind: "estimated",
    mounts: ["pentax-k"],
    layers: [{ role: "opticalFilter", thicknessMm: 1.2, ...CROWN_5168, gapAfterMm: 0.5 }, ICX413AQ_WINDOW],
    sources: [
      "V. Miceli, Pentax *ist D IR Mod, 2009, before Fig. 14. The original infrared and anti-aliasing plates together measure 1.20 mm. https://sites.google.com/site/vincenzomiceli/pentax-ist-d-ir-mod-2009",
      ...ICX413AQ_SOURCES,
    ],
    assumptions: `The two removable plates are traced together because the individual thicknesses are unknown. ${ICX413AQ_ASSUMPTION}`,
  },
  {
    id: "pentax-ist-ds-teardown-v1",
    name: "Pentax *ist DS teardown",
    kind: "measured",
    mounts: ["pentax-k"],
    layers: [
      { role: "opticalFilter", thicknessMm: 2.2, ...CROWN_5168, gapAfterMm: 0.5 },
      { ...ICX413AQ_WINDOW, thicknessMm: 0.8 },
    ],
    sources: [
      "超画伯の写真漂流記, PENTAX *ist DS Monochrome 改造, 10 April 2026. The original IR and low-pass pack measured 2.20 mm and the CCD cover 0.80 mm. The replacement parts were 2.00 and 1.00 mm. https://photos.doriyama.com/?p=8519",
      ICX413AQ_PACKAGE,
    ],
    assumptions:
      "This uses the teardown’s 0.80 mm window in place of Sony’s nominal 0.70 mm. The window uses the nominal index and estimated dispersion. The filter pack is traced as one clear crown plate. Both air gaps are assumed.",
  },
  {
    id: "pentax-k-1-family-v1",
    name: "Pentax K-1 / K-1 Mark II",
    kind: "estimated",
    mounts: ["pentax-k"],
    layers: filterAndWindow(1.1, "infraredCutFilter", 0.7),
    sources: [
      "Medex, PentaxForums, 26 January 2024, post 12. In a K-1 Mark II discussion the converter describes 1.10 mm of bonded dust window and dichroic filter plus a 0.70 mm protective window, explicitly mentioning the K-1. https://www.pentaxforums.com/forums/58-troubleshooting-beginner-help/464805-k1-ii-sensor-gunk-sensor-replacement.html",
      "Ricoh describes upgrading a K-1 to Mark II performance by replacing its circuit board. https://www.ricoh-imaging.co.jp/english/products/k-1/special/challengers/challengers01.html",
    ],
    assumptions:
      "The two generations share this estimate. The report gives no measurement method or separate readings for each model. The bonded pair is traced as one clear crown plate. Glass indices, dispersion and air gaps are assumed.",
  },
  {
    id: "pentax-k110d-teardown-v1",
    name: "Pentax K110D teardown",
    kind: "estimated",
    mounts: ["pentax-k"],
    layers: filterAndWindow(1.6, "infraredCutFilter"),
    sources: [
      "Nico reports dimensions of 28 × 22 × 1.6 mm for a removed K110D filter. PentaxForums, 21 July 2008, post 2. The thread title refers to the K100D, whose filter the author could not confirm. https://www.pentaxforums.com/forums/6-pentax-dslr-discussion/32702-size-k100d-hot-filter.html",
      CALDWELL,
    ],
    assumptions: `This treats the reported K110D part as the full removable pack. ${WINDOW_ASSUMPTION}`,
  },
  {
    id: "leica-m8-ccd-v1",
    name: "Leica M8 CCD",
    kind: "measured",
    mounts: ["leica-m"],
    layers: [{ role: "coverGlass", thicknessMm: 0.5, nd: 1.523, vd: 58.6, gapAfterMm: 0.86 }],
    sources: [
      `The Leica M8 physical measurement is 0.5 mm in ${LENSRENTALS}`,
      "Kodak identifies the KAF-10500 as the M8 sensor. https://www.dpreview.com/articles/2149713980/kodakccdleicam8/",
      "Leica M8 Product Information, p. 3, specifies a 0.5 mm cover. https://www.photoxels.com/images/Leica/m8/M8%20Product%20Information_en.pdf#page=3",
      "Kodak KAF-10500, MTD/PS-0962 rev. 4, Figs. 17–19. The Kyocera B-7 IR-absorbing cover is 0.50 mm thick and the distance from its front to the die is 1.36 mm. https://www.photo-lovers.org/pdf/kaf-10500longspec.pdf#page=26",
    ],
    assumptions:
      "The 0.86 mm air gap uses the nominal package dimensions. The index and dispersion are assumed. The model omits coatings and any external lens filter.",
  },
  {
    id: "leica-m9-ccd-v1",
    name: "Leica M9 CCD",
    kind: "measured",
    mounts: ["leica-m"],
    layers: [{ role: "coverGlass", thicknessMm: 0.8, nd: 1.54021, vd: 64.51, gapAfterMm: 0.76 }],
    sources: [
      `The Leica M9 physical measurement is 0.8 mm in ${LENSRENTALS}`,
      "Kodak identifies the KAF-18500 as the M9 sensor. https://www.dpnow.com/articles/6353.html",
      "ON Semiconductor KAF-18500, ordering information and Figs. 17–18. The sealed Schott S8612 cover is 0.8 mm thick. The seat and die are nominally 2.70 and 1.94 mm above the package base. https://www.onsemi.com/download/data-sheet/pdf/kaf-18500-d.pdf",
      "Schott S8612 data sheet, 3 May 2023. The d-line index and Abbe number use the published Sellmeier coefficients at the d, F and C lines. https://media.schott.com/api/public/content/914ce28285c148de9c3388aae9b343b5?download=true&v=bd9564de#page=55",
    ],
    assumptions:
      "For the original CCD cover. The 0.76 mm gap uses the nominal package dimensions. Dispersion is approximated from the Abbe number. Coatings and absorption are omitted.",
  },
  {
    id: "leica-m-representative-v1",
    name: "Leica M digital stack (representative)",
    kind: "estimated",
    mounts: ["leica-m"],
    layers: [designPlate(0.8, 0.5)],
    sources: [
      "0.8 mm: L. Chambers, 28 August 2021, https://www.diglloyd.com/blog/2021/20210828_1200-sensor-cover-glass-thickness.html; “less than a 1 mm stack”: R. Cicala, Lensrentals blog, July 2014",
      "Third-party M-mount patents print 0.85 mm: CN 118534627 A and CN 118244463 A (Thypoch)",
    ],
    assumptions: "A representative value; models differ, and it does not describe film M cameras.",
  },
] as const satisfies readonly SensorStackProfile[];

export type SensorStackProfileId = (typeof SENSOR_STACK_PROFILES)[number]["id"];

const PROFILE_BY_ID: ReadonlyMap<string, SensorStackProfile> = new Map(
  SENSOR_STACK_PROFILES.map((profile) => [profile.id, profile]),
);

/** The registry profile of an id from data or a URL, or undefined for an unknown or retired one. */
export function sensorStackProfile(id: string): SensorStackProfile | undefined {
  return PROFILE_BY_ID.get(id);
}

/** One-way lens-to-body adapters expand explicit choices. Automatic defaults still use the lens's own mount. */
const ADAPTED_BODY_MOUNTS: Readonly<Partial<Record<LensMountId, LensMountId>>> = {
  "nikon-f": "nikon-z",
  "canon-ef": "canon-rf",
  "sony-a": "sony-fe",
};

/** Resolve the body for both menu choices and saved simulations, preferring a native match when both fit. */
export function sensorStackBodyMount(profile: SensorStackProfile, lensMount: LensMountId): LensMountId | undefined {
  if (profile.mounts.includes(lensMount)) return lensMount;
  const adapted = ADAPTED_BODY_MOUNTS[lensMount];
  return adapted && profile.mounts.includes(adapted) ? adapted : undefined;
}

/** A mount's automatic default; `byFormat` holds the image formats whose bodies carry a different stack. */
export interface SensorStackMountDefault {
  profile: SensorStackProfileId;
  byFormat?: Readonly<Partial<Record<ImageFormatId, SensorStackProfileId>>>;
}

/** The reviewed automatic default of each mount whose evidence agrees. */
export const SENSOR_STACK_MOUNT_DEFAULTS: Readonly<Partial<Record<LensMountId, SensorStackMountDefault>>> = {
  "nikon-z": { profile: "nikon-z-design-v1" },
  "sony-fe": { profile: "sony-e-full-frame-design-v1", byFormat: { "aps-c": "sony-e-aps-c-design-v1" } },
  "fujifilm-x": { profile: "fujifilm-x-design-v1" },
  "fujifilm-g": { profile: "fujifilm-g-design-v1" },
  "micro-four-thirds": { profile: "micro-four-thirds-design-v1" },
  "hasselblad-xcd": { profile: "hasselblad-xcd-design-v1" },
  "nikon-1": { profile: "nikon-1-design-v1" },
};

/** Mounts reviewed and left without an automatic default, and why. */
export const SENSOR_STACK_MOUNTS_WITHOUT_DEFAULT: Readonly<Partial<Record<LensMountId, string>>> = {
  "canon-rf": "Canon's own patents print 1.0, 1.5, 1.96 and 2.0 mm, and two teardowns differ by 0.35 mm.",
  "l-mount": "Panasonic patents print 2.1 mm and Leica patents 1.4, 1.41 and 2.1 mm for bodies on one mount.",
  "samsung-nx": "Samsung patents print 2.0 mm, 2.24 mm and 2.8 mm.",
  "canon-ef-m": "Canon patents print 1.0, 1.5 and 1.75 mm.",
  "four-thirds": "Olympus lens patents differ and the DSLR body patent varies the low-pass plates with pixel pitch.",
  "pentax-q": "The Q designs differ in the separation and thickness of the filter and cover glass.",
  "canon-ef-s": "The 650D has a measured window, but the window thickness on earlier bodies remains uncertain.",
  "canon-ef": "The mount spans film and digital bodies, and digital bodies differ.",
  "nikon-f": "The mount spans film and digital bodies, and digital bodies differ.",
  "pentax-k": "The mount spans film and digital bodies.",
  "leica-m": "The mount spans film and digital bodies.",
};
