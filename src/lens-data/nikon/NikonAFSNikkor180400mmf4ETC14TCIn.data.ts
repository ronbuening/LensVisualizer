import type { LensDataV2Input } from "../../types/lensDataV2.js";

/**
 * NIKON AF-S NIKKOR 180-400mm f/4 E TC1.4 FL ED VR — TC 1.4x IN
 *
 * Source: WO 2019/131993 A1, second embodiment, Example 1, Figure 9 and Tables 8-10.
 * Table 10 explicitly states that object and surfaces 1-45 are identical to Table 8,
 * then publishes the inserted converter and renumbered rear group. No numerical
 * surfaces are borrowed from another example. This is a complete TC-in prescription.
 * Active model: 35 powered elements / 23 air-separated groups, 61 authored surfaces.
 * The patent converter has 8 elements / 4 groups; Nikon markets 8 / 5 for production.
 *
 * Active normalization folds out the same-index dummy planes. The patent's optical
 * filters (¶0254; 1.51680 / 63.88) keep their printed physical gaps: FL1 (Table 10 surfaces
 * 62-63, 1.5 mm) sits in G4D between L49+L410 and L411 with 6.5 mm of air each side,
 * the slip-in filter position. Nikon's user's manual says a filter must be inserted in
 * the slip-in holder (40.5 mm NC filter supplied), so FL1 is drawn as a plane-parallel
 * plate and is not counted in elementCount. FL2 (Table 10 surfaces 69-70, 2.0 mm) lies behind
 * the last lens and is modeled in `rearPlates` (traced, not drawn): the last surface
 * stores the space to FL2, then 0.100 mm to the image. EFL equals the former air-equivalent
 * fold.
 * Image plane: Table 10's printed spacings (10.827 + 40.582 = 51.409 mm to FL2) leave the
 * plane 0.454 / 0.497 / 0.551 mm short of paraxial focus; its summary (f exactly 1.40006 x
 * Table 8, Bf 52.827 constant over zoom) does not reproduce, and no single value isolates
 * why. S67 is re-solved to one minimax value, 51.409 -> 51.911458 mm (residual
 * -0.049 / -0.006 / +0.049 mm, <= 1.3 depths); the infinity G1B gaps stay shared with the
 * TC-out file. The close rows are then re-solved to 2.000 m physical (was 2.001193 m).
 * No uniform scaling is applied. The source uses d-line nd and vd and is all-spherical.
 *
 * Partial dispersion: the patent prints no θgF column, only the Table 11 deviations
 * ΔθgF = 0.0649 (L11) and 0.0391 (L12) against its own line, ΔθgF = θgF −
 * (0.648327 − 0.0018024·νd) (¶0155–0156). `dPgF` is the θgF recovered from that
 * deviation minus the engine's normal line (0.6438 − 0.001682·νd), not the patent's ΔθgF.
 *
 * Catalog glass names identify compatible current spectral proxies, not source-named
 * suppliers, production melts, or resin identities. Source nd/vd and the two published
 * partial-dispersion constraints are retained independently.
 *
 * Focus status: CONSTRAINED_RECONSTRUCTION. The patent publishes axial movement of
 * cemented G1B (L16+L17) but no finite-focus spacing table. The close-focus rows are
 * code-solved at Nikon's marketed 2.0 m minimum distance from the image plane while
 * conserving the two adjacent G1B air gaps at a total of 34.399 mm.
 *
 * The stop radius is derived from the design f-number and held at every zoom station:
 * the fixed stop semi-diameter is 17.6015935775093 mm. nominalFNumber stores the exact
 * per-state modeled values from the original calibration required to preserve this one
 * physical stop in the rounded active prescription. Patent and marketed f-numbers remain
 * documented separately.
 *
 * Semi-diameters are inferred from exact marginal and chief-ray envelopes at all zoom
 * positions, at infinity and reconstructed close focus, then figure-audited against
 * Figures 7 and 9. The two thin G2 air gaps require gapSagFrac=1.0; clear apertures
 * remain below mathematical rim contact and contain the defined representative bundles.
 *
 * Manufacturer sources:
 * https://imaging.nikon.com/imaging/lineup/lens/f-mount/zoom/telephotozoom/af-s_180-400mmf_4e_tc14_fl_ed_vr/
 * https://www.nikon.com/company/news/2018/0109_lens_01.html
 */

