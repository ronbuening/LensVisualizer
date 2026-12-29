/**
 * Verified Sumita optical glass dispersion entries.
 */

import type { GlassEntry } from "../glassCatalogTypes.js";

export const SUMITA_GLASS_ENTRIES: readonly GlassEntry[] = [
  {
    name: "K-LaK12",
    vendor: "Sumita",
    polynomial: [2.7644388, -0.011785176, 0.017957173, 0.00034733134, 0.0000036439617, -0.0000003286378],
    nd: 1.6779,
    vd: 55.5,
    code6: "678555",
    source:
      "SUMITA K-LaK12 datasheet, Ver. 14.01.00, https://www.sumita-opt.co.jp/abbe/pdf/k-lak12.pdf; vendor A0-A5 polynomial, accessed 2026-09-16.",
  },
  /* Phase 87: legacy SK1 recovered during the Pentax Super-Takumar
   * 135mm f/2.5 follow-up glass audit.
   */
  {
    name: "SK1",
    vendor: "Sumita",
    polynomial: [2.54976, -0.00973743, 0.0149685, 0.000429407, -0.0000233535, 0.00000155728],
    nd: 1.61025,
    vd: 56.5,
    source:
      "AbbeTrex Sumita SK1 legacy catalog record, accessed 2026-08-08; Schott-form polynomial cross-checked against the archival SUMITA C/d/F/g line-index table (SumitaAll.PDF).",
  },
  /* Phase 82: discontinued-inclusive first-party catalog rows recovered during
   * the Angénieux patent-glass audit.
   */
  {
    name: "K-SFLD11",
    vendor: "Sumita",
    polynomial: [3.052913, -0.012276955, 0.041487837, 0.0019043764, -0.000031653157, 0.000017320425],
    nd: 1.78472,
    vd: 25.9,
    code6: "785259",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for K-SFLD11.",
  },
  {
    name: "K-PMK30",
    vendor: "Sumita",
    polynomial: [2.2984199, -0.0098977917, 0.010454435, -0.000011762246, 0.00002220678, -1.2212713e-6],
    nd: 1.525,
    vd: 70.4,
    PgF: 0.5314,
    code6: "525704",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07, K-PMK30 NM/CD row (pre-moulding values); vendor formula-1 polynomial.",
  },
  {
    name: "SSK2",
    vendor: "Sumita",
    polynomial: [2.583873, -0.00933743, 0.01666236, 0.0003569082, -0.000004730077, 0.0000008454233],
    nd: 1.6223,
    vd: 53.1,
    code6: "622531",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for SSK2.",
  },
  /* Phase 70: exact first-party datasheet opportunity found during the
   * Panasonic LUMIX S 16-35mm f/4 glass audit.
   */
  {
    name: "K-LaSFn23",
    vendor: "Sumita",
    polynomial: [3.5274271, -0.01463666, 0.040395739, 0.0015517485, -0.000046386509, 0.0000091517458],
    nd: 1.911,
    vd: 35.2,
    PgF: 0.5836,
    code6: "911352",
    source: "SUMITA K-LaSFn23 optical-glass datasheet, catalog Ver. 14.01.00; vendor formula-3 polynomial A0-A5.",
  },
  /* Phase 45: exact named/code opportunities from SUMITA's official
   * 2025-11-07 all-glass Zemax catalog, including discontinued types.
   */
  {
    name: "K-LaFK50",
    vendor: "Sumita",
    polynomial: [3.070131, -0.012037535, 0.023978866, 0.00056153238, -0.000010529871, 0.0000011710915],
    nd: 1.772,
    vd: 50,
    code6: "772500",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for K-LaFK50.",
  },
  {
    name: "K-BaSF5",
    vendor: "Sumita",
    polynomial: [2.5165762, -0.01183779, 0.017631594, 0.00095834052, -0.000067623905, 0.0000062543393],
    nd: 1.60323,
    vd: 42.5,
    code6: "603425",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for K-BaSF5.",
  },
  {
    name: "K-PSKn2",
    vendor: "Sumita",
    polynomial: [2.578886, -0.010381408, 0.014233563, 0.00012483021, 0.000017477672, -0.00000096204805],
    nd: 1.618,
    vd: 63.4,
    code6: "618634",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for K-PSKn2.",
  },
  {
    name: "K-SSK1",
    vendor: "Sumita",
    polynomial: [2.5692173, -0.010022582, 0.016067095, 0.00039868115, -0.000015698671, 0.0000011774033],
    nd: 1.6172,
    vd: 54,
    PgF: 0.5488,
    code6: "617540",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for K-SSK1.",
  },
  {
    name: "K-SSK9",
    vendor: "Sumita",
    polynomial: [2.5737917, -0.0093452955, 0.017645209, 0.00035765081, 0.0000011614434, 0.00000116034],
    nd: 1.62012,
    vd: 49.8,
    code6: "620498",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for K-SSK9.",
  },
  {
    name: "K-LaK14",
    vendor: "Sumita",
    polynomial: [2.8277206, -0.013838479, 0.0179847, 0.00057777884, -0.000037712827, 0.0000022935918],
    nd: 1.6968,
    vd: 55.6,
    code6: "697556",
    source: "Sumita Zemax catalog 2026-06-04; vendor formula-3 polynomial for K-LaK14.",
  },
  {
    name: "K-LaFn11",
    vendor: "Sumita",
    polynomial: [2.8917009, -0.011920903, 0.022558933, 0.00079204231, -0.000040820426, 0.0000041373045],
    nd: 1.72013,
    vd: 46.0,
    code6: "720460",
    source: "Sumita Zemax catalog 2026-06-04; vendor formula-3 polynomial for K-LaFn11.",
  },
  {
    name: "BAF13",
    vendor: "Sumita",
    polynomial: [2.719865, -0.008385828, 0.02303157, -0.00001724107, 0.00007939306, -0.000002414054],
    nd: 1.66892,
    vd: 45.0,
    code6: "669450",
    source: "Sumita Zemax catalog 2026-06-04; vendor formula-3 polynomial for BAF13.",
  },
  {
    name: "BAF9",
    vendor: "Sumita",
    polynomial: [2.644065, -0.009300613, 0.01930457, 0.0004150757, 0.000001691837, 0.000001378427],
    nd: 1.64328,
    vd: 47.8,
    code6: "643478",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for BAF9.",
  },
  {
    name: "BAF11",
    vendor: "Sumita",
    polynomial: [2.720201, -0.01014037, 0.01953294, 0.0006215688, -0.00003170161, 0.00000331545],
    nd: 1.66672,
    vd: 48.4,
    code6: "667484",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for BAF11.",
  },
  {
    name: "BK1",
    vendor: "Sumita",
    polynomial: [2.250869, -0.00907651, 0.01084563, 0.0001411894, 0.00000133186, 0.00000005968851],
    nd: 1.51009,
    vd: 63.4,
    code6: "510634",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for BK1.",
  },
  {
    name: "K-BK7",
    vendor: "Sumita",
    polynomial: [2.2705778, -0.010059376, 0.010414999, 0.00028872517, -0.000022214495, 0.0000014258559],
    nd: 1.51633,
    vd: 64.1,
    code6: "516641",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for K-BK7.",
  },
  {
    name: "F1",
    vendor: "Sumita",
    polynomial: [2.571276, -0.00856333, 0.0237824, 0.000700397, 0.000007986817, 0.000002984709],
    nd: 1.62588,
    vd: 35.6,
    code6: "626356",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for F1.",
  },
  {
    name: "FK5",
    vendor: "Sumita",
    polynomial: [2.188968, -0.009646703, 0.00885039, 0.0001871679, -0.00001078591, 0.0000006156421],
    nd: 1.48749,
    vd: 70.4,
    PgF: 0.529,
    code6: "487704",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for FK5.",
  },
  {
    name: "K5",
    vendor: "Sumita",
    polynomial: [2.284308, -0.008200999, 0.01233497, 0.00003991528, 0.00002007395, -0.000000739979],
    nd: 1.52249,
    vd: 59.6,
    code6: "522596",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for K5.",
  },
  /* K11: exact row for the Kodak US 2,380,207 rear crown (2026-11-21). */
  {
    name: "K11",
    vendor: "Sumita",
    polynomial: [2.221166, -0.009241823, 0.01072974, 0.0001519675, 2.472143e-6, 1.510953e-7],
    nd: 1.50013,
    vd: 61.6,
    source:
      "SUMITA all-glass Zemax catalog (2025-11-07), formula-1 coefficients for K11; https://www.sumita-opt.co.jp/en/download/",
  },
  {
    name: "LAFN2",
    vendor: "Sumita",
    polynomial: [2.820958, -0.01238721, 0.01929917, 0.001043676, -0.0000779211, 0.000005136541],
    nd: 1.697,
    vd: 48.5,
    code6: "697485",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for LAFN2.",
  },
  {
    name: "LF2",
    vendor: "Sumita",
    polynomial: [2.467862, -0.008430025, 0.01941439, 0.0004849387, 0.000009386772, 0.000001447407],
    nd: 1.58921,
    vd: 41.0,
    code6: "589410",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for LF2.",
  },
  {
    name: "LF3",
    vendor: "Sumita",
    polynomial: [2.447569, -0.008447925, 0.01892628, 0.0004035555, 0.000009085234, 0.00000170526],
    nd: 1.58215,
    vd: 42.0,
    code6: "582420",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for LF3.",
  },
  {
    name: "LAK6",
    vendor: "Sumita",
    polynomial: [2.651556, -0.01067848, 0.01708672, -0.00009282342, 0.00006097048, -0.000003549023],
    nd: 1.6425,
    vd: 58.1,
    code6: "643581",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for LAK6.",
  },
  {
    name: "SF15",
    vendor: "Sumita",
    polynomial: [2.789566, -0.0101819, 0.02992534, 0.001830904, -0.0001095533, 0.00001421907],
    nd: 1.69895,
    vd: 30.0,
    code6: "699300",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for SF15.",
  },
  /* SF12: spectral proxy for the Leitz US 2,622,478 flint (2026-11-21). */
  {
    name: "SF12",
    vendor: "Sumita",
    polynomial: [2.636421, -0.008315404, 0.02628242, 0.000840846, -7.455135e-6, 5.438102e-6],
    nd: 1.64831,
    vd: 33.8,
    source:
      "SUMITA all-glass Zemax catalog (2025-11-07), formula-1 coefficients for SF12; https://www.sumita-opt.co.jp/en/download/",
  },
  {
    name: "BASF7",
    vendor: "Sumita",
    polynomial: [2.820636, -0.009775553, 0.02518764, 0.0005594941, 0.000005671245, 0.000002642464],
    nd: 1.70154,
    vd: 41.1,
    code6: "702411",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for BASF7.",
  },
  {
    name: "LLF8",
    vendor: "Sumita",
    polynomial: [2.304242, -0.008410779, 0.01575564, 0.00008322073, 0.00004503311, -0.0000002682795],
    nd: 1.53256,
    vd: 46.0,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-1 polynomial for LLF8.",
  },
  {
    name: "BASF8",
    vendor: "Sumita",
    polynomial: [2.889701, -0.01208184, 0.02566377, 0.001430391, -0.00009480902, 0.00000875721],
    nd: 1.72342,
    vd: 38.0,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for BASF8.",
  },
  {
    name: "SK5",
    vendor: "Sumita",
    polynomial: [2.487388, -0.01016267, 0.01379582, 0.0001800715, -0.000002130549, 0.0000005629257],
    nd: 1.58913,
    vd: 61.2,
    code6: "589612",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for SK5.",
  },
  {
    name: "SK3",
    vendor: "Sumita",
    polynomial: [2.546263, -0.009716546, 0.01512279, 0.0001633951, 0.000008385144, -0.0000001104283],
    nd: 1.60881,
    vd: 58.9,
    code6: "609589",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for SK3.",
  },
  {
    name: "BALK3",
    vendor: "Sumita",
    polynomial: [2.271445, -0.007355001, 0.01252829, -0.00003427529, 0.00002164258, -0.0000005992802],
    nd: 1.51835,
    vd: 60.3,
    code6: "518603",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for BALK3.",
  },
  {
    name: "KF3",
    vendor: "Sumita",
    polynomial: [2.259507, -0.008701792, 0.01169195, 0.0005075182, -0.00004089578, 0.000002680122],
    nd: 1.51454,
    vd: 54.6,
    code6: "515546",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for KF3.",
  },
  {
    name: "LLF4",
    vendor: "Sumita",
    polynomial: [2.38964, -0.008728498, 0.01640359, 0.0004582709, -0.000008995921, 0.000002017119],
    nd: 1.56138,
    vd: 45.3,
    code6: "561453",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for LLF4.",
  },
  /* Phase 53: remaining exact legacy-code opportunities from the same
   * discontinued-inclusive first-party catalog.
   */
  {
    name: "BAK2",
    vendor: "Sumita",
    polynomial: [2.336261, -0.008306044, 0.01279594, 0.00008114414, 0.00001593741, -0.0000006018137],
    nd: 1.53996,
    vd: 59.7,
    code6: "540597",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for BAK2.",
  },
  {
    name: "BK4",
    vendor: "Sumita",
    polynomial: [2.225753, -0.01066333, 0.009338604, 0.0003630767, -0.00003587824, 0.000001962176],
    nd: 1.50048,
    vd: 66,
    code6: "500660",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for BK4.",
  },
  {
    name: "F4",
    vendor: "Sumita",
    polynomial: [2.544691, -0.008574103, 0.022583, 0.0007302724, -0.000006571532, 0.000003572909],
    nd: 1.61659,
    vd: 36.6,
    code6: "617366",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for F4.",
  },
  {
    name: "KF8",
    vendor: "Sumita",
    polynomial: [2.247798, -0.009226319, 0.01212228, 0.00056587, -0.00004485595, 0.000004090514],
    nd: 1.51118,
    vd: 50.9,
    code6: "511509",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for KF8.",
  },
  {
    name: "BAK1",
    vendor: "Sumita",
    polynomial: [2.43358, -0.008871693, 0.01382788, 0.0002675756, -0.000004117633, 0.0000004829731],
    nd: 1.5725,
    vd: 57.5,
    code6: "573575",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for BAK1.",
  },
  {
    name: "F3",
    vendor: "Sumita",
    polynomial: [2.533758, -0.008391535, 0.02236729, 0.0006895157, -0.000005531281, 0.000003450032],
    nd: 1.61293,
    vd: 36.9,
    code6: "613369",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for F3.",
  },
  /* SF13: spectral proxy for the Paillard US 2,744,445 dense flint (2026-11-21). */
  {
    name: "SF13",
    vendor: "Sumita",
    polynomial: [2.919217, -0.01196333, 0.03299643, 0.002736291, -0.0002047521, 2.318136e-5],
    nd: 1.74077,
    vd: 27.7,
    source:
      "SUMITA all-glass Zemax catalog (2025-11-07), formula-1 coefficients for SF13; https://www.sumita-opt.co.jp/en/download/",
  },
  {
    name: "BAF12",
    vendor: "Sumita",
    polynomial: [2.626369, -0.008182244, 0.02121297, 0.0001530835, 0.00004353733, -0.0000003169242],
    nd: 1.6393,
    vd: 45,
    code6: "639450",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for BAF12.",
  },
  {
    name: "LAFN10",
    vendor: "Sumita",
    polynomial: [2.88438, -0.01084839, 0.0250872, 0.0006356858, 0.000004963628, 0.000002514032],
    nd: 1.72016,
    vd: 42.1,
    code6: "720421",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for LAFN10.",
  },
  {
    name: "K-LaSKn1",
    vendor: "Sumita",
    polynomial: [3.0176028, -0.01512239, 0.021959514, 0.00052144528, -0.000018693935, 0.0000016369365],
    nd: 1.755,
    vd: 52.4,
    code6: "755524",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for K-LaSKn1.",
  },
  /* ────── Sumita — APO-relevant K-prefix crowns ──────
   * K-GFK68 appears in the Voigtländer APO-Lanthar 50/2 prescription. Sumita
   * AGF entries use the polynomial Schott formula (form 1); B/C below are a
   * least-squares Sellmeier-1 fit, max abs index error 6.7e-6 across 365–1014 nm.
   */
  {
    name: "K-GFK68",
    vendor: "Sumita",
    B: [1.029009037, 0.4702661225, 0.6990302054],
    C: [0.005049695326, 0.01621519052, 121.8498943],
    nd: 1.5924,
    vd: 68.3,
    PgF: 0.546,
    code6: "592683",
    source:
      "Sumita AGF (sumita_2017-02-02.agf) form-1 polynomial; Sellmeier-1 fit, max abs index error 6.7e-6 across 365–1014 nm. APO-relevant.",
  },
  {
    name: "K-GFK70",
    vendor: "Sumita",
    polynomial: [2.4293935, -0.0057591097, 0.011512013, 0.0001324924, 0.0000073250033, -0.00000057195445],
    nd: 1.56907,
    vd: 71.3,
    code6: "569713",
    source: "Sumita AGF (sumita-2025-11-07-all.agf), vendor formula-1 polynomial for K-GFK70.",
  },
  {
    name: "K-SK7",
    vendor: "Sumita",
    polynomial: [2.5429277, -0.01031719, 0.014356944, 0.00031433872, -0.000010824341, 0.00000068100892],
    nd: 1.60729,
    vd: 59.5,
    PgF: 0.5431,
    code6: "607595",
    source: "Sumita Zemax catalog 2017-02-02 via refractiveindex.info; K-SK7 page (formula 3 polynomial).",
  },
  {
    name: "K-SK18",
    vendor: "Sumita",
    polynomial: [2.6383229, -0.010806956, 0.016153414, 0.00046673954, -0.000025414619, 0.0000019703165],
    nd: 1.63854,
    vd: 55.5,
    PgF: 0.5497,
    code6: "639555",
    source: "Sumita Zemax catalog 2017-02-02 via refractiveindex.info; K-SK18 page (formula 3 polynomial).",
  },
  /* Sumita priority addition */
  {
    name: "K-VC89",
    vendor: "Sumita",
    polynomial: [3.1860388, -0.013756822, 0.029614017, 0.0012383727, -0.000080134175, 0.0000072330635],
    nd: 1.81,
    vd: 41,
    PgF: 0.5664,
    code6: "810410",
    source: "Sumita Zemax catalog 2017-02-02 via refractiveindex.info; K-VC89 page (formula 3 polynomial).",
  },
  {
    name: "K-SKLD200",
    vendor: "Sumita",
    polynomial: [2.4786815, -0.010928711, 0.014104052, 0.00015365594, 0.00001194296, -0.00000053372519],
    nd: 1.5866,
    vd: 59.0,
    PgF: 0.5415,
    code6: "587590",
    source: "Sumita Optical Glass K-SKLD200 datasheet, catalog Ver. 14.01.00; formula-3 coefficients A0-A5.",
  },
  {
    name: "K-LaK9",
    vendor: "Sumita",
    polynomial: [2.8065086, -0.012084694, 0.018509723, 0.00045689652, -0.000015275984, 0.0000010018509],
    nd: 1.691,
    vd: 54.8,
    code6: "691548",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for K-LaK9.",
  },
  {
    name: "K-LaKn11",
    vendor: "Sumita",
    polynomial: [2.6994624, -0.011441236, 0.017672891, 0.00039604649, -3.5739234e-6, 7.0861608e-7],
    nd: 1.6583,
    vd: 53.4,
    code6: "658534",
    source: "SUMITA Zemax catalog 2025-11-07 (all glasses), K-LaKn11 formula-1 polynomial; catalog status obsolete.",
  },
  {
    name: "K-LaK11",
    vendor: "Sumita",
    polynomial: [2.703071, -0.011555097, 0.016440907, 0.00044044678, -0.000021866961, 0.0000013531002],
    nd: 1.6583,
    vd: 57.3,
    code6: "658573",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for K-LaK11.",
  },
  {
    // SUMITA publishes this molding-state row as K-SKLD5(M). The normalized
    // hyphenated suffix keeps the vendor variant directly tokenizable.
    name: "K-SKLD5-M",
    vendor: "Sumita",
    polynomial: [2.4789197, -0.011833904, 0.013544476, 0.00016861187, 0.0000042481753, -0.000000070623447],
    nd: 1.58606,
    vd: 61.0,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor K-SKLD5(M) formula-1 polynomial. The catalog reuses base-glass product code 589612, so code6 is intentionally omitted because the molding-state optical coordinate is 1.58606 / 61.0.",
  },
  /* Phase 101: exact first-party catalog opportunity found during the
   * Tamron B011 follow-up glass audit.
   */
  {
    name: "K-CaFK95",
    vendor: "Sumita",
    polynomial: [2.0408226, -0.0045471403, 0.0058631038, 0.00012966471, -0.000011902639, 0.00000069279944],
    nd: 1.43425,
    vd: 94.77,
    PgF: 0.5321,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-1 polynomial for K-CaFK95. nd, vd, and PgF are coefficient-evaluated; the source gives nominal nd=1.43425 and vd=95.0.",
  },
  /* Phase 100 Tamron patent-batch coverage addition (August 2026). */
  {
    name: "LASFN13",
    vendor: "Sumita",
    polynomial: [3.371255, -0.01423903, 0.03407303, 0.0005350138, 0.00005805409, -0.000002453365],
    nd: 1.863,
    vd: 41.6,
    code6: "863416",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-3 polynomial for LASFN13.",
  },
  /* Phase 102 patent-coordinate coverage additions (August 2026).
   * Parenthesized molding-state suffixes are normalized to a hyphen so the
   * canonical names remain directly tokenizable in lens annotations.
   */
  {
    name: "K-CSK120-M",
    vendor: "Sumita",
    polynomial: [2.4722418, -0.01073376, 0.013736108, 0.00027440551, -0.0000098995396, 0.00000082295122],
    nd: 1.584438176,
    vd: 59.119026,
    PgF: 0.541114,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor K-CSK120(M) formula-1 polynomial and molding-state optical coordinate. The catalog reuses base-family code 587596, so code6 is omitted because that code does not encode the molding-state nd/vd pair.",
  },
  {
    name: "K-VC78-M",
    vendor: "Sumita",
    polynomial: [2.7266185, -0.012222673, 0.017519329, 0.00043056615, -0.000020621869, 0.000001440444],
    nd: 1.666240901,
    vd: 55.123322,
    PgF: 0.544542,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor K-VC78(M) formula-1 polynomial and molding-state optical coordinate. The catalog reuses base-family code 670554, so code6 is omitted because that code does not encode the molding-state nd/vd pair.",
  },
  {
    name: "K-VC80-M",
    vendor: "Sumita",
    polynomial: [2.800208, -0.012536465, 0.019904622, 0.00012816526, 0.000046545827, -0.0000028784776],
    nd: 1.68983441,
    vd: 52.880209,
    PgF: 0.548803,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor K-VC80(M) formula-1 polynomial and molding-state optical coordinate. The catalog reuses base-family code 694531, so code6 is omitted because that code does not encode the molding-state nd/vd pair.",
  },
  {
    name: "K-PSK200",
    vendor: "Sumita",
    nd: 1.61305,
    vd: 59.0,
    polynomial: [2.5593395, -0.0088787219, 0.015115397, 0.0002035651, 7.5991137e-6, -1.5375246e-7],
    code6: "613590",
    source:
      "Sumita vendor Zemax catalog, https://refractiveindex.info/download/data/2017/sumita_2017-02-02.agf; accessed 2026-09-11 via refractiveindex.info vendor-data mirror.",
  },
  {
    name: "K-PFK80",
    vendor: "Sumita",
    nd: 1.497,
    vd: 81.3504,
    polynomial: [2.2178347, -0.0055966846, 0.0083703747, 0.0001097485, -0.0000033983937, 0.00000025836351],
    code6: "497815",
    source:
      "SUMITA Zemax all-glass catalog, download dated 2026-08-26 (header 2026-08-21), https://www.sumita-opt.co.jp/download_files/en/data/zemax.agf; accessed 2026-09-11. Vendor formula-1 polynomial for the unmolded K-PFK80 row; not K-PFK80(M). vd is coefficient-evaluated (81.3504); the source lists nominal vd=81.5. Coefficients are retained verbatim.",
  },
  {
    name: "K-SSK4",
    vendor: "Sumita",
    polynomial: [2.5720683, -0.010564186, 0.015625643, 0.00040593207, -1.3424134e-5, 6.4355621e-7],
    nd: 1.61765,
    vd: 55.1,
    code6: "618551",
    source: "SUMITA Zemax catalog 2017-02-02 via refractiveindex.info, K-SSK4 formula-3 polynomial (0.36–1.55 µm).",
  },
  {
    name: "LLF7",
    vendor: "Sumita",
    polynomial: [2.351324, -0.008234544, 0.01618468, 0.0003389461, 0.000007331352, 0.0000008692234],
    nd: 1.54869,
    vd: 45.4,
    PgF: 0.5659,
    code6: "549454",
    source:
      "SUMITA all-glass Zemax catalog (header 2026-08-21), https://www.sumita-opt.co.jp/download_files/en/data/zemax.agf; accessed 2026-10-03. Vendor formula-1 polynomial for discontinued LLF7.",
  },
  {
    name: "LASKN3",
    vendor: "Sumita",
    polynomial: [3.079479, -0.01492942, 0.02341923, 0.0006649639, -0.0000352842, 0.000002627321],
    nd: 1.774,
    vd: 50.5,
    PgF: 0.549,
    code6: "774505",
    source:
      "SUMITA all-glass Zemax catalog (header 2026-08-21), https://www.sumita-opt.co.jp/download_files/en/data/zemax.agf; accessed 2026-11-06. Vendor formula-1 polynomial for discontinued LASKN3.",
  },
  {
    name: "LAKN12",
    vendor: "Sumita",
    polynomial: [2.94109, -0.01179168, 0.02246613, 0.0003476198, -0.000001763954, 0.000001030437],
    nd: 1.7335,
    vd: 51.2,
    code6: "734512",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-1 polynomial for discontinued LAKN12.",
  },
  /* LAK13, LAKN10 and LAFN5: named glasses of the published Petri 55mm f/1.4 and f/1.8 tables (2026-12-22). */
  {
    name: "LAK13",
    vendor: "Sumita",
    polynomial: [2.810646, -0.01021121, 0.02047301, 0.00009789719, 0.00003378933, -0.000001189396],
    nd: 1.6935,
    vd: 53.4,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-1 polynomial for discontinued LAK13.",
  },
  {
    name: "LAKN10",
    vendor: "Sumita",
    polynomial: [2.803354, -0.01028371, 0.02081166, 0.000276256, 0.00001977524, -2.812719e-7],
    nd: 1.692,
    vd: 50.6,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-1 polynomial for discontinued LAKN10.",
  },
  {
    name: "LAFN5",
    vendor: "Sumita",
    polynomial: [2.969811, -0.01175684, 0.02417393, 0.0001614299, 0.00004120878, -0.000001223121],
    nd: 1.743,
    vd: 49.2,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-1 polynomial for discontinued LAFN5.",
  },
  {
    // SUMITA publishes this molding-state row as K-PG395(M); the hyphenated
    // suffix keeps the vendor variant directly tokenizable.
    name: "K-PG395-M",
    vendor: "Sumita",
    polynomial: [2.6598043, -0.0097241142, 0.023341531, 0.0010595162, -0.000049515252, 0.0000075464331],
    nd: 1.65296,
    vd: 36.8,
    PgF: 0.588,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor K-PG395(M) formula-1 polynomial and molding-state optical coordinate. The catalog reuses base-glass product code 658369, so code6 is omitted because that code does not encode the molding-state nd/vd pair.",
  },
  {
    name: "K-VC181",
    vendor: "Sumita",
    polynomial: [3.1886895, -0.013820455, 0.029631617, 0.0010659501, -0.000037795055, 0.0000043966629],
    nd: 1.81055,
    vd: 41.1,
    PgF: 0.5689,
    code6: "811411",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor K-VC181 formula-1 polynomial. The molding-state K-VC181(M) row (nd 1.80614) is not included.",
  },
  {
    name: "KF5",
    vendor: "Sumita",
    polynomial: [2.280554, -0.008202632, 0.01380944, 0.0002399509, 0.000002033821, 0.0000007990625],
    nd: 1.5231,
    vd: 50.9,
    PgF: 0.5557,
    code6: "523509",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-1 polynomial for discontinued KF5.",
  },
  {
    name: "BASF3",
    vendor: "Sumita",
    polynomial: [2.520025, -0.007458861, 0.02146852, 0.0002819514, 0.00004046225, 0.0000002021043],
    nd: 1.60717,
    vd: 40.2,
    PgF: 0.5764,
    code6: "607402",
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-1 polynomial for discontinued BASF3.",
  },
  /* BASF4: spectral proxy for the Bielicke US 1,888,156 barium flint (2026-11-21). */
  {
    name: "BASF4",
    vendor: "Sumita",
    polynomial: [2.661918, -0.01123772, 0.01866916, 0.002276675, -0.0002282323, 1.48979e-5],
    nd: 1.65128,
    vd: 38.3,
    source:
      "SUMITA all-glass Zemax catalog (2025-11-07), formula-1 coefficients for BASF4; https://www.sumita-opt.co.jp/en/download/",
  },
  {
    name: "K-LaK10",
    vendor: "Sumita",
    polynomial: [2.8960747, -0.011713123, 0.021599254, 0.00043811038, 0.000005752903, -0.00000017364157],
    nd: 1.72,
    vd: 50.3,
    PgF: 0.5536,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-1 polynomial for K-LaK10. It shares a six-digit code with other vendors' rows, so code6 is omitted.",
  },
  /* October 2026 patent-batch coverage additions (JP 6814931 B2 L6; US 3,591,257 Example 3 L3). */
  {
    name: "K-CSK120",
    vendor: "Sumita",
    polynomial: [2.4804566, -0.01071977, 0.0135632, 0.00034918608, -0.000023041786, 0.0000015937217],
    nd: 1.586986,
    vd: 59.479,
    PgF: 0.5405,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-1 polynomial for K-CSK120. nd and vd are the polynomial's values (the catalog line lists 1.58700 / 59.6, code 587596); code6 is omitted because the polynomial does not reproduce that pair to the code's precision. The molding-state row is K-CSK120-M.",
  },
  {
    name: "K-LaSFn16",
    vendor: "Sumita",
    polynomial: [3.124535, -0.014985014, 0.024795878, 0.00096271556, -0.000064587038, 0.0000046162437],
    nd: 1.7883,
    vd: 47.42,
    PgF: 0.5548,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-1 polynomial for K-LaSFn16 (LaF21 type; ne 1.79226, νe 47.17). It shares a six-digit code with another vendor's row, so code6 is omitted.",
  },
  /* October 2026 Kyocera patent rows (JP 2706781 B2 sole example, Yashica Samurai Z zoom): the patent's
   * one-decimal coordinates equal these first-party rows exactly.
   */
  {
    name: "K-SFLD6",
    vendor: "Sumita",
    polynomial: [3.1176009, -0.012108189, 0.044689743, 0.0016574765, 0.000041984442, 0.0000129135],
    nd: 1.80518,
    vd: 25.4,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-1 polynomial for K-SFLD6. It shares a six-digit code with other vendors' rows, so code6 is omitted.",
  },
  {
    name: "LLF6",
    vendor: "Sumita",
    polynomial: [2.302702, -0.00731109, 0.01565646, -0.0000644047, 0.00005443751, -0.000001986544],
    nd: 1.53172,
    vd: 48.9,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-1 polynomial for legacy LLF6. It shares a six-digit code with another vendor's row, so code6 is omitted.",
  },
  {
    name: "LASFN14",
    vendor: "Sumita",
    polynomial: [3.259241, -0.0132339, 0.03450325, 0.001064015, -0.00001421305, 0.000005373569],
    nd: 1.834,
    vd: 37.2,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-1 polynomial for legacy LASFN14. It shares a six-digit code with other vendors' rows, so code6 is omitted.",
  },
  {
    name: "SFLDN3",
    vendor: "Sumita",
    polynomial: [3.257487, -0.01640373, 0.04427185, 0.00416624, -0.000314258, 0.00003929085],
    nd: 1.84666,
    vd: 23.9,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-1 polynomial for legacy SFLDN3. It shares a six-digit code with other vendors' rows, so code6 is omitted.",
  },
  {
    name: "K7",
    vendor: "Sumita",
    polynomial: [2.250929, -0.007831266, 0.01211101, -0.00007171256, 0.00003722015, -0.000001788258],
    nd: 1.51112,
    vd: 60.5,
    source:
      "SUMITA Zemax all-glass catalog 2025-11-07 including discontinued glasses; vendor formula-1 polynomial for legacy K7. It shares a six-digit code with another vendor's row, so code6 is omitted.",
  },
  {
    name: "K-SKLD200-M",
    vendor: "Sumita",
    nd: 1.58355,
    vd: 58.8,
    polynomial: [2.469288, -0.01092027, 0.013964277, 0.00017615739, 9.1016177e-6, -3.9848031e-7],
    source:
      "Sumita official vendor AGF, K-SKLD200(M) row, native Zemax formula 1; https://www.sumita-opt.co.jp/download_files/en/data/zemax.agf; accessed 2026-10-31. Coefficients retained verbatim. Reference post-molding coordinate; manufacturer warns actual indices depend on lens geometry/molding process. Base code587590 is omitted because it does not encode this molding-state pair. This curve does not identify a Canon material, supplier, melt or process.",
    PgF: 0.5417,
  },
  {
    name: "K-SKLD120-M",
    vendor: "Sumita",
    polynomial: [2.47209, -0.011710437, 0.013292551, 0.00033538382, -1.3094931e-5, 4.3086267e-7],
    nd: 1.58401,
    vd: 59.5,
    source:
      "SUMITA official all-glass Zemax catalog zemax.agf, header2026/08/21 (download page updated2026/08/26), K-SKLD120(M) formula1 row 1421; matched PG source C/d/F/g and vd in after_molding_20260821.pdf row41. Accessed2026-10-31; https://www.sumita-opt.co.jp/en/download/.",
    PgF: 0.5379,
  },
  {
    name: "LAKN4",
    vendor: "Sumita",
    nd: 1.671,
    vd: 57.2,
    polynomial: [2.743899, -0.01243972, 0.01731865, 0.0003001866, -2.638817e-6, 4.313606e-7],
    PgF: 0.5434,
    source:
      "SUMITA official all-glass Zemax catalog header2026/08/21; accessed2026-10-31. Legacy LAKN4 literal formula1 row; no source supplier, melt, chemistry or process identity implied. https://www.sumita-opt.co.jp/en/download/",
  },
  {
    name: "BAF1",
    vendor: "Sumita",
    nd: 1.5569,
    vd: 48.5,
    polynomial: [2.380719, -0.008862855, 0.01413266, 0.0007781352, -6.104011e-5, 4.165232e-6],
    code6: "557485",
    source:
      "SUMITA official all-glass Zemax catalog 2025-11-07 including discontinued glasses; legacy BAF1 formula-1 row. https://www.sumita-opt.co.jp/en/download/ (accessed 2026-11-25).",
  },
  /* LF7, BALF6 and KZF2: exact rows for the Schacht Travegon 35mm and Leica Super-Angulon 21mm f/4 (2026-11-20). */
  {
    name: "LF7",
    vendor: "Sumita",
    polynomial: [2.42488, -0.007996794, 0.01885122, 0.000431583, 8.179374e-6, 1.572052e-6],
    nd: 1.57501,
    vd: 41.3,
    source:
      "SUMITA all-glass Zemax catalog (2025-11-07), formula-1 coefficients for LF7; https://www.sumita-opt.co.jp/en/download/",
  },
  {
    name: "BALF6",
    vendor: "Sumita",
    polynomial: [2.481179, -0.009366379, 0.01529493, 0.0003339513, -1.845922e-6, 5.775652e-7],
    nd: 1.58904,
    vd: 53.2,
    source:
      "SUMITA all-glass Zemax catalog (2025-11-07), formula-1 coefficients for BALF6; https://www.sumita-opt.co.jp/en/download/",
  },
  {
    name: "KZF2",
    vendor: "Sumita",
    polynomial: [2.302323, -0.01089367, 0.01293123, 0.0004196721, -1.913714e-5, 1.530982e-6],
    nd: 1.52944,
    vd: 51.8,
    source:
      "SUMITA all-glass Zemax catalog (2025-11-07), formula-1 coefficients for KZF2; https://www.sumita-opt.co.jp/en/download/",
  },
  /* Exact patent coordinates for the Leitz US 1,899,934 Figure 1 L3 dense flint (nD 1.6890 / V 31.2). */
  {
    name: "K-SFLD8W",
    vendor: "Sumita",
    polynomial: [2.7616037, -0.011625188, 0.029251663, 0.0013183689, -0.000044020904, 0.00001048639],
    nd: 1.6891,
    vd: 31.2,
    PgF: 0.5986,
    source:
      "SUMITA all-glass Zemax catalog (sumita-2025-11-07-all.agf), K-SFLD8W row; vendor formula-1 polynomial. It shares the six-digit code 689312 with E-FD8 and other rows, so code6 is omitted.",
  },
  {
    name: "K-VC80",
    vendor: "Sumita",
    polynomial: [2.8135722, -0.012577591, 0.019933465, 0.00015711222, 4.0676176e-5, -2.4977604e-6],
    nd: 1.693842,
    vd: 53.11,
    PgF: 0.5484,
    source:
      "SUMITA all-glass Zemax catalog (sumita-2025-11-07-all.agf), K-VC80 row; vendor formula-1 polynomial. It shares the six-digit code 694531 with other rows, so code6 is omitted.",
  },
];
