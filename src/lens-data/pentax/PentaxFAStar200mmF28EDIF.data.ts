import type { LensDataV2Input } from "../../types/lensDataV2.js";
const LENS_DATA = {
  "schema": 2,
  "key": "pentax-smc-fa-star-200mm-f28-ed-if",
  "maker": "Pentax",
  "name": "PENTAX SMC FA* 200mm f/2.8 ED [IF]",
  "visible": false,
  "subtitle": "1993 production-correlated Example3; source infinity and approximately1.4m only; inferred iris/rims",
  "catalog": {
    "lensMounts": [
      "pentax-k"
    ],
    "imageFormat": "135-full-frame",
    "elementCount": 9,
    "groupCount": 8,
    "focalLengthMm": {
      "marketing": 200,
      "design": 194.96110809873687
    },
    "fNumber": {
      "marketing": 2.8,
      "design": 2.8
    },
    "closeFocusM": {
      "marketing": 1.2
    },
    "specs": [
      "US5325234A Example3 Tables5/6 only; no scaling or source retune",
      "Native nearest endpoint is the signed approximately1.4m pose, not retail1.2m or0.20x",
      "Literal67.50mm back space; infinity Gaussian focus44.034um ahead of film",
      "Estimated physical iris in the stationary R8–R9 gap; estimated glass rims, not factory bores",
      "95percent per-lens gap-sag allowance at S6–S7; minimum true clearance about0.066mm; no global default change",
      "Derived intermediate focus compensation is explicitly modeled, not a measured production cam"
    ]
  },
  "source": {
    "patentNumber": "US 5,325,234 A",
    "patentYear": 1994,
    "example": {
      "label": "Example 3",
      "id": "3"
    },
    "authors": [
      "Shuji Yoneyama"
    ],
    "assignees": [
      "Asahi Kogaku Kogyo Co., Ltd."
    ],
    "sdSource": "heuristic"
  },
  "elements": [
    {
      "id": 1,
      "name": "L1",
      "label": "Element 1",
      "type": "Biconvex Positive",
      "nd": 1.48749,
      "vd": 70.2,
      "indexReference": "d"
    },
    {
      "id": 2,
      "name": "L2",
      "label": "Element 2",
      "type": "Positive Meniscus",
      "nd": 1.497,
      "vd": 81.6,
      "indexReference": "d",
      "apd": "inferred",
      "apdNote": "Production ED indication; no signed partial dispersion or named melt."
    },
    {
      "id": 3,
      "name": "L3",
      "label": "Element 3",
      "type": "Positive Meniscus",
      "nd": 1.497,
      "vd": 81.6,
      "indexReference": "d",
      "apd": "inferred",
      "apdNote": "Production ED indication; no signed partial dispersion or named melt."
    },
    {
      "id": 4,
      "name": "L4",
      "label": "Element 4",
      "type": "Negative Meniscus",
      "nd": 1.60342,
      "vd": 38,
      "indexReference": "d"
    },
    {
      "id": 5,
      "name": "L5",
      "label": "Element 5",
      "type": "Positive Meniscus",
      "nd": 1.48749,
      "vd": 70.2,
      "indexReference": "d"
    },
    {
      "id": 6,
      "name": "L6",
      "label": "Element 6",
      "type": "Biconvex Positive",
      "nd": 1.7495,
      "vd": 35.3,
      "indexReference": "d"
    },
    {
      "id": 7,
      "name": "L7",
      "label": "Element 7",
      "type": "Biconcave Negative",
      "nd": 1.7,
      "vd": 48.1,
      "indexReference": "d"
    },
    {
      "id": 8,
      "name": "L8",
      "label": "Element 8",
      "type": "Negative Meniscus",
      "nd": 1.80518,
      "vd": 25.4,
      "indexReference": "d"
    },
    {
      "id": 9,
      "name": "L9",
      "label": "Element 9",
      "type": "Biconvex Positive",
      "nd": 1.54072,
      "vd": 47.2,
      "indexReference": "d"
    }
  ],
  "surfaces": [
    {
      "label": "1",
      "R": 118.908,
      "sd": 36.5,
      "medium": 1,
      "d": 7.95
    },
    {
      "label": "2",
      "R": -2636.865,
      "sd": 36.5,
      "d": 0.2
    },
    {
      "label": "3",
      "R": 51.123,
      "sd": 33.5,
      "medium": 2,
      "d": 11.52
    },
    {
      "label": "4",
      "R": 164.776,
      "sd": 33.5,
      "d": 0.93
    },
    {
      "label": "5",
      "R": 43.35,
      "sd": 31,
      "medium": 3,
      "d": 9.06
    },
    {
      "label": "6",
      "R": 91.353,
      "sd": 26,
      "d": 1.32
    },
    {
      "label": "7",
      "R": 136.23,
      "sd": 25.8,
      "medium": 4,
      "d": 2.5
    },
    {
      "label": "8",
      "R": 30.814,
      "sd": 24,
      "d": 14.852500000000001
    },
    {
      "label": "STO",
      "R": "flat",
      "d": 7.9975
    },
    {
      "label": "9",
      "R": 85.131,
      "sd": 23,
      "medium": 5,
      "d": 3.82
    },
    {
      "label": "10",
      "R": 221.111,
      "sd": 23
    },
    {
      "label": "11",
      "R": 1222.499,
      "sd": 19,
      "medium": 6,
      "d": 5.08
    },
    {
      "label": "12",
      "R": -41.415,
      "sd": 19,
      "medium": 7,
      "d": 2
    },
    {
      "label": "13",
      "R": 41.415,
      "sd": 19
    },
    {
      "label": "14",
      "R": -45.697,
      "sd": 22,
      "medium": 8,
      "d": 2
    },
    {
      "label": "15",
      "R": -60.076,
      "sd": 22,
      "d": 5.67
    },
    {
      "label": "16",
      "R": 92.618,
      "sd": 19.5,
      "medium": 9,
      "d": 4.43
    },
    {
      "label": "17",
      "R": -92.618,
      "sd": 19.5,
      "d": 67.5
    }
  ],
  "focus": {
    "closeFocusM": 1.398997689608992,
    "keyframes": [
      0,
      0.015625,
      0.03125,
      0.046875,
      0.0625,
      0.078125,
      0.09375,
      0.109375,
      0.125,
      0.140625,
      0.15625,
      0.171875,
      0.1875,
      0.203125,
      0.21875,
      0.234375,
      0.25,
      0.265625,
      0.28125,
      0.296875,
      0.3125,
      0.328125,
      0.34375,
      0.359375,
      0.375,
      0.390625,
      0.40625,
      0.421875,
      0.4375,
      0.453125,
      0.46875,
      0.484375,
      0.5,
      0.515625,
      0.53125,
      0.546875,
      0.5625,
      0.578125,
      0.59375,
      0.609375,
      0.625,
      0.640625,
      0.65625,
      0.671875,
      0.6875,
      0.703125,
      0.71875,
      0.734375,
      0.75,
      0.765625,
      0.78125,
      0.796875,
      0.8125,
      0.828125,
      0.84375,
      0.859375,
      0.875,
      0.890625,
      0.90625,
      0.921875,
      0.9375,
      0.953125,
      0.96875,
      0.984375,
      1
    ],
    "published": [
      64
    ],
    "description": "Only signed infinity and approximately1.4m nearest pose. Moving cemented G2; no source1.2m state. 63 bounded compensation samples model intermediate motion; no factory-cam or1.2m endpoint claim.",
    "conjugates": [
      {
        "zoomStation": 0,
        "keyframe": 64,
        "objectDistanceMm": 1222.49,
        "distanceReference": "first-surface",
        "source": "US5325234A Example3 Table6; finite conjugate derived from literal signed geometry and fixed film, rounded to0.01mm. Source describes1.4m, not retail1.2m."
      }
    ]
  },
  "gaps": {
    "10": {
      "label": "D10 before moving G2",
      "values": [
        [
          4.68,
          4.838238797254807,
          4.997566272709015,
          5.157993729809839,
          5.3195326297387435,
          5.482194594187405,
          5.645991408193012,
          5.810935023034276,
          5.977037559189689,
          6.144311309359505,
          6.312768741553404,
          6.482422502244997,
          6.653285419595344,
          6.825370506747099,
          6.998690965191027,
          7.173260188206825,
          7.349091764380381,
          7.526199481199093,
          7.704597328727537,
          7.884299503365778,
          8.06532041169201,
          8.247674674392297,
          8.431377130279415,
          8.616442840403298,
          8.802887092255496,
          8.99072540407041,
          9.1799735292255,
          9.370647460743658,
          9.562763435900113,
          9.756337940937243,
          9.951387715889542,
          10.147929759522707,
          10.345981334389158,
          10.545559972003986,
          10.746683478144078,
          10.949369938274486,
          11.15363772310512,
          11.359505494281922,
          11.566992210216021,
          11.77611713205518,
          11.986899829801231,
          12.199360188578225,
          12.413518415055147,
          12.629395044028275,
          12.847010945167526,
          13.066387329931572,
          13.287545758657288,
          13.510508147827846,
          13.735296777525768,
          13.961934299075864,
          14.190443742883883,
          14.420848526477311,
          14.653172462753776,
          14.887439768444015,
          15.12367507279588,
          15.361903426485998,
          15.6021503107666,
          15.84444164685446,
          16.08880380557008,
          16.335263617234546,
          16.583848381832475,
          16.834585879449918,
          17.087504380995227,
          17.342632659213002,
          17.6
        ]
      ]
    },
    "13": {
      "label": "D13 after moving G2",
      "values": [
        [
          25,
          24.841761202745193,
          24.682433727290984,
          24.52200627019016,
          24.360467370261254,
          24.197805405812595,
          24.034008591806987,
          23.869064976965724,
          23.70296244081031,
          23.535688690640495,
          23.367231258446594,
          23.197577497755002,
          23.026714580404658,
          22.8546294932529,
          22.681309034808972,
          22.506739811793175,
          22.330908235619617,
          22.153800518800907,
          21.975402671272462,
          21.795700496634222,
          21.61467958830799,
          21.432325325607703,
          21.248622869720585,
          21.0635571595967,
          20.877112907744504,
          20.68927459592959,
          20.5000264707745,
          20.30935253925634,
          20.117236564099887,
          19.923662059062757,
          19.728612284110458,
          19.532070240477292,
          19.33401866561084,
          19.134440027996014,
          18.93331652185592,
          18.730630061725513,
          18.52636227689488,
          18.320494505718077,
          18.11300778978398,
          17.90388286794482,
          17.69310017019877,
          17.480639811421774,
          17.266481584944852,
          17.050604955971725,
          16.832989054832474,
          16.613612670068427,
          16.392454241342712,
          16.169491852172154,
          15.944703222474232,
          15.718065700924136,
          15.489556257116117,
          15.259151473522689,
          15.026827537246223,
          14.792560231555985,
          14.55632492720412,
          14.318096573514001,
          14.0778496892334,
          13.83555835314554,
          13.59119619442992,
          13.344736382765454,
          13.096151618167525,
          12.845414120550082,
          12.592495619004772,
          12.337367340786997,
          12.08
        ]
      ]
    }
  },
  "aperture": {
    "nominalFNumber": 2.8,
    "fStops": [
      2.8,
      4,
      5.6,
      8,
      11,
      16,
      22,
      32
    ],
    "maxFNumber": 32
  },
  "doublets": [
    {
      "text": "D1",
      "fromSurface": "11",
      "toSurface": "13"
    }
  ],
  "groups": [
    {
      "text": "G1a",
      "fromSurface": "1",
      "toSurface": "8"
    },
    {
      "text": "G1b",
      "fromSurface": "9",
      "toSurface": "10"
    },
    {
      "text": "G2",
      "fromSurface": "11",
      "toSurface": "13"
    },
    {
      "text": "G3",
      "fromSurface": "14",
      "toSurface": "17"
    }
  ],
  "checks": {
    "gapSagFrac": 0.95
  },
  "layout": {
    "yScFill": 0.4
  }
} satisfies LensDataV2Input;
export default LENS_DATA;