const LENS_DATA = {
  schema: 2,
  key: "nikon-af-s-nikkor-180-400mm-f4e-tc14-fl-ed-vr-tc-in",
  maker: "Nikon",
  name: "NIKON AF-S NIKKOR 180-400mm f/4 E TC1.4 FL ED VR — TC 1.4x Engaged",
  subtitle: "WO 2019/131993 A1 Table 10 — TC in; constrained 2.0 m focus reconstruction",
  visible: false,

  catalog: {
    lensMounts: ["nikon-f"],
    imageFormat: "135-full-frame",
    specs: [
      "TC 1.4x IN — EXAMPLE 1",
      "35 ELEMENTS / 23 GROUPS",
      "257.052–548.825 mm DESIGN ZOOM",
      "f/5.74 MODELED",
      "ALL-SPHERICAL",
    ],
    elementCount: 35,
    groupCount: 23,
    acceptsTeleconverters: true, // Nikon lists TC-20E III; autofocus limitations depend on host and camera.
    opticalConfiguration: {
      groupKey: "nikon-af-s-nikkor-180-400mm-f4e-tc14-fl-ed-vr-configurations",
      label: "TC 1.4x IN",
      order: 1,
    },
    focalLengthMm: { marketing: [252, 560], design: [257.052, 548.825] },
    fNumber: { marketing: 5.6, design: 5.744299827765631 },
  },

  source: {
    patentNumber: "WO 2019/131993 A1",
    example: { label: "Table 10", id: "10" },
    patentYear: 2019,
    authors: ["Mitsuaki Wada", "Masashi Yamashita"],
    assignees: ["Nikon Corporation"],
  },

  elements: [
    {
      id: 1,
      name: "L11",
      label: "Element L11",
      type: "Biconvex Positive",
      nd: 1.43385,
      vd: 95.23,
      focalLengthMm: 402.95402032801616,
      glass: "Fluorite (CaF2; production-correlation supported)",
      apd: "patent",
      apdNote:
        "Patent Table 11 ΔθgF = +0.0649 by the patent's line (θgF − 0.648327 + 0.0018024·νd), i.e. θgF = 0.5416; runtime dPgF +0.05796.",
      role: "Positive front collector in G1A.",
      dPgF: 0.057961,
    },
    {
      id: 2,
      name: "L12",
      label: "Element L12",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.57,
      focalLengthMm: 218.16887759143026,
      glass: "J-FKH1 class (HIKARI exact nd/νd pair)",
      apd: "patent",
      apdNote:
        "Patent Table 11 ΔθgF = +0.0391 by the patent's line (θgF − 0.648327 + 0.0018024·νd), i.e. θgF = 0.5386; runtime dPgF +0.03369.",
      role: "Second low-dispersion positive collector in G1A.",
      dPgF: 0.033686,
    },
    {
      id: 3,
      name: "L13",
      label: "Element L13",
      type: "Biconcave Negative",
      nd: 1.72047,
      vd: 34.71,
      focalLengthMm: -369.53976513647683,
      glass: "S-NBH8 class (OHARA exact nd/νd pair)",
      role: "Negative chromatic partner in G1A.",
    },
    {
      id: 4,
      name: "L14",
      label: "Element L14",
      type: "Negative Meniscus",
      nd: 1.7725,
      vd: 49.62,
      focalLengthMm: -178.90478456768938,
      glass: "J-LASF016 (Hikari catalog equivalent; production supplier unspecified)",
      role: "Front member of the L14+L15 cemented pair.",
      cemented: "D1",
    },
    {
      id: 5,
      name: "L15",
      label: "Element L15",
      type: "Positive Meniscus",
      nd: 1.49782,
      vd: 82.57,
      focalLengthMm: 120.56019907855514,
      glass: "J-FKH1 class (HIKARI exact nd/νd pair)",
      role: "Rear member of the L14+L15 cemented pair.",
      cemented: "D1",
    },
    {
      id: 6,
      name: "L16",
      label: "Element L16",
      type: "Positive Meniscus",
      nd: 1.79504,
      vd: 28.69,
      focalLengthMm: 374.5578320151298,
      glass: "J-LAFH3 class (HIKARI exact nd/νd pair)",
      role: "Front member of the negative cemented internal-focus group G1B.",
      cemented: "D2",
    },
    {
      id: 7,
      name: "L17",
      label: "Element L17",
      type: "Biconcave Negative",
      nd: 1.5168,
      vd: 63.88,
      focalLengthMm: -109.98054083266055,
      glass: "J-BK7 (Hikari catalog equivalent; production supplier unspecified)",
      role: "Rear member of the negative cemented internal-focus group G1B.",
      cemented: "D2",
    },
    {
      id: 8,
      name: "L18",
      label: "Element L18",
      type: "Positive Meniscus",
      nd: 1.72916,
      vd: 54.61,
      focalLengthMm: 307.6186365889908,
      glass: "J-LAK18 (Hikari catalog equivalent; production supplier unspecified)",
      role: "Positive relay subgroup G1C.",
    },
    {
      id: 9,
      name: "L21",
      label: "Element L21",
      type: "Biconcave Negative",
      nd: 1.881,
      vd: 40.14,
      focalLengthMm: -70.31280115013362,
      glass: "TAFD33 (Hoya catalog equivalent; production supplier unspecified)",
      role: "Leading negative element of variator G2.",
    },
    {
      id: 10,
      name: "L22",
      label: "Element L22",
      type: "Biconcave Negative",
      nd: 1.49782,
      vd: 82.57,
      focalLengthMm: -79.85731480515695,
      glass: "J-FKH1 class (HIKARI exact nd/νd pair)",
      role: "Front member of the L22+L23 variator pair.",
      cemented: "D3",
    },
    {
      id: 11,
      name: "L23",
      label: "Element L23",
      type: "Biconvex Positive",
      nd: 1.80379,
      vd: 23.82,
      focalLengthMm: 79.1509413845602,
      glass: "804238 very-dense flint class (catalog unresolved)",
      role: "Rear member of the L22+L23 variator pair.",
      cemented: "D3",
    },
    {
      id: 12,
      name: "L24",
      label: "Element L24",
      type: "Negative Meniscus",
      nd: 1.49782,
      vd: 82.57,
      focalLengthMm: -166.91817678755288,
      glass: "J-FKH1 class (HIKARI exact nd/νd pair)",
      role: "Rear negative element of variator G2.",
    },
    {
      id: 13,
      name: "L31",
      label: "Element L31",
      type: "Positive Meniscus",
      nd: 1.6968,
      vd: 55.52,
      focalLengthMm: 391.5877515041567,
      glass: "J-LAK14 (Hikari catalog equivalent; production supplier unspecified)",
      role: "Leading positive element of compensator G3.",
    },
    {
      id: 14,
      name: "L32",
      label: "Element L32",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.57,
      focalLengthMm: 79.38823373030546,
      glass: "J-FKH1 class (HIKARI exact nd/νd pair)",
      role: "Front member of the L32+L33 compensator pair.",
      cemented: "D4",
    },
    {
      id: 15,
      name: "L33",
      label: "Element L33",
      type: "Negative Meniscus",
      nd: 1.902,
      vd: 25.26,
      focalLengthMm: -169.9981573843895,
      glass: "J-LASFH24 (Hikari catalog equivalent; production supplier unspecified)",
      role: "Rear member of the L32+L33 compensator pair.",
      cemented: "D4",
    },
    {
      id: 16,
      name: "L41",
      label: "Element L41",
      type: "Negative Meniscus",
      nd: 1.95375,
      vd: 32.32,
      focalLengthMm: -89.09967688915738,
      glass: "S-LAH98 class (OHARA exact nd/νd pair)",
      role: "Front member of the G4A cemented pair after the stop.",
      cemented: "D5",
    },
    {
      id: 17,
      name: "L42",
      label: "Element L42",
      type: "Biconvex Positive",
      nd: 1.58313,
      vd: 59.42,
      focalLengthMm: 68.57199121182141,
      glass: "J-SK12 (Hikari catalog equivalent; production supplier unspecified)",
      role: "Rear member of the G4A cemented pair.",
      cemented: "D5",
    },
    {
      id: 18,
      name: "L43",
      label: "Element L43",
      type: "Positive Meniscus",
      nd: 1.81511,
      vd: 23.33,
      focalLengthMm: 77.03397599487877,
      glass: "815233 dense flint class (catalog unresolved)",
      role: "Front member of the decentering VR subgroup core.",
      cemented: "D6",
    },
    {
      id: 19,
      name: "L44",
      label: "Element L44",
      type: "Negative Meniscus",
      nd: 1.63288,
      vd: 31.5,
      focalLengthMm: -110.73131106767914,
      glass: "633315 flint class (catalog unresolved)",
      role: "Rear member of the decentering VR subgroup core.",
      cemented: "D6",
    },
    {
      id: 20,
      name: "L45",
      label: "Element L45",
      type: "Biconcave Negative",
      nd: 1.72567,
      vd: 54.8,
      focalLengthMm: -72.38522283645112,
      glass: "726548 lanthanum crown class (catalog unresolved)",
      role: "Rear negative element of VR subgroup G4B.",
    },
    {
      id: 21,
      name: "L46",
      label: "Element L46",
      type: "Negative Meniscus",
      nd: 1.90366,
      vd: 31.31,
      focalLengthMm: -104.78214819296299,
      glass: "S-LAH95 class (OHARA nd exact; Δνd = +0.03)",
      role: "Front member of the G4C cemented relay pair.",
      cemented: "D7",
    },
    {
      id: 22,
      name: "L47",
      label: "Element L47",
      type: "Positive Meniscus",
      nd: 1.68991,
      vd: 56.97,
      focalLengthMm: 77.50591637025722,
      glass: "690570 crown class (catalog unresolved)",
      role: "Rear member of the G4C cemented relay pair.",
      cemented: "D7",
    },
    {
      id: 23,
      name: "L48",
      label: "Element L48",
      type: "Positive Meniscus",
      nd: 1.81945,
      vd: 28.67,
      focalLengthMm: 169.41447481878342,
      glass: "819287 dense flint class (catalog unresolved)",
      role: "Positive relay immediately before the converter bay.",
    },
    {
      id: 24,
      name: "Lx1",
      label: "Element Lx1",
      type: "Positive Meniscus",
      nd: 1.54814,
      vd: 45.78,
      focalLengthMm: 61.22105150956005,
      glass: "S-TIL1 class (OHARA nd exact; Δνd = +0.01)",
      role: "First positive element of the inserted converter group Gx.",
    },
    {
      id: 25,
      name: "Lx2",
      label: "Element Lx2",
      type: "Biconvex Positive",
      nd: 1.78605,
      vd: 40.63,
      focalLengthMm: 43.53379807283013,
      glass: "786406 lanthanum crown/flint class (catalog unresolved)",
      role: "Front member of the Lx2+Lx3 cemented pair.",
      cemented: "DX1",
    },
    {
      id: 26,
      name: "Lx3",
      label: "Element Lx3",
      type: "Biconcave Negative",
      nd: 1.8061,
      vd: 33.27,
      focalLengthMm: -37.94967906483155,
      glass: "J-LASFH6 class (HIKARI nd exact; Δνd = +0.07)",
      role: "Rear member of the Lx2+Lx3 cemented pair.",
      cemented: "DX1",
    },
    {
      id: 27,
      name: "Lx4",
      label: "Element Lx4",
      type: "Negative Meniscus",
      nd: 2.001,
      vd: 29.13,
      focalLengthMm: -25.37875332432586,
      glass: "S-LAH99 class (OHARA nd exact; Δνd = +0.01)",
      role: "Front member of the Lx4+Lx5+Lx6 cemented triplet.",
      cemented: "DX2",
    },
    {
      id: 28,
      name: "Lx5",
      label: "Element Lx5",
      type: "Biconvex Positive",
      nd: 1.72047,
      vd: 34.71,
      focalLengthMm: 20.930458877529222,
      glass: "S-NBH8 class (OHARA exact nd/νd pair)",
      role: "Middle member of the Lx4+Lx5+Lx6 cemented triplet.",
      cemented: "DX2",
    },
    {
      id: 29,
      name: "Lx6",
      label: "Element Lx6",
      type: "Biconcave Negative",
      nd: 1.883,
      vd: 40.66,
      focalLengthMm: -21.80047254508824,
      glass: "J-LASF08A class (HIKARI nd exact; Δνd = +0.03)",
      role: "Rear member of the Lx4+Lx5+Lx6 cemented triplet.",
      cemented: "DX2",
    },
    {
      id: 30,
      name: "Lx7",
      label: "Element Lx7",
      type: "Biconvex Positive",
      nd: 1.72047,
      vd: 34.71,
      focalLengthMm: 19.01116810647067,
      glass: "S-NBH8 class (OHARA exact nd/νd pair)",
      role: "Front member of the Lx7+Lx8 cemented pair.",
      cemented: "DX3",
    },
    {
      id: 31,
      name: "Lx8",
      label: "Element Lx8",
      type: "Biconcave Negative",
      nd: 1.72916,
      vd: 54.61,
      focalLengthMm: -21.405430476820936,
      glass: "J-LAK18 (Hikari catalog equivalent; production supplier unspecified)",
      role: "Rear member of the Lx7+Lx8 cemented pair.",
      cemented: "DX3",
    },
    {
      id: 32,
      name: "L49",
      label: "Element L49",
      type: "Negative Meniscus",
      nd: 1.80592,
      vd: 41.79,
      focalLengthMm: -244.09634108818722,
      glass: "806418 lanthanum flint class (catalog unresolved)",
      role: "Front member of the rear-master cemented pair.",
      cemented: "D8",
    },
    {
      id: 33,
      name: "L410",
      label: "Element L410",
      type: "Biconvex Positive",
      nd: 1.6273,
      vd: 37.62,
      focalLengthMm: 105.9261821962033,
      glass: "627376 flint class (catalog unresolved)",
      role: "Rear member of the rear-master cemented pair.",
      cemented: "D8",
    },
    {
      id: 34,
      name: "FL1",
      label: "Slip-in filter FL1",
      type: "Plane-Parallel Plate",
      nd: 1.5168,
      vd: 63.88,
      glass: "J-BK7 (Hikari catalog equivalent; production supplier unspecified)",
      role: "Patent optical filter FL1 (Table 10 surfaces 62–63) in the slip-in filter position; Nikon requires a filter in the holder, so it is part of the working prescription. Not counted in elementCount.",
    },
    {
      id: 35,
      name: "L411",
      label: "Element L411",
      type: "Biconvex Positive",
      nd: 1.49782,
      vd: 82.57,
      focalLengthMm: 106.9051244262456,
      glass: "J-FKH1 class (HIKARI exact nd/νd pair)",
      role: "Positive rear relay element.",
    },
    {
      id: 36,
      name: "L412",
      label: "Element L412",
      type: "Biconcave Negative",
      nd: 2.001,
      vd: 29.13,
      focalLengthMm: -55.78148492346787,
      glass: "S-LAH99 class (OHARA nd exact; Δνd = +0.01)",
      role: "Final negative rear corrector.",
    },
  ],

  surfaces: [
    { label: "1", R: 198.0259, d: 11.85, sd: 60.5, medium: 1 },
    { label: "2", R: -1464.9172, d: 0.1, sd: 60.0 },
    { label: "3", R: 141.3247, d: 15.858, sd: 56.0, medium: 2 },
    { label: "4", R: -451.6669, d: 2.0, sd: 55.5 },
    { label: "5", R: -436.1425, d: 4.5, sd: 54.5, medium: 3 },
    { label: "6", R: 686.4107, d: 35.459, sd: 52.0 },
    { label: "7", R: 96.8943, d: 3.5, sd: 40.0, medium: 4 },
    { label: "8", R: 56.0632, d: 12.399, sd: 36.1, medium: 5 },
    { label: "9", R: 788.4091, sd: 36.1 },
    { label: "11", R: -373.4183, d: 3.472, sd: 31.7, medium: 6 },
    { label: "12", R: -166.3535, d: 3.0, sd: 31.5, medium: 7 },
    { label: "13", R: 86.867, sd: 29.0 },
    { label: "14", R: -1047.0332, d: 3.377, sd: 25.2, medium: 8 },
    { label: "15", R: -184.9804, sd: 25.2 },
    { label: "17", R: -1455.4455, d: 2.0, sd: 17.3, medium: 9 },
    { label: "18", R: 64.7409, d: 3.758, sd: 16.593 },
    { label: "19", R: -87.122, d: 2.0, sd: 16.593, medium: 10 },
    { label: "20", R: 73.6777, d: 5.0, sd: 17.3, medium: 11 },
    { label: "21", R: -451.9931, d: 1.586, sd: 17.169 },
    { label: "22", R: -78.0512, d: 2.0, sd: 17.169, medium: 12 },
    { label: "23", R: -1296.7699, sd: 17.8 },
    { label: "24", R: -1209.018, d: 2.598, sd: 18.1, medium: 13 },
    { label: "25", R: -222.8133, d: 0.1, sd: 18.3 },
    { label: "26", R: 124.1938, d: 6.329, sd: 18.5, medium: 14 },
    { label: "27", R: -56.9857, d: 2.0, sd: 18.5, medium: 15 },
    { label: "28", R: -92.1981, sd: 18.7 },
    { label: "STO", R: "flat", d: 6.5 },
    { label: "32", R: 105.6783, d: 1.8, sd: 17.5, medium: 16 },
    { label: "33", R: 46.7108, d: 5.6, sd: 17.2, medium: 17 },
    { label: "34", R: -265.4976, d: 4.217, sd: 17.2 },
    { label: "35", R: -181.4373, d: 4.5, sd: 16.8, medium: 18 },
    { label: "36", R: -47.1671, d: 1.8, sd: 16.8, medium: 19 },
    { label: "37", R: -146.3978, d: 0.688, sd: 16.5 },
    { label: "38", R: -90.8101, d: 1.8, sd: 16.5, medium: 20 },
    { label: "39", R: 125.6406, d: 5.055, sd: 16.5 },
    { label: "41", R: 102.4305, d: 1.8, sd: 16.8, medium: 21 },
    { label: "42", R: 48.793, d: 4.638, sd: 16.7, medium: 22 },
    { label: "43", R: 535.9605, d: 0.1, sd: 16.7 },
    { label: "44", R: 69.7174, d: 3.036, sd: 16.7, medium: 23 },
    { label: "45", R: 137.3015, d: 2.0, sd: 16.5 },
    { label: "47", R: 33.0072, d: 6.063, sd: 16.1, medium: 24 },
    { label: "48", R: 1881.189, d: 0.182, sd: 15.6 },
    { label: "49", R: 117.8046, d: 5.265, sd: 15.2, medium: 25 },
    { label: "50", R: -47.2807, d: 1.5, sd: 14.7, medium: 26 },
    { label: "51", R: 87.8911, d: 2.955, sd: 13.5 },
    { label: "52", R: 80.5985, d: 1.0, sd: 12.5, medium: 27 },
    { label: "53", R: 19.196, d: 7.172, sd: 11.6, medium: 28 },
    { label: "54", R: -59.3215, d: 1.0, sd: 11.2, medium: 29 },
    { label: "55", R: 28.7224, d: 0.524, sd: 10.6 },
    { label: "56", R: 29.1698, d: 7.235, sd: 12.8, medium: 30 },
    { label: "57", R: -23.1399, d: 1.0, sd: 12.6, medium: 31 },
    { label: "58", R: 48.8254, d: 5.308, sd: 12.5 },
    { label: "59", R: 183.2421, d: 2.0, sd: 13.0, medium: 32 },
    { label: "60", R: 94.4094, d: 4.599, sd: 13.0, medium: 33 },
    { label: "61", R: -220.1376, d: 6.5, sd: 13.0 },
    { label: "62", R: "flat", d: 1.5, sd: 15.5, medium: 34 },
    { label: "63", R: "flat", d: 6.5, sd: 15.5 },
    { label: "64", R: 138.3104, d: 6.081, sd: 15.5, medium: 35 },
    { label: "65", R: -85.2412, d: 11.802, sd: 15.5 },
    { label: "66", R: -56.5492, d: 2.0, sd: 13.0, medium: 36 },
    // Printed d67 10.827 + dummy-plane gap 40.582 to FL2 (same-index dummy plane folded out)
    { label: "67", R: 4513.6484, d: 51.911458, sd: 13.0 }, // printed 51.409; re-solved for paraxial focus (one value)
  ],

  zoom: {
    stations: [
      { focalLengthMm: 257.052, nominalFNumber: 5.744299827765631, label: "Wide" },
      { focalLengthMm: 420.02, nominalFNumber: 5.748016468623415 },
      { focalLengthMm: 548.825, nominalFNumber: 5.752314818203145, label: "Tele" },
    ],
    apertureModel: "fixed-iris",
  },

  focus: {
    closeFocusM: 2,
    description:
      "CONSTRAINED_RECONSTRUCTION: cemented negative G1B (L16+L17) moves imageward by " +
      "19.897632 / 19.920851 / 19.927234 mm at wide / mid / tele to model Nikon's 2.0 m MFD; " +
      "the normalized gaps after surfaces 9 and 13 retain a constant 34.399 mm sum.",
  },

  gaps: {
    // Close column code-solved for 2.0 m from the image plane after the S67 re-solve
    // (was 27.108738 / 26.975463 / 26.942994 and 7.290262 / 7.423537 / 7.456006).
    "9": {
      label: "G1B front",
      values: [
        [6.984, 26.881632],
        [6.984, 26.904851],
        [6.984, 26.911234],
      ],
    },
    "13": {
      label: "G1B rear",
      values: [
        [27.415, 7.517368],
        [27.415, 7.494149],
        [27.415, 7.487766],
      ],
    },
    "15": {
      label: "D1",
      values: [
        [2.1, 2.1],
        [27.018, 27.018],
        [35.409, 35.409],
      ],
    },
    "23": {
      label: "D2",
      values: [
        [43.41, 43.41],
        [19.932, 19.932],
        [2.513, 2.513],
      ],
    },
    "28": {
      label: "D3",
      values: [
        [12.248, 12.248],
        [10.808, 10.808],
        [19.835, 19.835],
      ],
    },
  },

  aperture: { fStops: [5.6, 8, 11, 16, 22, 32, 45], maxFNumber: 45, blades: 9, bladeRoundedness: 1 },

  /* ── Optical filter FL2 (Table 10 surfaces 69–70): traced, not drawn ── */
  rearPlates: [
    {
      label: "FL2",
      thicknessMm: 2.0,
      nd: 1.5168,
      vd: 63.88,
      glass: "J-BK7 (Hikari catalog equivalent; production supplier unspecified)",
      gapAfterMm: 0.1,
      source: "WO 2019/131993 A1, second embodiment Example 1, Table 10 surfaces 69–70",
      identity: {
        role: "opticalFilter",
        owner: "camera",
        basis: "inferred",
        evidence:
          "The patent lists two optical filters (¶0254). FL1 is the slip-in filter of the lens and is drawn; FL2 stands behind the last lens group. It stands 0.1 mm ahead of the image, inside the camera body.",
      },
    },
  ],
  sensorStack: { source: "assembly", plates: 1 },

  groups: [
    { text: "G1 (+)", fromSurface: "1", toSurface: "15" },
    { text: "G2 (-)", fromSurface: "17", toSurface: "23" },
    { text: "G3 (+)", fromSurface: "24", toSurface: "28" },
    { text: "G4 (+)", fromSurface: "32", toSurface: "67" },
    { text: "Gx (1.4x)", fromSurface: "47", toSurface: "58" },
  ],
  doublets: [
    { text: "L14+L15", fromSurface: "7", toSurface: "9" },
    { text: "G1B", fromSurface: "11", toSurface: "13" },
    { text: "L22+L23", fromSurface: "19", toSurface: "21" },
    { text: "L32+L33", fromSurface: "26", toSurface: "28" },
    { text: "L41+L42", fromSurface: "32", toSurface: "34" },
    { text: "L43+L44", fromSurface: "35", toSurface: "37" },
    { text: "L46+L47", fromSurface: "41", toSurface: "43" },
    { text: "Lx2+Lx3", fromSurface: "49", toSurface: "51" },
    { text: "Lx4+Lx5+Lx6", fromSurface: "52", toSurface: "55" },
    { text: "Lx7+Lx8", fromSurface: "56", toSurface: "58" },
    { text: "L49+L410", fromSurface: "59", toSurface: "61" },
  ],

  layout: { yScFill: 0.58 },

  checks: { gapSagFrac: 1 },
} satisfies LensDataV2Input;

export default LENS_DATA;
